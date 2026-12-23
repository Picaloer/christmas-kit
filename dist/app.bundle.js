(()=>{var gh="170",Rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},As={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Np=0,Pu=1,Hp=2;var Ya=1,yh=2,Ai=3,mi=0,ln=1,Et=2,pi=0,tr=1,Qt=2,Iu=3,Lu=4,Bp=5,xs=100,Up=101,Op=102,Fp=103,kp=104,zp=200,Gp=201,Vp=202,Wp=203,Jl=204,Ql=205,Xp=206,Yp=207,qp=208,$p=209,Zp=210,Kp=211,jp=212,Jp=213,Qp=214,ec=0,tc=1,nc=2,or=3,ic=4,sc=5,rc=6,oc=7,sf=0,e0=1,t0=2,ji=0,_h=1,xh=2,Eh=3,vh=4,n0=5,po=6,Mh=7,Du="attached",i0="detached",rf=300,ar=301,lr=302,Jr=303,ac=304,qa=306,gi=1e3,ai=1001,Qr=1002,xn=1003,bh=1004;var Js=1005;var Xt=1006,Yr=1007;var li=1008;var Di=1009,of=1010,af=1011,eo=1012,wh=1013,vs=1014,bn=1015,un=1016,Th=1017,Sh=1018,cr=1020,lf=35902,cf=1021,hf=1022,Wn=1023,uf=1024,df=1025,nr=1026,hr=1027,Rh=1028,Ah=1029,ff=1030,Ch=1031;var Ph=1033,aa=33776,la=33777,ca=33778,ha=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37808,gc=37809,yc=37810,_c=37811,xc=37812,Ec=37813,vc=37814,Mc=37815,bc=37816,wc=37817,Tc=37818,Sc=37819,Rc=37820,Ac=37821,ua=36492,Cc=36494,Pc=36495,pf=36283,Ic=36284,Lc=36285,Dc=36286;var ur=2300,dr=2301,ml=2302,Nu=2400,Hu=2401,Bu=2402,s0=2500;var mf=0,$a=1,mo=2,r0=3200,o0=3201;var gf=0,a0=1,Zi="",Yt="srgb",dn="srgb-linear",Za="linear",It="srgb";var Ds=7680;var Uu=519,l0=512,c0=513,h0=514,yf=515,u0=516,d0=517,f0=518,p0=519,Nc=35044;var Ou="300 es",Ii=2e3,da=2001,Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fu=1234567,ir=Math.PI/180,fr=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function Ih(i,e){return(i%e+e)%e}function m0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function g0(i,e,t){return i!==e?(t-i)/(e-i):0}function qr(i,e,t){return(1-t)*i+t*e}function y0(i,e,t,n){return qr(i,e,1-Math.exp(-t*n))}function _0(i,e=1){return e-Math.abs(Ih(i,e*2)-e)}function x0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function E0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function v0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function M0(i,e){return i+Math.random()*(e-i)}function b0(i){return i*(.5-Math.random())}function w0(i){i!==void 0&&(Fu=i);let e=Fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T0(i){return i*ir}function S0(i){return i*fr}function R0(i){return(i&i-1)===0&&i!==0}function A0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function C0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function P0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Cs={DEG2RAD:ir,RAD2DEG:fr,generateUUID:Xn,clamp:Jt,euclideanModulo:Ih,mapLinear:m0,inverseLerp:g0,lerp:qr,damp:y0,pingpong:_0,smoothstep:x0,smootherstep:E0,randInt:v0,randFloat:M0,randFloatSpread:b0,seededRandom:w0,degToRad:T0,radToDeg:S0,isPowerOfTwo:R0,ceilPowerOfTwo:A0,floorPowerOfTwo:C0,setQuaternionFromProperEuler:P0,normalize:Dt,denormalize:oi},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],y=s[3],p=s[6],E=s[1],x=s[4],m=s[7],b=s[2],T=s[5],w=s[8];return r[0]=o*_+a*E+l*b,r[3]=o*y+a*x+l*T,r[6]=o*p+a*m+l*w,r[1]=c*_+h*E+u*b,r[4]=c*y+h*x+u*T,r[7]=c*p+h*m+u*w,r[2]=d*_+f*E+g*b,r[5]=d*y+f*x+g*T,r[8]=d*p+f*m+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gl=new ut;function _f(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function I0(){let i=to("canvas");return i.style.display="block",i}var ku={};function Wr(i){i in ku||(ku[i]=!0,console.warn(i))}function L0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function D0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function N0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var gt={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?Za:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zu=[.64,.33,.3,.6,.15,.06],Gu=[.2126,.7152,.0722],Vu=[.3127,.329],Wu=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt.define({[dn]:{primaries:zu,whitePoint:Vu,transfer:Za,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:Gu,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:zu,whitePoint:Vu,transfer:It,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:Gu,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}});var Ns,Hc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ns===void 0&&(Ns=to("canvas")),Ns.width=e.width,Ns.height=e.height;let n=Ns.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H0=0,fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yl(s[o].image)):r.push(yl(s[o]))}else r=yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var B0=0,cn=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=Xt,o=li,a=Wn,l=Di,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Xn(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=rf;cn.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],y=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+y)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,m=(f+1)/2,b=(p+1)/2,T=(h+d)/4,w=(u+_)/4,S=(g+y)/4;return x>m&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=w/n):m>b?m<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),n=T/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=S/r),this.set(n,s,r,t),this}let E=Math.sqrt((y-g)*(y-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(y-g)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends Ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Bc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pa=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let y=1-a,p=l*d+c*f+h*g+u*_,E=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let b=Math.sqrt(x),T=Math.atan2(b,p*E);y=Math.sin(y*T)/b,a=Math.sin(a*T)/b}let m=a*E;if(l=l*y+d*m,c=c*y+f*m,h=h*y+g*m,u=u*y+_*m,y===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new H,Yu=new Cn,wn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),So.subVectors(this.max,Dr),Hs.subVectors(e.a,Dr),Bs.subVectors(e.b,Dr),Us.subVectors(e.c,Dr),Vi.subVectors(Bs,Hs),Wi.subVectors(Us,Bs),ds.subVectors(Hs,Us);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-ds.z,ds.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,ds.z,0,-ds.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-ds.y,ds.x,0];return!xl(t,Hs,Bs,Us,So)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,Hs,Bs,Us,So))?!1:(Ro.crossVectors(Vi,Wi),t=[Ro.x,Ro.y,Ro.z],xl(t,Hs,Bs,Us,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mi=[new H,new H,new H,new H,new H,new H,new H,new H],ni=new H,To=new wn,Hs=new H,Bs=new H,Us=new H,Vi=new H,Wi=new H,ds=new H,Dr=new H,So=new H,Ro=new H,fs=new H;function xl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var U0=new wn,Nr=new H,El=new H,Un=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):U0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(El)),this.expandByPoint(Nr.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new H,vl=new H,Ao=new H,Xi=new H,Ml=new H,Co=new H,bl=new H,Hi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ao),a=Xi.dot(this.direction),l=-Xi.dot(Ao),c=Xi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vl).addScaledVector(Ao,d),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){Ml.subVectors(t,e),Co.subVectors(n,e),bl.crossVectors(Ml,Co);let o=this.direction.dot(bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let l=a*this.direction.dot(Co.crossVectors(Xi,Co));if(l<0)return null;let c=a*this.direction.dot(Ml.cross(Xi));if(c<0||l+c>o)return null;let h=-a*Xi.dot(bl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,y)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,F0)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Yi.crossVectors(n,Hn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Yi.crossVectors(n,Hn)),Yi.normalize(),Po.crossVectors(Hn,Yi),s[0]=Yi.x,s[4]=Po.x,s[8]=Hn.x,s[1]=Yi.y,s[5]=Po.y,s[9]=Hn.y,s[2]=Yi.z,s[6]=Po.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],y=n[10],p=n[14],E=n[3],x=n[7],m=n[11],b=n[15],T=s[0],w=s[4],S=s[8],M=s[12],v=s[1],L=s[5],k=s[9],z=s[13],G=s[2],$=s[6],U=s[10],le=s[14],J=s[3],se=s[7],ge=s[11],ce=s[15];return r[0]=o*T+a*v+l*G+c*J,r[4]=o*w+a*L+l*$+c*se,r[8]=o*S+a*k+l*U+c*ge,r[12]=o*M+a*z+l*le+c*ce,r[1]=h*T+u*v+d*G+f*J,r[5]=h*w+u*L+d*$+f*se,r[9]=h*S+u*k+d*U+f*ge,r[13]=h*M+u*z+d*le+f*ce,r[2]=g*T+_*v+y*G+p*J,r[6]=g*w+_*L+y*$+p*se,r[10]=g*S+_*k+y*U+p*ge,r[14]=g*M+_*z+y*le+p*ce,r[3]=E*T+x*v+m*G+b*J,r[7]=E*w+x*L+m*$+b*se,r[11]=E*S+x*k+m*U+b*ge,r[15]=E*M+x*z+m*le+b*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],y=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+y*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],y=e[14],p=e[15],E=u*y*c-_*d*c+_*l*f-a*y*f-u*l*p+a*d*p,x=g*d*c-h*y*c-g*l*f+o*y*f+h*l*p-o*d*p,m=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,b=g*u*l-h*_*l-g*a*d+o*_*d+h*a*y-o*u*y,T=t*E+n*x+s*m+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return e[0]=E*w,e[1]=(_*d*r-u*y*r-_*s*f+n*y*f+u*s*p-n*d*p)*w,e[2]=(a*y*r-_*l*r+_*s*c-n*y*c-a*s*p+n*l*p)*w,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*w,e[4]=x*w,e[5]=(h*y*r-g*d*r+g*s*f-t*y*f-h*s*p+t*d*p)*w,e[6]=(g*l*r-o*y*r-g*s*c+t*y*c+o*s*p-t*l*p)*w,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*w,e[8]=m*w,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*w,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*w,e[12]=b*w,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*y+t*u*y)*w,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*y-t*a*y)*w,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,y=o*u,p=a*u,E=l*c,x=l*h,m=l*u,b=n.x,T=n.y,w=n.z;return s[0]=(1-(_+p))*b,s[1]=(f+m)*b,s[2]=(g-x)*b,s[3]=0,s[4]=(f-m)*T,s[5]=(1-(d+p))*T,s[6]=(y+E)*T,s[7]=0,s[8]=(g+x)*w,s[9]=(y-E)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let c=1/r,h=1/o,u=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ii){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(a===Ii)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===da)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ii){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,f=(n+s)*h,g,_;if(a===Ii)g=(o+r)*u,_=-2*u;else if(a===da)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new H,ii=new it,O0=new H(0,0,0),F0=new H(1,1,1),Yi=new H,Po=new H,Hn=new H,qu=new it,$u=new Cn,yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $u.setFromEuler(this),this.setFromQuaternion($u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k0=0,Zu=new H,Fs=new Cn,wi=new it,Io=new H,Hr=new H,z0=new H,G0=new Cn,Ku=new H(1,0,0),ju=new H(0,1,0),Ju=new H(0,0,1),Qu={type:"added"},V0={type:"removed"},ks={type:"childadded",child:null},wl={type:"childremoved",child:null},yt=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new yi,n=new Cn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new ut}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Io.copy(e):Io.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Hr,Io,this.up):wi.lookAt(Io,Hr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(wi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V0),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,G0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new H(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new H,Ti=new H,Tl=new H,Si=new H,zs=new H,Gs=new H,ed=new H,Sl=new H,Rl=new H,Al=new H,Cl=new bt,Pl=new bt,Il=new bt,Ci=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ti.subVectors(n,t),Tl.subVectors(e,t);let o=si.dot(si),a=si.dot(Ti),l=si.dot(Tl),c=Ti.dot(Ti),h=Ti.dot(Tl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Il.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Cl,r.x),o.addScaledVector(Pl,r.y),o.addScaledVector(Il,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ti.subVectors(e,t),si.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),si.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zs.subVectors(s,n),Gs.subVectors(r,n),Sl.subVectors(e,n);let l=zs.dot(Sl),c=Gs.dot(Sl);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,s);let h=zs.dot(Rl),u=Gs.dot(Rl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(zs,o);Al.subVectors(e,r);let f=zs.dot(Al),g=Gs.dot(Al);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Gs,a);let y=h*g-f*u;if(y<=0&&u-h>=0&&f-g>=0)return ed.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(ed,a);let p=1/(y+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(zs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Ih(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ll(o,r,e+1/3),this.g=Ll(o,r,e),this.b=Ll(o,r,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return gt.fromWorkingColorSpace(_n.copy(this),e),Math.round(Jt(_n.r*255,0,255))*65536+Math.round(Jt(_n.g*255,0,255))*256+Math.round(Jt(_n.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Yt){gt.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Lo);let n=qr(qi.h,Lo.h,t),s=qr(qi.s,Lo.s,t),r=qr(qi.l,Lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new xe;xe.NAMES=xf;var W0=0,Pn=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Xn(),this.name="",this.blending=tr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Ql,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ql&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xt=class extends Pn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pi=X0();function X0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Y0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Jt(i,-65504,65504),Pi.floatView[0]=i;let e=Pi.uint32View[0],t=e>>23&511;return Pi.baseTable[t]+((e&8388607)>>Pi.shiftTable[t])}function q0(i){let e=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[e]+(i&1023)]+Pi.exponentTable[e],Pi.floatView[0]}var go={toHalfFloat:Y0,fromHalfFloat:q0},jt=new H,Do=new be,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nc&&(e.usage=this.usage),e}};var ma=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$0=0,Vn=new it,Dl=new yt,Vs=new H,Bn=new wn,Br=new wn,an=new H,ct=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_f(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Bn.min,Br.min),Bn.expandByPoint(an),an.addVectors(Bn.max,Br.max),Bn.expandByPoint(an)):(Bn.expandByPoint(Br.min),Bn.expandByPoint(Br.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(e,c),an.add(Vs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new H,l[S]=new H;let c=new H,h=new H,u=new H,d=new be,f=new be,g=new be,_=new H,y=new H;function p(S,M,v){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,S),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),y.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[S].add(_),a[M].add(_),a[v].add(_),l[S].add(y),l[M].add(y),l[v].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let S=0,M=E.length;S<M;++S){let v=E[S],L=v.start,k=v.count;for(let z=L,G=L+k;z<G;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new H,m=new H,b=new H,T=new H;function w(S){b.fromBufferAttribute(s,S),T.copy(b);let M=a[S];x.copy(M),x.sub(b.multiplyScalar(b.dot(M))).normalize(),m.crossVectors(T,M);let L=m.dot(l[S])<0?-1:1;o.setXYZW(S,x.x,x.y,x.z,L)}for(let S=0,M=E.length;S<M;++S){let v=E[S],L=v.start,k=v.count;for(let z=L,G=L+k;z<G;z+=3)w(e.getX(z+0)),w(e.getX(z+1)),w(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),y=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,y),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,y=l.length;_<y;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new it,ps=new Hi,No=new Un,nd=new H,Ho=new H,Bo=new H,Uo=new H,Nl=new H,Oo=new H,id=new H,Fo=new H,C=class extends yt{constructor(e=new ct,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Nl.fromBufferAttribute(u,e),o?Oo.addScaledVector(Nl,h):Oo.addScaledVector(Nl.sub(t),h))}t.add(Oo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(No.containsPoint(ps.origin)===!1&&(ps.intersectSphere(No,nd)===null||ps.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(r).invert(),ps.copy(e.ray).applyMatrix4(td),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let y=d[g],p=o[y.materialIndex],E=Math.max(y.start,f.start),x=Math.min(a.count,Math.min(y.start+y.count,f.start+f.count));for(let m=E,b=x;m<b;m+=3){let T=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);s=ko(this,p,e,n,c,h,u,T,w,S),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let y=g,p=_;y<p;y+=3){let E=a.getX(y),x=a.getX(y+1),m=a.getX(y+2);s=ko(this,o,e,n,c,h,u,E,x,m),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let y=d[g],p=o[y.materialIndex],E=Math.max(y.start,f.start),x=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let m=E,b=x;m<b;m+=3){let T=m,w=m+1,S=m+2;s=ko(this,p,e,n,c,h,u,T,w,S),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let y=g,p=_;y<p;y+=3){let E=y,x=y+1,m=y+2;s=ko(this,o,e,n,c,h,u,E,x,m),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Z0(i,e,t,n,s,r,o,a){let l;if(e.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===mi,a),l===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fo);return c<t.near||c>t.far?null:{distance:c,point:Fo.clone(),object:i}}function ko(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ho),i.getVertexPosition(l,Bo),i.getVertexPosition(c,Uo);let h=Z0(i,e,t,n,Ho,Bo,Uo,id);if(h){let u=new H;Ci.getBarycoord(id,Ho,Bo,Uo,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,u,new be)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,u,new be)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};Ci.getNormal(Ho,Bo,Uo,d.normal),h.face=d,h.barycoord=u}return h}var nt=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(_,y,p,E,x,m,b,T,w,S,M){let v=m/w,L=b/S,k=m/2,z=b/2,G=T/2,$=w+1,U=S+1,le=0,J=0,se=new H;for(let ge=0;ge<U;ge++){let ce=ge*L-z;for(let we=0;we<$;we++){let Pe=we*v-k;se[_]=Pe*E,se[y]=ce*x,se[p]=G,c.push(se.x,se.y,se.z),se[_]=0,se[y]=0,se[p]=T>0?1:-1,h.push(se.x,se.y,se.z),u.push(we/w),u.push(1-ge/S),le+=1}}for(let ge=0;ge<S;ge++)for(let ce=0;ce<w;ce++){let we=d+ce+$*ge,Pe=d+ce+$*(ge+1),F=d+(ce+1)+$*(ge+1),pe=d+(ce+1)+$*ge;l.push(we,Pe,pe),l.push(Pe,F,pe),J+=6}a.addGroup(f,J,M),f+=J,d+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=pr(i[t]);for(let s in n)e[s]=n[s]}return e}function K0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var rs={clone:pr,merge:Mn},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Pn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=K0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ya=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new H,sd=new be,rd=new be,tn=class extends ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,sd,rd),t.subVectors(rd,sd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ws=-90,Xs=1,Oc=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new tn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let o=new tn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let a=new tn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let l=new tn(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new tn(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_a=class extends cn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ar,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fc=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:pi});r.uniforms.tEquirect.value=t;let o=new C(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=Xt),new Oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Hl=new H,Q0=new H,em=new ut,ri=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hl.subVectors(n,t).cross(Q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||em.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Un,zo=new H,io=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],y=s[11],p=s[12],E=s[13],x=s[14],m=s[15];if(n[0].setComponents(l-r,d-c,y-f,m-p).normalize(),n[1].setComponents(l+r,d+c,y+f,m+p).normalize(),n[2].setComponents(l+o,d+h,y+g,m+E).normalize(),n[3].setComponents(l-o,d-h,y-g,m-E).normalize(),n[4].setComponents(l-a,d-u,y-_,m-x).normalize(),t===Ii)n[5].setComponents(l+a,d+u,y+_,m+x).normalize();else if(t===da)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zo.x=s.normal.x>0?e.max.x:e.min.x,zo.y=s.normal.y>0?e.max.y:e.min.y,zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function tm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var wt=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],y=[];for(let p=0;p<h;p++){let E=p*d-o;for(let x=0;x<c;x++){let m=x*u-r;g.push(m,-E,0),_.push(0,0,1),y.push(x/a),y.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let x=E+c*p,m=E+c*(p+1),b=E+1+c*(p+1),T=E+1+c*p;f.push(x,m,T),f.push(m,b,T)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,eg=`struct PhysicalMaterial {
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
}`,tg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ny=`uniform sampler2D t2D;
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
}`,iy=`varying vec3 vWorldDirection;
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
}`,yy=`#define LAMBERT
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
}`,_y=`#define LAMBERT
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
}`,xy=`#define MATCAP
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
}`,Ey=`#define MATCAP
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
}`,vy=`#define NORMAL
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
}`,by=`#define PHONG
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
}`,wy=`#define PHONG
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
}`,Ty=`#define STANDARD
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
}`,Sy=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Ay=`#define TOON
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
}`,ft={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:xm,clipping_planes_vertex:Em,color_fragment:vm,color_pars_fragment:Mm,color_pars_vertex:bm,color_vertex:wm,common:Tm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Am,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:Nm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Bm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:$m,envmap_vertex:Om,fog_vertex:Fm,fog_pars_vertex:km,fog_fragment:zm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:Ym,lights_pars_begin:qm,lights_toon_fragment:Zm,lights_toon_pars_fragment:Km,lights_phong_fragment:jm,lights_phong_pars_fragment:Jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:eg,lights_fragment_begin:tg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:ag,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:dg,metalnessmap_pars_fragment:fg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:yg,morphtarget_vertex:_g,normal_fragment_begin:xg,normal_fragment_maps:Eg,normal_pars_fragment:vg,normal_pars_vertex:Mg,normal_vertex:bg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Ag,opaque_fragment:Cg,packing:Pg,premultiplied_alpha_fragment:Ig,project_vertex:Lg,dithering_fragment:Dg,dithering_pars_fragment:Ng,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Bg,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Og,shadowmap_vertex:Fg,shadowmask_pars_fragment:kg,skinbase_vertex:zg,skinning_pars_vertex:Gg,skinning_vertex:Vg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:Yg,tonemapping_fragment:qg,tonemapping_pars_fragment:$g,transmission_fragment:Zg,transmission_pars_fragment:Kg,uv_pars_fragment:jg,uv_pars_vertex:Jg,uv_vertex:Qg,worldpos_vertex:ey,background_vert:ty,background_frag:ny,backgroundCube_vert:iy,backgroundCube_frag:sy,cube_vert:ry,cube_frag:oy,depth_vert:ay,depth_frag:ly,distanceRGBA_vert:cy,distanceRGBA_frag:hy,equirect_vert:uy,equirect_frag:dy,linedashed_vert:fy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:yy,meshlambert_frag:_y,meshmatcap_vert:xy,meshmatcap_frag:Ey,meshnormal_vert:vy,meshnormal_frag:My,meshphong_vert:by,meshphong_frag:wy,meshphysical_vert:Ty,meshphysical_frag:Sy,meshtoon_vert:Ry,meshtoon_frag:Ay,points_vert:Cy,points_frag:Py,shadow_vert:Iy,shadow_frag:Ly,sprite_vert:Dy,sprite_frag:Ny},ze={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},fi={basic:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new xe(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Mn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Mn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new xe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Mn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Mn([ze.points,ze.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Mn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Mn([ze.common,ze.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Mn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Mn([ze.sprite,ze.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Mn([ze.common,ze.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Mn([ze.lights,ze.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};fi.physical={uniforms:Mn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Go={r:0,b:0,g:0},gs=new yi,Hy=new it;function By(i,e,t,n,s,r,o){let a=new xe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?t:e).get(x)),x}function _(E){let x=!1,m=g(E);m===null?p(a,l):m&&m.isColor&&(p(m,1),x=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,x){let m=g(x);m&&(m.isCubeTexture||m.mapping===qa)?(h===void 0&&(h=new C(new nt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:pr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gs.copy(x.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),h.material.uniforms.envMap.value=m,h.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(gs)),h.material.toneMapped=gt.getTransfer(m.colorSpace)!==It,(u!==m||d!==m.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=m,d=m.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new C(new wt(2,2),new $t({name:"BackgroundMaterial",uniforms:pr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=gt.getTransfer(m.colorSpace)!==It,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,x){E.getRGB(Go,Ef(i)),n.buffers.color.setClear(Go.r,Go.g,Go.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:y}}function Uy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,L,k,z,G){let $=!1,U=u(z,k,L);r!==U&&(r=U,c(r.object)),$=f(v,z,k,G),$&&g(v,z,k,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,m(v,L,k,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,L,k){let z=k.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let $=G[L.id];$===void 0&&($={},G[L.id]=$);let U=$[z];return U===void 0&&(U=d(l()),$[z]=U),U}function d(v){let L=[],k=[],z=[];for(let G=0;G<t;G++)L[G]=0,k[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:z,object:v,attributes:{},index:null}}function f(v,L,k,z){let G=r.attributes,$=L.attributes,U=0,le=k.getAttributes();for(let J in le)if(le[J].location>=0){let ge=G[J],ce=$[J];if(ce===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor)),ge===void 0||ge.attribute!==ce||ce&&ge.data!==ce.data)return!0;U++}return r.attributesNum!==U||r.index!==z}function g(v,L,k,z){let G={},$=L.attributes,U=0,le=k.getAttributes();for(let J in le)if(le[J].location>=0){let ge=$[J];ge===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(ge=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(ge=v.instanceColor));let ce={};ce.attribute=ge,ge&&ge.data&&(ce.data=ge.data),G[J]=ce,U++}r.attributes=G,r.attributesNum=U,r.index=z}function _(){let v=r.newAttributes;for(let L=0,k=v.length;L<k;L++)v[L]=0}function y(v){p(v,0)}function p(v,L){let k=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;k[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),G[v]!==L&&(i.vertexAttribDivisor(v,L),G[v]=L)}function E(){let v=r.newAttributes,L=r.enabledAttributes;for(let k=0,z=L.length;k<z;k++)L[k]!==v[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function x(v,L,k,z,G,$,U){U===!0?i.vertexAttribIPointer(v,L,k,G,$):i.vertexAttribPointer(v,L,k,z,G,$)}function m(v,L,k,z){_();let G=z.attributes,$=k.getAttributes(),U=L.defaultAttributeValues;for(let le in $){let J=$[le];if(J.location>=0){let se=G[le];if(se===void 0&&(le==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),le==="instanceColor"&&v.instanceColor&&(se=v.instanceColor)),se!==void 0){let ge=se.normalized,ce=se.itemSize,we=e.get(se);if(we===void 0)continue;let Pe=we.buffer,F=we.type,pe=we.bytesPerElement,I=F===i.INT||F===i.UNSIGNED_INT||se.gpuType===wh;if(se.isInterleavedBufferAttribute){let A=se.data,O=A.stride,W=se.offset;if(A.isInstancedInterleavedBuffer){for(let q=0;q<J.locationSize;q++)p(J.location+q,A.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let q=0;q<J.locationSize;q++)y(J.location+q);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let q=0;q<J.locationSize;q++)x(J.location+q,ce/J.locationSize,F,ge,O*pe,(W+ce/J.locationSize*q)*pe,I)}else{if(se.isInstancedBufferAttribute){for(let A=0;A<J.locationSize;A++)p(J.location+A,se.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let A=0;A<J.locationSize;A++)y(J.location+A);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let A=0;A<J.locationSize;A++)x(J.location+A,ce/J.locationSize,F,ge,ce*pe,ce/J.locationSize*A*pe,I)}}else if(U!==void 0){let ge=U[le];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(J.location,ge);break;case 3:i.vertexAttrib3fv(J.location,ge);break;case 4:i.vertexAttrib4fv(J.location,ge);break;default:i.vertexAttrib1fv(J.location,ge)}}}}E()}function b(){S();for(let v in n){let L=n[v];for(let k in L){let z=L[k];for(let G in z)h(z[G].object),delete z[G];delete L[k]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let L=n[v.id];for(let k in L){let z=L[k];for(let G in z)h(z[G].object),delete z[G];delete L[k]}delete n[v.id]}function w(v){for(let L in n){let k=n[L];if(k[v.id]===void 0)continue;let z=k[v.id];for(let G in z)h(z[G].object),delete z[G];delete k[v.id]}}function S(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:y,disableUnusedAttributes:E}}function Oy(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let S=w===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Di&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==bn&&!S)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:m,vertexTextures:b,maxSamples:T}}function ky(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ri,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,y=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!y)r?h(null):c();else{let E=r?0:n,x=E*4,m=p.clippingState||null;l.value=m,m=h(g,d,x,f);for(let b=0;b!==x;++b)m[b]=t[b];p.clippingState=m,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,y=null;if(_!==0){if(y=l.value,g!==!0||y===null){let p=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(y===null||y.length<p)&&(y=new Float32Array(p));for(let x=0,m=f;x!==_;++x,m+=4)o.copy(u[x]).applyMatrix4(E,a),o.normal.toArray(y,m),y[m+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,y}}function zy(i){let e=new WeakMap;function t(o,a){return a===Jr?o.mapping=ar:a===ac&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jr||a===ac)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ji=class extends ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qs=4,od=[.125,.215,.35,.446,.526,.582],Es=20,Bl=new Ji,ad=new xe,Ul=null,Ol=0,Fl=0,kl=!1,_s=(1+Math.sqrt(5))/2,Ys=1/_s,ld=[new H(-_s,Ys,0),new H(_s,Ys,0),new H(-Ys,0,_s),new H(Ys,0,_s),new H(0,_s,-Ys),new H(0,_s,Ys),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],mr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ul=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ul,Ol,Fl),this._renderer.xr.enabled=kl,e.scissorTest=!1,Vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ul=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:un,format:Wn,colorSpace:dn,depthBuffer:!1},s=cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gy(r)),this._blurMaterial=Vy(r,e,t)}return s}_compileMaterial(e){let t=new C(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,n,s){let a=new tn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ad),h.toneMapping=ji,h.autoClear=!1;let f=new xt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new C(new nt,f),_=!1,y=e.background;y?y.isColor&&(f.color.copy(y),e.background=null,_=!0):(f.color.copy(ad),_=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Vo(s,E*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ar||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new C(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Vo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Bl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ld[(s-r-1)%ld.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new C(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Es-1),_=r/g,y=isFinite(r)?1+Math.floor(h*_):Es;y>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Es}`);let p=[],E=0;for(let w=0;w<Es;++w){let S=w/_,M=Math.exp(-S*S/2);p.push(M),w===0?E+=M:w<y&&(E+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/E;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let m=this._sizeLods[s],b=3*m*(s>x-Qs?s-x+Qs:0),T=4*(this._cubeSize-m);Vo(t,b,T,3*m,2*m),l.setRenderTarget(t),l.render(u,Bl)}};function Gy(i){let e=[],t=[],n=[],s=i,r=i-Qs+1+od.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Qs?l=od[o-i+Qs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,y=2,p=1,E=new Float32Array(_*g*f),x=new Float32Array(y*g*f),m=new Float32Array(p*g*f);for(let T=0;T<f;T++){let w=T%3*2/3-1,S=T>2?0:-1,M=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];E.set(M,_*g*T),x.set(d,y*g*T);let v=[T,T,T,T,T,T];m.set(v,p*g*T)}let b=new ct;b.setAttribute("position",new Nt(E,_)),b.setAttribute("uv",new Nt(x,y)),b.setAttribute("faceIndex",new Nt(m,p)),e.push(b),s>Qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cd(i,e,t){let n=new pn(i,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vy(i,e,t){let n=new Float32Array(Es),s=new H(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function hd(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function ud(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function Wy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Jr||l===ac,h=l===ar||l===lr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new mr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new mr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Xy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yy(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let y=0,p=_.length;y<p;y++)e.remove(_[y])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let y=0,p=_.length;y<p;y++)e.update(_[y],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let E=f.array;_=f.version;for(let x=0,m=E.length;x<m;x+=3){let b=E[x+0],T=E[x+1],w=E[x+2];d.push(b,T,T,w,w,b)}}else if(g!==void 0){let E=g.array;_=g.version;for(let x=0,m=E.length/3-1;x<m;x+=3){let b=x+0,T=x+1,w=x+2;d.push(b,T,T,w,w,b)}}else return;let y=new(_f(d)?ga:ma)(d,1);y.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,y)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let y=0;for(let p=0;p<g;p++)y+=f[p];t.update(y,n,1)}function u(d,f,g,_){if(g===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{y.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $y(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zy(i,e,t){let n=new WeakMap,s=new bt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let m=a.attributes.position.count*x,b=1;m>e.maxTextureSize&&(b=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let T=new Float32Array(m*b*4*u),w=new pa(T,m,b,u);w.type=bn,w.needsUpdate=!0;let S=x*4;for(let v=0;v<u;v++){let L=y[v],k=p[v],z=E[v],G=m*b*4*v;for(let $=0;$<L.count;$++){let U=$*S;f===!0&&(s.fromBufferAttribute(L,$),T[G+U+0]=s.x,T[G+U+1]=s.y,T[G+U+2]=s.z,T[G+U+3]=0),g===!0&&(s.fromBufferAttribute(k,$),T[G+U+4]=s.x,T[G+U+5]=s.y,T[G+U+6]=s.z,T[G+U+7]=0),_===!0&&(s.fromBufferAttribute(z,$),T[G+U+8]=s.x,T[G+U+9]=s.y,T[G+U+10]=s.z,T[G+U+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new be(m,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ky(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var xa=class extends cn{constructor(e,t,n,s,r,o,a,l,c,h=nr){if(h!==nr&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===nr&&(n=vs),n===void 0&&h===hr&&(n=cr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mf=new cn,dd=new xa(1,1),bf=new pa,wf=new Uc,Tf=new _a,fd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),yd=new Float32Array(4);function br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ka(i,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;yd.set(n),i.uniformMatrix2fv(this.addr,!1,yd),sn(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;gd.set(n),i.uniformMatrix3fv(this.addr,!1,gd),sn(t,n)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;md.set(n),i.uniformMatrix4fv(this.addr,!1,md),sn(t,n)}}function s_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function l_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dd.compareFunction=yf,r=dd):r=Mf,t.setTexture2D(e||r,s)}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wf,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Tf,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bf,s)}function g_(i){switch(i){case 5126:return jy;case 35664:return Jy;case 35665:return Qy;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function y_(i,e){i.uniform1fv(this.addr,e)}function __(i,e){let t=br(e,this.size,2);i.uniform2fv(this.addr,t)}function x_(i,e){let t=br(e,this.size,3);i.uniform3fv(this.addr,t)}function E_(i,e){let t=br(e,this.size,4);i.uniform4fv(this.addr,t)}function v_(i,e){let t=br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M_(i,e){let t=br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b_(i,e){let t=br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w_(i,e){i.uniform1iv(this.addr,e)}function T_(i,e){i.uniform2iv(this.addr,e)}function S_(i,e){i.uniform3iv(this.addr,e)}function R_(i,e){i.uniform4iv(this.addr,e)}function A_(i,e){i.uniform1uiv(this.addr,e)}function C_(i,e){i.uniform2uiv(this.addr,e)}function P_(i,e){i.uniform3uiv(this.addr,e)}function I_(i,e){i.uniform4uiv(this.addr,e)}function L_(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Mf,r[o])}function D_(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wf,r[o])}function N_(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Tf,r[o])}function H_(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bf,r[o])}function B_(i){switch(i){case 5126:return y_;case 35664:return __;case 35665:return x_;case 35666:return E_;case 35674:return v_;case 35675:return M_;case 35676:return b_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return S_;case 35669:case 35673:return R_;case 5125:return A_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return H_}}var kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}},Gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zl=/(\w+)(\])?(\[|\.)?/g;function _d(i,e){i.seq.push(e),i.map[e.id]=e}function U_(i,e,t){let n=i.name,s=n.length;for(zl.lastIndex=0;;){let r=zl.exec(n),o=zl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_d(t,c===void 0?new kc(a,i,e):new zc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Gc(a),_d(t,u)),t=u}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);U_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function xd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O_=37297,F_=0;function k_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ed=new ut;function z_(i){gt._getMatrix(Ed,gt.workingColorSpace,i);let e=`mat3( ${Ed.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Za:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+k_(i.getShaderSource(e),o)}else return s}function G_(i,e){let t=z_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function V_(i,e){let t;switch(e){case _h:t="Linear";break;case xh:t="Reinhard";break;case Eh:t="Cineon";break;case vh:t="ACESFilmic";break;case po:t="AgX";break;case Mh:t="Neutral";break;case n0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wo=new H;function W_(){gt.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),e=Wo.y.toFixed(4),t=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Y_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xr(i){return i!==""}function Md(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(i){return i.replace($_,K_)}var Z_=new Map;function K_(i,e){let t=ft[e];if(t===void 0){let n=Z_.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vc(t)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(i){return i.replace(j_,J_)}function J_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Td(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Q_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ya?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===yh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case lr:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function nx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sf:e="ENVMAP_BLENDING_MULTIPLY";break;case e0:e="ENVMAP_BLENDING_MIX";break;case t0:e="ENVMAP_BLENDING_ADD";break}return e}function ix(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function sx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Q_(t),c=ex(t),h=tx(t),u=nx(t),d=ix(t),f=X_(t),g=Y_(r),_=s.createProgram(),y,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(y=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?ft.tonemapping_pars_fragment:"",t.toneMapping!==ji?V_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,G_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=Vc(o),o=Md(o,t),o=bd(o,t),a=Vc(a),a=Md(a,t),a=bd(a,t),o=wd(o),a=wd(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=E+y+o,m=E+p+a,b=xd(s,s.VERTEX_SHADER,x),T=xd(s,s.FRAGMENT_SHADER,m);s.attachShader(_,b),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(L){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(b).trim(),G=s.getShaderInfoLog(T).trim(),$=!0,U=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,T);else{let le=vd(s,b,"vertex"),J=vd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+le+`
`+J)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||G==="")&&(U=!1);U&&(L.diagnostics={runnable:$,programLog:k,vertexShader:{log:z,prefix:y},fragmentShader:{log:G,prefix:p}})}s.deleteShader(b),s.deleteShader(T),S=new rr(s,_),M=q_(s,_)}let S;this.getUniforms=function(){return S===void 0&&w(this),S};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,O_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}var rx=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xc(e),t.set(e,n)),n}},Xc=class{constructor(e){this.id=rx++,this.code=e,this.usedTimes=0}};function ox(i,e,t,n,s,r,o){let a=new no,l=new Wc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function y(M,v,L,k,z){let G=k.fog,$=z.geometry,U=M.isMeshStandardMaterial?k.environment:null,le=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),J=le&&le.mapping===qa?le.image.height:null,se=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ge=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ce=ge!==void 0?ge.length:0,we=0;$.morphAttributes.position!==void 0&&(we=1),$.morphAttributes.normal!==void 0&&(we=2),$.morphAttributes.color!==void 0&&(we=3);let Pe,F,pe,I;if(se){let Ze=fi[se];Pe=Ze.vertexShader,F=Ze.fragmentShader}else Pe=M.vertexShader,F=M.fragmentShader,l.update(M),pe=l.getVertexShaderID(M),I=l.getFragmentShaderID(M);let A=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),W=z.isInstancedMesh===!0,q=z.isBatchedMesh===!0,Y=!!M.map,V=!!M.matcap,Z=!!le,D=!!M.aoMap,ue=!!M.lightMap,K=!!M.bumpMap,_e=!!M.normalMap,ye=!!M.displacementMap,Re=!!M.emissiveMap,Ce=!!M.metalnessMap,P=!!M.roughnessMap,R=M.anisotropy>0,X=M.clearcoat>0,j=M.dispersion>0,ae=M.iridescence>0,Q=M.sheen>0,Se=M.transmission>0,re=R&&!!M.anisotropyMap,me=X&&!!M.clearcoatMap,Le=X&&!!M.clearcoatNormalMap,Me=X&&!!M.clearcoatRoughnessMap,Ue=ae&&!!M.iridescenceMap,We=ae&&!!M.iridescenceThicknessMap,Ye=Q&&!!M.sheenColorMap,Oe=Q&&!!M.sheenRoughnessMap,et=!!M.specularMap,Te=!!M.specularColorMap,Ee=!!M.specularIntensityMap,B=Se&&!!M.transmissionMap,oe=Se&&!!M.thicknessMap,ne=!!M.gradientMap,de=!!M.alphaMap,De=M.alphaTest>0,Ne=!!M.alphaHash,tt=!!M.extensions,mt=ji;M.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Ut={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:Pe,fragmentShader:F,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:I,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:q,batchingColor:q&&z._colorsTexture!==null,instancing:W,instancingColor:W&&z.instanceColor!==null,instancingMorph:W&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:dn,alphaToCoverage:!!M.alphaToCoverage,map:Y,matcap:V,envMap:Z,envMapMode:Z&&le.mapping,envMapCubeUVHeight:J,aoMap:D,lightMap:ue,bumpMap:K,normalMap:_e,displacementMap:d&&ye,emissiveMap:Re,normalMapObjectSpace:_e&&M.normalMapType===a0,normalMapTangentSpace:_e&&M.normalMapType===gf,metalnessMap:Ce,roughnessMap:P,anisotropy:R,anisotropyMap:re,clearcoat:X,clearcoatMap:me,clearcoatNormalMap:Le,clearcoatRoughnessMap:Me,dispersion:j,iridescence:ae,iridescenceMap:Ue,iridescenceThicknessMap:We,sheen:Q,sheenColorMap:Ye,sheenRoughnessMap:Oe,specularMap:et,specularColorMap:Te,specularIntensityMap:Ee,transmission:Se,transmissionMap:B,thicknessMap:oe,gradientMap:ne,opaque:M.transparent===!1&&M.blending===tr&&M.alphaToCoverage===!1,alphaMap:de,alphaTest:De,alphaHash:Ne,combine:M.combine,mapUv:Y&&_(M.map.channel),aoMapUv:D&&_(M.aoMap.channel),lightMapUv:ue&&_(M.lightMap.channel),bumpMapUv:K&&_(M.bumpMap.channel),normalMapUv:_e&&_(M.normalMap.channel),displacementMapUv:ye&&_(M.displacementMap.channel),emissiveMapUv:Re&&_(M.emissiveMap.channel),metalnessMapUv:Ce&&_(M.metalnessMap.channel),roughnessMapUv:P&&_(M.roughnessMap.channel),anisotropyMapUv:re&&_(M.anisotropyMap.channel),clearcoatMapUv:me&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Le&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:We&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(M.sheenRoughnessMap.channel),specularMapUv:et&&_(M.specularMap.channel),specularColorMapUv:Te&&_(M.specularColorMap.channel),specularIntensityMapUv:Ee&&_(M.specularIntensityMap.channel),transmissionMapUv:B&&_(M.transmissionMap.channel),thicknessMapUv:oe&&_(M.thicknessMap.channel),alphaMapUv:de&&_(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(_e||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(Y||de),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:O,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:we,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Y&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===It,decodeVideoTextureEmissive:Re&&M.emissiveMap.isVideoTexture===!0&&gt.getTransfer(M.emissiveMap.colorSpace)===It,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Et,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:tt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&M.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)v.push(L),v.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(E(v,M),x(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function E(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function x(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function m(M){let v=g[M.type],L;if(v){let k=fi[v];L=rs.clone(k.uniforms)}else L=M.uniforms;return L}function b(M,v){let L;for(let k=0,z=h.length;k<z;k++){let G=h[k];if(G.cacheKey===v){L=G,++L.usedTimes;break}}return L===void 0&&(L=new sx(i,v,M,r),h.push(L)),L}function T(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function S(){l.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:m,acquireProgram:b,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:S}}function ax(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,y){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:y},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=y),e++,p}function a(u,d,f,g,_,y){let p=o(u,d,f,g,_,y);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,y){let p=o(u,d,f,g,_,y);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||lx),n.length>1&&n.sort(d||Sd),s.length>1&&s.sort(d||Sd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function cx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Rd,i.set(n,[o])):s>=r.length?(o=new Rd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new xe};break;case"SpotLight":t={position:new H,direction:new H,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dx=0;function fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new hx,t=ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new it,o=new it;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,y=0,p=0,E=0,x=0,m=0,b=0,T=0,w=0;c.sort(fx);for(let M=0,v=c.length;M<v;M++){let L=c[M],k=L.color,z=L.intensity,G=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*z,u+=k.g*z,d+=k.b*z;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],z);w++}else if(L.isDirectionalLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let le=L.shadow,J=t.get(L);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=L.shadow.matrix,E++}n.directional[f]=U,f++}else if(L.isSpotLight){let U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(k).multiplyScalar(z),U.distance=G,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[_]=U;let le=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,le.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=le.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=$,m++}_++}else if(L.isRectAreaLight){let U=e.get(L);U.color.copy(k).multiplyScalar(z),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=U,y++}else if(L.isPointLight){let U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let le=L.shadow,J=t.get(L);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,J.shadowCameraNear=le.camera.near,J.shadowCameraFar=le.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=U,g++}else if(L.isHemisphereLight){let U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(z),U.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=U,p++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==f||S.pointLength!==g||S.spotLength!==_||S.rectAreaLength!==y||S.hemiLength!==p||S.numDirectionalShadows!==E||S.numPointShadows!==x||S.numSpotShadows!==m||S.numSpotMaps!==b||S.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=m+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,S.directionalLength=f,S.pointLength=g,S.spotLength=_,S.rectAreaLength=y,S.hemiLength=p,S.numDirectionalShadows=E,S.numPointShadows=x,S.numSpotShadows=m,S.numSpotMaps=b,S.numLightProbes=w,n.version=dx++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,y=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let x=c[p];if(x.isDirectionalLight){let m=n.directional[u];m.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(y),u++}else if(x.isSpotLight){let m=n.spot[f];m.position.setFromMatrixPosition(x.matrixWorld),m.position.applyMatrix4(y),m.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(y),f++}else if(x.isRectAreaLight){let m=n.rectArea[g];m.position.setFromMatrixPosition(x.matrixWorld),m.position.applyMatrix4(y),o.identity(),r.copy(x.matrixWorld),r.premultiply(y),o.extractRotation(r),m.halfWidth.set(x.width*.5,0,0),m.halfHeight.set(0,x.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let m=n.point[d];m.position.setFromMatrixPosition(x.matrixWorld),m.position.applyMatrix4(y),d++}else if(x.isHemisphereLight){let m=n.hemi[_];m.direction.setFromMatrixPosition(x.matrixWorld),m.direction.transformDirection(y),_++}}}return{setup:a,setupView:l,state:n}}function Ad(i){let e=new px(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function mx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ad(i),e.set(s,[a])):r>=o.length?(a=new Ad(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yc=class extends Pn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qc=class extends Pn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`;function _x(i,e,t){let n=new io,s=new be,r=new be,o=new bt,a=new Yc({depthPacking:o0}),l=new qc,c={},h=t.maxTextureSize,u={[mi]:ln,[ln]:mi,[Et]:Et},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:gx,fragmentShader:yx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new C(g,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let p=this.type;this.render=function(T,w,S){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(pi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=p!==Ai&&this.type===Ai,G=p===Ai&&this.type!==Ai;for(let $=0,U=T.length;$<U;$++){let le=T[$],J=le.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let se=J.getFrameExtents();if(s.multiply(se),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,J.mapSize.y=r.y)),J.map===null||z===!0||G===!0){let ce=this.type!==Ai?{minFilter:xn,magFilter:xn}:{};J.map!==null&&J.map.dispose(),J.map=new pn(s.x,s.y,ce),J.map.texture.name=le.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let ge=J.getViewportCount();for(let ce=0;ce<ge;ce++){let we=J.getViewport(ce);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),k.viewport(o),J.updateMatrices(le,ce),n=J.getFrustum(),m(w,S,J.camera,le,this.type)}J.isPointLightShadow!==!0&&this.type===Ai&&E(J,S),J.needsUpdate=!1}p=this.type,y.needsUpdate=!1,i.setRenderTarget(M,v,L)};function E(T,w){let S=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,S,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,S,f,_,null)}function x(T,w,S,M){let v=null,L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)v=L;else if(v=S.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let k=v.uuid,z=w.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let $=G[z];$===void 0&&($=v.clone(),G[z]=$,w.addEventListener("dispose",b)),v=$}if(v.visible=w.visible,v.wireframe=w.wireframe,M===Ai?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,S.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=i.properties.get(v);k.light=S}return v}function m(T,w,S,M,v){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Ai)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let z=e.update(T),G=T.material;if(Array.isArray(G)){let $=z.groups;for(let U=0,le=$.length;U<le;U++){let J=$[U],se=G[J.materialIndex];if(se&&se.visible){let ge=x(T,se,M,v);T.onBeforeShadow(i,T,w,S,z,ge,J),i.renderBufferDirect(S,null,z,ge,T,J),T.onAfterShadow(i,T,w,S,z,ge,J)}}}else if(G.visible){let $=x(T,G,M,v);T.onBeforeShadow(i,T,w,S,z,$,null),i.renderBufferDirect(S,null,z,$,T,null),T.onAfterShadow(i,T,w,S,z,$,null)}}let k=T.children;for(let z=0,G=k.length;z<G;z++)m(k[z],w,S,M,v)}function b(T){T.target.removeEventListener("dispose",b);for(let S in c){let M=c[S],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var xx={[ec]:tc,[nc]:rc,[ic]:oc,[or]:sc,[tc]:ec,[rc]:nc,[oc]:ic,[sc]:or};function Ex(i,e){function t(){let B=!1,oe=new bt,ne=null,de=new bt(0,0,0,0);return{setMask:function(De){ne!==De&&!B&&(i.colorMask(De,De,De,De),ne=De)},setLocked:function(De){B=De},setClear:function(De,Ne,tt,mt,Ut){Ut===!0&&(De*=mt,Ne*=mt,tt*=mt),oe.set(De,Ne,tt,mt),de.equals(oe)===!1&&(i.clearColor(De,Ne,tt,mt),de.copy(oe))},reset:function(){B=!1,ne=null,de.set(-1,0,0,0)}}}function n(){let B=!1,oe=!1,ne=null,de=null,De=null;return{setReversed:function(Ne){if(oe!==Ne){let tt=e.get("EXT_clip_control");oe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let mt=De;De=null,this.setClear(mt)}oe=Ne},getReversed:function(){return oe},setTest:function(Ne){Ne?A(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(Ne){ne!==Ne&&!B&&(i.depthMask(Ne),ne=Ne)},setFunc:function(Ne){if(oe&&(Ne=xx[Ne]),de!==Ne){switch(Ne){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Ne}},setLocked:function(Ne){B=Ne},setClear:function(Ne){De!==Ne&&(oe&&(Ne=1-Ne),i.clearDepth(Ne),De=Ne)},reset:function(){B=!1,ne=null,de=null,De=null,oe=!1}}}function s(){let B=!1,oe=null,ne=null,de=null,De=null,Ne=null,tt=null,mt=null,Ut=null;return{setTest:function(Ze){B||(Ze?A(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(Ze){oe!==Ze&&!B&&(i.stencilMask(Ze),oe=Ze)},setFunc:function(Ze,qt,Vt){(ne!==Ze||de!==qt||De!==Vt)&&(i.stencilFunc(Ze,qt,Vt),ne=Ze,de=qt,De=Vt)},setOp:function(Ze,qt,Vt){(Ne!==Ze||tt!==qt||mt!==Vt)&&(i.stencilOp(Ze,qt,Vt),Ne=Ze,tt=qt,mt=Vt)},setLocked:function(Ze){B=Ze},setClear:function(Ze){Ut!==Ze&&(i.clearStencil(Ze),Ut=Ze)},reset:function(){B=!1,oe=null,ne=null,de=null,De=null,Ne=null,tt=null,mt=null,Ut=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,y=null,p=null,E=null,x=null,m=null,b=null,T=null,w=new xe(0,0,0),S=0,M=!1,v=null,L=null,k=null,z=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,le=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(J)[1]),U=le>=1):J.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),U=le>=2);let se=null,ge={},ce=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Pe=new bt().fromArray(ce),F=new bt().fromArray(we);function pe(B,oe,ne,de){let De=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(B,Ne),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ne;tt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(oe+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Ne}let I={};I[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),A(i.DEPTH_TEST),o.setFunc(or),K(!1),_e(Pu),A(i.CULL_FACE),D(pi);function A(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function O(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function W(B,oe){return u[B]!==oe?(i.bindFramebuffer(B,oe),u[B]=oe,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function q(B,oe){let ne=f,de=!1;if(B){ne=d.get(oe),ne===void 0&&(ne=[],d.set(oe,ne));let De=B.textures;if(ne.length!==De.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,tt=De.length;Ne<tt;Ne++)ne[Ne]=i.COLOR_ATTACHMENT0+Ne;ne.length=De.length,de=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,de=!0);de&&i.drawBuffers(ne)}function Y(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let V={[xs]:i.FUNC_ADD,[Up]:i.FUNC_SUBTRACT,[Op]:i.FUNC_REVERSE_SUBTRACT};V[Fp]=i.MIN,V[kp]=i.MAX;let Z={[zp]:i.ZERO,[Gp]:i.ONE,[Vp]:i.SRC_COLOR,[Jl]:i.SRC_ALPHA,[Zp]:i.SRC_ALPHA_SATURATE,[qp]:i.DST_COLOR,[Xp]:i.DST_ALPHA,[Wp]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[$p]:i.ONE_MINUS_DST_COLOR,[Yp]:i.ONE_MINUS_DST_ALPHA,[Kp]:i.CONSTANT_COLOR,[jp]:i.ONE_MINUS_CONSTANT_COLOR,[Jp]:i.CONSTANT_ALPHA,[Qp]:i.ONE_MINUS_CONSTANT_ALPHA};function D(B,oe,ne,de,De,Ne,tt,mt,Ut,Ze){if(B===pi){_===!0&&(O(i.BLEND),_=!1);return}if(_===!1&&(A(i.BLEND),_=!0),B!==Bp){if(B!==y||Ze!==M){if((p!==xs||m!==xs)&&(i.blendEquation(i.FUNC_ADD),p=xs,m=xs),Ze)switch(B){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qt:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}E=null,x=null,b=null,T=null,w.set(0,0,0),S=0,y=B,M=Ze}return}De=De||oe,Ne=Ne||ne,tt=tt||de,(oe!==p||De!==m)&&(i.blendEquationSeparate(V[oe],V[De]),p=oe,m=De),(ne!==E||de!==x||Ne!==b||tt!==T)&&(i.blendFuncSeparate(Z[ne],Z[de],Z[Ne],Z[tt]),E=ne,x=de,b=Ne,T=tt),(mt.equals(w)===!1||Ut!==S)&&(i.blendColor(mt.r,mt.g,mt.b,Ut),w.copy(mt),S=Ut),y=B,M=!1}function ue(B,oe){B.side===Et?O(i.CULL_FACE):A(i.CULL_FACE);let ne=B.side===ln;oe&&(ne=!ne),K(ne),B.blending===tr&&B.transparent===!1?D(pi):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let de=B.stencilWrite;a.setTest(de),de&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Re(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?A(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(B){v!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),v=B)}function _e(B){B!==Np?(A(i.CULL_FACE),B!==L&&(B===Pu?i.cullFace(i.BACK):B===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),L=B}function ye(B){B!==k&&(U&&i.lineWidth(B),k=B)}function Re(B,oe,ne){B?(A(i.POLYGON_OFFSET_FILL),(z!==oe||G!==ne)&&(i.polygonOffset(oe,ne),z=oe,G=ne)):O(i.POLYGON_OFFSET_FILL)}function Ce(B){B?A(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+$-1),se!==B&&(i.activeTexture(B),se=B)}function R(B,oe,ne){ne===void 0&&(se===null?ne=i.TEXTURE0+$-1:ne=se);let de=ge[ne];de===void 0&&(de={type:void 0,texture:void 0},ge[ne]=de),(de.type!==B||de.texture!==oe)&&(se!==ne&&(i.activeTexture(ne),se=ne),i.bindTexture(B,oe||I[B]),de.type=B,de.texture=oe)}function X(){let B=ge[se];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(B){Pe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Pe.copy(B))}function Oe(B){F.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),F.copy(B))}function et(B,oe){let ne=c.get(oe);ne===void 0&&(ne=new WeakMap,c.set(oe,ne));let de=ne.get(B);de===void 0&&(de=i.getUniformBlockIndex(oe,B.name),ne.set(B,de))}function Te(B,oe){let de=c.get(oe).get(B);l.get(oe)!==de&&(i.uniformBlockBinding(oe,de,B.__bindingPointIndex),l.set(oe,de))}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,ge={},u={},d=new WeakMap,f=[],g=null,_=!1,y=null,p=null,E=null,x=null,m=null,b=null,T=null,w=new xe(0,0,0),S=0,M=!1,v=null,L=null,k=null,z=null,G=null,Pe.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:A,disable:O,bindFramebuffer:W,drawBuffers:q,useProgram:Y,setBlending:D,setMaterial:ue,setFlipSided:K,setCullFace:_e,setLineWidth:ye,setPolygonOffset:Re,setScissorTest:Ce,activeTexture:P,bindTexture:R,unbindTexture:X,compressedTexImage2D:j,compressedTexImage3D:ae,texImage2D:Ue,texImage3D:We,updateUBOMapping:et,uniformBlockBinding:Te,texStorage2D:Le,texStorage3D:Me,texSubImage2D:Q,texSubImage3D:Se,compressedTexSubImage2D:re,compressedTexSubImage3D:me,scissor:Ye,viewport:Oe,reset:Ee}}function Cd(i,e,t,n){let s=vx(n);switch(t){case cf:return i*e;case uf:return i*e;case df:return i*e*2;case Rh:return i*e/s.components*s.byteLength;case Ah:return i*e/s.components*s.byteLength;case ff:return i*e*2/s.components*s.byteLength;case Ch:return i*e*2/s.components*s.byteLength;case hf:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Ph:return i*e*4/s.components*s.byteLength;case aa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(e,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(e,8)/2;case dc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ua:case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pf:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vx(i){switch(i){case Di:case of:return{byteLength:1,components:1};case eo:case af:case un:return{byteLength:2,components:1};case Th:case Sh:return{byteLength:2,components:4};case vs:case wh:case bn:return{byteLength:4,components:1};case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Mx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return f?new OffscreenCanvas(P,R):to("canvas")}function _(P,R,X){let j=1,ae=Ce(P);if((ae.width>X||ae.height>X)&&(j=X/Math.max(ae.width,ae.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(j*ae.width),Se=Math.floor(j*ae.height);u===void 0&&(u=g(Q,Se));let re=R?g(Q,Se):u;return re.width=Q,re.height=Se,re.getContext("2d").drawImage(P,0,0,Q,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Q+"x"+Se+")."),re}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function y(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,R,X,j,ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=R;if(R===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8)),R===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),R===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8)),R===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),R===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),R===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),R===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),R===i.RGBA){let Se=ae?Za:gt.getTransfer(j);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=Se===It?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function m(P,R){let X;return P?R===null||R===vs||R===cr?X=i.DEPTH24_STENCIL8:R===bn?X=i.DEPTH32F_STENCIL8:R===eo&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vs||R===cr?X=i.DEPTH_COMPONENT24:R===bn?X=i.DEPTH_COMPONENT32F:R===eo&&(X=i.DEPTH_COMPONENT16),X}function b(P,R){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==Xt?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function T(P){let R=P.target;R.removeEventListener("dispose",T),S(R),R.isVideoTexture&&h.delete(R)}function w(P){let R=P.target;R.removeEventListener("dispose",w),v(R)}function S(P){let R=n.get(P);if(R.__webglInit===void 0)return;let X=P.source,j=d.get(X);if(j){let ae=j[R.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(P),Object.keys(j).length===0&&d.delete(X)}n.remove(P)}function M(P){let R=n.get(P);i.deleteTexture(R.__webglTexture);let X=P.source,j=d.get(X);delete j[R.__cacheKey],o.memory.textures--}function v(P){let R=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let ae=0;ae<R.__webglFramebuffer[j].length;ae++)i.deleteFramebuffer(R.__webglFramebuffer[j][ae]);else i.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)i.deleteFramebuffer(R.__webglFramebuffer[j]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X=P.textures;for(let j=0,ae=X.length;j<ae;j++){let Q=n.get(X[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(X[j])}n.remove(P)}let L=0;function k(){L=0}function z(){let P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function G(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function $(P,R){let X=n.get(P);if(P.isVideoTexture&&ye(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(X,P,R);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+R)}function U(P,R){let X=n.get(P);if(P.version>0&&X.__version!==P.version){F(X,P,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+R)}function le(P,R){let X=n.get(P);if(P.version>0&&X.__version!==P.version){F(X,P,R);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+R)}function J(P,R){let X=n.get(P);if(P.version>0&&X.__version!==P.version){pe(X,P,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+R)}let se={[gi]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},ge={[xn]:i.NEAREST,[bh]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},ce={[l0]:i.NEVER,[p0]:i.ALWAYS,[c0]:i.LESS,[yf]:i.LEQUAL,[h0]:i.EQUAL,[f0]:i.GEQUAL,[u0]:i.GREATER,[d0]:i.NOTEQUAL};function we(P,R){if(R.type===bn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Xt||R.magFilter===Yr||R.magFilter===Js||R.magFilter===li||R.minFilter===Xt||R.minFilter===Yr||R.minFilter===Js||R.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,se[R.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,se[R.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,se[R.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ge[R.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ge[R.minFilter]),R.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ce[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xn||R.minFilter!==Js&&R.minFilter!==li||R.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Pe(P,R){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",T));let j=R.source,ae=d.get(j);ae===void 0&&(ae={},d.set(j,ae));let Q=G(R);if(Q!==P.__cacheKey){ae[Q]===void 0&&(ae[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ae[Q].usedTimes++;let Se=ae[P.__cacheKey];Se!==void 0&&(ae[P.__cacheKey].usedTimes--,Se.usedTimes===0&&M(R)),P.__cacheKey=Q,P.__webglTexture=ae[Q].texture}return X}function F(P,R,X){let j=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(j=i.TEXTURE_3D);let ae=Pe(P,R),Q=R.source;t.bindTexture(j,P.__webglTexture,i.TEXTURE0+X);let Se=n.get(Q);if(Q.version!==Se.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);let re=gt.getPrimaries(gt.workingColorSpace),me=R.colorSpace===Zi?null:gt.getPrimaries(R.colorSpace),Le=R.colorSpace===Zi||re===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Me=_(R.image,!1,s.maxTextureSize);Me=Re(R,Me);let Ue=r.convert(R.format,R.colorSpace),We=r.convert(R.type),Ye=x(R.internalFormat,Ue,We,R.colorSpace,R.isVideoTexture);we(j,R);let Oe,et=R.mipmaps,Te=R.isVideoTexture!==!0,Ee=Se.__version===void 0||ae===!0,B=Q.dataReady,oe=b(R,Me);if(R.isDepthTexture)Ye=m(R.format===hr,R.type),Ee&&(Te?t.texStorage2D(i.TEXTURE_2D,1,Ye,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,Ye,Me.width,Me.height,0,Ue,We,null));else if(R.isDataTexture)if(et.length>0){Te&&Ee&&t.texStorage2D(i.TEXTURE_2D,oe,Ye,et[0].width,et[0].height);for(let ne=0,de=et.length;ne<de;ne++)Oe=et[ne],Te?B&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Oe.width,Oe.height,Ue,We,Oe.data):t.texImage2D(i.TEXTURE_2D,ne,Ye,Oe.width,Oe.height,0,Ue,We,Oe.data);R.generateMipmaps=!1}else Te?(Ee&&t.texStorage2D(i.TEXTURE_2D,oe,Ye,Me.width,Me.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,Ue,We,Me.data)):t.texImage2D(i.TEXTURE_2D,0,Ye,Me.width,Me.height,0,Ue,We,Me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Te&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Ye,et[0].width,et[0].height,Me.depth);for(let ne=0,de=et.length;ne<de;ne++)if(Oe=et[ne],R.format!==Wn)if(Ue!==null)if(Te){if(B)if(R.layerUpdates.size>0){let De=Cd(Oe.width,Oe.height,R.format,R.type);for(let Ne of R.layerUpdates){let tt=Oe.data.subarray(Ne*De/Oe.data.BYTES_PER_ELEMENT,(Ne+1)*De/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ne,Oe.width,Oe.height,1,Ue,tt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Oe.width,Oe.height,Me.depth,Ue,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ye,Oe.width,Oe.height,Me.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Oe.width,Oe.height,Me.depth,Ue,We,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ye,Oe.width,Oe.height,Me.depth,0,Ue,We,Oe.data)}else{Te&&Ee&&t.texStorage2D(i.TEXTURE_2D,oe,Ye,et[0].width,et[0].height);for(let ne=0,de=et.length;ne<de;ne++)Oe=et[ne],R.format!==Wn?Ue!==null?Te?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Oe.width,Oe.height,Ue,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ye,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?B&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Oe.width,Oe.height,Ue,We,Oe.data):t.texImage2D(i.TEXTURE_2D,ne,Ye,Oe.width,Oe.height,0,Ue,We,Oe.data)}else if(R.isDataArrayTexture)if(Te){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Ye,Me.width,Me.height,Me.depth),B)if(R.layerUpdates.size>0){let ne=Cd(Me.width,Me.height,R.format,R.type);for(let de of R.layerUpdates){let De=Me.data.subarray(de*ne/Me.data.BYTES_PER_ELEMENT,(de+1)*ne/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,Me.width,Me.height,1,Ue,We,De)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ue,We,Me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,Me.width,Me.height,Me.depth,0,Ue,We,Me.data);else if(R.isData3DTexture)Te?(Ee&&t.texStorage3D(i.TEXTURE_3D,oe,Ye,Me.width,Me.height,Me.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ue,We,Me.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,Me.width,Me.height,Me.depth,0,Ue,We,Me.data);else if(R.isFramebufferTexture){if(Ee)if(Te)t.texStorage2D(i.TEXTURE_2D,oe,Ye,Me.width,Me.height);else{let ne=Me.width,de=Me.height;for(let De=0;De<oe;De++)t.texImage2D(i.TEXTURE_2D,De,Ye,ne,de,0,Ue,We,null),ne>>=1,de>>=1}}else if(et.length>0){if(Te&&Ee){let ne=Ce(et[0]);t.texStorage2D(i.TEXTURE_2D,oe,Ye,ne.width,ne.height)}for(let ne=0,de=et.length;ne<de;ne++)Oe=et[ne],Te?B&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ue,We,Oe):t.texImage2D(i.TEXTURE_2D,ne,Ye,Ue,We,Oe);R.generateMipmaps=!1}else if(Te){if(Ee){let ne=Ce(Me);t.texStorage2D(i.TEXTURE_2D,oe,Ye,ne.width,ne.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,We,Me)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Ue,We,Me);y(R)&&p(j),Se.__version=Q.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function pe(P,R,X){if(R.image.length!==6)return;let j=Pe(P,R),ae=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let Q=n.get(ae);if(ae.version!==Q.__version||j===!0){t.activeTexture(i.TEXTURE0+X);let Se=gt.getPrimaries(gt.workingColorSpace),re=R.colorSpace===Zi?null:gt.getPrimaries(R.colorSpace),me=R.colorSpace===Zi||Se===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Le=R.isCompressedTexture||R.image[0].isCompressedTexture,Me=R.image[0]&&R.image[0].isDataTexture,Ue=[];for(let de=0;de<6;de++)!Le&&!Me?Ue[de]=_(R.image[de],!0,s.maxCubemapSize):Ue[de]=Me?R.image[de].image:R.image[de],Ue[de]=Re(R,Ue[de]);let We=Ue[0],Ye=r.convert(R.format,R.colorSpace),Oe=r.convert(R.type),et=x(R.internalFormat,Ye,Oe,R.colorSpace),Te=R.isVideoTexture!==!0,Ee=Q.__version===void 0||j===!0,B=ae.dataReady,oe=b(R,We);we(i.TEXTURE_CUBE_MAP,R);let ne;if(Le){Te&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,et,We.width,We.height);for(let de=0;de<6;de++){ne=Ue[de].mipmaps;for(let De=0;De<ne.length;De++){let Ne=ne[De];R.format!==Wn?Ye!==null?Te?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,0,0,Ne.width,Ne.height,Ye,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,et,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,0,0,Ne.width,Ne.height,Ye,Oe,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De,et,Ne.width,Ne.height,0,Ye,Oe,Ne.data)}}}else{if(ne=R.mipmaps,Te&&Ee){ne.length>0&&oe++;let de=Ce(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,et,de.width,de.height)}for(let de=0;de<6;de++)if(Me){Te?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ue[de].width,Ue[de].height,Ye,Oe,Ue[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,et,Ue[de].width,Ue[de].height,0,Ye,Oe,Ue[de].data);for(let De=0;De<ne.length;De++){let tt=ne[De].image[de].image;Te?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,0,0,tt.width,tt.height,Ye,Oe,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,et,tt.width,tt.height,0,Ye,Oe,tt.data)}}else{Te?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ye,Oe,Ue[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,et,Ye,Oe,Ue[de]);for(let De=0;De<ne.length;De++){let Ne=ne[De];Te?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,0,0,Ye,Oe,Ne.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,De+1,et,Ye,Oe,Ne.image[de])}}}y(R)&&p(i.TEXTURE_CUBE_MAP),Q.__version=ae.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function I(P,R,X,j,ae,Q){let Se=r.convert(X.format,X.colorSpace),re=r.convert(X.type),me=x(X.internalFormat,Se,re,X.colorSpace),Le=n.get(R),Me=n.get(X);if(Me.__renderTarget=R,!Le.__hasExternalTextures){let Ue=Math.max(1,R.width>>Q),We=Math.max(1,R.height>>Q);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Q,me,Ue,We,R.depth,0,Se,re,null):t.texImage2D(ae,Q,me,Ue,We,0,Se,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),_e(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ae,Me.__webglTexture,0,K(R)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ae,Me.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function A(P,R,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),R.depthBuffer){let j=R.depthTexture,ae=j&&j.isDepthTexture?j.type:null,Q=m(R.stencilBuffer,ae),Se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=K(R);_e(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Q,R.width,R.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,P)}else{let j=R.textures;for(let ae=0;ae<j.length;ae++){let Q=j[ae],Se=r.convert(Q.format,Q.colorSpace),re=r.convert(Q.type),me=x(Q.internalFormat,Se,re,Q.colorSpace),Le=K(R);X&&_e(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,me,R.width,R.height):_e(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,me,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function O(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(R.depthTexture);j.__renderTarget=R,(!j.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),$(R.depthTexture,0);let ae=j.__webglTexture,Q=K(R);if(R.depthTexture.format===nr)_e(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(R.depthTexture.format===hr)_e(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function W(P){let R=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),j){let ae=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,j.removeEventListener("dispose",ae)};j.addEventListener("dispose",ae),R.__depthDisposeCallback=ae}R.__boundDepthTexture=j}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");O(R.__webglFramebuffer,P)}else if(X){R.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[j]),R.__webglDepthbuffer[j]===void 0)R.__webglDepthbuffer[j]=i.createRenderbuffer(),A(R.__webglDepthbuffer[j],P,!1);else{let ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),A(R.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(P,R,X){let j=n.get(P);R!==void 0&&I(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&W(P)}function Y(P){let R=P.texture,X=n.get(P),j=n.get(R);P.addEventListener("dispose",w);let ae=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Se=ae.length>1;if(Se||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=R.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let re=0;re<6;re++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[re]=[];for(let me=0;me<R.mipmaps.length;me++)X.__webglFramebuffer[re][me]=i.createFramebuffer()}else X.__webglFramebuffer[re]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let re=0;re<R.mipmaps.length;re++)X.__webglFramebuffer[re]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Se)for(let re=0,me=ae.length;re<me;re++){let Le=n.get(ae[re]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&_e(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let re=0;re<ae.length;re++){let me=ae[re];X.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[re]);let Le=r.convert(me.format,me.colorSpace),Me=r.convert(me.type),Ue=x(me.internalFormat,Le,Me,me.colorSpace,P.isXRRenderTarget===!0),We=K(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Ue,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,X.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),A(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),we(i.TEXTURE_CUBE_MAP,R);for(let re=0;re<6;re++)if(R.mipmaps&&R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)I(X.__webglFramebuffer[re][me],P,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,me);else I(X.__webglFramebuffer[re],P,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);y(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let re=0,me=ae.length;re<me;re++){let Le=ae[re],Me=n.get(Le);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture),we(i.TEXTURE_2D,Le),I(X.__webglFramebuffer,P,Le,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),y(Le)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,j.__webglTexture),we(re,R),R.mipmaps&&R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)I(X.__webglFramebuffer[me],P,R,i.COLOR_ATTACHMENT0,re,me);else I(X.__webglFramebuffer,P,R,i.COLOR_ATTACHMENT0,re,0);y(R)&&p(re),t.unbindTexture()}P.depthBuffer&&W(P)}function V(P){let R=P.textures;for(let X=0,j=R.length;X<j;X++){let ae=R[X];if(y(ae)){let Q=E(P),Se=n.get(ae).__webglTexture;t.bindTexture(Q,Se),p(Q),t.unbindTexture()}}}let Z=[],D=[];function ue(P){if(P.samples>0){if(_e(P)===!1){let R=P.textures,X=P.width,j=P.height,ae=i.COLOR_BUFFER_BIT,Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(P),re=R.length>1;if(re)for(let me=0;me<R.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let me=0;me<R.length;me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);let Le=n.get(R[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,X,j,0,0,X,j,ae,i.NEAREST),l===!0&&(Z.length=0,D.length=0,Z.push(i.COLOR_ATTACHMENT0+me),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Z.push(Q),D.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let me=0;me<R.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,Se.__webglColorRenderbuffer[me]);let Le=n.get(R[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let R=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function K(P){return Math.min(s.maxSamples,P.samples)}function _e(P){let R=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ye(P){let R=o.render.frame;h.get(P)!==R&&(h.set(P,R),P.update())}function Re(P,R){let X=P.colorSpace,j=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==dn&&X!==Zi&&(gt.getTransfer(X)===It?(j!==Wn||ae!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function Ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=U,this.setTexture3D=le,this.setTextureCube=J,this.rebindTextures=q,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=I,this.useMultisampledRTT=_e}function bx(i,e){function t(n,s=Zi){let r,o=gt.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return i.BYTE;if(n===af)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===wh)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===cf)return i.ALPHA;if(n===hf)return i.RGB;if(n===Wn)return i.RGBA;if(n===uf)return i.LUMINANCE;if(n===df)return i.LUMINANCE_ALPHA;if(n===nr)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Rh)return i.RED;if(n===Ah)return i.RED_INTEGER;if(n===ff)return i.RG;if(n===Ch)return i.RG_INTEGER;if(n===Ph)return i.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ha)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mc||n===gc||n===yc||n===_c||n===xc||n===Ec||n===vc||n===Mc||n===bc||n===wc||n===Tc||n===Sc||n===Rc||n===Ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_c)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===Cc||n===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pf||n===Ic||n===Lc||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $c=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ae=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wx={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let y=t.getJointPose(_,n),p=this._getHandJoint(c,_);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:Tx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new C(new wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Zc,y=t.getContextAttributes(),p=null,E=null,x=[],m=[],b=new be,T=null,w=new tn;w.viewport=new bt;let S=new tn;S.viewport=new bt;let M=[w,S],v=new $c,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let pe=x[F];return pe===void 0&&(pe=new $r,x[F]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(F){let pe=x[F];return pe===void 0&&(pe=new $r,x[F]=pe),pe.getGripSpace()},this.getHand=function(F){let pe=x[F];return pe===void 0&&(pe=new $r,x[F]=pe),pe.getHandSpace()};function z(F){let pe=m.indexOf(F.inputSource);if(pe===-1)return;let I=x[pe];I!==void 0&&(I.update(F.inputSource,F.frame,c||o),I.dispatchEvent({type:F.type,data:F.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let F=0;F<x.length;F++){let pe=m[F];pe!==null&&(m[F]=null,x[F].disconnect(pe))}L=null,k=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,E=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0){let pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new pn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let pe=null,I=null,A=null;y.depth&&(A=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?hr:nr,I=y.stencil?cr:vs);let O={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(O),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new pn(d.textureWidth,d.textureHeight,{format:Wn,type:Di,depthTexture:new xa(d.textureWidth,d.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(F){for(let pe=0;pe<F.removed.length;pe++){let I=F.removed[pe],A=m.indexOf(I);A>=0&&(m[A]=null,x[A].disconnect(I))}for(let pe=0;pe<F.added.length;pe++){let I=F.added[pe],A=m.indexOf(I);if(A===-1){for(let W=0;W<x.length;W++)if(W>=m.length){m.push(I),A=W;break}else if(m[W]===null){m[W]=I,A=W;break}if(A===-1)break}let O=x[A];O&&O.connect(I)}}let U=new H,le=new H;function J(F,pe,I){U.setFromMatrixPosition(pe.matrixWorld),le.setFromMatrixPosition(I.matrixWorld);let A=U.distanceTo(le),O=pe.projectionMatrix.elements,W=I.projectionMatrix.elements,q=O[14]/(O[10]-1),Y=O[14]/(O[10]+1),V=(O[9]+1)/O[5],Z=(O[9]-1)/O[5],D=(O[8]-1)/O[0],ue=(W[8]+1)/W[0],K=q*D,_e=q*ue,ye=A/(-D+ue),Re=ye*-D;if(pe.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Re),F.translateZ(ye),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),O[10]===-1)F.projectionMatrix.copy(pe.projectionMatrix),F.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Ce=q+ye,P=Y+ye,R=K-Re,X=_e+(A-Re),j=V*Y/P*Ce,ae=Z*Y/P*Ce;F.projectionMatrix.makePerspective(R,X,j,ae,Ce,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function se(F,pe){pe===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(pe.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let pe=F.near,I=F.far;_.texture!==null&&(_.depthNear>0&&(pe=_.depthNear),_.depthFar>0&&(I=_.depthFar)),v.near=S.near=w.near=pe,v.far=S.far=w.far=I,(L!==v.near||k!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,k=v.far),w.layers.mask=F.layers.mask|2,S.layers.mask=F.layers.mask|4,v.layers.mask=w.layers.mask|S.layers.mask;let A=F.parent,O=v.cameras;se(v,A);for(let W=0;W<O.length;W++)se(O[W],A);O.length===2?J(v,w,S):v.projectionMatrix.copy(w.projectionMatrix),ge(F,v,A)};function ge(F,pe,I){I===null?F.matrix.copy(pe.matrixWorld):(F.matrix.copy(I.matrixWorld),F.matrix.invert(),F.matrix.multiply(pe.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(pe.projectionMatrix),F.projectionMatrixInverse.copy(pe.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=fr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(F){l=F,d!==null&&(d.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ce=null;function we(F,pe){if(h=pe.getViewerPose(c||o),g=pe,h!==null){let I=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let A=!1;I.length!==v.cameras.length&&(v.cameras.length=0,A=!0);for(let W=0;W<I.length;W++){let q=I[W],Y=null;if(f!==null)Y=f.getViewport(q);else{let Z=u.getViewSubImage(d,q);Y=Z.viewport,W===0&&(e.setRenderTargetTextures(E,Z.colorTexture,d.ignoreDepthValues?void 0:Z.depthStencilTexture),e.setRenderTarget(E))}let V=M[W];V===void 0&&(V=new tn,V.layers.enable(W),V.viewport=new bt,M[W]=V),V.matrix.fromArray(q.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(q.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(Y.x,Y.y,Y.width,Y.height),W===0&&(v.matrix.copy(V.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),A===!0&&v.cameras.push(V)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")){let W=u.getDepthInformation(I[0]);W&&W.isValid&&W.texture&&_.init(e,W,s.renderState)}}for(let I=0;I<x.length;I++){let A=m[I],O=x[I];A!==null&&O!==void 0&&O.update(A,pe,c||o)}ce&&ce(F,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),g=null}let Pe=new vf;Pe.setAnimationLoop(we),this.setAnimationLoop=function(F){ce=F},this.dispose=function(){}}},ys=new yi,Rx=new it;function Ax(i,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function n(y,p){p.color.getRGB(y.fogColor.value,Ef(i)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function s(y,p,E,x,m){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(y,p):p.isMeshToonMaterial?(r(y,p),u(y,p)):p.isMeshPhongMaterial?(r(y,p),h(y,p)):p.isMeshStandardMaterial?(r(y,p),d(y,p),p.isMeshPhysicalMaterial&&f(y,p,m)):p.isMeshMatcapMaterial?(r(y,p),g(y,p)):p.isMeshDepthMaterial?r(y,p):p.isMeshDistanceMaterial?(r(y,p),_(y,p)):p.isMeshNormalMaterial?r(y,p):p.isLineBasicMaterial?(o(y,p),p.isLineDashedMaterial&&a(y,p)):p.isPointsMaterial?l(y,p,E,x):p.isSpriteMaterial?c(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===ln&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===ln&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);let E=e.get(p),x=E.envMap,m=E.envMapRotation;x&&(y.envMap.value=x,ys.copy(m),ys.x*=-1,ys.y*=-1,ys.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),y.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(ys)),y.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function o(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function a(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function l(y,p,E,x){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*E,y.scale.value=x*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function c(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function h(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function u(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function d(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function f(y,p,E){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,p){p.matcap&&(y.matcap.value=p.matcap)}function _(y,p){let E=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,x){let m=x.program;n.uniformBlockBinding(E,m)}function c(E,x){let m=s[E.id];m===void 0&&(g(E),m=h(E),s[E.id]=m,E.addEventListener("dispose",y));let b=x.program;n.updateUBOMapping(E,b);let T=e.render.frame;r[E.id]!==T&&(d(E),r[E.id]=T)}function h(E){let x=u();E.__bindingPointIndex=x;let m=i.createBuffer(),b=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,m),m}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let x=s[E.id],m=E.uniforms,b=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,w=m.length;T<w;T++){let S=Array.isArray(m[T])?m[T]:[m[T]];for(let M=0,v=S.length;M<v;M++){let L=S[M];if(f(L,T,M,b)===!0){let k=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],G=0;for(let $=0;$<z.length;$++){let U=z[$],le=_(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,k+G,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,G),G+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,x,m,b){let T=E.value,w=x+"_"+m;if(b[w]===void 0)return typeof T=="number"||typeof T=="boolean"?b[w]=T:b[w]=T.clone(),!0;{let S=b[w];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return b[w]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function g(E){let x=E.uniforms,m=0,b=16;for(let w=0,S=x.length;w<S;w++){let M=Array.isArray(x[w])?x[w]:[x[w]];for(let v=0,L=M.length;v<L;v++){let k=M[v],z=Array.isArray(k.value)?k.value:[k.value];for(let G=0,$=z.length;G<$;G++){let U=z[G],le=_(U),J=m%b,se=J%le.boundary,ge=J+se;m+=se,ge!==0&&b-ge<le.storage&&(m+=b-ge),k.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=m,m+=le.storage}}}let T=m%b;return T>0&&(m+=b-T),E.__size=m,E.__cache={},this}function _(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function y(E){let x=E.target;x.removeEventListener("dispose",y);let m=o.indexOf(x.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ea=class{constructor(e={}){let{canvas:t=I0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),y=null,p=null,E=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this.toneMapping=ji,this.toneMappingExposure=1;let m=this,b=!1,T=0,w=0,S=null,M=-1,v=null,L=new bt,k=new bt,z=null,G=new xe(0),$=0,U=t.width,le=t.height,J=1,se=null,ge=null,ce=new bt(0,0,U,le),we=new bt(0,0,U,le),Pe=!1,F=new io,pe=!1,I=!1,A=new it,O=new it,W=new H,q=new bt,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function Z(){return S===null?J:1}let D=n;function ue(N,ee){return t.getContext(N,ee)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gh}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),D===null){let ee="webgl2";if(D=ue(ee,N),D===null)throw ue(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let K,_e,ye,Re,Ce,P,R,X,j,ae,Q,Se,re,me,Le,Me,Ue,We,Ye,Oe,et,Te,Ee,B;function oe(){K=new Xy(D),K.init(),Te=new bx(D,K),_e=new Fy(D,K,e,Te),ye=new Ex(D,K),_e.reverseDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),Re=new $y(D),Ce=new ax,P=new Mx(D,K,ye,Ce,_e,Te,Re),R=new zy(m),X=new Wy(m),j=new tm(D),Ee=new Uy(D,j),ae=new Yy(D,j,Re,Ee),Q=new Ky(D,ae,j,Re),Ye=new Zy(D,_e,P),Me=new ky(Ce),Se=new ox(m,R,X,K,_e,Ee,Me),re=new Ax(m,Ce),me=new cx,Le=new mx(K),We=new By(m,R,X,ye,Q,f,l),Ue=new _x(m,Q,_e),B=new Cx(D,Re,_e,ye),Oe=new Oy(D,K,Re),et=new qy(D,K,Re),Re.programs=Se.programs,m.capabilities=_e,m.extensions=K,m.properties=Ce,m.renderLists=me,m.shadowMap=Ue,m.state=ye,m.info=Re}oe();let ne=new Kc(m,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let N=K.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=K.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(N){N!==void 0&&(J=N,this.setSize(U,le,!1))},this.getSize=function(N){return N.set(U,le)},this.setSize=function(N,ee,he=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=N,le=ee,t.width=Math.floor(N*J),t.height=Math.floor(ee*J),he===!0&&(t.style.width=N+"px",t.style.height=ee+"px"),this.setViewport(0,0,N,ee)},this.getDrawingBufferSize=function(N){return N.set(U*J,le*J).floor()},this.setDrawingBufferSize=function(N,ee,he){U=N,le=ee,J=he,t.width=Math.floor(N*he),t.height=Math.floor(ee*he),this.setViewport(0,0,N,ee)},this.getCurrentViewport=function(N){return N.copy(L)},this.getViewport=function(N){return N.copy(ce)},this.setViewport=function(N,ee,he,fe){N.isVector4?ce.set(N.x,N.y,N.z,N.w):ce.set(N,ee,he,fe),ye.viewport(L.copy(ce).multiplyScalar(J).round())},this.getScissor=function(N){return N.copy(we)},this.setScissor=function(N,ee,he,fe){N.isVector4?we.set(N.x,N.y,N.z,N.w):we.set(N,ee,he,fe),ye.scissor(k.copy(we).multiplyScalar(J).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(N){ye.setScissorTest(Pe=N)},this.setOpaqueSort=function(N){se=N},this.setTransparentSort=function(N){ge=N},this.getClearColor=function(N){return N.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(N=!0,ee=!0,he=!0){let fe=0;if(N){let ie=!1;if(S!==null){let Be=S.texture.format;ie=Be===Ph||Be===Ch||Be===Ah}if(ie){let Be=S.texture.type,Ge=Be===Di||Be===vs||Be===eo||Be===cr||Be===Th||Be===Sh,Ke=We.getClearColor(),je=We.getClearAlpha(),at=Ke.r,ht=Ke.g,Je=Ke.b;Ge?(g[0]=at,g[1]=ht,g[2]=Je,g[3]=je,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=at,_[1]=ht,_[2]=Je,_[3]=je,D.clearBufferiv(D.COLOR,0,_))}else fe|=D.COLOR_BUFFER_BIT}ee&&(fe|=D.DEPTH_BUFFER_BIT),he&&(fe|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),me.dispose(),Le.dispose(),Ce.dispose(),R.dispose(),X.dispose(),Q.dispose(),Ee.dispose(),B.dispose(),Se.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Kt),ne.removeEventListener("sessionend",ei),te.stop()};function de(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let N=Re.autoReset,ee=Ue.enabled,he=Ue.autoUpdate,fe=Ue.needsUpdate,ie=Ue.type;oe(),Re.autoReset=N,Ue.enabled=ee,Ue.autoUpdate=he,Ue.needsUpdate=fe,Ue.type=ie}function Ne(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function tt(N){let ee=N.target;ee.removeEventListener("dispose",tt),mt(ee)}function mt(N){Ut(N),Ce.remove(N)}function Ut(N){let ee=Ce.get(N).programs;ee!==void 0&&(ee.forEach(function(he){Se.releaseProgram(he)}),N.isShaderMaterial&&Se.releaseShaderCache(N))}this.renderBufferDirect=function(N,ee,he,fe,ie,Be){ee===null&&(ee=Y);let Ge=ie.isMesh&&ie.matrixWorld.determinant()<0,Ke=Lt(N,ee,he,fe,ie);ye.setMaterial(fe,Ge);let je=he.index,at=1;if(fe.wireframe===!0){if(je=ae.getWireframeAttribute(he),je===void 0)return;at=2}let ht=he.drawRange,Je=he.attributes.position,vt=ht.start*at,Ot=(ht.start+ht.count)*at;Be!==null&&(vt=Math.max(vt,Be.start*at),Ot=Math.min(Ot,(Be.start+Be.count)*at)),je!==null?(vt=Math.max(vt,0),Ot=Math.min(Ot,je.count)):Je!=null&&(vt=Math.max(vt,0),Ot=Math.min(Ot,Je.count));let kt=Ot-vt;if(kt<0||kt===1/0)return;Ee.setup(ie,fe,Ke,he,je);let An,Ct=Oe;if(je!==null&&(An=j.get(je),Ct=et,Ct.setIndex(An)),ie.isMesh)fe.wireframe===!0?(ye.setLineWidth(fe.wireframeLinewidth*Z()),Ct.setMode(D.LINES)):Ct.setMode(D.TRIANGLES);else if(ie.isLine){let Qe=fe.linewidth;Qe===void 0&&(Qe=1),ye.setLineWidth(Qe*Z()),ie.isLineSegments?Ct.setMode(D.LINES):ie.isLineLoop?Ct.setMode(D.LINE_LOOP):Ct.setMode(D.LINE_STRIP)}else ie.isPoints?Ct.setMode(D.POINTS):ie.isSprite&&Ct.setMode(D.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Ct.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Qe=ie._multiDrawStarts,vi=ie._multiDrawCounts,Pt=ie._multiDrawCount,ti=je?j.get(je).bytesPerElement:1,Ls=Ce.get(fe).currentProgram.getUniforms();for(let Nn=0;Nn<Pt;Nn++)Ls.setValue(D,"_gl_DrawID",Nn),Ct.render(Qe[Nn]/ti,vi[Nn])}else if(ie.isInstancedMesh)Ct.renderInstances(vt,kt,ie.count);else if(he.isInstancedBufferGeometry){let Qe=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,vi=Math.min(he.instanceCount,Qe);Ct.renderInstances(vt,kt,vi)}else Ct.render(vt,kt)};function Ze(N,ee,he){N.transparent===!0&&N.side===Et&&N.forceSinglePass===!1?(N.side=ln,N.needsUpdate=!0,Bt(N,ee,he),N.side=mi,N.needsUpdate=!0,Bt(N,ee,he),N.side=Et):Bt(N,ee,he)}this.compile=function(N,ee,he=null){he===null&&(he=N),p=Le.get(he),p.init(ee),x.push(p),he.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ee.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),N!==he&&N.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ee.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),p.setupLights();let fe=new Set;return N.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Be=ie.material;if(Be)if(Array.isArray(Be))for(let Ge=0;Ge<Be.length;Ge++){let Ke=Be[Ge];Ze(Ke,he,ie),fe.add(Ke)}else Ze(Be,he,ie),fe.add(Be)}),x.pop(),p=null,fe},this.compileAsync=function(N,ee,he=null){let fe=this.compile(N,ee,he);return new Promise(ie=>{function Be(){if(fe.forEach(function(Ge){Ce.get(Ge).currentProgram.isReady()&&fe.delete(Ge)}),fe.size===0){ie(N);return}setTimeout(Be,10)}K.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let qt=null;function Vt(N){qt&&qt(N)}function Kt(){te.stop()}function ei(){te.start()}let te=new vf;te.setAnimationLoop(Vt),typeof self<"u"&&te.setContext(self),this.setAnimationLoop=function(N){qt=N,ne.setAnimationLoop(N),N===null?te.stop():te.start()},ne.addEventListener("sessionstart",Kt),ne.addEventListener("sessionend",ei),this.render=function(N,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(ee),ee=ne.getCamera()),N.isScene===!0&&N.onBeforeRender(m,N,ee,S),p=Le.get(N,x.length),p.init(ee),x.push(p),O.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),F.setFromProjectionMatrix(O),I=this.localClippingEnabled,pe=Me.init(this.clippingPlanes,I),y=me.get(N,E.length),y.init(),E.push(y),ne.enabled===!0&&ne.isPresenting===!0){let Be=m.xr.getDepthSensingMesh();Be!==null&&Ie(Be,ee,-1/0,m.sortObjects)}Ie(N,ee,0,m.sortObjects),y.finish(),m.sortObjects===!0&&y.sort(se,ge),V=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,V&&We.addToRenderList(y,N),this.info.render.frame++,pe===!0&&Me.beginShadows();let he=p.state.shadowsArray;Ue.render(he,N,ee),pe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=y.opaque,ie=y.transmissive;if(p.setupLights(),ee.isArrayCamera){let Be=ee.cameras;if(ie.length>0)for(let Ge=0,Ke=Be.length;Ge<Ke;Ge++){let je=Be[Ge];dt(fe,ie,N,je)}V&&We.render(N);for(let Ge=0,Ke=Be.length;Ge<Ke;Ge++){let je=Be[Ge];Xe(y,N,je,je.viewport)}}else ie.length>0&&dt(fe,ie,N,ee),V&&We.render(N),Xe(y,N,ee);S!==null&&(P.updateMultisampleRenderTarget(S),P.updateRenderTargetMipmap(S)),N.isScene===!0&&N.onAfterRender(m,N,ee),Ee.resetDefaultState(),M=-1,v=null,x.pop(),x.length>0?(p=x[x.length-1],pe===!0&&Me.setGlobalState(m.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?y=E[E.length-1]:y=null};function Ie(N,ee,he,fe){if(N.visible===!1)return;if(N.layers.test(ee.layers)){if(N.isGroup)he=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ee);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||F.intersectsSprite(N)){fe&&q.setFromMatrixPosition(N.matrixWorld).applyMatrix4(O);let Ge=Q.update(N),Ke=N.material;Ke.visible&&y.push(N,Ge,Ke,he,q.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||F.intersectsObject(N))){let Ge=Q.update(N),Ke=N.material;if(fe&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),q.copy(N.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),q.copy(Ge.boundingSphere.center)),q.applyMatrix4(N.matrixWorld).applyMatrix4(O)),Array.isArray(Ke)){let je=Ge.groups;for(let at=0,ht=je.length;at<ht;at++){let Je=je[at],vt=Ke[Je.materialIndex];vt&&vt.visible&&y.push(N,Ge,vt,he,q.z,Je)}}else Ke.visible&&y.push(N,Ge,Ke,he,q.z,null)}}let Be=N.children;for(let Ge=0,Ke=Be.length;Ge<Ke;Ge++)Ie(Be[Ge],ee,he,fe)}function Xe(N,ee,he,fe){let ie=N.opaque,Be=N.transmissive,Ge=N.transparent;p.setupLightsView(he),pe===!0&&Me.setGlobalState(m.clippingPlanes,he),fe&&ye.viewport(L.copy(fe)),ie.length>0&&ot(ie,ee,he),Be.length>0&&ot(Be,ee,he),Ge.length>0&&ot(Ge,ee,he),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function dt(N,ee,he,fe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[fe.id]===void 0&&(p.state.transmissionRenderTarget[fe.id]=new pn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?un:Di,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Be=p.state.transmissionRenderTarget[fe.id],Ge=fe.viewport||L;Be.setSize(Ge.z,Ge.w);let Ke=m.getRenderTarget();m.setRenderTarget(Be),m.getClearColor(G),$=m.getClearAlpha(),$<1&&m.setClearColor(16777215,.5),m.clear(),V&&We.render(he);let je=m.toneMapping;m.toneMapping=ji;let at=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),p.setupLightsView(fe),pe===!0&&Me.setGlobalState(m.clippingPlanes,fe),ot(N,he,fe),P.updateMultisampleRenderTarget(Be),P.updateRenderTargetMipmap(Be),K.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Je=0,vt=ee.length;Je<vt;Je++){let Ot=ee[Je],kt=Ot.object,An=Ot.geometry,Ct=Ot.material,Qe=Ot.group;if(Ct.side===Et&&kt.layers.test(fe.layers)){let vi=Ct.side;Ct.side=ln,Ct.needsUpdate=!0,At(kt,he,fe,An,Ct,Qe),Ct.side=vi,Ct.needsUpdate=!0,ht=!0}}ht===!0&&(P.updateMultisampleRenderTarget(Be),P.updateRenderTargetMipmap(Be))}m.setRenderTarget(Ke),m.setClearColor(G,$),at!==void 0&&(fe.viewport=at),m.toneMapping=je}function ot(N,ee,he){let fe=ee.isScene===!0?ee.overrideMaterial:null;for(let ie=0,Be=N.length;ie<Be;ie++){let Ge=N[ie],Ke=Ge.object,je=Ge.geometry,at=fe===null?Ge.material:fe,ht=Ge.group;Ke.layers.test(he.layers)&&At(Ke,ee,he,je,at,ht)}}function At(N,ee,he,fe,ie,Be){N.onBeforeRender(m,ee,he,fe,ie,Be),N.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ie.onBeforeRender(m,ee,he,fe,N,Be),ie.transparent===!0&&ie.side===Et&&ie.forceSinglePass===!1?(ie.side=ln,ie.needsUpdate=!0,m.renderBufferDirect(he,ee,fe,ie,N,Be),ie.side=mi,ie.needsUpdate=!0,m.renderBufferDirect(he,ee,fe,ie,N,Be),ie.side=Et):m.renderBufferDirect(he,ee,fe,ie,N,Be),N.onAfterRender(m,ee,he,fe,ie,Be)}function Bt(N,ee,he){ee.isScene!==!0&&(ee=Y);let fe=Ce.get(N),ie=p.state.lights,Be=p.state.shadowsArray,Ge=ie.state.version,Ke=Se.getParameters(N,ie.state,Be,ee,he),je=Se.getProgramCacheKey(Ke),at=fe.programs;fe.environment=N.isMeshStandardMaterial?ee.environment:null,fe.fog=ee.fog,fe.envMap=(N.isMeshStandardMaterial?X:R).get(N.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&N.envMap===null?ee.environmentRotation:N.envMapRotation,at===void 0&&(N.addEventListener("dispose",tt),at=new Map,fe.programs=at);let ht=at.get(je);if(ht!==void 0){if(fe.currentProgram===ht&&fe.lightsStateVersion===Ge)return He(N,Ke),ht}else Ke.uniforms=Se.getUniforms(N),N.onBeforeCompile(Ke,m),ht=Se.acquireProgram(Ke,je),at.set(je,ht),fe.uniforms=Ke.uniforms;let Je=fe.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Je.clippingPlanes=Me.uniform),He(N,Ke),fe.needsLights=gn(N),fe.lightsStateVersion=Ge,fe.needsLights&&(Je.ambientLightColor.value=ie.state.ambient,Je.lightProbe.value=ie.state.probe,Je.directionalLights.value=ie.state.directional,Je.directionalLightShadows.value=ie.state.directionalShadow,Je.spotLights.value=ie.state.spot,Je.spotLightShadows.value=ie.state.spotShadow,Je.rectAreaLights.value=ie.state.rectArea,Je.ltc_1.value=ie.state.rectAreaLTC1,Je.ltc_2.value=ie.state.rectAreaLTC2,Je.pointLights.value=ie.state.point,Je.pointLightShadows.value=ie.state.pointShadow,Je.hemisphereLights.value=ie.state.hemi,Je.directionalShadowMap.value=ie.state.directionalShadowMap,Je.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Je.spotShadowMap.value=ie.state.spotShadowMap,Je.spotLightMatrix.value=ie.state.spotLightMatrix,Je.spotLightMap.value=ie.state.spotLightMap,Je.pointShadowMap.value=ie.state.pointShadowMap,Je.pointShadowMatrix.value=ie.state.pointShadowMatrix),fe.currentProgram=ht,fe.uniformsList=null,ht}function mn(N){if(N.uniformsList===null){let ee=N.currentProgram.getUniforms();N.uniformsList=rr.seqWithValue(ee.seq,N.uniforms)}return N.uniformsList}function He(N,ee){let he=Ce.get(N);he.outputColorSpace=ee.outputColorSpace,he.batching=ee.batching,he.batchingColor=ee.batchingColor,he.instancing=ee.instancing,he.instancingColor=ee.instancingColor,he.instancingMorph=ee.instancingMorph,he.skinning=ee.skinning,he.morphTargets=ee.morphTargets,he.morphNormals=ee.morphNormals,he.morphColors=ee.morphColors,he.morphTargetsCount=ee.morphTargetsCount,he.numClippingPlanes=ee.numClippingPlanes,he.numIntersection=ee.numClipIntersection,he.vertexAlphas=ee.vertexAlphas,he.vertexTangents=ee.vertexTangents,he.toneMapping=ee.toneMapping}function Lt(N,ee,he,fe,ie){ee.isScene!==!0&&(ee=Y),P.resetTextureUnits();let Be=ee.fog,Ge=fe.isMeshStandardMaterial?ee.environment:null,Ke=S===null?m.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:dn,je=(fe.isMeshStandardMaterial?X:R).get(fe.envMap||Ge),at=fe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,ht=!!he.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Je=!!he.morphAttributes.position,vt=!!he.morphAttributes.normal,Ot=!!he.morphAttributes.color,kt=ji;fe.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(kt=m.toneMapping);let An=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Ct=An!==void 0?An.length:0,Qe=Ce.get(fe),vi=p.state.lights;if(pe===!0&&(I===!0||N!==v)){let Gn=N===v&&fe.id===M;Me.setState(fe,N,Gn)}let Pt=!1;fe.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==vi.state.version||Qe.outputColorSpace!==Ke||ie.isBatchedMesh&&Qe.batching===!1||!ie.isBatchedMesh&&Qe.batching===!0||ie.isBatchedMesh&&Qe.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Qe.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Qe.instancing===!1||!ie.isInstancedMesh&&Qe.instancing===!0||ie.isSkinnedMesh&&Qe.skinning===!1||!ie.isSkinnedMesh&&Qe.skinning===!0||ie.isInstancedMesh&&Qe.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Qe.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Qe.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Qe.instancingMorph===!1&&ie.morphTexture!==null||Qe.envMap!==je||fe.fog===!0&&Qe.fog!==Be||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Me.numPlanes||Qe.numIntersection!==Me.numIntersection)||Qe.vertexAlphas!==at||Qe.vertexTangents!==ht||Qe.morphTargets!==Je||Qe.morphNormals!==vt||Qe.morphColors!==Ot||Qe.toneMapping!==kt||Qe.morphTargetsCount!==Ct)&&(Pt=!0):(Pt=!0,Qe.__version=fe.version);let ti=Qe.currentProgram;Pt===!0&&(ti=Bt(fe,ee,ie));let Ls=!1,Nn=!1,Ir=!1,zt=ti.getUniforms(),di=Qe.uniforms;if(ye.useProgram(ti.program)&&(Ls=!0,Nn=!0,Ir=!0),fe.id!==M&&(M=fe.id,Nn=!0),Ls||v!==N){ye.buffers.depth.getReversed()?(A.copy(N.projectionMatrix),D0(A),N0(A),zt.setValue(D,"projectionMatrix",A)):zt.setValue(D,"projectionMatrix",N.projectionMatrix),zt.setValue(D,"viewMatrix",N.matrixWorldInverse);let zi=zt.map.cameraPosition;zi!==void 0&&zi.setValue(D,W.setFromMatrixPosition(N.matrixWorld)),_e.logarithmicDepthBuffer&&zt.setValue(D,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&zt.setValue(D,"isOrthographic",N.isOrthographicCamera===!0),v!==N&&(v=N,Nn=!0,Ir=!0)}if(ie.isSkinnedMesh){zt.setOptional(D,ie,"bindMatrix"),zt.setOptional(D,ie,"bindMatrixInverse");let Gn=ie.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),zt.setValue(D,"boneTexture",Gn.boneTexture,P))}ie.isBatchedMesh&&(zt.setOptional(D,ie,"batchingTexture"),zt.setValue(D,"batchingTexture",ie._matricesTexture,P),zt.setOptional(D,ie,"batchingIdTexture"),zt.setValue(D,"batchingIdTexture",ie._indirectTexture,P),zt.setOptional(D,ie,"batchingColorTexture"),ie._colorsTexture!==null&&zt.setValue(D,"batchingColorTexture",ie._colorsTexture,P));let Lr=he.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&Ye.update(ie,he,ti),(Nn||Qe.receiveShadow!==ie.receiveShadow)&&(Qe.receiveShadow=ie.receiveShadow,zt.setValue(D,"receiveShadow",ie.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(di.envMap.value=je,di.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&ee.environment!==null&&(di.envMapIntensity.value=ee.environmentIntensity),Nn&&(zt.setValue(D,"toneMappingExposure",m.toneMappingExposure),Qe.needsLights&&qe(di,Ir),Be&&fe.fog===!0&&re.refreshFogUniforms(di,Be),re.refreshMaterialUniforms(di,fe,J,le,p.state.transmissionRenderTarget[N.id]),rr.upload(D,mn(Qe),di,P)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(rr.upload(D,mn(Qe),di,P),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&zt.setValue(D,"center",ie.center),zt.setValue(D,"modelViewMatrix",ie.modelViewMatrix),zt.setValue(D,"normalMatrix",ie.normalMatrix),zt.setValue(D,"modelMatrix",ie.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Gn=fe.uniformsGroups;for(let zi=0,Gi=Gn.length;zi<Gi;zi++){let Cu=Gn[zi];B.update(Cu,ti),B.bind(Cu,ti)}}return ti}function qe(N,ee){N.ambientLightColor.needsUpdate=ee,N.lightProbe.needsUpdate=ee,N.directionalLights.needsUpdate=ee,N.directionalLightShadows.needsUpdate=ee,N.pointLights.needsUpdate=ee,N.pointLightShadows.needsUpdate=ee,N.spotLights.needsUpdate=ee,N.spotLightShadows.needsUpdate=ee,N.rectAreaLights.needsUpdate=ee,N.hemisphereLights.needsUpdate=ee}function gn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(N,ee,he){Ce.get(N.texture).__webglTexture=ee,Ce.get(N.depthTexture).__webglTexture=he;let fe=Ce.get(N);fe.__hasExternalTextures=!0,fe.__autoAllocateDepthBuffer=he===void 0,fe.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),fe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,ee){let he=Ce.get(N);he.__webglFramebuffer=ee,he.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(N,ee=0,he=0){S=N,T=ee,w=he;let fe=!0,ie=null,Be=!1,Ge=!1;if(N){let je=Ce.get(N);if(je.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(D.FRAMEBUFFER,null),fe=!1;else if(je.__webglFramebuffer===void 0)P.setupRenderTarget(N);else if(je.__hasExternalTextures)P.rebindTextures(N,Ce.get(N.texture).__webglTexture,Ce.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Je=N.depthTexture;if(je.__boundDepthTexture!==Je){if(Je!==null&&Ce.has(Je)&&(N.width!==Je.image.width||N.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(N)}}let at=N.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ge=!0);let ht=Ce.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ht[ee])?ie=ht[ee][he]:ie=ht[ee],Be=!0):N.samples>0&&P.useMultisampledRTT(N)===!1?ie=Ce.get(N).__webglMultisampledFramebuffer:Array.isArray(ht)?ie=ht[he]:ie=ht,L.copy(N.viewport),k.copy(N.scissor),z=N.scissorTest}else L.copy(ce).multiplyScalar(J).floor(),k.copy(we).multiplyScalar(J).floor(),z=Pe;if(ye.bindFramebuffer(D.FRAMEBUFFER,ie)&&fe&&ye.drawBuffers(N,ie),ye.viewport(L),ye.scissor(k),ye.setScissorTest(z),Be){let je=Ce.get(N.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+ee,je.__webglTexture,he)}else if(Ge){let je=Ce.get(N.texture),at=ee||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,he||0,at)}M=-1},this.readRenderTargetPixels=function(N,ee,he,fe,ie,Be,Ge){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=Ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ke=Ke[Ge]),Ke){ye.bindFramebuffer(D.FRAMEBUFFER,Ke);try{let je=N.texture,at=je.format,ht=je.type;if(!_e.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=N.width-fe&&he>=0&&he<=N.height-ie&&D.readPixels(ee,he,fe,ie,Te.convert(at),Te.convert(ht),Be)}finally{let je=S!==null?Ce.get(S).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(N,ee,he,fe,ie,Be,Ge){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=Ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ke=Ke[Ge]),Ke){let je=N.texture,at=je.format,ht=je.type;if(!_e.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=N.width-fe&&he>=0&&he<=N.height-ie){ye.bindFramebuffer(D.FRAMEBUFFER,Ke);let Je=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Je),D.bufferData(D.PIXEL_PACK_BUFFER,Be.byteLength,D.STREAM_READ),D.readPixels(ee,he,fe,ie,Te.convert(at),Te.convert(ht),0);let vt=S!==null?Ce.get(S).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,vt);let Ot=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await L0(D,Ot,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Je),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Be),D.deleteBuffer(Je),D.deleteSync(Ot),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,ee=null,he=0){N.isTexture!==!0&&(Wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,N=arguments[1]);let fe=Math.pow(2,-he),ie=Math.floor(N.image.width*fe),Be=Math.floor(N.image.height*fe),Ge=ee!==null?ee.x:0,Ke=ee!==null?ee.y:0;P.setTexture2D(N,0),D.copyTexSubImage2D(D.TEXTURE_2D,he,0,0,Ge,Ke,ie,Be),ye.unbindTexture()},this.copyTextureToTexture=function(N,ee,he=null,fe=null,ie=0){N.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture function signature has changed."),fe=arguments[0]||null,N=arguments[1],ee=arguments[2],ie=arguments[3]||0,he=null);let Be,Ge,Ke,je,at,ht,Je,vt,Ot,kt=N.isCompressedTexture?N.mipmaps[ie]:N.image;he!==null?(Be=he.max.x-he.min.x,Ge=he.max.y-he.min.y,Ke=he.isBox3?he.max.z-he.min.z:1,je=he.min.x,at=he.min.y,ht=he.isBox3?he.min.z:0):(Be=kt.width,Ge=kt.height,Ke=kt.depth||1,je=0,at=0,ht=0),fe!==null?(Je=fe.x,vt=fe.y,Ot=fe.z):(Je=0,vt=0,Ot=0);let An=Te.convert(ee.format),Ct=Te.convert(ee.type),Qe;ee.isData3DTexture?(P.setTexture3D(ee,0),Qe=D.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(P.setTexture2DArray(ee,0),Qe=D.TEXTURE_2D_ARRAY):(P.setTexture2D(ee,0),Qe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,ee.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,ee.unpackAlignment);let vi=D.getParameter(D.UNPACK_ROW_LENGTH),Pt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ti=D.getParameter(D.UNPACK_SKIP_PIXELS),Ls=D.getParameter(D.UNPACK_SKIP_ROWS),Nn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,kt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,je),D.pixelStorei(D.UNPACK_SKIP_ROWS,at),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ht);let Ir=N.isDataArrayTexture||N.isData3DTexture,zt=ee.isDataArrayTexture||ee.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let di=Ce.get(N),Lr=Ce.get(ee),Gn=Ce.get(di.__renderTarget),zi=Ce.get(Lr.__renderTarget);ye.bindFramebuffer(D.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Gi=0;Gi<Ke;Gi++)Ir&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(N).__webglTexture,ie,ht+Gi),N.isDepthTexture?(zt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(ee).__webglTexture,ie,Ot+Gi),D.blitFramebuffer(je,at,Be,Ge,Je,vt,Be,Ge,D.DEPTH_BUFFER_BIT,D.NEAREST)):zt?D.copyTexSubImage3D(Qe,ie,Je,vt,Ot+Gi,je,at,Be,Ge):D.copyTexSubImage2D(Qe,ie,Je,vt,Ot+Gi,je,at,Be,Ge);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else zt?N.isDataTexture||N.isData3DTexture?D.texSubImage3D(Qe,ie,Je,vt,Ot,Be,Ge,Ke,An,Ct,kt.data):ee.isCompressedArrayTexture?D.compressedTexSubImage3D(Qe,ie,Je,vt,Ot,Be,Ge,Ke,An,kt.data):D.texSubImage3D(Qe,ie,Je,vt,Ot,Be,Ge,Ke,An,Ct,kt):N.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ie,Je,vt,Be,Ge,An,Ct,kt.data):N.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ie,Je,vt,kt.width,kt.height,An,kt.data):D.texSubImage2D(D.TEXTURE_2D,ie,Je,vt,Be,Ge,An,Ct,kt);D.pixelStorei(D.UNPACK_ROW_LENGTH,vi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ti),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ls),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nn),ie===0&&ee.generateMipmaps&&D.generateMipmap(Qe),ye.unbindTexture()},this.copyTextureToTexture3D=function(N,ee,he=null,fe=null,ie=0){return N.isTexture!==!0&&(Wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),he=arguments[0]||null,fe=arguments[1]||null,N=arguments[2],ee=arguments[3],ie=arguments[4]||0),Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,ee,he,fe,ie)},this.initRenderTarget=function(N){Ce.get(N).__webglFramebuffer===void 0&&P.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?P.setTextureCube(N,0):N.isData3DTexture?P.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?P.setTexture2DArray(N,0):P.setTexture2D(N,0),ye.unbindTexture()},this.resetState=function(){T=0,w=0,S=null,ye.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}},va=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ms=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new H,bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ci=class extends Pn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qs,Ur=new H,$s=new H,Zs=new H,Ks=new be,Or=new be,Sf=new it,Xo=new H,Fr=new H,Yo=new H,Pd=new be,Gl=new be,Id=new be,_i=class extends yt{constructor(e=new ci){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gr(t,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new bs(n,3,0,!1)),qs.setAttribute("uv",new bs(n,2,3,!1))}this.geometry=qs,this.material=e,this.center=new be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Sf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;qo(Xo.set(-.5,-.5,0),Zs,o,$s,s,r),qo(Fr.set(.5,-.5,0),Zs,o,$s,s,r),qo(Yo.set(.5,.5,0),Zs,o,$s,s,r),Pd.set(0,0),Gl.set(1,0),Id.set(1,1);let a=e.ray.intersectTriangle(Xo,Fr,Yo,!1,Ur);if(a===null&&(qo(Fr.set(-.5,.5,0),Zs,o,$s,s,r),Gl.set(0,1),a=e.ray.intersectTriangle(Xo,Yo,Fr,!1,Ur),a===null))return;let l=e.ray.origin.distanceTo(Ur);l<e.near||l>e.far||t.push({distance:l,point:Ur.clone(),uv:Ci.getInterpolation(Ur,Xo,Fr,Yo,Pd,Gl,Id,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function qo(i,e,t,n,s,r){Ks.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Or.x=r*Ks.x-s*Ks.y,Or.y=s*Ks.x+r*Ks.y):Or.copy(Ks),i.copy(e),i.x+=Or.x,i.y+=Or.y,i.applyMatrix4(Sf)}var Ld=new H,Dd=new bt,Nd=new bt,Px=new H,Hd=new it,$o=new H,Vl=new Un,Bd=new it,Wl=new Hi,Ma=class extends C{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Du,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$o),this.boundingBox.expandByPoint($o)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$o),this.boundingSphere.expandByPoint($o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vl.copy(this.boundingSphere),Vl.applyMatrix4(s),e.ray.intersectsSphere(Vl)!==!1&&(Bd.copy(s).invert(),Wl.copy(e.ray).applyMatrix4(Bd),!(this.boundingBox!==null&&Wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===i0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Dd.fromBufferAttribute(s.attributes.skinIndex,e),Nd.fromBufferAttribute(s.attributes.skinWeight,e),Ld.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Nd.getComponent(r);if(o!==0){let a=Dd.getComponent(r);Hd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Px.copy(Ld).applyMatrix4(Hd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},so=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ro=class extends cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=xn,h=xn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ud=new it,Ix=new it,ba=class i{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ix;Ud.multiplyMatrices(a,t[r]),Ud.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ro(t,e,e,Wn,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new so),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ws=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new it,Od=new it,Zo=[],Fd=new wn,Lx=new it,kr=new C,zr=new Un,On=class extends C{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Fd.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(Fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),zr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Od.multiplyMatrices(n,js),kr.matrixWorld=Od,kr.raycast(e,Zo);for(let o=0,a=Zo.length;o<a;o++){let l=Zo[o];l.instanceId=r,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(s*this.count),s,this.count,Rh,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Tt=class extends Pn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wa=new H,Ta=new H,kd=new it,Gr=new Hi,Ko=new Un,Xl=new H,zd=new H,Tn=class extends yt{constructor(e=new ct,t=new Tt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wa.fromBufferAttribute(t,s-1),Ta.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Ta);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;kd.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,y=g-1;_<y;_+=c){let p=h.getX(_),E=h.getX(_+1),x=jo(this,e,Gr,l,p,E);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(g-1),y=h.getX(f),p=jo(this,e,Gr,l,_,y);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,y=g-1;_<y;_+=c){let p=jo(this,e,Gr,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=jo(this,e,Gr,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jo(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(wa.fromBufferAttribute(o,s),Ta.fromBufferAttribute(o,r),t.distanceSqToSegment(wa,Ta,Xl,zd)>n)return;Xl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xl);if(!(l<e.near||l>e.far))return{distance:l,point:zd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Gd=new H,Vd=new H,Gt=class extends Tn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gd.fromBufferAttribute(t,s),Vd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gd.distanceTo(Vd);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sa=class extends Tn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sn=class extends Pn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new it,jc=new Hi,Jo=new Un,Qo=new H,In=class extends yt{constructor(e=new ct,t=new Sn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Wd.copy(s).invert(),jc.copy(e.ray).applyMatrix4(Wd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let y=c.getX(g);Qo.fromBufferAttribute(u,y),Xd(Qo,y,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Qo.fromBufferAttribute(u,g),Xd(Qo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xd(i,e,t,n,s,r,o){let a=jc.distanceSqToPoint(i);if(a<t){let l=new H;jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ra=class extends cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new H,s=[],r=[],o=[],a=new H,l=new it;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Jt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},oo=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends oo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ea=new H,Yl=new Dh,ql=new Dh,$l=new Dh,Ln=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),y<1e-4&&(y=_),Yl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,y),ql.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,y),$l.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,y)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ql.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),$l.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Yl.calc(l),ql.calc(l),$l.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Dx(i,e){let t=1-i;return t*t*e}function Nx(i,e){return 2*(1-i)*i*e}function Hx(i,e){return i*i*e}function Zr(i,e,t,n){return Dx(i,e)+Nx(i,t)+Hx(i,n)}function Bx(i,e){let t=1-i;return t*t*t*e}function Ux(i,e){let t=1-i;return 3*t*t*i*e}function Ox(i,e){return 3*(1-i)*i*i*e}function Fx(i,e){return i*i*i*e}function Kr(i,e,t,n,s){return Bx(i,e)+Ux(i,t)+Ox(i,n)+Fx(i,s)}var Aa=class extends Yn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,s.x,r.x,o.x,a.x),Kr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qc=class extends Yn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,s.x,r.x,o.x,a.x),Kr(e,s.y,r.y,o.y,a.y),Kr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends Yn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eh=class extends Yn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Yn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(e,s.x,r.x,o.x),Zr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Yn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(e,s.x,r.x,o.x),Zr(e,s.y,r.y,o.y),Zr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Yd(a,l.x,c.x,h.x,u.x),Yd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Ln,CubicBezierCurve:Aa,CubicBezierCurve3:Qc,EllipseCurve:oo,LineCurve:Ca,LineCurve3:eh,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Ia,SplineCurve:La}),th=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Da[s.type]().fromJSON(s))}return this}},Na=class extends th{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ca(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pa(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Aa(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new La(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new oo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ke=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],y=n/2,p=0;E(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function E(){let m=new H,b=new H,T=0,w=(t-e)/n;for(let S=0;S<=r;S++){let M=[],v=S/r,L=v*(t-e)+e;for(let k=0;k<=s;k++){let z=k/s,G=z*l+a,$=Math.sin(G),U=Math.cos(G);b.x=L*$,b.y=-v*n+y,b.z=L*U,u.push(b.x,b.y,b.z),m.set($,w,U).normalize(),d.push(m.x,m.y,m.z),f.push(z,1-v),M.push(g++)}_.push(M)}for(let S=0;S<s;S++)for(let M=0;M<r;M++){let v=_[M][S],L=_[M+1][S],k=_[M+1][S+1],z=_[M][S+1];(e>0||M!==0)&&(h.push(v,L,z),T+=3),(t>0||M!==r-1)&&(h.push(L,k,z),T+=3)}c.addGroup(p,T,0),p+=T}function x(m){let b=g,T=new be,w=new H,S=0,M=m===!0?e:t,v=m===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,y*v,0),d.push(0,v,0),f.push(.5,.5),g++;let L=g;for(let k=0;k<=s;k++){let G=k/s*l+a,$=Math.cos(G),U=Math.sin(G);w.x=M*U,w.y=y*v,w.z=M*$,u.push(w.x,w.y,w.z),d.push(0,v,0),T.x=$*.5+.5,T.y=U*.5*v+.5,f.push(T.x,T.y),g++}for(let k=0;k<s;k++){let z=b+k,G=L+k;m===!0?h.push(G,G+1,z):h.push(G+1,G,z),S+=3}c.addGroup(p,S,m===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},St=class i extends ke{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ao=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let x=new H,m=new H,b=new H;for(let T=0;T<t.length;T+=3)f(t[T+0],x),f(t[T+1],m),f(t[T+2],b),l(x,m,b,E)}function l(E,x,m,b){let T=b+1,w=[];for(let S=0;S<=T;S++){w[S]=[];let M=E.clone().lerp(m,S/T),v=x.clone().lerp(m,S/T),L=T-S;for(let k=0;k<=L;k++)k===0&&S===T?w[S][k]=M:w[S][k]=M.clone().lerp(v,k/L)}for(let S=0;S<T;S++)for(let M=0;M<2*(T-S)-1;M++){let v=Math.floor(M/2);M%2===0?(d(w[S][v+1]),d(w[S+1][v]),d(w[S][v])):(d(w[S][v+1]),d(w[S+1][v+1]),d(w[S+1][v]))}}function c(E){let x=new H;for(let m=0;m<r.length;m+=3)x.x=r[m+0],x.y=r[m+1],x.z=r[m+2],x.normalize().multiplyScalar(E),r[m+0]=x.x,r[m+1]=x.y,r[m+2]=x.z}function h(){let E=new H;for(let x=0;x<r.length;x+=3){E.x=r[x+0],E.y=r[x+1],E.z=r[x+2];let m=y(E)/2/Math.PI+.5,b=p(E)/Math.PI+.5;o.push(m,1-b)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){let x=o[E+0],m=o[E+2],b=o[E+4],T=Math.max(x,m,b),w=Math.min(x,m,b);T>.9&&w<.1&&(x<.2&&(o[E+0]+=1),m<.2&&(o[E+2]+=1),b<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function f(E,x){let m=E*3;x.x=e[m+0],x.y=e[m+1],x.z=e[m+2]}function g(){let E=new H,x=new H,m=new H,b=new H,T=new be,w=new be,S=new be;for(let M=0,v=0;M<r.length;M+=9,v+=6){E.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),m.set(r[M+6],r[M+7],r[M+8]),T.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),S.set(o[v+4],o[v+5]),b.copy(E).add(x).add(m).divideScalar(3);let L=y(b);_(T,v+0,E,L),_(w,v+2,x,L),_(S,v+4,m,L)}}function _(E,x,m,b){b<0&&E.x===1&&(o[x]=E.x-1),m.x===0&&m.z===0&&(o[x]=b/2/Math.PI+.5)}function y(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ha=class i extends ao{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ta=new H,na=new H,Zl=new H,ia=new Ci,en=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ir*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:y,c:p}=ia;if(_.fromBufferAttribute(a,c[0]),y.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),ia.getNormal(Zl),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let E=0;E<3;E++){let x=(E+1)%3,m=u[E],b=u[x],T=ia[h[E]],w=ia[h[x]],S=`${m}_${b}`,M=`${b}_${m}`;M in d&&d[M]?(Zl.dot(d[M].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(w.x,w.y,w.z)),d[M]=null):S in d||(d[S]={index0:c[E],index1:c[x],normal:Zl.clone()})}}for(let g in d)if(d[g]){let{index0:_,index1:y}=d[g];ta.fromBufferAttribute(a,_),na.fromBufferAttribute(a,y),f.push(ta.x,ta.y,ta.z),f.push(na.x,na.y,na.z)}this.setAttribute("position",new lt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qi=class extends Na{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}},kx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Rf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Xx(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return lo(r,o,t,a,l,f,0),o}};function Rf(i,e,t,n,s){let r,o;if(s===nE(i,e,t,n)>0)for(r=e;r<t;r+=n)o=qd(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=qd(r,i[r],i[r+1],o);return o&&ja(o,o.next)&&(ho(o),o=o.next),o}function Ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ja(t,t.next)||Wt(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Kx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Gx(i,n,s,r):zx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ho(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vx(Ts(i),e,t),lo(i,e,t,n,s,r,2)):o===2&&Wx(i,e,t,n,s,r):lo(Ts(i),e,t,n,s,r,1);break}}}function zx(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&er(s,a,r,l,o,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,y=h>u?h>d?h:d:u>d?u:d,p=nh(f,g,e,t,n),E=nh(_,y,e,t,n),x=i.prevZ,m=i.nextZ;for(;x&&x.z>=p&&m&&m.z<=E;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=y&&x!==s&&x!==o&&er(a,h,l,u,c,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0||(x=x.prevZ,m.x>=f&&m.x<=_&&m.y>=g&&m.y<=y&&m!==s&&m!==o&&er(a,h,l,u,c,d,m.x,m.y)&&Wt(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=y&&x!==s&&x!==o&&er(a,h,l,u,c,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;m&&m.z<=E;){if(m.x>=f&&m.x<=_&&m.y>=g&&m.y<=y&&m!==s&&m!==o&&er(a,h,l,u,c,d,m.x,m.y)&&Wt(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Vx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ja(s,r)&&Af(s,n,n.next,r)&&co(s,r)&&co(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ho(n),ho(n.next),n=i=r),n=n.next}while(n!==i);return Ts(n)}function Wx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qx(o,a)){let l=Cf(o,a);o=Ts(o,o.next),l=Ts(l,l.next),lo(o,e,t,n,s,r,0),lo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xx(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Rf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Jx(c));for(s.sort(Yx),r=0;r<s.length;r++)t=qx(s[r],t);return t}function Yx(i,e){return i.x-e.x}function qx(i,e){let t=$x(i,e);if(!t)return e;let n=Cf(t,i);return Ts(n,n.next),Ts(t,t.next)}function $x(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&er(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),co(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Zx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Zx(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function Kx(i,e,t,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jx(s)}function jx(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function nh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Jx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function er(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Qx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!eE(i,e)&&(co(i,e)&&co(e,i)&&tE(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||ja(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ja(i,e){return i.x===e.x&&i.y===e.y}function Af(i,e,t,n){let s=ra(Wt(i,e,t)),r=ra(Wt(i,e,n)),o=ra(Wt(t,n,i)),a=ra(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&sa(i,t,e)||r===0&&sa(i,n,e)||o===0&&sa(t,i,n)||a===0&&sa(t,e,n))}function sa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ra(i){return i>0?1:i<0?-1:0}function eE(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Af(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function co(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function tE(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cf(i,e){let t=new ih(i.i,i.x,i.y),n=new ih(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qd(i,e,t,n){let s=new ih(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nE(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var jr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];$d(e),Zd(n,e);let o=e.length;t.forEach($d);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Zd(n,t[l]);let a=kx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function $d(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var es=class i extends ct{constructor(e=new Qi([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:iE,x,m=!1,b,T,w,S;p&&(x=p.getSpacedPoints(h),m=!0,d=!1,b=p.computeFrenetFrames(h,!1),T=new H,w=new H,S=new H),d||(y=0,f=0,g=0,_=0);let M=a.extractPoints(c),v=M.shape,L=M.holes;if(!jr.isClockWise(v)){v=v.reverse();for(let V=0,Z=L.length;V<Z;V++){let D=L[V];jr.isClockWise(D)&&(L[V]=D.reverse())}}let z=jr.triangulateShape(v,L),G=v;for(let V=0,Z=L.length;V<Z;V++){let D=L[V];v=v.concat(D)}function $(V,Z,D){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Z,D)}let U=v.length,le=z.length;function J(V,Z,D){let ue,K,_e,ye=V.x-Z.x,Re=V.y-Z.y,Ce=D.x-V.x,P=D.y-V.y,R=ye*ye+Re*Re,X=ye*P-Re*Ce;if(Math.abs(X)>Number.EPSILON){let j=Math.sqrt(R),ae=Math.sqrt(Ce*Ce+P*P),Q=Z.x-Re/j,Se=Z.y+ye/j,re=D.x-P/ae,me=D.y+Ce/ae,Le=((re-Q)*P-(me-Se)*Ce)/(ye*P-Re*Ce);ue=Q+ye*Le-V.x,K=Se+Re*Le-V.y;let Me=ue*ue+K*K;if(Me<=2)return new be(ue,K);_e=Math.sqrt(Me/2)}else{let j=!1;ye>Number.EPSILON?Ce>Number.EPSILON&&(j=!0):ye<-Number.EPSILON?Ce<-Number.EPSILON&&(j=!0):Math.sign(Re)===Math.sign(P)&&(j=!0),j?(ue=-Re,K=ye,_e=Math.sqrt(R)):(ue=ye,K=Re,_e=Math.sqrt(R/2))}return new be(ue/_e,K/_e)}let se=[];for(let V=0,Z=G.length,D=Z-1,ue=V+1;V<Z;V++,D++,ue++)D===Z&&(D=0),ue===Z&&(ue=0),se[V]=J(G[V],G[D],G[ue]);let ge=[],ce,we=se.concat();for(let V=0,Z=L.length;V<Z;V++){let D=L[V];ce=[];for(let ue=0,K=D.length,_e=K-1,ye=ue+1;ue<K;ue++,_e++,ye++)_e===K&&(_e=0),ye===K&&(ye=0),ce[ue]=J(D[ue],D[_e],D[ye]);ge.push(ce),we=we.concat(ce)}for(let V=0;V<y;V++){let Z=V/y,D=f*Math.cos(Z*Math.PI/2),ue=g*Math.sin(Z*Math.PI/2)+_;for(let K=0,_e=G.length;K<_e;K++){let ye=$(G[K],se[K],ue);A(ye.x,ye.y,-D)}for(let K=0,_e=L.length;K<_e;K++){let ye=L[K];ce=ge[K];for(let Re=0,Ce=ye.length;Re<Ce;Re++){let P=$(ye[Re],ce[Re],ue);A(P.x,P.y,-D)}}}let Pe=g+_;for(let V=0;V<U;V++){let Z=d?$(v[V],we[V],Pe):v[V];m?(w.copy(b.normals[0]).multiplyScalar(Z.x),T.copy(b.binormals[0]).multiplyScalar(Z.y),S.copy(x[0]).add(w).add(T),A(S.x,S.y,S.z)):A(Z.x,Z.y,0)}for(let V=1;V<=h;V++)for(let Z=0;Z<U;Z++){let D=d?$(v[Z],we[Z],Pe):v[Z];m?(w.copy(b.normals[V]).multiplyScalar(D.x),T.copy(b.binormals[V]).multiplyScalar(D.y),S.copy(x[V]).add(w).add(T),A(S.x,S.y,S.z)):A(D.x,D.y,u/h*V)}for(let V=y-1;V>=0;V--){let Z=V/y,D=f*Math.cos(Z*Math.PI/2),ue=g*Math.sin(Z*Math.PI/2)+_;for(let K=0,_e=G.length;K<_e;K++){let ye=$(G[K],se[K],ue);A(ye.x,ye.y,u+D)}for(let K=0,_e=L.length;K<_e;K++){let ye=L[K];ce=ge[K];for(let Re=0,Ce=ye.length;Re<Ce;Re++){let P=$(ye[Re],ce[Re],ue);m?A(P.x,P.y+x[h-1].y,x[h-1].x+D):A(P.x,P.y,u+D)}}}F(),pe();function F(){let V=s.length/3;if(d){let Z=0,D=U*Z;for(let ue=0;ue<le;ue++){let K=z[ue];O(K[2]+D,K[1]+D,K[0]+D)}Z=h+y*2,D=U*Z;for(let ue=0;ue<le;ue++){let K=z[ue];O(K[0]+D,K[1]+D,K[2]+D)}}else{for(let Z=0;Z<le;Z++){let D=z[Z];O(D[2],D[1],D[0])}for(let Z=0;Z<le;Z++){let D=z[Z];O(D[0]+U*h,D[1]+U*h,D[2]+U*h)}}n.addGroup(V,s.length/3-V,0)}function pe(){let V=s.length/3,Z=0;I(G,Z),Z+=G.length;for(let D=0,ue=L.length;D<ue;D++){let K=L[D];I(K,Z),Z+=K.length}n.addGroup(V,s.length/3-V,1)}function I(V,Z){let D=V.length;for(;--D>=0;){let ue=D,K=D-1;K<0&&(K=V.length-1);for(let _e=0,ye=h+y*2;_e<ye;_e++){let Re=U*_e,Ce=U*(_e+1),P=Z+ue+Re,R=Z+K+Re,X=Z+K+Ce,j=Z+ue+Ce;W(P,R,X,j)}}}function A(V,Z,D){l.push(V),l.push(Z),l.push(D)}function O(V,Z,D){q(V),q(Z),q(D);let ue=s.length/3,K=E.generateTopUV(n,s,ue-3,ue-2,ue-1);Y(K[0]),Y(K[1]),Y(K[2])}function W(V,Z,D,ue){q(V),q(Z),q(ue),q(Z),q(D),q(ue);let K=s.length/3,_e=E.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);Y(_e[0]),Y(_e[1]),Y(_e[3]),Y(_e[1]),Y(_e[2]),Y(_e[3])}function q(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function Y(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sE(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Da[s.type]().fromJSON(s)),new i(n,e.options)}},iE={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,o),new be(a,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],y=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-u),new be(d,1-g),new be(_,1-p)]:[new be(a,1-l),new be(h,1-u),new be(f,1-g),new be(y,1-p)]}};function sE(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xi=class i extends ao{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ba=class i extends ao{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yr=class i extends ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new H,g=new be;for(let _=0;_<=s;_++){for(let y=0;y<=n;y++){let p=r+y/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let y=_*(n+1);for(let p=0;p<n;p++){let E=p+y,x=E,m=E+n+1,b=E+n+2,T=E+1;a.push(x,m,T),a.push(m,b,T)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var st=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,d=new H,f=[],g=[],_=[],y=[];for(let p=0;p<=n;p++){let E=[],x=p/n,m=0;p===0&&o===0?m=.5/t:p===n&&l===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let T=b/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),y.push(T+m,1-x),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let x=h[p][E+1],m=h[p][E],b=h[p+1][E],T=h[p+1][E+1];(p!==0||o>0)&&f.push(x,m,T),(p!==n-1||l<Math.PI)&&f.push(m,b,T)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zt=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,y=f/n*Math.PI*2;u.x=(e+t*Math.cos(y))*Math.cos(_),u.y=(e+t*Math.cos(y))*Math.sin(_),u.z=t*Math.sin(y),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,y=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,E=(s+1)*f+g;o.push(_,y,E),o.push(y,p,E)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _r=class i extends ct{constructor(e=new Ia(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new be,h=new H,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function _(){for(let x=0;x<t;x++)y(x);y(r===!1?t:0),E(),p()}function y(x){h=e.getPointAt(x/t,h);let m=o.normals[x],b=o.binormals[x];for(let T=0;T<=s;T++){let w=T/s*Math.PI*2,S=Math.sin(w),M=-Math.cos(w);l.x=M*m.x+S*b.x,l.y=M*m.y+S*b.y,l.z=M*m.z+S*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let m=1;m<=s;m++){let b=(s+1)*(x-1)+(m-1),T=(s+1)*x+(m-1),w=(s+1)*x+m,S=(s+1)*(x-1)+m;g.push(b,T,S),g.push(T,w,S)}}function E(){for(let x=0;x<=t;x++)for(let m=0;m<=s;m++)c.x=x/t,c.y=m/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Da[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ua=class extends $t{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ve=class extends Pn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gf,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rn=class extends Ve{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function oa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rE(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oE(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Kd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Pf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sh=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hu:r=e,a=2*t-n;break;case Bu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hu:o=e,l=2*n-t;break;case Bu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,y=_*g,p=-d*y+2*d*_-d*g,E=(1+d)*y+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*y+(1.5+f)*_+.5*g,m=f*y-f*_;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+E*o[c+b]+x*o[l+b]+m*o[u+b];return r}},rh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},oh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case dr:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&rE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=dr;var ns=class extends qn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ur;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends qn{};Oa.prototype.ValueTypeName="color";var Bi=class extends qn{};Bi.prototype.ValueTypeName="number";var ah=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ui=class extends qn{InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName="quaternion";Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends qn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ur;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends qn{};Oi.prototype.ValueTypeName="vector";var Fa=class{constructor(e="",t=-1,n=[],s=s0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(lE(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=oE(l);l=Kd(l,1,h),c=Kd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Bi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let y=[],p=[];Pf(f,y,p,g),y.length!==0&&_.push(new u(d,y,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let y=[],p=[];for(let E=0;E!==d[g].morphTargets.length;++E){let x=d[g];y.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new Bi(".morphTargetInfluence["+_+"]",y,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(Oi,f+".position",d,"pos",s),n(Ui,f+".quaternion",d,"rot",s),n(Oi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function aE(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bi;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return Oa;case"quaternion":return Ui;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function lE(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=aE(i.type);if(i.times===void 0){let t=[],n=[];Pf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},lh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},cE=new lh,Ei=class{constructor(e){this.manager=e!==void 0?e:cE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},ch=class extends Error{constructor(e,t){super(e),this.response=t}},xr=class extends Ei{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ri[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,y=new ReadableStream({start(p){E();function E(){u.read().then(({done:x,value:m})=>{if(x)p.close();else{_+=m.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let T=0,w=h.length;T<w;T++){let S=h[T];S.onProgress&&S.onProgress(b)}p.enqueue(m),E()}},x=>{p.error(x)})}}});return new Response(y)}else throw new ch(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ki.add(e,c);let h=Ri[e];delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var hh=class extends Ei{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=to("img");function l(){h(),Ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ka=class extends Ei{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new ro,a=new xr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:ai,o.wrapT=c.wrapT!==void 0?c.wrapT:ai,o.magFilter=c.magFilter!==void 0?c.magFilter:Xt,o.minFilter=c.minFilter!==void 0?c.minFilter:Xt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=li),c.mipmapCount===1&&(o.minFilter=Xt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,s),o}},za=class extends Ei{constructor(e){super(e)}load(e,t,n,s){let r=new cn,o=new hh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Er=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ga=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kl=new it,jd=new H,Jd=new H,uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(jd),Jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jd),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uh=class extends uo{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vr=class extends Er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new uh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Qd=new it,Vr=new H,jl=new H,dh=class extends uo{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vr),jl.copy(n.position),jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jl),n.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Qd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qd)}},hn=class extends Er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fh=class extends uo{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ss=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Va=class extends Ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ki.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(e,l),r.manager.itemStart(e)}};var Mr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ef(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ef();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ef(){return performance.now()}var Nh="\\[\\]\\.:\\/",hE=new RegExp("["+Nh+"]","g"),Hh="[^"+Nh+"]",uE="[^"+Nh.replace("\\.","")+"]",dE=/((?:WC+[\/:])*)/.source.replace("WC",Hh),fE=/(WCOD+)?/.source.replace("WCOD",uE),pE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),mE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),gE=new RegExp("^"+dE+fE+pE+mE+"$"),yE=["material","materials","bones","map"],ph=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hE,"")}static parseTrackName(e){let t=gE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yE.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=ph;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bv=new Float32Array(1);var tf=new it,Wa=class{constructor(e,t,n=0,s=1/0){this.ray=new Hi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new no,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tf),this}intersectObject(e,t=!0,n=[]){return mh(e,this,n,t),n.sort(nf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)mh(e[s],this,n,t);return n.sort(nf),n}};function nf(i,e){return i.distance-e.distance}function mh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)mh(r[o],e,t,!0)}}var fo=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xa=class extends Ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gh);var If={type:"change"},Uh={type:"start"},Df={type:"end"},Ja=new Hi,Lf=new ri,_E=Math.cos(70*Cs.DEG2RAD),rn=new H,Dn=2*Math.PI,Ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bh=1e-6,Qa=class extends Xa{constructor(e,t=null){super(e,t),this.state=Ht.NONE,this.enabled=!0,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rs.ROTATE,MIDDLE:Rs.DOLLY,RIGHT:Rs.PAN},this.touches={ONE:As.ROTATE,TWO:As.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Cn,this._lastTargetPosition=new H,this._quat=new Cn().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fo,this._sphericalDelta=new fo,this._scale=1,this._panOffset=new H,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new H,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=EE.bind(this),this._onPointerDown=xE.bind(this),this._onPointerUp=vE.bind(this),this._onContextMenu=AE.bind(this),this._onMouseWheel=wE.bind(this),this._onKeyDown=TE.bind(this),this._onTouchStart=SE.bind(this),this._onTouchMove=RE.bind(this),this._onMouseDown=ME.bind(this),this._onMouseMove=bE.bind(this),this._interceptControlDown=CE.bind(this),this._interceptControlUp=PE.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(If),this.update(),this.state=Ht.NONE}update(e=null){let t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===Ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Dn:n>Math.PI&&(n-=Dn),s<-Math.PI?s+=Dn:s>Math.PI&&(s-=Dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=rn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ja.origin.copy(this.object.position),Ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ja.direction))<_E?this.object.lookAt(this.target):(Lf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ja.intersectPlane(Lf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bh||this._lastTargetPosition.distanceToSquared(this.target)>Bh?(this.dispatchEvent(If),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Dn/60*this.autoRotateSpeed*e:Dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;rn.copy(s).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function xE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function EE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function vE(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Df),this.state=Ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ME(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ht.DOLLY;break;case Rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}break;case Rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(Uh)}function bE(i){switch(this.state){case Ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function wE(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ht.NONE||(i.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Df))}function TE(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function SE(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case As.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ht.TOUCH_ROTATE;break;case As.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ht.TOUCH_PAN;break;default:this.state=Ht.NONE}break;case 2:switch(this.touches.TWO){case As.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ht.TOUCH_DOLLY_PAN;break;case As.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ht.TOUCH_DOLLY_ROTATE;break;default:this.state=Ht.NONE}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(Uh)}function RE(i){switch(this._trackPointer(i),this.state){case Ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ht.NONE}}function AE(i){this.enabled!==!1&&i.preventDefault()}function CE(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function PE(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var el=class extends Ms{constructor(){super();let e=new nt;e.deleteAttribute("uv");let t=new Ve({side:ln}),n=new Ve,s=new hn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new C(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new C(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new C(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new C(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new C(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new C(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new C(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new C(e,wr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new C(e,wr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new C(e,wr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new C(e,wr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let y=new C(e,wr(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let p=new C(e,wr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function wr(i){let e=new xt;return e.color.setScalar(i),e}var tl=class extends ka{constructor(e){super(e),this.type=un}parse(e){let o=function(S,M){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(M||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(M||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(M||""))}},h=`
`,u=function(S,M,v){M=M||1024;let k=S.pos,z=-1,G=0,$="",U=String.fromCharCode.apply(null,new Uint16Array(S.subarray(k,k+128)));for(;0>(z=U.indexOf(h))&&G<M&&k<S.byteLength;)$+=U,G+=U.length,k+=128,U+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(k,k+128)));return-1<z?(v!==!1&&(S.pos+=G+z+1),$+U.slice(0,z)):!1},d=function(S){let M=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,z=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,G={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},$,U;for((S.pos>=S.byteLength||!($=u(S)))&&o(1,"no header found"),(U=$.match(M))||o(3,"bad initial token"),G.valid|=1,G.programtype=U[1],G.string+=$+`
`;$=u(S),$!==!1;){if(G.string+=$+`
`,$.charAt(0)==="#"){G.comments+=$+`
`;continue}if((U=$.match(v))&&(G.gamma=parseFloat(U[1])),(U=$.match(L))&&(G.exposure=parseFloat(U[1])),(U=$.match(k))&&(G.valid|=2,G.format=U[1]),(U=$.match(z))&&(G.valid|=4,G.height=parseInt(U[1],10),G.width=parseInt(U[2],10)),G.valid&2&&G.valid&4)break}return G.valid&2||o(3,"missing format specifier"),G.valid&4||o(3,"missing image size specifier"),G},f=function(S,M,v){let L=M;if(L<8||L>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);L!==(S[2]<<8|S[3])&&o(3,"wrong scanline width");let k=new Uint8Array(4*M*v);k.length||o(4,"unable to allocate buffer space");let z=0,G=0,$=4*L,U=new Uint8Array(4),le=new Uint8Array($),J=v;for(;J>0&&G<S.byteLength;){G+4>S.byteLength&&o(1),U[0]=S[G++],U[1]=S[G++],U[2]=S[G++],U[3]=S[G++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=L)&&o(3,"bad rgbe scanline format");let se=0,ge;for(;se<$&&G<S.byteLength;){ge=S[G++];let we=ge>128;if(we&&(ge-=128),(ge===0||se+ge>$)&&o(3,"bad scanline data"),we){let Pe=S[G++];for(let F=0;F<ge;F++)le[se++]=Pe}else le.set(S.subarray(G,G+ge),se),se+=ge,G+=ge}let ce=L;for(let we=0;we<ce;we++){let Pe=0;k[z]=le[we+Pe],Pe+=L,k[z+1]=le[we+Pe],Pe+=L,k[z+2]=le[we+Pe],Pe+=L,k[z+3]=le[we+Pe],z+=4}J--}return k},g=function(S,M,v,L){let k=S[M+3],z=Math.pow(2,k-128)/255;v[L+0]=S[M+0]*z,v[L+1]=S[M+1]*z,v[L+2]=S[M+2]*z,v[L+3]=1},_=function(S,M,v,L){let k=S[M+3],z=Math.pow(2,k-128)/255;v[L+0]=go.toHalfFloat(Math.min(S[M+0]*z,65504)),v[L+1]=go.toHalfFloat(Math.min(S[M+1]*z,65504)),v[L+2]=go.toHalfFloat(Math.min(S[M+2]*z,65504)),v[L+3]=go.toHalfFloat(1)},y=new Uint8Array(e);y.pos=0;let p=d(y),E=p.width,x=p.height,m=f(y.subarray(y.pos),E,x),b,T,w;switch(this.type){case bn:w=m.length/4;let S=new Float32Array(w*4);for(let v=0;v<w;v++)g(m,v*4,S,v*4);b=S,T=bn;break;case un:w=m.length/4;let M=new Uint16Array(w*4);for(let v=0;v<w;v++)_(m,v*4,M,v*4);b=M,T=un;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:E,height:x,data:b,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case bn:case un:o.colorSpace=dn,o.minFilter=Xt,o.magFilter=Xt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Fe(i,e,t){return i+(e-i)*t}function IE(i,e,t){return e===i?0:$e((t-i)/(e-i),0,1)}function Rt(i,e,t){let n=IE(i,e,t);return n*n*(3-2*n)}function Oh(i){let e=$e(i,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function LE(i){return i*Math.PI/180}function Fh(i){return i*180/Math.PI}function Nf(i){return i<18?{key:"closed",label:"0\xB0 \u5408\u62E2",description:"\u7CBE\u88C5\u4E66\u5408\u62E2\u6536\u7EB3"}:i<50?{key:"opening",label:"30\xB0 \u521D\u542F",description:"\u4E66\u9875\u6380\u5F00\u6298\u75D5\u62C9\u4F38"}:i<85?{key:"terrain",label:"60\xB0 \u5730\u5F62\u5347\u8D77",description:"\u96EA\u4E18\u4E0E\u51B0\u6E56\u5F39\u51FA"}:i<155?{key:"elevate",label:"90\xB0 \u5EFA\u7B51\u7ACB\u8D77",description:"\u6728\u5C4B\u4E0E\u5723\u8BDE\u6811\u8212\u5C55"}:{key:"open",label:"180\xB0 \u5B8C\u5168\u5C55\u5F00",description:"\u7ACB\u4F53\u7EB8\u827A\u5FAE\u7F29\u4E16\u754C\u5C31\u7EEA"}}function Hf(i){let e=$e(i,6,24),t=Math.round(e*60),n=Math.floor(t/60),s=t%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function kh(i){return i<10.5?{key:"morning",label:"\u6E05\u6668",colorTempK:3900}:i<15.8?{key:"day",label:"\u5348\u540E",colorTempK:6200}:i<18.8?{key:"twilight",label:"\u9EC4\u660F",colorTempK:2800}:{key:"night",label:"\u96EA\u591C",colorTempK:9200}}function nl(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Tr(i,e,t){let n=1+.14*Math.sin(i*2),s=.28*Math.cos(i*2),r=-.56*Math.sin(i*2),o=Math.cos(i),a=Math.sin(i),l=a*e*n,c=o*t*n,h=e*(o*n+a*s),u=t*(-a*n+o*s),d=Math.atan2(h,u),f=e*(-a*n+2*o*s+a*r),g=t*(-o*n-2*a*s+o*r),_=h*g-u*f,y=h*h+u*u+1e-4,p=$e(_/Math.pow(y,1.5)*.16,-.26,.26);return{x:l,z:c,heading:d,roll:p}}function Bf(i){let e=$e(i,0,180),t=LE(180-e),n=-t,s=-t*.5,r=Fe(-3.8,0,Rt(0,175,e)),o=Fe(.02,1,Rt(22,128,e)),a=Fe(.02,1,Rt(24,152,e)),l=Fe(.76,1,Rt(24,145,e)),c=e>16;return{leftHingeRotZ:n,spineCenterRotZ:s,bookShiftX:r,pageScaleY:o,treeScaleX:a,treeScaleY:l,itemsVisible:c,cavityHeight:.32}}function Mt(i,e,t=42,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=i;let a=o.getContext("2d");e(a,i,nl(t));let l=new Ra(o);return l.wrapS=gi,l.wrapT=gi,l.repeat.set(n,s),r&&(l.colorSpace=Yt),l.needsUpdate=!0,l}function Uf(){let i=[],e=I=>(i.push(I),I),t=e(Mt(256,(I,A,O)=>{I.fillStyle="#E8D5B5",I.fillRect(0,0,A,A);for(let W=0;W<4200;W++){let q=O()*A,Y=O()*A,V=.04+O()*.08;I.fillStyle=O()>.45?`rgba(148,112,72,${V})`:`rgba(255,248,232,${V})`,I.fillRect(q,Y,1+O()*2,1+O()*1.5)}I.strokeStyle="rgba(130,96,60,0.08)",I.lineWidth=.7;for(let W=0;W<240;W++){let q=O()*A,Y=O()*A,V=4+O()*10,Z=O()*Math.PI*2;I.beginPath(),I.moveTo(q,Y),I.lineTo(q+Math.cos(Z)*V,Y+Math.sin(Z)*V),I.stroke()}},101,2,2,!0)),n=e(Mt(256,(I,A,O)=>{I.fillStyle="#808080",I.fillRect(0,0,A,A);for(let W=0;W<5e3;W++){let q=Math.floor(100+O()*56);I.fillStyle=`rgb(${q},${q},${q})`,I.fillRect(O()*A,O()*A,2,2)}},102,2,2,!1)),s=e(Mt(256,(I,A,O)=>{I.fillStyle="#808080",I.fillRect(0,0,A,A);for(let W=0;W<2600;W++){let q=Math.floor(86+O()*88);I.strokeStyle=`rgba(${q},${q},${q},0.45)`,I.lineWidth=.9;let Y=O()*A,V=O()*A,Z=O()*Math.PI*2;I.beginPath(),I.moveTo(Y,V),I.lineTo(Y+Math.cos(Z)*6,V+Math.sin(Z)*6),I.stroke()}},201,2,2,!1)),r=e(Mt(256,(I,A)=>{let O=I.createLinearGradient(0,0,16,0);for(let W=0;W<A;W+=16){let q=I.createLinearGradient(W,0,W+16,0);q.addColorStop(0,"#303030"),q.addColorStop(.5,"#efefef"),q.addColorStop(1,"#303030"),I.fillStyle=q,I.fillRect(W,0,16,A)}},301,3,2,!1)),o=e(Mt(256,(I,A,O)=>{I.fillStyle="#808080",I.fillRect(0,0,A,A);for(let W=0;W<1200;W++){let q=Math.floor(90+O()*78);I.fillStyle=`rgba(${q},${q},${q},0.28)`;let Y=O()*A,V=O()*A;I.beginPath(),I.arc(Y,V,2+O()*5,0,Math.PI*2),I.fill()}},401,1,1,!1)),a=e(Mt(256,(I,A,O)=>{I.fillStyle="#DED3C0",I.fillRect(0,0,A,A);for(let W=0;W<A;W+=4)I.fillStyle=W%8===0?"rgba(130,115,95,0.12)":"rgba(255,250,240,0.16)",I.fillRect(0,W,A,2),I.fillRect(W,0,2,A);for(let W=0;W<800;W++)I.fillStyle=`rgba(110,95,75,${.04+O()*.05})`,I.fillRect(O()*A,O()*A,2,2)},501,3,3,!0)),l=e(Mt(512,(I,A,O)=>{I.fillStyle="#6A452A",I.fillRect(0,0,A,A);for(let W=0;W<22;W++){let q=O()*A,Y=20+O()*54;I.fillStyle=O()>.48?"rgba(146,98,60,0.12)":"rgba(46,27,15,0.16)",I.fillRect(0,q,A,Y)}for(let W=0;W<A;W+=2){let q=Math.sin(W*.032+O()*.18)*8+Math.cos(W*.11)*4,Y=Math.floor(kn(102+q+(O()-.5)*14));I.fillStyle=`rgba(${Y},${Math.floor(Y*.67)},${Math.floor(Y*.42)},0.40)`,I.fillRect(0,W,A,2)}I.fillStyle="rgba(34,19,10,0.18)",I.fillRect(0,Math.floor(A*.34),A,2),I.fillRect(0,Math.floor(A*.68),A,2)},601,2,2,!0)),c=e(Mt(256,(I,A)=>{let O=I.createRadialGradient(A/2,A/2,A*.14,A/2,A/2,A*.46);O.addColorStop(0,"#ffffff"),O.addColorStop(.54,"#ffffff"),O.addColorStop(.76,"#6e6e6e"),O.addColorStop(1,"#000000"),I.fillStyle=O,I.fillRect(0,0,A,A)},602,1,1,!1)),h=e(Mt(512,(I,A,O)=>{let W=I.createRadialGradient(A/2,A/2,20,A/2,A/2,A*.52);W.addColorStop(0,"#DDF0F8"),W.addColorStop(.68,"#B8D8E8"),W.addColorStop(1,"#98BED2"),I.fillStyle=W,I.fillRect(0,0,A,A),I.strokeStyle="rgba(255,255,255,0.48)";for(let q=0;q<42;q++){I.lineWidth=.7+O()*1.1,I.beginPath();let Y=A*(.25+O()*.5),V=A*(.25+O()*.5),Z=24+O()*75,D=O()*Math.PI*2;I.arc(Y,V,Z,D,D+.6+O()*1.4),I.stroke()}},701,1,1,!0)),u=e(Mt(128,(I,A,O)=>{I.fillStyle="#EFE6D5",I.fillRect(0,0,A,A);for(let W=0;W<A;W+=3){let q=Math.floor(205+(O()-.5)*32);I.fillStyle=`rgb(${q},${q-10},${q-26})`,I.fillRect(0,W,A,1.5)}},801,2,1,!0)),d=I=>e(Mt(256,(A,O)=>{let W=O/8;for(let q=0;q<8;q++)A.fillStyle=q%2===0?I:"#F5EFEB",A.fillRect(q*W,0,W,O)},901,1,1,!0)),f=e(Mt(128,(I,A)=>{let O=I.createRadialGradient(A/2,A/2,6,A/2,A/2,A*.65);O.addColorStop(0,"#FFF1BD"),O.addColorStop(.6,"#F2BE5C"),O.addColorStop(1,"#B8722B"),I.fillStyle=O,I.fillRect(0,0,A,A),I.strokeStyle="#6A4428",I.lineWidth=10,I.strokeRect(5,5,A-10,A-10),I.lineWidth=6,I.beginPath(),I.moveTo(A/2,0),I.lineTo(A/2,A),I.moveTo(0,A/2),I.lineTo(A,A/2),I.stroke()},1001,1,1,!0)),g=e(Mt(64,(I,A)=>{let O=I.createRadialGradient(A/2,A/2,1,A/2,A/2,A*.48);O.addColorStop(0,"rgba(255,255,255,1)"),O.addColorStop(.45,"rgba(255,255,255,0.88)"),O.addColorStop(.8,"rgba(245,250,255,0.28)"),O.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=O,I.fillRect(0,0,A,A)},1101,1,1,!0)),_=I=>e(Mt(512,(A,O,W)=>{let q=A.createRadialGradient(O*(I==="left"?.62:.38),O*.52,O*.08,O*.5,O*.5,O*.72);q.addColorStop(0,"#F6F1E8"),q.addColorStop(.65,"#ECE5DA"),q.addColorStop(1,"#DFD7CC"),A.fillStyle=q,A.fillRect(0,0,O,O);for(let V=0;V<28;V++){let Z=W()*O,D=W()*O,ue=38+W()*90,K=A.createRadialGradient(Z,D,2,Z,D,ue);K.addColorStop(0,W()>.45?"rgba(176,192,208,0.11)":"rgba(255,253,248,0.18)"),K.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=K,A.fillRect(Z-ue,D-ue,ue*2,ue*2)}for(let V=0;V<4200;V++){let Z=.025+W()*.045;A.fillStyle=W()>.5?`rgba(128,112,92,${Z})`:`rgba(255,253,249,${Z})`,A.fillRect(W()*O,W()*O,2.2,1.6)}let Y=I==="left"?A.createLinearGradient(O,0,O-110,0):A.createLinearGradient(0,0,110,0);Y.addColorStop(0,"rgba(84,64,44,0.32)"),Y.addColorStop(.28,"rgba(104,82,60,0.13)"),Y.addColorStop(1,"rgba(243,236,224,0)"),A.fillStyle=Y,A.fillRect(0,0,O,O),A.strokeStyle="rgba(156,132,104,0.28)",A.lineWidth=4,A.strokeRect(12,12,O-24,O-24)},I==="left"?1201:1202,1,1,!0)),y=e(Mt(512,(I,A,O)=>{I.fillStyle="#7D7266",I.fillRect(0,0,A,A);let W=16,q=A/W;for(let V=0;V<W;V++){let Z=-(V%2)*20;for(;Z<A;){let D=34+Math.floor(O()*18),ue=Math.floor((O()-.5)*30),K=Math.floor((O()-.5)*10);I.fillStyle=`rgb(${kn(184+ue+K)},${kn(173+ue)},${kn(158+ue-K)})`,I.fillRect(Z+2,V*q+2,D-4,q-4),I.fillStyle="rgba(255,250,242,0.16)",I.fillRect(Z+3,V*q+2,D-6,2),Z+=D}}let Y=I.createRadialGradient(A*.5,A*.5,A*.31,A*.5,A*.5,A*.52);Y.addColorStop(0,"rgba(244,238,230,0)"),Y.addColorStop(.76,"rgba(244,238,230,0.06)"),Y.addColorStop(1,"rgba(244,238,230,0.82)"),I.fillStyle=Y,I.fillRect(0,0,A,A)},1210,1,1,!0)),p=e(Mt(256,(I,A)=>{let O=I.createRadialGradient(A*.5,A*.5,A*.26,A*.5,A*.5,A*.49);O.addColorStop(0,"#ffffff"),O.addColorStop(.76,"#ffffff"),O.addColorStop(.92,"#777777"),O.addColorStop(1,"#000000"),I.fillStyle=O,I.fillRect(0,0,A,A)},1211,1,1,!1)),E=e(Mt(256,(I,A)=>{I.fillStyle="#E6D6BC",I.fillRect(0,0,A,A);let O=A/2,W=A/2;I.strokeStyle="rgba(130,104,76,0.32)",I.lineWidth=2;for(let q of[34,62,92,118])I.beginPath(),I.arc(O,W,q,0,Math.PI*2),I.stroke();for(let q=0;q<16;q++){let Y=q/16*Math.PI*2;I.beginPath(),I.moveTo(O+Math.cos(Y)*34,W+Math.sin(Y)*34),I.lineTo(O+Math.cos(Y)*124,W+Math.sin(Y)*124),I.stroke()}},1301,1,1,!0)),x=e(Mt(128,(I,A,O)=>{I.fillStyle="#E5DAC8",I.fillRect(0,0,A,A);let W=8,q=A/W,Y=A/4;for(let V=0;V<W;V++){let Z=V%2*(Y*.5);for(let D=-1;D<5;D++){let ue=Math.floor(O()*24-12);I.fillStyle=`rgb(${156+ue},${76+Math.floor(ue*.5)},${59+Math.floor(ue*.4)})`,I.fillRect(D*Y+Z+2,V*q+2,Y-4,q-4)}}},1401,1,1,!0)),m=e(Mt(128,(I,A)=>{let O=I.createRadialGradient(A/2,A/2,4,A/2,A/2,A*.48);O.addColorStop(0,"rgba(26,18,14,0.68)"),O.addColorStop(.52,"rgba(34,25,19,0.32)"),O.addColorStop(1,"rgba(34,25,19,0)"),I.fillStyle=O,I.fillRect(0,0,A,A)},1501,1,1,!0)),b=e(Mt(64,(I,A)=>{let O=I.createRadialGradient(A/2,A/2,1,A/2,A/2,A*.5);O.addColorStop(0,"rgba(255,244,204,0.92)"),O.addColorStop(.32,"rgba(255,196,102,0.45)"),O.addColorStop(.7,"rgba(255,160,72,0.12)"),O.addColorStop(1,"rgba(255,160,72,0)"),I.fillStyle=O,I.fillRect(0,0,A,A)},1601,1,1,!0)),T=e(Mt(128,(I,A)=>{I.fillStyle="#E8D5B5",I.fillRect(0,0,A,A),I.strokeStyle="#6C4830",I.lineWidth=8,I.strokeRect(6,6,A-12,A-12),I.fillStyle="#9E4A3B",I.beginPath(),I.arc(A/2,A/2,24,0,Math.PI*2),I.fill(),I.fillStyle="#FAF6F0",I.beginPath(),I.arc(A/2,A/2-2,10,0,Math.PI*2),I.fill()},1701,1,1,!0)),w=e(Mt(256,(I,A,O)=>{I.fillStyle="#5D3E28",I.fillRect(0,0,A,A);let W=8,q=8,Y=A/W,V=A/q;for(let Z=0;Z<W;Z++){let D=Z%2*(V*.5);for(let ue=-1;ue<=q;ue++){let K=ue*V+D,_e=Z*Y,ye=Math.floor((O()-.5)*26),Re=kn(116+ye),Ce=kn(78+Math.floor(ye*.72)),P=kn(50+Math.floor(ye*.55));I.fillStyle=`rgb(${Re},${Ce},${P})`,I.beginPath(),I.moveTo(K+1,_e),I.lineTo(K+V-1,_e),I.lineTo(K+V-1,_e+Y*.74),I.quadraticCurveTo(K+V*.5,_e+Y*1.1,K+1,_e+Y*.74),I.closePath(),I.fill(),I.strokeStyle="rgba(42,24,14,0.48)",I.lineWidth=1.6,I.stroke()}}},1801,2.2,2,!0)),S=e(Mt(256,(I,A)=>{I.fillStyle="#484848",I.fillRect(0,0,A,A);let O=8,W=8,q=A/O,Y=A/W;for(let V=0;V<O;V++){let Z=V%2*(Y*.5);for(let D=-1;D<=W;D++){let ue=D*Y+Z,K=V*q,_e=I.createLinearGradient(0,K,0,K+q);_e.addColorStop(0,"#606060"),_e.addColorStop(.8,"#e6e6e6"),_e.addColorStop(1,"#252525"),I.fillStyle=_e,I.fillRect(ue+1,K,Y-2,q-1)}}},1802,2.2,2,!1)),M=e(Mt(256,(I,A,O)=>{I.fillStyle="#EDE0C8",I.fillRect(0,0,A,A);for(let q=0;q<2400;q++){let Y=.03+O()*.05;I.fillStyle=O()>.5?`rgba(148,120,88,${Y})`:`rgba(255,250,240,${Y})`,I.fillRect(O()*A,O()*A,2,2)}let W=Math.floor(A*.76);I.fillStyle="#A87B51",I.fillRect(0,W,A,A-W),I.strokeStyle="rgba(72,46,24,0.36)",I.lineWidth=2;for(let q=0;q<A;q+=24)I.beginPath(),I.moveTo(q,W),I.lineTo(q,A),I.stroke();I.fillStyle="#6A4428",I.fillRect(0,W-4,A,8)},1901,1,1,!0)),v=e(Mt(256,(I,A,O)=>{I.fillStyle="#C9BFB0",I.fillRect(0,0,A,A);let W=5,q=A/W;for(let Y=0;Y<W;Y++){let V=Y%2*-18;for(;V<A;){let Z=34+O()*34,D=Math.floor((O()-.5)*32);I.fillStyle=`rgb(${138+D},${128+Math.floor(D*.9)},${116+Math.floor(D*.8)})`,I.fillRect(V+2,Y*q+2,Z-4,q-4),V+=Z}}},2001,2,1,!0)),L=e(Mt(256,(I,A,O)=>{I.fillStyle="#383838",I.fillRect(0,0,A,A);let W=5,q=A/W;for(let Y=0;Y<W;Y++){let V=Y%2*-18;for(;V<A;){let Z=34+O()*34,D=Math.floor(175+O()*55);I.fillStyle=`rgb(${D},${D},${D})`,I.fillRect(V+3,Y*q+3,Z-6,q-6),V+=Z}}},2002,2,1,!1)),k=e(Mt(256,(I,A,O)=>{I.fillStyle="#B8895B",I.fillRect(0,0,A,A);let W=10,q=A/W;for(let Y=0;Y<W;Y++){let V=Math.floor((O()-.5)*20),Z=Y*q,D=I.createLinearGradient(0,Z,0,Z+q);D.addColorStop(0,`rgb(${kn(192+V)},${kn(148+V)},${kn(102+V)})`),D.addColorStop(.86,`rgb(${kn(168+V)},${kn(126+V)},${kn(82+V)})`),D.addColorStop(1,"rgb(98,66,40)"),I.fillStyle=D,I.fillRect(0,Z,A,q);let ue=(Y*73+31)%(A-32)+16;I.fillStyle="rgba(72,46,24,0.34)",I.fillRect(ue,Z,2,q)}},2101,1.5,1.5,!0)),z=e(Mt(256,(I,A)=>{let W=A/10;for(let q=0;q<10;q++){let Y=q*W,V=I.createLinearGradient(0,Y,0,Y+W);V.addColorStop(0,"#9a9a9a"),V.addColorStop(.85,"#efefef"),V.addColorStop(1,"#303030"),I.fillStyle=V,I.fillRect(0,Y,A,W)}},2102,1.5,1.5,!1)),G=e(Mt(256,(I,A,O)=>{I.fillStyle="#E6DDD0",I.fillRect(0,0,A,A);let W=A/2,q=A/2,Y=[28,52,76,100,124];for(let V=0;V<Y.length-1;V++){let Z=Y[V],D=Y[V+1],ue=12+V*4;for(let K=0;K<ue;K++){let _e=K/ue*Math.PI*2+V%2*.14,ye=(K+1)/ue*Math.PI*2+V%2*.14,Re=Math.floor((O()-.5)*26);I.fillStyle=`rgb(${212+Re},${198+Math.floor(Re*.9)},${178+Math.floor(Re*.8)})`,I.beginPath(),I.arc(W,q,D-1.5,_e+.015,ye-.015),I.arc(W,q,Z+1.5,ye-.015,_e+.015,!0),I.closePath(),I.fill()}}I.fillStyle="#C9BBA4",I.beginPath(),I.arc(W,q,26,0,Math.PI*2),I.fill()},2201,1,1,!0)),$=e(Mt(512,(I,A)=>{I.fillStyle="#C99640",I.fillRect(0,0,A,A);let O=8,W=A/O;for(let q=0;q<O;q++){let Y=q*W;I.fillStyle="#E8B85B",I.fillRect(Y+2,12,W-4,A-24),I.fillStyle="#F5EFEB",I.fillRect(Y+8,28,W-16,A-56),I.strokeStyle=q%2===0?"#9E4A3B":"#3D6A53",I.lineWidth=4,I.strokeRect(Y+12,34,W-24,A-68),I.fillStyle="#D9A04B",I.beginPath(),I.moveTo(Y+W*.5,A*.34),I.lineTo(Y+W*.62,A*.5),I.lineTo(Y+W*.5,A*.66),I.lineTo(Y+W*.38,A*.5),I.closePath(),I.fill()}},2301,1,1,!0)),U=(I,A)=>e(Mt(256,(O,W)=>{O.fillStyle=I,O.fillRect(0,0,W,W),O.strokeStyle="rgba(20,10,8,0.18)",O.lineWidth=2;for(let q=0;q<W;q+=12)O.beginPath(),O.moveTo(q,0),O.lineTo(q,W),O.stroke();O.strokeStyle=A,O.lineWidth=8,O.strokeRect(10,12,W-20,W-24),O.lineWidth=3,O.strokeRect(20,22,W-40,W-44)},2401,1,1,!0)),le=U("#9E3F32","#E3AC52"),J=U("#2E5943","#E3AC52"),se=_("left"),ge=_("right"),ce=d("#9E4A3B"),we=d("#3D6A53"),Pe=e(Mt(256,(I,A)=>{let O=["#9E4A3B","#F5EFEB","#3D6A53","#F5EFEB"],W=A/12;for(let q=0;q<12;q++)I.fillStyle=O[q%O.length],I.fillRect(q*W,0,W,A)},902,1,1,!0)),F={woodDesk:new Ve({map:l,alphaMap:c,transparent:!0,roughness:.86,metalness:.02,bumpMap:n,bumpScale:.012}),bookCover:new Ve({color:3891791,map:s,bumpMap:s,bumpScale:.025,roughness:.9,metalness:.02}),bookSpineGold:new Ve({color:14262347,bumpMap:o,bumpScale:.02,roughness:.3,metalness:.82}),pageEdge:new Ve({map:u,roughness:.92,metalness:0}),paperSnow:new Ve({color:16117739,bumpMap:n,bumpScale:.018,roughness:.93,metalness:0}),pageLinen:new Ve({map:a,bumpMap:n,bumpScale:.016,roughness:.95,metalness:0}),pageTopLeft:new Ve({map:se,bumpMap:n,bumpScale:.015,roughness:.94}),pageTopRight:new Ve({map:ge,bumpMap:n,bumpScale:.015,roughness:.94}),plazaStone:new Ve({map:E,bumpMap:n,bumpScale:.022,roughness:.9}),brick:new Ve({map:x,bumpMap:n,bumpScale:.032,roughness:.88}),scissorBlue:new Ve({color:3894927,roughness:.42,metalness:.08}),stoneBase:new Ve({color:9339767,bumpMap:n,bumpScale:.03,roughness:.92}),coal:new Ve({color:2500910,roughness:.88,metalness:.12}),kraft:new Ve({map:t,bumpMap:n,bumpScale:.02,roughness:.88,metalness:0}),corrugatedBrown:new Ve({color:11633494,bumpMap:r,bumpScale:.045,roughness:.86,metalness:.02}),cottageWood:new Ve({color:12751716,bumpMap:r,bumpScale:.024,roughness:.85,metalness:.02}),feltGreen:new Ve({color:4024915,bumpMap:s,bumpScale:.032,roughness:.92,metalness:0}),feltGreenLight:new Ve({color:5210984,bumpMap:s,bumpScale:.028,roughness:.9,metalness:0}),crimson:new Ve({color:10373691,bumpMap:s,bumpScale:.026,roughness:.86,metalness:.02}),twilightBlue:new Ve({color:2307142,bumpMap:s,bumpScale:.02,roughness:.72,metalness:.14}),goldFoil:new Ve({color:14920786,bumpMap:o,bumpScale:.022,roughness:.28,metalness:.8,emissive:7029512,emissiveIntensity:.2}),cotton:new Ve({color:16513267,bumpMap:s,bumpScale:.036,roughness:.98,metalness:0}),ice:new Ve({map:h,roughness:.18,metalness:.16,emissive:2247266,emissiveIntensity:.08}),awningRed:new Ve({map:ce,bumpMap:s,bumpScale:.018,roughness:.88,side:Et}),awningGreen:new Ve({map:we,bumpMap:s,bumpScale:.018,roughness:.88,side:Et}),awningTri:new Ve({map:Pe,bumpMap:s,bumpScale:.018,roughness:.88,side:Et}),windowGlow:new Ve({map:f,roughness:.45,emissive:16758860,emissiveMap:f,emissiveIntensity:.5}),lanternBulb:new Ve({color:16770208,emissive:16758850,emissiveIntensity:.8,roughness:.25}),barkDark:new Ve({color:7096368,bumpMap:n,bumpScale:.025,roughness:.9}),metalDark:new Ve({color:3883335,roughness:.42,metalness:.68}),brass:new Ve({color:13211200,roughness:.32,metalness:.78}),contactShadow:new xt({map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,opacity:.86}),marketSign:new Ve({map:T,roughness:.86}),headlampBeam:new xt({color:16769180,transparent:!0,opacity:0,side:Et,depthWrite:!1,blending:Qt}),shingleRoof:new Ve({map:w,bumpMap:S,bumpScale:.055,roughness:.88,metalness:.02}),tudorWall:new Ve({map:M,bumpMap:n,bumpScale:.024,roughness:.9,metalness:0}),stonePlinth:new Ve({map:v,bumpMap:L,bumpScale:.048,roughness:.92,metalness:.02}),woodClapboard:new Ve({map:k,bumpMap:z,bumpScale:.036,roughness:.86,metalness:.02}),plazaTile:new Ve({map:G,bumpMap:n,bumpScale:.026,roughness:.9,metalness:0}),marketCourtyard:new Ve({map:y,alphaMap:p,bumpMap:n,bumpScale:.02,transparent:!0,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),carouselFrieze:new Ve({map:$,bumpMap:o,bumpScale:.018,roughness:.45,metalness:.42}),coachSideRed:new Ve({map:le,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14}),coachSideGreen:new Ve({map:J,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14})},pe=new Tt({color:10373691,transparent:!0,opacity:.78});return{materials:F,softDotMap:g,glowHaloMap:b,foldLineMaterial:pe,attachFoldLines(I,A){if(!I||!I.geometry)return;let O=new en(I.geometry,24),W=new Gt(O,pe);W.visible=!1,W.renderOrder=4,I.add(W),A.push(W)},dispose(){i.forEach(I=>I.dispose()),Object.values(F).forEach(I=>I.dispose()),pe.dispose()}}}function kn(i){return Math.max(0,Math.min(255,i))}var yo=new H;function $n(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;yo.copy(e),yo[n]=0,yo.normalize();let c=.5*o/(o+a),h=1-yo.angleTo(i)/l;return Math.sign(yo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var il=class extends nt{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new H,l=new H,c=new H(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new H,_=.5/s;for(let y=0,p=0;y<h.length;y+=3,p+=2)switch(a.fromArray(h,y),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[y+0]=c.x*Math.sign(a.x)+l.x*r,h[y+1]=c.y*Math.sign(a.y)+l.y*r,h[y+2]=c.z*Math.sign(a.z)+l.z*r,u[y+0]=l.x,u[y+1]=l.y,u[y+2]=l.z,Math.floor(y/f)){case 0:g.set(1,0,0),d[p+0]=$n(g,l,"z","y",r,n),d[p+1]=1-$n(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),d[p+0]=1-$n(g,l,"z","y",r,n),d[p+1]=1-$n(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),d[p+0]=1-$n(g,l,"x","z",r,e),d[p+1]=$n(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-$n(g,l,"x","z",r,e),d[p+1]=1-$n(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-$n(g,l,"x","y",r,e),d[p+1]=1-$n(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),d[p+0]=$n(g,l,"x","y",r,e),d[p+1]=1-$n(g,l,"y","x",r,t);break}}};function ve(i,e,t,n=.04,s=2){let r=Math.min(i,e,t)*.42,o=Math.max(.002,Math.min(n,r));return new il(i,e,t,s,o)}var Sr=7.6,hi=10.2,Zn=.28,Kn=.14,Fi=.16;function Ff(i,e){let t=i.materials,n=new Ae;n.name="craft-desk";let s=new C(ve(46,.56,20.4,.12,2),t.woodDesk);s.position.set(0,-.7,1.45),s.receiveShadow=!0,n.add(s),DE(n,t,-8.95,-.4,2.55,.56),zh(n,t,-8.75,-.27,-1.65,14262347,.38),zh(n,t,-9.05,-.27,-2.55,4024915,.18),zh(n,t,-8.65,-.27,-.85,10373691,.52),NE(n,t,-8.85,-.39,.55,.42),HE(n,t,8.85,-.31,2.75,-.58),BE(n,t,8.95,.36,-2.15),UE(n,t);let r=new Ae;r.name="layer-book-casing";let o=Of(t,"right",e);r.add(o);let a=new Ae;a.name="right-page-surface",a.position.set(0,0,0),r.add(a);let l=new Ae;l.name="left-page-hinge",l.position.set(0,Fi,0);let c=new Ae;c.position.set(0,-Fi,0);let h=Of(t,"left",e);c.add(h),l.add(c);let u=new Ae;u.name="left-page-surface",u.position.set(0,-Fi,0),l.add(u),r.add(l);let d=new Ae,f=new C(new nt(.52,.14,hi+.62),t.bookCover);f.position.set(0,-Zn-Kn*.5,0),f.receiveShadow=!0,f.castShadow=!0,d.add(f);for(let x of[-3.4,-1.1,1.1,3.4]){let m=new C(new nt(.54,.15,.15),t.bookSpineGold);m.position.set(0,-Zn-Kn*.5,x),d.add(m)}let g=new C(new nt(Kn,Fi*2+Zn*2+Kn,hi+.62),t.bookCover);g.position.set(-.08,Fi,0),g.visible=!1,d.add(g),r.add(d);let _=new Ae;_.name="spine-vfold-center",_.position.set(0,Fi,0),r.add(_);let y=new C(new wt(.18,hi-.12),t.kraft);y.rotation.x=-Math.PI/2,y.position.set(0,.002,0),y.receiveShadow=!0,r.add(y);let p=new C(new nt(.24,.016,1.38),t.crimson);p.position.set(.02,-.26,hi*.5+.56),p.rotation.x=.16,p.castShadow=!0,r.add(p);function E(x){let m=Bf(x);return l.rotation.z=m.leftHingeRotZ,_.rotation.z=m.spineCenterRotZ,r.position.x=m.bookShiftX,g.visible=x<75,g.position.x=x<15?0:-.14,m}return{deskGroup:n,bookRoot:r,rightPageSurface:a,leftPageSurface:u,spineCenterGroup:_,leftHinge:l,updateOpenAngle:E}}function Of(i,e,t){let n=new Ae,s=e==="right"?1:-1,r=Sr+.36,o=hi+.6,a=s*(r*.5+.04),l=new C(ve(r,Kn,o,.055,2),i.bookCover);l.position.set(a,-Zn-Kn*.5,0),l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=new C(ve(r+.03,.032,o+.03,.014,2),i.bookSpineGold);if(c.position.set(a,-Zn-.014,0),n.add(c),e==="left"){let _=new C(new nt(r-1.15,.024,o-1.35),i.bookSpineGold);_.position.set(a,-Zn-Kn-.008,0),n.add(_);let y=new C(new nt(r-1.38,.03,o-1.58),i.bookCover);y.position.set(a,-Zn-Kn-.01,0),n.add(y);let p=new C(new ke(1.05,1.05,.036,28),i.bookSpineGold);p.position.set(a,-Zn-Kn-.014,-.35),n.add(p);let E=new C(new ke(.84,.84,.04,24),i.crimson);E.position.set(a,-Zn-Kn-.015,-.35),n.add(E)}for(let _ of[-1,1]){let y=new C(ve(.68,Kn+.025,.68,.04,2),i.bookSpineGold);y.position.set(s*(r-.24),-Zn-Kn*.5,_*(o*.5-.26)),n.add(y)}let h=e==="left"?i.pageTopLeft:i.pageTopRight,u=[i.pageEdge,i.pageEdge,h,i.pageLinen,i.pageEdge,i.pageEdge],d=Sr-.08,f=new C(new nt(d,Zn,hi),u);f.position.set(s*(d*.5+.08),-Zn*.5,0),f.castShadow=!0,f.receiveShadow=!0,n.add(f);for(let _ of[.05,.11]){let y=new C(new nt(d-_*.9,.028,hi-_*.5),i.paperSnow);y.position.set(s*(d*.5+.08),-_*1.4,0),y.receiveShadow=!0,n.add(y)}let g=new Gt(new en(f.geometry,30),new Tt({color:10373691,transparent:!0,opacity:.55}));return g.visible=!1,f.add(g),t.push(g),n}function DE(i,e,t,n,s,r){let o=new Ae;o.position.set(t,n,s),o.rotation.y=r;let a=new nt(.16,.04,2.45),l=new C(a,e.metalDark);l.position.set(.08,.02,.65),l.rotation.y=-.13,l.castShadow=!0;let c=new C(a,e.metalDark);c.position.set(-.08,.055,.65),c.rotation.y=.13,c.castShadow=!0;let h=new Zt(.38,.095,10,22),u=new C(h,e.scissorBlue);u.rotation.x=Math.PI/2,u.scale.set(1,1.18,1),u.position.set(-.36,.075,-.82),u.castShadow=!0;let d=new C(h,e.scissorBlue);d.rotation.x=Math.PI/2,d.scale.set(1,1.18,1),d.position.set(.36,.075,-.82),d.castShadow=!0;let f=new C(new ke(.085,.085,.11,12),e.brass);f.position.set(0,.05,.12),o.add(l,c,u,d,f),i.add(o)}function NE(i,e,t,n,s,r){let o=new Ae;o.position.set(t,n,s),o.rotation.y=r;for(let l=0;l<3;l++){let c=new C(new nt(1.05,.024,.11),e.paperSnow);c.rotation.y=l*Math.PI/3,c.castShadow=!0,c.receiveShadow=!0,o.add(c)}let a=new C(new ke(.18,.18,.026,6),e.paperSnow);o.add(a),i.add(o)}function zh(i,e,t,n,s,r,o){let a=new Ae;a.position.set(t,n,s),a.rotation.set(0,o,Math.PI/2);let l=new Ve({color:r,roughness:.72}),c=new C(new ke(.15,.15,2.05,12),l);c.castShadow=!0;let h=new C(new St(.15,.38,12),l);h.position.y=1.21;let u=new C(new ke(.158,.158,1.25,12),e.kraft);a.add(c,h,u),i.add(a)}function HE(i,e,t,n,s,r){let o=new Ae;o.position.set(t,n,s),o.rotation.set(0,r,Math.PI/2);let a=new C(new ke(.12,.12,3,6),e.kraft);a.castShadow=!0;let l=new C(new St(.12,.38,8),e.cottageWood);l.position.y=1.69;let c=new C(new St(.04,.14,8),e.metalDark);c.position.y=1.82;let h=new C(new ke(.125,.125,.22,10),e.brass);h.position.y=-1.52;let u=new C(new ke(.12,.12,.22,10),e.crimson);u.position.y=-1.72,o.add(a,l,c,h,u),i.add(o)}function BE(i,e,t,n,s){let r=new Ae;r.position.set(t,n,s);let o=new C(new st(.76,18,14),e.cotton);o.castShadow=!0,o.receiveShadow=!0,r.add(o);let a=new Zt(.77,.048,8,28);for(let h=0;h<6;h++){let u=new C(a,h%2===0?e.paperSnow:e.cotton);u.rotation.set(h*.72,h*.58,.35+h*.18),r.add(u)}let l=new Ln([new H(.4,-.5,.45),new H(.95,-.68,.85),new H(1.3,-.72,1.28),new H(1.05,-.72,1.82)]),c=new C(new _r(l,18,.036,6,!1),e.paperSnow);r.add(c),i.add(r)}function UE(i,e){let t=[{x:9,z:.4,w:2.15,d:1.65,r:.25,mat:e.kraft},{x:9.6,z:1.45,w:1.45,d:1.08,r:-.38,mat:e.paperSnow},{x:-9.1,z:1.35,w:1.65,d:1.2,r:-.26,mat:e.kraft},{x:-9.4,z:-.35,w:1.15,d:.85,r:.48,mat:e.paperSnow},{x:2.1,z:6.1,w:1.45,d:.88,r:.18,mat:e.kraft}];for(let n of t){let s=new C(new nt(n.w,.032,n.d),n.mat);s.position.set(n.x,-.4,n.z),s.rotation.y=n.r,s.receiveShadow=!0,s.castShadow=!0,i.add(s)}}function kf(i){let e='<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="\u7EB8\u827A\u63D2\u753B">',t="</svg>";switch(i){case"tree":return`${e}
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
      ${t}`}}var En=[{id:"tree",code:"01",name:"\u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811",shortName:"\u5723\u8BDE\u6811",category:"\u4E2D\u5FC3\u5730\u6807 \xB7 \u97F3\u4E50\u76D2",hotspotPos:[0,5.2,-.3],target:[0,2.2,-.3],cameraPos:[4.8,4.9,7.6],story:"\u8DE8\u5750\u4E8E\u7CBE\u88C5\u7ACB\u4F53\u4E66\u4E2D\u592E\u4E66\u810A\u4E0A\uFF0C\u7531 7 \u5C42\u624B\u98CE\u7434\u5361\u7EB8\u5C42\u53E0\u6491\u8D77\u3002\u7FFB\u5F00\u4E66\u9875\u65F6\u8936\u76B1\u5982\u7434\u98CE\u7BB1\u822C\u8212\u5C55\uFF0C\u9876\u7AEF\u70EB\u91D1\u4E94\u89D2\u661F\u968F\u516B\u97F3\u76D2\u65CB\u5F8B\u8F7B\u8F7B\u65CB\u8F6C\uFF0C\u6811\u4E0B\u6446\u6EE1\u624B\u5DE5\u624E\u5E26\u7684\u7EB8\u793C\u76D2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u653E\u5C04\u624B\u98CE\u7434\u94F0\u94FE \xB7 \u70EB\u91D1\u661F\u9970 \xB7 \u547C\u5438\u706F\u4E32",actionLabel:"\u594F\u54CD\u516B\u97F3\u76D2\u5E76\u65CB\u8F6C",actionKind:"tree-music",audioPos:[0,2,-.3],audioHint:"\u516B\u97F3\u76D2\u5723\u8BDE\u65CB\u5F8B \xB7 \u53D1\u6761\u8F7B\u54CD"},{id:"train",code:"02",name:"\u84B8\u6C7D\u7EB8\u677F\u5C0F\u706B\u8F66",shortName:"\u5C0F\u706B\u8F66",category:"\u52A8\u6001\u673A\u68B0 \xB7 \u8F68\u9053",hotspotPos:[-2,1.35,3.95],target:[-.8,.75,2.8],cameraPos:[-6.8,3.8,8.6],story:"\u91C7\u7528\u7EA2\u7EFF\u53CC\u8272\u74E6\u695E\u5361\u7EB8\u62FC\u642D\u800C\u6210\uFF0C\u914D\u5907\u8F66\u5934\u6696\u5149\u63A2\u7167\u706F\u3001\u5F80\u590D\u8054\u52A8\u9A71\u52A8\u8FDE\u6746\u4E0E\u4E24\u8282\u4EAE\u7A97\u5BA2\u8F66\u53A2\u3002\u6CBF\u7740\u4E66\u9875\u4E0A\u7684\u6298\u75D5\u6728\u8F68\u7F13\u7F13\u7A7F\u884C\uFF0C\u70DF\u56F1\u5410\u51FA\u84EC\u677E\u7684\u68C9\u82B1\u7EB8\u70DF\u56E2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u95ED\u5408\u6837\u6761\u6298\u75D5\u8F68\u9053 \xB7 \u8FDE\u6746\u8F66\u8F6E \xB7 \u68C9\u82B1\u84B8\u6C7D",actionLabel:"\u62C9\u54CD\u84B8\u6C7D\u6C7D\u7B1B",actionKind:"train-whistle",audioPos:[-2,.8,3.8],audioHint:"\u84B8\u6C7D\u8282\u594F \xB7 \u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B"},{id:"cottage",code:"03",name:"\u7EB8\u96D5\u6696\u5FC3\u5C0F\u5C4B",shortName:"\u6696\u5FC3\u5C0F\u5C4B",category:"\u5EFA\u7B51\u4EA4\u4E92 \xB7 \u7FFB\u9876",hotspotPos:[4.48,2.25,-3.85],target:[4.2,.72,-3.85],cameraPos:[6.4,7.6,1.9],story:"\u56DB\u680B\u8986\u7740\u8C61\u7259\u96EA\u6BE1\u7684\u6696\u6728\u8272\u5C0F\u5C4B\u73AF\u62B1\u5723\u8BDE\u5E7F\u573A\u300203 \u53F7\u4E3B\u5C4B\u91C7\u7528\u53CC\u9762\u94F0\u94FE\u5C4B\u9876\u8BBE\u8BA1\u2014\u2014\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5373\u53EF\u6380\u5F00\u539A\u96EA\u5C4B\u9876\uFF0C\u7AA5\u89C1\u5C4B\u5185\u6E29\u6696\u8DF3\u52A8\u7684\u5FAE\u7F29\u58C1\u7089\u3001\u6276\u624B\u6905\u4E0E\u5723\u8BDE\u889C\u3002",craftNote:"\u5DE5\u827A\uFF1A\u53CC\u6298\u75D5\u7FFB\u76D6\u5C4B\u9876 \xB7 \u900F\u5149\u7A97\u819C \xB7 \u5FAE\u7F29\u58C1\u7089",actionLabel:"\u7FFB\u5F00/\u5408\u4E0A\u5C0F\u5C4B\u5C4B\u9876",actionKind:"cottage-roof",audioPos:[4.6,1.1,-1.75],audioHint:"\u6696\u7089\u67F4\u706B\u8F7B\u7206 \xB7 \u5BA4\u5185\u4F4E\u8BED"},{id:"market",code:"04",name:"\u7F8A\u6BDB\u6BE1\u51AC\u65E5\u5E02\u96C6",shortName:"\u51AC\u65E5\u5E02\u96C6",category:"\u7FA4\u843D\u7EC6\u8282 \xB7 \u644A\u4F4D",hotspotPos:[3.25,2.1,2.25],target:[3.25,.85,2.25],cameraPos:[7.4,4.2,7.6],story:"\u56DB\u5EA7\u7EA2\u767D\u4E0E\u68EE\u6797\u7EFF\u6761\u7EB9\u906E\u9633\u7BF7\u644A\u4F4D\u9519\u843D\u6392\u5F00\uFF0C\u7BF7\u9876\u8986\u96EA\u5E76\u914D\u5706\u5F27\u6CE2\u6D6A\u5782\u8FB9\u4E0E\u5F69\u8272\u4E09\u89D2\u7EB8\u65D7\u4E32\u3002\u67DC\u53F0\u4E0A\u6446\u7740\u70ED\u53EF\u53EF\u676F\u4E0E\u8774\u8776\u7ED3\u793C\u76D2\uFF0C\u6234\u7740\u7ED2\u7403\u6BDB\u7EBF\u5E3D\u7684\u7F8A\u6BDB\u6BE1\u6751\u6C11\u6B63\u51D1\u5728\u706F\u5F71\u4E0B\u4E92\u9053\u8282\u65E5\u795D\u798F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u538B\u5236\u7F8A\u6BDB\u6BE1\u6CE2\u6D6A\u7BF7\u5E03 \xB7 \u5F69\u65D7\u4E32 \xB7 \u67DC\u53F0\u5FAE\u7F29\u9053\u5177",actionLabel:"\u70B9\u4EAE\u5E02\u96C6\u4E32\u706F\u4E0E\u94C3\u58F0",actionKind:"market-cheer",audioPos:[3.05,.9,2.05],audioHint:"\u5E02\u96C6\u94DC\u94C3 \xB7 \u6E29\u6696\u8282\u65E5\u55A7\u56A3"},{id:"pond",code:"05",name:"\u51B0\u5C01\u6E9C\u51B0\u573A",shortName:"\u6E9C\u51B0\u573A",category:"\u666F\u89C2\u5207\u9762 \xB7 \u8F68\u8FF9",hotspotPos:[-3.05,1.4,2.05],target:[-3.05,.45,2.05],cameraPos:[-7.2,4.8,7.8],story:"\u4ECE\u5DE6\u4E66\u9875\u526A\u88C1\u51FA\u7684\u6709\u673A\u80BE\u5F62\u53CC\u5C42\u53E0\u7EB8\u51B0\u6E56\uFF0C\u56DB\u5468\u73AF\u7ED5\u6728\u6805\u680F\u3001\u957F\u6905\u4E0E\u590D\u53E4\u6696\u5149\u8DEF\u706F\u3002\u4E09\u4F4D\u6BDB\u6BE1\u6ED1\u51B0\u5C0F\u4EBA\u4EA4\u66FF\u8E6C\u51B0\u3001\u8212\u5C55\u53CC\u81C2\uFF0C\u6CBF\u76F8\u4F4D\u9519\u5F00\u7684\u82B1\u6837\u8F68\u8FF9\u8F7B\u76C8\u6ED1\u884C\u4E14\u6C38\u4E0D\u76F8\u649E\u3002",craftNote:"\u5DE5\u827A\uFF1A\u80BE\u5F62\u53CC\u5C42\u96EA\u5CB8 \xB7 \u53C2\u6570\u5316\u65E0\u78B0\u649E\u8F68\u8FF9 \xB7 \u590D\u53E4\u8DEF\u706F",actionLabel:"\u82B1\u6837\u6ED1\u51B0\u65CB\u8F6C\u52A0\u901F",actionKind:"pond-twirl",audioPos:[-3.05,.5,2.05],audioHint:"\u51B0\u5200\u5212\u51B0 \xB7 \u8F7B\u76C8\u98CE\u94C3\u58F0"},{id:"carousel",code:"06",name:"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66",shortName:"\u6728\u9A6C\u98CE\u8F66",category:"\u52A8\u529B\u5B66 \xB7 \u53CC\u673A\u5173",hotspotPos:[-4.15,2.1,-4.08],target:[-4.15,.9,-4.08],cameraPos:[-8.2,4.6,2.8],story:"\u5E7F\u573A\u897F\u4FA7\u77D7\u7ACB\u7740\u516B\u89D2\u6761\u7EB9\u9876\u68DA\u7684\u7EB8\u827A\u65CB\u8F6C\u6728\u9A6C\uFF0C\u516D\u5339\u5C0F\u9A6C\u968F\u4E50\u5F8B\u4E0A\u4E0B\u8D77\u4F0F\uFF1B\u4E1C\u540E\u65B9\u96EA\u4E18\u4E0A\u7684\u56DB\u53F6\u6728\u683C\u98CE\u8F66\u501F\u7740\u51AC\u65E5\u5FAE\u98CE\u7F13\u7F13\u8F6C\u52A8\uFF0C\u5171\u540C\u6784\u6210\u7ACB\u4F53\u4E66\u7684\u7AE5\u8BDD\u673A\u68B0\u5FC3\u810F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u5206\u5C42\u5706\u9525\u4F1E\u9876 \xB7 \u66F2\u67C4\u4E0A\u4E0B\u8D77\u4F0F \xB7 \u56DB\u53F6\u98CE\u8F6E",actionLabel:"\u5F00\u542F\u6728\u9A6C\u534E\u5C14\u5179\u52A0\u901F",actionKind:"carousel-boost",audioPos:[-3.9,1.2,-1.65],audioHint:"\u6E38\u56ED\u98CE\u7434 \xB7 \u9F7F\u8F6E\u8F7B\u8F6C\u58F0"}],fn=[{id:"book",name:"01 \xB7 \u7CBE\u88C5\u4E66\u58F3\u4E0E\u4E66\u810A",offsetY:0,labelPos:[3.2,.2,3.8]},{id:"terrain",name:"02 \xB7 \u6298\u75D5\u5730\u5F62\u4E0E\u51B0\u6E56\u5207\u5C42",offsetY:.95,labelPos:[-3.8,1.2,2]},{id:"arch",name:"03 \xB7 \u5C0F\u5C4B\u3001\u5E02\u96C6\u4E0E\u56F4\u680F\u7FA4",offsetY:2.1,labelPos:[3.8,2.5,-.8]},{id:"tree",name:"04 \xB7 \u4E2D\u5FC3\u624B\u98CE\u7434\u5723\u8BDE\u6811",offsetY:3.4,labelPos:[0,5.2,-.3]},{id:"kinetic",name:"05 \xB7 \u5C0F\u706B\u8F66\u4E0E\u6ED1\u51B0\u4EBA",offsetY:4.5,labelPos:[-3.4,4.8,2.4]},{id:"fx",name:"06 \xB7 \u98D8\u96EA\u7C92\u5B50\u4E0E\u5149\u6655\u5C42",offsetY:5.6,labelPos:[2.4,5.9,0]}];function jn(i,e,t,n,s=.008,r){let o=new C(new wt(t,n),e.contactShadow);o.rotation.x=-Math.PI*.5,o.position.y=s,o.renderOrder=1,r&&r(o),i.add(o)}function _o(i){let e=new Ae;for(let t of[-.06,.06]){let n=new C(ve(.68,.042,.095,.015,2),i.woodClapboard);n.position.set(0,.16,t),n.castShadow=!0,e.add(n)}for(let t of[.25,.34]){let n=new C(ve(.68,.055,.036,.014,2),i.woodClapboard);n.position.set(0,t,-.1),n.rotation.x=-.14,e.add(n)}for(let t of[-.28,.28]){let n=new C(ve(.052,.18,.22,.016,2),i.barkDark);n.position.set(t,.09,0);let s=new C(ve(.048,.038,.22,.014,2),i.barkDark);s.position.set(t,.24,0);let r=new C(ve(.044,.24,.044,.014,2),i.barkDark);r.position.set(t,.26,-.1),r.rotation.x=-.14,e.add(n,s,r)}return e}function sl(i,e,t){let n=new Ae,s=new C(new ke(.072,.105,.14,6),i.metalDark);s.position.y=.07;let r=new C(new ke(.052,.068,.08,6),i.metalDark);r.position.y=.17;let o=new C(new ke(.028,.04,.88,6),i.metalDark);o.position.y=.62,o.castShadow=!0;let a=new C(new ke(.115,.06,.05,6),i.metalDark);a.position.y=1.05;let l=i.lanternBulb.clone();e.push({mat:l,day:.22,night:2.6});let c=new C(new ke(.1,.078,.18,6),l);c.position.y=1.16;for(let d=0;d<6;d++){let f=d/6*Math.PI*2,g=new C(new nt(.012,.2,.012),i.metalDark);g.position.set(Math.cos(f)*.095,1.16,Math.sin(f)*.095),n.add(g)}let h=new C(new St(.155,.12,6),i.metalDark);h.position.y=1.3;let u=new C(new st(.024,6,6),i.brass);return u.position.y=1.38,n.add(s,r,o,a,c,h,u),n}function Gh(i,e,t){let n=new Ae,s=new Ve({color:e,roughness:.92}),r=new C(ve(.052,.16,.058,.016,1),i.twilightBlue);r.position.set(-.045,.08,0);let o=new C(ve(.052,.16,.058,.016,1),i.twilightBlue);if(o.position.set(.045,.08,0),t){let y=new nt(.016,.024,.16),p=new C(y,i.paperSnow);p.position.set(0,-.08,.025);let E=p.clone();r.add(p),o.add(E)}let a=new C(new St(.125,.34,10),s);a.position.y=.28,a.castShadow=!0;let l=new C(ve(.048,.2,.048,.016,1),s);l.position.set(-.13,.32,0),l.rotation.z=t?.65:.3;let c=new C(ve(.048,.2,.048,.016,1),s);c.position.set(.13,.32,0),c.rotation.z=t?-.65:-.3;let h=new C(new st(.09,10,10),i.kraft);h.position.y=.51,h.castShadow=!0;let u=new C(new St(.1,.15,10),s);u.position.y=.62;let d=new C(new Zt(.092,.018,6,10),i.cotton);d.rotation.x=Math.PI*.5,d.position.y=.56;let f=new C(new st(.036,6,6),i.cotton);f.position.y=.7;let g=new C(new Zt(.082,.024,6,12),i.cotton);g.rotation.x=Math.PI*.5,g.position.y=.44;let _=new C(ve(.04,.16,.022,.008,1),i.cotton);return _.position.set(.06,.37,-.08),_.rotation.x=.25,n.add(r,o,a,l,c,h,u,d,f,g,_),{root:n,legL:r,legR:o,armL:l,armR:c}}function os(i,e,t,n){let s=t*2,r=[],o=[0,e*.5,0],a=-e*.5,l=[];for(let h=0;h<s;h++){let u=h/s*Math.PI*2,d=h%2===0?i:i*n,f=a+(h%2===0?-.055:.075);l.push([Math.cos(u)*d,f,Math.sin(u)*d])}for(let h=0;h<s;h++){let u=l[h],d=l[(h+1)%s];r.push(...o,...d,...u),r.push(0,a+.05,0,...u,...d)}let c=new ct;return c.setAttribute("position",new lt(r,3)),c.computeVertexNormals(),c}function zf(i,e,t){let n=new Qi;for(let r=0;r<10;r++){let o=r*Math.PI/5+Math.PI/2,a=r%2===0?i:e,l=Math.cos(o)*a,c=Math.sin(o)*a;r===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();let s=new es(n,{depth:t,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});return s.center(),s}function Gf(i,e,t,n,s,r,o,a,l,c){let h=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],u=null,d=null,f=null,g=null;return h.forEach((_,y)=>{let p=new Ae;p.position.set(_.x,.16,_.z),p.rotation.y=_.rot,p.scale.setScalar(_.scale),l(p,_.interactive?"cottage-03":`cottage-${y}`,"cottage",["terrain"],.06),jn(p,t,2.35,1.98,.01,c);let E=1.72,x=1.06,m=1.36,b=.18,T=new C(ve(E+.16,.2,m+.16,.045,2),t.stonePlinth);T.position.y=.1,T.castShadow=!0,T.receiveShadow=!0,p.add(T);let w=new C(ve(.56,.075,.22,.02,2),t.stonePlinth);w.position.set(0,.038,m*.5+.13);let S=new C(ve(.5,.09,.16,.022,2),t.stonePlinth);if(S.position.set(0,.11,m*.5+.08),p.add(w,S),_.interactive){let me=new C(ve(E,x,.11,.03,2),t.tudorWall);me.position.set(0,b+x*.5,m*.5-.11*.5);let Le=new C(ve(E,x,.11,.03,2),t.tudorWall);Le.position.set(0,b+x*.5,-m*.5+.11*.5);let Me=new C(ve(.11,x,m-.11*2,.03,2),t.tudorWall);Me.position.set(-E*.5+.11*.5,b+x*.5,0);let Ue=new C(ve(.11,x,m-.11*2,.03,2),t.tudorWall);Ue.position.set(E*.5-.11*.5,b+x*.5,0);let We=new C(ve(E-.1,.055,m-.1,.018,2),t.woodClapboard);We.position.set(0,b+.028,0),[me,Le,Me,Ue,We].forEach(ot=>{ot.castShadow=!0,ot.receiveShadow=!0,p.add(ot)});let Ye=new C(new nt(E-.24,.28,.02),t.woodClapboard);Ye.position.set(0,b+.18,-m*.5+.115),p.add(Ye);let Oe=new C(new ke(.46,.46,.02,20),t.crimson);Oe.position.set(.06,b+.065,.12);let et=new C(new ke(.36,.36,.024,20),t.kraft);et.position.set(.06,b+.067,.12);let Te=new C(new ke(.24,.24,.028,20),t.feltGreen);Te.position.set(.06,b+.069,.12),p.add(Oe,et,Te);let Ee=new C(ve(.56,.62,.26,.036,2),t.brick);Ee.position.set(-.22,b+.33,-m*.5+.23);let B=new C(ve(.68,.075,.32,.024,2),t.barkDark);B.position.set(-.22,b+.66,-m*.5+.24);for(let ot of[-.18,0,.18]){let At=new C(ve(.068,.13,.044,.018,2),t.crimson);At.position.set(-.22+ot,b+.55,-m*.5+.38);let Bt=new C(ve(.082,.036,.052,.012,2),t.cotton);Bt.position.set(-.22+ot,b+.61,-m*.5+.38),p.add(At,Bt)}for(let ot of[-.24,.24]){let At=new C(new ke(.024,.024,.11,8),t.paperSnow);At.position.set(-.22+ot,b+.74,-m*.5+.24);let Bt=new C(new st(.02,6,6),t.lanternBulb);Bt.position.set(-.22+ot,b+.81,-m*.5+.24),p.add(At,Bt)}let oe=new C(ve(.3,.24,.08,.025,2),new xt({color:3086350}));oe.position.set(-.22,b+.18,-m*.5+.34);let ne=new C(new ke(.036,.036,.22,6),t.barkDark);ne.rotation.z=Math.PI*.5,ne.position.set(-.22,b+.12,-m*.5+.37),f=new C(new St(.11,.26,6),new xt({color:16747563})),f.position.set(-.22,b+.22,-m*.5+.37),g=new C(new St(.065,.18,6),new xt({color:16770168})),g.position.set(-.22,b+.2,-m*.5+.38),d=new hn(16751421,.8,4,1.5),d.position.set(-.1,b+.56,0),p.add(Ee,B,oe,ne,f,g,d);let de=(ot,At,Bt,mn,He,Lt,qe)=>{let gn=new Ae;gn.position.set(ot,At,Bt),gn.rotation.y=mn;let N=new C(ve(He,Lt,.03,.008,1),t.goldFoil),ee=new C(new wt(He-.06,Lt-.06),qe);ee.position.z=.017,gn.add(N,ee),p.add(gn)};de(-.22,b+.87,-m*.5+.125,0,.32,.22,t.ice),de(E*.5-.125,b+.72,-.26,-Math.PI*.5,.22,.18,t.kraft),de(E*.5-.125,b+.74,.04,-Math.PI*.5,.2,.22,t.feltGreenLight),de(E*.5-.125,b+.54,.28,-Math.PI*.5,.22,.16,t.crimson);let De=new Ae;De.position.set(.5,b+.06,-.34);let Ne=new C(new ke(.035,.045,.12,6),t.barkDark);Ne.position.y=.06;let tt=new C(new St(.18,.26,7),t.feltGreen);tt.position.y=.22;let mt=new C(new St(.13,.24,7),t.feltGreenLight);mt.position.y=.38;let Ut=new C(new Ba(.04,0),t.goldFoil);Ut.position.y=.53,De.add(Ne,tt,mt,Ut);for(let ot=0;ot<4;ot++){let At=ot/4*Math.PI*2,Bt=new C(new st(.022,6,6),ot%2===0?t.lanternBulb:t.crimson);Bt.position.set(Math.cos(At)*.11,.26+ot%2*.08,Math.sin(At)*.11),De.add(Bt)}p.add(De);let Ze=new Ae,qt=new C(ve(.32,.16,.28,.05,2),t.crimson);qt.position.y=.08;let Vt=new C(ve(.32,.3,.09,.042,2),t.crimson);Vt.position.set(0,.24,-.09);let Kt=new C(ve(.16,.12,.055,.025,2),t.kraft);Kt.position.set(0,.2,-.02),Kt.rotation.x=-.25;for(let ot of[-.155,.155]){let At=new C(ve(.068,.19,.26,.028,2),t.crimson);At.position.set(ot,.15,0),Ze.add(At)}Ze.add(qt,Vt,Kt),Ze.position.set(.46,b+.06,.16),Ze.rotation.y=-.85,p.add(Ze);let ei=new C(new ke(.18,.15,.2,12),t.barkDark);ei.position.set(.04,b+.16,.14);let te=new C(new ke(.075,.065,.02,10),t.paperSnow);te.position.set(.02,b+.27,.12);let Ie=new C(new ke(.036,.03,.065,8),t.crimson);Ie.position.set(.12,b+.29,.17);let Xe=new C(new ke(.036,.03,.065,8),t.paperSnow);Xe.position.set(-.04,b+.29,.21),p.add(ei,te,Ie,Xe);for(let ot=-3;ot<=3;ot++){let At=new C(new st(.026,6,6),t.lanternBulb);At.position.set(ot*.21,b+.96-Math.cos(ot*.45)*.04,-m*.5+.14),p.add(At)}let dt=new Gt(new en(new nt(E,x,m),24),new Tt({color:10373691,transparent:!0,opacity:.72}));dt.position.y=b+x*.5,dt.visible=!1,p.add(dt),n.push(dt)}else{let re=new C(ve(E,x,m,.055,2),t.tudorWall);re.position.y=b+x*.5,re.castShadow=!0,re.receiveShadow=!0,p.add(re);let me=new Gt(new en(new nt(E,x,m),24),new Tt({color:10373691,transparent:!0,opacity:.58}));me.position.y=b+x*.5,me.visible=!1,p.add(me),n.push(me)}for(let re of[-E*.5,E*.5])for(let me of[-m*.5,m*.5]){let Le=new C(ve(.105,x+.04,.105,.024,2),t.barkDark);Le.position.set(re,b+x*.5,me),p.add(Le)}let M=new C(ve(E+.06,.072,.08,.02,2),t.barkDark);M.position.set(0,b+x-.04,m*.5+.01);let v=M.clone();v.position.z=-m*.5-.01;let L=new C(ve(E+.07,.055,m+.07,.018,2),t.barkDark);L.position.set(0,b+.028,0),p.add(M,v,L);for(let re of[-1,1]){let me=new C(ve(.05,x,.06,.014,1),t.barkDark);me.position.set(re*(E*.5+.015),b+x*.5,0),p.add(me);for(let Le of[-.46,.46]){let Me=new C(ve(.048,.86,.048,.014,1),t.barkDark);Me.position.set(re*(E*.5+.015),b+x*.54,Le>0?.34:-.34),Me.rotation.x=Le,p.add(Me)}}let k=new C(ve(.46,.64,.065,.028,2),t.barkDark);k.position.set(0,b+.32,m*.5+.02);let z=new C(ve(.36,.56,.062,.022,2),t.woodClapboard);z.position.set(0,b+.29,m*.5+.036);let G=new C(new st(.026,8,8),t.goldFoil);G.position.set(.11,b+.28,m*.5+.075);let $=new C(ve(.56,.055,.22,.018,2),t.shingleRoof);$.position.set(0,b+.66,m*.5+.1),$.rotation.x=.22;let U=new C(ve(.54,.068,.18,.03,2),t.paperSnow);U.position.set(0,b+.71,m*.5+.09),U.rotation.x=.22;for(let re of[-.22,.22]){let me=new C(ve(.04,.16,.04,.01,1),t.barkDark);me.position.set(re,b+.59,m*.5+.08),me.rotation.x=-.6,p.add(me)}let le=new C(new Zt(.095,.03,8,14),t.feltGreen);le.position.set(0,b+.44,m*.5+.076);let J=new C(ve(.085,.05,.03,.012,1),t.crimson);J.position.set(0,b+.525,m*.5+.084);let se=t.lanternBulb.clone();s.push({mat:se,day:.25,night:2.5});let ge=new C(new st(.044,8,8),se);ge.position.set(.28,b+.56,m*.5+.086),p.add(k,z,G,$,U,le,J,ge);let ce=t.windowGlow.clone();s.push({mat:ce,day:.32,night:2.5});let we=(re,me,Le,Me,Ue=1)=>{let We=new Ae;We.position.set(re,me,Le),We.rotation.y=Me,We.scale.setScalar(Ue);let Ye=new C(ve(.4,.4,.038,.018,2),t.paperSnow),Oe=new C(new wt(.3,.3),ce);Oe.position.z=.021;let et=new C(ve(.32,.026,.026,.008,1),t.barkDark);et.position.z=.026;let Te=new C(ve(.026,.32,.026,.008,1),t.barkDark);Te.position.z=.026;let Ee=new C(ve(.46,.07,.11,.028,2),t.paperSnow);Ee.position.set(0,-.2,.035);for(let B of[-.23,.23]){let oe=new C(ve(.09,.35,.034,.014,2),t.feltGreen);oe.position.set(B,0,.018),We.add(oe)}We.add(Ye,Oe,et,Te,Ee),p.add(We)};we(-.54,b+.56,m*.5+.022,0),we(.54,b+.56,m*.5+.022,0),we(E*.5+.022,b+.56,0,Math.PI*.5),we(-E*.5-.022,b+.56,0,-Math.PI*.5);for(let re=0;re<3;re++){let me=new C(new ke(.048,.048,.28,6),t.barkDark);me.rotation.x=Math.PI*.5,me.position.set(-E*.5-.07,b+.055+(re===2?.07:0),.32+(re===1?.1:re===2?.05:0)),p.add(me)}let Pe=new Ae;Pe.position.set(0,b+x,_.interactive?-m*.5:0);let F=new Ae;F.position.set(0,0,_.interactive?m*.5:0);let pe=new Qi;pe.moveTo(-m*.5,0),pe.lineTo(0,.72),pe.lineTo(m*.5,0),pe.closePath();let I=new es(pe,{depth:.08,bevelEnabled:!1});I.rotateY(Math.PI*.5);for(let re of[-1,1]){let me=new C(I,t.tudorWall);me.position.set(re*(E*.5-.04)-.04,0,0),F.add(me);let Le=new C(ve(.05,.64,.05,.012,1),t.barkDark);Le.position.set(re*(E*.5+.012),.32,0),F.add(Le);let Me=new C(new wt(.18,.2),ce);Me.position.set(re*(E*.5+.025),.3,0),Me.rotation.y=re>0?Math.PI*.5:-Math.PI*.5,F.add(Me)}if(_.interactive)for(let re=-2;re<=2;re++){let me=new C(ve(.06,.06,1,.012,1),t.barkDark);me.position.set(re*.38,.38,-.34),me.rotation.x=-.68;let Le=me.clone();Le.position.z=.34,Le.rotation.x=.68,F.add(me,Le)}let A=1.18,O=.7,W=E+.36,q=new C(ve(W,.075,A,.022,2),t.shingleRoof);q.position.set(0,.38,-.44),q.rotation.x=-O,q.castShadow=!0,q.receiveShadow=!0;let Y=new C(ve(W,.075,A,.022,2),t.shingleRoof);Y.position.set(0,.38,.44),Y.rotation.x=O,Y.castShadow=!0,Y.receiveShadow=!0,F.add(q,Y);let V=new C(ve(W+.04,.09,.09,.02,2),t.barkDark);V.position.y=.76,F.add(V);let Z=new C(ve(W+.03,.088,.84,.04,2),t.paperSnow);Z.position.set(0,.53,-.37),Z.rotation.x=-O,Z.castShadow=!0,Z.receiveShadow=!0;let D=new C(ve(W+.03,.088,.84,.04,2),t.paperSnow);D.position.set(0,.53,.37),D.rotation.x=O,D.castShadow=!0,D.receiveShadow=!0;let ue=new C(new ke(.085,.085,W+.08,12),t.paperSnow);ue.rotation.z=Math.PI*.5,ue.position.y=.83,F.add(Z,D,ue);for(let re=-3;re<=3;re++)for(let me of[-1,1]){let Le=new C(new st(.095,8,6),t.paperSnow);Le.scale.set(1.3,.58,.85),Le.position.set(re*.28,.28+Math.abs(re)%2*.04,me*.61),F.add(Le)}let K=new Ae;K.position.set(0,.44,m*.28);let _e=new C(ve(.44,.36,.44,.032,2),t.tudorWall),ye=new C(new wt(.22,.22),ce);ye.position.set(0,0,.226);let Re=new C(new nt(.23,.02,.02),t.barkDark);Re.position.set(0,0,.232);let Ce=new C(new nt(.02,.23,.02),t.barkDark);Ce.position.set(0,0,.232);let P=new C(new St(.36,.24,4),t.shingleRoof);P.position.set(0,.28,.02),P.rotation.y=Math.PI*.25;let R=new C(new St(.32,.21,4),t.paperSnow);R.position.set(0,.33,.04),R.rotation.y=Math.PI*.25,K.add(_e,ye,Re,Ce,P,R),F.add(K);let X=new C(ve(.32,.38,.32,.03,2),t.brick);X.position.set(.52,.56,-.22),X.castShadow=!0;let j=new C(ve(.26,.36,.26,.028,2),t.brick);j.position.set(.52,.88,-.22),j.castShadow=!0;let ae=new C(ve(.34,.075,.34,.024,2),t.stonePlinth);ae.position.set(.52,1.08,-.22);for(let re of[-.06,.06]){let me=new C(new ke(.04,.048,.12,8),t.crimson);me.position.set(.52+re,1.15,-.22),F.add(me)}let Q=new C(ve(.3,.045,.18,.02,2),t.paperSnow);Q.position.set(.52,1.12,-.16),F.add(X,j,ae,Q);let Se=new yt;if(Se.position.set(.52,1.22,-.22),F.add(Se),o.push(Se),Pe.add(F),p.add(Pe),_.interactive){u=Pe;let re=new hn(16758100,.15,4.6,1.8);re.position.set(0,b+.72,1.18),p.add(re),r.push({light:re,day:0,night:1.8}),a(p,"cottage")}_.parent.add(p)}),{update(_,y,p){if(u&&(u.rotation.x=-_*.98),f&&g&&d){let E=.85+Math.sin(y*14)*.14+Math.cos(y*21)*.08;f.scale.set(1,E,1),g.scale.set(1,.8+E*.25,1),d.intensity=(.9+p*2.1+_*2.4)*E}}}}function Vf(i,e,t,n,s,r,o,a){let l=new Ae;l.position.set(3.25,.06,2.25);let c=[{x:-.82,z:-.55,rot:.16,red:!0},{x:.72,z:-.62,rot:-.16,red:!1},{x:-.78,z:.65,rot:2.9,red:!1},{x:.8,z:.58,rot:-2.75,red:!0}],h=[];c.forEach((y,p)=>{let E=new Ae;E.position.set(y.x,0,y.z),E.rotation.y=y.rot,o(E,`market-stall-${p}`,"market",["terrain"],.05),jn(E,e,1.56,1,.008,a);let x=new C(ve(1.18,.44,.58,.036,2),e.woodClapboard);x.position.y=.22,x.castShadow=!0,x.receiveShadow=!0;let m=new C(ve(1.26,.065,.66,.025,2),e.kraft);m.position.y=.46;let b=new C(ve(1.1,.52,.05,.014,1),e.woodClapboard);b.position.set(0,.72,-.25),E.add(x,m,b);for(let ge of[.64,.84]){let ce=new C(ve(1.04,.038,.14,.012,1),e.barkDark);ce.position.set(0,ge,-.18),E.add(ce);for(let we=-1;we<=1;we++){let Pe=ge>.7?new C(new ke(.044,.044,.1,8),we===0?e.goldFoil:we<0?e.crimson:e.feltGreen):new C(ve(.11,.1,.1,.018,1),we===0?e.crimson:we<0?e.kraft:e.feltGreen);Pe.position.set(we*.28,ge+.07,-.18),E.add(Pe)}}let T=ve(.065,.98,.065,.018,2);for(let[ge,ce]of[[-.53,-.24],[.53,-.24],[-.53,.24],[.53,.24]]){let we=new C(T,e.barkDark);we.position.set(ge,.49,ce),E.add(we)}for(let ge of[-.53,.53]){let ce=new C(ve(.05,.05,.54,.012,1),e.barkDark);ce.position.set(ge,.96,0),E.add(ce)}let w=y.red?e.awningTri:e.awningGreen,S=new C(ve(1.36,.08,.58,.032,2),w);S.position.set(0,1.07,.22),S.rotation.x=.42,S.castShadow=!0;let M=new C(ve(1.36,.08,.54,.032,2),w);M.position.set(0,1.07,-.2),M.rotation.x=-.42,M.castShadow=!0;let v=new C(ve(1.38,.068,.085,.024,2),e.paperSnow);v.position.set(0,1.19,.01);let L=new C(ve(.56,.062,.28,.028,2),e.paperSnow);L.position.set(-.34,1.13,-.14),L.rotation.x=-.42,E.add(S,M,v,L);for(let ge=-3;ge<=3;ge++){let ce=new C(new ke(.09,.09,.038,10),ge%2===0?y.red?e.crimson:e.feltGreen:e.paperSnow);ce.rotation.x=Math.PI*.5,ce.position.set(ge*.18,.91,.46),E.add(ce)}for(let ge of[-.14,.14]){let ce=new C(new nt(.028,.14,.028),e.barkDark);ce.position.set(ge,1.22,.04),E.add(ce)}let k=new C(ve(.42,.17,.038,.014,2),e.marketSign);k.position.set(0,1.3,.04),E.add(k);let z=new C(ve(.16,.15,.15,.022,1),e.crimson);z.position.set(-.34,.565,.02);let G=new C(ve(.175,.165,.032,.008,1),e.goldFoil);z.add(G);let $=new C(ve(.15,.13,.15,.02,1),e.goldFoil);$.position.set(-.08,.555,.05);let U=new C(new ke(.052,.042,.1,8),e.paperSnow);U.position.set(.22,.54,.02);let le=new C(new ke(.052,.042,.1,8),e.crimson);le.position.set(.38,.54,-.02),E.add(z,$,U,le);let J=new C(ve(1.16,.095,.085,.038,2),e.feltGreen);J.position.set(0,.34,.31);for(let ge of[-.38,-.18,0,.18,.38]){let ce=new C(new st(.03,6,6),Math.abs(ge)===.18?e.lanternBulb:e.crimson);ce.position.set(ge,.34,.355),E.add(ce)}E.add(J);for(let ge=-2;ge<=2;ge++){let ce=new Ve({color:16770208,emissive:16757575,emissiveIntensity:.7,roughness:.3});h.push(ce),n.push({mat:ce,day:.22,night:2.3});let we=new C(new st(.04,6,6),ce);we.position.set(ge*.24,.87,.44),E.add(we)}let se=new Gt(new en(x.geometry,24),new Tt({color:10373691,transparent:!0,opacity:.65}));se.visible=!1,x.add(se),t.push(se),l.add(E)});let u=[10373691,14262347,4024915,16117739],d=(y,p,E)=>{let x=new Ln([y,p,E]);l.add(new Tn(new ct().setFromPoints(x.getPoints(16)),new Tt({color:7096368})));for(let m=1;m<=5;m++){let b=x.getPoint(m/6),T=new C(new St(.068,.14,3),new Ve({color:u[m%u.length],roughness:.85}));T.position.set(b.x,b.y-.06,b.z),T.rotation.z=Math.PI,l.add(T)}};d(new H(-1.18,1,-.45),new H(-.26,.78,-.3),new H(.58,1,-.7)),d(new H(-.7,1,.82),new H(.24,.78,.56),new H(1.16,1,.54));let f=[];[[-.12,.08,10373691],[.28,.24,4024915],[-1.45,.35,14262347],[.92,-.05,2307142],[.06,-.52,10373691],[-.22,.62,4024915]].forEach(([y,p,E],x)=>{let m=Gh(e,E,!1);m.root.position.set(y,0,p),m.root.rotation.y=x*1.05,l.add(m.root),f.push(m)});let _=new hn(16758876,0,5.2,1.7);return _.position.set(0,1.32,0),l.add(_),s.push({light:_,day:0,night:2.3}),r(l,"market"),i.add(l),{woodPoles:[],update(y,p,E){f.forEach((x,m)=>{let b=E?.16:.04,T=E?9.5:2.1;x.root.rotation.z=Math.sin(y*T+m*1.4)*b,x.root.position.y=E?Math.abs(Math.sin(y*8+m))*.09:0}),E?h.forEach((x,m)=>{x.emissiveIntensity=1.6+Math.sin(y*16+m*.8)*1.1}):h.forEach(x=>{x.emissiveIntensity=Fe(.25,2.3,p)})}}}function Wf(i,e,t,n,s,r){let o=new Ae;o.position.set(-4.15,.12,-4.08),o.scale.setScalar(.65),s(o,"carousel","carousel",["terrain"],.08),jn(o,e,3,3,.008,r);let a=new C(new ke(1.26,1.34,.18,8),e.woodClapboard);a.position.y=.09,a.castShadow=!0,a.receiveShadow=!0;let l=new C(new ke(1.16,1.2,.12,8),e.goldFoil);l.position.y=.22,o.add(a,l);let c=new Ae;c.position.y=.28,o.add(c);let h=new C(new ke(.14,.18,1.56,8),e.goldFoil);h.position.y=.78,c.add(h);let u=new C(new ke(1.27,1.27,.28,8,1,!0),e.carouselFrieze);u.position.y=1.46,c.add(u);let d=new C(new Zt(1.29,.042,8,8),e.goldFoil);d.rotation.x=Math.PI*.5,d.rotation.z=Math.PI/8,d.position.y=1.6;let f=d.clone();f.position.y=1.32,c.add(d,f);let g=new C(new St(1.36,.82,8),e.awningTri);g.position.y=2.02,g.castShadow=!0,c.add(g);let _=new C(new st(.13,10,10),e.goldFoil);_.position.y=2.48;let y=new C(new St(.055,.18,8),e.goldFoil);y.position.y=2.62,c.add(_,y);let p=new Gt(new en(g.geometry,20),new Tt({color:10373691,transparent:!0,opacity:.65}));p.visible=!1,g.add(p),t.push(p);let E=[];for(let m=0;m<16;m++){let b=m/16*Math.PI*2,T=new Ve({color:16773058,emissive:16758860,emissiveIntensity:.85});E.push(T);let w=new C(new st(.048,6,6),T);w.position.set(Math.cos(b)*1.29,1.32,Math.sin(b)*1.29);let S=new C(new st(.04,6,6),T);S.position.set(Math.cos(b)*1.2,.01,Math.sin(b)*1.2),c.add(w,S)}let x=[];for(let m=0;m<6;m++){let b=m/6*Math.PI*2,T=.82,w=new C(new ke(.022,.022,1.36,6),e.brass);w.position.set(Math.cos(b)*T,.68,Math.sin(b)*T),c.add(w);let S=new Ae,M=m%2===0?e.paperSnow:e.kraft,v=new C(ve(.15,.17,.38,.06,2),M),L=new C(ve(.12,.22,.13,.045,2),M);L.position.set(0,.14,.14),L.rotation.x=.35;let k=new C(ve(.11,.12,.19,.045,2),M);k.position.set(0,.23,.23),k.rotation.x=.2;let z=new C(ve(.05,.16,.06,.02,2),e.goldFoil);z.position.set(0,.19,.09);let G=new C(ve(.05,.14,.05,.02,2),e.goldFoil);G.position.set(0,.02,-.2),G.rotation.x=.4;let $=new C(ve(.175,.072,.175,.03,2),m%2===0?e.crimson:e.feltGreen);$.position.y=.1;let U=ve(.045,.18,.048,.018,2);for(let[le,J,se]of[[-.04,.12,-.45],[.04,.12,-.25],[-.04,-.12,.45],[.04,-.12,.25]]){let ge=new C(U,M);ge.position.set(le,-.12,J),ge.rotation.x=se,S.add(ge)}S.add(v,L,k,z,G,$),S.position.set(Math.cos(b)*T,.44,Math.sin(b)*T),S.rotation.y=-b,c.add(S),x.push({group:S,phase:m*1.05})}return n(o,"carousel"),i.add(o),{update(m,b,T,w){c.rotation.y=m,x.forEach(S=>{S.group.position.y=.44+Math.sin(m*2.5+S.phase)*.16}),E.forEach((S,M)=>{let v=w?(Math.sin(b*18+M*.9)*.5+.5)*2.2:0;S.emissiveIntensity=Fe(.32,2.2,T)+v})}}}function Xf(i,e,t,n,s,r){let o=new Ae;o.position.set(6.55,.02,-3.95),o.rotation.y=-.65,o.scale.setScalar(.76),s(o,"windmill","windmill",["terrain"],.08),jn(o,e,1.85,1.85,.008,r);let a=new C(new ke(.62,.72,.24,8),e.stonePlinth);a.position.y=.12;let l=new C(new ke(.36,.58,1.85,8),e.woodClapboard);l.position.y=1.12,l.castShadow=!0,l.receiveShadow=!0;for(let b=0;b<8;b++){let T=b/8*Math.PI*2+Math.PI/8,w=new C(new nt(.045,1.86,.045),e.barkDark);w.position.set(Math.cos(T)*.47,1.12,Math.sin(T)*.47),w.rotation.y=-T,w.rotation.z=Math.cos(T)*.115,w.rotation.x=-Math.sin(T)*.115,o.add(w)}let c=new C(new St(.46,.62,8),e.shingleRoof);c.position.y=2.34,c.castShadow=!0;let h=new C(new st(.06,8,8),e.brass);h.position.y=2.66;let u=new C(new wt(.24,.28),e.windowGlow);u.position.set(0,1.48,.43);let d=new C(ve(.28,.32,.03,.01,1),e.barkDark);d.position.set(0,1.48,.41);let f=new C(ve(.32,.5,.055,.024,2),e.barkDark);f.position.set(0,.46,.55);let g=new C(ve(.24,.42,.06,.02,2),e.woodClapboard);g.position.set(0,.43,.56);let _=new C(new st(.024,6,6),e.goldFoil);_.position.set(.07,.41,.6),o.add(a,l,c,h,d,u,f,g,_);let y=new C(new ke(.62,.6,.055,8),e.barkDark);y.position.y=1.04;let p=new C(new Zt(.58,.022,6,8),e.barkDark);p.rotation.x=Math.PI*.5,p.rotation.z=Math.PI/8,p.position.y=1.24,o.add(y,p);for(let b=0;b<8;b++){let T=b/8*Math.PI*2+Math.PI/8,w=new C(new ke(.018,.018,.22,6),e.barkDark);w.position.set(Math.cos(T)*.57,1.14,Math.sin(T)*.57);let S=new C(ve(.04,.14,.12,.01,1),e.barkDark);S.position.set(Math.cos(T)*.5,.96,Math.sin(T)*.5),S.rotation.y=-T+Math.PI*.5,S.rotation.x=.45,o.add(w,S)}let E=new Gt(new en(l.geometry,24),new Tt({color:10373691,transparent:!0,opacity:.6}));E.visible=!1,l.add(E),t.push(E);let x=new Ae;x.position.set(0,1.84,.44);let m=new C(new ke(.105,.105,.2,10),e.barkDark);m.rotation.x=Math.PI*.5,x.add(m);for(let b=0;b<4;b++){let T=new Ae;T.rotation.z=b*Math.PI/2;let w=new C(new nt(.055,1.04,.036),e.barkDark);w.position.y=.55;let S=new C(new nt(.022,.78,.024),e.barkDark);S.position.set(.27,.62,.015);let M=new C(new nt(.016,.78,.02),e.woodClapboard);M.position.set(.14,.62,.015),T.add(w,S,M);for(let L=0;L<6;L++){let k=new C(new nt(.26,.018,.024),e.barkDark);k.position.set(.145,.25+L*.145,.018),T.add(k)}let v=new C(new wt(.24,.76),new Ve({color:16117739,roughness:.9,side:Et,transparent:!0,opacity:.42}));v.position.set(.145,.62,.008),T.add(v),x.add(T)}return o.add(x),n(o,"carousel"),i.add(o),{root:o,update(b){x.rotation.z=-b}}}function Yf(i,e,t,n,s,r,o,a,l,c,h,u){let d=new Ae;d.position.set(0,0,-.35),h(d,"plaza-left","plaza",["terrain","tree-center"],.06);let f=new Ae;f.position.set(0,0,-.35),h(f,"plaza-right","plaza",["terrain","tree-center"],.06);let g=new C(new ke(1.7,1.8,.12,18,1,!1,Math.PI,Math.PI),n.plazaTile);g.position.y=.06,g.receiveShadow=!0;let _=new C(new ke(1.16,1.24,.15,18,1,!1,Math.PI,Math.PI),n.paperSnow);_.position.y=.075,_.receiveShadow=!0,d.add(g,_);let y=new C(new ke(1.7,1.8,.12,18,1,!1,0,Math.PI),n.plazaTile);y.position.y=.06,y.receiveShadow=!0;let p=new C(new ke(1.16,1.24,.15,18,1,!1,0,Math.PI),n.paperSnow);p.position.y=.075,p.receiveShadow=!0,f.add(y,p);for(let P of[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75]){let R=Math.cos(P)*1.76,X=Math.sin(P)*1.76,j=new C(ve(.46,.065,.16,.016,1),n.stonePlinth);j.position.set(R,.035,X),j.rotation.y=-P+Math.PI*.5,(R<0?d:f).add(j)}for(let P of[-1,1]){let R=P<0?d:f,X=_o(n);X.position.set(P*1.42,.12,.42),X.rotation.y=P>0?-Math.PI*.6:Math.PI*.6,R.add(X);let j=sl(n,o,l);j.position.set(P*1.38,.12,-.78),R.add(j)}let E=[n.crimson,n.goldFoil,n.feltGreen,n.kraft,n.twilightBlue];for(let P=0;P<12;P++){let R=P/12*Math.PI*2+.18,X=Math.cos(R)*(.78+P%2*.18),j=Math.sin(R)*(.78+P%2*.18),ae=Math.abs(X)<.22?X>=0?.26:-.26:X,Q=.22+P%3*.05,Se=.18+(P+1)%3*.07,re=new C(ve(Q,Se,Q,.028,2),E[P%E.length]);re.position.set(ae,Se*.5+.14,j),re.rotation.y=R*.65,re.castShadow=!0;let me=new C(ve(Q+.02,Se+.02,.04,.01,1),n.goldFoil),Le=new C(ve(.04,Se+.02,Q+.02,.01,1),n.goldFoil),Me=new C(new Zt(.04,.014,6,10),n.goldFoil);Me.position.set(-.036,Se*.5+.028,0);let Ue=Me.clone();Ue.position.x=.036,re.add(me,Le,Me,Ue),(ae<0?d:f).add(re)}e.add(d),t.add(f);let x=new Ae;x.position.set(0,.16,-.35),h(x,"tree-center","tree",["plaza","terrain"],.1);let m=new Ae;x.add(m);let b=new C(new ke(.24,.36,.68,10),n.barkDark);b.position.y=.34,b.castShadow=!0,m.add(b);let T=n.feltGreen.clone(),w=n.feltGreenLight.clone(),S=T.color.clone(),M=w.color.clone(),v=[{r:1.48,h:.96,y:1.02,mat:T},{r:1.3,h:.9,y:1.54,mat:w},{r:1.12,h:.85,y:2.04,mat:T},{r:.94,h:.8,y:2.52,mat:w},{r:.76,h:.74,y:2.98,mat:T},{r:.58,h:.68,y:3.4,mat:w},{r:.39,h:.6,y:3.78,mat:T}],L=[],k=n.paperSnow.clone();v.forEach((P,R)=>{let X=os(P.r,P.h,14,.74),j=new C(X,P.mat);j.position.y=P.y,j.rotation.y=R*.22,j.castShadow=!0,j.receiveShadow=!0,m.add(j);let ae=new C(os(P.r+.032,.155,14,.77),k);ae.position.y=P.y-P.h*.45,ae.rotation.y=R*.22,m.add(ae),(R===1||R===2)&&L.push(j,ae);let Q=new Gt(new en(X,16),new Tt({color:10373691,transparent:!0,opacity:.7}));Q.visible=!1,j.add(Q),r.push(Q)});let z=.96,G=2.08,$=[],U=140,le=new st(.036,7,7),J=new On(le,n.goldFoil,U),se=new yt;for(let P=0;P<U;P++){let R=P/(U-1),X=R*Math.PI*10,j=.72+R*3.05+Math.sin(X*3.5)*.055,ae=Fe(1.45,.3,R)+.045,Q=Math.cos(X)*ae,Se=Math.sin(X)*ae,re=Fe(1.12,.72,R);se.position.set(Q,j,Se),se.scale.setScalar(re),se.updateMatrix(),J.setMatrixAt(P,se.matrix),j>=z&&j<=G&&$.push({inst:J,index:P,x:Q,y:j,z:Se,baseScale:re})}J.instanceMatrix.needsUpdate=!0,m.add(J);let ge=[16765286,16743275,16774084,8444159],ce=ge.map((P,R)=>{let X=new Ve({color:P,emissive:P,emissiveIntensity:.9,roughness:.2});return a.push({mat:X,phase:R*1.4}),X}),we=new st(.06,7,6),Pe=[[],[],[],[]],F=[];for(let P=0;P<36;P++){let R=P/35,X=R*Math.PI*9.5+.6,j=.72+R*3.1,ae=Fe(1.42,.28,R)+.03,Q=P%ge.length,Se=Math.cos(X)*ae,re=Math.sin(X)*ae;if(Pe[Q].push([Se,j,re]),P%6===0){let me=new ci({map:s,color:ge[Q],transparent:!0,opacity:.22,blending:Qt,depthWrite:!1}),Le=new _i(me);Le.scale.set(.42,.42,1),Le.position.set(Se,j,re),u(Le),m.add(Le),F.push({mat:me,phase:P*.55,inWaist:j>=z&&j<=G})}}Pe.forEach((P,R)=>{let X=new On(we,ce[R],P.length);P.forEach(([j,ae,Q],Se)=>{se.position.set(j,ae,Q),se.scale.setScalar(1),se.updateMatrix(),X.setMatrixAt(Se,se.matrix),ae>=z&&ae<=G&&$.push({inst:X,index:Se,x:j,y:ae,z:Q,baseScale:1})}),X.instanceMatrix.needsUpdate=!0,m.add(X)});let pe=new st(.095,8,8),I=new ke(.032,.032,.038,6),A=new On(pe,n.crimson,9),O=new On(pe,n.goldFoil,9),W=new On(I,n.brass,18);for(let P=0;P<18;P++){let R=(P+.4)/18,X=P*2.15,j=.88+R*2.65,ae=Fe(1.38,.42,R),Q=Math.cos(X)*ae,Se=Math.sin(X)*ae,re=P%2===0?A:O,me=Math.floor(P/2);se.position.set(Q,j,Se),se.scale.setScalar(1),se.updateMatrix(),re.setMatrixAt(me,se.matrix),se.position.set(Q,j+.1,Se),se.updateMatrix(),W.setMatrixAt(P,se.matrix),j>=z&&j<=G&&($.push({inst:re,index:me,x:Q,y:j,z:Se,baseScale:1}),$.push({inst:W,index:P,x:Q,y:j+.1,z:Se,baseScale:1}))}A.instanceMatrix.needsUpdate=!0,O.instanceMatrix.needsUpdate=!0,W.instanceMatrix.needsUpdate=!0,m.add(A,O,W);let q=new C(new St(.26,.28,10),n.paperSnow);q.position.y=4.02;let Y=new C(zf(.42,.18,.13),n.goldFoil),V=new C(zf(.28,.11,.18),n.goldFoil);V.rotation.z=Math.PI/5;let Z=new Ae;Z.position.y=4.38,Z.add(Y,V),m.add(q,Z);let D=new hn(16764782,.25,8,1.5);D.position.set(0,4.3,0),x.add(D),l.push({light:D,day:.15,night:2.8,zodMult:.36});let ue=new hn(16757844,.1,6.8,1.6);ue.position.set(0,2.2,1.4),x.add(ue),l.push({light:ue,day:0,night:2,zodMult:.1}),c(x,"tree"),c(d,"tree"),c(f,"tree"),i.add(x);let K=0,_e=1,ye=-1,Re=new Set;return{treeWrap:x,treeSpinGroup:m,starGroup:Z,topSnowCap:q,waistTier:L,treeTrimMat:k,treeGreenDarkMat:T,treeGreenLightMat:w,baseGreenDarkColor:S,baseGreenLightColor:M,leftPlazaGroup:d,rightPlazaGroup:f,setWaistClearance:P=>{let R=Math.max(0,Math.min(1,P));if(!(Math.abs(R-ye)<.002)){ye=R,_e=Math.max(0,Math.min(1,1-R*1.25)),Re.clear();for(let X of $)se.position.set(X.x,X.y,X.z),se.scale.setScalar(X.baseScale*_e),se.updateMatrix(),X.inst.setMatrixAt(X.index,se.matrix),Re.add(X.inst);Re.forEach(X=>{X.instanceMatrix.needsUpdate=!0})}},update(P,R,X,j,ae){K+=P*(.04+j*.85),m.rotation.y=ae?K:Math.sin(R*.3)*.04,Z.rotation.y=R*(ae?2.8:.72),a.forEach(({mat:Q,phase:Se})=>{let re=Math.sin(R*(ae?9:3.2)+Se)*.5+.5;Q.emissiveIntensity=Fe(.35,2.3,X)+re*(ae?1.8:.65)}),F.forEach(({mat:Q,phase:Se,inWaist:re})=>{let me=Math.sin(R*(ae?9:3.2)+Se)*.5+.5,Le=Fe(.06,.55,X)*(.65+.45*me)+(ae?.25:0);Q.opacity=re?Le*_e:Le})}}}function qf(i,e,t,n,s,r,o,a,l,c,h){let u=new Ae;u.scale.setScalar(1.22),l(u,"train-engine","train",["terrain","plaza","pond-base"],.04);let d=new C(ve(.48,.13,1.12,.032,2),n.metalDark);d.position.y=.2,d.castShadow=!0;for(let A of[-.26,.26]){let O=new C(new ke(.075,.075,.26,10),n.brass);O.rotation.x=Math.PI*.5,O.position.set(A,.18,.36),u.add(O)}u.add(d);let f=new C(new ke(.21,.21,.66,16),n.crimson);f.rotation.x=Math.PI*.5,f.position.set(0,.44,.2),f.castShadow=!0;let g=new C(new ke(.215,.215,.18,16),n.feltGreen);g.rotation.x=Math.PI*.5,g.position.set(0,.44,.49);let _=new C(new Zt(.068,.014,6,12),n.brass);_.position.set(0,.44,.585);let y=new C(new ke(.032,.032,.03,8),n.goldFoil);y.rotation.x=Math.PI*.5,y.position.set(0,.44,.59),u.add(f,g,_,y);for(let A of[-.06,.1,.28,.44]){let O=new C(new Zt(.215,.016,6,16),n.brass);O.position.set(0,.44,A),u.add(O)}for(let A of[-.23,.23]){let O=new C(new ke(.012,.012,.58,6),n.brass);O.rotation.x=Math.PI*.5,O.position.set(A,.5,.2),u.add(O)}let p=new C(new st(.098,10,10),n.goldFoil);p.scale.set(1,1.15,1),p.position.set(0,.65,.06);let E=new C(new st(.082,10,10),n.brass);E.position.set(0,.63,.26);let x=new C(new ke(.018,.018,.12,6),n.goldFoil);x.position.set(.08,.68,-.02),u.add(p,E,x);let m=new C(ve(.5,.54,.42,.05,2),n.coachSideRed);m.position.set(0,.54,-.3),m.castShadow=!0;let b=new C(ve(.58,.075,.52,.032,2),n.goldFoil);b.position.set(0,.83,-.3);for(let A of[-.255,.255]){let O=new C(new wt(.22,.2),n.windowGlow);O.position.set(A,.58,-.3),O.rotation.y=A>0?Math.PI*.5:-Math.PI*.5,u.add(O)}u.add(m,b);let T=new C(new ke(.115,.06,.36,12),n.feltGreen);T.position.set(0,.74,.43);let w=new C(new Zt(.115,.02,6,12),n.brass);w.rotation.x=Math.PI*.5,w.position.set(0,.91,.43),u.add(T,w);let S=new yt;S.position.set(0,.96,.43),u.add(S);let M=new C(ve(.08,.08,.1,.015,1),n.brass);M.position.set(0,.62,.58);let v=new C(ve(.12,.12,.11,.025,2),n.goldFoil);v.position.set(0,.66,.58);let L=new C(new st(.058,10,10),n.lanternBulb);L.position.set(0,.66,.635);let k=new hn(16765562,.2,4.2,1.8);k.position.set(0,.56,1);let z=new C(new St(.55,1.85,16,1,!0),n.headlampBeam);z.rotation.x=-Math.PI*.5,z.position.set(0,.46,1.48),c(z),u.add(M,v,L,k,z),o.push({light:k,day:0,night:2.5});let G=new C(ve(.46,.04,.05,.01,1),n.crimson);G.position.set(0,.18,.57),u.add(G);for(let A=-3;A<=3;A++){let O=new C(new nt(.026,.22,.028),n.crimson);O.position.set(A*.064,.11,.64-Math.abs(A)*.018),O.rotation.x=-.52,O.rotation.y=A*.12,u.add(O)}let $=[],U=[],le=(A,O)=>{let W=new Ae,q=new C(new Zt(A,.022,6,16),n.goldFoil);q.rotation.y=Math.PI*.5;let Y=new C(new ke(A*.34,A*.34,O,10),n.crimson);Y.rotation.z=Math.PI*.5,W.add(q,Y);for(let V=0;V<6;V++){let Z=new C(new nt(O*.65,A*1.85,.016),n.goldFoil);Z.rotation.x=V/6*Math.PI,W.add(Z)}return W};for(let A of[-.27,.27]){for(let W of[-.32,.04,.36]){let q=le(.122,.048);q.position.set(A,.14,W),u.add(q),$.push(q)}let O=new C(ve(.028,.038,.72,.008,1),n.paperSnow);O.position.set(A+(A>0?.035:-.035),.14,.02),u.add(O),U.push(O)}let J=new Gt(new en(m.geometry,24),new Tt({color:10373691,transparent:!0,opacity:.7}));J.visible=!1,m.add(J),s.push(J),a(u,"train");let se=new Ae;se.scale.setScalar(1.22),l(se,"train-tender","train",["terrain","plaza","pond-base"],.04);let ge=new C(ve(.46,.12,.66,.032,2),n.metalDark);ge.position.y=.18;let ce=new C(ve(.48,.34,.62,.048,2),n.coachSideGreen);ce.position.y=.38,ce.castShadow=!0;let we=new C(ve(.51,.038,.65,.014,1),n.goldFoil);we.position.y=.55;for(let A=0;A<8;A++){let O=new C(new xi(.082,0),n.coal);O.scale.set(1.12,.68,1.08),O.position.set((A%4-1.5)*.08,.54+A%2*.028,(Math.floor(A/4)-.5)*.18),se.add(O)}for(let A of[-.18,.18])for(let O of[-.25,.25]){let W=le(.095,.04);W.position.set(O,.12,A),se.add(W)}se.add(ge,ce,we),a(se,"train");let Pe=[0,1].map(A=>{let O=new Ae;O.scale.setScalar(1.22),l(O,`train-car-${A}`,"train",["terrain","plaza","pond-base"],.04);let W=new C(ve(.46,.12,.96,.032,2),n.metalDark);W.position.y=.18;let q=new C(ve(.48,.44,.92,.048,2),A===0?n.coachSideRed:n.coachSideGreen);q.position.y=.46,q.castShadow=!0;let Y=new C(ve(.54,.072,.98,.032,2),n.paperSnow);Y.position.y=.7;let V=new C(ve(.28,.1,.74,.036,2),n.goldFoil);V.position.y=.76;for(let Z of[-.22,.22]){let D=new C(new ke(.038,.038,.06,8),n.brass);D.position.set(0,.83,Z),O.add(D)}for(let Z of[-.47,.47]){let D=new C(new nt(.38,.022,.022),n.brass);D.position.set(0,.34,Z),O.add(D);for(let ue of[-.18,.18]){let K=new C(new nt(.02,.14,.02),n.brass);K.position.set(ue,.28,Z),O.add(K)}}for(let Z of[-.3,-.1,.1,.3])for(let D of[-.244,.244]){let ue=new C(ve(.018,.22,.165,.008,1),n.goldFoil);ue.position.set(D,.48,Z);let K=new C(new wt(.135,.175),n.windowGlow);K.position.set(D+(D>0?.011:-.011),.48,Z),K.rotation.y=D>0?Math.PI*.5:-Math.PI*.5,O.add(ue,K)}for(let Z of[-.28,.28])for(let D of[-.25,.25]){let ue=le(.095,.04);ue.position.set(D,.12,Z),O.add(ue)}return O.add(W,q,Y,V),a(O,"train"),O}),F=[{obj:u,offset:0},{obj:se,offset:.96},{obj:Pe[0],offset:2.02},{obj:Pe[1],offset:3.3}];F.forEach(A=>t.add(A.obj));let pe=new H,I=r.getLength();return{chimneyAnchor:S,currentPos:pe,update(A,O,W,q,Y,V,Z=0){n.headlampBeam.opacity=q?Fe(0,.2,Z):0,F.forEach((ue,K)=>{let _e=((A-ue.offset/I)%1+1)%1,ye=r.getPointAt(_e),Re=r.getTangentAt(_e),Ce=q?V>.05?ye.x<0?e:t:i:ye.x<0?e:t;ue.obj.parent!==Ce&&Ce.add(ue.obj);let P=!q&&Math.abs(ye.x)<.98;ue.obj.visible=Y>35&&!P;let R=Ce===i?ye.y+.02+V*h[4].offsetY:ye.y+.02;ue.obj.position.set(ye.x,R,ye.z),ue.obj.rotation.set(0,Math.atan2(Re.x,Re.z),0),K===0&&pe.set(ye.x,R,ye.z)});let D=O*5.2*W;$.forEach(ue=>ue.rotation.x=D),U.forEach(ue=>{ue.position.y=.14+Math.sin(D)*.045,ue.position.z=.02+Math.cos(D)*.05})}}}function Vh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ct,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=$f(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=$f(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function $f(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Nt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Wh(i,e){if(e===mf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===mo||e===$a){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===mo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ar=class extends Ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);o=ss.resolveURL(c,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new xr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qf){try{o[_t.KHR_BINARY_GLTF]=new du(e)}catch(u){s&&s(u);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:o[u]=new Zh;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[u]=new fu(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[u]=new pu;break;case _t.KHR_MESH_QUANTIZATION:o[u]=new mu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function OE(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$h=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ss(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hn(h),c.distance=u;break;case"spot":c=new vr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Zh=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return xt}extendParams(e,t,n){let s=[];e.color=new xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Yt))}return Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(a,a)}return Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Yt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(a[0],a[1],a[2],dn),Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Yt)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},lu=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cu=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hu=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},uu=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new it,y=new H,p=new Cn,E=new H(1,1,1),x=new On(g.geometry,g.material,d);for(let m=0;m<d;m++)l.TRANSLATION&&y.fromBufferAttribute(l.TRANSLATION,m),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,m),l.SCALE&&E.fromBufferAttribute(l.SCALE,m),x.setMatrixAt(m,_.compose(y,p,E));for(let m in l)if(m==="_COLOR_0"){let b=l[m];x.instanceColor=new ws(b.array,b.itemSize,b.normalized)}else m!=="TRANSLATION"&&m!=="ROTATION"&&m!=="SCALE"&&g.geometry.setAttribute(m,l[m]);yt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Qf="glTF",xo=12,Zf={JSON:1313821514,BIN:5130562},du=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xo,r=new DataView(e,xo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Zf.JSON){let c=new Uint8Array(e,xo+o,a);this.content=n.decode(c)}else if(l===Zf.BIN){let c=xo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=yu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=yu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Rr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],y=l[g];y!==void 0&&(_.normalized=y)}u(f)},a,c,dn,d)})})}},pu=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},mu=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},rl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,y=-2*f+3*d,p=f-d,E=1-y,x=p-d+u;for(let m=0;m!==a;m++){let b=o[_+m+a],T=o[_+m+l]*h,w=o[g+m+a],S=o[g+m]*h;r[m]=E*b+x*T+y*w+p*S}return r}},FE=new Cn,gu=class extends rl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return FE.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kf={9728:xn,9729:Xt,9984:bh,9985:Yr,9986:Js,9987:li},jf={33071:ai,33648:Qr,10497:gi},Xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kE={CUBICSPLINE:void 0,LINEAR:dr,STEP:ur},Yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ve({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),i.DefaultMaterial}function Ps(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function GE(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function VE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function WE(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qh(t.attributes):e=i.indices+":"+qh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+qh(i.targets[n]);return e}function qh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _u(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function XE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var YE=new it,xu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new OE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new za(this.options.manager):this.textureLoader=new Va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ps(r,a,s),ki(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ss.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Xh[s.type],a=Rr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Nt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Xh[s.type],c=Rr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,y;if(f&&f!==u){let p=Math.floor(d/f),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(E);x||(_=new c(a,p*f,s.count*f/h),x=new gr(_,f/h),t.cache.add(E,x)),y=new bs(x,l,d%f/h,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),y=new Nt(_,l,g);if(s.sparse!==void 0){let p=Xh.SCALAR,E=Rr[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,m=s.sparse.values.byteOffset||0,b=new E(o[1],x,s.sparse.count*p),T=new c(o[2],m,s.sparse.count*l);a!==null&&(y=new Nt(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let w=0,S=b.length;w<S;w++){let M=b[w];if(y.setX(M,T[w*l]),l>=2&&y.setY(M,T[w*l+1]),l>=3&&y.setZ(M,T[w*l+2]),l>=4&&y.setW(M,T[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=g}return y})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Kf[d.magFilter]||Xt,h.minFilter=Kf[d.minFilter]||li,h.wrapS=jf[d.wrapS]||gi,h.wrapT=jf[d.wrapT]||gi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==xn&&h.minFilter!==Xt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let y=new cn(_);y.needsUpdate=!0,d(y)}),t.load(ss.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ki(u,o),u.userData.mimeType=o.mimeType||XE(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Sn,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Tt,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ve}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let u=s[_t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],dn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Yt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let h=r.alphaMode||Yh.OPAQUE;if(h===Yh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Yh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==xt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xt){let u=r.emissiveFactor;a.emissive=new xe().setRGB(u[0],u[1],u[2],dn)}return r.emissiveTexture!==void 0&&o!==xt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Yt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ki(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ps(s,u,r),u})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Jf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=WE(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Jf(new ct,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?zE(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],y=o[f],p,E=c[f];if(y.mode===Jn.TRIANGLES||y.mode===Jn.TRIANGLE_STRIP||y.mode===Jn.TRIANGLE_FAN||y.mode===void 0)p=r.isSkinnedMesh===!0?new Ma(_,E):new C(_,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),y.mode===Jn.TRIANGLE_STRIP?p.geometry=Wh(p.geometry,$a):y.mode===Jn.TRIANGLE_FAN&&(p.geometry=Wh(p.geometry,mo));else if(y.mode===Jn.LINES)p=new Gt(_,E);else if(y.mode===Jn.LINE_STRIP)p=new Tn(_,E);else if(y.mode===Jn.LINE_LOOP)p=new Sa(_,E);else if(y.mode===Jn.POINTS)p=new In(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(p.geometry.morphAttributes).length>0&&VE(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ki(p,r),y.extensions&&Ps(s,p,y),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ps(s,u[0],r),u[0];let d=new Ae;r.extensions&&Ps(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(Cs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ji(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new it;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ba(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,y=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,E=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",E)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],y=u[4],p=[];for(let E=0,x=d.length;E<x;E++){let m=d[E],b=f[E],T=g[E],w=_[E],S=y[E];if(m===void 0)continue;m.updateMatrix&&m.updateMatrix();let M=n._createAnimationTracks(m,b,T,w,S);if(M)for(let v=0;v<M.length;v++)p.push(M[v])}return new Fa(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,YE)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new so:c.length>1?h=new Ae:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ki(h,r),r.extensions&&Ps(n,h,r),r.matrix!==void 0){let u=new it;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ae;n.name&&(r.name=s.createUniqueName(n.name)),ki(r,n),n.extensions&&Ps(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Pn||d instanceof cn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];as[r.path]===as.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(as[r.path]){case as.weights:c=Bi;break;case as.rotation:c=Ui;break;case as.position:case as.scale:c=Oi;break;default:switch(n.itemSize){case 1:c=Bi;break;case 2:case 3:default:c=Oi;break}break}let h=s.interpolation!==void 0?kE[s.interpolation]:dr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+as[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_u(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ui?gu:rl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qE(i,e,t){let n=e.attributes,s=new wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new H(l[0],l[1],l[2]),new H(c[0],c[1],c[2])),a.normalized){let h=_u(Rr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new H,l=new H;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=_u(Rr[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Un;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Jf(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=yu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return gt.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),ki(i,e),qE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?GE(i,e.targets,t):i})}var $E={tree:"hero_tree.glb",props:"hero_props.glb",cottage:"hero_cottage.glb",train:"hero_train.glb",market:"hero_market.glb",pond:"hero_pond.glb",carouselWindmill:"hero_carousel_windmill.glb"},ZE={treeClockwork:"sp_tree_clockwork.glb",train:"sp_train.glb",bridgeGears:"sp_bridge_gears.glb",cottageKit:"sp_cottage_kit.glb",carouselWindmill:"sp_carousel_windmill.glb",aerialFleet:"sp_aerial_fleet.glb"},KE={treeCelestial:"zod_tree_celestial.glb",train:"zod_train.glb",cottageKit:"zod_cottage_kit.glb",carouselWindmill:"zod_carousel_windmill.glb"},jE=[/^Cottage_(Root|RoofPivot|RoofLocal|Interior|Flame)$/,/^Train_(Engine|Tender|Rod_L|Rod_R|Coach_(Red|Green)|Wheel_\d+)$/,/^Carousel_(Root|Deck|Horse_\d+)$/,/^Windmill_(Root|Rotor)$/,/^Market_(Stall_(Cocoa|Bakery|Gifts|Florist)|Villager_\d+)$/,/^Pond_Base$/,/^Skater_\d+$/,/^Prop_(Lamp|Bench|Gift_\d+)$/,/^Tree_(Root|SpinGroup|Star|FairyBulb_\d+)$/,/^SP_TreePlaza_(Left|Right)$/,/^SP_TreeCollar_Root$/,/^SP_Collar_(Gear|SatGear)_\d+$/,/^SP_Orrery_(Root|Ring_\d+|SideGear_0)$/,/^SP_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^SP_PondBridge_Root$/,/^SP_GroundGear_[MS]$/,/^SP_Market_(GearPole|PoleGear)$/,/^SP_Cottage_(Wall|Roof)_[ABC]$/,/^SP_Cottage_(HandM|Gear_\d+)$/,/^SP_Carousel_(GearKit|RingGear)$/,/^SP_Windmill_(Root|Rotor)$/,/^SP_Airship_(Root|Prop(Rear|L|R))$/,/^SP_Balloon_(Red|Teal|Purple)$/,/^SP_MechBird_Root$/,/^SP_Bird_(Wing[LR]|BackGear)$/,/^ZOD_TreePlaza_(Left|Right)$/,/^ZOD_TreeSpiral_Root$/,/^ZOD_OrbitRing_(0|1|Top0|Top1|CotB)$/,/^ZOD_StarTopper_Root$/,/^ZOD_Top_Star$/,/^ZOD_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^ZOD_Cottage_(Wall|Roof)_[ABC]$/,/^ZOD_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^ZOD_Windmill_(Root|Rotor)$/,/^ZOD_Market_StarPole$/,/^ZOD_Pegasus_Root$/,/^ZOD_Peg_Wing[LR]$/];function Eu(i){if(!i)return!1;for(let e of jE)if(e.test(i))return!0;return!1}function ep(i,e,t=!1){let n=i.index?i.toNonIndexed():i.clone();if(n.applyMatrix4(e),!n.attributes.position)return n.dispose(),null;n.attributes.normal||n.computeVertexNormals();let s=n.attributes.position.count;for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&!(t&&r==="uv1")&&n.deleteAttribute(r);return n.attributes.uv||n.setAttribute("uv",new Nt(new Float32Array(s*2),2)),t&&!n.attributes.uv1&&n.setAttribute("uv1",n.attributes.uv.clone()),n}function ls(i,e=new Set){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=a=>{if(!a||a===i)return!1;if(e.has(a))return!0;let l=typeof a.name=="string"&&a.name.startsWith("pine-");return!!(a.userData?.noBatch||a.userData?.landmarkId||a.userData?.clipEntity&&!l||a.isInstancedMesh||a.isLine||a.isLineSegments||a.isPoints||a.isSprite||a.isLight)},r=a=>{for(let l of[...a.children])if(!s(l))if(l.isMesh&&!Array.isArray(l.material)&&l.material&&l.geometry){if(l.children&&l.children.length>0){r(l);continue}let c=new it().multiplyMatrices(t,l.matrixWorld),h=`${l.material.uuid}|${l.castShadow?1:0}|${l.receiveShadow?1:0}`,u=n.get(h);u||(u={mat:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,items:[]},n.set(h,u)),u.items.push({mesh:l,relMat:c})}else r(l)};r(i);for(let a of n.values()){if(a.items.length<2)continue;let l=a.items.some(d=>!!d.mesh.geometry?.attributes?.uv1),c=[];for(let d of a.items){let f=ep(d.mesh.geometry,d.relMat,l);f&&c.push(f)}if(c.length<2){c.forEach(d=>d.dispose());continue}let h=Vh(c,!1);if(c.forEach(d=>d.dispose()),!h)continue;let u=new C(h,a.mat);u.name=`${i.name||"Static"}_Batch`,u.castShadow=a.castShadow,u.receiveShadow=a.receiveShadow,u.userData.clipIgnore=!0,i.add(u);for(let d of a.items)d.mesh.parent&&d.mesh.parent.remove(d.mesh)}let o=a=>{for(let l of[...a.children])s(l)||l.isMesh||(o(l),l.children.length===0&&a.remove(l))};o(i)}function vu(i){i.updateMatrixWorld(!0);let e=[],t=(n,s)=>{(s||Eu(n.name))&&e.push(n);for(let r of n.children)t(r,!1)};t(i,!0);for(let n=e.length-1;n>=0;n--){let s=e[n],r=s.matrixWorld.clone().invert(),o=new Map,a=c=>{for(let h of[...c.children])if(!Eu(h.name))if(h.isMesh&&!Array.isArray(h.material)&&h.material&&h.geometry){let u=new it().multiplyMatrices(r,h.matrixWorld),d=`${h.material.uuid}|${h.castShadow?1:0}|${h.receiveShadow?1:0}`,f=o.get(d);f||(f={mat:h.material,castShadow:h.castShadow,receiveShadow:h.receiveShadow,items:[]},o.set(d,f)),f.items.push({mesh:h,relMat:u})}else a(h)};a(s);for(let c of o.values()){if(c.items.length<2)continue;let h=c.items.some(g=>!!g.mesh.geometry?.attributes?.uv1),u=[];for(let g of c.items){let _=ep(g.mesh.geometry,g.relMat,h);_&&u.push(_)}if(u.length<2){u.forEach(g=>g.dispose());continue}let d=Vh(u,!1);if(u.forEach(g=>g.dispose()),!d)continue;let f=new C(d,c.mat);f.name=`${s.name||"GLB"}_Merged_${c.mat.name||"Mat"}`,f.castShadow=c.castShadow,f.receiveShadow=c.receiveShadow,s.add(f);for(let g of c.items)g.mesh.parent&&g.mesh.parent.remove(g.mesh),g.mesh.geometry&&g.mesh.geometry.dispose()}let l=c=>{for(let h of[...c.children])Eu(h.name)||h.isMesh||(l(h),h.children.length===0&&c.remove(h))};l(s)}}function Mu(i,e=8,t={}){let n=t.defaultCastShadow!==!1,s=!!t.isMobile;i.traverse(r=>{if(!r.isMesh)return;r.castShadow=n,r.receiveShadow=!0;let o=r.material;if(!o)return;let a=o.name||"";for(let l of["map","normalMap","bumpMap","roughnessMap","metalnessMap","emissiveMap","aoMap"]){let c=o[l];c&&c.isTexture&&(c.anisotropy=e,c.needsUpdate=!0)}if(o.aoMap&&(o.aoMapIntensity=a.includes("Mat_SP_")||a.includes("Mat_ZOD_")?1.2:1.12),a.includes("SailCloth"))o.transparent=!0,o.opacity=.56,o.side=Et,o.depthWrite=!1,r.castShadow=!1;else if(a.includes("LanternGlass")){r.material=new Ve({name:o.name,color:16774364,transparent:!0,opacity:.3,roughness:.14,metalness:.08,depthWrite:!1}),r.castShadow=!1;return}else if(a.includes("GlassDome")){r.material=new Ve({name:o.name,color:16054783,transparent:!0,opacity:.32,roughness:.12,metalness:.05,depthWrite:!1}),r.castShadow=!1;return}else if(a.includes("IcePond")){let l=new Ve({name:o.name,color:11196656,emissive:new xe(2052718),emissiveIntensity:.14,map:o.map||null,bumpMap:o.bumpMap||null,bumpScale:.005,roughness:.2,metalness:.06,envMapIntensity:.55});r.material=l,r.castShadow=!1;return}if(a.includes("SnowIvory")&&(o.roughness=.94,o.metalness=0),o.normalMap){let l=o.normalMap.name||o.normalMap.source?.data?.name||"";/Bump/i.test(l)||!a.includes("Mat_SP_")&&o.normalMap?(o.bumpMap=o.normalMap,o.normalMap=null,o.bumpScale=.012,o.needsUpdate=!0):a.includes("Mat_SP_")&&o.normalScale&&o.normalScale.set(.28,.28)}if(a.includes("Mat_SP_BrassBright")?(o.metalness=.78,o.roughness=o.roughnessMap?.26:.22,o.envMapIntensity=2.25):a.includes("Mat_SP_Brass")||a.includes("GoldBrass")||a.includes("Brass")?(o.metalness=.74,o.roughness=o.roughnessMap?.32:.28,a.includes("Mat_SP_")&&(o.envMapIntensity=2.05)):a.includes("Mat_SP_Copper")||a.includes("CopperWarm")?(o.metalness=.76,o.roughness=o.roughnessMap?.3:.26,a.includes("Mat_SP_")&&(o.envMapIntensity=2.05)):a.includes("Mat_SP_Bronze")||a.includes("Mat_SP_Iron")?(o.metalness=.62,o.roughness=o.roughnessMap?.42:.36,o.envMapIntensity=1.85):a.includes("Mat_ZOD_Gold")?(o.metalness=.82,o.roughness=o.roughnessMap?.27:.24,o.envMapIntensity=2.65):a.includes("Mat_ZOD_Brass")||a.includes("Mat_ZOD_Copper")||a.includes("Mat_ZOD_CopperBronze")?(o.metalness=.84,o.roughness=o.roughnessMap?.27:.22,o.envMapIntensity=2.55):a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")?(o.metalness=.34,o.roughness=o.roughnessMap?.3:.25,o.envMapIntensity=1.95):(a.includes("Mat_ZOD_Bronze")||a.includes("Mat_ZOD_Iron"))&&(o.metalness=.68,o.roughness=o.roughnessMap?.36:.3,o.envMapIntensity=2),!s&&(a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")||a.includes("Mat_ZOD_DialRing")||a.includes("Mat_ZOD_Canopy")||a.includes("Mat_ZOD_Valance")||a.includes("Mat_ZOD_TrainPanel")||a.includes("Mat_ZOD_CarouselPlinth"))){let l=new Rn({name:o.name,color:o.color?o.color.clone():new xe(16777215),map:o.map||null,aoMap:o.aoMap||null,aoMapIntensity:o.aoMapIntensity||1.25,emissive:o.emissive?o.emissive.clone():new xe(0),emissiveMap:o.emissiveMap||null,emissiveIntensity:o.emissiveIntensity||0,roughness:a.includes("DialRing")?.34:.28,metalness:a.includes("DialRing")?.24:.34,clearcoat:a.includes("DialRing")?.58:.72,clearcoatRoughness:.14,envMapIntensity:a.includes("DialRing")?1.35:1.95});r.material=l}o.bumpMap&&typeof o.bumpScale=="number"&&o.bumpScale>.03&&(o.bumpScale=.03),a.includes("WindowGlow")?(o.emissiveIntensity=.68,r.castShadow=!1):a.includes("Bulb")?(o.emissiveIntensity=.72,r.castShadow=!1):a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")?(o.emissiveIntensity=1.55,r.castShadow=!1):a.includes("RibbonGlow")?(o.metalness=.06,o.roughness=.52,o.envMapIntensity=.52,o.emissiveIntensity=.16,r.castShadow=!1):a.includes("Mat_ZOD_DialRing")?(o.roughness=.34,o.metalness=.24,o.envMapIntensity=1.35):a.includes("Flame")&&(o.emissiveIntensity=1.8,r.castShadow=!1)})}async function tp(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Ar,n=Object.entries($E);try{let s=await Promise.all(n.map(async([r,o])=>{let a=await t.loadAsync(`${i}${o}?v=25`);return Mu(a.scene,e,{defaultCastShadow:!0}),vu(a.scene),[r,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[GLB\u52A0\u8F7D] \u56DE\u9000\u81F3\u7A0B\u5E8F\u5316\u8D44\u4EA7:",s?.message||s),null}}async function np(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Ar,n=Object.entries(ZE);try{let s=await Promise.all(n.map(async([r,o])=>{let a=await t.loadAsync(`${i}${o}?v=25`),l=r==="train"||r==="carouselWindmill";return Mu(a.scene,e,{defaultCastShadow:l}),vu(a.scene),[r,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[\u84B8\u6C7D\u670B\u514BGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u673A\u68B0\u98CE\u683C\u5C42:",s?.message||s),null}}async function ip(i="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,s=new Ar,r=Object.entries(KE);try{let o=await Promise.all(r.map(async([a,l])=>{let c=await s.loadAsync(`${i}${l}?v=36`),h=n?a==="train"||a==="carouselWindmill":!0;return Mu(c.scene,e,{defaultCastShadow:h,isMobile:n}),vu(c.scene),[a,c.scene]}));return Object.fromEntries(o)}catch(o){return console.warn("[\u661F\u5EA7GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u661F\u7A7A\u661F\u5EA7\u98CE\u683C\u5C42:",o?.message||o),null}}function rt(i,e,t=!1){let n=i?.getObjectByName(e);if(!n)return null;let s=n.clone(!0);if(s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1),t){let r=new Map;s.traverse(o=>{if(!o.isMesh||!o.material)return;let a=o.material.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("Flame")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow"))&&(r.has(o.material.uuid)||r.set(o.material.uuid,o.material.clone()),o.material=r.get(o.material.uuid))})}return s}function ol(i,e,t=.32,n=2.4,s=.25,r=2.4){let o=new Set;i.traverse(a=>{if(!a.isMesh||!a.material)return;let l=a.material;if(o.has(l.uuid))return;o.add(l.uuid);let c=l.name||"";c.includes("WindowGlow")?e.push({mat:l,day:t,night:n}):c.includes("Bulb")&&e.push({mat:l,day:s,night:r})})}function sp(i,e,t){let n=rt(i,"Prop_Lamp",!1)||new Ae;return ol(n,e,.45,2.75,.4,2.9),n}function rp(i,e,t,n,s,r,o,a){let l=new Ae;l.position.set(-3.05,.02,2.05),a(l,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let c=rt(t.pond,"Pond_Base");c&&l.add(c);let h=[];for(let _=0;_<=56;_++){let y=Tr(_/56*Math.PI*2,1.18,.72);h.push(new H(y.x,.156,y.z))}let u=new Tn(new ct().setFromPoints(h),new Tt({color:16777215,transparent:!0,opacity:.55}));l.add(u);let d=rt(t.props,"Prop_Bench");d&&(d.position.set(-.35,.14,1.48),d.rotation.y=Math.PI,l.add(d));let f=sp(t.props,s,r);f.position.set(1.92,.12,-.58);let g=sp(t.props,s,r);g.position.set(-1.95,.12,-.45),l.add(f,g),o(l,"pond"),i.add(l)}function op(i,e,t,n,s,r,o,a,l,c,h){let u=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],d=null,f=null,g=null,_=[];return u.forEach((y,p)=>{let E=new Ae;E.position.set(y.x,.02,y.z),E.rotation.y=y.rot,E.scale.setScalar(y.scale),c(E,y.interactive?"cottage-03":`cottage-${p}`,"cottage",["terrain"],.06),jn(E,t,2.35,1.98,.01,h);let x=rt(n.cottage,"Cottage_Root",y.interactive),m=null;if(x){E.add(x),ol(x,r,.68,2.55,.65,2.6);let T=x.getObjectByName("Cottage_RoofPivot");m=x.getObjectByName("Cottage_RoofLocal")||T||x;let w=m,S=new yt;if(S.position.set(.52,1.24,-.22),w.add(S),a.push(S),y.interactive){d=T,g=x.getObjectByName("Cottage_Flame"),f=new hn(16751421,.8,4,1.5),f.position.set(-.1,.76,0),E.add(f);let M=new hn(16758100,.15,4.6,1.8);M.position.set(0,.9,1.18),E.add(M),o.push({light:M,day:0,night:1.8}),l(E,"cottage")}else{let M=x.getObjectByName("Cottage_Interior");M&&(M.visible=!1)}}let b=new Gt(new en(new nt(1.72,1.06,1.36),24),new Tt({color:10373691,transparent:!0,opacity:y.interactive?.72:.56}));b.position.y=.73,b.visible=!1,E.add(b),s.push(b),_.push({root:E,roofLocal:m,interactive:y.interactive,idx:p}),y.parent.add(E)}),{cottageNodes:_,update(y,p,E){if(d&&(d.rotation.x=-y*1.04),f){let x=.85+Math.sin(p*14)*.14+Math.cos(p*21)*.08;g&&g.scale.set(1,x,1),f.intensity=(.9+E*2.1+y*2.6)*x}}}}function ap(i,e,t,n,s,r,o,a,l){let c=new Ae;c.position.set(3.42,.02,2.24);let h=new C(new wt(3.48,2.7),e.marketCourtyard);h.rotation.x=-Math.PI*.5,h.position.set(0,.006,.04),h.receiveShadow=!0,l(h),c.add(h);let u=[{x:-.82,z:-.78,rot:.16,node:"Market_Stall_Cocoa"},{x:.84,z:-.78,rot:-.16,node:"Market_Stall_Bakery"},{x:-1.04,z:.34,rot:.52,node:"Market_Stall_Gifts"},{x:1.06,z:.34,rot:-.52,node:"Market_Stall_Florist"}],d=[];u.forEach((b,T)=>{let w=new Ae;w.position.set(b.x,0,b.z),w.rotation.y=b.rot,w.scale.setScalar(.65),a(w,`market-stall-${T}`,"market",["terrain"],.05),jn(w,e,1.56,1,.015,l);let S=rt(t.market,b.node,!0);S&&(w.add(S),S.traverse(v=>{if(!v.isMesh||!v.material)return;(v.material.name||"").includes("Bulb")&&(d.push(v.material),s.push({mat:v.material,day:.72,night:2.5}))}));let M=new Gt(new en(new nt(1.18,.44,.58),24),new Tt({color:10373691,transparent:!0,opacity:.62}));M.position.y=.22,M.visible=!1,w.add(M),n.push(M),c.add(w)});let f=[[-1.56,.56],[-1.3,-1.08],[1.32,-1.08],[1.56,.56]],g=[],_=f.map(([b,T])=>{let w=new C(new ke(.024,.028,1.05,6),e.barkDark);return w.position.set(b,.525,T),w.castShadow=!0,l(w),c.add(w),g.push(w),new H(b,1.02,T)}),y=[10373691,14262347,4024915,16117739],p=e.lanternBulb.clone();d.push(p),s.push({mat:p,day:.75,night:2.6});for(let b=0;b<_.length-1;b++){let T=_[b],w=_[b+1],S=new H((T.x+w.x)*.5,.84,(T.z+w.z)*.5),M=new Ln([T,S,w]),v=new Tn(new ct().setFromPoints(M.getPoints(16)),new Tt({color:7096368}));l(v),c.add(v);for(let L=1;L<=5;L++){let k=M.getPoint(L/6),z=new C(new St(.052,.11,3),new Ve({color:y[(L+b)%y.length],roughness:.88}));if(z.position.set(k.x,k.y-.05,k.z),z.rotation.z=Math.PI,l(z),c.add(z),L%2===1){let G=new C(new st(.026,6,5),p);G.position.set(k.x,k.y-.015,k.z),l(G),c.add(G)}}}let E=[];[{x:-.56,z:-.24,rot:Math.PI+.2},{x:.54,z:-.26,rot:Math.PI-.25},{x:-.58,z:.64,rot:-1.1},{x:.62,z:.6,rot:1.1},{x:.02,z:.26,rot:2.9}].forEach((b,T)=>{let w=rt(t.market,`Market_Villager_${T%3}`);w&&(w.position.set(b.x,.01,b.z),w.rotation.y=b.rot,c.add(w),E.push(w))});let m=new hn(16760420,.5,5.4,1.6);return m.position.set(0,1.35,0),c.add(m),r.push({light:m,day:.5,night:2.8}),o(c,"market"),i.add(c),{marketRoot:c,poleCoords:f,woodPoles:g,update(b,T,w){E.forEach((S,M)=>{let v=w?.16:.035,L=w?9.5:2.1;S.rotation.z=Math.sin(b*L+M*1.4)*v,S.position.y=.01+(w?Math.abs(Math.sin(b*8+M))*.09:0)}),w?d.forEach((S,M)=>{S.emissiveIntensity=1.6+Math.sin(b*16+M*.8)*1.1}):d.forEach(S=>{S.emissiveIntensity=Fe(.72,2.5,T)})}}}function lp(i,e,t,n,s,r,o){let a=new Ae;a.position.set(-4.15,.02,-4.08),a.scale.setScalar(.65),r(a,"carousel","carousel",["terrain"],.08),jn(a,e,3,3,.008,o);let l=rt(t.carouselWindmill,"Carousel_Root",!0),c=null,h=[],u=[];if(l){a.add(l),c=l.getObjectByName("Carousel_Deck");for(let f=0;f<6;f++){let g=l.getObjectByName(`Carousel_Horse_${f}`);g&&h.push({group:g,baseY:g.position.y,phase:f*1.05})}let d=new Set;l.traverse(f=>{f.isMesh&&f.material&&(f.material.name||"").includes("Bulb")&&!d.has(f.material.uuid)&&(d.add(f.material.uuid),u.push(f.material))})}return s(a,"carousel"),i.add(a),{root:a,deck:c,update(d,f,g,_){c&&(c.rotation.y=-d),h.forEach(y=>{y.group.position.y=y.baseY+Math.sin(d*2.5+y.phase)*.16}),u.forEach((y,p)=>{let E=_?(Math.sin(f*18+p*.9)*.5+.5)*2.2:0;y.emissiveIntensity=Fe(.35,2.2,g)+E})}}}function cp(i,e,t,n,s,r,o,a,l,c,h,u,d){let f=new Ae;f.scale.setScalar(1.22),h(f,"train-engine","train",["terrain","plaza","pond-base"],.04);let g=rt(s.train,"Train_Engine",!0),_=[],y=[];if(g){f.add(g),ol(g,a,.4,2.3,.35,2.6);for(let G=0;G<6;G++){let $=g.getObjectByName(`Train_Wheel_${G}`);$&&_.push($)}let k=g.getObjectByName("Train_Rod_L"),z=g.getObjectByName("Train_Rod_R");k&&y.push(k),z&&y.push(z)}let p=new yt;p.position.set(0,.96,.43),f.add(p);let E=new vr(16767628,.8,10.5,Math.PI*.24,.58,1.35);E.position.set(0,.56,.62);let x=new yt;x.position.set(0,.02,4.2),f.add(E,x),E.target=x,l.push({light:E,day:.9,night:22});let m=new hn(16765562,.15,2.4,1.8);m.position.set(0,.56,.78),f.add(m),l.push({light:m,day:.15,night:2.2}),c(f,"train");let b=new Ae;b.scale.setScalar(1.22),h(b,"train-tender","train",["terrain","plaza","pond-base"],.04);let T=rt(s.train,"Train_Tender");T&&b.add(T),c(b,"train");let w=["Train_Coach_Red","Train_Coach_Green"].map((k,z)=>{let G=new Ae;G.scale.setScalar(1.22),h(G,`train-car-${z}`,"train",["terrain","plaza","pond-base"],.04);let $=rt(s.train,k,!0);return $&&(G.add($),ol($,a,.4,2.3,.3,2.4)),c(G,"train"),G}),S=[{obj:f,offset:0},{obj:b,offset:.96},{obj:w[0],offset:2.02},{obj:w[1],offset:3.3}];S.forEach(k=>t.add(k.obj));let M=new H,v=o.getLength(),L=1;return{chimneyAnchor:p,currentPos:M,setMorphScale(k){L=k},update(k,z,G,$,U,le,J=0){let se=L>.015,ge=!$&&Math.abs(M.x)<.98,ce=U>35&&!ge&&$;E.intensity=ce?Fe(.9,22,J):0,m.intensity=ce?Fe(.15,2.2,J):0,g&&(g.visible=se,g.scale.setScalar(Math.max(.01,L))),S.forEach((Pe,F)=>{let pe=((k-Pe.offset/v)%1+1)%1,I=o.getPointAt(pe),A=o.getTangentAt(pe),O=$?le>.05?I.x<0?e:t:i:I.x<0?e:t;Pe.obj.parent!==O&&O.add(Pe.obj);let W=!$&&Math.abs(I.x)<.98;F===0?(Pe.obj.visible=!0,Pe.obj.scale.setScalar(1.22)):(Pe.obj.visible=U>35&&!W&&se,Pe.obj.scale.setScalar(1.22*Math.max(.01,L)));let q=O===i?I.y+.02+le*d[4].offsetY:I.y+.02;Pe.obj.position.set(I.x,q,I.z),Pe.obj.rotation.set(0,Math.atan2(A.x,A.z),0),F===0&&M.set(I.x,q,I.z)});let we=z*5.2*G;_.forEach(Pe=>Pe.rotation.x=we),y.forEach(Pe=>{Pe.position.y=.14+Math.sin(we)*.04,Pe.position.z=.02+Math.cos(we)*.045})}}}function hp(i,e,t,n){let r=[{offset:0,rx:1.18,rz:.74},{offset:Math.PI*2/3,rx:1.12,rz:.7},{offset:Math.PI*4/3,rx:1.06,rz:.66}].map((o,a)=>{let l=rt(e.pond,`Skater_${a}`)||new Ae;return n(l,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l,"pond"),i.add(l),{root:l,...o}});return{update(o,a,l,c){for(let h of r){let u=Tr(o+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll+Math.sin(l*4.5+h.offset)*.04}}}}function up(i,e=14340290){let t=i.paperSnow.clone();return t.color=new xe(e),t.roughness=.94,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2,t}function al(i,e,t,n,s,r,o){let a=new Ln(e.map(([l,c])=>new H(l,.014,c)));for(let l=0;l<n;l++){let c=n===1?.5:l/(n-1),h=a.getPointAt(c),u=a.getTangentAt(c).normalize(),d=new H(-u.z,0,u.x),f=l%2===0?3:2,g=t*.92/(f===3?3:2.15);for(let _=0;_<f;_++){let y=(_-(f-1)*.5)*(g+.025),p=new C(ve(g,.022,.165,.01,1),(l+_)%2===0?s:r);p.position.set(h.x+d.x*y,.013,h.z+d.z*y),p.rotation.y=Math.atan2(u.x,u.z)+((l*7+_*3)%5-2)*.02,p.receiveShadow=!0,o(p),i.add(p)}}}function dp(i,e){let t=new Ae,n=new C(new st(.18,12,10),i.paperSnow);n.position.y=.14,n.scale.set(1.06,.88,1.06),n.castShadow=!0,n.receiveShadow=!0;let s=new C(new st(.125,12,10),i.paperSnow);s.position.y=.35,s.castShadow=!0;let r=new C(new Zt(.105,.028,7,14),i.crimson);r.rotation.x=Math.PI*.5,r.position.y=.268;let o=new C(ve(.046,.145,.024,.008,1),i.crimson);o.position.set(.068,.195,.088),o.rotation.set(-.26,.18,-.22);let a=new C(new st(.116,12,8),e);a.scale.set(1.02,.86,1.02),a.position.set(0,.43,-.01),a.rotation.x=-.18;let l=new C(new Zt(.108,.024,7,14),i.paperSnow);l.rotation.x=Math.PI*.5,l.position.set(0,.41,-.008),l.rotation.x=Math.PI*.5-.16;let c=new C(new st(.036,8,6),i.paperSnow);c.position.set(0,.525,-.032);let h=new C(new St(.022,.11,7),new Ve({color:14250806,roughness:.85}));h.rotation.x=Math.PI*.5,h.position.set(0,.345,.142);for(let u of[-.044,.044]){let d=new C(new st(.016,6,5),i.coal);d.position.set(u,.378,.114),t.add(d)}for(let u=-2;u<=2;u++){let d=new C(new st(.0085,5,4),i.coal);d.position.set(u*.024,.305+Math.abs(u)*.006,.12-Math.abs(u)*.008),t.add(d)}for(let u of[.185,.12]){let d=new C(new st(.018,6,5),i.coal);d.position.set(0,u,.178),t.add(d)}for(let u of[-1,1]){let d=new C(new ke(.01,.015,.22,5),i.barkDark);d.position.set(u*.195,.225,.01),d.rotation.z=u*-.95;let f=new C(new ke(.006,.009,.075,4),i.barkDark);f.position.set(u*.26,.275,.01),f.rotation.z=u*-.35,t.add(d,f)}return t.add(n,s,r,o,a,l,c,h),t}function fp(i){let e=new Ae;for(let r of[-.145,.145]){let o=new C(ve(.024,.024,.56,.008,1),i.metalDark);o.position.set(r,.025,0);let a=new C(new Zt(.06,.012,6,12,Math.PI*1.05),i.metalDark);a.rotation.y=Math.PI*.5,a.position.set(r,.078,.26);for(let l of[-.17,.11]){let c=new C(new nt(.022,.09,.022),i.barkDark);c.position.set(r,.07,l),e.add(c)}e.add(o,a)}let t=new C(new ke(.011,.011,.3,6),i.barkDark);t.rotation.z=Math.PI*.5,t.position.set(0,.115,.28),e.add(t);for(let r=-1;r<=1;r++){let o=new C(ve(.092,.024,.46,.008,1),i.woodClapboard);o.position.set(r*.104,.12,-.02),o.castShadow=!0,e.add(o)}let n=[{x:-.04,y:.185,z:-.08,s:[.15,.12,.15],r:.16,mat:i.crimson},{x:.08,y:.175,z:.06,s:[.12,.1,.12],r:-.28,mat:i.feltGreen},{x:-.02,y:.285,z:-.06,s:[.1,.095,.1],r:.45,mat:i.crimson}];for(let r of n){let o=new C(ve(r.s[0],r.s[1],r.s[2],.012,1),r.mat);o.position.set(r.x,r.y,r.z),o.rotation.y=r.r,o.castShadow=!0;let a=new C(new nt(r.s[0]+.012,r.s[1]+.008,.022),i.goldFoil);a.position.copy(o.position),a.rotation.y=r.r,e.add(o,a)}let s=new C(new St(.05,.16,6),i.feltGreenLight);return s.rotation.set(.9,.4,.25),s.position.set(.09,.16,-.14),e.add(s),e}function pp(i,e=1){let t=new Ae;[[0,.16,0,.21],[-.16,.12,.07,.15],[.16,.12,-.06,.16]].forEach(([s,r,o,a],l)=>{let c=new C(new xi(a,1),l===0?i.feltGreen:i.feltGreenLight);c.scale.set(1.12,.94,1.06),c.position.set(s,r,o),c.castShadow=!0,c.receiveShadow=!0,t.add(c);for(let u=0;u<5;u++){let d=u/5*Math.PI*2+l*.5,f=new C(new St(a*.44,a*.92,4),i.feltGreen);f.position.set(s+Math.cos(d)*a*.72,r+.01,o+Math.sin(d)*a*.72),f.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),t.add(f)}let h=new C(new st(a*.78,10,8),i.paperSnow);h.scale.set(1.08,.42,.96),h.position.set(s,r+a*.68,o),t.add(h)});for(let[s,r,o]of[[-.08,.22,.17],[-.03,.25,.18],[.1,.19,.16],[.02,.27,-.13]]){let a=new C(new st(.03,6,5),i.crimson);a.position.set(s,r,o),t.add(a)}return t.scale.setScalar(e*1.18),t}function mp(i,e){let t=new Ae,n=new C(new ke(.065,.085,.07,8),i.stoneBase);n.position.y=.035;let s=new C(new ke(.022,.026,.78,6),i.metalDark);s.position.y=.42,s.castShadow=!0;for(let a of[.74,-.74]){let l=new C(ve(.36,.056,.026,.008,1),i.paperSnow);l.position.set(0,.72,.02),l.rotation.z=a,t.add(l);for(let c of[-.12,.12]){let h=new C(new nt(.075,.059,.028),i.crimson);h.position.set(Math.cos(a)*c,.72+Math.sin(a)*c,.02),h.rotation.z=a,t.add(h)}}let r=new C(new nt(.28,.026,.026),i.metalDark);r.position.set(0,.5,.02),t.add(r);let o=i.lanternBulb.clone();o.color=new xe(15224127),o.emissive=new xe(15088686),e.push({mat:o,day:.35,night:2.2});for(let a of[-.11,.11]){let l=new C(new ke(.052,.052,.04,10),i.metalDark);l.rotation.x=Math.PI*.5,l.position.set(a,.49,.026);let c=new C(new st(.036,8,6),o);c.position.set(a,.49,.048),t.add(l,c)}return t.add(n,s),t}function JE(i){let e=new Ae,t=new C(ve(.24,.35,.026,.008,1),i.barkDark);t.position.set(0,.175,.048),t.rotation.x=-.18,t.castShadow=!0;let n=new C(ve(.24,.35,.026,.008,1),i.barkDark);n.position.set(0,.175,-.048),n.rotation.x=.18,n.castShadow=!0,e.add(t,n);let s=new C(new wt(.18,.24),i.twilightBlue);s.position.set(0,.015,.016),t.add(s);for(let[r,o]of[[.065,.11],[.02,.13],[-.025,.095],[-.065,.12]]){let a=new C(new wt(o,.012),i.paperSnow);a.position.set(0,r,.002),s.add(a)}return e}function gp(i,e="gifts"){let t=new Ae,n=new C(ve(.32,.14,.24,.012,1),i.woodClapboard);n.position.y=.07,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new C(ve(.34,.028,.26,.008,1),i.barkDark);if(s.position.y=.138,t.add(s),e==="gifts")for(let[r,o,a,l,c]of[[-.07,.2,.01,[.11,.11,.11],i.crimson],[.07,.19,-.02,[.1,.1,.1],i.feltGreen],[0,.26,.01,[.09,.09,.09],i.crimson]]){let h=new C(ve(l[0],l[1],l[2],.01,1),c);h.position.set(r,o,a),h.castShadow=!0;let u=new C(new nt(l[0]+.01,l[1]+.008,.018),i.goldFoil);u.position.copy(h.position),t.add(h,u)}else for(let[r,o]of[[-.08,-.04],[.02,-.04],[-.05,.05],[.06,.04]]){let a=new C(new ke(.032,.028,.072,8),i.crimson);a.position.set(r,.17,o);let l=new C(new ke(.026,.026,.012,8),i.paperSnow);l.position.set(r,.208,o),t.add(a,l)}return t}function yp(i){let e=new Ae;for(let r of[-.17,.17])for(let o of[-.07,.07]){let a=new C(ve(.032,.34,.032,.008,1),i.barkDark);a.position.set(r,.17,o),a.castShadow=!0,e.add(a)}let t=new C(ve(.37,.026,.17,.006,1),i.barkDark);t.position.y=.026,e.add(t);for(let r=0;r<3;r++){let o=r===2?3:4;for(let a=0;a<o;a++){let l=new C(new ke(.034,.034,.16,7),(a+r)%2===0?i.cottageWood:i.woodClapboard);l.rotation.x=Math.PI*.5,l.position.set(-((o-1)*.074)*.5+a*.074,.072+r*.068,0),e.add(l)}}let n=new Ae;n.position.set(.32,.135,.01);let s=new C(new ke(.088,.088,.26,12),i.woodClapboard);s.scale.set(1.06,1,1.06),s.castShadow=!0,n.add(s);for(let r of[-.075,.075]){let o=new C(new Zt(.095,.011,6,14),i.metalDark);o.rotation.x=Math.PI*.5,o.position.y=r,n.add(o)}return e.add(n),e}function QE(i,e=1){let t=new Ae,n=[[0,.08,0,.16,1.25,.72,.98],[.18,.055,.08,.105,1.18,.65,1],[-.14,.045,.11,.085,1.12,.62,.95]];for(let[s,r,o,a,l,c,h]of n){let u=new C(new Ha(a,0),i.stoneBase);u.scale.set(l,c,h),u.position.set(s,r,o),u.castShadow=!0,u.receiveShadow=!0;let d=new C(new st(a*.82,8,6),i.paperSnow);d.scale.set(l*.94,.3,h*.9),d.position.set(s,r+a*c*.85,o),t.add(u,d)}return t.scale.setScalar(e),t}function ev(i,e=.65){let t=new Ae,n=new C(new ke(.05,.08,.3,6),i.barkDark);n.position.y=.15,t.add(n);for(let r=0;r<3;r++){let o=new C(os(.46-r*.1,.56-r*.06,8,.76),r%2===0?i.feltGreen:i.feltGreenLight);o.position.y=.48+r*.3,o.castShadow=!0,o.receiveShadow=!0;let a=new C(os(.47-r*.1,.1,8,.8),i.paperSnow);a.position.y=.25+r*.3,t.add(o,a)}let s=new C(new St(.12,.18,8),i.paperSnow);return s.position.y=1.38,t.add(s),t.scale.setScalar(e),t}function _p(i,e,t,n,s,r,o){let a=up(s,12628382),l=up(s,11180678);al(i,[[-.2,1.56],[-.2,2.58],[-.2,3.62]],.42,11,a,l,o),al(e,[[.2,1.56],[.2,2.58],[.2,3.62]],.42,11,l,a,o),al(i,[[-1.92,-.18],[-2.35,-.12],[-2.8,.22],[-3.04,.82]],.38,10,a,l,o),al(e,[[1.92,-.18],[2.46,.02],[2.98,.36],[3.38,.86],[3.43,1.44]],.38,13,l,a,o);let c=dp(s,s.crimson);c.position.set(-2.08,.02,.44),c.rotation.y=.65,o(c),t.add(c);let h=dp(s,s.feltGreen);h.position.set(2.14,.02,.76),h.rotation.y=-.35,o(h),n.add(h);let u=fp(s);u.position.set(1.26,.02,1.98),u.rotation.y=.62,o(u),n.add(u);let d=fp(s);d.position.set(4.18,.02,-.02),d.rotation.y=-.45,o(d),n.add(d);let f=yp(s);f.position.set(5.48,.02,-2.62),f.rotation.y=-.32,o(f),n.add(f);let g=yp(s);g.position.set(-2.22,.02,-2.96),g.rotation.y=.16,o(g),t.add(g);let _=[[-6.62,.02,.18,.85],[-6.38,.02,-.78,.76]];for(let[M,v,L,k]of _){let z=pp(s,k);z.position.set(M,v,L),o(z),t.add(z)}let y=[[6.62,.02,.22,.85],[6.35,.02,-2.62,.82],[1.32,.02,3.42,.74]];for(let[M,v,L,k]of y){let z=pp(s,k);z.position.set(M,v,L),o(z),n.add(z)}let p=mp(s,r);p.position.set(5.16,.02,4.84),p.rotation.y=-.3,p.scale.setScalar(1.2),o(p),n.add(p);let E=mp(s,r);E.position.set(-6.42,.02,2.32),E.rotation.y=.45,E.scale.setScalar(1.12),o(E),t.add(E);let x=JE(s);x.position.set(3.44,.02,3.46),x.rotation.y=-.18,o(x),n.add(x);let m=gp(s,"gifts");m.position.set(2.46,.02,3.44),m.rotation.y=.35,o(m),n.add(m);let b=gp(s,"cocoa");b.position.set(4.38,.02,3.44),b.rotation.y=-.32,o(b),n.add(b);let T=_o(s);T.position.set(4.12,.02,-2.35),T.rotation.y=-.22,o(T),n.add(T);let w=[[t,-5.65,.02,4.74,.92],[t,-2.5,.02,4.82,.8],[n,2.75,.02,4.82,.88],[n,5.62,.02,4.78,.86]];for(let[M,v,L,k,z]of w){let G=QE(s,z);G.position.set(v,L,k),o(G),M.add(G)}let S=[[t,-6.96,.02,-.92,.56],[t,-5.85,.02,-4.42,.6],[n,6.96,.02,-.92,.56]];for(let[M,v,L,k,z]of S){let G=ev(s,z);G.position.set(v,L,k),jn(G,s,.9,.9,.008,o),o(G),M.add(G)}}function ll(i){let e=$e(i,0,1);return{atmosphere:Rt(0,.45,e),core:Rt(.02,.36,e),treeStarOut:1-Rt(.1,.3,e),orrery:Rt(.22,.56,e),bridge:Rt(.16,.56,e),ground:Rt(.2,.58,e),buildings:Rt(.26,.7,e),market:Rt(.28,.64,e),trainPaper:1-Rt(.42,.62,e),trainSteam:Rt(.46,.74,e),aerial:Rt(.55,1,e)}}function Eo(i){let e=$e(i,0,1);return{atmosphere:Rt(0,.45,e),core:Rt(.04,.38,e),treeStarOut:1-Rt(.12,.32,e),topper:Rt(.22,.56,e),pond:Rt(.16,.54,e),buildings:Rt(.26,.7,e),market:Rt(.28,.64,e),trainPaper:1-Rt(.42,.62,e),trainZodiac:Rt(.46,.74,e),sky:Rt(.4,.96,e)}}function cl(i,e="steampunk"){let t=$e(i,0,1);return t<.04?"\u7AE5\u8BDD\u7EB8\u827A":e==="constellation"?t<.22?"\u661F\u76D8\u521D\u542F":t<.42?"\u661F\u8F68\u7F20\u7ED5":t<.62?"\u5929\u6587\u843D\u6210":t<.8?"\u661F\u8FB0\u63A5\u8F68":t<.96?"\u94F6\u6CB3\u964D\u4E34":"\u661F\u7A7A\u661F\u5EA7":t<.22?"\u53D1\u6761\u89C9\u9192":t<.42?"\u9F7F\u8F6E\u5EF6\u5C55":t<.62?"\u673A\u68B0\u91CD\u6784":t<.8?"\u84B8\u6C7D\u63A5\u8F68":t<.96?"\u98DE\u8247\u5347\u7A7A":"\u84B8\u6C7D\u670B\u514B"}function cs(i,e,t=.65,n=2.6){let s=new Set;i.traverse(r=>{if(!r.isMesh||!r.material)return;let o=r.material;if(s.has(o.uuid))return;let a=o.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow"))&&(s.add(o.uuid),e.push({mat:o,day:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?1.45:t,night:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?3.2:n}))})}function hs(i){let e=$e(i,0,1),t=.85;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}function xp(i){let{spAssets:e,leftTerrain:t,rightTerrain:n,leftArch:s,rightArch:r,leftKinetic:o,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,paperTrainResult:g,trackCurve:_,EXPLODED_LAYERS:y,emissiveWindows:p,localLights:E,glowHaloMap:x,markEntity:m,markIgnore:b}=i;if(!e)return{available:!1,update(){},getTrainChimneyAnchor:()=>null,getMorphSmokeBurst:()=>{}};let T=[],w=[],S=[],M=rt(e.treeClockwork,"SP_TreePlaza_Left"),v=rt(e.treeClockwork,"SP_TreePlaza_Right");M&&(M.position.set(0,0,-.35),M.visible=!1,b(M),t.add(M)),v&&(v.position.set(0,0,-.35),v.visible=!1,b(v),n.add(v));let L=c?.treeSpinGroup||c?.treeWrap,k=rt(e.treeClockwork,"SP_TreeCollar_Root",!1),z=[],G=[],$=new xe(16118506),U=new xe(14198856),le=new xe,J=(Ee,B,oe,ne,de,De,Ne)=>{if(!x||!Ee)return;let tt=new ci({map:x,color:De,transparent:!0,opacity:0,blending:Qt,depthWrite:!1}),mt=new _i(tt);mt.position.set(B,oe,ne),mt.scale.set(de,de,1),b(mt),Ee.add(mt),Ne.push({mat:tt,baseScale:de})};if(k&&L){k.position.set(0,0,0),k.visible=!1,b(k),cs(k,T,1.55,3.4);let Ee=[.44,-.58,.72];for(let B=0;B<3;B++){let oe=k.getObjectByName(`SP_Collar_Gear_${B}`);oe&&w.push({obj:oe,axis:"y",speed:Ee[B]})}for(let B=0;B<4;B++){let oe=k.getObjectByName(`SP_Collar_SatGear_${B}`);oe&&w.push({obj:oe,axis:"y",speed:B%2===0?-1.25:1.25})}for(let B=0;B<4;B++){let oe=B/4*Math.PI*2+Math.PI*.25;J(k,Math.cos(oe)*1.1,1.58,-Math.sin(oe)*1.1,.82,16762467,z)}L.add(k)}let se=rt(e.treeClockwork,"SP_Orrery_Root",!1),ge=[];if(se&&L){se.position.set(0,3.98,0),se.visible=!1,b(se),cs(se,T,1.65,3.6);for(let oe=0;oe<3;oe++){let ne=se.getObjectByName(`SP_Orrery_Ring_${oe}`);ne&&ge.push({obj:ne,speed:oe===0?.72:oe===1?-.48:.3})}let Ee=se.getObjectByName("SP_Orrery_SideGear_0");Ee&&w.push({obj:Ee,axis:"x",speed:1.4}),J(se,0,.76,0,1.18,16769686,G);let B=se.getObjectByName("SP_Orrery_Sun");B&&J(B,0,0,0,.92,16759362,G),L.add(se)}let ce=rt(e.bridgeGears,"SP_PondBridge_Root"),we=[];if(ce){ce.position.set(-4.08,.04,.88),ce.rotation.y=.52,ce.scale.setScalar(.92),ce.visible=!1;let Ee=new Map;ce.traverse(B=>{if(B.isMesh&&(B.castShadow=!0,B.material)){if(!Ee.has(B.material.uuid)){let oe=B.material.clone();oe.emissive=new xe(13211200),oe.emissiveIntensity=0,Ee.set(B.material.uuid,oe),we.push(oe)}B.material=Ee.get(B.material.uuid)}}),b(ce),t.add(ce)}let Pe=[];[{x:-1.42,z:.96,node:"SP_GroundGear_M",s:.72,speed:.42},{x:-1.08,z:1.18,node:"SP_GroundGear_S",s:.7,speed:-.66},{x:1.46,z:1.12,node:"SP_GroundGear_M",s:.72,speed:-.44},{x:1.8,z:.86,node:"SP_GroundGear_S",s:.68,speed:.68}].forEach((Ee,B)=>{let oe=rt(e.bridgeGears,Ee.node);oe&&(oe.position.set(Ee.x,.014,Ee.z),oe.scale.setScalar(Ee.s),oe.visible=!1,b(oe),(Ee.x<0?t:n).add(oe),w.push({obj:oe,axis:"y",speed:Ee.speed}),Pe.push({obj:oe,baseScale:Ee.s,baseY:.014,delay:B*.08}))});let pe=[],I=h?.cottageNodes||[],A=["A","B","C","A"];I.forEach((Ee,B)=>{let oe=A[B%A.length],ne=rt(e.cottageKit,`SP_Cottage_Wall_${oe}`);if(ne){ne.visible=!1,b(ne);let de=ne.getObjectByName("SP_Cottage_HandM");de&&w.push({obj:de,axis:"z",speed:-.22});for(let De of["SP_Cottage_Gear_0","SP_Cottage_Gear_1","SP_Cottage_Gear_2"]){let Ne=ne.getObjectByName(De);Ne&&w.push({obj:Ne,axis:"z",speed:De.endsWith("1")?-.78:.56})}Ee.root.add(ne),pe.push({obj:ne,baseScale:1,baseY:0,delay:B*.06,mode:"scale"})}if(Ee.roofLocal){let de=rt(e.cottageKit,`SP_Cottage_Roof_${oe}`);de&&(de.visible=!1,b(de),Ee.roofLocal.add(de),pe.push({obj:de,baseScale:1,baseY:0,delay:.05+B*.06,mode:"scale"}))}});let O=rt(e.carouselWindmill,"SP_Carousel_GearKit");if(O&&d?.root){O.visible=!1,b(O);let Ee=O.getObjectByName("SP_Carousel_RingGear");Ee&&w.push({obj:Ee,axis:"y",speed:.36}),d.root.add(O),pe.push({obj:O,baseScale:1,baseY:0,delay:.08,mode:"scaleY"})}let W=rt(e.carouselWindmill,"SP_Windmill_Root",!1),q=null;W&&(W.position.set(6.55,.02,-3.95),W.rotation.y=-.65,W.scale.setScalar(.76),W.visible=!1,b(W),cs(W,T,.72,2.5),q=W.getObjectByName("SP_Windmill_Rotor"),r.add(W));let Y=[],V=u?.woodPoles||[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([Ee,B],oe)=>{let ne=rt(e.bridgeGears,"SP_Market_GearPole",!1);if(!ne)return;ne.position.set(Ee,0,B),ne.rotation.y=Ee<0?.25:-.25,ne.visible=!1,b(ne);let de=ne.getObjectByName("SP_Market_PoleGear");de&&w.push({obj:de,axis:"z",speed:oe%2===0?.85:-.85}),u.marketRoot.add(ne),Y.push({obj:ne,delay:oe*.06})});let Z=new Ae;Z.visible=!1;let D=rt(e.train,"SP_Train_Engine",!1),ue=[],K=[];if(D){Z.add(D),cs(D,T,.65,2.5);for(let oe=0;oe<6;oe++){let ne=D.getObjectByName(`SP_Train_Wheel_${oe}`);ne&&ue.push(ne)}let Ee=D.getObjectByName("SP_Train_Rod_L"),B=D.getObjectByName("SP_Train_Rod_R");Ee&&K.push(Ee),B&&K.push(B)}let _e=new yt;_e.position.set(0,.96,.43),Z.add(_e);let ye=new Ae;ye.visible=!1;let Re=rt(e.train,"SP_Train_Tender");Re&&ye.add(Re);let Ce=["SP_Train_Coach_0","SP_Train_Coach_1"].map(Ee=>{let B=new Ae;B.visible=!1;let oe=rt(e.train,Ee,!1);return oe&&(B.add(oe),cs(oe,T,.7,2.4)),B}),P=[{obj:Z,offset:0},{obj:ye,offset:.96},{obj:Ce[0],offset:2.02},{obj:Ce[1],offset:3.3}];P.forEach(Ee=>{b(Ee.obj),a.add(Ee.obj)});let R=_.getLength(),X=new Ae;X.name="steampunk-aerial-fleet",X.visible=!1,b(X),l.add(X);let j=rt(e.aerialFleet,"SP_Airship_Root",!1),ae=[];if(j){j.scale.setScalar(1.06),j.position.set(3.2,6.25,-3.55),j.rotation.y=-.58,cs(j,T,.85,2.6);for(let Ee of["SP_Airship_PropRear","SP_Airship_PropL","SP_Airship_PropR"]){let B=j.getObjectByName(Ee);B&&ae.push(B)}X.add(j),S.push({obj:j,basePos:j.position.clone(),baseScale:1.06,ampY:.22,freq:.65,phase:.4,rotAmp:.032})}[{node:"SP_Balloon_Teal",pos:[-7.35,4.75,-4.35],s:.96,phase:0},{node:"SP_Balloon_Red",pos:[-5.35,5.85,-4.65],s:1.22,phase:1.9},{node:"SP_Balloon_Purple",pos:[7.15,5,-3.45],s:1.1,phase:3.4}].forEach(Ee=>{let B=rt(e.aerialFleet,Ee.node,!1);B&&(B.position.set(...Ee.pos),B.scale.setScalar(Ee.s),cs(B,T,1.35,3.2),X.add(B),S.push({obj:B,basePos:B.position.clone(),baseScale:Ee.s,ampY:.25,freq:.58,phase:Ee.phase,rotAmp:.038}))});let Se=[];[{pos:[-2.85,6.05,-2.55],rotY:.68,s:1.02,phase:.2},{pos:[5.45,5.85,-3.2],rotY:-.78,s:.86,phase:2.4}].forEach(Ee=>{let B=rt(e.aerialFleet,"SP_MechBird_Root",!1);if(!B)return;B.position.set(...Ee.pos),B.rotation.y=Ee.rotY,B.scale.setScalar(Ee.s),cs(B,T,1.1,2.8);let oe=B.getObjectByName("SP_Bird_WingL"),ne=B.getObjectByName("SP_Bird_WingR"),de=B.getObjectByName("SP_Bird_BackGear");de&&w.push({obj:de,axis:"y",speed:2}),X.add(B),Se.push({obj:B,wingL:oe,wingR:ne,basePos:B.position.clone(),baseScale:Ee.s,phase:Ee.phase,baseRotY:Ee.rotY})});let me=72,Le=new Float32Array(me*3),Me=new Float32Array(me*3),Ue=new ct;Ue.setAttribute("position",new Nt(Le,3));let We=new Sn({color:16043388,size:.19,transparent:!0,opacity:0,blending:Qt,depthWrite:!1}),Ye=new In(Ue,We);b(Ye),l.add(Ye);let Oe=0,et=0,Te=()=>{et=1.05;for(let Ee=0;Ee<me;Ee++){let B=Math.random()*Math.PI*2,oe=.6+Math.random()*5;Le[Ee*3]=Math.cos(B)*oe,Le[Ee*3+1]=.3+Math.random()*2.5,Le[Ee*3+2]=Math.sin(B)*oe*.72,Me[Ee*3]=(Math.random()-.5)*.45,Me[Ee*3+1]=.9+Math.random()*1.8,Me[Ee*3+2]=(Math.random()-.5)*.45}Ue.attributes.position.needsUpdate=!0};return{available:!0,getTrainChimneyAnchor:()=>_e,triggerMorphBurst:Te,setPrewarmVisible(Ee){M&&(M.visible=Ee),v&&(v.visible=Ee),k&&(k.visible=Ee),se&&(se.visible=Ee),ce&&(ce.visible=Ee),Pe.forEach(B=>B.obj.visible=Ee),pe.forEach(B=>B.obj.visible=Ee),Y.forEach(B=>B.obj.visible=Ee),W&&(W.visible=Ee),P.forEach(B=>B.obj.visible=Ee),X.visible=Ee},update(Ee){let{progress:B,dt:oe,elapsed:ne,nightFactor:de,speedFactor:De,openAngleDeg:Ne,explodedAmt:tt,trainProgress:mt,windmillAngle:Ut}=Ee,Ze=ll(B),qt=Ne>=166,Vt=Ne>20;Math.abs(B-Oe)>.002&&et<.25&&Te(),Oe=B;let Kt=hs(Ze.core),ei=Vt&&Ze.core>.01;if(M&&(M.visible=ei,M.scale.set(Fe(.9,1,Kt),Math.max(.01,Kt),Fe(.9,1,Kt))),v&&(v.visible=ei,v.scale.set(Fe(.9,1,Kt),Math.max(.01,Kt),Fe(.9,1,Kt))),c?.waistTier?.length){let He=$e(1-Ze.core*1.15,0,1),Lt=Fe(.38,1,He);c.waistTier.forEach(qe=>{qe.visible=Ze.core<.85,qe.scale.set(Lt,Fe(.6,1,He),Lt)})}if(c?.setWaistClearance&&c.setWaistClearance(Ze.core),k&&(k.visible=ei,k.scale.set(Fe(.35,1,Kt),Fe(.42,1,Kt),Fe(.35,1,Kt))),z.forEach((He,Lt)=>{let qe=.86+Math.sin(ne*5.2+Lt*1.7)*.14;He.mat.opacity=Ze.core*.68*qe}),se){let He=hs(Ze.orrery);se.visible=Vt&&Ze.orrery>.01,se.scale.setScalar(Math.max(.01,He*1.12)),se.position.y=Fe(3.58,3.98,$e(He,0,1.08))}G.forEach((He,Lt)=>{let qe=.9+Math.sin(ne*2.8+Lt*2.1)*.1;He.mat.opacity=Ze.orrery*.72*qe}),ge.forEach(He=>{He.obj.rotation.y+=oe*He.speed*(.25+De*.75)});let te=Ze.bridge??Ze.ground;if(ce){let He=hs(te);if(ce.visible=Vt&&te>.01,ce.visible){ce.scale.set(.92*Math.max(.01,He),.92*Math.max(.01,$e(te*1.15,0,1)),.92*Math.max(.01,He)),ce.position.y=.04-(1-$e(te,0,1))*.12;let Lt=te>.1&&te<.9?Math.sin(te*Math.PI)*.55:0;we.forEach(qe=>qe.emissiveIntensity=Lt)}}Pe.forEach(He=>{let Lt=$e((Ze.ground-He.delay)/Math.max(.08,1-He.delay),0,1),qe=hs(Lt);He.obj.visible=Vt&&Lt>.01,He.obj.visible&&(He.obj.scale.setScalar(Math.max(.005,He.baseScale*qe)),He.obj.position.y=He.baseY-(1-$e(Lt,0,1))*.06)}),pe.forEach(He=>{let Lt=$e((Ze.buildings-He.delay)/Math.max(.08,1-He.delay),0,1),qe=hs(Lt);He.obj.visible=Vt&&Lt>.01,He.obj.visible&&(He.mode==="scaleY"?He.obj.scale.set(He.baseScale,Math.max(.01,He.baseScale*qe),He.baseScale):He.obj.scale.setScalar(Math.max(.01,He.baseScale*qe)))});let Ie=Ze.market??Ze.buildings;if(Y.forEach(He=>{let Lt=$e((Ie-He.delay)/Math.max(.1,1-He.delay),0,1),qe=hs(Lt);He.obj.visible=Vt&&Lt>.02,He.obj.visible&&He.obj.scale.set(1,Math.max(.01,qe),1)}),W){let He=$e((Ze.buildings-.12)/.88,0,1);W.visible=Vt&&He>.02,W.scale.setScalar(.76*Math.max(.01,hs(He))),q&&(q.rotation.z=-Ut)}let Xe=Ze.trainSteam,dt=Xe>.015;P.forEach(He=>{let Lt=((mt-He.offset/R)%1+1)%1,qe=_.getPointAt(Lt),gn=_.getTangentAt(Lt),N=qt?tt>.05?qe.x<0?o:a:l:qe.x<0?o:a;He.obj.parent!==N&&N.add(He.obj);let ee=!qt&&Math.abs(qe.x)<.98;He.obj.visible=Ne>35&&!ee&&dt,He.obj.scale.setScalar(1.22*Math.max(.01,Xe));let he=N===l?qe.y+.02+tt*y[4].offsetY:qe.y+.02;He.obj.position.set(qe.x,he,qe.z),He.obj.rotation.set(0,Math.atan2(gn.x,gn.z),0)});let ot=ne*5.2*De;ue.forEach(He=>He.rotation.x=ot),K.forEach(He=>{He.position.y=.14+Math.sin(ot)*.04,He.position.z=.02+Math.cos(ot)*.045});let At=Math.max(.15,De);w.forEach(He=>{He.obj.rotation[He.axis]+=oe*He.speed*At});let Bt=Ne>140&&Ze.aerial>.01;if(X.visible=Bt,Bt){let He=$e(Ze.aerial,0,1),Lt=hs(He);S.forEach((qe,gn)=>{let N=Math.sin(ne*qe.freq+qe.phase);qe.obj.scale.setScalar(Math.max(.01,qe.baseScale*Lt)),qe.obj.position.y=Fe(qe.basePos.y+.9,qe.basePos.y,He)+N*qe.ampY,qe.obj.position.x=qe.basePos.x+Math.sin(ne*.35+gn*1.7)*.22,qe.obj.rotation.z=Math.sin(ne*.55+qe.phase)*qe.rotAmp}),ae.forEach((qe,gn)=>{qe.rotation.z+=oe*(gn===0?9.5:13)*At}),Se.forEach(qe=>{let gn=Math.sin(ne*5.8+qe.phase)*.52;qe.wingL&&(qe.wingL.rotation.z=gn),qe.wingR&&(qe.wingR.rotation.z=-gn),qe.obj.scale.setScalar(Math.max(.01,qe.baseScale*Lt)),qe.obj.position.y=Fe(qe.basePos.y+.8,qe.basePos.y,He)+Math.sin(ne*1.4+qe.phase)*.2,qe.obj.position.x=qe.basePos.x+Math.cos(ne*.45+qe.phase)*.36,qe.obj.rotation.y=qe.baseRotY+Math.sin(ne*.45+qe.phase)*.14})}let mn=$e(B*1.25,0,1);if(T.forEach(He=>{He.mat.emissiveIntensity=Fe(He.day,He.night,de)*Math.max(.2,mn)}),et>0){et=Math.max(0,et-oe),Ye.visible=!0,We.opacity=Math.min(.85,et*1);for(let He=0;He<me;He++)Le[He*3]+=Me[He*3]*oe,Le[He*3+1]+=Me[He*3+1]*oe,Le[He*3+2]+=Me[He*3+2]*oe;Ue.attributes.position.needsUpdate=!0}else Ye.visible=!1}}}function ui(i,e,t=.72,n=2.8){let s=new Set;i.traverse(r=>{if(!r.isMesh||!r.material)return;let o=r.material;if(s.has(o.uuid))return;let a=o.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")){s.add(o.uuid);let l=a.includes("StarGlow")||a.includes("CyanGlow"),c=a.includes("RibbonGlow");e.push({mat:o,day:l?1.65:c?.16:t,night:l?3.6:c?.34:n})}})}function vo(i){let e=$e(i,0,1);return 1-Math.pow(1-e,3)}var tv=[{x:-10.8,y:3.4,z:-12,s:.92,color:16770208,pts:[[-1.2,.2],[-.2,.45],[.7,.22],[1.15,-.25]],edges:[[0,1],[1,2],[2,3]]},{x:-7.1,y:4.5,z:-12.4,s:.88,color:12575487,pts:[[-.6,1.1],[.5,1],[-.55,.2],[.45,.1],[-.75,-.9],[.65,-.95]],edges:[[0,1],[0,2],[2,4],[1,3],[3,5],[2,3]]},{x:-3.4,y:5.1,z:-12.8,s:.86,color:16767374,pts:[[0,.9],[0,.1],[-.7,-.5],[.75,-.55]],edges:[[0,1],[1,2],[1,3]]},{x:3.2,y:5.2,z:-12.8,s:.92,color:16770728,pts:[[-1.2,-.2],[-.4,.2],[.4,.15],[.9,.55],[1.25,.2],[.85,-.35],[-.35,-.55]],edges:[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,0]]},{x:6.9,y:4.6,z:-12.4,s:.88,color:16768160,pts:[[0,.9],[-.8,0],[.8,0],[-.45,-.8],[.45,-.8]],edges:[[0,1],[0,2],[1,2],[1,3],[2,4]]},{x:10.6,y:3.6,z:-12,s:.92,color:12773119,pts:[[-.9,-.5],[0,.2],[.9,.7],[.35,-.45],[-.15,-.9],[.95,.1]],edges:[[0,1],[1,2],[1,3],[3,4],[2,5],[0,3]]},{x:13,y:4.8,z:-12.2,s:.78,color:16769692,pts:[[-.9,.7],[-.5,0],[0,-.6],[.65,-.15],[1.05,.5]],edges:[[0,1],[1,2],[2,3],[3,4]]}];function nv(i,e,t){let n=new Ae;n.name="zodiac-pond-constellation",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let s=[[-.78,-.22],[-.42,.08],[-.14,-.18],[.18,.14],[.58,-.05],[.84,.24],[-.52,.38],[.02,.42],[.46,.36]],r=[[0,1],[1,2],[2,3],[3,4],[4,5],[1,6],[6,7],[7,3],[7,8],[8,4]],o=[];for(let[d,f]of r)o.push(s[d][0],0,s[d][1],s[f][0],0,s[f][1]);let a=new ct;a.setAttribute("position",new lt(o,3));let l=new Tt({color:14676735,transparent:!0,opacity:0,blending:Qt,depthWrite:!1});n.add(new Gt(a,l));let c=[];for(let[d,f]of s)c.push(d,.004,f);let h=new ct;h.setAttribute("position",new lt(c,3));let u=new Sn({color:16773822,map:e,size:.44,transparent:!0,opacity:0,blending:Qt,depthWrite:!1});return n.add(new In(h,u)),i.add(n),{grp:n,lineMat:l,ptMat:u}}function iv(i,e,t){let n=new Ae;n.name="zodiac-celestial-sky",n.visible=!1,t(n),i.add(n);let s=[],r=[],o=[];tv.forEach(u=>{let d=new Ae;d.position.set(u.x,u.y,u.z),d.lookAt(0,u.y*.85,16);let f=[];for(let[x,m]of u.edges)f.push(u.pts[x][0]*u.s,u.pts[x][1]*u.s,0,u.pts[m][0]*u.s,u.pts[m][1]*u.s,0);let g=new ct;g.setAttribute("position",new lt(f,3));let _=new Tt({color:u.color,transparent:!0,opacity:0,blending:Qt,depthWrite:!1});d.add(new Gt(g,_)),s.push(_);let y=[];for(let[x,m]of u.pts)y.push(x*u.s,m*u.s,.02);let p=new ct;p.setAttribute("position",new lt(y,3));let E=new Sn({color:16775388,map:e,size:.72,transparent:!0,opacity:0,blending:Qt,depthWrite:!1});d.add(new In(p,E)),r.push(E),n.add(d)}),e&&[{pos:[-8.8,3.8,-14.8],s:12.5,col:6439592,baseOp:.36},{pos:[-1.8,5.2,-15.4],s:14.5,col:2908328,baseOp:.34},{pos:[6.4,4.4,-15],s:13.5,col:5391780,baseOp:.36},{pos:[11.2,3.6,-14.2],s:10.5,col:2781844,baseOp:.3}].forEach(d=>{let f=new ci({map:e,color:d.col,transparent:!0,opacity:0,blending:Qt,depthWrite:!1}),g=new _i(f);g.position.set(...d.pos),g.scale.set(d.s,d.s*.56,1),n.add(g),o.push({mat:f,baseOp:d.baseOp})});let a={rotation:{z:0}},l={opacity:0},c={opacity:0},h=[];for(let u=0;u<3;u++){let d=new ct;d.setAttribute("position",new lt([0,0,0,2.2,.95,0],3));let f=new Tt({color:u===1?16770728:14217471,transparent:!0,opacity:0,blending:Qt,depthWrite:!1}),g=new Tn(d,f);n.add(g),h.push({line:g,mat:f,phase:u*3.1,period:7.5+u*2.1,startX:8+u*2.5,startY:5.8-u*.9,z:-11.5-u*.6})}return{skyRoot:n,lineMats:s,starMats:r,nebulaMats:o,haloRing:a,haloRingMat:l,hsMat:c,meteors:h}}function Ep(i){let{zodAssets:e,leftTerrain:t,rightTerrain:n,rightArch:s,leftArch:r,leftKinetic:o,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,trackCurve:g,EXPLODED_LAYERS:_,glowHaloMap:y,bookCoverMat:p,markIgnore:E}=i;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Eo(0)};let x=[],m=[],b=[],T=(K,_e,ye,Re,Ce,P,R=.65)=>{if(!y||!K)return;let X=new ci({map:y,color:P,transparent:!0,opacity:0,blending:Qt,depthWrite:!1}),j=new _i(X);j.position.set(_e,ye,Re),j.scale.set(Ce,Ce,1),E(j),K.add(j),b.push({mat:X,baseOp:R})},w=rt(e.treeCelestial,"ZOD_TreePlaza_Left"),S=rt(e.treeCelestial,"ZOD_TreePlaza_Right");w&&(w.position.set(0,0,-.35),w.visible=!1,E(w),t.add(w)),S&&(S.position.set(0,0,-.35),S.visible=!1,E(S),n.add(S));let M=c?.treeSpinGroup||c?.treeWrap,v=rt(e.treeCelestial,"ZOD_TreeSpiral_Root",!1);if(v&&M){v.visible=!1,E(v),ui(v,x,1.15,2.8);let K=v.getObjectByName("ZOD_OrbitRing_0"),_e=v.getObjectByName("ZOD_OrbitRing_1");K&&m.push({obj:K,axis:"y",speed:.42}),_e&&m.push({obj:_e,axis:"y",speed:-.58}),M.add(v)}let L=rt(e.treeCelestial,"ZOD_StarTopper_Root",!1);if(L&&M){L.position.set(0,4.02,0),L.visible=!1,E(L),ui(L,x,1.55,3.6);let K=L.getObjectByName("ZOD_Top_Star"),_e=L.getObjectByName("ZOD_OrbitRing_Top0"),ye=L.getObjectByName("ZOD_OrbitRing_Top1");K&&m.push({obj:K,axis:"y",speed:.68}),_e&&m.push({obj:_e,axis:"y",speed:-.82}),ye&&m.push({obj:ye,axis:"y",speed:.52}),T(L,0,.54,0,1.15,16770202,.22),M.add(L)}let k=nv(t,y,E),z=[],G=h?.cottageNodes||[],$=["A","B","C","A"];G.forEach((K,_e)=>{let ye=$[_e%$.length],Re=rt(e.cottageKit,`ZOD_Cottage_Wall_${ye}`);if(Re&&(Re.visible=!1,E(Re),ui(Re,x,.9,2.8),K.root.add(Re),z.push({obj:Re,baseScale:1,delay:_e*.06,mode:"scale"})),K.roofLocal){let Ce=rt(e.cottageKit,`ZOD_Cottage_Roof_${ye}`);if(Ce){Ce.visible=!1,E(Ce),ui(Ce,x,.9,2.8);let P=Ce.getObjectByName("ZOD_OrbitRing_CotB");P&&m.push({obj:P,axis:"y",speed:.75}),K.roofLocal.add(Ce),z.push({obj:Ce,baseScale:1,delay:.05+_e*.06,mode:"scale"})}}});let U=rt(e.carouselWindmill,"ZOD_Carousel_Kit");if(U&&d?.root){U.visible=!1,E(U);let K=U.getObjectByName("ZOD_Carousel_RingGear");K&&m.push({obj:K,axis:"y",speed:.25}),d.root.add(U),z.push({obj:U,baseScale:1,delay:.06,mode:"scaleY"})}let le=rt(e.carouselWindmill,"ZOD_Carousel_Canopy",!1);if(le&&(d?.deck||d?.root)){le.visible=!1,E(le),ui(le,x,1,2.8);let K=le.getObjectByName("ZOD_Carousel_Crown");K&&m.push({obj:K,axis:"y",speed:.7}),(d.deck||d.root).add(le),z.push({obj:le,baseScale:1,delay:.1,mode:"scaleY"})}let J=rt(e.carouselWindmill,"ZOD_Pegasus_Root",!1),se=null,ge=null;J&&(J.position.set(-4.8,.02,-2.3),J.rotation.y=.72,J.scale.setScalar(1.32),J.visible=!1,E(J),ui(J,x,1.2,3),se=J.getObjectByName("ZOD_Peg_WingL"),ge=J.getObjectByName("ZOD_Peg_WingR"),T(J,0,.45,0,.92,9287423,.42),r.add(J),z.push({obj:J,baseScale:1.32,delay:.14,mode:"scale"}));let ce=rt(e.carouselWindmill,"ZOD_Windmill_Root",!1),we=null;ce&&(ce.position.set(6.55,.02,-3.95),ce.rotation.y=-.65,ce.scale.setScalar(.76),ce.visible=!1,E(ce),ui(ce,x,.85,2.7),we=ce.getObjectByName("ZOD_Windmill_Rotor"),s.add(ce));let Pe=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([K,_e],ye)=>{let Re=rt(e.carouselWindmill,"ZOD_Market_StarPole",!1);if(!Re)return;Re.position.set(K,0,_e),Re.rotation.y=K<0?.25:-.25,Re.visible=!1,E(Re),ui(Re,x,1.3,3.2);let Ce=Re.getObjectByName("ZOD_PoleStar");Ce&&m.push({obj:Ce,axis:"y",speed:ye%2===0?.95:-.95}),u.marketRoot.add(Re),Pe.push({obj:Re,delay:ye*.06})});let F=new Ae;F.visible=!1;let pe=rt(e.train,"ZOD_Train_Engine",!1),I=[],A=[];if(pe){F.add(pe),ui(pe,x,.85,2.8);for(let ye=0;ye<6;ye++){let Re=pe.getObjectByName(`ZOD_Train_Wheel_${ye}`);Re&&I.push(Re)}let K=pe.getObjectByName("ZOD_Train_Rod_L"),_e=pe.getObjectByName("ZOD_Train_Rod_R");K&&A.push(K),_e&&A.push(_e)}let O=new Ae;O.visible=!1;let W=rt(e.train,"ZOD_Train_Tender",!1);W&&(O.add(W),ui(W,x,1.25,3.2));let q=["ZOD_Train_Coach_0","ZOD_Train_Coach_1"].map(K=>{let _e=new Ae;_e.visible=!1;let ye=rt(e.train,K,!1);return ye&&(_e.add(ye),ui(ye,x,.85,2.7)),_e}),Y=[{obj:F,offset:0},{obj:O,offset:.96},{obj:q[0],offset:2.02},{obj:q[1],offset:3.3}];Y.forEach(K=>{E(K.obj),a.add(K.obj)});let V=g.getLength(),Z=iv(l,y,E),D=p?p.color.clone():null,ue=new xe(991044);return{available:!0,setPrewarmVisible(K){w&&(w.visible=K),S&&(S.visible=K),v&&(v.visible=K),L&&(L.visible=K),k.grp.visible=K,z.forEach(_e=>_e.obj.visible=K),Pe.forEach(_e=>_e.obj.visible=K),ce&&(ce.visible=K),Y.forEach(_e=>_e.obj.visible=K),Z.skyRoot.visible=K},update(K){let{progress:_e,dt:ye,elapsed:Re,nightFactor:Ce,speedFactor:P,openAngleDeg:R,explodedAmt:X,trainProgress:j,windmillAngle:ae}=K,Q=Eo(_e),Se=R>=166,re=R>20,me=_e>.002;p&&D&&p.color.copy(D).lerp(ue,Q.atmosphere);let Le=vo(Q.core),Me=me&&re&&Q.core>.01;if(w&&(w.visible=Me,w.scale.set(Fe(.92,1,Le),Math.max(.01,Le),Fe(.92,1,Le))),S&&(S.visible=Me,S.scale.set(Fe(.92,1,Le),Math.max(.01,Le),Fe(.92,1,Le))),v&&(v.visible=Me,v.scale.set(Fe(.86,1,Le),Math.max(.01,Le),Fe(.86,1,Le))),L){let Te=vo(Q.topper);L.visible=me&&re&&Q.topper>.01,L.scale.setScalar(Math.max(.01,Te*1.08)),L.position.y=Fe(3.75,4.02,Te)}if(k.grp.visible=me&&re&&Q.pond>.01,k.grp.visible){let Te=.86+Math.sin(Re*2.2)*.14;k.lineMat.opacity=Q.pond*.94*Te,k.ptMat.opacity=Q.pond*1*Te}if(z.forEach(Te=>{let Ee=$e((Q.buildings-Te.delay)/Math.max(.08,1-Te.delay),0,1),B=vo(Ee);Te.obj.visible=me&&re&&Ee>.01,Te.obj.visible&&(Te.mode==="scaleY"?Te.obj.scale.set(Te.baseScale,Math.max(.01,Te.baseScale*B),Te.baseScale):Te.obj.scale.setScalar(Math.max(.01,Te.baseScale*B)))}),J?.visible){let Te=Math.sin(Re*2.4)*.16;se&&(se.rotation.z=Te),ge&&(ge.rotation.z=-Te)}if(Pe.forEach(Te=>{let Ee=$e((Q.market-Te.delay)/Math.max(.1,1-Te.delay),0,1),B=vo(Ee);Te.obj.visible=me&&re&&Ee>.02,Te.obj.visible&&Te.obj.scale.set(1,Math.max(.01,B),1)}),ce){let Te=$e((Q.buildings-.12)/.88,0,1);ce.visible=me&&re&&Te>.02,ce.scale.setScalar(.76*Math.max(.01,vo(Te))),we&&(we.rotation.z=-ae)}let Ue=me&&Q.trainZodiac>.015;Y.forEach(Te=>{let Ee=((j-Te.offset/V)%1+1)%1,B=g.getPointAt(Ee),oe=g.getTangentAt(Ee),ne=Se?X>.05?B.x<0?o:a:l:B.x<0?o:a;Te.obj.parent!==ne&&ne.add(Te.obj);let de=!Se&&Math.abs(B.x)<.98;Te.obj.visible=R>35&&!de&&Ue,Te.obj.scale.setScalar(1.22*Math.max(.01,Q.trainZodiac));let De=ne===l?B.y+.02+X*_[4].offsetY:B.y+.02;Te.obj.position.set(B.x,De,B.z),Te.obj.rotation.set(0,Math.atan2(oe.x,oe.z),0)});let We=Re*5.2*P;I.forEach(Te=>Te.rotation.x=We),A.forEach(Te=>{Te.position.y=.14+Math.sin(We)*.04,Te.position.z=.02+Math.cos(We)*.045});let Ye=Math.max(.2,P);m.forEach(Te=>{Te.obj.rotation[Te.axis]+=ye*Te.speed*Ye}),b.forEach((Te,Ee)=>{let B=.85+Math.sin(Re*3.1+Ee*1.9)*.15;Te.mat.opacity=Q.topper*Te.baseOp*B});let Oe=me&&R>90&&Q.sky>.01;if(Z.skyRoot.visible=Oe,Oe){let Te=Q.sky,Ee=.86+Math.sin(Re*1.7)*.14;Z.lineMats.forEach((B,oe)=>{B.opacity=Te*.84*(.85+Math.sin(Re*1.4+oe)*.15)}),Z.starMats.forEach(B=>{B.opacity=Te*1*Ee}),Z.nebulaMats.forEach(B=>{B.mat.opacity=Te*B.baseOp}),Z.haloRing.rotation.z+=ye*.08,Z.haloRingMat.opacity=Te*.56,Z.hsMat.opacity=Te*.92*Ee,Z.meteors.forEach(B=>{let oe=(Re+B.phase)%B.period;if(oe<1.25){let ne=oe/1.25;B.line.position.set(B.startX-ne*11.5,B.startY-ne*4.8,B.z),B.mat.opacity=Te*Math.sin(ne*Math.PI)*.88,B.line.visible=!0}else B.line.visible=!1})}let et=$e(_e*1.2,0,1);x.forEach(Te=>{Te.mat.emissiveIntensity=Fe(Te.day,Te.night,Ce)*Math.max(.2,et)})}}}var SM=Sr-.34,RM=hi*.5-.34;function vp(i,e,t,n=null,s=null,r=null){let o=i.materials,a=nl(20261225),l=new Ae;l.name="left-page-content";let c=new Ae;c.name="right-page-content";let h=new Ae;h.name="spine-vfold-content",h.position.set(0,-Fi,0),t.leftPageSurface.add(l),t.rightPageSurface.add(c),t.spineCenterGroup.add(h);let u=new Ae,d=new Ae,f=new Ae;l.add(u,d,f);let g=new Ae,_=new Ae,y=new Ae;c.add(g,_,y);let p=new Ae;h.add(p);let E=new Ae;E.name="layer-fx";let x=(Y,V,Z="solid",D=[],ue=.05)=>(Y.name=V,Y.userData.clipEntity=V,Y.userData.clipCategory=Z,Y.userData.clipAllowWith=D,Y.userData.clipShrink=ue,Y),m=Y=>(Y.userData.clipIgnore=!0,Y),b=[],T=(Y,V)=>{Y.traverse(Z=>{Z.isMesh&&(Z.userData.landmarkId=V,b.push(Z))})},w=[],S=[],M=[],v=[],L=new Ln([new H(-5.85,.08,1.9),new H(-5.15,.08,4.08),new H(-2.5,.08,4.28),new H(0,.08,4.28),new H(2.5,.08,4.28),new H(5.15,.08,4.08),new H(5.85,.08,1.9),new H(5.75,.08,.25),new H(4.25,.08,-.95),new H(2.72,.08,-2.25),new H(0,.08,-2.75),new H(-2.72,.08,-2.25),new H(-4.25,.08,-.95),new H(-5.75,.08,.25)],!0,"catmullrom",.45);sv(u,g,o,L),rv(u,g,o,a),n&&n.pond&&n.props?rp(u,o,n,e,w,M,T,x):ov(u,o,e,w,M,T,x);let k=n&&n.cottage?op(d,_,o,n,e,w,M,v,T,x,m):Gf(d,_,o,e,w,M,v,T,x,m),z=n&&n.market?ap(_,o,n,e,w,M,T,x,m):Vf(_,o,e,w,M,T,x,m),G=n&&n.carouselWindmill?lp(d,o,n,e,T,x,m):Wf(d,o,e,T,x,m),$=Xf(_,o,e,T,x,m);av(d,_,o,e,a,x,m),_p(u,g,d,_,o,w,m);let U=Yf(p,u,g,o,i.glowHaloMap,e,w,S,M,T,x,m),le=n&&n.train?cp(E,f,y,o,n,e,L,w,M,T,x,m,fn):qf(E,f,y,o,e,L,M,T,x,m,fn),J=n&&n.pond?hp(f,n,T,x):lv(f,o,T,x),se=cv(E,o,v,le.chimneyAnchor,m),ge=hv(E,o,m),ce=uv(E,a,i.softDotMap,m);ls(u),ls(g),ls(d),ls(_),$?.root&&ls($.root,new Set($.root.children.filter(Y=>Y.type==="Group")));let we=xp({spAssets:s,leftTerrain:u,rightTerrain:g,leftArch:d,rightArch:_,leftKinetic:f,rightKinetic:y,fxRoot:E,treeResult:U,cottagesResult:k,marketResult:z,carouselResult:G,windmillResult:$,paperTrainResult:le,trackCurve:L,EXPLODED_LAYERS:fn,emissiveWindows:w,localLights:M,glowHaloMap:i.glowHaloMap,markEntity:x,markIgnore:m}),Pe=Ep({zodAssets:r,leftTerrain:u,rightTerrain:g,leftArch:d,rightArch:_,leftKinetic:f,rightKinetic:y,fxRoot:E,treeResult:U,cottagesResult:k,marketResult:z,carouselResult:G,windmillResult:$,trackCurve:L,EXPLODED_LAYERS:fn,glowHaloMap:i.glowHaloMap,bookCoverMat:o.bookCover,markIgnore:m}),F={openAngleDeg:180,explodedAmount:0,targetExplodedAmount:0,themeId:"papercraft",activeStyleId:"steampunk",themeProgress:0,targetThemeProgress:0,steampunkProgress:0,constellationProgress:0,themeAnimActive:!1,themeTransitionDur:3.4,rpm:28,playing:!0,trainProgress:.14,trainBoost:0,treeSpinBoost:0,treeMusicTime:0,roofOpen:!1,roofProgress:0,marketCheerTime:0,pondTwirlTime:0,carouselBoostTime:0,carouselAngle:0,windmillAngle:0,skaterPhase:0,selectedLandmarkId:null,showAudioNodes:!1,snowEnabled:!0,confettiMode:!1,snowDensity:.65,windSpeed:.35};function pe(Y){Y==="steampunk"||Y==="constellation"?(F.themeId=Y,F.activeStyleId=Y,F.targetThemeProgress=1,F.themeAnimActive=!0,Y==="steampunk"&&we.triggerMorphBurst&&we.triggerMorphBurst()):(F.themeId="papercraft",F.targetThemeProgress=0,F.themeAnimActive=!0,we.triggerMorphBurst&&F.steampunkProgress>.1&&we.triggerMorphBurst())}function I(Y,V=F.activeStyleId){let Z=$e(Y,0,1),D=V==="constellation"?"constellation":"steampunk";F.activeStyleId=D,F.themeProgress=Z,F.targetThemeProgress=Z,F.themeAnimActive=!1,F.themeId=Z>=.5?D:"papercraft",F.steampunkProgress=D==="steampunk"?Z:0,F.constellationProgress=D==="constellation"?Z:0}function A(Y){for(let V of e)V.visible=Y}function O(Y,V){let Z=F.openAngleDeg,D=Rt(160,178,Z);F.explodedAmount=Fe(F.explodedAmount,F.targetExplodedAmount*D,Math.min(1,Y*6.5));let ue=F.explodedAmount;u.position.y=ue*fn[1].offsetY,g.position.y=ue*fn[1].offsetY,d.position.y=ue*fn[2].offsetY,_.position.y=ue*fn[2].offsetY,p.position.y=ue*fn[3].offsetY,f.position.y=ue*fn[4].offsetY,y.position.y=ue*fn[4].offsetY,l.visible=V.itemsVisible,c.visible=V.itemsVisible,h.visible=V.itemsVisible,l.scale.set(1,V.pageScaleY,1),c.scale.set(1,V.pageScaleY,1);let K=Fe(.02,1,Rt(38,165,Z));U.treeWrap.scale.set(K,V.treeScaleY,Fe(.18,1,Rt(32,158,Z))),h.position.y=Fe(.12,-Fi,Rt(20,165,Z)),E.visible=Z>65}function W(Y){switch(Y){case"tree-music":return F.treeSpinBoost=2.6,F.treeMusicTime=4.2,"\u5DF2\u5C55\u5F00\u5723\u8BDE\u6811\u516B\u97F3\u76D2\uFF0C\u5F69\u706F\u5F8B\u52A8\u4E2D";case"train-whistle":return F.trainBoost=2.2,se.burstTrainSteam(),"\u84B8\u6C7D\u5C0F\u706B\u8F66\u62C9\u54CD\u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B\u5E76\u52A0\u901F\u51FA\u53D1";case"cottage-roof":return F.roofOpen=!F.roofOpen,F.roofOpen?"03 \u53F7\u5C0F\u5C4B\u539A\u96EA\u5C4B\u9876\u5DF2\u6380\u5F00\uFF0C\u7AA5\u89C1\u6696\u5FC3\u58C1\u7089\u4E0E\u6276\u624B\u6905":"03 \u53F7\u5C0F\u5C4B\u5C4B\u9876\u5DF2\u8F7B\u8F7B\u5408\u4E0A";case"market-cheer":return F.marketCheerTime=4,"\u51AC\u65E5\u5E02\u96C6\u4E32\u706F\u70B9\u4EAE\uFF0C\u6BDB\u6BE1\u6751\u6C11\u6B22\u547C\u6447\u94C3";case"pond-twirl":return F.pondTwirlTime=4.2,"\u51B0\u9762\u6ED1\u51B0\u5C0F\u4EBA\u5F00\u542F\u82B1\u6837\u65CB\u8F6C\u8868\u6F14";case"carousel-boost":return F.carouselBoostTime=4.5,"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66\u5F00\u542F\u534E\u5C14\u5179\u52A0\u901F";default:return"\u673A\u5173\u5DF2\u89E6\u53D1"}}function q(Y,V,Z,D){O(Y,D);let ue=F.playing?F.rpm/28:0;F.trainBoost=Math.max(0,F.trainBoost-Y*.72),F.treeSpinBoost=Math.max(0,F.treeSpinBoost-Y*.85),F.treeMusicTime=Math.max(0,F.treeMusicTime-Y),F.marketCheerTime=Math.max(0,F.marketCheerTime-Y),F.pondTwirlTime=Math.max(0,F.pondTwirlTime-Y),F.carouselBoostTime=Math.max(0,F.carouselBoostTime-Y);let K=F.openAngleDeg>=166,_e=K?.044*ue+.085*F.trainBoost:0;F.trainProgress=(F.trainProgress+Y*_e)%1,le.update(F.trainProgress,V,ue+F.trainBoost,K,F.openAngleDeg,F.explodedAmount,Z);let ye=.74*ue+(F.pondTwirlTime>0?1.55:0);F.skaterPhase+=Y*ye,J.update(F.skaterPhase,F.pondTwirlTime>0,V,Y);let Re=.86*ue+(F.carouselBoostTime>0?2.2:0);F.carouselAngle+=Y*Re,F.windmillAngle+=Y*(.9*ue+(F.carouselBoostTime>0?1.8:0)),G.update(F.carouselAngle,V,Z,F.carouselBoostTime>0),$.update(F.windmillAngle),U.update(Y,V,Z,F.treeSpinBoost,F.treeMusicTime>0);let Ce=F.roofOpen?1:0;if(F.roofProgress=Fe(F.roofProgress,Ce,Math.min(1,Y*6)),k.update(F.roofProgress,V,Z),z.update(V,Z,F.marketCheerTime>0),F.themeAnimActive){let Q=Y/Math.max(.5,F.themeTransitionDur),Se=F.themeId==="steampunk"?1:0,re=F.themeId==="constellation"?1:0,me=Se===0&&F.steampunkProgress>0,Le=re===0&&F.constellationProgress>0;me?F.steampunkProgress=Math.max(0,F.steampunkProgress-Q*(re===1?2.6:1)):Se===1&&F.constellationProgress<.12&&(F.steampunkProgress=Math.min(1,F.steampunkProgress+Q)),Le?F.constellationProgress=Math.max(0,F.constellationProgress-Q*(Se===1?2.6:1)):re===1&&F.steampunkProgress<.12&&(F.constellationProgress=Math.min(1,F.constellationProgress+Q)),F.themeProgress=F.activeStyleId==="constellation"?F.constellationProgress:F.steampunkProgress,Math.abs(F.steampunkProgress-Se)<1e-4&&Math.abs(F.constellationProgress-re)<1e-4&&(F.steampunkProgress=Se,F.constellationProgress=re,F.themeAnimActive=!1)}se.update(Y,K,ue+F.trainBoost),ce.update(Y,V,F.snowEnabled&&F.openAngleDeg>90,F.confettiMode,F.snowDensity,F.windSpeed),ge.update(V,F.selectedLandmarkId,F.showAudioNodes,le.currentPos,F.explodedAmount);let P=F.steampunkProgress,R=F.constellationProgress;we.update({progress:P,dt:Y,elapsed:V,nightFactor:Z,speedFactor:ue+F.trainBoost,openAngleDeg:F.openAngleDeg,explodedAmt:F.explodedAmount,trainProgress:F.trainProgress,windmillAngle:F.windmillAngle}),Pe.update({progress:R,dt:Y,elapsed:V,nightFactor:Z,speedFactor:ue+F.trainBoost,openAngleDeg:F.openAngleDeg,explodedAmt:F.explodedAmount,trainProgress:F.trainProgress,windmillAngle:F.windmillAngle});let X=ll(P),j=Eo(R),ae=F.openAngleDeg>20;if(U?.starGroup){let Q=Math.min(X.treeStarOut,j.treeStarOut);U.starGroup.visible=Q>.02,U.starGroup.scale.setScalar(Math.max(.01,Q))}if(U?.topSnowCap){let Q=Math.min(X.treeStarOut,j.treeStarOut);U.topSnowCap.scale.setScalar(Fe(.65,1,Q))}if(le?.setMorphScale&&le.setMorphScale(Math.min(X.trainPaper,j.trainPaper)),$?.root){let Q=$e(1-Math.max(X.buildings,j.buildings)*1.25,0,1);$.root.visible=ae&&Q>.02,$.root.scale.setScalar(.76*Math.max(.01,Q))}if(z?.woodPoles?.length){let Q=Math.max(X.market,j.market);z.woodPoles.forEach((Se,re)=>{let me=re*.06,Le=$e((Q-me)/Math.max(.1,1-me),0,1),Me=$e(1-Le*1.35,0,1);Se.visible=Me>.02,Se.scale.set(1,Math.max(.01,Me),1)})}if(U?.treeTrimMat){let Q=new xe(16118506),Se=new xe(14198856),re=new xe(14334058),me=$e(Math.max(X.core,j.core),0,1);U.treeTrimMat.color.copy(Q).lerp(R>=P?re:Se,me),U.treeTrimMat.metalness=Fe(0,.72,me),U.treeTrimMat.roughness=Fe(.92,.28,me)}if(U?.treeGreenDarkMat&&U?.treeGreenLightMat){let Q=new xe(737330),Se=new xe(1334857),re=j.core;U.treeGreenDarkMat.color.copy(U.baseGreenDarkColor).lerp(Q,re),U.treeGreenLightMat.color.copy(U.baseGreenLightColor).lerp(Se,re),U.treeGreenDarkMat.roughness=Fe(.92,.78,re),U.treeGreenLightMat.roughness=Fe(.92,.78,re)}}return{worldRoot:E,interactiveMeshes:b,emissiveWindows:w,treeFairyMats:S,localLights:M,state:F,steampunkAvailable:we.available,constellationAvailable:Pe.available,setTheme:pe,setThemeProgress:I,setSteampunkPrewarmVisible:Y=>{we.setPrewarmVisible&&we.setPrewarmVisible(Y),Pe.setPrewarmVisible&&Pe.setPrewarmVisible(Y)},getThemeProgress:()=>F.themeProgress,getTrainPosition:()=>le.currentPos.clone(),getExplodedOffset:Y=>{let V=fn.findIndex(Z=>Z.id===Y);return V>=0?fn[V].offsetY*F.explodedAmount:0},setFoldBlueprintVisible:A,triggerAction:W,update:q}}function sv(i,e,t,n){let r=new nt(.62,.055,.11),o=new nt(.76,.025,.24),a=new H(0,1,0),l=[],c=[],h=180;for(let E=0;E<=h;E++){let x=E/h,m=n.getPointAt(x),b=n.getTangentAt(x).normalize(),T=new H().crossVectors(b,a).normalize(),w={l:m.clone().addScaledVector(T,-.19).add(new H(0,.05,0)),r:m.clone().addScaledVector(T,.19).add(new H(0,.05,0)),x:m.x};m.x<=-.06?l.push(w):m.x>=.06&&c.push(w)}let u=[],d=[],f=[],g=[],_=new yt;for(let E=0;E<86;E++){let x=E/86,m=n.getPointAt(x),b=n.getTangentAt(x).normalize(),T=m.x<-.02;_.position.set(m.x,.015,m.z),_.lookAt(m.x+b.x,.015,m.z+b.z),_.updateMatrix(),(T?u:d).push(_.matrix.clone()),_.position.set(m.x,.036,m.z),_.lookAt(m.x+b.x,.036,m.z+b.z),_.updateMatrix(),(T?f:g).push(_.matrix.clone())}let y=(E,x,m,b,T)=>{if(b.length===0)return;let w=new On(x,m,b.length);for(let S=0;S<b.length;S++)w.setMatrixAt(S,b[S]);w.instanceMatrix.needsUpdate=!0,w.castShadow=T,w.receiveShadow=!0,w.userData.clipIgnore=!0,E.add(w)};y(i,o,t.kraft,u,!1),y(e,o,t.kraft,d,!1),y(i,r,t.barkDark,f,!1),y(e,r,t.barkDark,g,!1);let p=(E,x)=>{let m=[],b=[];for(let T=0;T<E.length;T++){let w=E[T];b.length>0&&b[b.length-1].l.distanceTo(w.l)>.85&&(b.length>=2&&m.push(b),b=[]),b.push(w)}b.length>=2&&m.push(b);for(let T of m)for(let w of["l","r"]){let S=new Ln(T.map(v=>v[w]),!1),M=new C(new _r(S,Math.max(16,T.length*2),.026,6,!1),t.metalDark);M.castShadow=!0,x.add(M)}};p(l,i),p(c,e)}function rv(i,e,t,n){let s=[[-6.95,.9],[-6.85,2.7],[-6.6,4.35],[-4.55,4.82],[-1.35,4.8]],r=[[6.95,.9],[6.85,2.7],[6.6,4.35],[4.55,4.82],[1.35,4.8]],o=(a,l,c)=>{let h=new Ae;h.position.set(l,0,c);let u=2+Math.floor(n()*3);for(let d=0;d<u;d++){let f=.16+n()*.1,g=new C(new xi(f,1),t.cotton),_=.48;g.scale.set(1.12,_,.96),g.position.set((n()-.5)*.34,f*_+.01,(n()-.5)*.2),g.receiveShadow=!0,h.add(g)}a.add(h)};s.forEach(([a,l])=>o(i,a,l)),r.forEach(([a,l])=>o(e,a,l))}function ov(i,e,t,n,s,r,o){let a=new Ae;a.position.set(-3.05,.02,2.05),o(a,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let l=(m=1)=>{let b=new Qi,T=[[-1.95,.15],[-1.65,1.05],[-.55,1.25],[.35,.85],[1.25,1.12],[1.95,.4],[1.75,-.68],[.75,-1.18],[-.45,-.95],[-1.55,-.88]].map(([w,S])=>new be(w*m,S*m));return b.moveTo(T[0].x,T[0].y),b.splineThru([...T.slice(1),T[0]]),b},c=new es(l(1.06),{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.04,bevelSegments:2});c.rotateX(-Math.PI*.5);let h=new C(c,e.paperSnow);h.position.y=.02,h.receiveShadow=!0,h.castShadow=!0,a.add(h);let u=new es(l(.95),{depth:.145,bevelEnabled:!1});u.rotateX(-Math.PI*.5);let d=new C(u,e.ice);d.receiveShadow=!0,a.add(d);let f=[];for(let m=0;m<=56;m++){let b=Tr(m/56*Math.PI*2,1.18,.72);f.push(new H(b.x,.155,b.z))}let g=new Tn(new ct().setFromPoints(f),new Tt({color:16777215,transparent:!0,opacity:.58}));a.add(g);for(let m=0;m<8;m++){let b=-.3+m/7*(Math.PI*1.15),T=Math.cos(b)*2.08,w=Math.sin(b)*1.32,S=new C(ve(.085,.36,.085,.025,2),e.barkDark);S.position.set(T,.24,w),S.castShadow=!0;let M=new C(new st(.048,8,6),e.paperSnow);if(M.scale.set(1.05,.65,1.05),M.position.set(T,.43,w),a.add(S,M),m<7){let v=-.3+(m+1)/7*(Math.PI*1.15),L=Math.cos(v)*2.08,k=Math.sin(v)*1.32,z=Math.hypot(L-T,k-w);for(let G of[.22,.34]){let $=new C(ve(z,.048,.044,.016,2),e.corrugatedBrown);$.position.set((T+L)/2,G,(w+k)/2),$.rotation.y=-Math.atan2(k-w,L-T),a.add($)}}}let _=_o(e);_.position.set(-.35,.14,1.48),_.rotation.y=Math.PI,a.add(_);let y=sl(e,n,s);y.position.set(1.92,.12,-.58);let p=sl(e,n,s);p.position.set(-1.95,.12,-.45),a.add(y,p);let E=[[-1.45,1.05,.34,.42],[1.48,.92,.3,.38],[1.25,-1.08,.28,.36]];for(let[m,b,T,w]of E){let S=new C(new xi(T,2),e.cotton);S.scale.set(1.45,w,.95),S.position.set(m,T*w+.08,b),S.receiveShadow=!0,a.add(S)}let x=new Gt(new en(c,28),new Tt({color:10373691,transparent:!0,opacity:.65}));x.visible=!1,h.add(x),t.push(x),r(a,"pond"),i.add(a)}function av(i,e,t,n,s,r,o){[[-6.95,-4.4],[-6.9,1.55],[-6.8,3.65],[-6.7,4.45],[-.48,-4.45],[6.95,-1.75],[6.85,1.55],[6.8,3.65],[6.7,4.45],[.48,-4.45]].forEach(([l,c],h)=>{let u=new Ae;u.position.set(l,.08,c),r(u,`pine-${h}`,"pine",["terrain"],.12),jn(u,t,1.25,1.25,.008,o);let d=.62+s()*.28,f=new C(new ke(.06,.095,.36,6),t.barkDark);f.position.y=.18,u.add(f);let g=h%2===0?t.feltGreen:t.feltGreenLight;for(let y=0;y<3;y++){let p=os(.54-y*.12,.66-y*.06,8,.76),E=new C(p,g);E.position.y=.58+y*.36,E.castShadow=!0,E.receiveShadow=!0,u.add(E);let x=new C(os(.55-y*.12,.12,8,.8),t.paperSnow);if(x.position.y=.3+y*.36,u.add(x),y===0&&h%3===0){let m=new Gt(new en(p,18),new Tt({color:10373691,transparent:!0,opacity:.55}));m.visible=!1,E.add(m),n.push(m)}}let _=new C(new St(.15,.2,8),t.paperSnow);_.position.y=1.62,u.add(_),u.scale.setScalar(d),(l<0?i:e).add(u)})}function lv(i,e,t,n){let r=[{offset:0,color:10373691,rx:1.18,rz:.74},{offset:Math.PI*2/3,color:4024915,rx:1.12,rz:.7},{offset:Math.PI*4/3,color:14262347,rx:1.06,rz:.66}].map((o,a)=>{let l=Gh(e,o.color,!0);return n(l.root,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l.root,"pond"),i.add(l.root),{...l,...o}});return{update(o,a,l,c){for(let h of r){let u=Tr(o+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll;let d=Math.sin(l*5.2+h.offset)*.42;h.legL.rotation.x=d,h.legR.rotation.x=-d,h.armL.rotation.x=-d*.6,h.armR.rotation.x=d*.6}}}}function cv(i,e,t,n,s){let r=[],o=new xi(.15,1),a=d=>{let f=new Ve({color:16513267,roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),g=new C(o,f);return s(g),g.visible=!1,i.add(g),{mesh:g,mat:f,isTrain:d,age:0,life:1.6+Math.random()*.7,vel:new H,active:!1,driftSeed:Math.random()*Math.PI*2}};for(let d=0;d<16;d++)r.push(a(!1));for(let d=0;d<16;d++)r.push(a(!0));let l=new H,c=0,h=0,u=(d,f,g=.55)=>{let _=r.find(y=>y.isTrain===f&&!y.active);!_||!d||(d.getWorldPosition(l),_.active=!0,_.age=0,_.life=f?1.55+Math.random()*.5:2.4+Math.random()*.85,_.mesh.position.copy(l),_.mesh.scale.setScalar(g),_.mat.opacity=f?.74:.62,_.mesh.visible=!0,_.vel.set((Math.random()-.5)*.16,f?.82:.44,(Math.random()-.5)*.16))};return{burstTrainSteam(){for(let d=0;d<6;d++)u(n,!0,.78+d*.08)},update(d,f,g){f&&(c+=d,c>.42&&t.length>0&&(c=0,u(t[Math.floor(Math.random()*t.length)],!1,.46)),h+=d*Math.max(.4,g),h>.19&&(h=0,u(n,!0,.5)));for(let _ of r){if(!_.active)continue;_.age+=d;let y=_.age/_.life;if(y>=1){_.active=!1,_.mesh.visible=!1,_.mat.opacity=0;continue}_.mesh.position.addScaledVector(_.vel,d),_.mesh.position.x+=Math.sin(_.age*3.2+_.driftSeed)*d*.2,_.mesh.position.z+=Math.cos(_.age*2.4+_.driftSeed)*d*.1;let p=(_.isTrain?.38:.32)+Math.pow(y,.72)*(_.isTrain?.92:.76);_.mesh.scale.setScalar(p);let E=Math.min(1,y/.14),x=Math.pow(Math.max(0,1-y),1.55);_.mat.opacity=(_.isTrain?.62:.46)*E*x}}}}function hv(i,e,t){let n=new Ae;t(n);let s=new C(new yr(.95,1.08,32),new xt({color:14262347,side:Et,transparent:!0,opacity:.9})),r=new C(new yr(1.26,1.33,32),new xt({color:10373691,side:Et,transparent:!0,opacity:.72}));s.rotation.x=-Math.PI*.5,r.rotation.x=-Math.PI*.5,n.add(s,r),n.visible=!1,i.add(n);let o=En.map(a=>{let l=new C(new yr(.8,.92,32),new xt({color:4024915,side:Et,transparent:!0,opacity:.55}));return t(l),l.rotation.x=-Math.PI*.5,l.position.set(a.audioPos[0],.22,a.audioPos[2]),l.visible=!1,i.add(l),{id:a.id,mesh:l,phase:Math.random()*6}});return{update(a,l,c,h,u){if(l&&u<.2){let d=En.find(f=>f.id===l);if(d){n.visible=!0;let f=l==="train"?[h.x,.24,h.z]:[d.target[0],.24,d.target[2]];n.position.set(f[0],f[1],f[2]),n.scale.setScalar(1+Math.sin(a*4.5)*.08),r.rotation.z=a*.6}}else n.visible=!1;for(let d of o){if(d.mesh.visible=c,!c)continue;d.id==="train"&&d.mesh.position.set(h.x,.24,h.z);let f=(a*.65+d.phase)%1;d.mesh.scale.setScalar(.65+f*1.9),d.mesh.material.opacity=(1-f)*.65}}}}function uv(i,e,t,n){let o=new Float32Array(2040),a=new Float32Array(680),l=new Float32Array(680);for(let b=0;b<680;b++)o[b*3]=(e()-.5)*20,o[b*3+1]=.2+e()*11.5,o[b*3+2]=(e()-.5)*16,a[b]=.65+e()*1.1,l[b]=e()*Math.PI*2;let c=new ct;c.setAttribute("position",new Nt(o.subarray(0,460*3),3));let h=new Sn({color:16054524,map:t,size:.12,transparent:!0,opacity:.72,alphaTest:.03,depthWrite:!1}),u=new In(c,h);n(u),i.add(u);let d=new ct;d.setAttribute("position",new Nt(o.subarray(460*3),3));let f=new Sn({color:16777215,map:t,size:.2,transparent:!0,opacity:.54,alphaTest:.03,depthWrite:!1}),g=new In(d,f);n(g),i.add(g);let _=new wt(.14,.1),y=new xt({side:Et}),p=260,E=new On(_,y,p);n(E);let x=[new xe(10373691),new xe(14262347),new xe(4024915),new xe(16117739)];for(let b=0;b<p;b++)E.setColorAt(b,x[b%x.length]);E.instanceColor.needsUpdate=!0,E.visible=!1,i.add(E);let m=new yt;return{update(b,T,w,S,M,v){let L=w&&!S;if(u.visible=L,g.visible=L,E.visible=w&&S,!w)return;let k=$e(M,0,1),z=S?Math.max(10,Math.floor(p*k)):Math.max(10,Math.floor(680*k));for(let G=0;G<z;G++){let $=G*3;o[$+1]-=b*a[G]*.88,o[$]+=Math.sin(T*.8+l[G])*b*.32+b*v*1.35,o[$+1]<.1&&(o[$+1]=11.2,o[$]=(e()-.5)*20,o[$+2]=(e()-.5)*16),o[$]>10.5&&(o[$]=-10.5)}if(S){E.count=z;for(let G=0;G<z;G++){let $=G*3;m.position.set(o[$],o[$+1],o[$+2]),m.rotation.set(T*2.1+l[G],T*1.5+G*.3,T*1.1+l[G]),m.updateMatrix(),E.setMatrixAt(G,m.matrix)}E.instanceMatrix.needsUpdate=!0}else{let G=Math.min(460,Math.max(6,Math.floor(460*k))),$=Math.min(220,Math.max(4,Math.floor(220*k)));c.setDrawRange(0,G),d.setDrawRange(0,$),c.attributes.position.needsUpdate=!0,d.attributes.position.needsUpdate=!0}}}}var Qn=[{hour:6,skyTop:new xe(5390152),skyBottom:new xe(10384472),fog:new xe(8215110),keyColor:new xe(16765074),keyIntensity:1.92,keyPos:new H(-12,9.2,8.5),hemiSky:new xe(15259074),hemiGround:new xe(5651499),hemiIntensity:.58,fillIntensity:.28,fogDensity:.009,nightFactor:.22},{hour:13,skyTop:new xe(3285272),skyBottom:new xe(5979434),fog:new xe(4796706),keyColor:new xe(16769461),keyIntensity:2.05,keyPos:new H(12.5,11.6,9.5),hemiSky:new xe(12769518),hemiGround:new xe(4862240),hemiIntensity:.42,fillIntensity:.22,fogDensity:.0072,nightFactor:.08},{hour:17.5,skyTop:new xe(2629176),skyBottom:new xe(11689782),fog:new xe(5058616),keyColor:new xe(16749124),keyIntensity:1.55,keyPos:new H(14,6.8,6.5),hemiSky:new xe(7229282),hemiGround:new xe(3153944),hemiIntensity:.36,fillIntensity:.18,fogDensity:.011,nightFactor:.72},{hour:22,skyTop:new xe(462878),skyBottom:new xe(1254459),fog:new xe(924719),keyColor:new xe(8696557),keyIntensity:.66,keyPos:new H(-8.5,12.5,9),hemiSky:new xe(2441830),hemiGround:new xe(1314572),hemiIntensity:.22,fillIntensity:.13,fogDensity:.014,nightFactor:1}];function Mp(i,e,t={}){let n=!!t.isMobile,s=new Ss(16774628,2);s.position.set(10,16,11),s.castShadow=!0;let r=n?1024:2048;s.shadow.mapSize.set(r,r),n||(s.shadow.radius=2.4),s.shadow.camera.near=2,s.shadow.camera.far=36;let o=9.8;s.shadow.camera.left=-o,s.shadow.camera.right=o,s.shadow.camera.top=o,s.shadow.camera.bottom=-o,s.shadow.bias=-.0012,s.shadow.normalBias=.05,i.add(s);let a=new Ga(16513008,9401436,1.2);i.add(a);let l=new Ss(11982062,.55);l.position.set(-11,7,-9),i.add(l);let c=new va(15591130,.021);i.fog=c;let h={uTopColor:{value:new xe(11980509)},uBottomColor:{value:new xe(15920096)}},u=new st(56,28,18),d=new $t({uniforms:h,side:ln,depthWrite:!1,vertexShader:`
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
    `}),f=new C(u,d);i.add(f);let g=240,_=new Float32Array(g*3);for(let we=0;we<g;we++){let Pe=Math.random()*Math.PI*2,F=Math.acos(.25+Math.random()*.75),pe=42;_[we*3]=pe*Math.sin(F)*Math.cos(Pe),_[we*3+1]=pe*Math.cos(F),_[we*3+2]=pe*Math.sin(F)*Math.sin(Pe)}let y=new ct;y.setAttribute("position",new Nt(_,3));let p=new Sn({color:16774088,map:e,size:.42,transparent:!0,opacity:0,alphaTest:.04,depthWrite:!1}),E=new In(y,p);i.add(E);let x=0,m=new xe,b=new xe,T=new xe(330778),w=new xe(1451842),S=new xe(858670),M=new xe(16757852),v=new xe(4088472),L=new xe(7028250),k=new xe(11982062),z=new xe(6196937),G=new xe(198164),$=new xe(1253444),U=new xe(528164),le=new xe(16775148),J=new xe(5404856),se=new xe(1450552),ge=new xe(10931967);function ce(we,Pe,F=0,pe=0){let I=$e(we,6,24),A=$e(F,0,1),O=$e(pe,0,1),W=Math.max(A,O),q=Qn[0],Y=Qn[Qn.length-1],V=0;if(I>=Qn[Qn.length-1].hour)q=Y=Qn[Qn.length-1],V=0;else for(let K=0;K<Qn.length-1;K++)if(I>=Qn[K].hour&&I<=Qn[K+1].hour){q=Qn[K],Y=Qn[K+1],V=(I-q.hour)/(Y.hour-q.hour);break}m.copy(q.skyTop).lerp(Y.skyTop,V),b.copy(q.skyBottom).lerp(Y.skyBottom,V),m.lerp(T,A*.92).lerp(G,O*.96),b.lerp(w,A*.92).lerp($,O*.94),h.uTopColor.value.copy(m),h.uBottomColor.value.copy(b),c.color.copy(q.fog).lerp(Y.fog,V).lerp(S,A*.85).lerp(U,O*.92),c.density=Fe(q.fogDensity??.012,Y.fogDensity??.012,V)*Fe(1,.56,O)*Fe(1,.88,A),i.background&&i.background.isColor?i.background.copy(c.color):i.background=c.color.clone(),s.color.copy(q.keyColor).lerp(Y.keyColor,V).lerp(M,A*.72).lerp(le,O*.65);let Z=Fe(q.keyIntensity,Y.keyIntensity,V);s.intensity=Fe(Z,Math.min(Z,1.38),W*.76),s.position.copy(q.keyPos).lerp(Y.keyPos,V),s.position.y=Fe(s.position.y,Math.min(s.position.y,9.2),W*.55),a.color.copy(q.hemiSky).lerp(Y.hemiSky,V).lerp(v,A*.72).lerp(J,O*.8),a.groundColor.copy(q.hemiGround).lerp(Y.hemiGround,V).lerp(L,A*.72).lerp(se,O*.82),a.intensity=Fe(Fe(q.hemiIntensity,Y.hemiIntensity,V),.22,O*.88)*Fe(1,.82,A),l.color.copy(k).lerp(z,A*.65).lerp(ge,O*.85),l.intensity=Fe(Fe(q.fillIntensity,Y.fillIntensity,V),.54,O*.86)+A*.08,x=Fe(q.nightFactor,Y.nightFactor,V);let D=$e(Math.max(x,A*.78,O*.88),0,1);i.environmentIntensity=Fe(.24,.14,x)+A*Fe(.22,.16,x)+O*Fe(.42,.34,x);let ue=$e((x-.35)/.65,0,.95);if(p.opacity=Math.max(ue,A*.96,O*1),Pe){for(let K of Pe.emissiveWindows)K.mat.emissiveIntensity=Fe(K.day,K.night,D);for(let K of Pe.localLights)K.light.intensity=Fe(K.day,K.night,D)*Fe(1,K.zodMult??1,O)}return D}return{applyHour:ce,getNightFactor:()=>x,update(we){p.opacity>.05&&(E.rotation.y=we*.008)}}}var hl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dv=new Ji(-1,1,1,-1,0,1),bu=class extends ct{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},fv=new bu,us=class{constructor(e){this._mesh=new C(fv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Cr=class extends zn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rs.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new us(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mo=class extends zn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ul=class extends zn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new be);this._width=n.width,this._height=n.height,t=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cr(hl),this.copyPass.material.blending=pi,this.clock=new Mr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Mo!==void 0&&(o instanceof Mo?n=!0:o instanceof ul&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fl=class extends zn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var bp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Pr=class i extends zn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new xe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,o,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new pn(r,o,{type:un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new pn(r,o,{type:un});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=bp;this.highPassUniforms=rs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new be(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=hl;this.copyUniforms=rs.clone(h.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Qt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new xe,this.oldClearAlpha=1,this.basic=new xt,this.fsQuad=new us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Pr.BlurDirectionX=new be(1,0);Pr.BlurDirectionY=new be(0,1);var wp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var pl=class extends zn{constructor(){super();let e=wp;this.uniforms=rs.clone(e.uniforms),this.material=new Ua({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===It&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Eh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===po?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var pv={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uFocusY:{value:.5},uBandWidth:{value:.25},uVignette:{value:.16},uResolution:{value:new be(1280,720)}},vertexShader:`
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
  `};function mv(i){if(typeof window>"u"||typeof navigator>"u")return!1;let e=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(e),n=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);if(t||n)return!1;let s=i.getContext();return s?i.capabilities&&i.capabilities.isWebGL2?!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")):!!(s.getExtension("EXT_color_buffer_half_float")&&s.getExtension("OES_texture_half_float_linear")):!1}function Tp(i,e,t){let n=mv(i),s=null,r=null,o=null,a=0,l=0,c=1280,h=720,u=1,d=!1;function f(){if(!n)return!1;if(s)return!0;try{let g=i.getContext(),_=new pn(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(h*u)),{type:un,minFilter:Xt,magFilter:Xt});s=new dl(i,_);let y=new fl(e,t);r=new Pr(new be(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),.06+l*.24,.38,1.18),o=new Cr(pv),o.uniforms.uStrength.value=a,o.uniforms.uVignette.value=.14+l*.14,o.uniforms.uResolution.value.set(c*u,h*u);let p=new pl;if(s.addPass(y),s.addPass(r),s.addPass(o),s.addPass(p),s.setPixelRatio(u),s.setSize(c,h),!d&&g){d=!0,i.setRenderTarget(_);let E=g.checkFramebufferStatus(g.FRAMEBUFFER);if(i.setRenderTarget(null),E!==g.FRAMEBUFFER_COMPLETE)throw new Error(`HalfFloat FBO incomplete: 0x${E.toString(16)}`)}return!0}catch(g){return console.warn("[\u540E\u5904\u7406] \u56DE\u9000\u81F3\u539F\u751F\u76F4\u51FA\u6E32\u67D3:",g?.message||g),s&&(s.dispose(),s=null),n=!1,!1}}return{isSupported:()=>n,setTiltShift(g){a=Math.max(0,Math.min(1,g)),o&&(o.uniforms.uStrength.value=a)},setBloomForNight(g){l=Math.max(0,Math.min(1,g)),r&&(r.strength=.06+l*.24),o&&(o.uniforms.uVignette.value=.14+l*.14)},resize(g,_,y){c=Math.max(1,g),h=Math.max(1,_),u=y,s&&(s.setPixelRatio(y),s.setSize(c,h),r.setSize(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),o.uniforms.uResolution.value.set(c*y,h*y))},render(){if(!n||a<=.005&&l<.22){i.render(e,t);return}f()?s.render():i.render(e,t)},dispose(){s&&s.dispose()}}}function wu(i,e,t={}){let n=[`[\u7EB8\u827A\u666F\u89C2] ${e}`];for(let[r,o]of Object.entries(t))o!==void 0&&(typeof o=="number"&&!Number.isInteger(o)?n.push(`${r}=${o.toFixed(2)}`):n.push(`${r}=${String(o)}`));let s=n.join(" ");i==="error"?console.error(s):i==="warn"?console.warn(s):console.log(s)}var on={info:(i,e)=>wu("info",i,e),warn:(i,e)=>wu("warn",i,e),error:(i,e)=>wu("error",i,e)};var Sp=[[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[783.99,.5],[523.25,.75],[587.33,.25],[659.25,1.5],[0,.5],[698.46,.5],[698.46,.5],[698.46,.75],[698.46,.25],[698.46,.5],[659.25,.5],[659.25,.5],[659.25,.25],[659.25,.25],[659.25,.5],[587.33,.5],[587.33,.5],[659.25,.5],[587.33,1],[783.99,1]];function Rp(){let i=null,e=null,t=null,n=null,s=null,r=null,o=null,a=null,l=0,c={unlocked:!1,enabled:!1,masterVol:.72,musicVol:.65,ambientVol:.55,sfxVol:.8};function h(){if(i)return!0;let m=window.AudioContext||window.webkitAudioContext;if(!m)return on.warn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Audio API"),!1;i=new m,e=i.createGain(),t=i.createGain(),n=i.createGain(),s=i.createGain(),r=i.createAnalyser(),r.fftSize=256,e.gain.value=0,t.gain.value=c.musicVol,n.gain.value=c.ambientVol,s.gain.value=c.sfxVol,t.connect(e),n.connect(e),s.connect(e),e.connect(r),r.connect(i.destination);let b=i.sampleRate*2;o=i.createBuffer(1,b,i.sampleRate);let T=o.getChannelData(0);for(let w=0;w<b;w++)T[w]=Math.random()*2-1;return u(),f(),c.unlocked=!0,on.info("\u7A7A\u95F4\u97F3\u666F\u5F15\u64CE\u5DF2\u521D\u59CB\u5316",{sampleRate:i.sampleRate}),!0}function u(){let m=i.createBufferSource();m.buffer=o,m.loop=!0;let b=i.createBiquadFilter();b.type="bandpass",b.frequency.value=340,b.Q.value=.85;let T=i.createOscillator(),w=i.createGain();T.frequency.value=.14,w.gain.value=180,T.connect(w),w.connect(b.frequency);let S=i.createGain();S.gain.value=.14,m.connect(b),b.connect(S),S.connect(n),m.start(),T.start()}function d(m,b=.8,T=0,w=.22){if(!i||!c.enabled||m<=0)return;let S=i.currentTime,M=i.createOscillator(),v=i.createOscillator(),L=i.createGain(),k=i.createStereoPanner();M.type="sine",M.frequency.setValueAtTime(m,S),v.type="triangle",v.frequency.setValueAtTime(m*2,S);let z=i.createGain();z.gain.value=.22,L.gain.setValueAtTime(1e-4,S),L.gain.exponentialRampToValueAtTime(w,S+.015),L.gain.exponentialRampToValueAtTime(1e-4,S+b),k.pan.value=$e(T,-.85,.85),M.connect(L),v.connect(z),z.connect(L),L.connect(k),k.connect(t),M.start(S),v.start(S),M.stop(S+b+.05),v.stop(S+b+.05)}function f(){let m=()=>{if(!i)return;let[b,T]=Sp[l%Sp.length];l++,c.enabled&&b>0&&d(b,T*.82,0,.16),a=window.setTimeout(m,T*380)};m()}function g(){if(!h()||!c.enabled)return;let m=i.currentTime,b=i.createBufferSource();b.buffer=o;let T=i.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(1600,m),T.frequency.exponentialRampToValueAtTime(750,m+.24),T.Q.value=1.6;let w=i.createGain();w.gain.setValueAtTime(.001,m),w.gain.linearRampToValueAtTime(.22,m+.05),w.gain.exponentialRampToValueAtTime(.001,m+.28),b.connect(T),T.connect(w),w.connect(s),b.start(m),b.stop(m+.3)}function _(){if(!h()||!c.enabled)return;let m=i.currentTime;for(let b of[0,.36])for(let T of[392,493.88,587.33]){let w=i.createOscillator(),S=i.createGain();w.type="triangle",w.frequency.setValueAtTime(T,m+b),S.gain.setValueAtTime(.001,m+b),S.gain.linearRampToValueAtTime(.085,m+b+.04),S.gain.exponentialRampToValueAtTime(.001,m+b+.32),w.connect(S),S.connect(s),w.start(m+b),w.stop(m+b+.35)}}function y(){!h()||!c.enabled||[1046.5,1318.5,1567.98].forEach((m,b)=>{window.setTimeout(()=>d(m,.6,(b-1)*.35,.14),b*95)})}function p(){if(!i)return;let m=i.currentTime,b=c.enabled?c.masterVol:0;e.gain.cancelScheduledValues(m),e.gain.setTargetAtTime(b,m,.08),t.gain.setTargetAtTime(c.musicVol,m,.06),n.gain.setTargetAtTime(c.ambientVol,m,.06),s.gain.setTargetAtTime(c.sfxVol,m,.06)}function E(m){if(!i||!c.enabled)return;let b=$e(1.15-(m-5)/26,.45,1);t.gain.setTargetAtTime(c.musicVol*b,i.currentTime,.12)}function x(m,b){if(!m)return;let T=m.getContext("2d"),w=m.width,S=m.height;T.clearRect(0,0,w,S),T.strokeStyle="rgba(130, 108, 82, 0.25)",T.lineWidth=1,T.beginPath(),T.moveTo(0,S/2),T.lineTo(w,S/2),T.stroke();let M=(L,k,z,G)=>{T.strokeStyle=L,T.lineWidth=1.6,T.beginPath();let $=48;for(let U=0;U<=$;U++){let le=U/$,J=le*w,se=Math.sin(le*Math.PI),ge=Math.sin(le*Math.PI*G+b*3.2+z)*se*k;if(r&&c.enabled){let we=new Uint8Array(r.frequencyBinCount);r.getByteTimeDomainData(we);let Pe=Math.floor(le*(we.length-1)),F=(we[Pe]-128)/128;ge=ge*.4+F*S*.42*se}let ce=S/2+ge;U===0?T.moveTo(J,ce):T.lineTo(J,ce)}T.stroke()},v=c.enabled?S*.28*c.masterVol:S*.04;M("#D9A04B",v,0,5.2),M("#3D6A53",v*.65,1.4,7.6)}return{state:c,async toggle(m){let b=m!==void 0?m:!c.enabled;if(c.enabled=b,b&&h()){if(i.state==="suspended")try{await i.resume()}catch{}d(783.99,.55,0,.14)}return p(),on.info("\u5207\u6362\u7A7A\u95F4\u97F3\u6548\u5F00\u5173",{enabled:c.enabled}),c.enabled},setVolumes({master:m,music:b,ambient:T,sfx:w}){m!==void 0&&(c.masterVol=$e(m,0,1)),b!==void 0&&(c.musicVol=$e(b,0,1)),T!==void 0&&(c.ambientVol=$e(T,0,1)),w!==void 0&&(c.sfxVol=$e(w,0,1)),p()},playPaperRustle:g,playTrainWhistle:_,playBellBurst:y,playClockworkMorph(m=!0){if(!h()||!c.enabled)return;let b=i.currentTime;for(let v=0;v<8;v++){let L=i.createOscillator(),k=i.createGain(),z=b+v*.085,G=m?420+v*55:860-v*55;L.type="triangle",L.frequency.setValueAtTime(G,z),L.frequency.exponentialRampToValueAtTime(G*.55,z+.045),k.gain.setValueAtTime(.001,z),k.gain.linearRampToValueAtTime(.11,z+.006),k.gain.exponentialRampToValueAtTime(.001,z+.055),L.connect(k),k.connect(s),L.start(z),L.stop(z+.065)}let T=i.createBufferSource();T.buffer=o;let w=i.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(m?1100:1800,b+.15),w.frequency.exponentialRampToValueAtTime(m?2400:750,b+1.15),w.Q.value=1.6;let S=i.createGain();S.gain.setValueAtTime(.001,b+.12),S.gain.linearRampToValueAtTime(.16,b+.36),S.gain.exponentialRampToValueAtTime(.001,b+1.35),T.connect(w),w.connect(S),S.connect(s),T.start(b+.12),T.stop(b+1.4),(m?[392,493.88,587.33,783.99]:[523.25,659.25,783.99]).forEach((v,L)=>{window.setTimeout(()=>d(v,1.15,(L-1.5)*.22,.13),520+L*90)})},playMusicChord(){!h()||!c.enabled||[523.25,659.25,783.99,1046.5].forEach((m,b)=>{window.setTimeout(()=>d(m,1.1,(b-1.5)*.25,.15),b*110)})},playCelestialMorph(m=!0){if(!h()||!c.enabled)return;(m?[523.25,659.25,783.99,987.77,1318.5,1567.98]:[1318.5,987.77,783.99,659.25,523.25]).forEach((T,w)=>{window.setTimeout(()=>d(T,1.35,(w-2.5)*.2,.12),w*95)})},updateSpatial:E,drawWaveform:x,dispose(){a&&clearTimeout(a),i&&i.close().catch(()=>{})}}}function bo(i){let e=i;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}function wo(i){let e=i;for(;e;){if(e.userData&&e.userData.clipIgnore)return!0;e=e.parent}return!1}function Ap(i,e=64,t=[]){let n=i.geometry;if(!n||!n.attributes||!n.attributes.position)return t;let s=n.attributes.position,r=s.count;if(r===0)return t;let o=Math.max(1,Math.floor(r/e)),a=new H;for(let l=0;l<r;l+=o)a.fromBufferAttribute(s,l).applyMatrix4(i.matrixWorld),t.push(a.clone());return t}function gv(i,e=.04){let t=new wn,n=new wn,s=!1;return i.traverse(r=>{!r.isMesh||!bo(r)||wo(r)||r.material&&r.material.transparent&&r.material.opacity<.35||r.geometry&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),n.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld),n.isEmpty()||(t.union(n),s=!0))}),!s||t.isEmpty()||e>0&&(t.expandByVector(new H(-e,-e*.5,-e)),t.min.x>=t.max.x||t.min.y>=t.max.y||t.min.z>=t.max.z)?null:t}function yv(i,e){let t=Math.min(i.max.x,e.max.x)-Math.max(i.min.x,e.min.x),n=Math.min(i.max.y,e.max.y)-Math.max(i.min.y,e.min.y),s=Math.min(i.max.z,e.max.z)-Math.max(i.min.z,e.min.z);if(t<=0||n<=0||s<=0)return null;let r=Math.min(t,n,s),o=new H((Math.max(i.min.x,e.min.x)+Math.min(i.max.x,e.max.x))*.5,(Math.max(i.min.y,e.min.y)+Math.min(i.max.y,e.max.y))*.5,(Math.max(i.min.z,e.min.z)+Math.min(i.max.z,e.max.z))*.5);return{depth:r,overlap:[t,n,s],center:o}}function Is(i,e){if(!e)return{visibleInCamera:!0,ndc:null};let t=i.clone().project(e);return{visibleInCamera:t.z>=-1&&t.z<=1&&Math.abs(t.x)<=1.02&&Math.abs(t.y)<=1.02,ndc:[Number(t.x.toFixed(3)),Number(t.y.toFixed(3)),Number(t.z.toFixed(3))]}}function Pp(i){let{bookRoot:e,leftPageSurface:t,rightPageSurface:n,spineCenterGroup:s,fxRoot:r,bookAngleDeg:o,bookHalfW:a,bookDepth:l,camera:c=null,label:h=`angle=${o}`,backTol:u=.05,overflowTol:d=.08,overlapTol:f=.14,checkSolidOverlap:g=!0}=i;e.updateMatrixWorld(!0),r&&r.updateMatrixWorld(!0);let _=t.matrixWorld.clone().invert(),y=n.matrixWorld.clone().invert(),p=[],E=(T,w,S)=>{let M=T.get(w);(!M||S.depth>M.depth)&&T.set(w,S)},x=new Map,m=new Map;if(o<=5){let T=[{tag:"left-content",node:t},{tag:"right-content",node:n},{tag:"spine-content",node:s}];for(let w of T)w.node&&w.node.traverse(S=>{if(!(!S.isMesh||wo(S))&&bo(S)){let M=new H;S.getWorldPosition(M),p.push({kind:"closed-leak",label:h,subject:S.name||w.tag,target:"closed-cover",depth:1,worldPos:[M.x,M.y,M.z],...Is(M,c),message:`0\xB0 \u5408\u62E2\u6001\u4E0B\u4ECD\u5B58\u5728\u53EF\u89C1\u5185\u90E8\u7F51\u683C ${S.name||w.tag}`})}});return p}let b=(T,w)=>{let S=w==="left"?_:y;T.traverse(M=>{if(!M.isMesh||!bo(M)||wo(M))return;let v=Cp(M)||`${w}-mesh`,L=Ap(M,48);for(let k of L){let z=k.clone().applyMatrix4(S);if(z.y<-u){let G=-z.y,$=Is(k,c);E(x,`${w}:${v}`,{kind:"book-back",label:h,subject:v,target:`${w}-book-back`,depth:G,worldPos:[k.x,k.y,k.z],...$,message:`${v} \u7A7F\u51FA${w==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u80CC\u9762 depth=${G.toFixed(3)}`})}if(o>=165){let G=Math.abs(z.x)-(a+d),$=Math.abs(z.z)-(l*.5+d),U=Math.max(G,$);if(U>0){let le=Is(k,c);E(m,`${w}:${v}`,{kind:"page-overflow",label:h,subject:v,target:`${w}-page-edge`,depth:U,worldPos:[k.x,k.y,k.z],...le,message:`${v} \u6EA2\u51FA${w==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u8FB9\u7F18 over=${U.toFixed(3)}`})}}else{let G=w==="left"?z.x-.18:-.18-z.x;if(G>d){let $=Is(k,c);E(x,`${w}-cross:${v}`,{kind:"vfold-clip",label:h,subject:v,target:`${w==="left"?"right":"left"}-page-plane`,depth:G,worldPos:[k.x,k.y,k.z],...$,message:`${v} \u7FFB\u4E66\u65F6\u8D8A\u8FC7\u4E66\u810A\u4E2D\u7F1D cross=${G.toFixed(3)}`})}}}})};b(t,"left"),b(n,"right"),s&&o>=25&&s.traverse(T=>{if(!T.isMesh||!bo(T)||wo(T))return;let w=Cp(T)||"vfold-tree",S=Ap(T,36);for(let M of S){let v=M.clone().applyMatrix4(_),L=M.clone().applyMatrix4(y);if(v.x<-.12&&v.y<-.14){let k=-v.y;E(x,`vfold-l:${w}`,{kind:"vfold-clip",label:h,subject:w,target:"left-page-back",depth:k,worldPos:[M.x,M.y,M.z],...Is(M,c),message:`${w} \u7A7F\u5165\u5DE6\u4E66\u9875\u80CC\u9762 depth=${k.toFixed(3)}`})}if(L.x>.12&&L.y<-.14){let k=-L.y;E(x,`vfold-r:${w}`,{kind:"vfold-clip",label:h,subject:w,target:"right-page-back",depth:k,worldPos:[M.x,M.y,M.z],...Is(M,c),message:`${w} \u7A7F\u5165\u53F3\u4E66\u9875\u80CC\u9762 depth=${k.toFixed(3)}`})}}});for(let T of x.values())p.push(T);for(let T of m.values())p.push(T);if(g&&o>=165){let T=[],w=new Set,S=M=>{M&&M.traverse(v=>{if(!v.userData||!v.userData.clipEntity||w.has(v)||!bo(v)||wo(v))return;w.add(v);let L=gv(v,Number(v.userData.clipShrink??.05));L&&T.push({name:v.userData.clipEntity,category:v.userData.clipCategory||"solid",allowWith:v.userData.clipAllowWith||[],box:L})})};S(t),S(n),S(s),S(r);for(let M=0;M<T.length;M++)for(let v=M+1;v<T.length;v++){let L=T[M],k=T[v];if(_v(L,k))continue;let z=yv(L.box,k.box);if(!z||z.depth<f)continue;let G=Is(z.center,c);p.push({kind:"solid-overlap",label:h,subject:L.name,target:k.name,depth:z.depth,overlap:z.overlap.map($=>Number($.toFixed(3))),worldPos:[z.center.x,z.center.y,z.center.z],...G,message:`\u5B9E\u4F53\u7A7F\u6A21 ${L.name} <-> ${k.name} depth=${z.depth.toFixed(3)}`})}}return p}function Cp(i){let e=i;for(;e;){if(e.userData&&e.userData.clipEntity)return e.userData.clipEntity;e=e.parent}return null}function _v(i,e){return!!(i.name===e.name||i.allowWith.includes(e.name)||e.allowWith.includes(i.name)||i.allowWith.includes(e.category)||e.allowWith.includes(i.category)||i.category==="train"&&e.category==="train"||i.category==="pine"&&e.category==="pine"||i.category==="plaza"&&e.category==="plaza")}function Ip(i){let e=new Ae;e.name="clipping-debug-markers",e.userData.clipIgnore=!0,i.add(e);let t=new st(.22,12,12),n=new xt({color:16722731,transparent:!0,opacity:.82,depthTest:!1});return{show(s){this.clear();for(let r of s){let o=new C(t,n);o.position.set(r.worldPos[0],r.worldPos[1],r.worldPos[2]),o.renderOrder=999,e.add(o)}},clear(){for(;e.children.length>0;)e.remove(e.children[0])}}}var Lp={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',sliders:'<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>',orbit:'<path d="M4.5 12a7.5 3.6 0 1 0 15 0a7.5 3.6 0 1 0 -15 0"/><path d="M12 4.5a7.5 7.5 0 0 1 6.7 4.2"/><path d="M16.2 8.7h2.7V6"/>',map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',soundOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 5.2L12 7.2l2.5-2M9.5 18.8L12 16.8l2.5 2"/>',book:'<path d="M12 6.5c-2.2-1.6-5.2-2-8-1.5v12.5c2.8-.5 5.8-.1 8 1.5 2.2-1.6 5.2-2 8-1.5V5c-2.8-.5-5.8-.1-8 1.5z"/><path d="M12 6.5V19"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',moon:'<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a5.8 5.8 0 0 0 10 10z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 4.2 1.8c-.9.7-1.8 1.2-1.8 2.4"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',scissors:'<circle cx="6.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="16.5" r="2.5"/><path d="M8.6 9L19 16.5M8.6 15L19 7.5"/>',play:'<path d="M7.5 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.8" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/>',prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',layers:'<path d="M12 4l8 4.2-8 4.3-8-4.3z"/><path d="M4 12.2l8 4.2 8-4.2"/><path d="M4 16.2l8 4.2 8-4.2"/>',pin:'<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',spark:'<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8z"/>',whistle:'<path d="M4 14.5a5 5 0 1 1 8.5 3.6H4z"/><path d="M12.5 12H20l-2-3h-5.5"/><path d="M16 5.5v2M19.5 6.5l-1.3 1.3"/>',compass:'<circle cx="12" cy="12" r="9"/><polygon points="12,6 14.4,12 12,18 9.6,12" fill="currentColor" stroke="none" opacity="0.22"/><path d="M12 6l2.4 6L12 18l-2.4-6z"/>'};function pt(i){return`<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${Lp[i]||Lp.spark}</svg></span>`}function Dp(i){i.innerHTML=`
    <div class="app-shell">
      <!-- \u9876\u90E8\u5BFC\u822A\u680F (56px) -->
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn mobile-only" id="btn-left-drawer" aria-label="\u6253\u5F00\u624B\u4F5C\u5BFC\u89C8">
            ${pt("menu")}
          </button>
          <div class="brand">
            <span class="brand-mark" aria-hidden="true">${pt("book")}</span>
            <span class="brand-title">\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2</span>
          </div>
          <span class="status-pill" id="mode-badge">\u81EA\u7531\u73AF\u7ED5</span>
        </div>

        <div class="topbar-right">
          <button type="button" class="pill-btn" id="btn-toggle-theme" title="\u5E73\u6ED1\u8F6C\u6362\u573A\u666F\u98CE\u683C\uFF08\u5FEB\u6377\u952E T\uFF09">
            ${pt("spark")}
            <span class="pill-label">\u84B8\u6C7D\u670B\u514B</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-book" title="\u7FFB\u5F00\u6216\u5408\u4E0A\u7ACB\u4F53\u4E66">
            ${pt("book")}
            <span class="pill-label">\u5408\u4E0A\u7ACB\u4F53\u4E66</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-daynight" title="\u4E00\u952E\u5207\u6362\u663C\u591C\u6C1B\u56F4">
            ${pt("moon")}
            <span class="pill-label">\u96EA\u591C\u6A21\u5F0F</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-audio" title="\u5F00\u542F\u6216\u5173\u95ED\u7A7A\u95F4\u97F3\u6548">
            ${pt("soundOff")}
            <span class="pill-label">\u97F3\u6548\u5173\u95ED</span>
          </button>
          <button type="button" class="icon-btn" id="btn-help" title="\u64CD\u4F5C\u6307\u5357" aria-label="\u64CD\u4F5C\u6307\u5357">
            ${pt("help")}
          </button>
          <button type="button" class="icon-btn mobile-only" id="btn-right-drawer" aria-label="\u6253\u5F00\u63A7\u5236\u9762\u677F">
            ${pt("sliders")}
          </button>
        </div>
      </header>

      <div class="workspace">
        <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>

        <!-- \u5DE6\u4FA7\u624B\u4F5C\u5BFC\u89C8\u680F (248px) -->
        <aside class="sidebar-left" id="sidebar-left" aria-label="\u624B\u4F5C\u5BFC\u89C8">
          <div class="drawer-head mobile-only">
            <span class="panel-heading">\u624B\u4F5C\u5BFC\u89C8</span>
            <button type="button" class="icon-btn" id="btn-close-left" aria-label="\u5173\u95ED\u5BFC\u89C8">${pt("close")}</button>
          </div>

          <section class="nav-section">
            <h2 class="section-label">\u6838\u5FC3\u6A21\u5F0F</h2>
            <nav class="mode-list" aria-label="\u4E3B\u5BFC\u822A\u6A21\u5F0F">
              <button type="button" class="mode-item is-active" data-nav="overview">
                ${pt("orbit")}
                <span>\u7FFB\u5F00\u5168\u666F</span>
              </button>
              <button type="button" class="mode-item" data-nav="tour">
                ${pt("map")}
                <span>\u7EB8\u827A\u6F2B\u6E38</span>
              </button>
              <button type="button" class="mode-item" data-nav="sounds">
                ${pt("sound")}
                <span>\u624B\u5DE5\u4F5C\u574A\u58F0\u6548</span>
              </button>
              <button type="button" class="mode-item" data-nav="weather">
                ${pt("snow")}
                <span>\u526A\u7EB8\u5929\u6C14</span>
              </button>
            </nav>
          </section>

          <section class="nav-section">
            <h2 class="section-label">\u5730\u6807\u901F\u89C8</h2>
            <ul class="landmark-list" id="landmark-list">
              ${En.map(r=>`
                <li>
                  <button type="button" class="landmark-item" data-landmark="${r.id}">
                    <span class="landmark-code">${r.code}</span>
                    <span class="landmark-name">${r.shortName}</span>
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
              <button type="button" class="mini-btn" id="btn-tour-prev" aria-label="\u4E0A\u4E00\u7AD9">${pt("prev")}</button>
              <button type="button" class="mini-btn" id="btn-tour-play" aria-label="\u81EA\u52A8\u64AD\u653E/\u6682\u505C">${pt("pause")}</button>
              <span class="tour-status" id="tour-status">01 / 06 \xB7 \u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811</span>
              <button type="button" class="mini-btn" id="btn-tour-next" aria-label="\u4E0B\u4E00\u7AD9">${pt("next")}</button>
              <button type="button" class="mini-btn" id="btn-tour-exit" aria-label="\u9000\u51FA\u6F2B\u6E38">${pt("close")}</button>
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
              <button type="button" class="hud-btn" id="btn-zoom-in" title="\u653E\u5927\u89C6\u89D2" aria-label="\u653E\u5927">${pt("plus")}</button>
              <span class="hud-zoom-val" id="hud-zoom">1.8x</span>
              <button type="button" class="hud-btn" id="btn-zoom-out" title="\u7F29\u5C0F\u89C6\u89D2" aria-label="\u7F29\u5C0F">${pt("minus")}</button>
              <button type="button" class="hud-btn" id="btn-reset-view" title="\u590D\u4F4D\u5168\u666F\u89C6\u89D2" aria-label="\u590D\u4F4D\u89C6\u89D2">${pt("reset")}</button>
            </div>

            <!-- \u6298\u7EB8\u5C55\u5F00\u5F0F\u4FE1\u606F\u5361\uFF08Sheet [07/10]\uFF0C\u5DE6\u53F3\u81EA\u52A8\u53CD\u5411\u505C\u9760\u907F\u514D\u906E\u6321\u76EE\u6807\uFF09 -->
            <article class="story-card" id="story-card" hidden aria-live="polite">
              <span class="card-tape" aria-hidden="true"></span>
              <button type="button" class="card-close" id="btn-card-close" aria-label="\u5173\u95ED\u6545\u4E8B\u5361">${pt("close")}</button>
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
                  ${pt("spark")}
                  <span id="card-action-label">\u594F\u54CD\u516B\u97F3\u76D2</span>
                </button>
                <button type="button" class="secondary-btn" id="btn-card-sound" title="\u8BD5\u542C\u5730\u6807\u7A7A\u95F4\u97F3\u6548">
                  ${pt("sound")}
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
                ${pt("orbit")}
                <span>\u73AF\u7ED5</span>
              </button>
              <button type="button" class="dock-btn" id="btn-replay-open" title="\u4ECE 0\xB0 \u91CD\u64AD\u7ACB\u4F53\u4E66\u5F39\u51FA\u52A8\u753B">
                ${pt("book")}
                <span>\u91CD\u64AD\u7FFB\u4E66</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-home" title="\u56DE\u5230\u5168\u666F\u4E3B\u9875">
                ${pt("home")}
                <span>\u5168\u666F</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-blueprint" title="\u6298\u75D5\u88C1\u5207\u84DD\u56FE" aria-pressed="false">
                ${pt("scissors")}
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
            <button type="button" class="icon-btn" id="btn-close-right" aria-label="\u5173\u95ED\u63A7\u5236\u9762\u677F">${pt("close")}</button>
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
                  ${pt("pause")}
                  <span>\u6682\u505C\u673A\u5173</span>
                </button>
                <button type="button" class="crimson-btn is-full" id="btn-train-whistle">
                  ${pt("whistle")}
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
          <button type="button" class="icon-btn" id="btn-help-close" aria-label="\u5173\u95ED\u6307\u5357">${pt("close")}</button>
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
  `;let e=i.querySelector("#exploded-label-layer"),t=fn.map(r=>{let o=document.createElement("span");return o.className="layer-tag",o.textContent=r.name,o.hidden=!0,e.appendChild(o),{layer:r,el:o}}),n=r=>i.querySelector(r),s=null;return{el:{viewport:n("#viewport-frame"),canvas:n("#scene-canvas"),waveform:n("#waveform-canvas"),modeBadge:n("#mode-badge"),sidebarLeft:n("#sidebar-left"),sidebarRight:n("#sidebar-right"),drawerBackdrop:n("#drawer-backdrop"),btnLeftDrawer:n("#btn-left-drawer"),btnRightDrawer:n("#btn-right-drawer"),btnCloseLeft:n("#btn-close-left"),btnCloseRight:n("#btn-close-right"),btnToggleBook:n("#btn-toggle-book"),btnToggleTheme:n("#btn-toggle-theme"),btnToggleDayNight:n("#btn-toggle-daynight"),themeButtons:Array.from(i.querySelectorAll("[data-theme-btn]")),themePhaseTag:n("#theme-phase-tag"),sliderThemeMorph:n("#slider-theme-morph"),valThemeMorph:n("#val-theme-morph"),btnToggleAudio:n("#btn-toggle-audio"),btnHelp:n("#btn-help"),btnHelpClose:n("#btn-help-close"),helpModal:n("#help-modal"),navButtons:Array.from(i.querySelectorAll("[data-nav]")),landmarkButtons:Array.from(i.querySelectorAll(".landmark-item")),tourBar:n("#tour-bar"),tourStatus:n("#tour-status"),btnTourPrev:n("#btn-tour-prev"),btnTourPlay:n("#btn-tour-play"),btnTourNext:n("#btn-tour-next"),btnTourExit:n("#btn-tour-exit"),btnCompass:n("#btn-compass"),compassNeedle:n("#compass-needle"),hudPitch:n("#hud-pitch"),hudZoom:n("#hud-zoom"),btnZoomIn:n("#btn-zoom-in"),btnZoomOut:n("#btn-zoom-out"),btnResetView:n("#btn-reset-view"),storyCard:n("#story-card"),cardCode:n("#card-code"),cardCategory:n("#card-category"),cardTitle:n("#card-title"),cardIllustration:n("#card-illustration"),cardStory:n("#card-story"),cardCraft:n("#card-craft"),btnCardClose:n("#btn-card-close"),btnCardAction:n("#btn-card-action"),cardActionLabel:n("#card-action-label"),btnCardSound:n("#btn-card-sound"),btnAutoOrbit:n("#btn-auto-orbit"),btnReplayOpen:n("#btn-replay-open"),btnDockHome:n("#btn-dock-home"),btnDockBlueprint:n("#btn-dock-blueprint"),sliderTime:n("#slider-time"),timeReadout:n("#time-readout"),timeMarks:Array.from(i.querySelectorAll(".time-mark")),bookPhaseTag:n("#book-phase-tag"),sliderBookAngle:n("#slider-book-angle"),valBookAngle:n("#val-book-angle"),chkExploded:n("#chk-exploded"),sliderExploded:n("#slider-exploded"),valExploded:n("#val-exploded"),chkBlueprint:n("#chk-blueprint"),sliderZoom:n("#slider-zoom"),valZoom:n("#val-zoom"),sliderDof:n("#slider-dof"),valDof:n("#val-dof"),sliderRpm:n("#slider-rpm"),valRpm:n("#val-rpm"),btnKineticsPlay:n("#btn-kinetics-play"),btnTrainWhistle:n("#btn-train-whistle"),chkSnow:n("#chk-snow"),chkConfetti:n("#chk-confetti"),sliderSnowDensity:n("#slider-snow-density"),valSnowDensity:n("#val-snow-density"),sliderWind:n("#slider-wind"),valWind:n("#val-wind"),chkAudioNodes:n("#chk-audio-nodes"),sliderVolMaster:n("#slider-vol-master"),valVolMaster:n("#val-vol-master"),sliderVolMusic:n("#slider-vol-music"),valVolMusic:n("#val-vol-music"),sliderVolAmbient:n("#slider-vol-ambient"),valVolAmbient:n("#val-vol-ambient"),sliderVolSfx:n("#slider-vol-sfx"),valVolSfx:n("#val-vol-sfx"),sectionWeather:n("#section-weather"),sectionAudio:n("#section-audio"),explodedLabelEls:t,toast:n("#toast")},showToast(r){let o=n("#toast");o.textContent=r,o.hidden=!1,o.classList.add("is-visible"),clearTimeout(s),s=window.setTimeout(()=>{o.classList.remove("is-visible"),window.setTimeout(()=>{o.hidden=!0},220)},2400)},syncTimeUI(r){let o=kh(r);n("#slider-time").value=String(r),n("#time-readout").textContent=`${Hf(r)} \xB7 ${o.label}`,i.querySelectorAll(".time-mark").forEach(h=>{let u=Number(h.dataset.hour);h.classList.toggle("is-active",kh(u).key===o.key)});let a=o.key==="night",l=n(".app-shell");l&&(l.dataset.theme=a?"night":"day");let c=n("#btn-toggle-daynight");c.innerHTML=`${pt(a?"sun":"moon")}<span class="pill-label">${a?"\u56DE\u5230\u5348\u540E":"\u96EA\u591C\u6A21\u5F0F"}</span>`},syncBookUI(r){let o=Math.round(r),a=Nf(o);n("#slider-book-angle").value=String(o),n("#val-book-angle").textContent=`${o}\xB0`,n("#book-phase-tag").textContent=a.label;let l=n("#btn-toggle-book"),c=o<30;l.innerHTML=`${pt("book")}<span class="pill-label">${c?"\u7FFB\u5F00\u7ACB\u4F53\u4E66":"\u5408\u4E0A\u7ACB\u4F53\u4E66"}</span>`},syncAudioUI(r){let o=n("#btn-toggle-audio");o.classList.toggle("is-active",r),o.innerHTML=`${pt(r?"sound":"soundOff")}<span class="pill-label">${r?"\u97F3\u6548\u5F00\u542F":"\u97F3\u6548\u5173\u95ED"}</span>`},syncThemeUI(r,o,a="papercraft"){let l=Math.round(Math.max(0,Math.min(1,r))*100),c=a==="steampunk"&&r>=.5,h=a==="constellation"&&r>=.5,u=h?"constellation":c?"steampunk":"papercraft",d=n(".app-shell");d&&(d.dataset.style=u),n("#slider-theme-morph").value=String(l),n("#val-theme-morph").textContent=`${l}%`,n("#theme-phase-tag").textContent=o||(h?"\u661F\u7A7A\u661F\u5EA7":c?"\u84B8\u6C7D\u670B\u514B":"\u7AE5\u8BDD\u7EB8\u827A"),i.querySelectorAll("[data-theme-btn]").forEach(g=>{g.classList.toggle("is-active",g.dataset.themeBtn===u)});let f=n("#btn-toggle-theme");if(f){f.classList.toggle("is-active",c||h);let g=h?"\u8FD8\u539F\u7EB8\u827A":c?"\u661F\u7A7A\u661F\u5EA7":"\u84B8\u6C7D\u670B\u514B";f.innerHTML=`${pt("spark")}<span class="pill-label">${g}</span>`}},openStoryCard(r,o){if(!r){n("#story-card").hidden=!0;return}n("#card-code").textContent=r.code,n("#card-category").textContent=r.category,n("#card-title").textContent=r.name,n("#card-illustration").innerHTML=kf(r.id),n("#card-story").textContent=r.story,n("#card-craft").textContent=r.craftNote,n("#card-action-label").textContent=r.actionLabel;let a=n("#story-card");a.classList.toggle("dock-left",o>=.5),a.classList.toggle("dock-right",o<.5),a.hidden=!1,a.classList.remove("is-unfolding"),a.offsetWidth,a.classList.add("is-unfolding")},syncCameraHud(r,o,a){let l=Fh(r);n("#compass-needle").style.transform=`rotate(${l.toFixed(1)}deg)`;let c=Math.round(90-Fh(o));n("#hud-pitch").textContent=`\u4EF0\u89D2 ${c}\xB0`;let h=`${a.toFixed(1)}x`;n("#hud-zoom").textContent=h,n("#val-zoom").textContent=h,n("#slider-zoom").value=a.toFixed(1)},setDrawer(r,o){let a=n("#sidebar-left"),l=n("#sidebar-right"),c=n("#drawer-backdrop");r==="left"?(a.classList.toggle("is-open",o),o&&l.classList.remove("is-open")):r==="right"?(l.classList.toggle("is-open",o),o&&a.classList.remove("is-open")):(a.classList.remove("is-open"),l.classList.remove("is-open")),c.hidden=!(a.classList.contains("is-open")||l.classList.contains("is-open"))}}}var xv=34,Tu=4.6,Su=24,Ru=new H(.4,11.4,21.8),Au=new H(0,1.35,.25),Ev=new H(2.8,15.2,26.8),vv=new H(0,2.9,0);async function Mv(){let i=document.getElementById("app");if(!i)return;let e=Dp(i),{el:t}=e,n=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent||"")||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),s=n?1:1.75,r=new Ea({canvas:t.canvas,antialias:!0,powerPreference:"default"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,s)),r.shadowMap.enabled=!0,r.shadowMap.type=n?Ya:yh,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0,r.toneMapping=po,r.toneMappingExposure=.94,r.outputColorSpace=Yt;let o=new Ms,a=new mr(r),l=new el,c=new C(new wt(18,18),new xt({color:16767382,side:Et}));c.position.set(0,12,6),c.lookAt(0,0,0);let h=new C(new wt(14,10),new xt({color:16759132,side:Et}));h.position.set(12,5,4),h.lookAt(0,0,0);let u=new C(new wt(14,12),new xt({color:3429762,side:Et}));u.position.set(-12,6,-6),u.lookAt(0,0,0),l.add(c,h,u);let d=a.fromScene(l,.04),f=new Ms;f.background=new xe(791590);let g=new C(new wt(18,14),new xt({color:16775922,side:Et}));g.position.set(10,11,10),g.lookAt(0,0,0);let _=new C(new wt(20,20),new xt({color:15397887,side:Et}));_.position.set(0,14,0),_.lookAt(0,0,0);let y=new C(new wt(16,12),new xt({color:9224959,side:Et}));y.position.set(-12,7,-8),y.lookAt(0,0,0);let p=new C(new wt(12,10),new xt({color:16770238,side:Et}));p.position.set(12,3,-4),p.lookAt(0,0,0),f.add(g,_,y,p);let E=a.fromScene(f,.035);o.environment=d.texture,o.environmentIntensity=.26;let x=new tn(36,16/9,.5,85);x.position.copy(Ru);let m=new Qa(x,t.canvas);m.target.copy(Au),m.enableDamping=!0,m.dampingFactor=.065,m.minDistance=Tu,m.maxDistance=xv,m.minPolarAngle=Cs.degToRad(15),m.maxPolarAngle=Cs.degToRad(70),m.autoRotateSpeed=.85,m.update();let b=[],T=Uf(),w=Ff(T,b),S=n?2:Math.min(8,r.capabilities.getMaxAnisotropy()||4),M=async()=>{if(window.location.protocol==="file:")return null;try{let te=await new tl().loadAsync("./assets/env/victorian_studio.hdr?v=23");te.mapping=Jr;let Ie=a.fromEquirectangular(te);return te.dispose(),Ie}catch(te){return on.warn("\u68DA\u62CD HDRI \u52A0\u8F7D\u5931\u8D25\uFF0C\u7EE7\u7EED\u4F7F\u7528\u7A0B\u5E8F\u5316\u73AF\u5883\u53CD\u5C04",{error:te?.message||String(te)}),null}},[v,L,k,z]=await Promise.all([tp("./assets/models/",S),np("./assets/models/",S),ip("./assets/models/",S,{isMobile:n}),M()]),G=z?z.texture:d.texture;z&&(o.environment=z.texture,d.dispose()),a.dispose();let $=te=>{let Ie=te>=.35?E.texture:G;o.environment!==Ie&&(o.environment=Ie)},U=vp(T,b,{leftPageSurface:w.leftPageSurface,rightPageSurface:w.rightPageSurface,spineCenterGroup:w.spineCenterGroup},v,L,k),le=Mp(o,T.softDotMap,{isMobile:n}),J=Tp(r,o,x),se=Rp();o.add(w.deskGroup),o.add(w.bookRoot),o.add(U.worldRoot),ls(w.deskGroup),J.setTiltShift(0);let ge=Ip(o),ce=(te=!0)=>{let Ie=Pp({bookRoot:w.bookRoot,leftPageSurface:w.leftPageSurface,rightPageSurface:w.rightPageSurface,spineCenterGroup:w.spineCenterGroup,fxRoot:U.worldRoot,bookAngleDeg:F,bookHalfW:Sr,bookDepth:hi,camera:x,label:`live angle=${F.toFixed(1)}`}),Xe=Ie.filter(dt=>dt.visibleInCamera);return te&&ge.show(Xe),{total:Ie.length,visible:Xe.length,findings:Xe}};window.__clippingKit={run:()=>ce(!1),highlight:()=>ce(!0),clear:()=>ge.clear()};let we=!1;t.canvas.addEventListener("webglcontextlost",te=>{te.preventDefault(),we=!0,on.warn("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u7B49\u5F85\u6D4F\u89C8\u5668\u6062\u590D"),e.showToast("\u56FE\u5F62\u6E32\u67D3\u4E0A\u4E0B\u6587\u6682\u65F6\u4E22\u5931\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u2026")}),t.canvas.addEventListener("webglcontextrestored",()=>{we=!1,on.info("WebGL \u4E0A\u4E0B\u6587\u5DF2\u6062\u590D\uFF0C\u91CD\u65B0\u7F16\u8BD1\u7740\u8272\u5668"),r.compile(o,x),e.showToast("\u753B\u9762\u5DF2\u6062\u590D")}),window.__perfStats=()=>({calls:r.info.render.calls,triangles:r.info.render.triangles,programs:r.info.programs?r.info.programs.length:0,geometries:r.info.memory.geometries,textures:r.info.memory.textures,contextLost:we});let Pe=14.2,F=52,pe={active:!0,from:52,to:180,t:0,dur:1.45},I=null,A=null,O=!1,W=!1,q=!0,Y=0,V=0,Z={x:0,y:0},D=le.applyHour(Pe,U,U.state.steampunkProgress,U.state.constellationProgress),ue=w.updateOpenAngle(F);U.state.openAngleDeg=F,U.setSteampunkPrewarmVisible(!0),r.compile(o,x),U.setSteampunkPrewarmVisible(!1),e.syncTimeUI(Pe),e.syncBookUI(180),e.syncThemeUI(0,cl(0),"papercraft");function K(){let te=x.position.distanceTo(m.target);return 1+$e((Su-te)/(Su-Tu),0,1)*9}function _e(te){let Xe=($e(te,1,10)-1)/9,dt=Fe(Su,Tu,Xe),ot=new H().subVectors(x.position,m.target).normalize();x.position.copy(m.target).addScaledVector(ot,dt),m.update()}function ye(te,Ie,Xe=1.05){I={fromPos:x.position.clone(),toPos:new H(...te),fromTarget:m.target.clone(),toTarget:new H(...Ie),t:0,dur:Xe}}function Re(te,Ie=1.65){pe={active:!0,from:F,to:$e(te,0,180),t:0,dur:Ie},se.playPaperRustle(),on.info("\u64AD\u653E\u7ACB\u4F53\u4E66\u6298\u53E0\u52A8\u753B",{fromDeg:F,toDeg:te})}function Ce(te,Ie={}){let Xe=En.find(Bt=>Bt.id===te);if(!Xe)return;F<150&&Re(180,1.35),A=te,U.state.selectedLandmarkId=te;let dt=te==="train"?[U.getTrainPosition().x,.75,U.getTrainPosition().z]:[Xe.target[0],Xe.target[1]+U.getExplodedOffset(te==="tree"?"tree":te==="pond"?"terrain":"arch"),Xe.target[2]];if(!Ie.skipFly){let Bt=te==="train"?[dt[0]-4.2,3.8,dt[2]+5.2]:Xe.cameraPos;ye(Bt,dt,1)}let At=(new H(...Xe.hotspotPos).project(x).x+1)*.5;e.openStoryCard(Xe,At),se.playPaperRustle(),t.landmarkButtons.forEach(Bt=>Bt.classList.toggle("is-active",Bt.dataset.landmark===te)),t.modeBadge.textContent=`\u805A\u7126 \xB7 ${Xe.shortName}`,on.info("\u9009\u4E2D\u5730\u6807\u5E76\u5C55\u5F00\u6545\u4E8B\u5361",{landmarkId:te})}function P(){A=null,U.state.selectedLandmarkId=null,e.openStoryCard(null,0),t.landmarkButtons.forEach(te=>te.classList.remove("is-active")),W||(t.modeBadge.textContent=U.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5")}function R(){P(),j(),ye(Ru.toArray(),Au.toArray(),1.05),F<170&&Re(180,1.5),e.setDrawer("none",!1),on.info("\u590D\u4F4D\u81F3\u5168\u666F\u89C6\u89D2")}function X(){W=!0,q=!0,V=0,t.tourBar.hidden=!1,t.btnTourPlay.innerHTML=pt("pause"),t.modeBadge.textContent="\u7EB8\u827A\u6F2B\u6E38\u4E2D",ae(0),e.setDrawer("none",!1)}function j(){W=!1,t.tourBar.hidden=!0,t.modeBadge.textContent=U.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"}function ae(te){Y=(te%En.length+En.length)%En.length,V=0;let Ie=En[Y];t.tourStatus.textContent=`${Ie.code} / 0${En.length} \xB7 ${Ie.name}`,Ce(Ie.id)}function Q(te){Pe=$e(te,6,24),$(U.state.constellationProgress),D=le.applyHour(Pe,U,U.state.steampunkProgress,U.state.constellationProgress),r.toneMappingExposure=Fe(.94,1.06,Math.max(U.state.steampunkProgress,U.state.constellationProgress)),J.setBloomForNight(D),e.syncTimeUI(Pe)}J.setBloomForNight(D);function Se(te){if(te==="steampunk"&&!U.steampunkAvailable){e.showToast("\u84B8\u6C7D\u670B\u514B\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}if(te==="constellation"&&!U.constellationAvailable){e.showToast("\u661F\u7A7A\u661F\u5EA7\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}F<150&&Re(180,1.35),U.setTheme(te),te==="constellation"?(se.playCelestialMorph(!0),e.showToast("\u6B63\u5728\u70B9\u4EAE\u5341\u4E8C\u5BAB\u661F\u76D8\u4E0E\u94F6\u6CB3\uFF0C\u8FC7\u6E21\u81F3\u661F\u7A7A\u661F\u5EA7\u5947\u5883\u2026")):te==="steampunk"?(se.playClockworkMorph(!0),e.showToast("\u6B63\u5728\u542F\u52A8\u53D1\u6761\u673A\u68B0\uFF0C\u8FC7\u6E21\u81F3\u84B8\u6C7D\u670B\u514B\u573A\u666F\u2026")):(se.playCelestialMorph(!1),e.showToast("\u6B63\u5728\u6536\u8D77\u4E3B\u9898\u673A\u5173\uFF0C\u8FD8\u539F\u7AE5\u8BDD\u7EB8\u827A\u5723\u8BDE\u2026")),on.info("\u89E6\u53D1\u573A\u666F\u98CE\u683C\u8FC7\u6E21",{themeId:te})}function re(){let te=U.state.themeId;Se(te==="papercraft"?U.steampunkAvailable?"steampunk":"constellation":te==="steampunk"&&U.constellationAvailable?"constellation":"papercraft")}function me(te){let Ie=En.find(dt=>dt.id===te);if(!Ie)return;let Xe=U.triggerAction(Ie.actionKind);e.showToast(Xe),Ie.actionKind==="train-whistle"?se.playTrainWhistle():Ie.actionKind==="tree-music"?se.playMusicChord():Ie.actionKind==="market-cheer"||Ie.actionKind==="pond-twirl"?se.playBellBurst():se.playPaperRustle(),on.info("\u89E6\u53D1\u5730\u6807\u4E92\u52A8\u673A\u5173",{landmarkId:te,action:Ie.actionKind})}t.btnLeftDrawer.addEventListener("click",()=>e.setDrawer("left",!0)),t.btnRightDrawer.addEventListener("click",()=>e.setDrawer("right",!0)),t.btnCloseLeft.addEventListener("click",()=>e.setDrawer("left",!1)),t.btnCloseRight.addEventListener("click",()=>e.setDrawer("right",!1)),t.drawerBackdrop.addEventListener("click",()=>e.setDrawer("none",!1)),t.btnToggleTheme.addEventListener("click",re),t.themeButtons.forEach(te=>{te.addEventListener("click",()=>Se(te.dataset.themeBtn))}),t.sliderThemeMorph.addEventListener("input",te=>{let Ie=Number(te.target.value)/100,Xe=U.state.activeStyleId||"steampunk";Xe==="steampunk"&&!U.steampunkAvailable&&Ie>0||Xe==="constellation"&&!U.constellationAvailable&&Ie>0||(U.setThemeProgress(Ie,Xe),$(U.state.constellationProgress),D=le.applyHour(Pe,U,U.state.steampunkProgress,U.state.constellationProgress),r.toneMappingExposure=Fe(.94,1.06,Math.max(U.state.steampunkProgress,U.state.constellationProgress)),J.setBloomForNight(D),e.syncThemeUI(Ie,cl(Ie,Xe),U.state.themeId))}),t.btnToggleBook.addEventListener("click",()=>{let te=F<90?180:0;Re(te,1.55),te===0&&P()}),t.btnToggleDayNight.addEventListener("click",()=>{let te=Pe>=19?13.5:22;Q(te),on.info("\u4E00\u952E\u5207\u6362\u663C\u591C",{hour:te})}),t.btnToggleAudio.addEventListener("click",async()=>{let te=await se.toggle();e.syncAudioUI(te),e.showToast(te?"\u5DF2\u5F00\u542F\u7A7A\u95F4\u516B\u97F3\u76D2\u4E0E\u51AC\u65E5\u97F3\u666F":"\u5DF2\u9759\u97F3\u7A7A\u95F4\u97F3\u666F")}),t.btnHelp.addEventListener("click",()=>{t.helpModal.hidden=!1}),t.btnHelpClose.addEventListener("click",()=>{t.helpModal.hidden=!0}),t.helpModal.addEventListener("click",te=>{te.target===t.helpModal&&(t.helpModal.hidden=!0)}),t.navButtons.forEach(te=>{te.addEventListener("click",()=>{t.navButtons.forEach(Xe=>Xe.classList.remove("is-active")),te.classList.add("is-active");let Ie=te.dataset.nav;Ie==="overview"?R():Ie==="tour"?X():Ie==="sounds"?(U.state.showAudioNodes=!0,t.chkAudioNodes.checked=!0,se.toggle(!0).then(Xe=>e.syncAudioUI(Xe)),t.sectionAudio.scrollIntoView({behavior:"smooth",block:"center"}),e.setDrawer("right",!0),e.showToast("\u5DF2\u6FC0\u6D3B 3D \u7A7A\u95F4\u97F3\u6E90\u8109\u51B2\u5149\u5708")):Ie==="weather"&&(U.state.snowEnabled=!0,U.state.confettiMode=!U.state.confettiMode,t.chkSnow.checked=!0,t.chkConfetti.checked=U.state.confettiMode,t.sectionWeather.scrollIntoView({behavior:"smooth",block:"center"}),e.showToast(U.state.confettiMode?"\u5DF2\u5207\u6362\u4E3A\u526A\u7EB8\u5F69\u5C51\u6C1B\u56F4":"\u5DF2\u5207\u6362\u4E3A\u51AC\u65E5\u7ED2\u96EA\u6C1B\u56F4"))})}),t.landmarkButtons.forEach(te=>{te.addEventListener("click",()=>{Ce(te.dataset.landmark),e.setDrawer("none",!1)})}),t.btnTourPrev.addEventListener("click",()=>ae(Y-1)),t.btnTourNext.addEventListener("click",()=>ae(Y+1)),t.btnTourExit.addEventListener("click",()=>{j(),P()}),t.btnTourPlay.addEventListener("click",()=>{q=!q,t.btnTourPlay.innerHTML=pt(q?"pause":"play")}),t.btnCardClose.addEventListener("click",P),t.btnCardAction.addEventListener("click",()=>{A&&me(A)}),t.btnCardSound.addEventListener("click",async()=>{if(!se.state.enabled){let te=await se.toggle(!0);e.syncAudioUI(te)}A==="train"?se.playTrainWhistle():A==="tree"?se.playMusicChord():se.playBellBurst()}),t.btnCompass.addEventListener("click",()=>{let te=x.position.distanceTo(m.target),Ie=m.getPolarAngle(),Xe=m.target.clone(),dt=[Xe.x,Xe.y+Math.cos(Ie)*te,Xe.z+Math.sin(Ie)*te];ye(dt,Xe.toArray(),.75)}),t.btnZoomIn.addEventListener("click",()=>_e(K()+1)),t.btnZoomOut.addEventListener("click",()=>_e(K()-1)),t.btnResetView.addEventListener("click",R),t.btnAutoOrbit.addEventListener("click",()=>{m.autoRotate=!m.autoRotate,t.btnAutoOrbit.setAttribute("aria-pressed",String(m.autoRotate)),t.btnAutoOrbit.classList.toggle("is-active",m.autoRotate)}),t.btnReplayOpen.addEventListener("click",()=>{P(),F=0,w.updateOpenAngle(0),U.state.openAngleDeg=0,Re(180,2)}),t.btnDockHome.addEventListener("click",R);let Le=te=>{O=te!==void 0?te:!O,U.setFoldBlueprintVisible(O),t.chkBlueprint.checked=O,t.btnDockBlueprint.setAttribute("aria-pressed",String(O)),t.btnDockBlueprint.classList.toggle("is-active",O),on.info("\u5207\u6362\u6298\u75D5\u88C1\u5207\u84DD\u56FE",{visible:O})};t.btnDockBlueprint.addEventListener("click",()=>Le()),t.chkBlueprint.addEventListener("change",te=>Le(te.target.checked)),t.sliderTime.addEventListener("input",te=>Q(Number(te.target.value))),t.timeMarks.forEach(te=>{te.addEventListener("click",()=>{Q(Number(te.dataset.hour)),on.info("\u5207\u6362\u663C\u591C\u5173\u952E\u5E27",{label:te.textContent,hour:Number(te.dataset.hour)})})}),t.sliderBookAngle.addEventListener("input",te=>{pe.active=!1,F=Number(te.target.value),ue=w.updateOpenAngle(F),U.state.openAngleDeg=F,e.syncBookUI(F)});let Me=te=>{let Ie=$e(te,0,100),Xe=U.state.targetExplodedAmount<=.05;Ie>5&&F<176&&Re(180,.9),U.state.targetExplodedAmount=Ie/100,t.sliderExploded.value=String(Ie),t.valExploded.textContent=`${Ie}%`,t.chkExploded.checked=Ie>2,!A&&!W&&(t.modeBadge.textContent=Ie>5?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"),Xe&&Ie>=50?(P(),ye(Ev.toArray(),vv.toArray(),.9)):!Xe&&Ie===0&&!A&&ye(Ru.toArray(),Au.toArray(),.85)};t.chkExploded.addEventListener("change",te=>Me(te.target.checked?100:0)),t.sliderExploded.addEventListener("input",te=>Me(Number(te.target.value))),t.sliderZoom.addEventListener("input",te=>_e(Number(te.target.value))),t.sliderDof.addEventListener("input",te=>{let Ie=Number(te.target.value);t.valDof.textContent=`${Ie}%`,J.setTiltShift(Ie/100)}),t.sliderRpm.addEventListener("input",te=>{let Ie=Number(te.target.value);U.state.rpm=Ie,t.valRpm.textContent=`${Ie} RPM`}),t.btnKineticsPlay.addEventListener("click",()=>{U.state.playing=!U.state.playing,t.btnKineticsPlay.innerHTML=`${pt(U.state.playing?"pause":"play")}<span>${U.state.playing?"\u6682\u505C\u673A\u5173":"\u542F\u52A8\u673A\u5173"}</span>`,on.info("\u5207\u6362\u673A\u5173\u542F\u505C",{playing:U.state.playing})}),t.btnTrainWhistle.addEventListener("click",()=>me("train")),t.chkSnow.addEventListener("change",te=>{U.state.snowEnabled=te.target.checked}),t.chkConfetti.addEventListener("change",te=>{U.state.confettiMode=te.target.checked}),t.sliderSnowDensity.addEventListener("input",te=>{let Ie=Number(te.target.value);U.state.snowDensity=Ie/100,t.valSnowDensity.textContent=`${Ie}%`}),t.sliderWind.addEventListener("input",te=>{let Ie=Number(te.target.value);U.state.windSpeed=Ie/100,t.valWind.textContent=`${Ie}%`}),t.chkAudioNodes.addEventListener("change",te=>{U.state.showAudioNodes=te.target.checked});let Ue=(te,Ie,Xe)=>{te.addEventListener("input",dt=>{let ot=Number(dt.target.value);Ie.textContent=`${ot}%`,se.setVolumes({[Xe]:ot/100})})};Ue(t.sliderVolMaster,t.valVolMaster,"master"),Ue(t.sliderVolMusic,t.valVolMusic,"music"),Ue(t.sliderVolAmbient,t.valVolAmbient,"ambient"),Ue(t.sliderVolSfx,t.valVolSfx,"sfx");let We=new Wa,Ye=new be,Oe=(te,Ie)=>{let Xe=t.canvas.getBoundingClientRect();Ye.x=(te-Xe.left)/Xe.width*2-1,Ye.y=-((Ie-Xe.top)/Xe.height)*2+1,We.setFromCamera(Ye,x);let dt=We.intersectObjects(U.interactiveMeshes,!1);return dt.length>0&&dt[0].object.userData.landmarkId||null};t.canvas.addEventListener("pointerdown",te=>{Z={x:te.clientX,y:te.clientY},I=null}),t.canvas.addEventListener("pointerup",te=>{if(Math.hypot(te.clientX-Z.x,te.clientY-Z.y)>6)return;let Xe=Oe(te.clientX,te.clientY);Xe&&Ce(Xe)});let et=0;t.canvas.addEventListener("pointermove",te=>{if(te.buttons!==0||U.state.themeAnimActive||pe.active)return;let Ie=performance.now();if(Ie-et<60)return;et=Ie;let Xe=Oe(te.clientX,te.clientY);t.canvas.style.cursor=Xe?"pointer":"grab"}),t.canvas.addEventListener("dblclick",te=>{let Ie=Oe(te.clientX,te.clientY);Ie?Ce(Ie):R()}),window.addEventListener("keydown",te=>{if(!(te.target&&["INPUT","TEXTAREA"].includes(te.target.tagName)))if(te.key==="Escape")t.helpModal.hidden?A&&P():t.helpModal.hidden=!0;else if(te.code==="Space")te.preventDefault(),t.btnKineticsPlay.click();else if(te.key==="t"||te.key==="T")re();else if(te.key>="1"&&te.key<="6"){let Ie=Number(te.key)-1;En[Ie]&&Ce(En[Ie].id)}else W&&te.key==="ArrowRight"?ae(Y+1):W&&te.key==="ArrowLeft"&&ae(Y-1)}),new URLSearchParams(window.location.search).get("clipping")==="1"&&window.setTimeout(()=>{let te=ce(!0);on.info("\u7A7F\u6A21\u8C03\u8BD5\u6A21\u5F0F\u626B\u63CF\u5B8C\u6210",{visible:te.visible,total:te.total})},1800);let Te=window.innerWidth<=1120,Ee=1280,B=720;function oe(){let te=window.innerWidth<=1120;te&&!Te&&e.setDrawer("none",!1),Te=te;let Ie=t.viewport.getBoundingClientRect(),Xe=Math.max(1,Math.floor(Ie.width)),dt=Math.max(1,Math.floor(Ie.height)),ot=Math.min(window.devicePixelRatio||1,s),At=Xe/dt;Ee=Xe,B=dt,x.aspect=At,x.fov=At<.75?56:At<1?48:36,x.updateProjectionMatrix(),r.setPixelRatio(ot),r.setSize(Xe,dt,!1),J.resize(Xe,dt,ot)}new ResizeObserver(oe).observe(t.viewport),window.addEventListener("resize",oe),oe();let de=new H,De=new Mr,Ne=0;function tt(){let te=U.state.explodedAmount>.25;for(let Ie of t.explodedLabelEls)if(Ie.el.hidden=!te,!!te)if(de.set(Ie.layer.labelPos[0],Ie.layer.offsetY*U.state.explodedAmount+.5,Ie.layer.labelPos[2]),de.project(x),de.z>-1&&de.z<1){let Xe=$e((de.x*.5+.5)*Ee,86,Ee-86),dt=$e((-de.y*.5+.5)*B,26,B-26);Ie.el.style.transform=`translate(${Xe.toFixed(1)}px, ${dt.toFixed(1)}px) translate(-50%, -50%)`}else Ie.el.hidden=!0}let mt=null,Ut=document.hidden,Ze=0,qt=!1;m.addEventListener("start",()=>{qt=!0}),m.addEventListener("end",()=>{qt=!1});function Vt(){Ut||mt!==null||(mt=requestAnimationFrame(ei))}document.addEventListener("visibilitychange",()=>{Ut=document.hidden,Ut?mt!==null&&(cancelAnimationFrame(mt),mt=null):(De.getDelta(),Vt())});let Kt=0;function ei(te=0){if(mt=null,Ut||(Vt(),!(qt||pe.active||!!I||m.autoRotate||U.state.themeAnimActive)&&te-Ze<31))return;Ze=te;let Xe=Math.min(De.getDelta(),.06),dt=De.elapsedTime;if(pe.active){pe.t+=Xe/pe.dur;let mn=Oh(Math.min(1,pe.t));F=Fe(pe.from,pe.to,mn),ue=w.updateOpenAngle(F),U.state.openAngleDeg=F,pe.t>=1?(pe.active=!1,F=pe.to,ue=w.updateOpenAngle(F),e.syncBookUI(F)):dt-Ne>.08&&e.syncBookUI(F)}if(I){I.t+=Xe/I.dur;let mn=Oh(Math.min(1,I.t));x.position.lerpVectors(I.fromPos,I.toPos,mn),m.target.lerpVectors(I.fromTarget,I.toTarget,mn),I.t>=1&&(I=null)}m.target.x=$e(m.target.x,-7,7),m.target.z=$e(m.target.z,-6,6),m.target.y=$e(m.target.y,.2,4.5),m.update(),W&&q&&(V+=Xe,V>6.5&&ae(Y+1));let ot=U.state.steampunkProgress,At=U.state.constellationProgress;if(le.update(dt),U.update(Xe,dt,D,ue),Math.abs(U.state.steampunkProgress-ot)>1e-5||Math.abs(U.state.constellationProgress-At)>1e-5){let mn=U.state.themeProgress,He=U.state.activeStyleId;$(U.state.constellationProgress),D=le.applyHour(Pe,U,U.state.steampunkProgress,U.state.constellationProgress),r.toneMappingExposure=Fe(.94,1.06,Math.max(U.state.steampunkProgress,U.state.constellationProgress)),J.setBloomForNight(D),(!U.state.themeAnimActive||te-Ne>65)&&(Ne=te,e.syncThemeUI(mn,cl(mn,He),U.state.themeId))}Kt++;let Bt=pe.active||U.state.themeAnimActive?3:6;if(Kt>=Bt&&(Kt=0,r.shadowMap.needsUpdate=!0),J.render(),tt(),se.state.enabled){let mn=x.position.distanceTo(m.target);se.updateSpatial(mn),se.drawWaveform(t.waveform,dt)}dt-Ne>.08&&(Ne=dt,e.syncCameraHud(m.getAzimuthalAngle(),m.getPolarAngle(),K()))}on.info("\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2\u521D\u59CB\u5316\u5B8C\u6210",{landmarks:En.length,layers:fn.length,glbLoaded:!!v}),Vt()}Mv();})();
