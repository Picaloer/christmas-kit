(()=>{var yh="170",As={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bp=0,Iu=1,Up=2;var Ya=1,_h=2,Ai=3,gi=0,en=1,vt=2,mi=0,nr=1,Zt=2,Du=3,Lu=4,Op=5,xs=100,Fp=101,kp=102,zp=103,Gp=104,Vp=200,Wp=201,Xp=202,Yp=203,Ql=204,ec=205,qp=206,$p=207,Zp=208,Kp=209,jp=210,Jp=211,Qp=212,e0=213,t0=214,tc=0,nc=1,ic=2,ar=3,sc=4,rc=5,oc=6,ac=7,rf=0,n0=1,i0=2,ji=0,xh=1,vh=2,Eh=3,Mh=4,s0=5,mo=6,bh=7,Nu="attached",r0="detached",of=300,lr=301,cr=302,Qr=303,lc=304,qa=306,yi=1e3,li=1001,eo=1002,xn=1003,wh=1004;var Qs=1005;var qt=1006,qr=1007;var ci=1008;var Li=1009,af=1010,lf=1011,to=1012,Th=1013,Es=1014,wn=1015,un=1016,Sh=1017,Rh=1018,hr=1020,cf=35902,hf=1021,uf=1022,Wn=1023,df=1024,ff=1025,ir=1026,ur=1027,Ah=1028,Ch=1029,pf=1030,Ph=1031;var Ih=1033,la=33776,ca=33777,ha=33778,ua=33779,cc=35840,hc=35841,uc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37808,yc=37809,_c=37810,xc=37811,vc=37812,Ec=37813,Mc=37814,bc=37815,wc=37816,Tc=37817,Sc=37818,Rc=37819,Ac=37820,Cc=37821,da=36492,Pc=36494,Ic=36495,mf=36283,Dc=36284,Lc=36285,Nc=36286;var dr=2300,fr=2301,gl=2302,Hu=2400,Bu=2401,Uu=2402,o0=2500;var gf=0,$a=1,go=2,a0=3200,l0=3201;var yf=0,c0=1,Zi="",Vt="srgb",dn="srgb-linear",Za="linear",It="srgb";var Ns=7680;var Ou=519,h0=512,u0=513,d0=514,_f=515,f0=516,p0=517,m0=518,g0=519,Hc=35044;var Fu="300 es",Ii=2e3,fa=2001,Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,sr=Math.PI/180,pr=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Qt(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e){return(i%e+e)%e}function y0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _0(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function x0(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function v0(i,e=1){return e-Math.abs(Dh(i,e*2)-e)}function E0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function b0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function w0(i,e){return i+Math.random()*(e-i)}function T0(i){return i*(.5-Math.random())}function S0(i){i!==void 0&&(ku=i);let e=ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R0(i){return i*sr}function A0(i){return i*pr}function C0(i){return(i&i-1)===0&&i!==0}function P0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function I0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function D0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),y=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*y,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*y,a*c);break;case"ZYZ":i.set(l*y,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ps={DEG2RAD:sr,RAD2DEG:pr,generateUUID:Xn,clamp:Qt,euclideanModulo:Dh,mapLinear:y0,inverseLerp:_0,lerp:$r,damp:x0,pingpong:v0,smoothstep:E0,smootherstep:M0,randInt:b0,randFloat:w0,randFloatSpread:T0,seededRandom:S0,degToRad:R0,radToDeg:A0,isPowerOfTwo:C0,ceilPowerOfTwo:P0,floorPowerOfTwo:I0,setQuaternionFromProperEuler:D0,normalize:Lt,denormalize:ai},we=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],y=n[8],_=s[0],g=s[3],p=s[6],v=s[1],x=s[4],m=s[7],b=s[2],S=s[5],T=s[8];return r[0]=o*_+a*v+l*b,r[3]=o*g+a*x+l*S,r[6]=o*p+a*m+l*T,r[1]=c*_+h*v+u*b,r[4]=c*g+h*x+u*S,r[7]=c*p+h*m+u*T,r[2]=d*_+f*v+y*b,r[5]=d*g+f*x+y*S,r[8]=d*p+f*m+y*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,y=t*u+n*d+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yl.makeScale(e,t)),this}rotate(e){return this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yl=new ut;function xf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function L0(){let i=no("canvas");return i.style.display="block",i}var zu={};function Xr(i){i in zu||(zu[i]=!0,console.warn(i))}function N0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function H0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function B0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var gt={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zi?Za:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gu=[.64,.33,.3,.6,.15,.06],Vu=[.2126,.7152,.0722],Wu=[.3127,.329],Xu=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt.define({[dn]:{primaries:Gu,whitePoint:Wu,transfer:Za,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:Vu,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:Gu,whitePoint:Wu,transfer:It,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:Vu,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}});var Hs,Bc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hs===void 0&&(Hs=no("canvas")),Hs.width=e.width,Hs.height=e.height;let n=Hs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_l(s[o].image)):r.push(_l(s[o]))}else r=_l(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var O0=0,cn=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=qt,o=ci,a=Wn,l=Li,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Xn(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=of;cn.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],y=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(y-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(y+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,m=(f+1)/2,b=(p+1)/2,S=(h+d)/4,T=(u+_)/4,R=(y+g)/4;return x>m&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=T/n):m>b?m<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),n=S/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=R/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-y)*(g-y)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-y)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends Ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ma=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],y=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=y,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==y){let g=1-a,p=l*d+c*f+h*y+u*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let b=Math.sqrt(x),S=Math.atan2(b,p*v);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}let m=a*v;if(l=l*g+d*m,c=c*g+f*m,h=h*g+y*m,u=u*g+_*m,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],y=r[o+3];return e[t]=a*y+h*u+l*f-c*d,e[t+1]=l*y+h*d+c*u-a*f,e[t+2]=c*y+h*f+a*d-l*u,e[t+3]=h*y-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*y,this._y=c*f*u-d*h*y,this._z=c*h*y+d*f*u,this._w=c*h*u-d*f*y;break;case"YXZ":this._x=d*h*u+c*f*y,this._y=c*f*u-d*h*y,this._z=c*h*y-d*f*u,this._w=c*h*u+d*f*y;break;case"ZXY":this._x=d*h*u-c*f*y,this._y=c*f*u+d*h*y,this._z=c*h*y+d*f*u,this._w=c*h*u-d*f*y;break;case"ZYX":this._x=d*h*u-c*f*y,this._y=c*f*u+d*h*y,this._z=c*h*y-d*f*u,this._w=c*h*u+d*f*y;break;case"YZX":this._x=d*h*u+c*f*y,this._y=c*f*u+d*h*y,this._z=c*h*y-d*f*u,this._w=c*h*u-d*f*y;break;case"XZY":this._x=d*h*u-c*f*y,this._y=c*f*u-d*h*y,this._z=c*h*y+d*f*u,this._w=c*h*u+d*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new B,qu=new An,Tn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Ro.subVectors(this.max,Nr),Bs.subVectors(e.a,Nr),Us.subVectors(e.b,Nr),Os.subVectors(e.c,Nr),Vi.subVectors(Us,Bs),Wi.subVectors(Os,Us),ds.subVectors(Bs,Os);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-ds.z,ds.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,ds.z,0,-ds.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-ds.y,ds.x,0];return!vl(t,Bs,Us,Os,Ro)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,Bs,Us,Os,Ro))?!1:(Ao.crossVectors(Vi,Wi),t=[Ao.x,Ao.y,Ao.z],vl(t,Bs,Us,Os,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mi=[new B,new B,new B,new B,new B,new B,new B,new B],ii=new B,So=new Tn,Bs=new B,Us=new B,Os=new B,Vi=new B,Wi=new B,ds=new B,Nr=new B,Ro=new B,Ao=new B,fs=new B;function vl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var F0=new Tn,Hr=new B,El=new B,On=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(El)),this.expandByPoint(Hr.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new B,Ml=new B,Co=new B,Xi=new B,bl=new B,Po=new B,wl=new B,Hi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ml.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Co),a=Xi.dot(this.direction),l=-Xi.dot(Co),c=Xi.lengthSq(),h=Math.abs(1-o*o),u,d,f,y;if(h>0)if(u=o*l-a,d=o*a-l,y=r*h,u>=0)if(d>=-y)if(d<=y){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-y?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=y?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ml).addScaledVector(Co,d),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){bl.subVectors(t,e),Po.subVectors(n,e),wl.crossVectors(bl,Po);let o=this.direction.dot(wl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let l=a*this.direction.dot(Po.crossVectors(Xi,Po));if(l<0)return null;let c=a*this.direction.dot(bl.cross(Xi));if(c<0||l+c>o)return null;let h=-a*Xi.dot(wl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,y,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,y,_,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,y,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=y,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,y=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+y*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=y+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,y=c*h,_=c*u;t[0]=d+_*a,t[4]=y*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-y,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,y=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=y+f*a,t[1]=f+y*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,y=a*h,_=a*u;t[0]=l*h,t[4]=y*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,y=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=y*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+y,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,y=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-y,t[2]=y*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k0,e,z0)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Yi.crossVectors(n,Bn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Yi.crossVectors(n,Bn)),Yi.normalize(),Io.crossVectors(Bn,Yi),s[0]=Yi.x,s[4]=Io.x,s[8]=Bn.x,s[1]=Yi.y,s[5]=Io.y,s[9]=Bn.y,s[2]=Yi.z,s[6]=Io.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],y=n[2],_=n[6],g=n[10],p=n[14],v=n[3],x=n[7],m=n[11],b=n[15],S=s[0],T=s[4],R=s[8],M=s[12],E=s[1],D=s[5],k=s[9],z=s[13],L=s[2],G=s[6],N=s[10],Q=s[14],Z=s[3],K=s[7],ue=s[11],ae=s[15];return r[0]=o*S+a*E+l*L+c*Z,r[4]=o*T+a*D+l*G+c*K,r[8]=o*R+a*k+l*N+c*ue,r[12]=o*M+a*z+l*Q+c*ae,r[1]=h*S+u*E+d*L+f*Z,r[5]=h*T+u*D+d*G+f*K,r[9]=h*R+u*k+d*N+f*ue,r[13]=h*M+u*z+d*Q+f*ae,r[2]=y*S+_*E+g*L+p*Z,r[6]=y*T+_*D+g*G+p*K,r[10]=y*R+_*k+g*N+p*ue,r[14]=y*M+_*z+g*Q+p*ae,r[3]=v*S+x*E+m*L+b*Z,r[7]=v*T+x*D+m*G+b*K,r[11]=v*R+x*k+m*N+b*ue,r[15]=v*M+x*z+m*Q+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],y=e[3],_=e[7],g=e[11],p=e[15];return y*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],y=e[12],_=e[13],g=e[14],p=e[15],v=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,x=y*d*c-h*g*c-y*l*f+o*g*f+h*l*p-o*d*p,m=h*_*c-y*u*c+y*a*f-o*_*f-h*a*p+o*u*p,b=y*u*l-h*_*l-y*a*d+o*_*d+h*a*g-o*u*g,S=t*v+n*x+s*m+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=v*T,e[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*T,e[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*p+n*l*p)*T,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*T,e[4]=x*T,e[5]=(h*g*r-y*d*r+y*s*f-t*g*f-h*s*p+t*d*p)*T,e[6]=(y*l*r-o*g*r-y*s*c+t*g*c+o*s*p-t*l*p)*T,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*T,e[8]=m*T,e[9]=(y*u*r-h*_*r-y*n*f+t*_*f+h*n*p-t*u*p)*T,e[10]=(o*_*r-y*a*r+y*n*c-t*_*c-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*T,e[12]=b*T,e[13]=(h*_*s-y*u*s+y*n*d-t*_*d-h*n*g+t*u*g)*T,e[14]=(y*a*s-o*_*s-y*n*l+t*_*l+o*n*g-t*a*g)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,y=r*u,_=o*h,g=o*u,p=a*u,v=l*c,x=l*h,m=l*u,b=n.x,S=n.y,T=n.z;return s[0]=(1-(_+p))*b,s[1]=(f+m)*b,s[2]=(y-x)*b,s[3]=0,s[4]=(f-m)*S,s[5]=(1-(d+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(y+x)*T,s[9]=(g-v)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let c=1/r,h=1/o,u=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ii){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,y;if(a===Ii)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===fa)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ii){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,f=(n+s)*h,y,_;if(a===Ii)y=(o+r)*u,_=-2*u;else if(a===fa)y=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fs=new B,si=new st,k0=new B(0,0,0),z0=new B(1,1,1),Yi=new B,Io=new B,Bn=new B,$u=new st,Zu=new An,_i=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},G0=0,Ku=new B,ks=new An,wi=new st,Do=new B,Br=new B,V0=new B,W0=new An,ju=new B(1,0,0),Ju=new B(0,1,0),Qu=new B(0,0,1),ed={type:"added"},X0={type:"removed"},zs={type:"childadded",child:null},Tl={type:"childremoved",child:null},_t=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new _i,n=new An,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new ut}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Br,Do,this.up):wi.lookAt(Do,Br,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(wi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,V0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),y=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_t.DEFAULT_UP=new B(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new B,Ti=new B,Sl=new B,Si=new B,Gs=new B,Vs=new B,td=new B,Rl=new B,Al=new B,Cl=new B,Pl=new Tt,Il=new Tt,Dl=new Tt,Ci=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Ti.subVectors(n,t),Sl.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Ti),l=ri.dot(Sl),c=Ti.dot(Ti),h=Ti.dot(Sl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,y=(o*h-a*l)*d;return r.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Pl.setScalar(0),Il.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pl,r.x),o.addScaledVector(Il,r.y),o.addScaledVector(Dl,r.z),o}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Ti.subVectors(e,t),ri.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ri.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Vs.subVectors(r,n),Rl.subVectors(e,n);let l=Gs.dot(Rl),c=Vs.dot(Rl);if(l<=0&&c<=0)return t.copy(n);Al.subVectors(e,s);let h=Gs.dot(Al),u=Vs.dot(Al);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Gs,o);Cl.subVectors(e,r);let f=Gs.dot(Cl),y=Vs.dot(Cl);if(y>=0&&f<=y)return t.copy(r);let _=f*c-l*y;if(_<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(n).addScaledVector(Vs,a);let g=h*y-f*u;if(g<=0&&u-h>=0&&f-y>=0)return td.subVectors(r,s),a=(u-h)/(u-h+(f-y)),t.copy(s).addScaledVector(td,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Gs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Dh(e,1),t=Qt(t,0,1),n=Qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ll(o,r,e+1/3),this.g=Ll(o,r,e),this.b=Ll(o,r,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return gt.fromWorkingColorSpace(_n.copy(this),e),Math.round(Qt(_n.r*255,0,255))*65536+Math.round(Qt(_n.g*255,0,255))*256+Math.round(Qt(_n.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Vt){gt.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Lo);let n=$r(qi.h,Lo.h,t),s=$r(qi.s,Lo.s,t),r=$r(qi.l,Lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new xe;xe.NAMES=vf;var Y0=0,Cn=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Xn(),this.name="",this.blending=nr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=ec,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ql&&(n.blendSrc=this.blendSrc),this.blendDst!==ec&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Et=class extends Cn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pi=q0();function q0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function $0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Qt(i,-65504,65504),Pi.floatView[0]=i;let e=Pi.uint32View[0],t=e>>23&511;return Pi.baseTable[t]+((e&8388607)>>Pi.shiftTable[t])}function Z0(i){let e=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[e]+(i&1023)]+Pi.exponentTable[e],Pi.floatView[0]}var yo={toHalfFloat:$0,fromHalfFloat:Z0},Jt=new B,No=new we,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hc&&(e.usage=this.usage),e}};var ga=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ya=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},K0=0,Vn=new st,Nl=new _t,Ws=new B,Un=new Tn,Ur=new Tn,ln=new B,ot=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xf(e)?ya:ga)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Un.min,Ur.min),Un.expandByPoint(ln),ln.addVectors(Un.max,Ur.max),Un.expandByPoint(ln)):(Un.expandByPoint(Ur.min),Un.expandByPoint(Ur.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),ln.add(Ws)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new B,l[R]=new B;let c=new B,h=new B,u=new B,d=new we,f=new we,y=new we,_=new B,g=new B;function p(R,M,E){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),y.fromBufferAttribute(r,E),h.sub(c),u.sub(c),f.sub(d),y.sub(d);let D=1/(f.x*y.y-y.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-y.x).multiplyScalar(D),a[R].add(_),a[M].add(_),a[E].add(_),l[R].add(g),l[M].add(g),l[E].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,M=v.length;R<M;++R){let E=v[R],D=E.start,k=E.count;for(let z=D,L=D+k;z<L;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new B,m=new B,b=new B,S=new B;function T(R){b.fromBufferAttribute(s,R),S.copy(b);let M=a[R];x.copy(M),x.sub(b.multiplyScalar(b.dot(M))).normalize(),m.crossVectors(S,M);let D=m.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,D)}for(let R=0,M=v.length;R<M;++R){let E=v[R],D=E.start,k=E.count;for(let z=D,L=D+k;z<L;z+=3)T(e.getX(z+0)),T(e.getX(z+1)),T(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let y=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,y=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[y++]=c[f++]}return new yt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nd=new st,ps=new Hi,Ho=new On,id=new B,Bo=new B,Uo=new B,Oo=new B,Hl=new B,Fo=new B,sd=new B,ko=new B,C=class extends _t{constructor(e=new ot,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Hl.fromBufferAttribute(u,e),o?Fo.addScaledVector(Hl,h):Fo.addScaledVector(Hl.sub(t),h))}t.add(Fo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(Ho.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Ho,id)===null||ps.origin.distanceToSquared(id)>(e.far-e.near)**2))&&(nd.copy(r).invert(),ps.copy(e.ray).applyMatrix4(nd),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){let g=d[y],p=o[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let m=v,b=x;m<b;m+=3){let S=a.getX(m),T=a.getX(m+1),R=a.getX(m+2);s=zo(this,p,e,n,c,h,u,S,T,R),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=y,p=_;g<p;g+=3){let v=a.getX(g),x=a.getX(g+1),m=a.getX(g+2);s=zo(this,o,e,n,c,h,u,v,x,m),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){let g=d[y],p=o[g.materialIndex],v=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let m=v,b=x;m<b;m+=3){let S=m,T=m+1,R=m+2;s=zo(this,p,e,n,c,h,u,S,T,R),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=y,p=_;g<p;g+=3){let v=g,x=g+1,m=g+2;s=zo(this,o,e,n,c,h,u,v,x,m),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function j0(i,e,t,n,s,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===gi,a),l===null)return null;ko.copy(a),ko.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:i}}function zo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Bo),i.getVertexPosition(l,Uo),i.getVertexPosition(c,Oo);let h=j0(i,e,t,n,Bo,Uo,Oo,sd);if(h){let u=new B;Ci.getBarycoord(sd,Bo,Uo,Oo,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,u,new we)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,u,new we)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};Ci.getNormal(Bo,Uo,Oo,d.normal),h.face=d,h.barycoord=u}return h}var nt=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;y("z","y","x",-1,-1,n,t,e,o,r,0),y("z","y","x",1,-1,n,t,-e,o,r,1),y("x","z","y",1,1,e,n,t,s,o,2),y("x","z","y",1,-1,e,n,-t,s,o,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function y(_,g,p,v,x,m,b,S,T,R,M){let E=m/T,D=b/R,k=m/2,z=b/2,L=S/2,G=T+1,N=R+1,Q=0,Z=0,K=new B;for(let ue=0;ue<N;ue++){let ae=ue*D-z;for(let Te=0;Te<G;Te++){let De=Te*E-k;K[_]=De*v,K[g]=ae*x,K[p]=L,c.push(K.x,K.y,K.z),K[_]=0,K[g]=0,K[p]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(Te/T),u.push(1-ue/R),Q+=1}}for(let ue=0;ue<R;ue++)for(let ae=0;ae<T;ae++){let Te=d+ae+G*ue,De=d+ae+G*(ue+1),j=d+(ae+1)+G*(ue+1),de=d+(ae+1)+G*ue;l.push(Te,De,de),l.push(De,j,de),Z+=6}a.addGroup(f,Z,M),f+=Z,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function J0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var rs={clone:mr,merge:bn},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Cn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=J0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_a=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new B,rd=new we,od=new we,nn=class extends _a{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,rd,od),t.subVectors(od,rd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,Ys=1,Fc=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Xs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new nn(Xs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new nn(Xs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new nn(Xs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new nn(Xs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new nn(Xs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},xa=class extends cn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:lr,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kc=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:mi});r.uniforms.tEquirect.value=t;let o=new C(s,r),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=qt),new Fc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Bl=new B,tm=new B,nm=new ut,oi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bl.subVectors(n,t).cross(tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nm.getNormalMatrix(e),s=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new On,Go=new B,so=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ii){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],y=s[9],_=s[10],g=s[11],p=s[12],v=s[13],x=s[14],m=s[15];if(n[0].setComponents(l-r,d-c,g-f,m-p).normalize(),n[1].setComponents(l+r,d+c,g+f,m+p).normalize(),n[2].setComponents(l+o,d+h,g+y,m+v).normalize(),n[3].setComponents(l-o,d-h,g-y,m-v).normalize(),n[4].setComponents(l-a,d-u,g-_,m-x).normalize(),t===Ii)n[5].setComponents(l+a,d+u,g+_,m+x).normalize();else if(t===fa)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function im(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,y)=>f.start-y.start);let d=0;for(let f=1;f<u.length;f++){let y=u[d],_=u[f];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,y=u.length;f<y;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Mt=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],y=[],_=[],g=[];for(let p=0;p<h;p++){let v=p*d-o;for(let x=0;x<c;x++){let m=x*u-r;y.push(m,-v,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let x=v+c*p,m=v+c*(p+1),b=v+1+c*(p+1),S=v+1+c*p;f.push(x,m,S),f.push(m,b,S)}this.setIndex(f),this.setAttribute("position",new ct(y,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,ng=`struct PhysicalMaterial {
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
}`,ig=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sy=`uniform sampler2D t2D;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,uy=`#define DISTANCE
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
}`,dy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`uniform float scale;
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
}`,gy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,vy=`#define LAMBERT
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
}`,Ey=`#define MATCAP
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
}`,My=`#define MATCAP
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
}`,by=`#define NORMAL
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
}`,wy=`#define NORMAL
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
}`,Ty=`#define PHONG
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
}`,Sy=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Ay=`#define STANDARD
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
}`,Cy=`#define TOON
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
}`,Py=`#define TOON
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
}`,Iy=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Hy=`uniform float rotation;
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
}`,By=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:om,alphamap_pars_fragment:am,alphatest_fragment:lm,alphatest_pars_fragment:cm,aomap_fragment:hm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:ym,bumpmap_pars_fragment:_m,clipping_planes_fragment:xm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Mm,color_fragment:bm,color_pars_fragment:wm,color_pars_vertex:Tm,color_vertex:Sm,common:Rm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Pm,displacementmap_vertex:Im,emissivemap_fragment:Dm,emissivemap_pars_fragment:Lm,colorspace_fragment:Nm,colorspace_pars_fragment:Hm,envmap_fragment:Bm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Om,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Km,envmap_vertex:km,fog_vertex:zm,fog_pars_vertex:Gm,fog_fragment:Vm,fog_pars_fragment:Wm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:Ym,lights_lambert_fragment:qm,lights_lambert_pars_fragment:$m,lights_pars_begin:Zm,lights_toon_fragment:jm,lights_toon_pars_fragment:Jm,lights_phong_fragment:Qm,lights_phong_pars_fragment:eg,lights_physical_fragment:tg,lights_physical_pars_fragment:ng,lights_fragment_begin:ig,lights_fragment_maps:sg,lights_fragment_end:rg,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:cg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:dg,map_particle_pars_fragment:fg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphinstance_vertex:gg,morphcolor_vertex:yg,morphnormal_vertex:_g,morphtarget_pars_vertex:xg,morphtarget_vertex:vg,normal_fragment_begin:Eg,normal_fragment_maps:Mg,normal_pars_fragment:bg,normal_pars_vertex:wg,normal_vertex:Tg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Pg,opaque_fragment:Ig,packing:Dg,premultiplied_alpha_fragment:Lg,project_vertex:Ng,dithering_fragment:Hg,dithering_pars_fragment:Bg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:kg,shadowmap_vertex:zg,shadowmask_pars_fragment:Gg,skinbase_vertex:Vg,skinning_pars_vertex:Wg,skinning_vertex:Xg,skinnormal_vertex:Yg,specularmap_fragment:qg,specularmap_pars_fragment:$g,tonemapping_fragment:Zg,tonemapping_pars_fragment:Kg,transmission_fragment:jg,transmission_pars_fragment:Jg,uv_pars_fragment:Qg,uv_pars_vertex:ey,uv_vertex:ty,worldpos_vertex:ny,background_vert:iy,background_frag:sy,backgroundCube_vert:ry,backgroundCube_frag:oy,cube_vert:ay,cube_frag:ly,depth_vert:cy,depth_frag:hy,distanceRGBA_vert:uy,distanceRGBA_frag:dy,equirect_vert:fy,equirect_frag:py,linedashed_vert:my,linedashed_frag:gy,meshbasic_vert:yy,meshbasic_frag:_y,meshlambert_vert:xy,meshlambert_frag:vy,meshmatcap_vert:Ey,meshmatcap_frag:My,meshnormal_vert:by,meshnormal_frag:wy,meshphong_vert:Ty,meshphong_frag:Sy,meshphysical_vert:Ry,meshphysical_frag:Ay,meshtoon_vert:Cy,meshtoon_frag:Py,points_vert:Iy,points_frag:Dy,shadow_vert:Ly,shadow_frag:Ny,sprite_vert:Hy,sprite_frag:By},Ge={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},pi={basic:{uniforms:bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new xe(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:bn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:bn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:bn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new xe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:bn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:bn([Ge.points,Ge.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:bn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:bn([Ge.common,Ge.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:bn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:bn([Ge.sprite,Ge.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:bn([Ge.common,Ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:bn([Ge.lights,Ge.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};pi.physical={uniforms:bn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Vo={r:0,b:0,g:0},gs=new _i,Uy=new st;function Oy(i,e,t,n,s,r,o){let a=new xe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function y(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,m=y(v);m===null?p(a,l):m&&m.isColor&&(p(m,1),x=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,x){let m=y(x);m&&(m.isCubeTexture||m.mapping===qa)?(h===void 0&&(h=new C(new nt(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:mr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gs.copy(x.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),h.material.uniforms.envMap.value=m,h.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(gs)),h.material.toneMapped=gt.getTransfer(m.colorSpace)!==It,(u!==m||d!==m.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=m,d=m.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new C(new Mt(2,2),new Ut({name:"BackgroundMaterial",uniforms:mr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=gt.getTransfer(m.colorSpace)!==It,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(Vo,Ef(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:g}}function Fy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(E,D,k,z,L){let G=!1,N=u(z,k,D);r!==N&&(r=N,c(r.object)),G=f(E,z,k,L),G&&y(E,z,k,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,m(E,D,k,z),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,D,k){let z=k.wireframe===!0,L=n[E.id];L===void 0&&(L={},n[E.id]=L);let G=L[D.id];G===void 0&&(G={},L[D.id]=G);let N=G[z];return N===void 0&&(N=d(l()),G[z]=N),N}function d(E){let D=[],k=[],z=[];for(let L=0;L<t;L++)D[L]=0,k[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:z,object:E,attributes:{},index:null}}function f(E,D,k,z){let L=r.attributes,G=D.attributes,N=0,Q=k.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let ue=L[Z],ae=G[Z];if(ae===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor)),ue===void 0||ue.attribute!==ae||ae&&ue.data!==ae.data)return!0;N++}return r.attributesNum!==N||r.index!==z}function y(E,D,k,z){let L={},G=D.attributes,N=0,Q=k.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let ue=G[Z];ue===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor));let ae={};ae.attribute=ue,ue&&ue.data&&(ae.data=ue.data),L[Z]=ae,N++}r.attributes=L,r.attributesNum=N,r.index=z}function _(){let E=r.newAttributes;for(let D=0,k=E.length;D<k;D++)E[D]=0}function g(E){p(E,0)}function p(E,D){let k=r.newAttributes,z=r.enabledAttributes,L=r.attributeDivisors;k[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),L[E]!==D&&(i.vertexAttribDivisor(E,D),L[E]=D)}function v(){let E=r.newAttributes,D=r.enabledAttributes;for(let k=0,z=D.length;k<z;k++)D[k]!==E[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function x(E,D,k,z,L,G,N){N===!0?i.vertexAttribIPointer(E,D,k,L,G):i.vertexAttribPointer(E,D,k,z,L,G)}function m(E,D,k,z){_();let L=z.attributes,G=k.getAttributes(),N=D.defaultAttributeValues;for(let Q in G){let Z=G[Q];if(Z.location>=0){let K=L[Q];if(K===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(K=E.instanceColor)),K!==void 0){let ue=K.normalized,ae=K.itemSize,Te=e.get(K);if(Te===void 0)continue;let De=Te.buffer,j=Te.type,de=Te.bytesPerElement,w=j===i.INT||j===i.UNSIGNED_INT||K.gpuType===Th;if(K.isInterleavedBufferAttribute){let A=K.data,U=A.stride,V=K.offset;if(A.isInstancedInterleavedBuffer){for(let Y=0;Y<Z.locationSize;Y++)p(Z.location+Y,A.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let Y=0;Y<Z.locationSize;Y++)g(Z.location+Y);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Y=0;Y<Z.locationSize;Y++)x(Z.location+Y,ae/Z.locationSize,j,ue,U*de,(V+ae/Z.locationSize*Y)*de,w)}else{if(K.isInstancedBufferAttribute){for(let A=0;A<Z.locationSize;A++)p(Z.location+A,K.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let A=0;A<Z.locationSize;A++)g(Z.location+A);i.bindBuffer(i.ARRAY_BUFFER,De);for(let A=0;A<Z.locationSize;A++)x(Z.location+A,ae/Z.locationSize,j,ue,ae*de,ae/Z.locationSize*A*de,w)}}else if(N!==void 0){let ue=N[Q];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Z.location,ue);break;case 3:i.vertexAttrib3fv(Z.location,ue);break;case 4:i.vertexAttrib4fv(Z.location,ue);break;default:i.vertexAttrib1fv(Z.location,ue)}}}}v()}function b(){R();for(let E in n){let D=n[E];for(let k in D){let z=D[k];for(let L in z)h(z[L].object),delete z[L];delete D[k]}delete n[E]}}function S(E){if(n[E.id]===void 0)return;let D=n[E.id];for(let k in D){let z=D[k];for(let L in z)h(z[L].object),delete z[L];delete D[k]}delete n[E.id]}function T(E){for(let D in n){let k=n[D];if(k[E.id]===void 0)continue;let z=k[E.id];for(let L in z)h(z[L].object),delete z[L];delete k[E.id]}}function R(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function ky(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let y=0;y<u;y++)f+=h[y];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<c.length;y++)o(c[y],h[y],d[y]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let y=0;for(let _=0;_<u;_++)y+=h[_]*d[_];t.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Wn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Li&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wn&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=y>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:m,vertexTextures:b,maxSamples:S}}function Gy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new oi,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let y=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||y===null||y.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,x=v*4,m=p.clippingState||null;l.value=m,m=h(y,d,x,f);for(let b=0;b!==x;++b)m[b]=t[b];p.clippingState=m,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,y){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,y!==!0||g===null){let p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,m=f;x!==_;++x,m+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(g,m),g[m+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Vy(i){let e=new WeakMap;function t(o,a){return a===Qr?o.mapping=lr:a===lc&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qr||a===lc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new kc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ji=class extends _a{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},er=4,ad=[.125,.215,.35,.446,.526,.582],vs=20,Ul=new Ji,ld=new xe,Ol=null,Fl=0,kl=0,zl=!1,_s=(1+Math.sqrt(5))/2,qs=1/_s,cd=[new B(-_s,qs,0),new B(_s,qs,0),new B(-qs,0,_s),new B(qs,0,_s),new B(0,_s,-qs),new B(0,_s,qs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ol=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ol,Fl,kl),this._renderer.xr.enabled=zl,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ol=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:un,format:Wn,colorSpace:dn,depthBuffer:!1},s=hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wy(r)),this._blurMaterial=Xy(r,e,t)}return s}_compileMaterial(e){let t=new C(this._lodPlanes[0],e);this._renderer.compile(t,Ul)}_sceneToCubeUV(e,t,n,s){let a=new nn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ld),h.toneMapping=ji,h.autoClear=!1;let f=new Et({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),y=new C(new nt,f),_=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(ld),_=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Wo(s,v*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(y,a),h.render(e,a)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===lr||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new C(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Wo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ul)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cd[(s-r-1)%cd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new C(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vs-1),_=r/y,g=isFinite(r)?1+Math.floor(h*_):vs;g>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);let p=[],v=0;for(let T=0;T<vs;++T){let R=T/_,M=Math.exp(-R*R/2);p.push(M),T===0?v+=M:T<g&&(v+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=y,d.mipInt.value=x-n;let m=this._sizeLods[s],b=3*m*(s>x-er?s-x+er:0),S=4*(this._cubeSize-m);Wo(t,b,S,3*m,2*m),l.setRenderTarget(t),l.render(u,Ul)}};function Wy(i){let e=[],t=[],n=[],s=i,r=i-er+1+ad.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-er?l=ad[o-i+er-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,y=6,_=3,g=2,p=1,v=new Float32Array(_*y*f),x=new Float32Array(g*y*f),m=new Float32Array(p*y*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,R=S>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];v.set(M,_*y*S),x.set(d,g*y*S);let E=[S,S,S,S,S,S];m.set(E,p*y*S)}let b=new ot;b.setAttribute("position",new yt(v,_)),b.setAttribute("uv",new yt(x,g)),b.setAttribute("faceIndex",new yt(m,p)),e.push(b),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hd(i,e,t){let n=new pn(i,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Xy(i,e,t){let n=new Float32Array(vs),s=new B(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ud(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function dd(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function Yy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Qr||l===lc,h=l===lr||l===cr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new gr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new gr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $y(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);for(let y in d.morphAttributes){let _=d.morphAttributes[y];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let y in d)e.update(d[y],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let y in f){let _=f[y];for(let g=0,p=_.length;g<p;g++)e.update(_[g],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,y=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let x=0,m=v.length;x<m;x+=3){let b=v[x+0],S=v[x+1],T=v[x+2];d.push(b,S,S,T,T,b)}}else if(y!==void 0){let v=y.array;_=y.version;for(let x=0,m=v.length/3-1;x<m;x+=3){let b=x+0,S=x+1,T=x+2;d.push(b,S,S,T,T,b)}}else return;let g=new(xf(d)?ya:ga)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Zy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,y){y!==0&&(i.drawElementsInstanced(n,f,r,d*o,y),t.update(f,n,y))}function h(d,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,y);let g=0;for(let p=0;p<y;p++)g+=f[p];t.update(g,n,1)}function u(d,f,y,_){if(y===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,y);let p=0;for(let v=0;v<y;v++)p+=f[v]*_[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ky(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jy(i,e,t){let n=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;f===!0&&(x=1),y===!0&&(x=2),_===!0&&(x=3);let m=a.attributes.position.count*x,b=1;m>e.maxTextureSize&&(b=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let S=new Float32Array(m*b*4*u),T=new ma(S,m,b,u);T.type=wn,T.needsUpdate=!0;let R=x*4;for(let E=0;E<u;E++){let D=g[E],k=p[E],z=v[E],L=m*b*4*E;for(let G=0;G<D.count;G++){let N=G*R;f===!0&&(s.fromBufferAttribute(D,G),S[L+N+0]=s.x,S[L+N+1]=s.y,S[L+N+2]=s.z,S[L+N+3]=0),y===!0&&(s.fromBufferAttribute(k,G),S[L+N+4]=s.x,S[L+N+5]=s.y,S[L+N+6]=s.z,S[L+N+7]=0),_===!0&&(s.fromBufferAttribute(z,G),S[L+N+8]=s.x,S[L+N+9]=s.y,S[L+N+10]=s.z,S[L+N+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new we(m,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let y=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Jy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var va=class extends cn{constructor(e,t,n,s,r,o,a,l,c,h=ir){if(h!==ir&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ir&&(n=Es),n===void 0&&h===ur&&(n=hr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},bf=new cn,fd=new va(1,1),wf=new ma,Tf=new Oc,Sf=new xa,pd=[],md=[],gd=new Float32Array(16),yd=new Float32Array(9),_d=new Float32Array(4);function wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pd[s];if(r===void 0&&(r=new Float32Array(s),pd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ka(i,e){let t=md[e];t===void 0&&(t=new Int32Array(e),md[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;_d.set(n),i.uniformMatrix2fv(this.addr,!1,_d),rn(t,n)}}function s_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),rn(t,n)}}function r_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;gd.set(n),i.uniformMatrix4fv(this.addr,!1,gd),rn(t,n)}}function o_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function h_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fd.compareFunction=_f,r=fd):r=bf,t.setTexture2D(e||r,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tf,s)}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Sf,s)}function y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wf,s)}function __(i){switch(i){case 5126:return Qy;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return y_}}function x_(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){let t=wr(e,this.size,2);i.uniform2fv(this.addr,t)}function E_(i,e){let t=wr(e,this.size,3);i.uniform3fv(this.addr,t)}function M_(i,e){let t=wr(e,this.size,4);i.uniform4fv(this.addr,t)}function b_(i,e){let t=wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w_(i,e){let t=wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T_(i,e){let t=wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S_(i,e){i.uniform1iv(this.addr,e)}function R_(i,e){i.uniform2iv(this.addr,e)}function A_(i,e){i.uniform3iv(this.addr,e)}function C_(i,e){i.uniform4iv(this.addr,e)}function P_(i,e){i.uniform1uiv(this.addr,e)}function I_(i,e){i.uniform2uiv(this.addr,e)}function D_(i,e){i.uniform3uiv(this.addr,e)}function L_(i,e){i.uniform4uiv(this.addr,e)}function N_(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bf,r[o])}function H_(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tf,r[o])}function B_(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Sf,r[o])}function U_(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wf,r[o])}function O_(i){switch(i){case 5126:return x_;case 35664:return v_;case 35665:return E_;case 35666:return M_;case 35674:return b_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return S_;case 35667:case 35671:return R_;case 35668:case 35672:return A_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return I_;case 36295:return D_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return U_}}var zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=__(t.type)}},Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O_(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function xd(i,e){i.seq.push(e),i.map[e.id]=e}function F_(i,e,t){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),o=Gl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xd(t,c===void 0?new zc(a,i,e):new Gc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Vc(a),xd(t,u)),t=u}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);F_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var k_=37297,z_=0;function G_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ed=new ut;function V_(i){gt._getMatrix(Ed,gt.workingColorSpace,i);let e=`mat3( ${Ed.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Za:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Md(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+G_(i.getShaderSource(e),o)}else return s}function W_(i,e){let t=V_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function X_(i,e){let t;switch(e){case xh:t="Linear";break;case vh:t="Reinhard";break;case Eh:t="Cineon";break;case Mh:t="ACESFilmic";break;case mo:t="AgX";break;case bh:t="Neutral";break;case s0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xo=new B;function Y_(){gt.getLuminanceCoefficients(Xo);let i=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function $_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yr(i){return i!==""}function bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(K_,J_)}var j_=new Map;function J_(i,e){let t=ft[e];if(t===void 0){let n=j_.get(e);if(n!==void 0)t=ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wc(t)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Td(i){return i.replace(Q_,ex)}function ex(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function tx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ya?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function nx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case cr:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ix(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:e="ENVMAP_MODE_REFRACTION";break}return e}function sx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rf:e="ENVMAP_BLENDING_MULTIPLY";break;case n0:e="ENVMAP_BLENDING_MIX";break;case i0:e="ENVMAP_BLENDING_ADD";break}return e}function rx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ox(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tx(t),c=nx(t),h=ix(t),u=sx(t),d=rx(t),f=q_(t),y=$_(r),_=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Yr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(g=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?ft.tonemapping_pars_fragment:"",t.toneMapping!==ji?X_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,W_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),o=Wc(o),o=bd(o,t),o=wd(o,t),a=Wc(a),a=bd(a,t),a=wd(a,t),o=Td(o),a=Td(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=v+g+o,m=v+p+a,b=vd(s,s.VERTEX_SHADER,x),S=vd(s,s.FRAGMENT_SHADER,m);s.attachShader(_,b),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(D){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(b).trim(),L=s.getShaderInfoLog(S).trim(),G=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,S);else{let Q=Md(s,b,"vertex"),Z=Md(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+Q+`
`+Z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||L==="")&&(N=!1);N&&(D.diagnostics={runnable:G,programLog:k,vertexShader:{log:z,prefix:g},fragmentShader:{log:L,prefix:p}})}s.deleteShader(b),s.deleteShader(S),R=new or(s,_),M=Z_(s,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,k_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=S,this}var ax=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=ax++,this.code=e,this.usedTimes=0}};function lx(i,e,t,n,s,r,o){let a=new io,l=new Xc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,E,D,k,z){let L=k.fog,G=z.geometry,N=M.isMeshStandardMaterial?k.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),Z=Q&&Q.mapping===qa?Q.image.height:null,K=y[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=ue!==void 0?ue.length:0,Te=0;G.morphAttributes.position!==void 0&&(Te=1),G.morphAttributes.normal!==void 0&&(Te=2),G.morphAttributes.color!==void 0&&(Te=3);let De,j,de,w;if(K){let Ke=pi[K];De=Ke.vertexShader,j=Ke.fragmentShader}else De=M.vertexShader,j=M.fragmentShader,l.update(M),de=l.getVertexShaderID(M),w=l.getFragmentShaderID(M);let A=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),V=z.isInstancedMesh===!0,Y=z.isBatchedMesh===!0,oe=!!M.map,X=!!M.matcap,W=!!Q,I=!!M.aoMap,le=!!M.lightMap,q=!!M.bumpMap,fe=!!M.normalMap,ge=!!M.displacementMap,Ie=!!M.emissiveMap,Pe=!!M.metalnessMap,O=!!M.roughnessMap,P=M.anisotropy>0,ee=M.clearcoat>0,he=M.dispersion>0,ve=M.iridescence>0,$=M.sheen>0,Se=M.transmission>0,J=P&&!!M.anisotropyMap,re=ee&&!!M.clearcoatMap,Me=ee&&!!M.clearcoatNormalMap,ce=ee&&!!M.clearcoatRoughnessMap,Ae=ve&&!!M.iridescenceMap,Ne=ve&&!!M.iridescenceThicknessMap,Ve=$&&!!M.sheenColorMap,He=$&&!!M.sheenRoughnessMap,qe=!!M.specularMap,Re=!!M.specularColorMap,be=!!M.specularIntensityMap,F=Se&&!!M.transmissionMap,me=Se&&!!M.thicknessMap,se=!!M.gradientMap,ye=!!M.alphaMap,Be=M.alphaTest>0,Ue=!!M.alphaHash,tt=!!M.extensions,mt=ji;M.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Ot={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:j,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:w,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Y,batchingColor:Y&&z._colorsTexture!==null,instancing:V,instancingColor:V&&z.instanceColor!==null,instancingMorph:V&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:dn,alphaToCoverage:!!M.alphaToCoverage,map:oe,matcap:X,envMap:W,envMapMode:W&&Q.mapping,envMapCubeUVHeight:Z,aoMap:I,lightMap:le,bumpMap:q,normalMap:fe,displacementMap:d&&ge,emissiveMap:Ie,normalMapObjectSpace:fe&&M.normalMapType===c0,normalMapTangentSpace:fe&&M.normalMapType===yf,metalnessMap:Pe,roughnessMap:O,anisotropy:P,anisotropyMap:J,clearcoat:ee,clearcoatMap:re,clearcoatNormalMap:Me,clearcoatRoughnessMap:ce,dispersion:he,iridescence:ve,iridescenceMap:Ae,iridescenceThicknessMap:Ne,sheen:$,sheenColorMap:Ve,sheenRoughnessMap:He,specularMap:qe,specularColorMap:Re,specularIntensityMap:be,transmission:Se,transmissionMap:F,thicknessMap:me,gradientMap:se,opaque:M.transparent===!1&&M.blending===nr&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:Be,alphaHash:Ue,combine:M.combine,mapUv:oe&&_(M.map.channel),aoMapUv:I&&_(M.aoMap.channel),lightMapUv:le&&_(M.lightMap.channel),bumpMapUv:q&&_(M.bumpMap.channel),normalMapUv:fe&&_(M.normalMap.channel),displacementMapUv:ge&&_(M.displacementMap.channel),emissiveMapUv:Ie&&_(M.emissiveMap.channel),metalnessMapUv:Pe&&_(M.metalnessMap.channel),roughnessMapUv:O&&_(M.roughnessMap.channel),anisotropyMapUv:J&&_(M.anisotropyMap.channel),clearcoatMapUv:re&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Me&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(M.sheenRoughnessMap.channel),specularMapUv:qe&&_(M.specularMap.channel),specularColorMapUv:Re&&_(M.specularColorMap.channel),specularIntensityMapUv:be&&_(M.specularIntensityMap.channel),transmissionMapUv:F&&_(M.transmissionMap.channel),thicknessMapUv:me&&_(M.thicknessMap.channel),alphaMapUv:ye&&_(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(fe||P),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(oe||ye),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:U,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Te,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:oe&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===It,decodeVideoTextureEmissive:Ie&&M.emissiveMap.isVideoTexture===!0&&gt.getTransfer(M.emissiveMap.colorSpace)===It,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===vt,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:tt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&M.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function p(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)E.push(D),E.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(v(E,M),x(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function v(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function m(M){let E=y[M.type],D;if(E){let k=pi[E];D=rs.clone(k.uniforms)}else D=M.uniforms;return D}function b(M,E){let D;for(let k=0,z=h.length;k<z;k++){let L=h[k];if(L.cacheKey===E){D=L,++D.usedTimes;break}}return D===void 0&&(D=new ox(i,E,M,r),h.push(D)),D}function S(M){if(--M.usedTimes===0){let E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:m,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:R}}function cx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,y,_,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:y,renderOrder:u.renderOrder,z:_,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=y,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,d,f,y,_,g){let p=o(u,d,f,y,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,y,_,g){let p=o(u,d,f,y,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||hx),n.length>1&&n.sort(d||Rd),s.length>1&&s.sort(d||Rd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ux(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ad,i.set(n,[o])):s>=r.length?(o=new Ad,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new xe};break;case"SpotLight":t={position:new B,direction:new B,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var px=0;function mx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gx(i){let e=new dx,t=fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new st,o=new st;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,y=0,_=0,g=0,p=0,v=0,x=0,m=0,b=0,S=0,T=0;c.sort(mx);for(let M=0,E=c.length;M<E;M++){let D=c[M],k=D.color,z=D.intensity,L=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*z,u+=k.g*z,d+=k.b*z;else if(D.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(D.sh.coefficients[N],z);T++}else if(D.isDirectionalLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,Z=t.get(D);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=D.shadow.matrix,v++}n.directional[f]=N,f++}else if(D.isSpotLight){let N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(k).multiplyScalar(z),N.distance=L,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[_]=N;let Q=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,Q.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[_]=Q.matrix,D.castShadow){let Z=t.get(D);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=G,m++}_++}else if(D.isRectAreaLight){let N=e.get(D);N.color.copy(k).multiplyScalar(z),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=N,g++}else if(D.isPointLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let Q=D.shadow,Z=t.get(D);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,n.pointShadow[y]=Z,n.pointShadowMap[y]=G,n.pointShadowMatrix[y]=D.shadow.matrix,x++}n.point[y]=N,y++}else if(D.isHemisphereLight){let N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(z),N.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[p]=N,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==y||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==x||R.numSpotShadows!==m||R.numSpotMaps!==b||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=y,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=m+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,R.directionalLength=f,R.pointLength=y,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=x,R.numSpotShadows=m,R.numSpotMaps=b,R.numLightProbes=T,n.version=px++)}function l(c,h){let u=0,d=0,f=0,y=0,_=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let x=c[p];if(x.isDirectionalLight){let m=n.directional[u];m.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(g),u++}else if(x.isSpotLight){let m=n.spot[f];m.position.setFromMatrixPosition(x.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let m=n.rectArea[y];m.position.setFromMatrixPosition(x.matrixWorld),m.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),m.halfWidth.set(x.width*.5,0,0),m.halfHeight.set(0,x.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let m=n.point[d];m.position.setFromMatrixPosition(x.matrixWorld),m.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let m=n.hemi[_];m.direction.setFromMatrixPosition(x.matrixWorld),m.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Cd(i){let e=new gx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cd(i),e.set(s,[a])):r>=o.length?(a=new Cd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var qc=class extends Cn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=a0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends Cn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`;function vx(i,e,t){let n=new so,s=new we,r=new we,o=new Tt,a=new qc({depthPacking:l0}),l=new $c,c={},h=t.maxTextureSize,u={[gi]:en,[en]:gi,[vt]:vt},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:_x,fragmentShader:xx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let y=new ot;y.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new C(y,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let p=this.type;this.render=function(S,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(mi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=p!==Ai&&this.type===Ai,L=p===Ai&&this.type!==Ai;for(let G=0,N=S.length;G<N;G++){let Q=S[G],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let K=Z.getFrameExtents();if(s.multiply(K),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,Z.mapSize.y=r.y)),Z.map===null||z===!0||L===!0){let ae=this.type!==Ai?{minFilter:xn,magFilter:xn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new pn(s.x,s.y,ae),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let ue=Z.getViewportCount();for(let ae=0;ae<ue;ae++){let Te=Z.getViewport(ae);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),k.viewport(o),Z.updateMatrices(Q,ae),n=Z.getFrustum(),m(T,R,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===Ai&&v(Z,R),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,E,D)};function v(S,T){let R=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new pn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,R,f,_,null)}function x(S,T,R,M){let E=null,D=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)E=D;else if(E=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=E.uuid,z=T.uuid,L=c[k];L===void 0&&(L={},c[k]=L);let G=L[z];G===void 0&&(G=E.clone(),L[z]=G,T.addEventListener("dispose",b)),E=G}if(E.visible=T.visible,E.wireframe=T.wireframe,M===Ai?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:u[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=i.properties.get(E);k.light=R}return E}function m(S,T,R,M,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Ai)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let z=e.update(S),L=S.material;if(Array.isArray(L)){let G=z.groups;for(let N=0,Q=G.length;N<Q;N++){let Z=G[N],K=L[Z.materialIndex];if(K&&K.visible){let ue=x(S,K,M,E);S.onBeforeShadow(i,S,T,R,z,ue,Z),i.renderBufferDirect(R,null,z,ue,S,Z),S.onAfterShadow(i,S,T,R,z,ue,Z)}}}else if(L.visible){let G=x(S,L,M,E);S.onBeforeShadow(i,S,T,R,z,G,null),i.renderBufferDirect(R,null,z,G,S,null),S.onAfterShadow(i,S,T,R,z,G,null)}}let k=S.children;for(let z=0,L=k.length;z<L;z++)m(k[z],T,R,M,E)}function b(S){S.target.removeEventListener("dispose",b);for(let R in c){let M=c[R],E=S.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}var Ex={[tc]:nc,[ic]:oc,[sc]:ac,[ar]:rc,[nc]:tc,[oc]:ic,[ac]:sc,[rc]:ar};function Mx(i,e){function t(){let F=!1,me=new Tt,se=null,ye=new Tt(0,0,0,0);return{setMask:function(Be){se!==Be&&!F&&(i.colorMask(Be,Be,Be,Be),se=Be)},setLocked:function(Be){F=Be},setClear:function(Be,Ue,tt,mt,Ot){Ot===!0&&(Be*=mt,Ue*=mt,tt*=mt),me.set(Be,Ue,tt,mt),ye.equals(me)===!1&&(i.clearColor(Be,Ue,tt,mt),ye.copy(me))},reset:function(){F=!1,se=null,ye.set(-1,0,0,0)}}}function n(){let F=!1,me=!1,se=null,ye=null,Be=null;return{setReversed:function(Ue){if(me!==Ue){let tt=e.get("EXT_clip_control");me?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let mt=Be;Be=null,this.setClear(mt)}me=Ue},getReversed:function(){return me},setTest:function(Ue){Ue?A(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Ue){se!==Ue&&!F&&(i.depthMask(Ue),se=Ue)},setFunc:function(Ue){if(me&&(Ue=Ex[Ue]),ye!==Ue){switch(Ue){case tc:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Ue}},setLocked:function(Ue){F=Ue},setClear:function(Ue){Be!==Ue&&(me&&(Ue=1-Ue),i.clearDepth(Ue),Be=Ue)},reset:function(){F=!1,se=null,ye=null,Be=null,me=!1}}}function s(){let F=!1,me=null,se=null,ye=null,Be=null,Ue=null,tt=null,mt=null,Ot=null;return{setTest:function(Ke){F||(Ke?A(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(Ke){me!==Ke&&!F&&(i.stencilMask(Ke),me=Ke)},setFunc:function(Ke,$t,Wt){(se!==Ke||ye!==$t||Be!==Wt)&&(i.stencilFunc(Ke,$t,Wt),se=Ke,ye=$t,Be=Wt)},setOp:function(Ke,$t,Wt){(Ue!==Ke||tt!==$t||mt!==Wt)&&(i.stencilOp(Ke,$t,Wt),Ue=Ke,tt=$t,mt=Wt)},setLocked:function(Ke){F=Ke},setClear:function(Ke){Ot!==Ke&&(i.clearStencil(Ke),Ot=Ke)},reset:function(){F=!1,me=null,se=null,ye=null,Be=null,Ue=null,tt=null,mt=null,Ot=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],y=null,_=!1,g=null,p=null,v=null,x=null,m=null,b=null,S=null,T=new xe(0,0,0),R=0,M=!1,E=null,D=null,k=null,z=null,L=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Q=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),N=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),N=Q>=2);let K=null,ue={},ae=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),De=new Tt().fromArray(ae),j=new Tt().fromArray(Te);function de(F,me,se,ye){let Be=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(F,Ue),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<se;tt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(me+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Ue}let w={};w[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),A(i.DEPTH_TEST),o.setFunc(ar),q(!1),fe(Iu),A(i.CULL_FACE),I(mi);function A(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function U(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function V(F,me){return u[F]!==me?(i.bindFramebuffer(F,me),u[F]=me,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Y(F,me){let se=f,ye=!1;if(F){se=d.get(me),se===void 0&&(se=[],d.set(me,se));let Be=F.textures;if(se.length!==Be.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,tt=Be.length;Ue<tt;Ue++)se[Ue]=i.COLOR_ATTACHMENT0+Ue;se.length=Be.length,ye=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ye=!0);ye&&i.drawBuffers(se)}function oe(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let X={[xs]:i.FUNC_ADD,[Fp]:i.FUNC_SUBTRACT,[kp]:i.FUNC_REVERSE_SUBTRACT};X[zp]=i.MIN,X[Gp]=i.MAX;let W={[Vp]:i.ZERO,[Wp]:i.ONE,[Xp]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[jp]:i.SRC_ALPHA_SATURATE,[Zp]:i.DST_COLOR,[qp]:i.DST_ALPHA,[Yp]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[Kp]:i.ONE_MINUS_DST_COLOR,[$p]:i.ONE_MINUS_DST_ALPHA,[Jp]:i.CONSTANT_COLOR,[Qp]:i.ONE_MINUS_CONSTANT_COLOR,[e0]:i.CONSTANT_ALPHA,[t0]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,me,se,ye,Be,Ue,tt,mt,Ot,Ke){if(F===mi){_===!0&&(U(i.BLEND),_=!1);return}if(_===!1&&(A(i.BLEND),_=!0),F!==Op){if(F!==g||Ke!==M){if((p!==xs||m!==xs)&&(i.blendEquation(i.FUNC_ADD),p=xs,m=xs),Ke)switch(F){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zt:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,x=null,b=null,S=null,T.set(0,0,0),R=0,g=F,M=Ke}return}Be=Be||me,Ue=Ue||se,tt=tt||ye,(me!==p||Be!==m)&&(i.blendEquationSeparate(X[me],X[Be]),p=me,m=Be),(se!==v||ye!==x||Ue!==b||tt!==S)&&(i.blendFuncSeparate(W[se],W[ye],W[Ue],W[tt]),v=se,x=ye,b=Ue,S=tt),(mt.equals(T)===!1||Ot!==R)&&(i.blendColor(mt.r,mt.g,mt.b,Ot),T.copy(mt),R=Ot),g=F,M=!1}function le(F,me){F.side===vt?U(i.CULL_FACE):A(i.CULL_FACE);let se=F.side===en;me&&(se=!se),q(se),F.blending===nr&&F.transparent===!1?I(mi):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ye=F.stencilWrite;a.setTest(ye),ye&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?A(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function fe(F){F!==Bp?(A(i.CULL_FACE),F!==D&&(F===Iu?i.cullFace(i.BACK):F===Up?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),D=F}function ge(F){F!==k&&(N&&i.lineWidth(F),k=F)}function Ie(F,me,se){F?(A(i.POLYGON_OFFSET_FILL),(z!==me||L!==se)&&(i.polygonOffset(me,se),z=me,L=se)):U(i.POLYGON_OFFSET_FILL)}function Pe(F){F?A(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function O(F){F===void 0&&(F=i.TEXTURE0+G-1),K!==F&&(i.activeTexture(F),K=F)}function P(F,me,se){se===void 0&&(K===null?se=i.TEXTURE0+G-1:se=K);let ye=ue[se];ye===void 0&&(ye={type:void 0,texture:void 0},ue[se]=ye),(ye.type!==F||ye.texture!==me)&&(K!==se&&(i.activeTexture(se),K=se),i.bindTexture(F,me||w[F]),ye.type=F,ye.texture=me)}function ee(){let F=ue[K];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(F){De.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),De.copy(F))}function He(F){j.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function qe(F,me){let se=c.get(me);se===void 0&&(se=new WeakMap,c.set(me,se));let ye=se.get(F);ye===void 0&&(ye=i.getUniformBlockIndex(me,F.name),se.set(F,ye))}function Re(F,me){let ye=c.get(me).get(F);l.get(me)!==ye&&(i.uniformBlockBinding(me,ye,F.__bindingPointIndex),l.set(me,ye))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ue={},u={},d=new WeakMap,f=[],y=null,_=!1,g=null,p=null,v=null,x=null,m=null,b=null,S=null,T=new xe(0,0,0),R=0,M=!1,E=null,D=null,k=null,z=null,L=null,De.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:A,disable:U,bindFramebuffer:V,drawBuffers:Y,useProgram:oe,setBlending:I,setMaterial:le,setFlipSided:q,setCullFace:fe,setLineWidth:ge,setPolygonOffset:Ie,setScissorTest:Pe,activeTexture:O,bindTexture:P,unbindTexture:ee,compressedTexImage2D:he,compressedTexImage3D:ve,texImage2D:Ae,texImage3D:Ne,updateUBOMapping:qe,uniformBlockBinding:Re,texStorage2D:Me,texStorage3D:ce,texSubImage2D:$,texSubImage3D:Se,compressedTexSubImage2D:J,compressedTexSubImage3D:re,scissor:Ve,viewport:He,reset:be}}function Pd(i,e,t,n){let s=bx(n);switch(t){case hf:return i*e;case df:return i*e;case ff:return i*e*2;case Ah:return i*e/s.components*s.byteLength;case Ch:return i*e/s.components*s.byteLength;case pf:return i*e*2/s.components*s.byteLength;case Ph:return i*e*2/s.components*s.byteLength;case uf:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Ih:return i*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:case dc:return Math.max(i,16)*Math.max(e,8)/4;case cc:case uc:return Math.max(i,8)*Math.max(e,8)/2;case fc:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case da:case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mf:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bx(i){switch(i){case Li:case af:return{byteLength:1,components:1};case to:case lf:case un:return{byteLength:2,components:1};case Sh:case Rh:return{byteLength:2,components:4};case Es:case Th:case wn:return{byteLength:4,components:1};case cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,P){return f?new OffscreenCanvas(O,P):no("canvas")}function _(O,P,ee){let he=1,ve=Pe(O);if((ve.width>ee||ve.height>ee)&&(he=ee/Math.max(ve.width,ve.height)),he<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let $=Math.floor(he*ve.width),Se=Math.floor(he*ve.height);u===void 0&&(u=y($,Se));let J=P?y($,Se):u;return J.width=$,J.height=Se,J.getContext("2d").drawImage(O,0,0,$,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+$+"x"+Se+")."),J}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),O;return O}function g(O){return O.generateMipmaps}function p(O){i.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(O,P,ee,he,ve=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let $=P;if(P===i.RED&&(ee===i.FLOAT&&($=i.R32F),ee===i.HALF_FLOAT&&($=i.R16F),ee===i.UNSIGNED_BYTE&&($=i.R8)),P===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&($=i.R8UI),ee===i.UNSIGNED_SHORT&&($=i.R16UI),ee===i.UNSIGNED_INT&&($=i.R32UI),ee===i.BYTE&&($=i.R8I),ee===i.SHORT&&($=i.R16I),ee===i.INT&&($=i.R32I)),P===i.RG&&(ee===i.FLOAT&&($=i.RG32F),ee===i.HALF_FLOAT&&($=i.RG16F),ee===i.UNSIGNED_BYTE&&($=i.RG8)),P===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&($=i.RG8UI),ee===i.UNSIGNED_SHORT&&($=i.RG16UI),ee===i.UNSIGNED_INT&&($=i.RG32UI),ee===i.BYTE&&($=i.RG8I),ee===i.SHORT&&($=i.RG16I),ee===i.INT&&($=i.RG32I)),P===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&($=i.RGB8UI),ee===i.UNSIGNED_SHORT&&($=i.RGB16UI),ee===i.UNSIGNED_INT&&($=i.RGB32UI),ee===i.BYTE&&($=i.RGB8I),ee===i.SHORT&&($=i.RGB16I),ee===i.INT&&($=i.RGB32I)),P===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&($=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&($=i.RGBA16UI),ee===i.UNSIGNED_INT&&($=i.RGBA32UI),ee===i.BYTE&&($=i.RGBA8I),ee===i.SHORT&&($=i.RGBA16I),ee===i.INT&&($=i.RGBA32I)),P===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),P===i.RGBA){let Se=ve?Za:gt.getTransfer(he);ee===i.FLOAT&&($=i.RGBA32F),ee===i.HALF_FLOAT&&($=i.RGBA16F),ee===i.UNSIGNED_BYTE&&($=Se===It?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function m(O,P){let ee;return O?P===null||P===Es||P===hr?ee=i.DEPTH24_STENCIL8:P===wn?ee=i.DEPTH32F_STENCIL8:P===to&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Es||P===hr?ee=i.DEPTH_COMPONENT24:P===wn?ee=i.DEPTH_COMPONENT32F:P===to&&(ee=i.DEPTH_COMPONENT16),ee}function b(O,P){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==xn&&O.minFilter!==qt?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function S(O){let P=O.target;P.removeEventListener("dispose",S),R(P),P.isVideoTexture&&h.delete(P)}function T(O){let P=O.target;P.removeEventListener("dispose",T),E(P)}function R(O){let P=n.get(O);if(P.__webglInit===void 0)return;let ee=O.source,he=d.get(ee);if(he){let ve=he[P.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&M(O),Object.keys(he).length===0&&d.delete(ee)}n.remove(O)}function M(O){let P=n.get(O);i.deleteTexture(P.__webglTexture);let ee=O.source,he=d.get(ee);delete he[P.__cacheKey],o.memory.textures--}function E(O){let P=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(P.__webglFramebuffer[he]))for(let ve=0;ve<P.__webglFramebuffer[he].length;ve++)i.deleteFramebuffer(P.__webglFramebuffer[he][ve]);else i.deleteFramebuffer(P.__webglFramebuffer[he]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[he])}else{if(Array.isArray(P.__webglFramebuffer))for(let he=0;he<P.__webglFramebuffer.length;he++)i.deleteFramebuffer(P.__webglFramebuffer[he]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let he=0;he<P.__webglColorRenderbuffer.length;he++)P.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[he]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let ee=O.textures;for(let he=0,ve=ee.length;he<ve;he++){let $=n.get(ee[he]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(ee[he])}n.remove(O)}let D=0;function k(){D=0}function z(){let O=D;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),D+=1,O}function L(O){let P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function G(O,P){let ee=n.get(O);if(O.isVideoTexture&&ge(O),O.isRenderTargetTexture===!1&&O.version>0&&ee.__version!==O.version){let he=O.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(ee,O,P);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+P)}function N(O,P){let ee=n.get(O);if(O.version>0&&ee.__version!==O.version){j(ee,O,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+P)}function Q(O,P){let ee=n.get(O);if(O.version>0&&ee.__version!==O.version){j(ee,O,P);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+P)}function Z(O,P){let ee=n.get(O);if(O.version>0&&ee.__version!==O.version){de(ee,O,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+P)}let K={[yi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},ue={[xn]:i.NEAREST,[wh]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[qr]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},ae={[h0]:i.NEVER,[g0]:i.ALWAYS,[u0]:i.LESS,[_f]:i.LEQUAL,[d0]:i.EQUAL,[m0]:i.GEQUAL,[f0]:i.GREATER,[p0]:i.NOTEQUAL};function Te(O,P){if(P.type===wn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===qt||P.magFilter===qr||P.magFilter===Qs||P.magFilter===ci||P.minFilter===qt||P.minFilter===qr||P.minFilter===Qs||P.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,K[P.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,K[P.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,K[P.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,ue[P.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,ue[P.minFilter]),P.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,ae[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===xn||P.minFilter!==Qs&&P.minFilter!==ci||P.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function De(O,P){let ee=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",S));let he=P.source,ve=d.get(he);ve===void 0&&(ve={},d.set(he,ve));let $=L(P);if($!==O.__cacheKey){ve[$]===void 0&&(ve[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ve[$].usedTimes++;let Se=ve[O.__cacheKey];Se!==void 0&&(ve[O.__cacheKey].usedTimes--,Se.usedTimes===0&&M(P)),O.__cacheKey=$,O.__webglTexture=ve[$].texture}return ee}function j(O,P,ee){let he=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(he=i.TEXTURE_3D);let ve=De(O,P),$=P.source;t.bindTexture(he,O.__webglTexture,i.TEXTURE0+ee);let Se=n.get($);if($.version!==Se.__version||ve===!0){t.activeTexture(i.TEXTURE0+ee);let J=gt.getPrimaries(gt.workingColorSpace),re=P.colorSpace===Zi?null:gt.getPrimaries(P.colorSpace),Me=P.colorSpace===Zi||J===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ce=_(P.image,!1,s.maxTextureSize);ce=Ie(P,ce);let Ae=r.convert(P.format,P.colorSpace),Ne=r.convert(P.type),Ve=x(P.internalFormat,Ae,Ne,P.colorSpace,P.isVideoTexture);Te(he,P);let He,qe=P.mipmaps,Re=P.isVideoTexture!==!0,be=Se.__version===void 0||ve===!0,F=$.dataReady,me=b(P,ce);if(P.isDepthTexture)Ve=m(P.format===ur,P.type),be&&(Re?t.texStorage2D(i.TEXTURE_2D,1,Ve,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ce.width,ce.height,0,Ae,Ne,null));else if(P.isDataTexture)if(qe.length>0){Re&&be&&t.texStorage2D(i.TEXTURE_2D,me,Ve,qe[0].width,qe[0].height);for(let se=0,ye=qe.length;se<ye;se++)He=qe[se],Re?F&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,He.width,He.height,Ae,Ne,He.data):t.texImage2D(i.TEXTURE_2D,se,Ve,He.width,He.height,0,Ae,Ne,He.data);P.generateMipmaps=!1}else Re?(be&&t.texStorage2D(i.TEXTURE_2D,me,Ve,ce.width,ce.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,Ae,Ne,ce.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,ce.width,ce.height,0,Ae,Ne,ce.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Re&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Ve,qe[0].width,qe[0].height,ce.depth);for(let se=0,ye=qe.length;se<ye;se++)if(He=qe[se],P.format!==Wn)if(Ae!==null)if(Re){if(F)if(P.layerUpdates.size>0){let Be=Pd(He.width,He.height,P.format,P.type);for(let Ue of P.layerUpdates){let tt=He.data.subarray(Ue*Be/He.data.BYTES_PER_ELEMENT,(Ue+1)*Be/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ue,He.width,He.height,1,Ae,tt)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,He.width,He.height,ce.depth,Ae,He.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ve,He.width,He.height,ce.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,He.width,He.height,ce.depth,Ae,Ne,He.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ve,He.width,He.height,ce.depth,0,Ae,Ne,He.data)}else{Re&&be&&t.texStorage2D(i.TEXTURE_2D,me,Ve,qe[0].width,qe[0].height);for(let se=0,ye=qe.length;se<ye;se++)He=qe[se],P.format!==Wn?Ae!==null?Re?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,He.width,He.height,Ae,He.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ve,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?F&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,He.width,He.height,Ae,Ne,He.data):t.texImage2D(i.TEXTURE_2D,se,Ve,He.width,He.height,0,Ae,Ne,He.data)}else if(P.isDataArrayTexture)if(Re){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Ve,ce.width,ce.height,ce.depth),F)if(P.layerUpdates.size>0){let se=Pd(ce.width,ce.height,P.format,P.type);for(let ye of P.layerUpdates){let Be=ce.data.subarray(ye*se/ce.data.BYTES_PER_ELEMENT,(ye+1)*se/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,ce.width,ce.height,1,Ae,Ne,Be)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Ne,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ce.width,ce.height,ce.depth,0,Ae,Ne,ce.data);else if(P.isData3DTexture)Re?(be&&t.texStorage3D(i.TEXTURE_3D,me,Ve,ce.width,ce.height,ce.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,Ne,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ce.width,ce.height,ce.depth,0,Ae,Ne,ce.data);else if(P.isFramebufferTexture){if(be)if(Re)t.texStorage2D(i.TEXTURE_2D,me,Ve,ce.width,ce.height);else{let se=ce.width,ye=ce.height;for(let Be=0;Be<me;Be++)t.texImage2D(i.TEXTURE_2D,Be,Ve,se,ye,0,Ae,Ne,null),se>>=1,ye>>=1}}else if(qe.length>0){if(Re&&be){let se=Pe(qe[0]);t.texStorage2D(i.TEXTURE_2D,me,Ve,se.width,se.height)}for(let se=0,ye=qe.length;se<ye;se++)He=qe[se],Re?F&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ae,Ne,He):t.texImage2D(i.TEXTURE_2D,se,Ve,Ae,Ne,He);P.generateMipmaps=!1}else if(Re){if(be){let se=Pe(ce);t.texStorage2D(i.TEXTURE_2D,me,Ve,se.width,se.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ne,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ae,Ne,ce);g(P)&&p(he),Se.__version=$.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function de(O,P,ee){if(P.image.length!==6)return;let he=De(O,P),ve=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ee);let $=n.get(ve);if(ve.version!==$.__version||he===!0){t.activeTexture(i.TEXTURE0+ee);let Se=gt.getPrimaries(gt.workingColorSpace),J=P.colorSpace===Zi?null:gt.getPrimaries(P.colorSpace),re=P.colorSpace===Zi||Se===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Me=P.isCompressedTexture||P.image[0].isCompressedTexture,ce=P.image[0]&&P.image[0].isDataTexture,Ae=[];for(let ye=0;ye<6;ye++)!Me&&!ce?Ae[ye]=_(P.image[ye],!0,s.maxCubemapSize):Ae[ye]=ce?P.image[ye].image:P.image[ye],Ae[ye]=Ie(P,Ae[ye]);let Ne=Ae[0],Ve=r.convert(P.format,P.colorSpace),He=r.convert(P.type),qe=x(P.internalFormat,Ve,He,P.colorSpace),Re=P.isVideoTexture!==!0,be=$.__version===void 0||he===!0,F=ve.dataReady,me=b(P,Ne);Te(i.TEXTURE_CUBE_MAP,P);let se;if(Me){Re&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,qe,Ne.width,Ne.height);for(let ye=0;ye<6;ye++){se=Ae[ye].mipmaps;for(let Be=0;Be<se.length;Be++){let Ue=se[Be];P.format!==Wn?Ve!==null?Re?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,0,0,Ue.width,Ue.height,Ve,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,qe,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,0,0,Ue.width,Ue.height,Ve,He,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be,qe,Ue.width,Ue.height,0,Ve,He,Ue.data)}}}else{if(se=P.mipmaps,Re&&be){se.length>0&&me++;let ye=Pe(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,qe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(ce){Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ae[ye].width,Ae[ye].height,Ve,He,Ae[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,qe,Ae[ye].width,Ae[ye].height,0,Ve,He,Ae[ye].data);for(let Be=0;Be<se.length;Be++){let tt=se[Be].image[ye].image;Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,0,0,tt.width,tt.height,Ve,He,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,qe,tt.width,tt.height,0,Ve,He,tt.data)}}else{Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ve,He,Ae[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,qe,Ve,He,Ae[ye]);for(let Be=0;Be<se.length;Be++){let Ue=se[Be];Re?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,0,0,Ve,He,Ue.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Be+1,qe,Ve,He,Ue.image[ye])}}}g(P)&&p(i.TEXTURE_CUBE_MAP),$.__version=ve.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function w(O,P,ee,he,ve,$){let Se=r.convert(ee.format,ee.colorSpace),J=r.convert(ee.type),re=x(ee.internalFormat,Se,J,ee.colorSpace),Me=n.get(P),ce=n.get(ee);if(ce.__renderTarget=P,!Me.__hasExternalTextures){let Ae=Math.max(1,P.width>>$),Ne=Math.max(1,P.height>>$);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,$,re,Ae,Ne,P.depth,0,Se,J,null):t.texImage2D(ve,$,re,Ae,Ne,0,Se,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),fe(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ve,ce.__webglTexture,0,q(P)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ve,ce.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function A(O,P,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,O),P.depthBuffer){let he=P.depthTexture,ve=he&&he.isDepthTexture?he.type:null,$=m(P.stencilBuffer,ve),Se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=q(P);fe(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,$,P.width,P.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,$,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,$,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,O)}else{let he=P.textures;for(let ve=0;ve<he.length;ve++){let $=he[ve],Se=r.convert($.format,$.colorSpace),J=r.convert($.type),re=x($.internalFormat,Se,J,$.colorSpace),Me=q(P);ee&&fe(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,re,P.width,P.height):fe(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,re,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,re,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function U(O,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=n.get(P.depthTexture);he.__renderTarget=P,(!he.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),G(P.depthTexture,0);let ve=he.__webglTexture,$=q(P);if(P.depthTexture.format===ir)fe(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0);else if(P.depthTexture.format===ur)fe(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function V(O){let P=n.get(O),ee=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){let he=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),he){let ve=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,he.removeEventListener("dispose",ve)};he.addEventListener("dispose",ve),P.__depthDisposeCallback=ve}P.__boundDepthTexture=he}if(O.depthTexture&&!P.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");U(P.__webglFramebuffer,O)}else if(ee){P.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[he]),P.__webglDepthbuffer[he]===void 0)P.__webglDepthbuffer[he]=i.createRenderbuffer(),A(P.__webglDepthbuffer[he],O,!1);else{let ve=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=P.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),A(P.__webglDepthbuffer,O,!1);else{let he=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(O,P,ee){let he=n.get(O);P!==void 0&&w(he.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&V(O)}function oe(O){let P=O.texture,ee=n.get(O),he=n.get(P);O.addEventListener("dispose",T);let ve=O.textures,$=O.isWebGLCubeRenderTarget===!0,Se=ve.length>1;if(Se||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=P.version,o.memory.textures++),$){ee.__webglFramebuffer=[];for(let J=0;J<6;J++)if(P.mipmaps&&P.mipmaps.length>0){ee.__webglFramebuffer[J]=[];for(let re=0;re<P.mipmaps.length;re++)ee.__webglFramebuffer[J][re]=i.createFramebuffer()}else ee.__webglFramebuffer[J]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){ee.__webglFramebuffer=[];for(let J=0;J<P.mipmaps.length;J++)ee.__webglFramebuffer[J]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Se)for(let J=0,re=ve.length;J<re;J++){let Me=n.get(ve[J]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&fe(O)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let J=0;J<ve.length;J++){let re=ve[J];ee.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[J]);let Me=r.convert(re.format,re.colorSpace),ce=r.convert(re.type),Ae=x(re.internalFormat,Me,ce,re.colorSpace,O.isXRRenderTarget===!0),Ne=q(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ae,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,ee.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),A(ee.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Te(i.TEXTURE_CUBE_MAP,P);for(let J=0;J<6;J++)if(P.mipmaps&&P.mipmaps.length>0)for(let re=0;re<P.mipmaps.length;re++)w(ee.__webglFramebuffer[J][re],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,re);else w(ee.__webglFramebuffer[J],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);g(P)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let J=0,re=ve.length;J<re;J++){let Me=ve[J],ce=n.get(Me);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),Te(i.TEXTURE_2D,Me),w(ee.__webglFramebuffer,O,Me,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,0),g(Me)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(J=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,he.__webglTexture),Te(J,P),P.mipmaps&&P.mipmaps.length>0)for(let re=0;re<P.mipmaps.length;re++)w(ee.__webglFramebuffer[re],O,P,i.COLOR_ATTACHMENT0,J,re);else w(ee.__webglFramebuffer,O,P,i.COLOR_ATTACHMENT0,J,0);g(P)&&p(J),t.unbindTexture()}O.depthBuffer&&V(O)}function X(O){let P=O.textures;for(let ee=0,he=P.length;ee<he;ee++){let ve=P[ee];if(g(ve)){let $=v(O),Se=n.get(ve).__webglTexture;t.bindTexture($,Se),p($),t.unbindTexture()}}}let W=[],I=[];function le(O){if(O.samples>0){if(fe(O)===!1){let P=O.textures,ee=O.width,he=O.height,ve=i.COLOR_BUFFER_BIT,$=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(O),J=P.length>1;if(J)for(let re=0;re<P.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let re=0;re<P.length;re++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[re]);let Me=n.get(P[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,ee,he,0,0,ee,he,ve,i.NEAREST),l===!0&&(W.length=0,I.length=0,W.push(i.COLOR_ATTACHMENT0+re),O.depthBuffer&&O.resolveDepthBuffer===!1&&(W.push($),I.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let re=0;re<P.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Se.__webglColorRenderbuffer[re]);let Me=n.get(P[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let P=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function q(O){return Math.min(s.maxSamples,O.samples)}function fe(O){let P=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ge(O){let P=o.render.frame;h.get(O)!==P&&(h.set(O,P),O.update())}function Ie(O,P){let ee=O.colorSpace,he=O.format,ve=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ee!==dn&&ee!==Zi&&(gt.getTransfer(ee)===It?(he!==Wn||ve!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),P}function Pe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=N,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=Y,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=w,this.useMultisampledRTT=fe}function Tx(i,e){function t(n,s=Zi){let r,o=gt.getTransfer(s);if(n===Li)return i.UNSIGNED_BYTE;if(n===Sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return i.BYTE;if(n===lf)return i.SHORT;if(n===to)return i.UNSIGNED_SHORT;if(n===Th)return i.INT;if(n===Es)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===uf)return i.RGB;if(n===Wn)return i.RGBA;if(n===df)return i.LUMINANCE;if(n===ff)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===Ah)return i.RED;if(n===Ch)return i.RED_INTEGER;if(n===pf)return i.RG;if(n===Ph)return i.RG_INTEGER;if(n===Ih)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===pc)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===yc||n===_c||n===xc||n===vc||n===Ec||n===Mc||n===bc||n===wc||n===Tc||n===Sc||n===Rc||n===Ac||n===Cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===da||n===Pc||n===Ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===da)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mf||n===Dc||n===Lc||n===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zc=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ce=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sx={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,y=.005;c.inputState.pinching&&d>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:Rx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new C(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,y=null,_=new Kc,g=t.getContextAttributes(),p=null,v=null,x=[],m=[],b=new we,S=null,T=new nn;T.viewport=new Tt;let R=new nn;R.viewport=new Tt;let M=[T,R],E=new Zc,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let de=x[j];return de===void 0&&(de=new Zr,x[j]=de),de.getTargetRaySpace()},this.getControllerGrip=function(j){let de=x[j];return de===void 0&&(de=new Zr,x[j]=de),de.getGripSpace()},this.getHand=function(j){let de=x[j];return de===void 0&&(de=new Zr,x[j]=de),de.getHandSpace()};function z(j){let de=m.indexOf(j.inputSource);if(de===-1)return;let w=x[de];w!==void 0&&(w.update(j.inputSource,j.frame,c||o),w.dispatchEvent({type:j.type,data:j.inputSource}))}function L(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let j=0;j<x.length;j++){let de=m[j];de!==null&&(m[j]=null,x[j].disconnect(de))}D=null,k=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,v=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0){let de={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new pn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let de=null,w=null,A=null;g.depth&&(A=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=g.stencil?ur:ir,w=g.stencil?hr:Es);let U={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(U),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new pn(d.textureWidth,d.textureHeight,{format:Wn,type:Li,depthTexture:new va(d.textureWidth,d.textureHeight,w,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(j){for(let de=0;de<j.removed.length;de++){let w=j.removed[de],A=m.indexOf(w);A>=0&&(m[A]=null,x[A].disconnect(w))}for(let de=0;de<j.added.length;de++){let w=j.added[de],A=m.indexOf(w);if(A===-1){for(let V=0;V<x.length;V++)if(V>=m.length){m.push(w),A=V;break}else if(m[V]===null){m[V]=w,A=V;break}if(A===-1)break}let U=x[A];U&&U.connect(w)}}let N=new B,Q=new B;function Z(j,de,w){N.setFromMatrixPosition(de.matrixWorld),Q.setFromMatrixPosition(w.matrixWorld);let A=N.distanceTo(Q),U=de.projectionMatrix.elements,V=w.projectionMatrix.elements,Y=U[14]/(U[10]-1),oe=U[14]/(U[10]+1),X=(U[9]+1)/U[5],W=(U[9]-1)/U[5],I=(U[8]-1)/U[0],le=(V[8]+1)/V[0],q=Y*I,fe=Y*le,ge=A/(-I+le),Ie=ge*-I;if(de.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ie),j.translateZ(ge),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),U[10]===-1)j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let Pe=Y+ge,O=oe+ge,P=q-Ie,ee=fe+(A-Ie),he=X*oe/O*Pe,ve=W*oe/O*Pe;j.projectionMatrix.makePerspective(P,ee,he,ve,Pe,O),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function K(j,de){de===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(de.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let de=j.near,w=j.far;_.texture!==null&&(_.depthNear>0&&(de=_.depthNear),_.depthFar>0&&(w=_.depthFar)),E.near=R.near=T.near=de,E.far=R.far=T.far=w,(D!==E.near||k!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,k=E.far),T.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,E.layers.mask=T.layers.mask|R.layers.mask;let A=j.parent,U=E.cameras;K(E,A);for(let V=0;V<U.length;V++)K(U[V],A);U.length===2?Z(E,T,R):E.projectionMatrix.copy(T.projectionMatrix),ue(j,E,A)};function ue(j,de,w){w===null?j.matrix.copy(de.matrixWorld):(j.matrix.copy(w.matrixWorld),j.matrix.invert(),j.matrix.multiply(de.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(de.projectionMatrix),j.projectionMatrixInverse.copy(de.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=pr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let ae=null;function Te(j,de){if(h=de.getViewerPose(c||o),y=de,h!==null){let w=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let A=!1;w.length!==E.cameras.length&&(E.cameras.length=0,A=!0);for(let V=0;V<w.length;V++){let Y=w[V],oe=null;if(f!==null)oe=f.getViewport(Y);else{let W=u.getViewSubImage(d,Y);oe=W.viewport,V===0&&(e.setRenderTargetTextures(v,W.colorTexture,d.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(v))}let X=M[V];X===void 0&&(X=new nn,X.layers.enable(V),X.viewport=new Tt,M[V]=X),X.matrix.fromArray(Y.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Y.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(oe.x,oe.y,oe.width,oe.height),V===0&&(E.matrix.copy(X.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),A===!0&&E.cameras.push(X)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")){let V=u.getDepthInformation(w[0]);V&&V.isValid&&V.texture&&_.init(e,V,s.renderState)}}for(let w=0;w<x.length;w++){let A=m[w],U=x[w];A!==null&&U!==void 0&&U.update(A,de,c||o)}ae&&ae(j,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),y=null}let De=new Mf;De.setAnimationLoop(Te),this.setAnimationLoop=function(j){ae=j},this.dispose=function(){}}},ys=new _i,Cx=new st;function Px(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ef(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,x,m){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,m)):p.isMeshMatcapMaterial?(r(g,p),y(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),x=v.envMap,m=v.envMapRotation;x&&(g.envMap.value=x,ys.copy(m),ys.x*=-1,ys.y*=-1,ys.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),g.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(ys)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ix(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let m=x.program;n.uniformBlockBinding(v,m)}function c(v,x){let m=s[v.id];m===void 0&&(y(v),m=h(v),s[v.id]=m,v.addEventListener("dispose",g));let b=x.program;n.updateUBOMapping(v,b);let S=e.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let x=u();v.__bindingPointIndex=x;let m=i.createBuffer(),b=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,m),m}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],m=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,T=m.length;S<T;S++){let R=Array.isArray(m[S])?m[S]:[m[S]];for(let M=0,E=R.length;M<E;M++){let D=R[M];if(f(D,S,M,b)===!0){let k=D.__offset,z=Array.isArray(D.value)?D.value:[D.value],L=0;for(let G=0;G<z.length;G++){let N=z[G],Q=_(N);typeof N=="number"||typeof N=="boolean"?(D.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,k+L,D.__data)):N.isMatrix3?(D.__data[0]=N.elements[0],D.__data[1]=N.elements[1],D.__data[2]=N.elements[2],D.__data[3]=0,D.__data[4]=N.elements[3],D.__data[5]=N.elements[4],D.__data[6]=N.elements[5],D.__data[7]=0,D.__data[8]=N.elements[6],D.__data[9]=N.elements[7],D.__data[10]=N.elements[8],D.__data[11]=0):(N.toArray(D.__data,L),L+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,x,m,b){let S=v.value,T=x+"_"+m;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let R=b[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return b[T]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function y(v){let x=v.uniforms,m=0,b=16;for(let T=0,R=x.length;T<R;T++){let M=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,D=M.length;E<D;E++){let k=M[E],z=Array.isArray(k.value)?k.value:[k.value];for(let L=0,G=z.length;L<G;L++){let N=z[L],Q=_(N),Z=m%b,K=Z%Q.boundary,ue=Z+K;m+=K,ue!==0&&b-ue<Q.storage&&(m+=b-ue),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=m,m+=Q.storage}}}let S=m%b;return S>0&&(m+=b-S),v.__size=m,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function g(v){let x=v.target;x.removeEventListener("dispose",g);let m=o.indexOf(x.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ea=class{constructor(e={}){let{canvas:t=L0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let y=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=ji,this.toneMappingExposure=1;let m=this,b=!1,S=0,T=0,R=null,M=-1,E=null,D=new Tt,k=new Tt,z=null,L=new xe(0),G=0,N=t.width,Q=t.height,Z=1,K=null,ue=null,ae=new Tt(0,0,N,Q),Te=new Tt(0,0,N,Q),De=!1,j=new so,de=!1,w=!1,A=new st,U=new st,V=new B,Y=new Tt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function W(){return R===null?Z:1}let I=n;function le(H,te){return t.getContext(H,te)}try{let H={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yh}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),I===null){let te="webgl2";if(I=le(te,H),I===null)throw le(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let q,fe,ge,Ie,Pe,O,P,ee,he,ve,$,Se,J,re,Me,ce,Ae,Ne,Ve,He,qe,Re,be,F;function me(){q=new qy(I),q.init(),Re=new Tx(I,q),fe=new zy(I,q,e,Re),ge=new Mx(I,q),fe.reverseDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),Ie=new Ky(I),Pe=new cx,O=new wx(I,q,ge,Pe,fe,Re,Ie),P=new Vy(m),ee=new Yy(m),he=new im(I),be=new Fy(I,he),ve=new $y(I,he,Ie,be),$=new Jy(I,ve,he,Ie),Ve=new jy(I,fe,O),ce=new Gy(Pe),Se=new lx(m,P,ee,q,fe,be,ce),J=new Px(m,Pe),re=new ux,Me=new yx(q),Ne=new Oy(m,P,ee,ge,$,f,l),Ae=new vx(m,$,fe),F=new Ix(I,Ie,fe,ge),He=new ky(I,q,Ie),qe=new Zy(I,q,Ie),Ie.programs=Se.programs,m.capabilities=fe,m.extensions=q,m.properties=Pe,m.renderLists=re,m.shadowMap=Ae,m.state=ge,m.info=Ie}me();let se=new jc(m,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let H=q.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=q.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(H){H!==void 0&&(Z=H,this.setSize(N,Q,!1))},this.getSize=function(H){return H.set(N,Q)},this.setSize=function(H,te,pe=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=H,Q=te,t.width=Math.floor(H*Z),t.height=Math.floor(te*Z),pe===!0&&(t.style.width=H+"px",t.style.height=te+"px"),this.setViewport(0,0,H,te)},this.getDrawingBufferSize=function(H){return H.set(N*Z,Q*Z).floor()},this.setDrawingBufferSize=function(H,te,pe){N=H,Q=te,Z=pe,t.width=Math.floor(H*pe),t.height=Math.floor(te*pe),this.setViewport(0,0,H,te)},this.getCurrentViewport=function(H){return H.copy(D)},this.getViewport=function(H){return H.copy(ae)},this.setViewport=function(H,te,pe,_e){H.isVector4?ae.set(H.x,H.y,H.z,H.w):ae.set(H,te,pe,_e),ge.viewport(D.copy(ae).multiplyScalar(Z).round())},this.getScissor=function(H){return H.copy(Te)},this.setScissor=function(H,te,pe,_e){H.isVector4?Te.set(H.x,H.y,H.z,H.w):Te.set(H,te,pe,_e),ge.scissor(k.copy(Te).multiplyScalar(Z).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(H){ge.setScissorTest(De=H)},this.setOpaqueSort=function(H){K=H},this.setTransparentSort=function(H){ue=H},this.getClearColor=function(H){return H.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(H=!0,te=!0,pe=!0){let _e=0;if(H){let ie=!1;if(R!==null){let Fe=R.texture.format;ie=Fe===Ih||Fe===Ph||Fe===Ch}if(ie){let Fe=R.texture.type,Xe=Fe===Li||Fe===Es||Fe===to||Fe===hr||Fe===Sh||Fe===Rh,je=Ne.getClearColor(),Je=Ne.getClearAlpha(),lt=je.r,ht=je.g,Qe=je.b;Xe?(y[0]=lt,y[1]=ht,y[2]=Qe,y[3]=Je,I.clearBufferuiv(I.COLOR,0,y)):(_[0]=lt,_[1]=ht,_[2]=Qe,_[3]=Je,I.clearBufferiv(I.COLOR,0,_))}else _e|=I.COLOR_BUFFER_BIT}te&&(_e|=I.DEPTH_BUFFER_BIT),pe&&(_e|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),re.dispose(),Me.dispose(),Pe.dispose(),P.dispose(),ee.dispose(),$.dispose(),be.dispose(),F.dispose(),Se.dispose(),se.dispose(),se.removeEventListener("sessionstart",jt),se.removeEventListener("sessionend",ti),ne.stop()};function ye(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let H=Ie.autoReset,te=Ae.enabled,pe=Ae.autoUpdate,_e=Ae.needsUpdate,ie=Ae.type;me(),Ie.autoReset=H,Ae.enabled=te,Ae.autoUpdate=pe,Ae.needsUpdate=_e,Ae.type=ie}function Ue(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function tt(H){let te=H.target;te.removeEventListener("dispose",tt),mt(te)}function mt(H){Ot(H),Pe.remove(H)}function Ot(H){let te=Pe.get(H).programs;te!==void 0&&(te.forEach(function(pe){Se.releaseProgram(pe)}),H.isShaderMaterial&&Se.releaseShaderCache(H))}this.renderBufferDirect=function(H,te,pe,_e,ie,Fe){te===null&&(te=oe);let Xe=ie.isMesh&&ie.matrixWorld.determinant()<0,je=Dt(H,te,pe,_e,ie);ge.setMaterial(_e,Xe);let Je=pe.index,lt=1;if(_e.wireframe===!0){if(Je=ve.getWireframeAttribute(pe),Je===void 0)return;lt=2}let ht=pe.drawRange,Qe=pe.attributes.position,bt=ht.start*lt,Ft=(ht.start+ht.count)*lt;Fe!==null&&(bt=Math.max(bt,Fe.start*lt),Ft=Math.min(Ft,(Fe.start+Fe.count)*lt)),Je!==null?(bt=Math.max(bt,0),Ft=Math.min(Ft,Je.count)):Qe!=null&&(bt=Math.max(bt,0),Ft=Math.min(Ft,Qe.count));let zt=Ft-bt;if(zt<0||zt===1/0)return;be.setup(ie,_e,je,pe,Je);let Rn,Ct=He;if(Je!==null&&(Rn=he.get(Je),Ct=qe,Ct.setIndex(Rn)),ie.isMesh)_e.wireframe===!0?(ge.setLineWidth(_e.wireframeLinewidth*W()),Ct.setMode(I.LINES)):Ct.setMode(I.TRIANGLES);else if(ie.isLine){let et=_e.linewidth;et===void 0&&(et=1),ge.setLineWidth(et*W()),ie.isLineSegments?Ct.setMode(I.LINES):ie.isLineLoop?Ct.setMode(I.LINE_LOOP):Ct.setMode(I.LINE_STRIP)}else ie.isPoints?Ct.setMode(I.POINTS):ie.isSprite&&Ct.setMode(I.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Ct.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let et=ie._multiDrawStarts,Ei=ie._multiDrawCounts,Pt=ie._multiDrawCount,ni=Je?he.get(Je).bytesPerElement:1,Ls=Pe.get(_e).currentProgram.getUniforms();for(let Hn=0;Hn<Pt;Hn++)Ls.setValue(I,"_gl_DrawID",Hn),Ct.render(et[Hn]/ni,Ei[Hn])}else if(ie.isInstancedMesh)Ct.renderInstances(bt,zt,ie.count);else if(pe.isInstancedBufferGeometry){let et=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Ei=Math.min(pe.instanceCount,et);Ct.renderInstances(bt,zt,Ei)}else Ct.render(bt,zt)};function Ke(H,te,pe){H.transparent===!0&&H.side===vt&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,Bt(H,te,pe),H.side=gi,H.needsUpdate=!0,Bt(H,te,pe),H.side=vt):Bt(H,te,pe)}this.compile=function(H,te,pe=null){pe===null&&(pe=H),p=Me.get(pe),p.init(te),x.push(p),pe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),H!==pe&&H.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),p.setupLights();let _e=new Set;return H.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Fe=ie.material;if(Fe)if(Array.isArray(Fe))for(let Xe=0;Xe<Fe.length;Xe++){let je=Fe[Xe];Ke(je,pe,ie),_e.add(je)}else Ke(Fe,pe,ie),_e.add(Fe)}),x.pop(),p=null,_e},this.compileAsync=function(H,te,pe=null){let _e=this.compile(H,te,pe);return new Promise(ie=>{function Fe(){if(_e.forEach(function(Xe){Pe.get(Xe).currentProgram.isReady()&&_e.delete(Xe)}),_e.size===0){ie(H);return}setTimeout(Fe,10)}q.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let $t=null;function Wt(H){$t&&$t(H)}function jt(){ne.stop()}function ti(){ne.start()}let ne=new Mf;ne.setAnimationLoop(Wt),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(H){$t=H,se.setAnimationLoop(H),H===null?ne.stop():ne.start()},se.addEventListener("sessionstart",jt),se.addEventListener("sessionend",ti),this.render=function(H,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(te),te=se.getCamera()),H.isScene===!0&&H.onBeforeRender(m,H,te,R),p=Me.get(H,x.length),p.init(te),x.push(p),U.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),j.setFromProjectionMatrix(U),w=this.localClippingEnabled,de=ce.init(this.clippingPlanes,w),g=re.get(H,v.length),g.init(),v.push(g),se.enabled===!0&&se.isPresenting===!0){let Fe=m.xr.getDepthSensingMesh();Fe!==null&&Le(Fe,te,-1/0,m.sortObjects)}Le(H,te,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(K,ue),X=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,X&&Ne.addToRenderList(g,H),this.info.render.frame++,de===!0&&ce.beginShadows();let pe=p.state.shadowsArray;Ae.render(pe,H,te),de===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=g.opaque,ie=g.transmissive;if(p.setupLights(),te.isArrayCamera){let Fe=te.cameras;if(ie.length>0)for(let Xe=0,je=Fe.length;Xe<je;Xe++){let Je=Fe[Xe];dt(_e,ie,H,Je)}X&&Ne.render(H);for(let Xe=0,je=Fe.length;Xe<je;Xe++){let Je=Fe[Xe];Ye(g,H,Je,Je.viewport)}}else ie.length>0&&dt(_e,ie,H,te),X&&Ne.render(H),Ye(g,H,te);R!==null&&(O.updateMultisampleRenderTarget(R),O.updateRenderTargetMipmap(R)),H.isScene===!0&&H.onAfterRender(m,H,te),be.resetDefaultState(),M=-1,E=null,x.pop(),x.length>0?(p=x[x.length-1],de===!0&&ce.setGlobalState(m.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Le(H,te,pe,_e){if(H.visible===!1)return;if(H.layers.test(te.layers)){if(H.isGroup)pe=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(te);else if(H.isLight)p.pushLight(H),H.castShadow&&p.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||j.intersectsSprite(H)){_e&&Y.setFromMatrixPosition(H.matrixWorld).applyMatrix4(U);let Xe=$.update(H),je=H.material;je.visible&&g.push(H,Xe,je,pe,Y.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||j.intersectsObject(H))){let Xe=$.update(H),je=H.material;if(_e&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),Y.copy(H.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Y.copy(Xe.boundingSphere.center)),Y.applyMatrix4(H.matrixWorld).applyMatrix4(U)),Array.isArray(je)){let Je=Xe.groups;for(let lt=0,ht=Je.length;lt<ht;lt++){let Qe=Je[lt],bt=je[Qe.materialIndex];bt&&bt.visible&&g.push(H,Xe,bt,pe,Y.z,Qe)}}else je.visible&&g.push(H,Xe,je,pe,Y.z,null)}}let Fe=H.children;for(let Xe=0,je=Fe.length;Xe<je;Xe++)Le(Fe[Xe],te,pe,_e)}function Ye(H,te,pe,_e){let ie=H.opaque,Fe=H.transmissive,Xe=H.transparent;p.setupLightsView(pe),de===!0&&ce.setGlobalState(m.clippingPlanes,pe),_e&&ge.viewport(D.copy(_e)),ie.length>0&&at(ie,te,pe),Fe.length>0&&at(Fe,te,pe),Xe.length>0&&at(Xe,te,pe),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function dt(H,te,pe,_e){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[_e.id]===void 0&&(p.state.transmissionRenderTarget[_e.id]=new pn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?un:Li,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Fe=p.state.transmissionRenderTarget[_e.id],Xe=_e.viewport||D;Fe.setSize(Xe.z,Xe.w);let je=m.getRenderTarget();m.setRenderTarget(Fe),m.getClearColor(L),G=m.getClearAlpha(),G<1&&m.setClearColor(16777215,.5),m.clear(),X&&Ne.render(pe);let Je=m.toneMapping;m.toneMapping=ji;let lt=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),p.setupLightsView(_e),de===!0&&ce.setGlobalState(m.clippingPlanes,_e),at(H,pe,_e),O.updateMultisampleRenderTarget(Fe),O.updateRenderTargetMipmap(Fe),q.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Qe=0,bt=te.length;Qe<bt;Qe++){let Ft=te[Qe],zt=Ft.object,Rn=Ft.geometry,Ct=Ft.material,et=Ft.group;if(Ct.side===vt&&zt.layers.test(_e.layers)){let Ei=Ct.side;Ct.side=en,Ct.needsUpdate=!0,At(zt,pe,_e,Rn,Ct,et),Ct.side=Ei,Ct.needsUpdate=!0,ht=!0}}ht===!0&&(O.updateMultisampleRenderTarget(Fe),O.updateRenderTargetMipmap(Fe))}m.setRenderTarget(je),m.setClearColor(L,G),lt!==void 0&&(_e.viewport=lt),m.toneMapping=Je}function at(H,te,pe){let _e=te.isScene===!0?te.overrideMaterial:null;for(let ie=0,Fe=H.length;ie<Fe;ie++){let Xe=H[ie],je=Xe.object,Je=Xe.geometry,lt=_e===null?Xe.material:_e,ht=Xe.group;je.layers.test(pe.layers)&&At(je,te,pe,Je,lt,ht)}}function At(H,te,pe,_e,ie,Fe){H.onBeforeRender(m,te,pe,_e,ie,Fe),H.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),ie.onBeforeRender(m,te,pe,_e,H,Fe),ie.transparent===!0&&ie.side===vt&&ie.forceSinglePass===!1?(ie.side=en,ie.needsUpdate=!0,m.renderBufferDirect(pe,te,_e,ie,H,Fe),ie.side=gi,ie.needsUpdate=!0,m.renderBufferDirect(pe,te,_e,ie,H,Fe),ie.side=vt):m.renderBufferDirect(pe,te,_e,ie,H,Fe),H.onAfterRender(m,te,pe,_e,ie,Fe)}function Bt(H,te,pe){te.isScene!==!0&&(te=oe);let _e=Pe.get(H),ie=p.state.lights,Fe=p.state.shadowsArray,Xe=ie.state.version,je=Se.getParameters(H,ie.state,Fe,te,pe),Je=Se.getProgramCacheKey(je),lt=_e.programs;_e.environment=H.isMeshStandardMaterial?te.environment:null,_e.fog=te.fog,_e.envMap=(H.isMeshStandardMaterial?ee:P).get(H.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&H.envMap===null?te.environmentRotation:H.envMapRotation,lt===void 0&&(H.addEventListener("dispose",tt),lt=new Map,_e.programs=lt);let ht=lt.get(Je);if(ht!==void 0){if(_e.currentProgram===ht&&_e.lightsStateVersion===Xe)return Oe(H,je),ht}else je.uniforms=Se.getUniforms(H),H.onBeforeCompile(je,m),ht=Se.acquireProgram(je,Je),lt.set(Je,ht),_e.uniforms=je.uniforms;let Qe=_e.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Qe.clippingPlanes=ce.uniform),Oe(H,je),_e.needsLights=gn(H),_e.lightsStateVersion=Xe,_e.needsLights&&(Qe.ambientLightColor.value=ie.state.ambient,Qe.lightProbe.value=ie.state.probe,Qe.directionalLights.value=ie.state.directional,Qe.directionalLightShadows.value=ie.state.directionalShadow,Qe.spotLights.value=ie.state.spot,Qe.spotLightShadows.value=ie.state.spotShadow,Qe.rectAreaLights.value=ie.state.rectArea,Qe.ltc_1.value=ie.state.rectAreaLTC1,Qe.ltc_2.value=ie.state.rectAreaLTC2,Qe.pointLights.value=ie.state.point,Qe.pointLightShadows.value=ie.state.pointShadow,Qe.hemisphereLights.value=ie.state.hemi,Qe.directionalShadowMap.value=ie.state.directionalShadowMap,Qe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Qe.spotShadowMap.value=ie.state.spotShadowMap,Qe.spotLightMatrix.value=ie.state.spotLightMatrix,Qe.spotLightMap.value=ie.state.spotLightMap,Qe.pointShadowMap.value=ie.state.pointShadowMap,Qe.pointShadowMatrix.value=ie.state.pointShadowMatrix),_e.currentProgram=ht,_e.uniformsList=null,ht}function mn(H){if(H.uniformsList===null){let te=H.currentProgram.getUniforms();H.uniformsList=or.seqWithValue(te.seq,H.uniforms)}return H.uniformsList}function Oe(H,te){let pe=Pe.get(H);pe.outputColorSpace=te.outputColorSpace,pe.batching=te.batching,pe.batchingColor=te.batchingColor,pe.instancing=te.instancing,pe.instancingColor=te.instancingColor,pe.instancingMorph=te.instancingMorph,pe.skinning=te.skinning,pe.morphTargets=te.morphTargets,pe.morphNormals=te.morphNormals,pe.morphColors=te.morphColors,pe.morphTargetsCount=te.morphTargetsCount,pe.numClippingPlanes=te.numClippingPlanes,pe.numIntersection=te.numClipIntersection,pe.vertexAlphas=te.vertexAlphas,pe.vertexTangents=te.vertexTangents,pe.toneMapping=te.toneMapping}function Dt(H,te,pe,_e,ie){te.isScene!==!0&&(te=oe),O.resetTextureUnits();let Fe=te.fog,Xe=_e.isMeshStandardMaterial?te.environment:null,je=R===null?m.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:dn,Je=(_e.isMeshStandardMaterial?ee:P).get(_e.envMap||Xe),lt=_e.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,ht=!!pe.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),Qe=!!pe.morphAttributes.position,bt=!!pe.morphAttributes.normal,Ft=!!pe.morphAttributes.color,zt=ji;_e.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=m.toneMapping);let Rn=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Ct=Rn!==void 0?Rn.length:0,et=Pe.get(_e),Ei=p.state.lights;if(de===!0&&(w===!0||H!==E)){let Gn=H===E&&_e.id===M;ce.setState(_e,H,Gn)}let Pt=!1;_e.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Ei.state.version||et.outputColorSpace!==je||ie.isBatchedMesh&&et.batching===!1||!ie.isBatchedMesh&&et.batching===!0||ie.isBatchedMesh&&et.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&et.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&et.instancing===!1||!ie.isInstancedMesh&&et.instancing===!0||ie.isSkinnedMesh&&et.skinning===!1||!ie.isSkinnedMesh&&et.skinning===!0||ie.isInstancedMesh&&et.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&et.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&et.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&et.instancingMorph===!1&&ie.morphTexture!==null||et.envMap!==Je||_e.fog===!0&&et.fog!==Fe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==ce.numPlanes||et.numIntersection!==ce.numIntersection)||et.vertexAlphas!==lt||et.vertexTangents!==ht||et.morphTargets!==Qe||et.morphNormals!==bt||et.morphColors!==Ft||et.toneMapping!==zt||et.morphTargetsCount!==Ct)&&(Pt=!0):(Pt=!0,et.__version=_e.version);let ni=et.currentProgram;Pt===!0&&(ni=Bt(_e,te,ie));let Ls=!1,Hn=!1,Dr=!1,Gt=ni.getUniforms(),fi=et.uniforms;if(ge.useProgram(ni.program)&&(Ls=!0,Hn=!0,Dr=!0),_e.id!==M&&(M=_e.id,Hn=!0),Ls||E!==H){ge.buffers.depth.getReversed()?(A.copy(H.projectionMatrix),H0(A),B0(A),Gt.setValue(I,"projectionMatrix",A)):Gt.setValue(I,"projectionMatrix",H.projectionMatrix),Gt.setValue(I,"viewMatrix",H.matrixWorldInverse);let zi=Gt.map.cameraPosition;zi!==void 0&&zi.setValue(I,V.setFromMatrixPosition(H.matrixWorld)),fe.logarithmicDepthBuffer&&Gt.setValue(I,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Gt.setValue(I,"isOrthographic",H.isOrthographicCamera===!0),E!==H&&(E=H,Hn=!0,Dr=!0)}if(ie.isSkinnedMesh){Gt.setOptional(I,ie,"bindMatrix"),Gt.setOptional(I,ie,"bindMatrixInverse");let Gn=ie.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Gt.setValue(I,"boneTexture",Gn.boneTexture,O))}ie.isBatchedMesh&&(Gt.setOptional(I,ie,"batchingTexture"),Gt.setValue(I,"batchingTexture",ie._matricesTexture,O),Gt.setOptional(I,ie,"batchingIdTexture"),Gt.setValue(I,"batchingIdTexture",ie._indirectTexture,O),Gt.setOptional(I,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Gt.setValue(I,"batchingColorTexture",ie._colorsTexture,O));let Lr=pe.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&Ve.update(ie,pe,ni),(Hn||et.receiveShadow!==ie.receiveShadow)&&(et.receiveShadow=ie.receiveShadow,Gt.setValue(I,"receiveShadow",ie.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(fi.envMap.value=Je,fi.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&te.environment!==null&&(fi.envMapIntensity.value=te.environmentIntensity),Hn&&(Gt.setValue(I,"toneMappingExposure",m.toneMappingExposure),et.needsLights&&$e(fi,Dr),Fe&&_e.fog===!0&&J.refreshFogUniforms(fi,Fe),J.refreshMaterialUniforms(fi,_e,Z,Q,p.state.transmissionRenderTarget[H.id]),or.upload(I,mn(et),fi,O)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(or.upload(I,mn(et),fi,O),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Gt.setValue(I,"center",ie.center),Gt.setValue(I,"modelViewMatrix",ie.modelViewMatrix),Gt.setValue(I,"normalMatrix",ie.normalMatrix),Gt.setValue(I,"modelMatrix",ie.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let Gn=_e.uniformsGroups;for(let zi=0,Gi=Gn.length;zi<Gi;zi++){let Pu=Gn[zi];F.update(Pu,ni),F.bind(Pu,ni)}}return ni}function $e(H,te){H.ambientLightColor.needsUpdate=te,H.lightProbe.needsUpdate=te,H.directionalLights.needsUpdate=te,H.directionalLightShadows.needsUpdate=te,H.pointLights.needsUpdate=te,H.pointLightShadows.needsUpdate=te,H.spotLights.needsUpdate=te,H.spotLightShadows.needsUpdate=te,H.rectAreaLights.needsUpdate=te,H.hemisphereLights.needsUpdate=te}function gn(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(H,te,pe){Pe.get(H.texture).__webglTexture=te,Pe.get(H.depthTexture).__webglTexture=pe;let _e=Pe.get(H);_e.__hasExternalTextures=!0,_e.__autoAllocateDepthBuffer=pe===void 0,_e.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_e.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(H,te){let pe=Pe.get(H);pe.__webglFramebuffer=te,pe.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(H,te=0,pe=0){R=H,S=te,T=pe;let _e=!0,ie=null,Fe=!1,Xe=!1;if(H){let Je=Pe.get(H);if(Je.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(I.FRAMEBUFFER,null),_e=!1;else if(Je.__webglFramebuffer===void 0)O.setupRenderTarget(H);else if(Je.__hasExternalTextures)O.rebindTextures(H,Pe.get(H.texture).__webglTexture,Pe.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let Qe=H.depthTexture;if(Je.__boundDepthTexture!==Qe){if(Qe!==null&&Pe.has(Qe)&&(H.width!==Qe.image.width||H.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(H)}}let lt=H.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Xe=!0);let ht=Pe.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(ht[te])?ie=ht[te][pe]:ie=ht[te],Fe=!0):H.samples>0&&O.useMultisampledRTT(H)===!1?ie=Pe.get(H).__webglMultisampledFramebuffer:Array.isArray(ht)?ie=ht[pe]:ie=ht,D.copy(H.viewport),k.copy(H.scissor),z=H.scissorTest}else D.copy(ae).multiplyScalar(Z).floor(),k.copy(Te).multiplyScalar(Z).floor(),z=De;if(ge.bindFramebuffer(I.FRAMEBUFFER,ie)&&_e&&ge.drawBuffers(H,ie),ge.viewport(D),ge.scissor(k),ge.setScissorTest(z),Fe){let Je=Pe.get(H.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+te,Je.__webglTexture,pe)}else if(Xe){let Je=Pe.get(H.texture),lt=te||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Je.__webglTexture,pe||0,lt)}M=-1},this.readRenderTargetPixels=function(H,te,pe,_e,ie,Fe,Xe){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Pe.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Xe!==void 0&&(je=je[Xe]),je){ge.bindFramebuffer(I.FRAMEBUFFER,je);try{let Je=H.texture,lt=Je.format,ht=Je.type;if(!fe.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=H.width-_e&&pe>=0&&pe<=H.height-ie&&I.readPixels(te,pe,_e,ie,Re.convert(lt),Re.convert(ht),Fe)}finally{let Je=R!==null?Pe.get(R).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(H,te,pe,_e,ie,Fe,Xe){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Pe.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Xe!==void 0&&(je=je[Xe]),je){let Je=H.texture,lt=Je.format,ht=Je.type;if(!fe.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=H.width-_e&&pe>=0&&pe<=H.height-ie){ge.bindFramebuffer(I.FRAMEBUFFER,je);let Qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.bufferData(I.PIXEL_PACK_BUFFER,Fe.byteLength,I.STREAM_READ),I.readPixels(te,pe,_e,ie,Re.convert(lt),Re.convert(ht),0);let bt=R!==null?Pe.get(R).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,bt);let Ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await N0(I,Ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Fe),I.deleteBuffer(Qe),I.deleteSync(Ft),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(H,te=null,pe=0){H.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,H=arguments[1]);let _e=Math.pow(2,-pe),ie=Math.floor(H.image.width*_e),Fe=Math.floor(H.image.height*_e),Xe=te!==null?te.x:0,je=te!==null?te.y:0;O.setTexture2D(H,0),I.copyTexSubImage2D(I.TEXTURE_2D,pe,0,0,Xe,je,ie,Fe),ge.unbindTexture()},this.copyTextureToTexture=function(H,te,pe=null,_e=null,ie=0){H.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),_e=arguments[0]||null,H=arguments[1],te=arguments[2],ie=arguments[3]||0,pe=null);let Fe,Xe,je,Je,lt,ht,Qe,bt,Ft,zt=H.isCompressedTexture?H.mipmaps[ie]:H.image;pe!==null?(Fe=pe.max.x-pe.min.x,Xe=pe.max.y-pe.min.y,je=pe.isBox3?pe.max.z-pe.min.z:1,Je=pe.min.x,lt=pe.min.y,ht=pe.isBox3?pe.min.z:0):(Fe=zt.width,Xe=zt.height,je=zt.depth||1,Je=0,lt=0,ht=0),_e!==null?(Qe=_e.x,bt=_e.y,Ft=_e.z):(Qe=0,bt=0,Ft=0);let Rn=Re.convert(te.format),Ct=Re.convert(te.type),et;te.isData3DTexture?(O.setTexture3D(te,0),et=I.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(O.setTexture2DArray(te,0),et=I.TEXTURE_2D_ARRAY):(O.setTexture2D(te,0),et=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,te.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,te.unpackAlignment);let Ei=I.getParameter(I.UNPACK_ROW_LENGTH),Pt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ni=I.getParameter(I.UNPACK_SKIP_PIXELS),Ls=I.getParameter(I.UNPACK_SKIP_ROWS),Hn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,zt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Je),I.pixelStorei(I.UNPACK_SKIP_ROWS,lt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ht);let Dr=H.isDataArrayTexture||H.isData3DTexture,Gt=te.isDataArrayTexture||te.isData3DTexture;if(H.isRenderTargetTexture||H.isDepthTexture){let fi=Pe.get(H),Lr=Pe.get(te),Gn=Pe.get(fi.__renderTarget),zi=Pe.get(Lr.__renderTarget);ge.bindFramebuffer(I.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Gi=0;Gi<je;Gi++)Dr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pe.get(H).__webglTexture,ie,ht+Gi),H.isDepthTexture?(Gt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pe.get(te).__webglTexture,ie,Ft+Gi),I.blitFramebuffer(Je,lt,Fe,Xe,Qe,bt,Fe,Xe,I.DEPTH_BUFFER_BIT,I.NEAREST)):Gt?I.copyTexSubImage3D(et,ie,Qe,bt,Ft+Gi,Je,lt,Fe,Xe):I.copyTexSubImage2D(et,ie,Qe,bt,Ft+Gi,Je,lt,Fe,Xe);ge.bindFramebuffer(I.READ_FRAMEBUFFER,null),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Gt?H.isDataTexture||H.isData3DTexture?I.texSubImage3D(et,ie,Qe,bt,Ft,Fe,Xe,je,Rn,Ct,zt.data):te.isCompressedArrayTexture?I.compressedTexSubImage3D(et,ie,Qe,bt,Ft,Fe,Xe,je,Rn,zt.data):I.texSubImage3D(et,ie,Qe,bt,Ft,Fe,Xe,je,Rn,Ct,zt):H.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ie,Qe,bt,Fe,Xe,Rn,Ct,zt.data):H.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ie,Qe,bt,zt.width,zt.height,Rn,zt.data):I.texSubImage2D(I.TEXTURE_2D,ie,Qe,bt,Fe,Xe,Rn,Ct,zt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ei),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ni),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ls),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Hn),ie===0&&te.generateMipmaps&&I.generateMipmap(et),ge.unbindTexture()},this.copyTextureToTexture3D=function(H,te,pe=null,_e=null,ie=0){return H.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),pe=arguments[0]||null,_e=arguments[1]||null,H=arguments[2],te=arguments[3],ie=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(H,te,pe,_e,ie)},this.initRenderTarget=function(H){Pe.get(H).__webglFramebuffer===void 0&&O.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?O.setTextureCube(H,0):H.isData3DTexture?O.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?O.setTexture2DArray(H,0):O.setTexture2D(H,0),ge.unbindTexture()},this.resetState=function(){S=0,T=0,R=null,ge.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}},Ma=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ms=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new B,bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yn=class extends Cn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$s,Or=new B,Zs=new B,Ks=new B,js=new we,Fr=new we,Rf=new st,Yo=new B,kr=new B,qo=new B,Id=new we,Vl=new we,Dd=new we,hi=class extends _t{constructor(e=new Yn){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yr(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new bs(n,3,0,!1)),$s.setAttribute("uv",new bs(n,2,3,!1))}this.geometry=$s,this.material=e,this.center=new we(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Rf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$o(Yo.set(-.5,-.5,0),Ks,o,Zs,s,r),$o(kr.set(.5,-.5,0),Ks,o,Zs,s,r),$o(qo.set(.5,.5,0),Ks,o,Zs,s,r),Id.set(0,0),Vl.set(1,0),Dd.set(1,1);let a=e.ray.intersectTriangle(Yo,kr,qo,!1,Or);if(a===null&&($o(kr.set(-.5,.5,0),Ks,o,Zs,s,r),Vl.set(0,1),a=e.ray.intersectTriangle(Yo,qo,kr,!1,Or),a===null))return;let l=e.ray.origin.distanceTo(Or);l<e.near||l>e.far||t.push({distance:l,point:Or.clone(),uv:Ci.getInterpolation(Or,Yo,kr,qo,Id,Vl,Dd,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $o(i,e,t,n,s,r){js.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fr.x=r*js.x-s*js.y,Fr.y=s*js.x+r*js.y):Fr.copy(js),i.copy(e),i.x+=Fr.x,i.y+=Fr.y,i.applyMatrix4(Rf)}var Ld=new B,Nd=new Tt,Hd=new Tt,Dx=new B,Bd=new st,Zo=new B,Wl=new On,Ud=new st,Xl=new Hi,ba=class extends C{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nu,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(s),e.ray.intersectsSphere(Wl)!==!1&&(Ud.copy(s).invert(),Xl.copy(e.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&Xl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===r0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Nd.fromBufferAttribute(s.attributes.skinIndex,e),Hd.fromBufferAttribute(s.attributes.skinWeight,e),Ld.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Hd.getComponent(r);if(o!==0){let a=Nd.getComponent(r);Bd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dx.copy(Ld).applyMatrix4(Bd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ro=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},oo=class extends cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=xn,h=xn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new st,Lx=new st,wa=class i{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Lx;Od.multiplyMatrices(a,t[r]),Od.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new oo(t,e,e,Wn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ro),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ws=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new st,Fd=new st,Ko=[],kd=new Tn,Nx=new st,zr=new C,Gr=new On,Pn=class extends C{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),kd.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Gr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Fd.multiplyMatrices(n,Js),zr.matrixWorld=Fd,zr.raycast(e,Ko);for(let o=0,a=Ko.length;o<a;o++){let l=Ko[o];l.instanceId=r,l.object=this,t.push(l)}Ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,Ah,wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Nt=class extends Cn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ta=new B,Sa=new B,zd=new st,Vr=new Hi,jo=new On,Yl=new B,Gd=new B,Fn=class extends _t{constructor(e=new ot,t=new Nt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ta.fromBufferAttribute(t,s-1),Sa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ta.distanceTo(Sa);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;zd.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let _=f,g=y-1;_<g;_+=c){let p=h.getX(_),v=h.getX(_+1),x=Jo(this,e,Vr,l,p,v);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(y-1),g=h.getX(f),p=Jo(this,e,Vr,l,_,g);p&&t.push(p)}}else{let f=Math.max(0,o.start),y=Math.min(d.count,o.start+o.count);for(let _=f,g=y-1;_<g;_+=c){let p=Jo(this,e,Vr,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=Jo(this,e,Vr,l,y-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jo(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ta.fromBufferAttribute(o,s),Sa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ta,Sa,Yl,Gd)>n)return;Yl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yl);if(!(l<e.near||l>e.far))return{distance:l,point:Gd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Vd=new B,Wd=new B,Xt=class extends Fn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vd.fromBufferAttribute(t,s),Wd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vd.distanceTo(Wd);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends Fn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},In=class extends Cn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xd=new st,Jc=new Hi,Qo=new On,ea=new B,vn=class extends _t{constructor(e=new ot,t=new In){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;Xd.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let y=d,_=f;y<_;y++){let g=c.getX(y);ea.fromBufferAttribute(u,g),Yd(ea,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let y=d,_=f;y<_;y++)ea.fromBufferAttribute(u,y),Yd(ea,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yd(i,e,t,n,s,r,o){let a=Jc.distanceSqToPoint(i);if(a<t){let l=new B;Jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ts=class extends cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new we:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,s=[],r=[],o=[],a=new B,l=new st;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let y=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,y))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Qt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ao=class extends qn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qc=class extends ao{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ta=new B,ql=new Nh,$l=new Nh,Zl=new Nh,Dn=class extends qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),c=ta);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),y<1e-4&&(y=_),g<1e-4&&(g=_),ql.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,y,_,g),$l.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,y,_,g),Zl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,y,_,g)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),$l.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Zl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ql.calc(l),$l.calc(l),Zl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Hx(i,e){let t=1-i;return t*t*e}function Bx(i,e){return 2*(1-i)*i*e}function Ux(i,e){return i*i*e}function Kr(i,e,t,n){return Hx(i,e)+Bx(i,t)+Ux(i,n)}function Ox(i,e){let t=1-i;return t*t*t*e}function Fx(i,e){let t=1-i;return 3*t*t*i*e}function kx(i,e){return 3*(1-i)*i*i*e}function zx(i,e){return i*i*i*e}function jr(i,e,t,n,s){return Ox(i,e)+Fx(i,t)+kx(i,n)+zx(i,s)}var Aa=class extends qn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eh=class extends qn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y),jr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends qn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},th=class extends qn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends qn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends qn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y),Kr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(qd(a,l.x,c.x,h.x,u.x),qd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},La=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:Dn,CubicBezierCurve:Aa,CubicBezierCurve3:eh,EllipseCurve:ao,LineCurve:Ca,LineCurve3:th,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Ia,SplineCurve:Da}),nh=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new La[s.type]().fromJSON(s))}return this}},Na=class extends nh{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ca(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pa(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Aa(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ao(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ze=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],y=0,_=[],g=n/2,p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function v(){let m=new B,b=new B,S=0,T=(t-e)/n;for(let R=0;R<=r;R++){let M=[],E=R/r,D=E*(t-e)+e;for(let k=0;k<=s;k++){let z=k/s,L=z*l+a,G=Math.sin(L),N=Math.cos(L);b.x=D*G,b.y=-E*n+g,b.z=D*N,u.push(b.x,b.y,b.z),m.set(G,T,N).normalize(),d.push(m.x,m.y,m.z),f.push(z,1-E),M.push(y++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let E=_[M][R],D=_[M+1][R],k=_[M+1][R+1],z=_[M][R+1];(e>0||M!==0)&&(h.push(E,D,z),S+=3),(t>0||M!==r-1)&&(h.push(D,k,z),S+=3)}c.addGroup(p,S,0),p+=S}function x(m){let b=y,S=new we,T=new B,R=0,M=m===!0?e:t,E=m===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),y++;let D=y;for(let k=0;k<=s;k++){let L=k/s*l+a,G=Math.cos(L),N=Math.sin(L);T.x=M*N,T.y=g*E,T.z=M*G,u.push(T.x,T.y,T.z),d.push(0,E,0),S.x=G*.5+.5,S.y=N*.5*E+.5,f.push(S.x,S.y),y++}for(let k=0;k<s;k++){let z=b+k,L=D+k;m===!0?h.push(L,L+1,z):h.push(L+1,L,z),R+=3}c.addGroup(p,R,m===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},St=class i extends ze{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lo=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new B,m=new B,b=new B;for(let S=0;S<t.length;S+=3)f(t[S+0],x),f(t[S+1],m),f(t[S+2],b),l(x,m,b,v)}function l(v,x,m,b){let S=b+1,T=[];for(let R=0;R<=S;R++){T[R]=[];let M=v.clone().lerp(m,R/S),E=x.clone().lerp(m,R/S),D=S-R;for(let k=0;k<=D;k++)k===0&&R===S?T[R][k]=M:T[R][k]=M.clone().lerp(E,k/D)}for(let R=0;R<S;R++)for(let M=0;M<2*(S-R)-1;M++){let E=Math.floor(M/2);M%2===0?(d(T[R][E+1]),d(T[R+1][E]),d(T[R][E])):(d(T[R][E+1]),d(T[R+1][E+1]),d(T[R+1][E]))}}function c(v){let x=new B;for(let m=0;m<r.length;m+=3)x.x=r[m+0],x.y=r[m+1],x.z=r[m+2],x.normalize().multiplyScalar(v),r[m+0]=x.x,r[m+1]=x.y,r[m+2]=x.z}function h(){let v=new B;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let m=g(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(m,1-b)}y(),u()}function u(){for(let v=0;v<o.length;v+=6){let x=o[v+0],m=o[v+2],b=o[v+4],S=Math.max(x,m,b),T=Math.min(x,m,b);S>.9&&T<.1&&(x<.2&&(o[v+0]+=1),m<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){let m=v*3;x.x=e[m+0],x.y=e[m+1],x.z=e[m+2]}function y(){let v=new B,x=new B,m=new B,b=new B,S=new we,T=new we,R=new we;for(let M=0,E=0;M<r.length;M+=9,E+=6){v.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),m.set(r[M+6],r[M+7],r[M+8]),S.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),R.set(o[E+4],o[E+5]),b.copy(v).add(x).add(m).divideScalar(3);let D=g(b);_(S,E+0,v,D),_(T,E+2,x,D),_(R,E+4,m,D)}}function _(v,x,m,b){b<0&&v.x===1&&(o[x]=v.x-1),m.x===0&&m.z===0&&(o[x]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ha=class i extends lo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},na=new B,ia=new B,Kl=new B,sa=new Ci,tn=class extends ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(sr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let y=0;y<l;y+=3){o?(c[0]=o.getX(y),c[1]=o.getX(y+1),c[2]=o.getX(y+2)):(c[0]=y,c[1]=y+1,c[2]=y+2);let{a:_,b:g,c:p}=sa;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),sa.getNormal(Kl),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let x=(v+1)%3,m=u[v],b=u[x],S=sa[h[v]],T=sa[h[x]],R=`${m}_${b}`,M=`${b}_${m}`;M in d&&d[M]?(Kl.dot(d[M].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(T.x,T.y,T.z)),d[M]=null):R in d||(d[R]={index0:c[v],index1:c[x],normal:Kl.clone()})}}for(let y in d)if(d[y]){let{index0:_,index1:g}=d[y];na.fromBufferAttribute(a,_),ia.fromBufferAttribute(a,g),f.push(na.x,na.y,na.z),f.push(ia.x,ia.y,ia.z)}this.setAttribute("position",new ct(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qi=class extends Na{constructor(e){super(e),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}},Gx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Af(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=qx(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let y=t;y<s;y+=t)u=i[y],d=i[y+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return co(r,o,t,a,l,f,0),o}};function Af(i,e,t,n,s){let r,o;if(s===sv(i,e,t,n)>0)for(r=e;r<t;r+=n)o=$d(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=$d(r,i[r],i[r+1],o);return o&&ja(o,o.next)&&(uo(o),o=o.next),o}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ja(t,t.next)||Yt(t.prev,t,t.next)===0)){if(uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function co(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Jx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Wx(i,n,s,r):Vx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Xx(Ss(i),e,t),co(i,e,t,n,s,r,2)):o===2&&Yx(i,e,t,n,s,r):co(Ss(i),e,t,n,s,r,1);break}}}function Vx(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=d&&y.y>=u&&y.y<=f&&tr(s,a,r,l,o,c,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Wx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,y=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=ih(f,y,e,t,n),v=ih(_,g,e,t,n),x=i.prevZ,m=i.nextZ;for(;x&&x.z>=p&&m&&m.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=y&&x.y<=g&&x!==s&&x!==o&&tr(a,h,l,u,c,d,x.x,x.y)&&Yt(x.prev,x,x.next)>=0||(x=x.prevZ,m.x>=f&&m.x<=_&&m.y>=y&&m.y<=g&&m!==s&&m!==o&&tr(a,h,l,u,c,d,m.x,m.y)&&Yt(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=y&&x.y<=g&&x!==s&&x!==o&&tr(a,h,l,u,c,d,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;m&&m.z<=v;){if(m.x>=f&&m.x<=_&&m.y>=y&&m.y<=g&&m!==s&&m!==o&&tr(a,h,l,u,c,d,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Xx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ja(s,r)&&Cf(s,n,n.next,r)&&ho(s,r)&&ho(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),uo(n),uo(n.next),n=i=r),n=n.next}while(n!==i);return Ss(n)}function Yx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tv(o,a)){let l=Pf(o,a);o=Ss(o,o.next),l=Ss(l,l.next),co(o,e,t,n,s,r,0),co(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qx(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Af(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ev(c));for(s.sort($x),r=0;r<s.length;r++)t=Zx(s[r],t);return t}function $x(i,e){return i.x-e.x}function Zx(i,e){let t=Kx(i,e);if(!t)return e;let n=Pf(t,i);return Ss(n,n.next),Ss(t,t.next)}function Kx(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&tr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ho(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&jx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function jx(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function Jx(i,e,t,n){let s=i;do s.z===0&&(s.z=ih(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qx(s)}function Qx(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function ih(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ev(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function tv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!nv(i,e)&&(ho(i,e)&&ho(e,i)&&iv(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||ja(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ja(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){let s=oa(Yt(i,e,t)),r=oa(Yt(i,e,n)),o=oa(Yt(t,n,i)),a=oa(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&ra(i,t,e)||r===0&&ra(i,n,e)||o===0&&ra(t,i,n)||a===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oa(i){return i>0?1:i<0?-1:0}function nv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ho(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function iv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){let t=new sh(i.i,i.x,i.y),n=new sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $d(i,e,t,n){let s=new sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zd(e),Kd(n,e);let o=e.length;t.forEach(Zd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Kd(n,t[l]);let a=Gx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Kd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var es=class i extends ot{constructor(e=new Qi([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:rv,x,m=!1,b,S,T,R;p&&(x=p.getSpacedPoints(h),m=!0,d=!1,b=p.computeFrenetFrames(h,!1),S=new B,T=new B,R=new B),d||(g=0,f=0,y=0,_=0);let M=a.extractPoints(c),E=M.shape,D=M.holes;if(!Jr.isClockWise(E)){E=E.reverse();for(let X=0,W=D.length;X<W;X++){let I=D[X];Jr.isClockWise(I)&&(D[X]=I.reverse())}}let z=Jr.triangulateShape(E,D),L=E;for(let X=0,W=D.length;X<W;X++){let I=D[X];E=E.concat(I)}function G(X,W,I){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(W,I)}let N=E.length,Q=z.length;function Z(X,W,I){let le,q,fe,ge=X.x-W.x,Ie=X.y-W.y,Pe=I.x-X.x,O=I.y-X.y,P=ge*ge+Ie*Ie,ee=ge*O-Ie*Pe;if(Math.abs(ee)>Number.EPSILON){let he=Math.sqrt(P),ve=Math.sqrt(Pe*Pe+O*O),$=W.x-Ie/he,Se=W.y+ge/he,J=I.x-O/ve,re=I.y+Pe/ve,Me=((J-$)*O-(re-Se)*Pe)/(ge*O-Ie*Pe);le=$+ge*Me-X.x,q=Se+Ie*Me-X.y;let ce=le*le+q*q;if(ce<=2)return new we(le,q);fe=Math.sqrt(ce/2)}else{let he=!1;ge>Number.EPSILON?Pe>Number.EPSILON&&(he=!0):ge<-Number.EPSILON?Pe<-Number.EPSILON&&(he=!0):Math.sign(Ie)===Math.sign(O)&&(he=!0),he?(le=-Ie,q=ge,fe=Math.sqrt(P)):(le=ge,q=Ie,fe=Math.sqrt(P/2))}return new we(le/fe,q/fe)}let K=[];for(let X=0,W=L.length,I=W-1,le=X+1;X<W;X++,I++,le++)I===W&&(I=0),le===W&&(le=0),K[X]=Z(L[X],L[I],L[le]);let ue=[],ae,Te=K.concat();for(let X=0,W=D.length;X<W;X++){let I=D[X];ae=[];for(let le=0,q=I.length,fe=q-1,ge=le+1;le<q;le++,fe++,ge++)fe===q&&(fe=0),ge===q&&(ge=0),ae[le]=Z(I[le],I[fe],I[ge]);ue.push(ae),Te=Te.concat(ae)}for(let X=0;X<g;X++){let W=X/g,I=f*Math.cos(W*Math.PI/2),le=y*Math.sin(W*Math.PI/2)+_;for(let q=0,fe=L.length;q<fe;q++){let ge=G(L[q],K[q],le);A(ge.x,ge.y,-I)}for(let q=0,fe=D.length;q<fe;q++){let ge=D[q];ae=ue[q];for(let Ie=0,Pe=ge.length;Ie<Pe;Ie++){let O=G(ge[Ie],ae[Ie],le);A(O.x,O.y,-I)}}}let De=y+_;for(let X=0;X<N;X++){let W=d?G(E[X],Te[X],De):E[X];m?(T.copy(b.normals[0]).multiplyScalar(W.x),S.copy(b.binormals[0]).multiplyScalar(W.y),R.copy(x[0]).add(T).add(S),A(R.x,R.y,R.z)):A(W.x,W.y,0)}for(let X=1;X<=h;X++)for(let W=0;W<N;W++){let I=d?G(E[W],Te[W],De):E[W];m?(T.copy(b.normals[X]).multiplyScalar(I.x),S.copy(b.binormals[X]).multiplyScalar(I.y),R.copy(x[X]).add(T).add(S),A(R.x,R.y,R.z)):A(I.x,I.y,u/h*X)}for(let X=g-1;X>=0;X--){let W=X/g,I=f*Math.cos(W*Math.PI/2),le=y*Math.sin(W*Math.PI/2)+_;for(let q=0,fe=L.length;q<fe;q++){let ge=G(L[q],K[q],le);A(ge.x,ge.y,u+I)}for(let q=0,fe=D.length;q<fe;q++){let ge=D[q];ae=ue[q];for(let Ie=0,Pe=ge.length;Ie<Pe;Ie++){let O=G(ge[Ie],ae[Ie],le);m?A(O.x,O.y+x[h-1].y,x[h-1].x+I):A(O.x,O.y,u+I)}}}j(),de();function j(){let X=s.length/3;if(d){let W=0,I=N*W;for(let le=0;le<Q;le++){let q=z[le];U(q[2]+I,q[1]+I,q[0]+I)}W=h+g*2,I=N*W;for(let le=0;le<Q;le++){let q=z[le];U(q[0]+I,q[1]+I,q[2]+I)}}else{for(let W=0;W<Q;W++){let I=z[W];U(I[2],I[1],I[0])}for(let W=0;W<Q;W++){let I=z[W];U(I[0]+N*h,I[1]+N*h,I[2]+N*h)}}n.addGroup(X,s.length/3-X,0)}function de(){let X=s.length/3,W=0;w(L,W),W+=L.length;for(let I=0,le=D.length;I<le;I++){let q=D[I];w(q,W),W+=q.length}n.addGroup(X,s.length/3-X,1)}function w(X,W){let I=X.length;for(;--I>=0;){let le=I,q=I-1;q<0&&(q=X.length-1);for(let fe=0,ge=h+g*2;fe<ge;fe++){let Ie=N*fe,Pe=N*(fe+1),O=W+le+Ie,P=W+q+Ie,ee=W+q+Pe,he=W+le+Pe;V(O,P,ee,he)}}}function A(X,W,I){l.push(X),l.push(W),l.push(I)}function U(X,W,I){Y(X),Y(W),Y(I);let le=s.length/3,q=v.generateTopUV(n,s,le-3,le-2,le-1);oe(q[0]),oe(q[1]),oe(q[2])}function V(X,W,I,le){Y(X),Y(W),Y(le),Y(W),Y(I),Y(le);let q=s.length/3,fe=v.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);oe(fe[0]),oe(fe[1]),oe(fe[3]),oe(fe[1]),oe(fe[2]),oe(fe[3])}function Y(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function oe(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ov(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new La[s.type]().fromJSON(s)),new i(n,e.options)}},rv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,o),new we(a,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],y=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-u),new we(d,1-y),new we(_,1-p)]:[new we(a,1-l),new we(h,1-u),new we(f,1-y),new we(g,1-p)]}};function ov(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xi=class i extends lo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ba=class i extends lo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_r=class i extends ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new B,y=new we;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/t+1)/2,y.y=(f.y/t+1)/2,h.push(y.x,y.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let v=p+g,x=v,m=v+n+1,b=v+n+2,S=v+1;a.push(x,m,S),a.push(m,b,S)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var it=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,d=new B,f=[],y=[],_=[],g=[];for(let p=0;p<=n;p++){let v=[],x=p/n,m=0;p===0&&o===0?m=.5/t:p===n&&l===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+x*a),y.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(S+m,1-x),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let x=h[p][v+1],m=h[p][v],b=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&f.push(x,m,S),(p!==n-1||l<Math.PI)&&f.push(m,b,S)}this.setIndex(f),this.setAttribute("position",new ct(y,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kt=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let y=0;y<=s;y++){let _=y/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(y/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let y=1;y<=s;y++){let _=(s+1)*f+y-1,g=(s+1)*(f-1)+y-1,p=(s+1)*(f-1)+y,v=(s+1)*f+y;o.push(_,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var xr=class i extends ot{constructor(e=new Ia(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new we,h=new B,u=[],d=[],f=[],y=[];_(),this.setIndex(y),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function _(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),v(),p()}function g(x){h=e.getPointAt(x/t,h);let m=o.normals[x],b=o.binormals[x];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,R=Math.sin(T),M=-Math.cos(T);l.x=M*m.x+R*b.x,l.y=M*m.y+R*b.y,l.z=M*m.z+R*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let m=1;m<=s;m++){let b=(s+1)*(x-1)+(m-1),S=(s+1)*x+(m-1),T=(s+1)*x+m,R=(s+1)*(x-1)+m;y.push(b,S,R),y.push(S,T,R)}}function v(){for(let x=0;x<=t;x++)for(let m=0;m<=s;m++)c.x=x/t,c.y=m/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new La[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ua=class extends Ut{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},We=class extends Cn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yf,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends We{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function aa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function av(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function jd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function If(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rh=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bu:r=e,a=2*t-n;break;case Uu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bu:o=e,l=2*n-t;break;case Uu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,y=(n-t)/(s-t),_=y*y,g=_*y,p=-d*g+2*d*_-d*y,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*y+1,x=(-1-f)*g+(1.5+f)*_+.5*y,m=f*g-f*_;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[c+b]+x*o[l+b]+m*o[u+b];return r}},oh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ah=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&av(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let y=0;y!==n;++y){let _=t[u+y];if(_!==t[d+y]||_!==t[f+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=fr;var ns=class extends $n{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=dr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends $n{};Oa.prototype.ValueTypeName="color";var Bi=class extends $n{};Bi.prototype.ValueTypeName="number";var lh=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)An.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ui=class extends $n{InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName="quaternion";Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends $n{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=dr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends $n{};Oi.prototype.ValueTypeName="vector";var Fa=class{constructor(e="",t=-1,n=[],s=o0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(hv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=lv(l);l=jd(l,1,h),c=jd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Bi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,y,_){if(f.length!==0){let g=[],p=[];If(f,g,p,y),g.length!==0&&_.push(new u(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},y;for(y=0;y<d.length;y++)if(d[y].morphTargets)for(let _=0;_<d[y].morphTargets.length;_++)f[d[y].morphTargets[_]]=-1;for(let _ in f){let g=[],p=[];for(let v=0;v!==d[y].morphTargets.length;++v){let x=d[y];g.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new Bi(".morphTargetInfluence["+_+"]",g,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(Oi,f+".position",d,"pos",s),n(Ui,f+".quaternion",d,"rot",s),n(Oi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function cv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bi;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return Oa;case"quaternion":return Ui;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function hv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=cv(i.type);if(i.times===void 0){let t=[],n=[];If(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ch=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],y=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},uv=new ch,vi=class{constructor(e){this.manager=e!==void 0?e:uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},hh=class extends Error{constructor(e,t){super(e),this.response=t}},vr=class extends vi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:n,onError:s});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ri[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,y=f!==0,_=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:x,value:m})=>{if(x)p.close();else{_+=m.byteLength;let b=new ProgressEvent("progress",{lengthComputable:y,loaded:_,total:f});for(let S=0,T=h.length;S<T;S++){let R=h[S];R.onProgress&&R.onProgress(b)}p.enqueue(m),v()}},x=>{p.error(x)})}}});return new Response(g)}else throw new hh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(y=>f.decode(y))}}}).then(c=>{Ki.add(e,c);let h=Ri[e];delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ri[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var uh=class extends vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=no("img");function l(){h(),Ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ka=class extends vi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new oo,a=new vr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:li,o.wrapT=c.wrapT!==void 0?c.wrapT:li,o.magFilter=c.magFilter!==void 0?c.magFilter:qt,o.minFilter=c.minFilter!==void 0?c.minFilter:qt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=ci),c.mipmapCount===1&&(o.minFilter=qt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,s),o}},za=class extends vi{constructor(e){super(e)}load(e,t,n,s){let r=new cn,o=new uh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Er=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ga=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new st,Jd=new B,Qd=new B,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),Qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qd),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dh=class extends fo{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Mr=class extends Er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ef=new st,Wr=new B,Jl=new B,fh=class extends fo{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wr),Jl.copy(n.position),Jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Jl),n.updateMatrixWorld(),s.makeTranslation(-Wr.x,-Wr.y,-Wr.z),ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef)}},hn=class extends Er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ph=class extends fo{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ss=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Va=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ki.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(e,l),r.manager.itemStart(e)}};var br=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=tf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function tf(){return performance.now()}var Hh="\\[\\]\\.:\\/",dv=new RegExp("["+Hh+"]","g"),Bh="[^"+Hh+"]",fv="[^"+Hh.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",Bh),mv=/(WCOD+)?/.source.replace("WCOD",fv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),_v=new RegExp("^"+pv+mv+gv+yv+"$"),xv=["material","materials","bones","map"],mh=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(e){let t=_v.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=mh;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C1=new Float32Array(1);var nf=new st,Wa=class{constructor(e,t,n=0,s=1/0){this.ray=new Hi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(e,t=!0,n=[]){return gh(e,this,n,t),n.sort(sf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gh(e[s],this,n,t);return n.sort(sf),n}};function sf(i,e){return i.distance-e.distance}function gh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)gh(r[o],e,t,!0)}}var po=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xa=class extends Ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yh);var Df={type:"change"},Oh={type:"start"},Nf={type:"end"},Ja=new Hi,Lf=new oi,vv=Math.cos(70*Ps.DEG2RAD),on=new B,Nn=2*Math.PI,Ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uh=1e-6,Qa=class extends Xa{constructor(e,t=null){super(e,t),this.state=Ht.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:As.ROTATE,MIDDLE:As.DOLLY,RIGHT:As.PAN},this.touches={ONE:Cs.ROTATE,TWO:Cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new An,this._lastTargetPosition=new B,this._quat=new An().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new po,this._sphericalDelta=new po,this._scale=1,this._panOffset=new B,this._rotateStart=new we,this._rotateEnd=new we,this._rotateDelta=new we,this._panStart=new we,this._panEnd=new we,this._panDelta=new we,this._dollyStart=new we,this._dollyEnd=new we,this._dollyDelta=new we,this._dollyDirection=new B,this._mouse=new we,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mv.bind(this),this._onPointerDown=Ev.bind(this),this._onPointerUp=bv.bind(this),this._onContextMenu=Pv.bind(this),this._onMouseWheel=Sv.bind(this),this._onKeyDown=Rv.bind(this),this._onTouchStart=Av.bind(this),this._onTouchMove=Cv.bind(this),this._onMouseDown=wv.bind(this),this._onMouseMove=Tv.bind(this),this._interceptControlDown=Iv.bind(this),this._interceptControlUp=Dv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Df),this.update(),this.state=Ht.NONE}update(e=null){let t=this.object.position;on.copy(t).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===Ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),s<-Math.PI?s+=Nn:s>Math.PI&&(s-=Nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),t.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=on.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ja.origin.copy(this.object.position),Ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ja.direction))<vv?this.object.lookAt(this.target):(Lf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ja.intersectPlane(Lf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uh||this._lastTargetPosition.distanceToSquared(this.target)>Uh?(this.dispatchEvent(Df),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){on.setFromMatrixColumn(t,0),on.multiplyScalar(-e),this._panOffset.add(on)}_panUp(e,t){this.screenSpacePanning===!0?on.setFromMatrixColumn(t,1):(on.setFromMatrixColumn(t,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(e),this._panOffset.add(on)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;on.copy(s).sub(this.target);let r=on.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new we,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ev(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Mv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function bv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nf),this.state=Ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function wv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case As.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ht.DOLLY;break;case As.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}break;case As.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(Oh)}function Tv(i){switch(this.state){case Ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Sv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ht.NONE||(i.preventDefault(),this.dispatchEvent(Oh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Nf))}function Rv(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Av(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Cs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ht.TOUCH_ROTATE;break;case Cs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ht.TOUCH_PAN;break;default:this.state=Ht.NONE}break;case 2:switch(this.touches.TWO){case Cs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ht.TOUCH_DOLLY_PAN;break;case Cs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ht.TOUCH_DOLLY_ROTATE;break;default:this.state=Ht.NONE}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(Oh)}function Cv(i){switch(this._trackPointer(i),this.state){case Ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ht.NONE}}function Pv(i){this.enabled!==!1&&i.preventDefault()}function Iv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var el=class extends Ms{constructor(){super();let e=new nt;e.deleteAttribute("uv");let t=new We({side:en}),n=new We,s=new hn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new C(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new C(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new C(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new C(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new C(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new C(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new C(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new C(e,Tr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new C(e,Tr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let y=new C(e,Tr(17));y.position.set(14.904,12.198,-1.832),y.scale.set(.15,4.265,6.331),this.add(y);let _=new C(e,Tr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new C(e,Tr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new C(e,Tr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Tr(i){let e=new Et;return e.color.setScalar(i),e}var tl=class extends ka{constructor(e){super(e),this.type=un}parse(e){let o=function(R,M){switch(R){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(M||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(M||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(M||""))}},h=`
`,u=function(R,M,E){M=M||1024;let k=R.pos,z=-1,L=0,G="",N=String.fromCharCode.apply(null,new Uint16Array(R.subarray(k,k+128)));for(;0>(z=N.indexOf(h))&&L<M&&k<R.byteLength;)G+=N,L+=N.length,k+=128,N+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(k,k+128)));return-1<z?(E!==!1&&(R.pos+=L+z+1),G+N.slice(0,z)):!1},d=function(R){let M=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,z=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},G,N;for((R.pos>=R.byteLength||!(G=u(R)))&&o(1,"no header found"),(N=G.match(M))||o(3,"bad initial token"),L.valid|=1,L.programtype=N[1],L.string+=G+`
`;G=u(R),G!==!1;){if(L.string+=G+`
`,G.charAt(0)==="#"){L.comments+=G+`
`;continue}if((N=G.match(E))&&(L.gamma=parseFloat(N[1])),(N=G.match(D))&&(L.exposure=parseFloat(N[1])),(N=G.match(k))&&(L.valid|=2,L.format=N[1]),(N=G.match(z))&&(L.valid|=4,L.height=parseInt(N[1],10),L.width=parseInt(N[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},f=function(R,M,E){let D=M;if(D<8||D>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);D!==(R[2]<<8|R[3])&&o(3,"wrong scanline width");let k=new Uint8Array(4*M*E);k.length||o(4,"unable to allocate buffer space");let z=0,L=0,G=4*D,N=new Uint8Array(4),Q=new Uint8Array(G),Z=E;for(;Z>0&&L<R.byteLength;){L+4>R.byteLength&&o(1),N[0]=R[L++],N[1]=R[L++],N[2]=R[L++],N[3]=R[L++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=D)&&o(3,"bad rgbe scanline format");let K=0,ue;for(;K<G&&L<R.byteLength;){ue=R[L++];let Te=ue>128;if(Te&&(ue-=128),(ue===0||K+ue>G)&&o(3,"bad scanline data"),Te){let De=R[L++];for(let j=0;j<ue;j++)Q[K++]=De}else Q.set(R.subarray(L,L+ue),K),K+=ue,L+=ue}let ae=D;for(let Te=0;Te<ae;Te++){let De=0;k[z]=Q[Te+De],De+=D,k[z+1]=Q[Te+De],De+=D,k[z+2]=Q[Te+De],De+=D,k[z+3]=Q[Te+De],z+=4}Z--}return k},y=function(R,M,E,D){let k=R[M+3],z=Math.pow(2,k-128)/255;E[D+0]=R[M+0]*z,E[D+1]=R[M+1]*z,E[D+2]=R[M+2]*z,E[D+3]=1},_=function(R,M,E,D){let k=R[M+3],z=Math.pow(2,k-128)/255;E[D+0]=yo.toHalfFloat(Math.min(R[M+0]*z,65504)),E[D+1]=yo.toHalfFloat(Math.min(R[M+1]*z,65504)),E[D+2]=yo.toHalfFloat(Math.min(R[M+2]*z,65504)),E[D+3]=yo.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),v=p.width,x=p.height,m=f(g.subarray(g.pos),v,x),b,S,T;switch(this.type){case wn:T=m.length/4;let R=new Float32Array(T*4);for(let E=0;E<T;E++)y(m,E*4,R,E*4);b=R,S=wn;break;case un:T=m.length/4;let M=new Uint16Array(T*4);for(let E=0;E<T;E++)_(m,E*4,M,E*4);b=M,S=un;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:v,height:x,data:b,header:p.string,gamma:p.gamma,exposure:p.exposure,type:S}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case wn:case un:o.colorSpace=dn,o.minFilter=qt,o.magFilter=qt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function ke(i,e,t){return i+(e-i)*t}function Lv(i,e,t){return e===i?0:Ze((t-i)/(e-i),0,1)}function Rt(i,e,t){let n=Lv(i,e,t);return n*n*(3-2*n)}function Fh(i){let e=Ze(i,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function Nv(i){return i*Math.PI/180}function kh(i){return i*180/Math.PI}function Hf(i){return i<18?{key:"closed",label:"0\xB0 \u5408\u62E2",description:"\u7CBE\u88C5\u4E66\u5408\u62E2\u6536\u7EB3"}:i<50?{key:"opening",label:"30\xB0 \u521D\u542F",description:"\u4E66\u9875\u6380\u5F00\u6298\u75D5\u62C9\u4F38"}:i<85?{key:"terrain",label:"60\xB0 \u5730\u5F62\u5347\u8D77",description:"\u96EA\u4E18\u4E0E\u51B0\u6E56\u5F39\u51FA"}:i<155?{key:"elevate",label:"90\xB0 \u5EFA\u7B51\u7ACB\u8D77",description:"\u6728\u5C4B\u4E0E\u5723\u8BDE\u6811\u8212\u5C55"}:{key:"open",label:"180\xB0 \u5B8C\u5168\u5C55\u5F00",description:"\u7ACB\u4F53\u7EB8\u827A\u5FAE\u7F29\u4E16\u754C\u5C31\u7EEA"}}function Bf(i){let e=Ze(i,6,24),t=Math.round(e*60),n=Math.floor(t/60),s=t%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function zh(i){return i<10.5?{key:"morning",label:"\u6E05\u6668",colorTempK:3900}:i<15.8?{key:"day",label:"\u5348\u540E",colorTempK:6200}:i<18.8?{key:"twilight",label:"\u9EC4\u660F",colorTempK:2800}:{key:"night",label:"\u96EA\u591C",colorTempK:9200}}function nl(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Sr(i,e,t){let n=1+.14*Math.sin(i*2),s=.28*Math.cos(i*2),r=-.56*Math.sin(i*2),o=Math.cos(i),a=Math.sin(i),l=a*e*n,c=o*t*n,h=e*(o*n+a*s),u=t*(-a*n+o*s),d=Math.atan2(h,u),f=e*(-a*n+2*o*s+a*r),y=t*(-o*n-2*a*s+o*r),_=h*y-u*f,g=h*h+u*u+1e-4,p=Ze(_/Math.pow(g,1.5)*.16,-.26,.26);return{x:l,z:c,heading:d,roll:p}}function Uf(i){let e=Ze(i,0,180),t=Nv(180-e),n=-t,s=-t*.5,r=ke(-3.8,0,Rt(0,175,e)),o=ke(.02,1,Rt(22,128,e)),a=ke(.02,1,Rt(24,152,e)),l=ke(.76,1,Rt(24,145,e)),c=e>16;return{leftHingeRotZ:n,spineCenterRotZ:s,bookShiftX:r,pageScaleY:o,treeScaleX:a,treeScaleY:l,itemsVisible:c,cavityHeight:.32}}function wt(i,e,t=42,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=i;let a=o.getContext("2d");e(a,i,nl(t));let l=new Ts(o);return l.wrapS=yi,l.wrapT=yi,l.repeat.set(n,s),r&&(l.colorSpace=Vt),l.needsUpdate=!0,l}function Of(){let i=[],e=w=>(i.push(w),w),t=e(wt(256,(w,A,U)=>{w.fillStyle="#E8D5B5",w.fillRect(0,0,A,A);for(let V=0;V<4200;V++){let Y=U()*A,oe=U()*A,X=.04+U()*.08;w.fillStyle=U()>.45?`rgba(148,112,72,${X})`:`rgba(255,248,232,${X})`,w.fillRect(Y,oe,1+U()*2,1+U()*1.5)}w.strokeStyle="rgba(130,96,60,0.08)",w.lineWidth=.7;for(let V=0;V<240;V++){let Y=U()*A,oe=U()*A,X=4+U()*10,W=U()*Math.PI*2;w.beginPath(),w.moveTo(Y,oe),w.lineTo(Y+Math.cos(W)*X,oe+Math.sin(W)*X),w.stroke()}},101,2,2,!0)),n=e(wt(256,(w,A,U)=>{w.fillStyle="#808080",w.fillRect(0,0,A,A);for(let V=0;V<5e3;V++){let Y=Math.floor(100+U()*56);w.fillStyle=`rgb(${Y},${Y},${Y})`,w.fillRect(U()*A,U()*A,2,2)}},102,2,2,!1)),s=e(wt(256,(w,A,U)=>{w.fillStyle="#808080",w.fillRect(0,0,A,A);for(let V=0;V<2600;V++){let Y=Math.floor(86+U()*88);w.strokeStyle=`rgba(${Y},${Y},${Y},0.45)`,w.lineWidth=.9;let oe=U()*A,X=U()*A,W=U()*Math.PI*2;w.beginPath(),w.moveTo(oe,X),w.lineTo(oe+Math.cos(W)*6,X+Math.sin(W)*6),w.stroke()}},201,2,2,!1)),r=e(wt(256,(w,A)=>{let U=w.createLinearGradient(0,0,16,0);for(let V=0;V<A;V+=16){let Y=w.createLinearGradient(V,0,V+16,0);Y.addColorStop(0,"#303030"),Y.addColorStop(.5,"#efefef"),Y.addColorStop(1,"#303030"),w.fillStyle=Y,w.fillRect(V,0,16,A)}},301,3,2,!1)),o=e(wt(256,(w,A,U)=>{w.fillStyle="#808080",w.fillRect(0,0,A,A);for(let V=0;V<1200;V++){let Y=Math.floor(90+U()*78);w.fillStyle=`rgba(${Y},${Y},${Y},0.28)`;let oe=U()*A,X=U()*A;w.beginPath(),w.arc(oe,X,2+U()*5,0,Math.PI*2),w.fill()}},401,1,1,!1)),a=e(wt(256,(w,A,U)=>{w.fillStyle="#DED3C0",w.fillRect(0,0,A,A);for(let V=0;V<A;V+=4)w.fillStyle=V%8===0?"rgba(130,115,95,0.12)":"rgba(255,250,240,0.16)",w.fillRect(0,V,A,2),w.fillRect(V,0,2,A);for(let V=0;V<800;V++)w.fillStyle=`rgba(110,95,75,${.04+U()*.05})`,w.fillRect(U()*A,U()*A,2,2)},501,3,3,!0)),l=e(wt(512,(w,A,U)=>{w.fillStyle="#6A452A",w.fillRect(0,0,A,A);for(let V=0;V<22;V++){let Y=U()*A,oe=20+U()*54;w.fillStyle=U()>.48?"rgba(146,98,60,0.12)":"rgba(46,27,15,0.16)",w.fillRect(0,Y,A,oe)}for(let V=0;V<A;V+=2){let Y=Math.sin(V*.032+U()*.18)*8+Math.cos(V*.11)*4,oe=Math.floor(kn(102+Y+(U()-.5)*14));w.fillStyle=`rgba(${oe},${Math.floor(oe*.67)},${Math.floor(oe*.42)},0.40)`,w.fillRect(0,V,A,2)}w.fillStyle="rgba(34,19,10,0.18)",w.fillRect(0,Math.floor(A*.34),A,2),w.fillRect(0,Math.floor(A*.68),A,2)},601,2,2,!0)),c=e(wt(256,(w,A)=>{let U=w.createRadialGradient(A/2,A/2,A*.14,A/2,A/2,A*.46);U.addColorStop(0,"#ffffff"),U.addColorStop(.54,"#ffffff"),U.addColorStop(.76,"#6e6e6e"),U.addColorStop(1,"#000000"),w.fillStyle=U,w.fillRect(0,0,A,A)},602,1,1,!1)),h=e(wt(512,(w,A,U)=>{let V=w.createRadialGradient(A/2,A/2,20,A/2,A/2,A*.52);V.addColorStop(0,"#DDF0F8"),V.addColorStop(.68,"#B8D8E8"),V.addColorStop(1,"#98BED2"),w.fillStyle=V,w.fillRect(0,0,A,A),w.strokeStyle="rgba(255,255,255,0.48)";for(let Y=0;Y<42;Y++){w.lineWidth=.7+U()*1.1,w.beginPath();let oe=A*(.25+U()*.5),X=A*(.25+U()*.5),W=24+U()*75,I=U()*Math.PI*2;w.arc(oe,X,W,I,I+.6+U()*1.4),w.stroke()}},701,1,1,!0)),u=e(wt(128,(w,A,U)=>{w.fillStyle="#EFE6D5",w.fillRect(0,0,A,A);for(let V=0;V<A;V+=3){let Y=Math.floor(205+(U()-.5)*32);w.fillStyle=`rgb(${Y},${Y-10},${Y-26})`,w.fillRect(0,V,A,1.5)}},801,2,1,!0)),d=w=>e(wt(256,(A,U)=>{let V=U/8;for(let Y=0;Y<8;Y++)A.fillStyle=Y%2===0?w:"#F5EFEB",A.fillRect(Y*V,0,V,U)},901,1,1,!0)),f=e(wt(128,(w,A)=>{let U=w.createRadialGradient(A/2,A/2,6,A/2,A/2,A*.65);U.addColorStop(0,"#FFF1BD"),U.addColorStop(.6,"#F2BE5C"),U.addColorStop(1,"#B8722B"),w.fillStyle=U,w.fillRect(0,0,A,A),w.strokeStyle="#6A4428",w.lineWidth=10,w.strokeRect(5,5,A-10,A-10),w.lineWidth=6,w.beginPath(),w.moveTo(A/2,0),w.lineTo(A/2,A),w.moveTo(0,A/2),w.lineTo(A,A/2),w.stroke()},1001,1,1,!0)),y=e(wt(64,(w,A)=>{let U=w.createRadialGradient(A/2,A/2,1,A/2,A/2,A*.48);U.addColorStop(0,"rgba(255,255,255,1)"),U.addColorStop(.45,"rgba(255,255,255,0.88)"),U.addColorStop(.8,"rgba(245,250,255,0.28)"),U.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=U,w.fillRect(0,0,A,A)},1101,1,1,!0)),_=w=>e(wt(512,(A,U,V)=>{let Y=A.createRadialGradient(U*(w==="left"?.62:.38),U*.52,U*.08,U*.5,U*.5,U*.72);Y.addColorStop(0,"#F6F1E8"),Y.addColorStop(.65,"#ECE5DA"),Y.addColorStop(1,"#DFD7CC"),A.fillStyle=Y,A.fillRect(0,0,U,U);for(let X=0;X<28;X++){let W=V()*U,I=V()*U,le=38+V()*90,q=A.createRadialGradient(W,I,2,W,I,le);q.addColorStop(0,V()>.45?"rgba(176,192,208,0.11)":"rgba(255,253,248,0.18)"),q.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=q,A.fillRect(W-le,I-le,le*2,le*2)}for(let X=0;X<4200;X++){let W=.025+V()*.045;A.fillStyle=V()>.5?`rgba(128,112,92,${W})`:`rgba(255,253,249,${W})`,A.fillRect(V()*U,V()*U,2.2,1.6)}let oe=w==="left"?A.createLinearGradient(U,0,U-110,0):A.createLinearGradient(0,0,110,0);oe.addColorStop(0,"rgba(84,64,44,0.32)"),oe.addColorStop(.28,"rgba(104,82,60,0.13)"),oe.addColorStop(1,"rgba(243,236,224,0)"),A.fillStyle=oe,A.fillRect(0,0,U,U),A.strokeStyle="rgba(156,132,104,0.28)",A.lineWidth=4,A.strokeRect(12,12,U-24,U-24)},w==="left"?1201:1202,1,1,!0)),g=e(wt(512,(w,A,U)=>{w.fillStyle="#7D7266",w.fillRect(0,0,A,A);let V=16,Y=A/V;for(let X=0;X<V;X++){let W=-(X%2)*20;for(;W<A;){let I=34+Math.floor(U()*18),le=Math.floor((U()-.5)*30),q=Math.floor((U()-.5)*10);w.fillStyle=`rgb(${kn(184+le+q)},${kn(173+le)},${kn(158+le-q)})`,w.fillRect(W+2,X*Y+2,I-4,Y-4),w.fillStyle="rgba(255,250,242,0.16)",w.fillRect(W+3,X*Y+2,I-6,2),W+=I}}let oe=w.createRadialGradient(A*.5,A*.5,A*.31,A*.5,A*.5,A*.52);oe.addColorStop(0,"rgba(244,238,230,0)"),oe.addColorStop(.76,"rgba(244,238,230,0.06)"),oe.addColorStop(1,"rgba(244,238,230,0.82)"),w.fillStyle=oe,w.fillRect(0,0,A,A)},1210,1,1,!0)),p=e(wt(256,(w,A)=>{let U=w.createRadialGradient(A*.5,A*.5,A*.26,A*.5,A*.5,A*.49);U.addColorStop(0,"#ffffff"),U.addColorStop(.76,"#ffffff"),U.addColorStop(.92,"#777777"),U.addColorStop(1,"#000000"),w.fillStyle=U,w.fillRect(0,0,A,A)},1211,1,1,!1)),v=e(wt(256,(w,A)=>{w.fillStyle="#E6D6BC",w.fillRect(0,0,A,A);let U=A/2,V=A/2;w.strokeStyle="rgba(130,104,76,0.32)",w.lineWidth=2;for(let Y of[34,62,92,118])w.beginPath(),w.arc(U,V,Y,0,Math.PI*2),w.stroke();for(let Y=0;Y<16;Y++){let oe=Y/16*Math.PI*2;w.beginPath(),w.moveTo(U+Math.cos(oe)*34,V+Math.sin(oe)*34),w.lineTo(U+Math.cos(oe)*124,V+Math.sin(oe)*124),w.stroke()}},1301,1,1,!0)),x=e(wt(128,(w,A,U)=>{w.fillStyle="#E5DAC8",w.fillRect(0,0,A,A);let V=8,Y=A/V,oe=A/4;for(let X=0;X<V;X++){let W=X%2*(oe*.5);for(let I=-1;I<5;I++){let le=Math.floor(U()*24-12);w.fillStyle=`rgb(${156+le},${76+Math.floor(le*.5)},${59+Math.floor(le*.4)})`,w.fillRect(I*oe+W+2,X*Y+2,oe-4,Y-4)}}},1401,1,1,!0)),m=e(wt(128,(w,A)=>{let U=w.createRadialGradient(A/2,A/2,4,A/2,A/2,A*.48);U.addColorStop(0,"rgba(26,18,14,0.68)"),U.addColorStop(.52,"rgba(34,25,19,0.32)"),U.addColorStop(1,"rgba(34,25,19,0)"),w.fillStyle=U,w.fillRect(0,0,A,A)},1501,1,1,!0)),b=e(wt(64,(w,A)=>{let U=w.createRadialGradient(A/2,A/2,1,A/2,A/2,A*.5);U.addColorStop(0,"rgba(255,244,204,0.92)"),U.addColorStop(.32,"rgba(255,196,102,0.45)"),U.addColorStop(.7,"rgba(255,160,72,0.12)"),U.addColorStop(1,"rgba(255,160,72,0)"),w.fillStyle=U,w.fillRect(0,0,A,A)},1601,1,1,!0)),S=e(wt(128,(w,A)=>{w.fillStyle="#E8D5B5",w.fillRect(0,0,A,A),w.strokeStyle="#6C4830",w.lineWidth=8,w.strokeRect(6,6,A-12,A-12),w.fillStyle="#9E4A3B",w.beginPath(),w.arc(A/2,A/2,24,0,Math.PI*2),w.fill(),w.fillStyle="#FAF6F0",w.beginPath(),w.arc(A/2,A/2-2,10,0,Math.PI*2),w.fill()},1701,1,1,!0)),T=e(wt(256,(w,A,U)=>{w.fillStyle="#5D3E28",w.fillRect(0,0,A,A);let V=8,Y=8,oe=A/V,X=A/Y;for(let W=0;W<V;W++){let I=W%2*(X*.5);for(let le=-1;le<=Y;le++){let q=le*X+I,fe=W*oe,ge=Math.floor((U()-.5)*26),Ie=kn(116+ge),Pe=kn(78+Math.floor(ge*.72)),O=kn(50+Math.floor(ge*.55));w.fillStyle=`rgb(${Ie},${Pe},${O})`,w.beginPath(),w.moveTo(q+1,fe),w.lineTo(q+X-1,fe),w.lineTo(q+X-1,fe+oe*.74),w.quadraticCurveTo(q+X*.5,fe+oe*1.1,q+1,fe+oe*.74),w.closePath(),w.fill(),w.strokeStyle="rgba(42,24,14,0.48)",w.lineWidth=1.6,w.stroke()}}},1801,2.2,2,!0)),R=e(wt(256,(w,A)=>{w.fillStyle="#484848",w.fillRect(0,0,A,A);let U=8,V=8,Y=A/U,oe=A/V;for(let X=0;X<U;X++){let W=X%2*(oe*.5);for(let I=-1;I<=V;I++){let le=I*oe+W,q=X*Y,fe=w.createLinearGradient(0,q,0,q+Y);fe.addColorStop(0,"#606060"),fe.addColorStop(.8,"#e6e6e6"),fe.addColorStop(1,"#252525"),w.fillStyle=fe,w.fillRect(le+1,q,oe-2,Y-1)}}},1802,2.2,2,!1)),M=e(wt(256,(w,A,U)=>{w.fillStyle="#EDE0C8",w.fillRect(0,0,A,A);for(let Y=0;Y<2400;Y++){let oe=.03+U()*.05;w.fillStyle=U()>.5?`rgba(148,120,88,${oe})`:`rgba(255,250,240,${oe})`,w.fillRect(U()*A,U()*A,2,2)}let V=Math.floor(A*.76);w.fillStyle="#A87B51",w.fillRect(0,V,A,A-V),w.strokeStyle="rgba(72,46,24,0.36)",w.lineWidth=2;for(let Y=0;Y<A;Y+=24)w.beginPath(),w.moveTo(Y,V),w.lineTo(Y,A),w.stroke();w.fillStyle="#6A4428",w.fillRect(0,V-4,A,8)},1901,1,1,!0)),E=e(wt(256,(w,A,U)=>{w.fillStyle="#C9BFB0",w.fillRect(0,0,A,A);let V=5,Y=A/V;for(let oe=0;oe<V;oe++){let X=oe%2*-18;for(;X<A;){let W=34+U()*34,I=Math.floor((U()-.5)*32);w.fillStyle=`rgb(${138+I},${128+Math.floor(I*.9)},${116+Math.floor(I*.8)})`,w.fillRect(X+2,oe*Y+2,W-4,Y-4),X+=W}}},2001,2,1,!0)),D=e(wt(256,(w,A,U)=>{w.fillStyle="#383838",w.fillRect(0,0,A,A);let V=5,Y=A/V;for(let oe=0;oe<V;oe++){let X=oe%2*-18;for(;X<A;){let W=34+U()*34,I=Math.floor(175+U()*55);w.fillStyle=`rgb(${I},${I},${I})`,w.fillRect(X+3,oe*Y+3,W-6,Y-6),X+=W}}},2002,2,1,!1)),k=e(wt(256,(w,A,U)=>{w.fillStyle="#B8895B",w.fillRect(0,0,A,A);let V=10,Y=A/V;for(let oe=0;oe<V;oe++){let X=Math.floor((U()-.5)*20),W=oe*Y,I=w.createLinearGradient(0,W,0,W+Y);I.addColorStop(0,`rgb(${kn(192+X)},${kn(148+X)},${kn(102+X)})`),I.addColorStop(.86,`rgb(${kn(168+X)},${kn(126+X)},${kn(82+X)})`),I.addColorStop(1,"rgb(98,66,40)"),w.fillStyle=I,w.fillRect(0,W,A,Y);let le=(oe*73+31)%(A-32)+16;w.fillStyle="rgba(72,46,24,0.34)",w.fillRect(le,W,2,Y)}},2101,1.5,1.5,!0)),z=e(wt(256,(w,A)=>{let V=A/10;for(let Y=0;Y<10;Y++){let oe=Y*V,X=w.createLinearGradient(0,oe,0,oe+V);X.addColorStop(0,"#9a9a9a"),X.addColorStop(.85,"#efefef"),X.addColorStop(1,"#303030"),w.fillStyle=X,w.fillRect(0,oe,A,V)}},2102,1.5,1.5,!1)),L=e(wt(256,(w,A,U)=>{w.fillStyle="#E6DDD0",w.fillRect(0,0,A,A);let V=A/2,Y=A/2,oe=[28,52,76,100,124];for(let X=0;X<oe.length-1;X++){let W=oe[X],I=oe[X+1],le=12+X*4;for(let q=0;q<le;q++){let fe=q/le*Math.PI*2+X%2*.14,ge=(q+1)/le*Math.PI*2+X%2*.14,Ie=Math.floor((U()-.5)*26);w.fillStyle=`rgb(${212+Ie},${198+Math.floor(Ie*.9)},${178+Math.floor(Ie*.8)})`,w.beginPath(),w.arc(V,Y,I-1.5,fe+.015,ge-.015),w.arc(V,Y,W+1.5,ge-.015,fe+.015,!0),w.closePath(),w.fill()}}w.fillStyle="#C9BBA4",w.beginPath(),w.arc(V,Y,26,0,Math.PI*2),w.fill()},2201,1,1,!0)),G=e(wt(512,(w,A)=>{w.fillStyle="#C99640",w.fillRect(0,0,A,A);let U=8,V=A/U;for(let Y=0;Y<U;Y++){let oe=Y*V;w.fillStyle="#E8B85B",w.fillRect(oe+2,12,V-4,A-24),w.fillStyle="#F5EFEB",w.fillRect(oe+8,28,V-16,A-56),w.strokeStyle=Y%2===0?"#9E4A3B":"#3D6A53",w.lineWidth=4,w.strokeRect(oe+12,34,V-24,A-68),w.fillStyle="#D9A04B",w.beginPath(),w.moveTo(oe+V*.5,A*.34),w.lineTo(oe+V*.62,A*.5),w.lineTo(oe+V*.5,A*.66),w.lineTo(oe+V*.38,A*.5),w.closePath(),w.fill()}},2301,1,1,!0)),N=(w,A)=>e(wt(256,(U,V)=>{U.fillStyle=w,U.fillRect(0,0,V,V),U.strokeStyle="rgba(20,10,8,0.18)",U.lineWidth=2;for(let Y=0;Y<V;Y+=12)U.beginPath(),U.moveTo(Y,0),U.lineTo(Y,V),U.stroke();U.strokeStyle=A,U.lineWidth=8,U.strokeRect(10,12,V-20,V-24),U.lineWidth=3,U.strokeRect(20,22,V-40,V-44)},2401,1,1,!0)),Q=N("#9E3F32","#E3AC52"),Z=N("#2E5943","#E3AC52"),K=_("left"),ue=_("right"),ae=d("#9E4A3B"),Te=d("#3D6A53"),De=e(wt(256,(w,A)=>{let U=["#9E4A3B","#F5EFEB","#3D6A53","#F5EFEB"],V=A/12;for(let Y=0;Y<12;Y++)w.fillStyle=U[Y%U.length],w.fillRect(Y*V,0,V,A)},902,1,1,!0)),j={woodDesk:new We({map:l,alphaMap:c,transparent:!0,roughness:.86,metalness:.02,bumpMap:n,bumpScale:.012}),bookCover:new We({color:3891791,map:s,bumpMap:s,bumpScale:.025,roughness:.9,metalness:.02}),bookSpineGold:new We({color:14262347,bumpMap:o,bumpScale:.02,roughness:.3,metalness:.82}),pageEdge:new We({map:u,roughness:.92,metalness:0}),paperSnow:new We({color:16117739,bumpMap:n,bumpScale:.018,roughness:.93,metalness:0}),pageLinen:new We({map:a,bumpMap:n,bumpScale:.016,roughness:.95,metalness:0}),pageTopLeft:new We({map:K,bumpMap:n,bumpScale:.015,roughness:.94}),pageTopRight:new We({map:ue,bumpMap:n,bumpScale:.015,roughness:.94}),plazaStone:new We({map:v,bumpMap:n,bumpScale:.022,roughness:.9}),brick:new We({map:x,bumpMap:n,bumpScale:.032,roughness:.88}),scissorBlue:new We({color:3894927,roughness:.42,metalness:.08}),stoneBase:new We({color:9339767,bumpMap:n,bumpScale:.03,roughness:.92}),coal:new We({color:2500910,roughness:.88,metalness:.12}),kraft:new We({map:t,bumpMap:n,bumpScale:.02,roughness:.88,metalness:0}),corrugatedBrown:new We({color:11633494,bumpMap:r,bumpScale:.045,roughness:.86,metalness:.02}),cottageWood:new We({color:12751716,bumpMap:r,bumpScale:.024,roughness:.85,metalness:.02}),feltGreen:new We({color:4024915,bumpMap:s,bumpScale:.032,roughness:.92,metalness:0}),feltGreenLight:new We({color:5210984,bumpMap:s,bumpScale:.028,roughness:.9,metalness:0}),crimson:new We({color:10373691,bumpMap:s,bumpScale:.026,roughness:.86,metalness:.02}),twilightBlue:new We({color:2307142,bumpMap:s,bumpScale:.02,roughness:.72,metalness:.14}),goldFoil:new We({color:14920786,bumpMap:o,bumpScale:.022,roughness:.28,metalness:.8,emissive:7029512,emissiveIntensity:.2}),cotton:new We({color:16513267,bumpMap:s,bumpScale:.036,roughness:.98,metalness:0}),ice:new We({map:h,roughness:.18,metalness:.16,emissive:2247266,emissiveIntensity:.08}),awningRed:new We({map:ae,bumpMap:s,bumpScale:.018,roughness:.88,side:vt}),awningGreen:new We({map:Te,bumpMap:s,bumpScale:.018,roughness:.88,side:vt}),awningTri:new We({map:De,bumpMap:s,bumpScale:.018,roughness:.88,side:vt}),windowGlow:new We({map:f,roughness:.45,emissive:16758860,emissiveMap:f,emissiveIntensity:.5}),lanternBulb:new We({color:16770208,emissive:16758850,emissiveIntensity:.8,roughness:.25}),barkDark:new We({color:7096368,bumpMap:n,bumpScale:.025,roughness:.9}),metalDark:new We({color:3883335,roughness:.42,metalness:.68}),brass:new We({color:13211200,roughness:.32,metalness:.78}),contactShadow:new Et({map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,opacity:.86}),marketSign:new We({map:S,roughness:.86}),headlampBeam:new Et({color:16769180,transparent:!0,opacity:0,side:vt,depthWrite:!1,blending:Zt}),shingleRoof:new We({map:T,bumpMap:R,bumpScale:.055,roughness:.88,metalness:.02}),tudorWall:new We({map:M,bumpMap:n,bumpScale:.024,roughness:.9,metalness:0}),stonePlinth:new We({map:E,bumpMap:D,bumpScale:.048,roughness:.92,metalness:.02}),woodClapboard:new We({map:k,bumpMap:z,bumpScale:.036,roughness:.86,metalness:.02}),plazaTile:new We({map:L,bumpMap:n,bumpScale:.026,roughness:.9,metalness:0}),marketCourtyard:new We({map:g,alphaMap:p,bumpMap:n,bumpScale:.02,transparent:!0,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),carouselFrieze:new We({map:G,bumpMap:o,bumpScale:.018,roughness:.45,metalness:.42}),coachSideRed:new We({map:Q,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14}),coachSideGreen:new We({map:Z,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14})},de=new Nt({color:10373691,transparent:!0,opacity:.78});return{materials:j,softDotMap:y,glowHaloMap:b,foldLineMaterial:de,attachFoldLines(w,A){if(!w||!w.geometry)return;let U=new tn(w.geometry,24),V=new Xt(U,de);V.visible=!1,V.renderOrder=4,w.add(V),A.push(V)},dispose(){i.forEach(w=>w.dispose()),Object.values(j).forEach(w=>w.dispose()),de.dispose()}}}function kn(i){return Math.max(0,Math.min(255,i))}var _o=new B;function Zn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;_o.copy(e),_o[n]=0,_o.normalize();let c=.5*o/(o+a),h=1-_o.angleTo(i)/l;return Math.sign(_o[t])===1?h*c:a/(o+a)+c+c*(1-h)}var il=class extends nt{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new B,l=new B,c=new B(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,y=new B,_=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:y.set(1,0,0),d[p+0]=Zn(y,l,"z","y",r,n),d[p+1]=1-Zn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),d[p+0]=1-Zn(y,l,"z","y",r,n),d[p+1]=1-Zn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),d[p+0]=1-Zn(y,l,"x","z",r,e),d[p+1]=Zn(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),d[p+0]=1-Zn(y,l,"x","z",r,e),d[p+1]=1-Zn(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),d[p+0]=1-Zn(y,l,"x","y",r,e),d[p+1]=1-Zn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),d[p+0]=Zn(y,l,"x","y",r,e),d[p+1]=1-Zn(y,l,"y","x",r,t);break}}};function Ee(i,e,t,n=.04,s=2){let r=Math.min(i,e,t)*.42,o=Math.max(.002,Math.min(n,r));return new il(i,e,t,s,o)}var Rr=7.6,ui=10.2,Kn=.28,jn=.14,Fi=.16;function kf(i,e){let t=i.materials,n=new Ce;n.name="craft-desk";let s=new C(Ee(46,.56,20.4,.12,2),t.woodDesk);s.position.set(0,-.7,1.45),s.receiveShadow=!0,n.add(s),Hv(n,t,-8.95,-.4,2.55,.56),Gh(n,t,-8.75,-.27,-1.65,14262347,.38),Gh(n,t,-9.05,-.27,-2.55,4024915,.18),Gh(n,t,-8.65,-.27,-.85,10373691,.52),Bv(n,t,-8.85,-.39,.55,.42),Uv(n,t,8.85,-.31,2.75,-.58),Ov(n,t,8.95,.36,-2.15),Fv(n,t);let r=new Ce;r.name="layer-book-casing";let o=Ff(t,"right",e);r.add(o);let a=new Ce;a.name="right-page-surface",a.position.set(0,0,0),r.add(a);let l=new Ce;l.name="left-page-hinge",l.position.set(0,Fi,0);let c=new Ce;c.position.set(0,-Fi,0);let h=Ff(t,"left",e);c.add(h),l.add(c);let u=new Ce;u.name="left-page-surface",u.position.set(0,-Fi,0),l.add(u),r.add(l);let d=new Ce,f=new C(new nt(.52,.14,ui+.62),t.bookCover);f.position.set(0,-Kn-jn*.5,0),f.receiveShadow=!0,f.castShadow=!0,d.add(f);for(let x of[-3.4,-1.1,1.1,3.4]){let m=new C(new nt(.54,.15,.15),t.bookSpineGold);m.position.set(0,-Kn-jn*.5,x),d.add(m)}let y=new C(new nt(jn,Fi*2+Kn*2+jn,ui+.62),t.bookCover);y.position.set(-.08,Fi,0),y.visible=!1,d.add(y),r.add(d);let _=new Ce;_.name="spine-vfold-center",_.position.set(0,Fi,0),r.add(_);let g=new C(new Mt(.18,ui-.12),t.kraft);g.rotation.x=-Math.PI/2,g.position.set(0,.002,0),g.receiveShadow=!0,r.add(g);let p=new C(new nt(.24,.016,1.38),t.crimson);p.position.set(.02,-.26,ui*.5+.56),p.rotation.x=.16,p.castShadow=!0,r.add(p);function v(x){let m=Uf(x);return l.rotation.z=m.leftHingeRotZ,_.rotation.z=m.spineCenterRotZ,r.position.x=m.bookShiftX,y.visible=x<75,y.position.x=x<15?0:-.14,m}return{deskGroup:n,bookRoot:r,rightPageSurface:a,leftPageSurface:u,spineCenterGroup:_,leftHinge:l,updateOpenAngle:v}}function Ff(i,e,t){let n=new Ce,s=e==="right"?1:-1,r=Rr+.36,o=ui+.6,a=s*(r*.5+.04),l=new C(Ee(r,jn,o,.055,2),i.bookCover);l.position.set(a,-Kn-jn*.5,0),l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=new C(Ee(r+.03,.032,o+.03,.014,2),i.bookSpineGold);if(c.position.set(a,-Kn-.014,0),n.add(c),e==="left"){let _=new C(new nt(r-1.15,.024,o-1.35),i.bookSpineGold);_.position.set(a,-Kn-jn-.008,0),n.add(_);let g=new C(new nt(r-1.38,.03,o-1.58),i.bookCover);g.position.set(a,-Kn-jn-.01,0),n.add(g);let p=new C(new ze(1.05,1.05,.036,28),i.bookSpineGold);p.position.set(a,-Kn-jn-.014,-.35),n.add(p);let v=new C(new ze(.84,.84,.04,24),i.crimson);v.position.set(a,-Kn-jn-.015,-.35),n.add(v)}for(let _ of[-1,1]){let g=new C(Ee(.68,jn+.025,.68,.04,2),i.bookSpineGold);g.position.set(s*(r-.24),-Kn-jn*.5,_*(o*.5-.26)),n.add(g)}let h=e==="left"?i.pageTopLeft:i.pageTopRight,u=[i.pageEdge,i.pageEdge,h,i.pageLinen,i.pageEdge,i.pageEdge],d=Rr-.08,f=new C(new nt(d,Kn,ui),u);f.position.set(s*(d*.5+.08),-Kn*.5,0),f.castShadow=!0,f.receiveShadow=!0,n.add(f);for(let _ of[.05,.11]){let g=new C(new nt(d-_*.9,.028,ui-_*.5),i.paperSnow);g.position.set(s*(d*.5+.08),-_*1.4,0),g.receiveShadow=!0,n.add(g)}let y=new Xt(new tn(f.geometry,30),new Nt({color:10373691,transparent:!0,opacity:.55}));return y.visible=!1,f.add(y),t.push(y),n}function Hv(i,e,t,n,s,r){let o=new Ce;o.position.set(t,n,s),o.rotation.y=r;let a=new nt(.16,.04,2.45),l=new C(a,e.metalDark);l.position.set(.08,.02,.65),l.rotation.y=-.13,l.castShadow=!0;let c=new C(a,e.metalDark);c.position.set(-.08,.055,.65),c.rotation.y=.13,c.castShadow=!0;let h=new Kt(.38,.095,10,22),u=new C(h,e.scissorBlue);u.rotation.x=Math.PI/2,u.scale.set(1,1.18,1),u.position.set(-.36,.075,-.82),u.castShadow=!0;let d=new C(h,e.scissorBlue);d.rotation.x=Math.PI/2,d.scale.set(1,1.18,1),d.position.set(.36,.075,-.82),d.castShadow=!0;let f=new C(new ze(.085,.085,.11,12),e.brass);f.position.set(0,.05,.12),o.add(l,c,u,d,f),i.add(o)}function Bv(i,e,t,n,s,r){let o=new Ce;o.position.set(t,n,s),o.rotation.y=r;for(let l=0;l<3;l++){let c=new C(new nt(1.05,.024,.11),e.paperSnow);c.rotation.y=l*Math.PI/3,c.castShadow=!0,c.receiveShadow=!0,o.add(c)}let a=new C(new ze(.18,.18,.026,6),e.paperSnow);o.add(a),i.add(o)}function Gh(i,e,t,n,s,r,o){let a=new Ce;a.position.set(t,n,s),a.rotation.set(0,o,Math.PI/2);let l=new We({color:r,roughness:.72}),c=new C(new ze(.15,.15,2.05,12),l);c.castShadow=!0;let h=new C(new St(.15,.38,12),l);h.position.y=1.21;let u=new C(new ze(.158,.158,1.25,12),e.kraft);a.add(c,h,u),i.add(a)}function Uv(i,e,t,n,s,r){let o=new Ce;o.position.set(t,n,s),o.rotation.set(0,r,Math.PI/2);let a=new C(new ze(.12,.12,3,6),e.kraft);a.castShadow=!0;let l=new C(new St(.12,.38,8),e.cottageWood);l.position.y=1.69;let c=new C(new St(.04,.14,8),e.metalDark);c.position.y=1.82;let h=new C(new ze(.125,.125,.22,10),e.brass);h.position.y=-1.52;let u=new C(new ze(.12,.12,.22,10),e.crimson);u.position.y=-1.72,o.add(a,l,c,h,u),i.add(o)}function Ov(i,e,t,n,s){let r=new Ce;r.position.set(t,n,s);let o=new C(new it(.76,18,14),e.cotton);o.castShadow=!0,o.receiveShadow=!0,r.add(o);let a=new Kt(.77,.048,8,28);for(let h=0;h<6;h++){let u=new C(a,h%2===0?e.paperSnow:e.cotton);u.rotation.set(h*.72,h*.58,.35+h*.18),r.add(u)}let l=new Dn([new B(.4,-.5,.45),new B(.95,-.68,.85),new B(1.3,-.72,1.28),new B(1.05,-.72,1.82)]),c=new C(new xr(l,18,.036,6,!1),e.paperSnow);r.add(c),i.add(r)}function Fv(i,e){let t=[{x:9,z:.4,w:2.15,d:1.65,r:.25,mat:e.kraft},{x:9.6,z:1.45,w:1.45,d:1.08,r:-.38,mat:e.paperSnow},{x:-9.1,z:1.35,w:1.65,d:1.2,r:-.26,mat:e.kraft},{x:-9.4,z:-.35,w:1.15,d:.85,r:.48,mat:e.paperSnow},{x:2.1,z:6.1,w:1.45,d:.88,r:.18,mat:e.kraft}];for(let n of t){let s=new C(new nt(n.w,.032,n.d),n.mat);s.position.set(n.x,-.4,n.z),s.rotation.y=n.r,s.receiveShadow=!0,s.castShadow=!0,i.add(s)}}function zf(i){let e='<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="\u7EB8\u827A\u63D2\u753B">',t="</svg>";switch(i){case"tree":return`${e}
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
      ${t}`}}var En=[{id:"tree",code:"01",name:"\u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811",shortName:"\u5723\u8BDE\u6811",category:"\u4E2D\u5FC3\u5730\u6807 \xB7 \u97F3\u4E50\u76D2",hotspotPos:[0,5.2,-.3],target:[0,2.2,-.3],cameraPos:[4.8,4.9,7.6],story:"\u8DE8\u5750\u4E8E\u7CBE\u88C5\u7ACB\u4F53\u4E66\u4E2D\u592E\u4E66\u810A\u4E0A\uFF0C\u7531 7 \u5C42\u624B\u98CE\u7434\u5361\u7EB8\u5C42\u53E0\u6491\u8D77\u3002\u7FFB\u5F00\u4E66\u9875\u65F6\u8936\u76B1\u5982\u7434\u98CE\u7BB1\u822C\u8212\u5C55\uFF0C\u9876\u7AEF\u70EB\u91D1\u4E94\u89D2\u661F\u968F\u516B\u97F3\u76D2\u65CB\u5F8B\u8F7B\u8F7B\u65CB\u8F6C\uFF0C\u6811\u4E0B\u6446\u6EE1\u624B\u5DE5\u624E\u5E26\u7684\u7EB8\u793C\u76D2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u653E\u5C04\u624B\u98CE\u7434\u94F0\u94FE \xB7 \u70EB\u91D1\u661F\u9970 \xB7 \u547C\u5438\u706F\u4E32",actionLabel:"\u594F\u54CD\u516B\u97F3\u76D2\u5E76\u65CB\u8F6C",actionKind:"tree-music",audioPos:[0,2,-.3],audioHint:"\u516B\u97F3\u76D2\u5723\u8BDE\u65CB\u5F8B \xB7 \u53D1\u6761\u8F7B\u54CD"},{id:"train",code:"02",name:"\u84B8\u6C7D\u7EB8\u677F\u5C0F\u706B\u8F66",shortName:"\u5C0F\u706B\u8F66",category:"\u52A8\u6001\u673A\u68B0 \xB7 \u8F68\u9053",hotspotPos:[-2,1.35,3.95],target:[-.8,.75,2.8],cameraPos:[-6.8,3.8,8.6],story:"\u91C7\u7528\u7EA2\u7EFF\u53CC\u8272\u74E6\u695E\u5361\u7EB8\u62FC\u642D\u800C\u6210\uFF0C\u914D\u5907\u8F66\u5934\u6696\u5149\u63A2\u7167\u706F\u3001\u5F80\u590D\u8054\u52A8\u9A71\u52A8\u8FDE\u6746\u4E0E\u4E24\u8282\u4EAE\u7A97\u5BA2\u8F66\u53A2\u3002\u6CBF\u7740\u4E66\u9875\u4E0A\u7684\u6298\u75D5\u6728\u8F68\u7F13\u7F13\u7A7F\u884C\uFF0C\u70DF\u56F1\u5410\u51FA\u84EC\u677E\u7684\u68C9\u82B1\u7EB8\u70DF\u56E2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u95ED\u5408\u6837\u6761\u6298\u75D5\u8F68\u9053 \xB7 \u8FDE\u6746\u8F66\u8F6E \xB7 \u68C9\u82B1\u84B8\u6C7D",actionLabel:"\u62C9\u54CD\u84B8\u6C7D\u6C7D\u7B1B",actionKind:"train-whistle",audioPos:[-2,.8,3.8],audioHint:"\u84B8\u6C7D\u8282\u594F \xB7 \u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B"},{id:"cottage",code:"03",name:"\u7EB8\u96D5\u6696\u5FC3\u5C0F\u5C4B",shortName:"\u6696\u5FC3\u5C0F\u5C4B",category:"\u5EFA\u7B51\u4EA4\u4E92 \xB7 \u7FFB\u9876",hotspotPos:[4.48,2.25,-3.85],target:[4.2,.72,-3.85],cameraPos:[6.4,7.6,1.9],story:"\u56DB\u680B\u8986\u7740\u8C61\u7259\u96EA\u6BE1\u7684\u6696\u6728\u8272\u5C0F\u5C4B\u73AF\u62B1\u5723\u8BDE\u5E7F\u573A\u300203 \u53F7\u4E3B\u5C4B\u91C7\u7528\u53CC\u9762\u94F0\u94FE\u5C4B\u9876\u8BBE\u8BA1\u2014\u2014\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5373\u53EF\u6380\u5F00\u539A\u96EA\u5C4B\u9876\uFF0C\u7AA5\u89C1\u5C4B\u5185\u6E29\u6696\u8DF3\u52A8\u7684\u5FAE\u7F29\u58C1\u7089\u3001\u6276\u624B\u6905\u4E0E\u5723\u8BDE\u889C\u3002",craftNote:"\u5DE5\u827A\uFF1A\u53CC\u6298\u75D5\u7FFB\u76D6\u5C4B\u9876 \xB7 \u900F\u5149\u7A97\u819C \xB7 \u5FAE\u7F29\u58C1\u7089",actionLabel:"\u7FFB\u5F00/\u5408\u4E0A\u5C0F\u5C4B\u5C4B\u9876",actionKind:"cottage-roof",audioPos:[4.6,1.1,-1.75],audioHint:"\u6696\u7089\u67F4\u706B\u8F7B\u7206 \xB7 \u5BA4\u5185\u4F4E\u8BED"},{id:"market",code:"04",name:"\u7F8A\u6BDB\u6BE1\u51AC\u65E5\u5E02\u96C6",shortName:"\u51AC\u65E5\u5E02\u96C6",category:"\u7FA4\u843D\u7EC6\u8282 \xB7 \u644A\u4F4D",hotspotPos:[3.25,2.1,2.25],target:[3.25,.85,2.25],cameraPos:[7.4,4.2,7.6],story:"\u56DB\u5EA7\u7EA2\u767D\u4E0E\u68EE\u6797\u7EFF\u6761\u7EB9\u906E\u9633\u7BF7\u644A\u4F4D\u9519\u843D\u6392\u5F00\uFF0C\u7BF7\u9876\u8986\u96EA\u5E76\u914D\u5706\u5F27\u6CE2\u6D6A\u5782\u8FB9\u4E0E\u5F69\u8272\u4E09\u89D2\u7EB8\u65D7\u4E32\u3002\u67DC\u53F0\u4E0A\u6446\u7740\u70ED\u53EF\u53EF\u676F\u4E0E\u8774\u8776\u7ED3\u793C\u76D2\uFF0C\u6234\u7740\u7ED2\u7403\u6BDB\u7EBF\u5E3D\u7684\u7F8A\u6BDB\u6BE1\u6751\u6C11\u6B63\u51D1\u5728\u706F\u5F71\u4E0B\u4E92\u9053\u8282\u65E5\u795D\u798F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u538B\u5236\u7F8A\u6BDB\u6BE1\u6CE2\u6D6A\u7BF7\u5E03 \xB7 \u5F69\u65D7\u4E32 \xB7 \u67DC\u53F0\u5FAE\u7F29\u9053\u5177",actionLabel:"\u70B9\u4EAE\u5E02\u96C6\u4E32\u706F\u4E0E\u94C3\u58F0",actionKind:"market-cheer",audioPos:[3.05,.9,2.05],audioHint:"\u5E02\u96C6\u94DC\u94C3 \xB7 \u6E29\u6696\u8282\u65E5\u55A7\u56A3"},{id:"pond",code:"05",name:"\u51B0\u5C01\u6E9C\u51B0\u573A",shortName:"\u6E9C\u51B0\u573A",category:"\u666F\u89C2\u5207\u9762 \xB7 \u8F68\u8FF9",hotspotPos:[-3.05,1.4,2.05],target:[-3.05,.45,2.05],cameraPos:[-7.2,4.8,7.8],story:"\u4ECE\u5DE6\u4E66\u9875\u526A\u88C1\u51FA\u7684\u6709\u673A\u80BE\u5F62\u53CC\u5C42\u53E0\u7EB8\u51B0\u6E56\uFF0C\u56DB\u5468\u73AF\u7ED5\u6728\u6805\u680F\u3001\u957F\u6905\u4E0E\u590D\u53E4\u6696\u5149\u8DEF\u706F\u3002\u4E09\u4F4D\u6BDB\u6BE1\u6ED1\u51B0\u5C0F\u4EBA\u4EA4\u66FF\u8E6C\u51B0\u3001\u8212\u5C55\u53CC\u81C2\uFF0C\u6CBF\u76F8\u4F4D\u9519\u5F00\u7684\u82B1\u6837\u8F68\u8FF9\u8F7B\u76C8\u6ED1\u884C\u4E14\u6C38\u4E0D\u76F8\u649E\u3002",craftNote:"\u5DE5\u827A\uFF1A\u80BE\u5F62\u53CC\u5C42\u96EA\u5CB8 \xB7 \u53C2\u6570\u5316\u65E0\u78B0\u649E\u8F68\u8FF9 \xB7 \u590D\u53E4\u8DEF\u706F",actionLabel:"\u82B1\u6837\u6ED1\u51B0\u65CB\u8F6C\u52A0\u901F",actionKind:"pond-twirl",audioPos:[-3.05,.5,2.05],audioHint:"\u51B0\u5200\u5212\u51B0 \xB7 \u8F7B\u76C8\u98CE\u94C3\u58F0"},{id:"carousel",code:"06",name:"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66",shortName:"\u6728\u9A6C\u98CE\u8F66",category:"\u52A8\u529B\u5B66 \xB7 \u53CC\u673A\u5173",hotspotPos:[-4.15,2.1,-4.08],target:[-4.15,.9,-4.08],cameraPos:[-8.2,4.6,2.8],story:"\u5E7F\u573A\u897F\u4FA7\u77D7\u7ACB\u7740\u516B\u89D2\u6761\u7EB9\u9876\u68DA\u7684\u7EB8\u827A\u65CB\u8F6C\u6728\u9A6C\uFF0C\u516D\u5339\u5C0F\u9A6C\u968F\u4E50\u5F8B\u4E0A\u4E0B\u8D77\u4F0F\uFF1B\u4E1C\u540E\u65B9\u96EA\u4E18\u4E0A\u7684\u56DB\u53F6\u6728\u683C\u98CE\u8F66\u501F\u7740\u51AC\u65E5\u5FAE\u98CE\u7F13\u7F13\u8F6C\u52A8\uFF0C\u5171\u540C\u6784\u6210\u7ACB\u4F53\u4E66\u7684\u7AE5\u8BDD\u673A\u68B0\u5FC3\u810F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u5206\u5C42\u5706\u9525\u4F1E\u9876 \xB7 \u66F2\u67C4\u4E0A\u4E0B\u8D77\u4F0F \xB7 \u56DB\u53F6\u98CE\u8F6E",actionLabel:"\u5F00\u542F\u6728\u9A6C\u534E\u5C14\u5179\u52A0\u901F",actionKind:"carousel-boost",audioPos:[-3.9,1.2,-1.65],audioHint:"\u6E38\u56ED\u98CE\u7434 \xB7 \u9F7F\u8F6E\u8F7B\u8F6C\u58F0"}],fn=[{id:"book",name:"01 \xB7 \u7CBE\u88C5\u4E66\u58F3\u4E0E\u4E66\u810A",offsetY:0,labelPos:[3.2,.2,3.8]},{id:"terrain",name:"02 \xB7 \u6298\u75D5\u5730\u5F62\u4E0E\u51B0\u6E56\u5207\u5C42",offsetY:.95,labelPos:[-3.8,1.2,2]},{id:"arch",name:"03 \xB7 \u5C0F\u5C4B\u3001\u5E02\u96C6\u4E0E\u56F4\u680F\u7FA4",offsetY:2.1,labelPos:[3.8,2.5,-.8]},{id:"tree",name:"04 \xB7 \u4E2D\u5FC3\u624B\u98CE\u7434\u5723\u8BDE\u6811",offsetY:3.4,labelPos:[0,5.2,-.3]},{id:"kinetic",name:"05 \xB7 \u5C0F\u706B\u8F66\u4E0E\u6ED1\u51B0\u4EBA",offsetY:4.5,labelPos:[-3.4,4.8,2.4]},{id:"fx",name:"06 \xB7 \u98D8\u96EA\u7C92\u5B50\u4E0E\u5149\u6655\u5C42",offsetY:5.6,labelPos:[2.4,5.9,0]}];function Jn(i,e,t,n,s=.008,r){let o=new C(new Mt(t,n),e.contactShadow);o.rotation.x=-Math.PI*.5,o.position.y=s,o.renderOrder=1,r&&r(o),i.add(o)}function xo(i){let e=new Ce;for(let t of[-.06,.06]){let n=new C(Ee(.68,.042,.095,.015,2),i.woodClapboard);n.position.set(0,.16,t),n.castShadow=!0,e.add(n)}for(let t of[.25,.34]){let n=new C(Ee(.68,.055,.036,.014,2),i.woodClapboard);n.position.set(0,t,-.1),n.rotation.x=-.14,e.add(n)}for(let t of[-.28,.28]){let n=new C(Ee(.052,.18,.22,.016,2),i.barkDark);n.position.set(t,.09,0);let s=new C(Ee(.048,.038,.22,.014,2),i.barkDark);s.position.set(t,.24,0);let r=new C(Ee(.044,.24,.044,.014,2),i.barkDark);r.position.set(t,.26,-.1),r.rotation.x=-.14,e.add(n,s,r)}return e}function sl(i,e,t){let n=new Ce,s=new C(new ze(.072,.105,.14,6),i.metalDark);s.position.y=.07;let r=new C(new ze(.052,.068,.08,6),i.metalDark);r.position.y=.17;let o=new C(new ze(.028,.04,.88,6),i.metalDark);o.position.y=.62,o.castShadow=!0;let a=new C(new ze(.115,.06,.05,6),i.metalDark);a.position.y=1.05;let l=i.lanternBulb.clone();e.push({mat:l,day:.22,night:2.6});let c=new C(new ze(.1,.078,.18,6),l);c.position.y=1.16;for(let d=0;d<6;d++){let f=d/6*Math.PI*2,y=new C(new nt(.012,.2,.012),i.metalDark);y.position.set(Math.cos(f)*.095,1.16,Math.sin(f)*.095),n.add(y)}let h=new C(new St(.155,.12,6),i.metalDark);h.position.y=1.3;let u=new C(new it(.024,6,6),i.brass);return u.position.y=1.38,n.add(s,r,o,a,c,h,u),n}function Vh(i,e,t){let n=new Ce,s=new We({color:e,roughness:.92}),r=new C(Ee(.052,.16,.058,.016,1),i.twilightBlue);r.position.set(-.045,.08,0);let o=new C(Ee(.052,.16,.058,.016,1),i.twilightBlue);if(o.position.set(.045,.08,0),t){let g=new nt(.016,.024,.16),p=new C(g,i.paperSnow);p.position.set(0,-.08,.025);let v=p.clone();r.add(p),o.add(v)}let a=new C(new St(.125,.34,10),s);a.position.y=.28,a.castShadow=!0;let l=new C(Ee(.048,.2,.048,.016,1),s);l.position.set(-.13,.32,0),l.rotation.z=t?.65:.3;let c=new C(Ee(.048,.2,.048,.016,1),s);c.position.set(.13,.32,0),c.rotation.z=t?-.65:-.3;let h=new C(new it(.09,10,10),i.kraft);h.position.y=.51,h.castShadow=!0;let u=new C(new St(.1,.15,10),s);u.position.y=.62;let d=new C(new Kt(.092,.018,6,10),i.cotton);d.rotation.x=Math.PI*.5,d.position.y=.56;let f=new C(new it(.036,6,6),i.cotton);f.position.y=.7;let y=new C(new Kt(.082,.024,6,12),i.cotton);y.rotation.x=Math.PI*.5,y.position.y=.44;let _=new C(Ee(.04,.16,.022,.008,1),i.cotton);return _.position.set(.06,.37,-.08),_.rotation.x=.25,n.add(r,o,a,l,c,h,u,d,f,y,_),{root:n,legL:r,legR:o,armL:l,armR:c}}function os(i,e,t,n){let s=t*2,r=[],o=[0,e*.5,0],a=-e*.5,l=[];for(let h=0;h<s;h++){let u=h/s*Math.PI*2,d=h%2===0?i:i*n,f=a+(h%2===0?-.055:.075);l.push([Math.cos(u)*d,f,Math.sin(u)*d])}for(let h=0;h<s;h++){let u=l[h],d=l[(h+1)%s];r.push(...o,...d,...u),r.push(0,a+.05,0,...u,...d)}let c=new ot;return c.setAttribute("position",new ct(r,3)),c.computeVertexNormals(),c}function Gf(i,e,t){let n=new Qi;for(let r=0;r<10;r++){let o=r*Math.PI/5+Math.PI/2,a=r%2===0?i:e,l=Math.cos(o)*a,c=Math.sin(o)*a;r===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();let s=new es(n,{depth:t,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});return s.center(),s}function Vf(i,e,t,n,s,r,o,a,l,c){let h=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],u=null,d=null,f=null,y=null;return h.forEach((_,g)=>{let p=new Ce;p.position.set(_.x,.16,_.z),p.rotation.y=_.rot,p.scale.setScalar(_.scale),l(p,_.interactive?"cottage-03":`cottage-${g}`,"cottage",["terrain"],.06),Jn(p,t,2.35,1.98,.01,c);let v=1.72,x=1.06,m=1.36,b=.18,S=new C(Ee(v+.16,.2,m+.16,.045,2),t.stonePlinth);S.position.y=.1,S.castShadow=!0,S.receiveShadow=!0,p.add(S);let T=new C(Ee(.56,.075,.22,.02,2),t.stonePlinth);T.position.set(0,.038,m*.5+.13);let R=new C(Ee(.5,.09,.16,.022,2),t.stonePlinth);if(R.position.set(0,.11,m*.5+.08),p.add(T,R),_.interactive){let re=new C(Ee(v,x,.11,.03,2),t.tudorWall);re.position.set(0,b+x*.5,m*.5-.11*.5);let Me=new C(Ee(v,x,.11,.03,2),t.tudorWall);Me.position.set(0,b+x*.5,-m*.5+.11*.5);let ce=new C(Ee(.11,x,m-.11*2,.03,2),t.tudorWall);ce.position.set(-v*.5+.11*.5,b+x*.5,0);let Ae=new C(Ee(.11,x,m-.11*2,.03,2),t.tudorWall);Ae.position.set(v*.5-.11*.5,b+x*.5,0);let Ne=new C(Ee(v-.1,.055,m-.1,.018,2),t.woodClapboard);Ne.position.set(0,b+.028,0),[re,Me,ce,Ae,Ne].forEach(at=>{at.castShadow=!0,at.receiveShadow=!0,p.add(at)});let Ve=new C(new nt(v-.24,.28,.02),t.woodClapboard);Ve.position.set(0,b+.18,-m*.5+.115),p.add(Ve);let He=new C(new ze(.46,.46,.02,20),t.crimson);He.position.set(.06,b+.065,.12);let qe=new C(new ze(.36,.36,.024,20),t.kraft);qe.position.set(.06,b+.067,.12);let Re=new C(new ze(.24,.24,.028,20),t.feltGreen);Re.position.set(.06,b+.069,.12),p.add(He,qe,Re);let be=new C(Ee(.56,.62,.26,.036,2),t.brick);be.position.set(-.22,b+.33,-m*.5+.23);let F=new C(Ee(.68,.075,.32,.024,2),t.barkDark);F.position.set(-.22,b+.66,-m*.5+.24);for(let at of[-.18,0,.18]){let At=new C(Ee(.068,.13,.044,.018,2),t.crimson);At.position.set(-.22+at,b+.55,-m*.5+.38);let Bt=new C(Ee(.082,.036,.052,.012,2),t.cotton);Bt.position.set(-.22+at,b+.61,-m*.5+.38),p.add(At,Bt)}for(let at of[-.24,.24]){let At=new C(new ze(.024,.024,.11,8),t.paperSnow);At.position.set(-.22+at,b+.74,-m*.5+.24);let Bt=new C(new it(.02,6,6),t.lanternBulb);Bt.position.set(-.22+at,b+.81,-m*.5+.24),p.add(At,Bt)}let me=new C(Ee(.3,.24,.08,.025,2),new Et({color:3086350}));me.position.set(-.22,b+.18,-m*.5+.34);let se=new C(new ze(.036,.036,.22,6),t.barkDark);se.rotation.z=Math.PI*.5,se.position.set(-.22,b+.12,-m*.5+.37),f=new C(new St(.11,.26,6),new Et({color:16747563})),f.position.set(-.22,b+.22,-m*.5+.37),y=new C(new St(.065,.18,6),new Et({color:16770168})),y.position.set(-.22,b+.2,-m*.5+.38),d=new hn(16751421,.8,4,1.5),d.position.set(-.1,b+.56,0),p.add(be,F,me,se,f,y,d);let ye=(at,At,Bt,mn,Oe,Dt,$e)=>{let gn=new Ce;gn.position.set(at,At,Bt),gn.rotation.y=mn;let H=new C(Ee(Oe,Dt,.03,.008,1),t.goldFoil),te=new C(new Mt(Oe-.06,Dt-.06),$e);te.position.z=.017,gn.add(H,te),p.add(gn)};ye(-.22,b+.87,-m*.5+.125,0,.32,.22,t.ice),ye(v*.5-.125,b+.72,-.26,-Math.PI*.5,.22,.18,t.kraft),ye(v*.5-.125,b+.74,.04,-Math.PI*.5,.2,.22,t.feltGreenLight),ye(v*.5-.125,b+.54,.28,-Math.PI*.5,.22,.16,t.crimson);let Be=new Ce;Be.position.set(.5,b+.06,-.34);let Ue=new C(new ze(.035,.045,.12,6),t.barkDark);Ue.position.y=.06;let tt=new C(new St(.18,.26,7),t.feltGreen);tt.position.y=.22;let mt=new C(new St(.13,.24,7),t.feltGreenLight);mt.position.y=.38;let Ot=new C(new Ba(.04,0),t.goldFoil);Ot.position.y=.53,Be.add(Ue,tt,mt,Ot);for(let at=0;at<4;at++){let At=at/4*Math.PI*2,Bt=new C(new it(.022,6,6),at%2===0?t.lanternBulb:t.crimson);Bt.position.set(Math.cos(At)*.11,.26+at%2*.08,Math.sin(At)*.11),Be.add(Bt)}p.add(Be);let Ke=new Ce,$t=new C(Ee(.32,.16,.28,.05,2),t.crimson);$t.position.y=.08;let Wt=new C(Ee(.32,.3,.09,.042,2),t.crimson);Wt.position.set(0,.24,-.09);let jt=new C(Ee(.16,.12,.055,.025,2),t.kraft);jt.position.set(0,.2,-.02),jt.rotation.x=-.25;for(let at of[-.155,.155]){let At=new C(Ee(.068,.19,.26,.028,2),t.crimson);At.position.set(at,.15,0),Ke.add(At)}Ke.add($t,Wt,jt),Ke.position.set(.46,b+.06,.16),Ke.rotation.y=-.85,p.add(Ke);let ti=new C(new ze(.18,.15,.2,12),t.barkDark);ti.position.set(.04,b+.16,.14);let ne=new C(new ze(.075,.065,.02,10),t.paperSnow);ne.position.set(.02,b+.27,.12);let Le=new C(new ze(.036,.03,.065,8),t.crimson);Le.position.set(.12,b+.29,.17);let Ye=new C(new ze(.036,.03,.065,8),t.paperSnow);Ye.position.set(-.04,b+.29,.21),p.add(ti,ne,Le,Ye);for(let at=-3;at<=3;at++){let At=new C(new it(.026,6,6),t.lanternBulb);At.position.set(at*.21,b+.96-Math.cos(at*.45)*.04,-m*.5+.14),p.add(At)}let dt=new Xt(new tn(new nt(v,x,m),24),new Nt({color:10373691,transparent:!0,opacity:.72}));dt.position.y=b+x*.5,dt.visible=!1,p.add(dt),n.push(dt)}else{let J=new C(Ee(v,x,m,.055,2),t.tudorWall);J.position.y=b+x*.5,J.castShadow=!0,J.receiveShadow=!0,p.add(J);let re=new Xt(new tn(new nt(v,x,m),24),new Nt({color:10373691,transparent:!0,opacity:.58}));re.position.y=b+x*.5,re.visible=!1,p.add(re),n.push(re)}for(let J of[-v*.5,v*.5])for(let re of[-m*.5,m*.5]){let Me=new C(Ee(.105,x+.04,.105,.024,2),t.barkDark);Me.position.set(J,b+x*.5,re),p.add(Me)}let M=new C(Ee(v+.06,.072,.08,.02,2),t.barkDark);M.position.set(0,b+x-.04,m*.5+.01);let E=M.clone();E.position.z=-m*.5-.01;let D=new C(Ee(v+.07,.055,m+.07,.018,2),t.barkDark);D.position.set(0,b+.028,0),p.add(M,E,D);for(let J of[-1,1]){let re=new C(Ee(.05,x,.06,.014,1),t.barkDark);re.position.set(J*(v*.5+.015),b+x*.5,0),p.add(re);for(let Me of[-.46,.46]){let ce=new C(Ee(.048,.86,.048,.014,1),t.barkDark);ce.position.set(J*(v*.5+.015),b+x*.54,Me>0?.34:-.34),ce.rotation.x=Me,p.add(ce)}}let k=new C(Ee(.46,.64,.065,.028,2),t.barkDark);k.position.set(0,b+.32,m*.5+.02);let z=new C(Ee(.36,.56,.062,.022,2),t.woodClapboard);z.position.set(0,b+.29,m*.5+.036);let L=new C(new it(.026,8,8),t.goldFoil);L.position.set(.11,b+.28,m*.5+.075);let G=new C(Ee(.56,.055,.22,.018,2),t.shingleRoof);G.position.set(0,b+.66,m*.5+.1),G.rotation.x=.22;let N=new C(Ee(.54,.068,.18,.03,2),t.paperSnow);N.position.set(0,b+.71,m*.5+.09),N.rotation.x=.22;for(let J of[-.22,.22]){let re=new C(Ee(.04,.16,.04,.01,1),t.barkDark);re.position.set(J,b+.59,m*.5+.08),re.rotation.x=-.6,p.add(re)}let Q=new C(new Kt(.095,.03,8,14),t.feltGreen);Q.position.set(0,b+.44,m*.5+.076);let Z=new C(Ee(.085,.05,.03,.012,1),t.crimson);Z.position.set(0,b+.525,m*.5+.084);let K=t.lanternBulb.clone();s.push({mat:K,day:.25,night:2.5});let ue=new C(new it(.044,8,8),K);ue.position.set(.28,b+.56,m*.5+.086),p.add(k,z,L,G,N,Q,Z,ue);let ae=t.windowGlow.clone();s.push({mat:ae,day:.32,night:2.5});let Te=(J,re,Me,ce,Ae=1)=>{let Ne=new Ce;Ne.position.set(J,re,Me),Ne.rotation.y=ce,Ne.scale.setScalar(Ae);let Ve=new C(Ee(.4,.4,.038,.018,2),t.paperSnow),He=new C(new Mt(.3,.3),ae);He.position.z=.021;let qe=new C(Ee(.32,.026,.026,.008,1),t.barkDark);qe.position.z=.026;let Re=new C(Ee(.026,.32,.026,.008,1),t.barkDark);Re.position.z=.026;let be=new C(Ee(.46,.07,.11,.028,2),t.paperSnow);be.position.set(0,-.2,.035);for(let F of[-.23,.23]){let me=new C(Ee(.09,.35,.034,.014,2),t.feltGreen);me.position.set(F,0,.018),Ne.add(me)}Ne.add(Ve,He,qe,Re,be),p.add(Ne)};Te(-.54,b+.56,m*.5+.022,0),Te(.54,b+.56,m*.5+.022,0),Te(v*.5+.022,b+.56,0,Math.PI*.5),Te(-v*.5-.022,b+.56,0,-Math.PI*.5);for(let J=0;J<3;J++){let re=new C(new ze(.048,.048,.28,6),t.barkDark);re.rotation.x=Math.PI*.5,re.position.set(-v*.5-.07,b+.055+(J===2?.07:0),.32+(J===1?.1:J===2?.05:0)),p.add(re)}let De=new Ce;De.position.set(0,b+x,_.interactive?-m*.5:0);let j=new Ce;j.position.set(0,0,_.interactive?m*.5:0);let de=new Qi;de.moveTo(-m*.5,0),de.lineTo(0,.72),de.lineTo(m*.5,0),de.closePath();let w=new es(de,{depth:.08,bevelEnabled:!1});w.rotateY(Math.PI*.5);for(let J of[-1,1]){let re=new C(w,t.tudorWall);re.position.set(J*(v*.5-.04)-.04,0,0),j.add(re);let Me=new C(Ee(.05,.64,.05,.012,1),t.barkDark);Me.position.set(J*(v*.5+.012),.32,0),j.add(Me);let ce=new C(new Mt(.18,.2),ae);ce.position.set(J*(v*.5+.025),.3,0),ce.rotation.y=J>0?Math.PI*.5:-Math.PI*.5,j.add(ce)}if(_.interactive)for(let J=-2;J<=2;J++){let re=new C(Ee(.06,.06,1,.012,1),t.barkDark);re.position.set(J*.38,.38,-.34),re.rotation.x=-.68;let Me=re.clone();Me.position.z=.34,Me.rotation.x=.68,j.add(re,Me)}let A=1.18,U=.7,V=v+.36,Y=new C(Ee(V,.075,A,.022,2),t.shingleRoof);Y.position.set(0,.38,-.44),Y.rotation.x=-U,Y.castShadow=!0,Y.receiveShadow=!0;let oe=new C(Ee(V,.075,A,.022,2),t.shingleRoof);oe.position.set(0,.38,.44),oe.rotation.x=U,oe.castShadow=!0,oe.receiveShadow=!0,j.add(Y,oe);let X=new C(Ee(V+.04,.09,.09,.02,2),t.barkDark);X.position.y=.76,j.add(X);let W=new C(Ee(V+.03,.088,.84,.04,2),t.paperSnow);W.position.set(0,.53,-.37),W.rotation.x=-U,W.castShadow=!0,W.receiveShadow=!0;let I=new C(Ee(V+.03,.088,.84,.04,2),t.paperSnow);I.position.set(0,.53,.37),I.rotation.x=U,I.castShadow=!0,I.receiveShadow=!0;let le=new C(new ze(.085,.085,V+.08,12),t.paperSnow);le.rotation.z=Math.PI*.5,le.position.y=.83,j.add(W,I,le);for(let J=-3;J<=3;J++)for(let re of[-1,1]){let Me=new C(new it(.095,8,6),t.paperSnow);Me.scale.set(1.3,.58,.85),Me.position.set(J*.28,.28+Math.abs(J)%2*.04,re*.61),j.add(Me)}let q=new Ce;q.position.set(0,.44,m*.28);let fe=new C(Ee(.44,.36,.44,.032,2),t.tudorWall),ge=new C(new Mt(.22,.22),ae);ge.position.set(0,0,.226);let Ie=new C(new nt(.23,.02,.02),t.barkDark);Ie.position.set(0,0,.232);let Pe=new C(new nt(.02,.23,.02),t.barkDark);Pe.position.set(0,0,.232);let O=new C(new St(.36,.24,4),t.shingleRoof);O.position.set(0,.28,.02),O.rotation.y=Math.PI*.25;let P=new C(new St(.32,.21,4),t.paperSnow);P.position.set(0,.33,.04),P.rotation.y=Math.PI*.25,q.add(fe,ge,Ie,Pe,O,P),j.add(q);let ee=new C(Ee(.32,.38,.32,.03,2),t.brick);ee.position.set(.52,.56,-.22),ee.castShadow=!0;let he=new C(Ee(.26,.36,.26,.028,2),t.brick);he.position.set(.52,.88,-.22),he.castShadow=!0;let ve=new C(Ee(.34,.075,.34,.024,2),t.stonePlinth);ve.position.set(.52,1.08,-.22);for(let J of[-.06,.06]){let re=new C(new ze(.04,.048,.12,8),t.crimson);re.position.set(.52+J,1.15,-.22),j.add(re)}let $=new C(Ee(.3,.045,.18,.02,2),t.paperSnow);$.position.set(.52,1.12,-.16),j.add(ee,he,ve,$);let Se=new _t;if(Se.position.set(.52,1.22,-.22),j.add(Se),o.push(Se),De.add(j),p.add(De),_.interactive){u=De;let J=new hn(16758100,.15,4.6,1.8);J.position.set(0,b+.72,1.18),p.add(J),r.push({light:J,day:0,night:1.8}),a(p,"cottage")}_.parent.add(p)}),{update(_,g,p){if(u&&(u.rotation.x=-_*.98),f&&y&&d){let v=.85+Math.sin(g*14)*.14+Math.cos(g*21)*.08;f.scale.set(1,v,1),y.scale.set(1,.8+v*.25,1),d.intensity=(.9+p*2.1+_*2.4)*v}}}}function Wf(i,e,t,n,s,r,o,a){let l=new Ce;l.position.set(3.25,.06,2.25);let c=[{x:-.82,z:-.55,rot:.16,red:!0},{x:.72,z:-.62,rot:-.16,red:!1},{x:-.78,z:.65,rot:2.9,red:!1},{x:.8,z:.58,rot:-2.75,red:!0}],h=[];c.forEach((g,p)=>{let v=new Ce;v.position.set(g.x,0,g.z),v.rotation.y=g.rot,o(v,`market-stall-${p}`,"market",["terrain"],.05),Jn(v,e,1.56,1,.008,a);let x=new C(Ee(1.18,.44,.58,.036,2),e.woodClapboard);x.position.y=.22,x.castShadow=!0,x.receiveShadow=!0;let m=new C(Ee(1.26,.065,.66,.025,2),e.kraft);m.position.y=.46;let b=new C(Ee(1.1,.52,.05,.014,1),e.woodClapboard);b.position.set(0,.72,-.25),v.add(x,m,b);for(let ue of[.64,.84]){let ae=new C(Ee(1.04,.038,.14,.012,1),e.barkDark);ae.position.set(0,ue,-.18),v.add(ae);for(let Te=-1;Te<=1;Te++){let De=ue>.7?new C(new ze(.044,.044,.1,8),Te===0?e.goldFoil:Te<0?e.crimson:e.feltGreen):new C(Ee(.11,.1,.1,.018,1),Te===0?e.crimson:Te<0?e.kraft:e.feltGreen);De.position.set(Te*.28,ue+.07,-.18),v.add(De)}}let S=Ee(.065,.98,.065,.018,2);for(let[ue,ae]of[[-.53,-.24],[.53,-.24],[-.53,.24],[.53,.24]]){let Te=new C(S,e.barkDark);Te.position.set(ue,.49,ae),v.add(Te)}for(let ue of[-.53,.53]){let ae=new C(Ee(.05,.05,.54,.012,1),e.barkDark);ae.position.set(ue,.96,0),v.add(ae)}let T=g.red?e.awningTri:e.awningGreen,R=new C(Ee(1.36,.08,.58,.032,2),T);R.position.set(0,1.07,.22),R.rotation.x=.42,R.castShadow=!0;let M=new C(Ee(1.36,.08,.54,.032,2),T);M.position.set(0,1.07,-.2),M.rotation.x=-.42,M.castShadow=!0;let E=new C(Ee(1.38,.068,.085,.024,2),e.paperSnow);E.position.set(0,1.19,.01);let D=new C(Ee(.56,.062,.28,.028,2),e.paperSnow);D.position.set(-.34,1.13,-.14),D.rotation.x=-.42,v.add(R,M,E,D);for(let ue=-3;ue<=3;ue++){let ae=new C(new ze(.09,.09,.038,10),ue%2===0?g.red?e.crimson:e.feltGreen:e.paperSnow);ae.rotation.x=Math.PI*.5,ae.position.set(ue*.18,.91,.46),v.add(ae)}for(let ue of[-.14,.14]){let ae=new C(new nt(.028,.14,.028),e.barkDark);ae.position.set(ue,1.22,.04),v.add(ae)}let k=new C(Ee(.42,.17,.038,.014,2),e.marketSign);k.position.set(0,1.3,.04),v.add(k);let z=new C(Ee(.16,.15,.15,.022,1),e.crimson);z.position.set(-.34,.565,.02);let L=new C(Ee(.175,.165,.032,.008,1),e.goldFoil);z.add(L);let G=new C(Ee(.15,.13,.15,.02,1),e.goldFoil);G.position.set(-.08,.555,.05);let N=new C(new ze(.052,.042,.1,8),e.paperSnow);N.position.set(.22,.54,.02);let Q=new C(new ze(.052,.042,.1,8),e.crimson);Q.position.set(.38,.54,-.02),v.add(z,G,N,Q);let Z=new C(Ee(1.16,.095,.085,.038,2),e.feltGreen);Z.position.set(0,.34,.31);for(let ue of[-.38,-.18,0,.18,.38]){let ae=new C(new it(.03,6,6),Math.abs(ue)===.18?e.lanternBulb:e.crimson);ae.position.set(ue,.34,.355),v.add(ae)}v.add(Z);for(let ue=-2;ue<=2;ue++){let ae=new We({color:16770208,emissive:16757575,emissiveIntensity:.7,roughness:.3});h.push(ae),n.push({mat:ae,day:.22,night:2.3});let Te=new C(new it(.04,6,6),ae);Te.position.set(ue*.24,.87,.44),v.add(Te)}let K=new Xt(new tn(x.geometry,24),new Nt({color:10373691,transparent:!0,opacity:.65}));K.visible=!1,x.add(K),t.push(K),l.add(v)});let u=[10373691,14262347,4024915,16117739],d=(g,p,v)=>{let x=new Dn([g,p,v]);l.add(new Fn(new ot().setFromPoints(x.getPoints(16)),new Nt({color:7096368})));for(let m=1;m<=5;m++){let b=x.getPoint(m/6),S=new C(new St(.068,.14,3),new We({color:u[m%u.length],roughness:.85}));S.position.set(b.x,b.y-.06,b.z),S.rotation.z=Math.PI,l.add(S)}};d(new B(-1.18,1,-.45),new B(-.26,.78,-.3),new B(.58,1,-.7)),d(new B(-.7,1,.82),new B(.24,.78,.56),new B(1.16,1,.54));let f=[];[[-.12,.08,10373691],[.28,.24,4024915],[-1.45,.35,14262347],[.92,-.05,2307142],[.06,-.52,10373691],[-.22,.62,4024915]].forEach(([g,p,v],x)=>{let m=Vh(e,v,!1);m.root.position.set(g,0,p),m.root.rotation.y=x*1.05,l.add(m.root),f.push(m)});let _=new hn(16758876,0,5.2,1.7);return _.position.set(0,1.32,0),l.add(_),s.push({light:_,day:0,night:2.3}),r(l,"market"),i.add(l),{woodPoles:[],update(g,p,v){f.forEach((x,m)=>{let b=v?.16:.04,S=v?9.5:2.1;x.root.rotation.z=Math.sin(g*S+m*1.4)*b,x.root.position.y=v?Math.abs(Math.sin(g*8+m))*.09:0}),v?h.forEach((x,m)=>{x.emissiveIntensity=1.6+Math.sin(g*16+m*.8)*1.1}):h.forEach(x=>{x.emissiveIntensity=ke(.25,2.3,p)})}}}function Xf(i,e,t,n,s,r){let o=new Ce;o.position.set(-4.15,.12,-4.08),o.scale.setScalar(.65),s(o,"carousel","carousel",["terrain"],.08),Jn(o,e,3,3,.008,r);let a=new C(new ze(1.26,1.34,.18,8),e.woodClapboard);a.position.y=.09,a.castShadow=!0,a.receiveShadow=!0;let l=new C(new ze(1.16,1.2,.12,8),e.goldFoil);l.position.y=.22,o.add(a,l);let c=new Ce;c.position.y=.28,o.add(c);let h=new C(new ze(.14,.18,1.56,8),e.goldFoil);h.position.y=.78,c.add(h);let u=new C(new ze(1.27,1.27,.28,8,1,!0),e.carouselFrieze);u.position.y=1.46,c.add(u);let d=new C(new Kt(1.29,.042,8,8),e.goldFoil);d.rotation.x=Math.PI*.5,d.rotation.z=Math.PI/8,d.position.y=1.6;let f=d.clone();f.position.y=1.32,c.add(d,f);let y=new C(new St(1.36,.82,8),e.awningTri);y.position.y=2.02,y.castShadow=!0,c.add(y);let _=new C(new it(.13,10,10),e.goldFoil);_.position.y=2.48;let g=new C(new St(.055,.18,8),e.goldFoil);g.position.y=2.62,c.add(_,g);let p=new Xt(new tn(y.geometry,20),new Nt({color:10373691,transparent:!0,opacity:.65}));p.visible=!1,y.add(p),t.push(p);let v=[];for(let m=0;m<16;m++){let b=m/16*Math.PI*2,S=new We({color:16773058,emissive:16758860,emissiveIntensity:.85});v.push(S);let T=new C(new it(.048,6,6),S);T.position.set(Math.cos(b)*1.29,1.32,Math.sin(b)*1.29);let R=new C(new it(.04,6,6),S);R.position.set(Math.cos(b)*1.2,.01,Math.sin(b)*1.2),c.add(T,R)}let x=[];for(let m=0;m<6;m++){let b=m/6*Math.PI*2,S=.82,T=new C(new ze(.022,.022,1.36,6),e.brass);T.position.set(Math.cos(b)*S,.68,Math.sin(b)*S),c.add(T);let R=new Ce,M=m%2===0?e.paperSnow:e.kraft,E=new C(Ee(.15,.17,.38,.06,2),M),D=new C(Ee(.12,.22,.13,.045,2),M);D.position.set(0,.14,.14),D.rotation.x=.35;let k=new C(Ee(.11,.12,.19,.045,2),M);k.position.set(0,.23,.23),k.rotation.x=.2;let z=new C(Ee(.05,.16,.06,.02,2),e.goldFoil);z.position.set(0,.19,.09);let L=new C(Ee(.05,.14,.05,.02,2),e.goldFoil);L.position.set(0,.02,-.2),L.rotation.x=.4;let G=new C(Ee(.175,.072,.175,.03,2),m%2===0?e.crimson:e.feltGreen);G.position.y=.1;let N=Ee(.045,.18,.048,.018,2);for(let[Q,Z,K]of[[-.04,.12,-.45],[.04,.12,-.25],[-.04,-.12,.45],[.04,-.12,.25]]){let ue=new C(N,M);ue.position.set(Q,-.12,Z),ue.rotation.x=K,R.add(ue)}R.add(E,D,k,z,L,G),R.position.set(Math.cos(b)*S,.44,Math.sin(b)*S),R.rotation.y=-b,c.add(R),x.push({group:R,phase:m*1.05})}return n(o,"carousel"),i.add(o),{update(m,b,S,T){c.rotation.y=m,x.forEach(R=>{R.group.position.y=.44+Math.sin(m*2.5+R.phase)*.16}),v.forEach((R,M)=>{let E=T?(Math.sin(b*18+M*.9)*.5+.5)*2.2:0;R.emissiveIntensity=ke(.32,2.2,S)+E})}}}function Yf(i,e,t,n,s,r){let o=new Ce;o.position.set(6.55,.02,-3.95),o.rotation.y=-.65,o.scale.setScalar(.76),s(o,"windmill","windmill",["terrain"],.08),Jn(o,e,1.85,1.85,.008,r);let a=new C(new ze(.62,.72,.24,8),e.stonePlinth);a.position.y=.12;let l=new C(new ze(.36,.58,1.85,8),e.woodClapboard);l.position.y=1.12,l.castShadow=!0,l.receiveShadow=!0;for(let b=0;b<8;b++){let S=b/8*Math.PI*2+Math.PI/8,T=new C(new nt(.045,1.86,.045),e.barkDark);T.position.set(Math.cos(S)*.47,1.12,Math.sin(S)*.47),T.rotation.y=-S,T.rotation.z=Math.cos(S)*.115,T.rotation.x=-Math.sin(S)*.115,o.add(T)}let c=new C(new St(.46,.62,8),e.shingleRoof);c.position.y=2.34,c.castShadow=!0;let h=new C(new it(.06,8,8),e.brass);h.position.y=2.66;let u=new C(new Mt(.24,.28),e.windowGlow);u.position.set(0,1.48,.43);let d=new C(Ee(.28,.32,.03,.01,1),e.barkDark);d.position.set(0,1.48,.41);let f=new C(Ee(.32,.5,.055,.024,2),e.barkDark);f.position.set(0,.46,.55);let y=new C(Ee(.24,.42,.06,.02,2),e.woodClapboard);y.position.set(0,.43,.56);let _=new C(new it(.024,6,6),e.goldFoil);_.position.set(.07,.41,.6),o.add(a,l,c,h,d,u,f,y,_);let g=new C(new ze(.62,.6,.055,8),e.barkDark);g.position.y=1.04;let p=new C(new Kt(.58,.022,6,8),e.barkDark);p.rotation.x=Math.PI*.5,p.rotation.z=Math.PI/8,p.position.y=1.24,o.add(g,p);for(let b=0;b<8;b++){let S=b/8*Math.PI*2+Math.PI/8,T=new C(new ze(.018,.018,.22,6),e.barkDark);T.position.set(Math.cos(S)*.57,1.14,Math.sin(S)*.57);let R=new C(Ee(.04,.14,.12,.01,1),e.barkDark);R.position.set(Math.cos(S)*.5,.96,Math.sin(S)*.5),R.rotation.y=-S+Math.PI*.5,R.rotation.x=.45,o.add(T,R)}let v=new Xt(new tn(l.geometry,24),new Nt({color:10373691,transparent:!0,opacity:.6}));v.visible=!1,l.add(v),t.push(v);let x=new Ce;x.position.set(0,1.84,.44);let m=new C(new ze(.105,.105,.2,10),e.barkDark);m.rotation.x=Math.PI*.5,x.add(m);for(let b=0;b<4;b++){let S=new Ce;S.rotation.z=b*Math.PI/2;let T=new C(new nt(.055,1.04,.036),e.barkDark);T.position.y=.55;let R=new C(new nt(.022,.78,.024),e.barkDark);R.position.set(.27,.62,.015);let M=new C(new nt(.016,.78,.02),e.woodClapboard);M.position.set(.14,.62,.015),S.add(T,R,M);for(let D=0;D<6;D++){let k=new C(new nt(.26,.018,.024),e.barkDark);k.position.set(.145,.25+D*.145,.018),S.add(k)}let E=new C(new Mt(.24,.76),new We({color:16117739,roughness:.9,side:vt,transparent:!0,opacity:.42}));E.position.set(.145,.62,.008),S.add(E),x.add(S)}return o.add(x),n(o,"carousel"),i.add(o),{root:o,update(b){x.rotation.z=-b}}}function qf(i,e,t,n,s,r,o,a,l,c,h,u){let d=new Ce;d.position.set(0,0,-.35),h(d,"plaza-left","plaza",["terrain","tree-center"],.06);let f=new Ce;f.position.set(0,0,-.35),h(f,"plaza-right","plaza",["terrain","tree-center"],.06);let y=new C(new ze(1.7,1.8,.12,18,1,!1,Math.PI,Math.PI),n.plazaTile);y.position.y=.06,y.receiveShadow=!0;let _=new C(new ze(1.16,1.24,.15,18,1,!1,Math.PI,Math.PI),n.paperSnow);_.position.y=.075,_.receiveShadow=!0,d.add(y,_);let g=new C(new ze(1.7,1.8,.12,18,1,!1,0,Math.PI),n.plazaTile);g.position.y=.06,g.receiveShadow=!0;let p=new C(new ze(1.16,1.24,.15,18,1,!1,0,Math.PI),n.paperSnow);p.position.y=.075,p.receiveShadow=!0,f.add(g,p);for(let $ of[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75]){let Se=Math.cos($)*1.76,J=Math.sin($)*1.76,re=new C(Ee(.46,.065,.16,.016,1),n.stonePlinth);re.position.set(Se,.035,J),re.rotation.y=-$+Math.PI*.5,(Se<0?d:f).add(re)}for(let $ of[-1,1]){let Se=$<0?d:f,J=xo(n);J.position.set($*1.42,.12,.42),J.rotation.y=$>0?-Math.PI*.6:Math.PI*.6,Se.add(J);let re=sl(n,o,l);re.position.set($*1.38,.12,-.78),Se.add(re)}let v=[n.crimson,n.goldFoil,n.feltGreen,n.kraft,n.twilightBlue];for(let $=0;$<12;$++){let Se=$/12*Math.PI*2+.18,J=Math.cos(Se)*(.78+$%2*.18),re=Math.sin(Se)*(.78+$%2*.18),Me=Math.abs(J)<.22?J>=0?.26:-.26:J,ce=.22+$%3*.05,Ae=.18+($+1)%3*.07,Ne=new C(Ee(ce,Ae,ce,.028,2),v[$%v.length]);Ne.position.set(Me,Ae*.5+.14,re),Ne.rotation.y=Se*.65,Ne.castShadow=!0;let Ve=new C(Ee(ce+.02,Ae+.02,.04,.01,1),n.goldFoil),He=new C(Ee(.04,Ae+.02,ce+.02,.01,1),n.goldFoil),qe=new C(new Kt(.04,.014,6,10),n.goldFoil);qe.position.set(-.036,Ae*.5+.028,0);let Re=qe.clone();Re.position.x=.036,Ne.add(Ve,He,qe,Re),(Me<0?d:f).add(Ne)}e.add(d),t.add(f);let x=new Ce;x.position.set(0,.16,-.35),h(x,"tree-center","tree",["plaza","terrain"],.1);let m=new Ce;x.add(m);let b=new C(new ze(.24,.36,.68,10),n.barkDark);b.position.y=.34,b.castShadow=!0,m.add(b);let S=n.feltGreen.clone(),T=n.feltGreenLight.clone(),R=S.color.clone(),M=T.color.clone(),E=[{r:1.48,h:.96,y:1.02,mat:S},{r:1.3,h:.9,y:1.54,mat:T},{r:1.12,h:.85,y:2.04,mat:S},{r:.94,h:.8,y:2.52,mat:T},{r:.76,h:.74,y:2.98,mat:S},{r:.58,h:.68,y:3.4,mat:T},{r:.39,h:.6,y:3.78,mat:S}],D=[],k=n.paperSnow.clone();E.forEach(($,Se)=>{let J=os($.r,$.h,14,.74),re=new C(J,$.mat);re.position.y=$.y,re.rotation.y=Se*.22,re.castShadow=!0,re.receiveShadow=!0,m.add(re);let Me=new C(os($.r+.032,.155,14,.77),k);Me.position.y=$.y-$.h*.45,Me.rotation.y=Se*.22,m.add(Me),(Se===1||Se===2)&&D.push(re,Me);let ce=new Xt(new tn(J,16),new Nt({color:10373691,transparent:!0,opacity:.7}));ce.visible=!1,re.add(ce),r.push(ce)});let z=.96,L=2.08,G=[],N=220,Q=new it(.033,7,7),Z=new Pn(Q,n.goldFoil,N),K=new _t;for(let $=0;$<N;$++){let Se=$/(N-1),J=Se*Math.PI*13,re=.68+Se*3.16+Math.sin(J*3.2)*.05,Me=ke(1.48,.28,Se)+.048,ce=Math.cos(J)*Me,Ae=Math.sin(J)*Me,Ne=ke(1.12,.72,Se);K.position.set(ce,re,Ae),K.scale.setScalar(Ne),K.updateMatrix(),Z.setMatrixAt($,K.matrix),re>=z&&re<=L&&G.push({inst:Z,index:$,x:ce,y:re,z:Ae,baseScale:Ne})}Z.instanceMatrix.needsUpdate=!0,m.add(Z);let ue=[16766574,16774088,16760402,16743778],ae=ue.map(($,Se)=>{let J=new We({color:$,emissive:$,emissiveIntensity:1.05,roughness:.18});return a.push({mat:J,phase:Se*1.4}),J}),Te=new it(.048,7,6),De=[[],[],[],[]],j=[];for(let $=0;$<108;$++){let Se=$/107,J=$%2===0?0:Math.PI,re=Se*Math.PI*13.5+J+.35,Me=.66+Se*3.22+Math.sin(Se*Math.PI*14)*.04,ce=ke(1.48,.25,Se)+.036,Ae=$%ue.length,Ne=Math.cos(re)*ce,Ve=Math.sin(re)*ce;if(De[Ae].push([Ne,Me,Ve]),$%5===0){let He=new Yn({map:s,color:ue[Ae],transparent:!0,opacity:.26,blending:Zt,depthWrite:!1}),qe=new hi(He);qe.scale.set(.38,.38,1),qe.position.set(Ne,Me,Ve),u(qe),m.add(qe),j.push({mat:He,phase:$*.48,inWaist:Me>=z&&Me<=L})}}De.forEach(($,Se)=>{let J=new Pn(Te,ae[Se],$.length);$.forEach(([re,Me,ce],Ae)=>{K.position.set(re,Me,ce),K.scale.setScalar(1),K.updateMatrix(),J.setMatrixAt(Ae,K.matrix),Me>=z&&Me<=L&&G.push({inst:J,index:Ae,x:re,y:Me,z:ce,baseScale:1})}),J.instanceMatrix.needsUpdate=!0,m.add(J)});let de=new it(.092,9,8),w=new ze(.03,.03,.036,6),A=new We({color:15135487,roughness:.22,metalness:.35}),U=new Pn(de,n.crimson,12),V=new Pn(de,n.goldFoil,12),Y=new Pn(de,A,6),oe=new Pn(w,n.brass,30),X=0,W=0,I=0;for(let $=0;$<30;$++){let Se=($+.35)/30,J=$*2.39996,re=.78+Se*2.86,Me=ke(1.42,.38,Se),ce=Math.cos(J)*Me,Ae=Math.sin(J)*Me,Ne=$%5,Ve,He;Ne===0||Ne===2?(Ve=U,He=X++):Ne===1||Ne===3?(Ve=V,He=W++):(Ve=Y,He=I++);let qe=ke(1.06,.78,Se);K.position.set(ce,re,Ae),K.scale.setScalar(qe),K.updateMatrix(),Ve.setMatrixAt(He,K.matrix),K.position.set(ce,re+.095*qe,Ae),K.updateMatrix(),oe.setMatrixAt($,K.matrix),re>=z&&re<=L&&(G.push({inst:Ve,index:He,x:ce,y:re,z:Ae,baseScale:qe}),G.push({inst:oe,index:$,x:ce,y:re+.095*qe,z:Ae,baseScale:qe}))}U.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0,oe.instanceMatrix.needsUpdate=!0,m.add(U,V,Y,oe);let le=new C(new St(.26,.28,10),n.paperSnow);le.position.y=4.02;let q=new C(Gf(.42,.18,.13),n.goldFoil),fe=new C(Gf(.28,.11,.18),n.goldFoil);fe.rotation.z=Math.PI/5;let ge=new Ce;ge.position.y=4.38,ge.add(q,fe),m.add(le,ge);let Ie=new hn(16764782,.25,9,1.45);Ie.position.set(0,4.3,0),x.add(Ie),l.push({light:Ie,day:.25,night:3.4,zodMult:.56});let Pe=new hn(16758876,.15,7.6,1.5);Pe.position.set(0,2.2,1.4),x.add(Pe),l.push({light:Pe,day:.08,night:2.5,zodMult:.26}),c(x,"tree"),c(d,"tree"),c(f,"tree"),i.add(x);let O=0,P=1,ee=-1,he=new Set;return{treeWrap:x,treeSpinGroup:m,starGroup:ge,topSnowCap:le,waistTier:D,treeTrimMat:k,treeGreenDarkMat:S,treeGreenLightMat:T,baseGreenDarkColor:R,baseGreenLightColor:M,leftPlazaGroup:d,rightPlazaGroup:f,setWaistClearance:$=>{let Se=Math.max(0,Math.min(1,$));if(!(Math.abs(Se-ee)<.002)){ee=Se,P=Math.max(0,Math.min(1,1-Se*1.25)),he.clear();for(let J of G)K.position.set(J.x,J.y,J.z),K.scale.setScalar(J.baseScale*P),K.updateMatrix(),J.inst.setMatrixAt(J.index,K.matrix),he.add(J.inst);he.forEach(J=>{J.instanceMatrix.needsUpdate=!0})}},update($,Se,J,re,Me){O+=$*(.04+re*.85),m.rotation.y=Me?O:Math.sin(Se*.3)*.04,ge.rotation.y=Se*(Me?2.8:.72),a.forEach(({mat:ce,phase:Ae})=>{let Ne=Math.sin(Se*(Me?9:3.2)+Ae)*.5+.5;ce.emissiveIntensity=ke(.35,2.3,J)+Ne*(Me?1.8:.65)}),j.forEach(({mat:ce,phase:Ae,inWaist:Ne})=>{let Ve=Math.sin(Se*(Me?9:3.2)+Ae)*.5+.5,He=ke(.06,.55,J)*(.65+.45*Ve)+(Me?.25:0);ce.opacity=Ne?He*P:He})}}}function $f(i,e,t,n,s,r,o,a,l,c,h){let u=new Ce;u.scale.setScalar(1.22),l(u,"train-engine","train",["terrain","plaza","pond-base"],.04);let d=new C(Ee(.48,.13,1.12,.032,2),n.metalDark);d.position.y=.2,d.castShadow=!0;for(let A of[-.26,.26]){let U=new C(new ze(.075,.075,.26,10),n.brass);U.rotation.x=Math.PI*.5,U.position.set(A,.18,.36),u.add(U)}u.add(d);let f=new C(new ze(.21,.21,.66,16),n.crimson);f.rotation.x=Math.PI*.5,f.position.set(0,.44,.2),f.castShadow=!0;let y=new C(new ze(.215,.215,.18,16),n.feltGreen);y.rotation.x=Math.PI*.5,y.position.set(0,.44,.49);let _=new C(new Kt(.068,.014,6,12),n.brass);_.position.set(0,.44,.585);let g=new C(new ze(.032,.032,.03,8),n.goldFoil);g.rotation.x=Math.PI*.5,g.position.set(0,.44,.59),u.add(f,y,_,g);for(let A of[-.06,.1,.28,.44]){let U=new C(new Kt(.215,.016,6,16),n.brass);U.position.set(0,.44,A),u.add(U)}for(let A of[-.23,.23]){let U=new C(new ze(.012,.012,.58,6),n.brass);U.rotation.x=Math.PI*.5,U.position.set(A,.5,.2),u.add(U)}let p=new C(new it(.098,10,10),n.goldFoil);p.scale.set(1,1.15,1),p.position.set(0,.65,.06);let v=new C(new it(.082,10,10),n.brass);v.position.set(0,.63,.26);let x=new C(new ze(.018,.018,.12,6),n.goldFoil);x.position.set(.08,.68,-.02),u.add(p,v,x);let m=new C(Ee(.5,.54,.42,.05,2),n.coachSideRed);m.position.set(0,.54,-.3),m.castShadow=!0;let b=new C(Ee(.58,.075,.52,.032,2),n.goldFoil);b.position.set(0,.83,-.3);for(let A of[-.255,.255]){let U=new C(new Mt(.22,.2),n.windowGlow);U.position.set(A,.58,-.3),U.rotation.y=A>0?Math.PI*.5:-Math.PI*.5,u.add(U)}u.add(m,b);let S=new C(new ze(.115,.06,.36,12),n.feltGreen);S.position.set(0,.74,.43);let T=new C(new Kt(.115,.02,6,12),n.brass);T.rotation.x=Math.PI*.5,T.position.set(0,.91,.43),u.add(S,T);let R=new _t;R.position.set(0,.96,.43),u.add(R);let M=new C(Ee(.08,.08,.1,.015,1),n.brass);M.position.set(0,.62,.58);let E=new C(Ee(.12,.12,.11,.025,2),n.goldFoil);E.position.set(0,.66,.58);let D=new C(new it(.058,10,10),n.lanternBulb);D.position.set(0,.66,.635);let k=new hn(16765562,.2,4.2,1.8);k.position.set(0,.56,1);let z=new C(new St(.55,1.85,16,1,!0),n.headlampBeam);z.rotation.x=-Math.PI*.5,z.position.set(0,.46,1.48),c(z),u.add(M,E,D,k,z),o.push({light:k,day:0,night:2.5});let L=new C(Ee(.46,.04,.05,.01,1),n.crimson);L.position.set(0,.18,.57),u.add(L);for(let A=-3;A<=3;A++){let U=new C(new nt(.026,.22,.028),n.crimson);U.position.set(A*.064,.11,.64-Math.abs(A)*.018),U.rotation.x=-.52,U.rotation.y=A*.12,u.add(U)}let G=[],N=[],Q=(A,U)=>{let V=new Ce,Y=new C(new Kt(A,.022,6,16),n.goldFoil);Y.rotation.y=Math.PI*.5;let oe=new C(new ze(A*.34,A*.34,U,10),n.crimson);oe.rotation.z=Math.PI*.5,V.add(Y,oe);for(let X=0;X<6;X++){let W=new C(new nt(U*.65,A*1.85,.016),n.goldFoil);W.rotation.x=X/6*Math.PI,V.add(W)}return V};for(let A of[-.27,.27]){for(let V of[-.32,.04,.36]){let Y=Q(.122,.048);Y.position.set(A,.14,V),u.add(Y),G.push(Y)}let U=new C(Ee(.028,.038,.72,.008,1),n.paperSnow);U.position.set(A+(A>0?.035:-.035),.14,.02),u.add(U),N.push(U)}let Z=new Xt(new tn(m.geometry,24),new Nt({color:10373691,transparent:!0,opacity:.7}));Z.visible=!1,m.add(Z),s.push(Z),a(u,"train");let K=new Ce;K.scale.setScalar(1.22),l(K,"train-tender","train",["terrain","plaza","pond-base"],.04);let ue=new C(Ee(.46,.12,.66,.032,2),n.metalDark);ue.position.y=.18;let ae=new C(Ee(.48,.34,.62,.048,2),n.coachSideGreen);ae.position.y=.38,ae.castShadow=!0;let Te=new C(Ee(.51,.038,.65,.014,1),n.goldFoil);Te.position.y=.55;for(let A=0;A<8;A++){let U=new C(new xi(.082,0),n.coal);U.scale.set(1.12,.68,1.08),U.position.set((A%4-1.5)*.08,.54+A%2*.028,(Math.floor(A/4)-.5)*.18),K.add(U)}for(let A of[-.18,.18])for(let U of[-.25,.25]){let V=Q(.095,.04);V.position.set(U,.12,A),K.add(V)}K.add(ue,ae,Te),a(K,"train");let De=[0,1].map(A=>{let U=new Ce;U.scale.setScalar(1.22),l(U,`train-car-${A}`,"train",["terrain","plaza","pond-base"],.04);let V=new C(Ee(.46,.12,.96,.032,2),n.metalDark);V.position.y=.18;let Y=new C(Ee(.48,.44,.92,.048,2),A===0?n.coachSideRed:n.coachSideGreen);Y.position.y=.46,Y.castShadow=!0;let oe=new C(Ee(.54,.072,.98,.032,2),n.paperSnow);oe.position.y=.7;let X=new C(Ee(.28,.1,.74,.036,2),n.goldFoil);X.position.y=.76;for(let W of[-.22,.22]){let I=new C(new ze(.038,.038,.06,8),n.brass);I.position.set(0,.83,W),U.add(I)}for(let W of[-.47,.47]){let I=new C(new nt(.38,.022,.022),n.brass);I.position.set(0,.34,W),U.add(I);for(let le of[-.18,.18]){let q=new C(new nt(.02,.14,.02),n.brass);q.position.set(le,.28,W),U.add(q)}}for(let W of[-.3,-.1,.1,.3])for(let I of[-.244,.244]){let le=new C(Ee(.018,.22,.165,.008,1),n.goldFoil);le.position.set(I,.48,W);let q=new C(new Mt(.135,.175),n.windowGlow);q.position.set(I+(I>0?.011:-.011),.48,W),q.rotation.y=I>0?Math.PI*.5:-Math.PI*.5,U.add(le,q)}for(let W of[-.28,.28])for(let I of[-.25,.25]){let le=Q(.095,.04);le.position.set(I,.12,W),U.add(le)}return U.add(V,Y,oe,X),a(U,"train"),U}),j=[{obj:u,offset:0},{obj:K,offset:.96},{obj:De[0],offset:2.02},{obj:De[1],offset:3.3}];j.forEach(A=>t.add(A.obj));let de=new B,w=r.getLength();return{chimneyAnchor:R,currentPos:de,update(A,U,V,Y,oe,X,W=0){n.headlampBeam.opacity=Y?ke(0,.2,W):0,j.forEach((le,q)=>{let fe=((A-le.offset/w)%1+1)%1,ge=r.getPointAt(fe),Ie=r.getTangentAt(fe),Pe=Y?X>.05?ge.x<0?e:t:i:ge.x<0?e:t;le.obj.parent!==Pe&&Pe.add(le.obj);let O=!Y&&Math.abs(ge.x)<.98;le.obj.visible=oe>35&&!O;let P=Pe===i?ge.y+.02+X*h[4].offsetY:ge.y+.02;le.obj.position.set(ge.x,P,ge.z),le.obj.rotation.set(0,Math.atan2(Ie.x,Ie.z),0),q===0&&de.set(ge.x,P,ge.z)});let I=U*5.2*V;G.forEach(le=>le.rotation.x=I),N.forEach(le=>{le.position.y=.14+Math.sin(I)*.045,le.position.z=.02+Math.cos(I)*.05})}}}function Wh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ot,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let y=0;y<f.count;++y)u.push(f.getX(y)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Zf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let y=Zf(f);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(y)}}return l}function Zf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new yt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let y=0;y<t;y++){let _=h.getComponent(d,y);a.setComponent(d+u,y,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Xh(i,e){if(e===gf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===go||e===$a){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===go)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Cr=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);o=ss.resolveURL(c,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new vr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ep){try{o[xt.KHR_BINARY_GLTF]=new fu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new vu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case xt.KHR_MATERIALS_UNLIT:o[u]=new Kh;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new pu(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[u]=new mu;break;case xt.KHR_MESH_QUANTIZATION:o[u]=new gu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function kv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zh=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Rs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new hn(h),c.distance=u;break;case"spot":c=new Mr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Kh=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Et}extendParams(e,t,n){let s=[];e.color=new xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(a,a)}return Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},eu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(a[0],a[1],a[2],dn),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ru=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Vt)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},cu=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hu=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},uu=class{constructor(e){this.name=xt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},du=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let y of u){let _=new st,g=new B,p=new An,v=new B(1,1,1),x=new Pn(y.geometry,y.material,d);for(let m=0;m<d;m++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,m),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,m),l.SCALE&&v.fromBufferAttribute(l.SCALE,m),x.setMatrixAt(m,_.compose(g,p,v));for(let m in l)if(m==="_COLOR_0"){let b=l[m];x.instanceColor=new ws(b.array,b.itemSize,b.normalized)}else m!=="TRANSLATION"&&m!=="ROTATION"&&m!=="SCALE"&&y.geometry.setAttribute(m,l[m]);_t.prototype.copy.call(x,y),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ep="glTF",vo=12,Kf={JSON:1313821514,BIN:5130562},fu=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-vo,r=new DataView(e,vo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Kf.JSON){let c=new Uint8Array(e,vo+o,a);this.content=n.decode(c)}else if(l===Kf.BIN){let c=vo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=_u[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=_u[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ar[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let y in f.attributes){let _=f.attributes[y],g=l[y];g!==void 0&&(_.normalized=g)}u(f)},a,c,dn,d)})})}},mu=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},gu=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},rl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,y=e*c,_=y-c,g=-2*f+3*d,p=f-d,v=1-g,x=p-d+u;for(let m=0;m!==a;m++){let b=o[_+m+a],S=o[_+m+l]*h,T=o[y+m+a],R=o[y+m]*h;r[m]=v*b+x*S+g*T+p*R}return r}},zv=new An,yu=class extends rl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return zv.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jf={9728:xn,9729:qt,9984:wh,9985:qr,9986:Qs,9987:ci},Jf={33071:li,33648:eo,10497:yi},Yh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gv={CUBICSPLINE:void 0,LINEAR:fr,STEP:dr},qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new We({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function Is(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Wv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Xv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yv(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$h(t.attributes):e=i.indices+":"+$h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+$h(i.targets[n]);return e}function $h(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $v=new st,vu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new kv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new za(this.options.manager):this.textureLoader=new Va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Is(r,a,s),ki(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ss.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Yh[s.type],a=Ar[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new yt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Yh[s.type],c=Ar[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,y=s.normalized===!0,_,g;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(v);x||(_=new c(a,p*f,s.count*f/h),x=new yr(_,f/h),t.cache.add(v,x)),g=new bs(x,l,d%f/h,y)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),g=new yt(_,l,y);if(s.sparse!==void 0){let p=Yh.SCALAR,v=Ar[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,m=s.sparse.values.byteOffset||0,b=new v(o[1],x,s.sparse.count*p),S=new c(o[2],m,s.sparse.count*l);a!==null&&(g=new yt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,R=b.length;T<R;T++){let M=b[T];if(g.setX(M,S[T*l]),l>=2&&g.setY(M,S[T*l+1]),l>=3&&g.setZ(M,S[T*l+2]),l>=4&&g.setW(M,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=y}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=jf[d.magFilter]||qt,h.minFilter=jf[d.minFilter]||ci,h.wrapS=Jf[d.wrapS]||yi,h.wrapT=Jf[d.wrapT]||yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==xn&&h.minFilter!==qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let y=d;t.isImageBitmapLoader===!0&&(y=function(_){let g=new cn(_);g.needsUpdate=!0,d(g)}),t.load(ss.resolveURL(u,r.path),y,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ki(u,o),u.userData.mimeType=o.mimeType||qv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new In,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Nt,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return We}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[xt.KHR_MATERIALS_UNLIT]){let u=s[xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],dn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vt);let h=r.alphaMode||qh.OPAQUE;if(h===qh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Et&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new we(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Et&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Et){let u=r.emissiveFactor;a.emissive=new xe().setRGB(u[0],u[1],u[2],dn)}return r.emissiveTexture!==void 0&&o!==Et&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ki(u,r),t.associations.set(u,{materials:e}),r.extensions&&Is(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Qf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Yv(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Qf(new ot,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Vv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,y=h.length;f<y;f++){let _=h[f],g=o[f],p,v=c[f];if(g.mode===Qn.TRIANGLES||g.mode===Qn.TRIANGLE_STRIP||g.mode===Qn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ba(_,v):new C(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Qn.TRIANGLE_STRIP?p.geometry=Xh(p.geometry,$a):g.mode===Qn.TRIANGLE_FAN&&(p.geometry=Xh(p.geometry,go));else if(g.mode===Qn.LINES)p=new Xt(_,v);else if(g.mode===Qn.LINE_STRIP)p=new Fn(_,v);else if(g.mode===Qn.LINE_LOOP)p=new Ra(_,v);else if(g.mode===Qn.POINTS)p=new vn(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Xv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ki(p,r),g.extensions&&Is(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,y=u.length;f<y;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Is(s,u[0],r),u[0];let d=new Ce;r.extensions&&Is(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,y=u.length;f<y;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(Ps.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ji(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new st;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],y=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[y.input]:y.input,v=s.parameters!==void 0?s.parameters[y.output]:y.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(y),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],y=u[2],_=u[3],g=u[4],p=[];for(let v=0,x=d.length;v<x;v++){let m=d[v],b=f[v],S=y[v],T=_[v],R=g[v];if(m===void 0)continue;m.updateMatrix&&m.updateMatrix();let M=n._createAnimationTracks(m,b,S,T,R);if(M)for(let E=0;E<M.length;E++)p.push(M[E])}return new Fa(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,$v)});for(let f=0,y=u.length;f<y;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ro:c.length>1?h=new Ce:c.length===1?h=c[0]:h=new _t,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ki(h,r),r.extensions&&Is(n,h,r),r.matrix!==void 0){let u=new st;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ce;n.name&&(r.name=s.createUniqueName(n.name)),ki(r,n),n.extensions&&Is(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Cn||d instanceof cn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];as[r.path]===as.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(as[r.path]){case as.weights:c=Bi;break;case as.rotation:c=Ui;break;case as.position:case as.scale:c=Oi;break;default:switch(n.itemSize){case 1:c=Bi;break;case 2:case 3:default:c=Oi;break}break}let h=s.interpolation!==void 0?Gv[s.interpolation]:fr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let y=new c(l[d]+"."+as[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ui?yu:rl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Zv(i,e,t){let n=e.attributes,s=new Tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),a.normalized){let h=xu(Ar[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new B,l=new B;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,y=d.max;if(f!==void 0&&y!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(y[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(y[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(y[2]))),d.normalized){let _=xu(Ar[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new On;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Qf(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=_u[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return gt.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),ki(i,e),Zv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Wv(i,e.targets,t):i})}var Kv={tree:"hero_tree.glb",props:"hero_props.glb",cottage:"hero_cottage.glb",train:"hero_train.glb",market:"hero_market.glb",pond:"hero_pond.glb",carouselWindmill:"hero_carousel_windmill.glb"},jv={treeClockwork:"sp_tree_clockwork.glb",train:"sp_train.glb",bridgeGears:"sp_bridge_gears.glb",cottageKit:"sp_cottage_kit.glb",carouselWindmill:"sp_carousel_windmill.glb",aerialFleet:"sp_aerial_fleet.glb"},Jv={treeCelestial:"zod_tree_celestial.glb",train:"zod_train.glb",cottageKit:"zod_cottage_kit.glb",carouselWindmill:"zod_carousel_windmill.glb"},Qv=[/^Cottage_(Root|RoofPivot|RoofLocal|Interior|Flame)$/,/^Train_(Engine|Tender|Rod_L|Rod_R|Coach_(Red|Green)|Wheel_\d+)$/,/^Carousel_(Root|Deck|Horse_\d+)$/,/^Windmill_(Root|Rotor)$/,/^Market_(Stall_(Cocoa|Bakery|Gifts|Florist)|Villager_\d+)$/,/^Pond_Base$/,/^Skater_\d+$/,/^Prop_(Lamp|Bench|Gift_\d+)$/,/^Tree_(Root|SpinGroup|Star|FairyBulb_\d+)$/,/^SP_TreePlaza_(Left|Right)$/,/^SP_TreeCollar_Root$/,/^SP_Collar_(Gear|SatGear)_\d+$/,/^SP_Orrery_(Root|Ring_\d+|SideGear_0)$/,/^SP_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^SP_PondBridge_Root$/,/^SP_GroundGear_[MS]$/,/^SP_Market_(GearPole|PoleGear)$/,/^SP_Cottage_(Wall|Roof)_[ABC]$/,/^SP_Cottage_(HandM|Gear_\d+)$/,/^SP_Carousel_(GearKit|RingGear)$/,/^SP_Windmill_(Root|Rotor)$/,/^SP_Airship_(Root|Prop(Rear|L|R))$/,/^SP_Balloon_(Red|Teal|Purple)$/,/^SP_MechBird_Root$/,/^SP_Bird_(Wing[LR]|BackGear)$/,/^ZOD_TreePlaza_(Left|Right)$/,/^ZOD_TreeSpiral_Root$/,/^ZOD_TreeGarlands_Root$/,/^ZOD_Garlands_(Outer|Waist)$/,/^ZOD_OrbitRing_(0|1|Top0|Top1|CotB)$/,/^ZOD_StarTopper_Root$/,/^ZOD_Top_Star$/,/^ZOD_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^ZOD_Cottage_(Wall|Roof)_[ABC]$/,/^ZOD_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^ZOD_Windmill_(Root|Rotor)$/,/^ZOD_Market_StarPole$/,/^ZOD_Pegasus_Root$/,/^ZOD_Peg_Wing[LR]$/];function Eu(i){if(!i)return!1;for(let e of Qv)if(e.test(i))return!0;return!1}function tp(i,e,t=!1){let n=i.index?i.toNonIndexed():i.clone();if(n.applyMatrix4(e),!n.attributes.position)return n.dispose(),null;n.attributes.normal||n.computeVertexNormals();let s=n.attributes.position.count;for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&!(t&&r==="uv1")&&n.deleteAttribute(r);return n.attributes.uv||n.setAttribute("uv",new yt(new Float32Array(s*2),2)),t&&!n.attributes.uv1&&n.setAttribute("uv1",n.attributes.uv.clone()),n}function ls(i,e=new Set){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=a=>{if(!a||a===i)return!1;if(e.has(a))return!0;let l=typeof a.name=="string"&&a.name.startsWith("pine-");return!!(a.userData?.noBatch||a.userData?.landmarkId||a.userData?.clipEntity&&!l||a.isInstancedMesh||a.isLine||a.isLineSegments||a.isPoints||a.isSprite||a.isLight)},r=a=>{for(let l of[...a.children])if(!s(l))if(l.isMesh&&!Array.isArray(l.material)&&l.material&&l.geometry){if(l.children&&l.children.length>0){r(l);continue}let c=new st().multiplyMatrices(t,l.matrixWorld),h=`${l.material.uuid}|${l.castShadow?1:0}|${l.receiveShadow?1:0}`,u=n.get(h);u||(u={mat:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,items:[]},n.set(h,u)),u.items.push({mesh:l,relMat:c})}else r(l)};r(i);for(let a of n.values()){if(a.items.length<2)continue;let l=a.items.some(d=>!!d.mesh.geometry?.attributes?.uv1),c=[];for(let d of a.items){let f=tp(d.mesh.geometry,d.relMat,l);f&&c.push(f)}if(c.length<2){c.forEach(d=>d.dispose());continue}let h=Wh(c,!1);if(c.forEach(d=>d.dispose()),!h)continue;let u=new C(h,a.mat);u.name=`${i.name||"Static"}_Batch`,u.castShadow=a.castShadow,u.receiveShadow=a.receiveShadow,u.userData.clipIgnore=!0,i.add(u);for(let d of a.items)d.mesh.parent&&d.mesh.parent.remove(d.mesh)}let o=a=>{for(let l of[...a.children])s(l)||l.isMesh||(o(l),l.children.length===0&&a.remove(l))};o(i)}function Mu(i){i.updateMatrixWorld(!0);let e=[],t=(n,s)=>{(s||Eu(n.name))&&e.push(n);for(let r of n.children)t(r,!1)};t(i,!0);for(let n=e.length-1;n>=0;n--){let s=e[n],r=s.matrixWorld.clone().invert(),o=new Map,a=c=>{for(let h of[...c.children])if(!Eu(h.name))if(h.isMesh&&!Array.isArray(h.material)&&h.material&&h.geometry){let u=new st().multiplyMatrices(r,h.matrixWorld),d=`${h.material.uuid}|${h.castShadow?1:0}|${h.receiveShadow?1:0}`,f=o.get(d);f||(f={mat:h.material,castShadow:h.castShadow,receiveShadow:h.receiveShadow,items:[]},o.set(d,f)),f.items.push({mesh:h,relMat:u})}else a(h)};a(s);for(let c of o.values()){if(c.items.length<2)continue;let h=c.items.some(y=>!!y.mesh.geometry?.attributes?.uv1),u=[];for(let y of c.items){let _=tp(y.mesh.geometry,y.relMat,h);_&&u.push(_)}if(u.length<2){u.forEach(y=>y.dispose());continue}let d=Wh(u,!1);if(u.forEach(y=>y.dispose()),!d)continue;let f=new C(d,c.mat);f.name=`${s.name||"GLB"}_Merged_${c.mat.name||"Mat"}`,f.castShadow=c.castShadow,f.receiveShadow=c.receiveShadow,s.add(f);for(let y of c.items)y.mesh.parent&&y.mesh.parent.remove(y.mesh),y.mesh.geometry&&y.mesh.geometry.dispose()}let l=c=>{for(let h of[...c.children])Eu(h.name)||h.isMesh||(l(h),h.children.length===0&&c.remove(h))};l(s)}}function bu(i,e=8,t={}){let n=t.defaultCastShadow!==!1,s=!!t.isMobile;i.traverse(r=>{if(!r.isMesh)return;r.castShadow=n,r.receiveShadow=!0;let o=r.material;if(!o)return;let a=o.name||"";for(let l of["map","normalMap","bumpMap","roughnessMap","metalnessMap","emissiveMap","aoMap"]){let c=o[l];c&&c.isTexture&&(c.anisotropy=e,c.needsUpdate=!0)}if(o.aoMap&&(o.aoMapIntensity=a.includes("Mat_SP_")||a.includes("Mat_ZOD_")?1.2:1.12),a.includes("SailCloth"))o.transparent=!0,o.opacity=.56,o.side=vt,o.depthWrite=!1,r.castShadow=!1;else if(a.includes("LanternGlass")){r.material=new We({name:o.name,color:16774364,transparent:!0,opacity:.3,roughness:.14,metalness:.08,depthWrite:!1}),r.castShadow=!1;return}else if(a.includes("GlassDome")){r.material=new We({name:o.name,color:16054783,transparent:!0,opacity:.32,roughness:.12,metalness:.05,depthWrite:!1}),r.castShadow=!1;return}else if(a.includes("IcePond")){let l=new We({name:o.name,color:11196656,emissive:new xe(2052718),emissiveIntensity:.14,map:o.map||null,bumpMap:o.bumpMap||null,bumpScale:.005,roughness:.2,metalness:.06,envMapIntensity:.55});r.material=l,r.castShadow=!1;return}if(a.includes("SnowIvory")&&(o.roughness=.94,o.metalness=0),o.normalMap){let l=o.normalMap.name||o.normalMap.source?.data?.name||"";/Bump/i.test(l)||!a.includes("Mat_SP_")&&o.normalMap?(o.bumpMap=o.normalMap,o.normalMap=null,o.bumpScale=.012,o.needsUpdate=!0):a.includes("Mat_SP_")&&o.normalScale&&o.normalScale.set(.28,.28)}if(a.includes("Mat_SP_BrassBright")?(o.metalness=.78,o.roughness=o.roughnessMap?.26:.22,o.envMapIntensity=2.25):a.includes("Mat_SP_Brass")||a.includes("GoldBrass")||a.includes("Brass")?(o.metalness=.74,o.roughness=o.roughnessMap?.32:.28,a.includes("Mat_SP_")&&(o.envMapIntensity=2.05)):a.includes("Mat_SP_Copper")||a.includes("CopperWarm")?(o.metalness=.76,o.roughness=o.roughnessMap?.3:.26,a.includes("Mat_SP_")&&(o.envMapIntensity=2.05)):a.includes("Mat_SP_Bronze")||a.includes("Mat_SP_Iron")?(o.metalness=.62,o.roughness=o.roughnessMap?.42:.36,o.envMapIntensity=1.85):a.includes("Mat_ZOD_Gold")?(o.metalness=.82,o.roughness=o.roughnessMap?.27:.24,o.envMapIntensity=2.65):a.includes("Mat_ZOD_Brass")||a.includes("Mat_ZOD_Copper")||a.includes("Mat_ZOD_CopperBronze")?(o.metalness=.84,o.roughness=o.roughnessMap?.27:.22,o.envMapIntensity=2.55):a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")?(o.metalness=.34,o.roughness=o.roughnessMap?.3:.25,o.envMapIntensity=1.95):(a.includes("Mat_ZOD_Bronze")||a.includes("Mat_ZOD_Iron"))&&(o.metalness=.68,o.roughness=o.roughnessMap?.36:.3,o.envMapIntensity=2),!s&&(a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")||a.includes("Mat_ZOD_DialRing")||a.includes("Mat_ZOD_Canopy")||a.includes("Mat_ZOD_Valance")||a.includes("Mat_ZOD_TrainPanel")||a.includes("Mat_ZOD_CarouselPlinth"))){let l=new Sn({name:o.name,color:o.color?o.color.clone():new xe(16777215),map:o.map||null,aoMap:o.aoMap||null,aoMapIntensity:o.aoMapIntensity||1.25,emissive:o.emissive?o.emissive.clone():new xe(0),emissiveMap:o.emissiveMap||null,emissiveIntensity:o.emissiveIntensity||0,roughness:a.includes("DialRing")?.34:.28,metalness:a.includes("DialRing")?.24:.34,clearcoat:a.includes("DialRing")?.58:.72,clearcoatRoughness:.14,envMapIntensity:a.includes("DialRing")?1.35:1.95});r.material=l}o.bumpMap&&typeof o.bumpScale=="number"&&o.bumpScale>.03&&(o.bumpScale=.03),a.includes("WindowGlow")?(o.emissiveIntensity=.68,r.castShadow=!1):a.includes("Bulb")?(o.emissiveIntensity=.72,r.castShadow=!1):a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")?(o.emissiveIntensity=1.55,r.castShadow=!1):a.includes("RibbonGlow")?(o.metalness=.06,o.roughness=.52,o.envMapIntensity=.52,o.emissiveIntensity=.16,r.castShadow=!1):a.includes("Mat_ZOD_DialRing")?(o.roughness=.34,o.metalness=.24,o.envMapIntensity=1.35):a.includes("Flame")&&(o.emissiveIntensity=1.8,r.castShadow=!1)})}async function np(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Cr,n=Object.entries(Kv);try{let s=await Promise.all(n.map(async([r,o])=>{let a=await t.loadAsync(`${i}${o}?v=25`);return bu(a.scene,e,{defaultCastShadow:!0}),Mu(a.scene),[r,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[GLB\u52A0\u8F7D] \u56DE\u9000\u81F3\u7A0B\u5E8F\u5316\u8D44\u4EA7:",s?.message||s),null}}async function ip(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Cr,n=Object.entries(jv);try{let s=await Promise.all(n.map(async([r,o])=>{let a=await t.loadAsync(`${i}${o}?v=25`),l=r==="train"||r==="carouselWindmill";return bu(a.scene,e,{defaultCastShadow:l}),Mu(a.scene),[r,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[\u84B8\u6C7D\u670B\u514BGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u673A\u68B0\u98CE\u683C\u5C42:",s?.message||s),null}}async function sp(i="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,s=new Cr,r=Object.entries(Jv);try{let o=await Promise.all(r.map(async([a,l])=>{let c=await s.loadAsync(`${i}${l}?v=48`),h=n?a==="train"||a==="carouselWindmill":!0;return bu(c.scene,e,{defaultCastShadow:h,isMobile:n}),Mu(c.scene),[a,c.scene]}));return Object.fromEntries(o)}catch(o){return console.warn("[\u661F\u5EA7GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u661F\u7A7A\u661F\u5EA7\u98CE\u683C\u5C42:",o?.message||o),null}}function rt(i,e,t=!1){let n=i?.getObjectByName(e);if(!n)return null;let s=n.clone(!0);if(s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1),t){let r=new Map;s.traverse(o=>{if(!o.isMesh||!o.material)return;let a=o.material.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("Flame")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow"))&&(r.has(o.material.uuid)||r.set(o.material.uuid,o.material.clone()),o.material=r.get(o.material.uuid))})}return s}function ol(i,e,t=.32,n=2.4,s=.25,r=2.4){let o=new Set;i.traverse(a=>{if(!a.isMesh||!a.material)return;let l=a.material;if(o.has(l.uuid))return;o.add(l.uuid);let c=l.name||"";c.includes("WindowGlow")?e.push({mat:l,day:t,night:n}):c.includes("Bulb")&&e.push({mat:l,day:s,night:r})})}function rp(i,e,t){let n=rt(i,"Prop_Lamp",!1)||new Ce;return ol(n,e,.45,2.75,.4,2.9),n}function op(i,e,t,n,s,r,o,a){let l=new Ce;l.position.set(-3.05,.02,2.05),a(l,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let c=rt(t.pond,"Pond_Base");c&&l.add(c);let h=[];for(let _=0;_<=56;_++){let g=Sr(_/56*Math.PI*2,1.18,.72);h.push(new B(g.x,.156,g.z))}let u=new Fn(new ot().setFromPoints(h),new Nt({color:16777215,transparent:!0,opacity:.55}));l.add(u);let d=rt(t.props,"Prop_Bench");d&&(d.position.set(-.35,.14,1.48),d.rotation.y=Math.PI,l.add(d));let f=rp(t.props,s,r);f.position.set(1.92,.12,-.58);let y=rp(t.props,s,r);y.position.set(-1.95,.12,-.45),l.add(f,y),o(l,"pond"),i.add(l)}function ap(i,e,t,n,s,r,o,a,l,c,h){let u=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],d=null,f=null,y=null,_=[];return u.forEach((g,p)=>{let v=new Ce;v.position.set(g.x,.02,g.z),v.rotation.y=g.rot,v.scale.setScalar(g.scale),c(v,g.interactive?"cottage-03":`cottage-${p}`,"cottage",["terrain"],.06),Jn(v,t,2.35,1.98,.01,h);let x=rt(n.cottage,"Cottage_Root",g.interactive),m=null;if(x){v.add(x),ol(x,r,.68,2.55,.65,2.6);let S=x.getObjectByName("Cottage_RoofPivot");m=x.getObjectByName("Cottage_RoofLocal")||S||x;let T=m,R=new _t;if(R.position.set(.52,1.24,-.22),T.add(R),a.push(R),g.interactive){d=S,y=x.getObjectByName("Cottage_Flame"),f=new hn(16751421,.8,4,1.5),f.position.set(-.1,.76,0),v.add(f);let M=new hn(16758100,.15,4.6,1.8);M.position.set(0,.9,1.18),v.add(M),o.push({light:M,day:0,night:1.8}),l(v,"cottage")}else{let M=x.getObjectByName("Cottage_Interior");M&&(M.visible=!1)}}let b=new Xt(new tn(new nt(1.72,1.06,1.36),24),new Nt({color:10373691,transparent:!0,opacity:g.interactive?.72:.56}));b.position.y=.73,b.visible=!1,v.add(b),s.push(b),_.push({root:v,roofLocal:m,interactive:g.interactive,idx:p}),g.parent.add(v)}),{cottageNodes:_,update(g,p,v){if(d&&(d.rotation.x=-g*1.04),f){let x=.85+Math.sin(p*14)*.14+Math.cos(p*21)*.08;y&&y.scale.set(1,x,1),f.intensity=(.9+v*2.1+g*2.6)*x}}}}function lp(i,e,t,n,s,r,o,a,l){let c=new Ce;c.position.set(3.42,.02,2.24);let h=new C(new Mt(3.48,2.7),e.marketCourtyard);h.rotation.x=-Math.PI*.5,h.position.set(0,.006,.04),h.receiveShadow=!0,l(h),c.add(h);let u=[{x:-.82,z:-.78,rot:.16,node:"Market_Stall_Cocoa"},{x:.84,z:-.78,rot:-.16,node:"Market_Stall_Bakery"},{x:-1.04,z:.34,rot:.52,node:"Market_Stall_Gifts"},{x:1.06,z:.34,rot:-.52,node:"Market_Stall_Florist"}],d=[];u.forEach((b,S)=>{let T=new Ce;T.position.set(b.x,0,b.z),T.rotation.y=b.rot,T.scale.setScalar(.65),a(T,`market-stall-${S}`,"market",["terrain"],.05),Jn(T,e,1.56,1,.015,l);let R=rt(t.market,b.node,!0);R&&(T.add(R),R.traverse(E=>{if(!E.isMesh||!E.material)return;(E.material.name||"").includes("Bulb")&&(d.push(E.material),s.push({mat:E.material,day:.72,night:2.5}))}));let M=new Xt(new tn(new nt(1.18,.44,.58),24),new Nt({color:10373691,transparent:!0,opacity:.62}));M.position.y=.22,M.visible=!1,T.add(M),n.push(M),c.add(T)});let f=[[-1.56,.56],[-1.3,-1.08],[1.32,-1.08],[1.56,.56]],y=[],_=f.map(([b,S])=>{let T=new C(new ze(.024,.028,1.05,6),e.barkDark);return T.position.set(b,.525,S),T.castShadow=!0,l(T),c.add(T),y.push(T),new B(b,1.02,S)}),g=[10373691,14262347,4024915,16117739],p=e.lanternBulb.clone();d.push(p),s.push({mat:p,day:.75,night:2.6});for(let b=0;b<_.length-1;b++){let S=_[b],T=_[b+1],R=new B((S.x+T.x)*.5,.84,(S.z+T.z)*.5),M=new Dn([S,R,T]),E=new Fn(new ot().setFromPoints(M.getPoints(16)),new Nt({color:7096368}));l(E),c.add(E);for(let D=1;D<=5;D++){let k=M.getPoint(D/6),z=new C(new St(.052,.11,3),new We({color:g[(D+b)%g.length],roughness:.88}));if(z.position.set(k.x,k.y-.05,k.z),z.rotation.z=Math.PI,l(z),c.add(z),D%2===1){let L=new C(new it(.026,6,5),p);L.position.set(k.x,k.y-.015,k.z),l(L),c.add(L)}}}let v=[];[{x:-.56,z:-.24,rot:Math.PI+.2},{x:.54,z:-.26,rot:Math.PI-.25},{x:-.58,z:.64,rot:-1.1},{x:.62,z:.6,rot:1.1},{x:.02,z:.26,rot:2.9}].forEach((b,S)=>{let T=rt(t.market,`Market_Villager_${S%3}`);T&&(T.position.set(b.x,.01,b.z),T.rotation.y=b.rot,c.add(T),v.push(T))});let m=new hn(16760420,.5,5.4,1.6);return m.position.set(0,1.35,0),c.add(m),r.push({light:m,day:.5,night:2.8}),o(c,"market"),i.add(c),{marketRoot:c,poleCoords:f,woodPoles:y,update(b,S,T){v.forEach((R,M)=>{let E=T?.16:.035,D=T?9.5:2.1;R.rotation.z=Math.sin(b*D+M*1.4)*E,R.position.y=.01+(T?Math.abs(Math.sin(b*8+M))*.09:0)}),T?d.forEach((R,M)=>{R.emissiveIntensity=1.6+Math.sin(b*16+M*.8)*1.1}):d.forEach(R=>{R.emissiveIntensity=ke(.72,2.5,S)})}}}function cp(i,e,t,n,s,r,o){let a=new Ce;a.position.set(-4.15,.02,-4.08),a.scale.setScalar(.65),r(a,"carousel","carousel",["terrain"],.08),Jn(a,e,3,3,.008,o);let l=rt(t.carouselWindmill,"Carousel_Root",!0),c=null,h=[],u=[];if(l){a.add(l),c=l.getObjectByName("Carousel_Deck");for(let f=0;f<6;f++){let y=l.getObjectByName(`Carousel_Horse_${f}`);y&&h.push({group:y,baseY:y.position.y,phase:f*1.05})}let d=new Set;l.traverse(f=>{f.isMesh&&f.material&&(f.material.name||"").includes("Bulb")&&!d.has(f.material.uuid)&&(d.add(f.material.uuid),u.push(f.material))})}return s(a,"carousel"),i.add(a),{root:a,deck:c,update(d,f,y,_){c&&(c.rotation.y=-d),h.forEach(g=>{g.group.position.y=g.baseY+Math.sin(d*2.5+g.phase)*.16}),u.forEach((g,p)=>{let v=_?(Math.sin(f*18+p*.9)*.5+.5)*2.2:0;g.emissiveIntensity=ke(.35,2.2,y)+v})}}}function hp(i,e,t,n,s,r,o,a,l,c,h,u,d){let f=new Ce;f.scale.setScalar(1.22),h(f,"train-engine","train",["terrain","plaza","pond-base"],.04);let y=rt(s.train,"Train_Engine",!0),_=[],g=[];if(y){f.add(y),ol(y,a,.4,2.3,.35,2.6);for(let L=0;L<6;L++){let G=y.getObjectByName(`Train_Wheel_${L}`);G&&_.push(G)}let k=y.getObjectByName("Train_Rod_L"),z=y.getObjectByName("Train_Rod_R");k&&g.push(k),z&&g.push(z)}let p=new _t;p.position.set(0,.96,.43),f.add(p);let v=new Mr(16767628,.8,10.5,Math.PI*.24,.58,1.35);v.position.set(0,.56,.62);let x=new _t;x.position.set(0,.02,4.2),f.add(v,x),v.target=x,l.push({light:v,day:.9,night:22});let m=new hn(16765562,.15,2.4,1.8);m.position.set(0,.56,.78),f.add(m),l.push({light:m,day:.15,night:2.2}),c(f,"train");let b=new Ce;b.scale.setScalar(1.22),h(b,"train-tender","train",["terrain","plaza","pond-base"],.04);let S=rt(s.train,"Train_Tender");S&&b.add(S),c(b,"train");let T=["Train_Coach_Red","Train_Coach_Green"].map((k,z)=>{let L=new Ce;L.scale.setScalar(1.22),h(L,`train-car-${z}`,"train",["terrain","plaza","pond-base"],.04);let G=rt(s.train,k,!0);return G&&(L.add(G),ol(G,a,.4,2.3,.3,2.4)),c(L,"train"),L}),R=[{obj:f,offset:0},{obj:b,offset:.96},{obj:T[0],offset:2.02},{obj:T[1],offset:3.3}];R.forEach(k=>t.add(k.obj));let M=new B,E=o.getLength(),D=1;return{chimneyAnchor:p,currentPos:M,setMorphScale(k){D=k},update(k,z,L,G,N,Q,Z=0){let K=D>.015,ue=!G&&Math.abs(M.x)<.98,ae=N>35&&!ue&&G;v.intensity=ae?ke(.9,22,Z):0,m.intensity=ae?ke(.15,2.2,Z):0,y&&(y.visible=K,y.scale.setScalar(Math.max(.01,D))),R.forEach((De,j)=>{let de=((k-De.offset/E)%1+1)%1,w=o.getPointAt(de),A=o.getTangentAt(de),U=G?Q>.05?w.x<0?e:t:i:w.x<0?e:t;De.obj.parent!==U&&U.add(De.obj);let V=!G&&Math.abs(w.x)<.98;j===0?(De.obj.visible=!0,De.obj.scale.setScalar(1.22)):(De.obj.visible=N>35&&!V&&K,De.obj.scale.setScalar(1.22*Math.max(.01,D)));let Y=U===i?w.y+.02+Q*d[4].offsetY:w.y+.02;De.obj.position.set(w.x,Y,w.z),De.obj.rotation.set(0,Math.atan2(A.x,A.z),0),j===0&&M.set(w.x,Y,w.z)});let Te=z*5.2*L;_.forEach(De=>De.rotation.x=Te),g.forEach(De=>{De.position.y=.14+Math.sin(Te)*.04,De.position.z=.02+Math.cos(Te)*.045})}}}function up(i,e,t,n){let r=[{offset:0,rx:1.18,rz:.74},{offset:Math.PI*2/3,rx:1.12,rz:.7},{offset:Math.PI*4/3,rx:1.06,rz:.66}].map((o,a)=>{let l=rt(e.pond,`Skater_${a}`)||new Ce;return n(l,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l,"pond"),i.add(l),{root:l,...o}});return{update(o,a,l,c){for(let h of r){let u=Sr(o+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll+Math.sin(l*4.5+h.offset)*.04}}}}function dp(i,e=14340290){let t=i.paperSnow.clone();return t.color=new xe(e),t.roughness=.94,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2,t}function al(i,e,t,n,s,r,o){let a=new Dn(e.map(([l,c])=>new B(l,.014,c)));for(let l=0;l<n;l++){let c=n===1?.5:l/(n-1),h=a.getPointAt(c),u=a.getTangentAt(c).normalize(),d=new B(-u.z,0,u.x),f=l%2===0?3:2,y=t*.92/(f===3?3:2.15);for(let _=0;_<f;_++){let g=(_-(f-1)*.5)*(y+.025),p=new C(Ee(y,.022,.165,.01,1),(l+_)%2===0?s:r);p.position.set(h.x+d.x*g,.013,h.z+d.z*g),p.rotation.y=Math.atan2(u.x,u.z)+((l*7+_*3)%5-2)*.02,p.receiveShadow=!0,o(p),i.add(p)}}}function fp(i,e){let t=new Ce,n=new C(new it(.18,12,10),i.paperSnow);n.position.y=.14,n.scale.set(1.06,.88,1.06),n.castShadow=!0,n.receiveShadow=!0;let s=new C(new it(.125,12,10),i.paperSnow);s.position.y=.35,s.castShadow=!0;let r=new C(new Kt(.105,.028,7,14),i.crimson);r.rotation.x=Math.PI*.5,r.position.y=.268;let o=new C(Ee(.046,.145,.024,.008,1),i.crimson);o.position.set(.068,.195,.088),o.rotation.set(-.26,.18,-.22);let a=new C(new it(.116,12,8),e);a.scale.set(1.02,.86,1.02),a.position.set(0,.43,-.01),a.rotation.x=-.18;let l=new C(new Kt(.108,.024,7,14),i.paperSnow);l.rotation.x=Math.PI*.5,l.position.set(0,.41,-.008),l.rotation.x=Math.PI*.5-.16;let c=new C(new it(.036,8,6),i.paperSnow);c.position.set(0,.525,-.032);let h=new C(new St(.022,.11,7),new We({color:14250806,roughness:.85}));h.rotation.x=Math.PI*.5,h.position.set(0,.345,.142);for(let u of[-.044,.044]){let d=new C(new it(.016,6,5),i.coal);d.position.set(u,.378,.114),t.add(d)}for(let u=-2;u<=2;u++){let d=new C(new it(.0085,5,4),i.coal);d.position.set(u*.024,.305+Math.abs(u)*.006,.12-Math.abs(u)*.008),t.add(d)}for(let u of[.185,.12]){let d=new C(new it(.018,6,5),i.coal);d.position.set(0,u,.178),t.add(d)}for(let u of[-1,1]){let d=new C(new ze(.01,.015,.22,5),i.barkDark);d.position.set(u*.195,.225,.01),d.rotation.z=u*-.95;let f=new C(new ze(.006,.009,.075,4),i.barkDark);f.position.set(u*.26,.275,.01),f.rotation.z=u*-.35,t.add(d,f)}return t.add(n,s,r,o,a,l,c,h),t}function pp(i){let e=new Ce;for(let r of[-.145,.145]){let o=new C(Ee(.024,.024,.56,.008,1),i.metalDark);o.position.set(r,.025,0);let a=new C(new Kt(.06,.012,6,12,Math.PI*1.05),i.metalDark);a.rotation.y=Math.PI*.5,a.position.set(r,.078,.26);for(let l of[-.17,.11]){let c=new C(new nt(.022,.09,.022),i.barkDark);c.position.set(r,.07,l),e.add(c)}e.add(o,a)}let t=new C(new ze(.011,.011,.3,6),i.barkDark);t.rotation.z=Math.PI*.5,t.position.set(0,.115,.28),e.add(t);for(let r=-1;r<=1;r++){let o=new C(Ee(.092,.024,.46,.008,1),i.woodClapboard);o.position.set(r*.104,.12,-.02),o.castShadow=!0,e.add(o)}let n=[{x:-.04,y:.185,z:-.08,s:[.15,.12,.15],r:.16,mat:i.crimson},{x:.08,y:.175,z:.06,s:[.12,.1,.12],r:-.28,mat:i.feltGreen},{x:-.02,y:.285,z:-.06,s:[.1,.095,.1],r:.45,mat:i.crimson}];for(let r of n){let o=new C(Ee(r.s[0],r.s[1],r.s[2],.012,1),r.mat);o.position.set(r.x,r.y,r.z),o.rotation.y=r.r,o.castShadow=!0;let a=new C(new nt(r.s[0]+.012,r.s[1]+.008,.022),i.goldFoil);a.position.copy(o.position),a.rotation.y=r.r,e.add(o,a)}let s=new C(new St(.05,.16,6),i.feltGreenLight);return s.rotation.set(.9,.4,.25),s.position.set(.09,.16,-.14),e.add(s),e}function mp(i,e=1){let t=new Ce;[[0,.16,0,.21],[-.16,.12,.07,.15],[.16,.12,-.06,.16]].forEach(([s,r,o,a],l)=>{let c=new C(new xi(a,1),l===0?i.feltGreen:i.feltGreenLight);c.scale.set(1.12,.94,1.06),c.position.set(s,r,o),c.castShadow=!0,c.receiveShadow=!0,t.add(c);for(let u=0;u<5;u++){let d=u/5*Math.PI*2+l*.5,f=new C(new St(a*.44,a*.92,4),i.feltGreen);f.position.set(s+Math.cos(d)*a*.72,r+.01,o+Math.sin(d)*a*.72),f.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),t.add(f)}let h=new C(new it(a*.78,10,8),i.paperSnow);h.scale.set(1.08,.42,.96),h.position.set(s,r+a*.68,o),t.add(h)});for(let[s,r,o]of[[-.08,.22,.17],[-.03,.25,.18],[.1,.19,.16],[.02,.27,-.13]]){let a=new C(new it(.03,6,5),i.crimson);a.position.set(s,r,o),t.add(a)}return t.scale.setScalar(e*1.18),t}function gp(i,e){let t=new Ce,n=new C(new ze(.065,.085,.07,8),i.stoneBase);n.position.y=.035;let s=new C(new ze(.022,.026,.78,6),i.metalDark);s.position.y=.42,s.castShadow=!0;for(let a of[.74,-.74]){let l=new C(Ee(.36,.056,.026,.008,1),i.paperSnow);l.position.set(0,.72,.02),l.rotation.z=a,t.add(l);for(let c of[-.12,.12]){let h=new C(new nt(.075,.059,.028),i.crimson);h.position.set(Math.cos(a)*c,.72+Math.sin(a)*c,.02),h.rotation.z=a,t.add(h)}}let r=new C(new nt(.28,.026,.026),i.metalDark);r.position.set(0,.5,.02),t.add(r);let o=i.lanternBulb.clone();o.color=new xe(15224127),o.emissive=new xe(15088686),e.push({mat:o,day:.35,night:2.2});for(let a of[-.11,.11]){let l=new C(new ze(.052,.052,.04,10),i.metalDark);l.rotation.x=Math.PI*.5,l.position.set(a,.49,.026);let c=new C(new it(.036,8,6),o);c.position.set(a,.49,.048),t.add(l,c)}return t.add(n,s),t}function e1(i){let e=new Ce,t=new C(Ee(.24,.35,.026,.008,1),i.barkDark);t.position.set(0,.175,.048),t.rotation.x=-.18,t.castShadow=!0;let n=new C(Ee(.24,.35,.026,.008,1),i.barkDark);n.position.set(0,.175,-.048),n.rotation.x=.18,n.castShadow=!0,e.add(t,n);let s=new C(new Mt(.18,.24),i.twilightBlue);s.position.set(0,.015,.016),t.add(s);for(let[r,o]of[[.065,.11],[.02,.13],[-.025,.095],[-.065,.12]]){let a=new C(new Mt(o,.012),i.paperSnow);a.position.set(0,r,.002),s.add(a)}return e}function yp(i,e="gifts"){let t=new Ce,n=new C(Ee(.32,.14,.24,.012,1),i.woodClapboard);n.position.y=.07,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new C(Ee(.34,.028,.26,.008,1),i.barkDark);if(s.position.y=.138,t.add(s),e==="gifts")for(let[r,o,a,l,c]of[[-.07,.2,.01,[.11,.11,.11],i.crimson],[.07,.19,-.02,[.1,.1,.1],i.feltGreen],[0,.26,.01,[.09,.09,.09],i.crimson]]){let h=new C(Ee(l[0],l[1],l[2],.01,1),c);h.position.set(r,o,a),h.castShadow=!0;let u=new C(new nt(l[0]+.01,l[1]+.008,.018),i.goldFoil);u.position.copy(h.position),t.add(h,u)}else for(let[r,o]of[[-.08,-.04],[.02,-.04],[-.05,.05],[.06,.04]]){let a=new C(new ze(.032,.028,.072,8),i.crimson);a.position.set(r,.17,o);let l=new C(new ze(.026,.026,.012,8),i.paperSnow);l.position.set(r,.208,o),t.add(a,l)}return t}function _p(i){let e=new Ce;for(let r of[-.17,.17])for(let o of[-.07,.07]){let a=new C(Ee(.032,.34,.032,.008,1),i.barkDark);a.position.set(r,.17,o),a.castShadow=!0,e.add(a)}let t=new C(Ee(.37,.026,.17,.006,1),i.barkDark);t.position.y=.026,e.add(t);for(let r=0;r<3;r++){let o=r===2?3:4;for(let a=0;a<o;a++){let l=new C(new ze(.034,.034,.16,7),(a+r)%2===0?i.cottageWood:i.woodClapboard);l.rotation.x=Math.PI*.5,l.position.set(-((o-1)*.074)*.5+a*.074,.072+r*.068,0),e.add(l)}}let n=new Ce;n.position.set(.32,.135,.01);let s=new C(new ze(.088,.088,.26,12),i.woodClapboard);s.scale.set(1.06,1,1.06),s.castShadow=!0,n.add(s);for(let r of[-.075,.075]){let o=new C(new Kt(.095,.011,6,14),i.metalDark);o.rotation.x=Math.PI*.5,o.position.y=r,n.add(o)}return e.add(n),e}function t1(i,e=1){let t=new Ce,n=[[0,.08,0,.16,1.25,.72,.98],[.18,.055,.08,.105,1.18,.65,1],[-.14,.045,.11,.085,1.12,.62,.95]];for(let[s,r,o,a,l,c,h]of n){let u=new C(new Ha(a,0),i.stoneBase);u.scale.set(l,c,h),u.position.set(s,r,o),u.castShadow=!0,u.receiveShadow=!0;let d=new C(new it(a*.82,8,6),i.paperSnow);d.scale.set(l*.94,.3,h*.9),d.position.set(s,r+a*c*.85,o),t.add(u,d)}return t.scale.setScalar(e),t}function n1(i,e=.65){let t=new Ce,n=new C(new ze(.05,.08,.3,6),i.barkDark);n.position.y=.15,t.add(n);for(let r=0;r<3;r++){let o=new C(os(.46-r*.1,.56-r*.06,8,.76),r%2===0?i.feltGreen:i.feltGreenLight);o.position.y=.48+r*.3,o.castShadow=!0,o.receiveShadow=!0;let a=new C(os(.47-r*.1,.1,8,.8),i.paperSnow);a.position.y=.25+r*.3,t.add(o,a)}let s=new C(new St(.12,.18,8),i.paperSnow);return s.position.y=1.38,t.add(s),t.scale.setScalar(e),t}function xp(i,e,t,n,s,r,o){let a=dp(s,12628382),l=dp(s,11180678);al(i,[[-.2,1.56],[-.2,2.58],[-.2,3.62]],.42,11,a,l,o),al(e,[[.2,1.56],[.2,2.58],[.2,3.62]],.42,11,l,a,o),al(i,[[-1.92,-.18],[-2.35,-.12],[-2.8,.22],[-3.04,.82]],.38,10,a,l,o),al(e,[[1.92,-.18],[2.46,.02],[2.98,.36],[3.38,.86],[3.43,1.44]],.38,13,l,a,o);let c=fp(s,s.crimson);c.position.set(-2.08,.02,.44),c.rotation.y=.65,o(c),t.add(c);let h=fp(s,s.feltGreen);h.position.set(2.14,.02,.76),h.rotation.y=-.35,o(h),n.add(h);let u=pp(s);u.position.set(1.26,.02,1.98),u.rotation.y=.62,o(u),n.add(u);let d=pp(s);d.position.set(4.18,.02,-.02),d.rotation.y=-.45,o(d),n.add(d);let f=_p(s);f.position.set(5.48,.02,-2.62),f.rotation.y=-.32,o(f),n.add(f);let y=_p(s);y.position.set(-2.22,.02,-2.96),y.rotation.y=.16,o(y),t.add(y);let _=[[-6.62,.02,.18,.85],[-6.38,.02,-.78,.76]];for(let[M,E,D,k]of _){let z=mp(s,k);z.position.set(M,E,D),o(z),t.add(z)}let g=[[6.62,.02,.22,.85],[6.35,.02,-2.62,.82],[1.32,.02,3.42,.74]];for(let[M,E,D,k]of g){let z=mp(s,k);z.position.set(M,E,D),o(z),n.add(z)}let p=gp(s,r);p.position.set(5.16,.02,4.84),p.rotation.y=-.3,p.scale.setScalar(1.2),o(p),n.add(p);let v=gp(s,r);v.position.set(-6.42,.02,2.32),v.rotation.y=.45,v.scale.setScalar(1.12),o(v),t.add(v);let x=e1(s);x.position.set(3.44,.02,3.46),x.rotation.y=-.18,o(x),n.add(x);let m=yp(s,"gifts");m.position.set(2.46,.02,3.44),m.rotation.y=.35,o(m),n.add(m);let b=yp(s,"cocoa");b.position.set(4.38,.02,3.44),b.rotation.y=-.32,o(b),n.add(b);let S=xo(s);S.position.set(4.12,.02,-2.35),S.rotation.y=-.22,o(S),n.add(S);let T=[[t,-5.65,.02,4.74,.92],[t,-2.5,.02,4.82,.8],[n,2.75,.02,4.82,.88],[n,5.62,.02,4.78,.86]];for(let[M,E,D,k,z]of T){let L=t1(s,z);L.position.set(E,D,k),o(L),M.add(L)}let R=[[t,-6.96,.02,-.92,.56],[t,-5.85,.02,-4.42,.6],[n,6.96,.02,-.92,.56]];for(let[M,E,D,k,z]of R){let L=n1(s,z);L.position.set(E,D,k),Jn(L,s,.9,.9,.008,o),o(L),M.add(L)}}function ll(i){let e=Ze(i,0,1);return{atmosphere:Rt(0,.45,e),core:Rt(.02,.36,e),treeStarOut:1-Rt(.1,.3,e),orrery:Rt(.22,.56,e),bridge:Rt(.16,.56,e),ground:Rt(.2,.58,e),buildings:Rt(.26,.7,e),market:Rt(.28,.64,e),trainPaper:1-Rt(.42,.62,e),trainSteam:Rt(.46,.74,e),aerial:Rt(.55,1,e)}}function Eo(i){let e=Ze(i,0,1);return{atmosphere:Rt(0,.45,e),core:Rt(.04,.38,e),treeStarOut:1-Rt(.12,.32,e),topper:Rt(.22,.56,e),pond:Rt(.16,.54,e),buildings:Rt(.26,.7,e),market:Rt(.28,.64,e),trainPaper:1-Rt(.42,.62,e),trainZodiac:Rt(.46,.74,e),sky:Rt(.4,.96,e)}}function cl(i,e="steampunk"){let t=Ze(i,0,1);return t<.04?"\u7AE5\u8BDD\u7EB8\u827A":e==="constellation"?t<.22?"\u661F\u76D8\u521D\u542F":t<.42?"\u661F\u8F68\u7F20\u7ED5":t<.62?"\u5929\u6587\u843D\u6210":t<.8?"\u661F\u8FB0\u63A5\u8F68":t<.96?"\u94F6\u6CB3\u964D\u4E34":"\u661F\u7A7A\u661F\u5EA7":t<.22?"\u53D1\u6761\u89C9\u9192":t<.42?"\u9F7F\u8F6E\u5EF6\u5C55":t<.62?"\u673A\u68B0\u91CD\u6784":t<.8?"\u84B8\u6C7D\u63A5\u8F68":t<.96?"\u98DE\u8247\u5347\u7A7A":"\u84B8\u6C7D\u670B\u514B"}function cs(i,e,t=.65,n=2.6){let s=new Set;i.traverse(r=>{if(!r.isMesh||!r.material)return;let o=r.material;if(s.has(o.uuid))return;let a=o.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow"))&&(s.add(o.uuid),e.push({mat:o,day:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?1.45:t,night:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?3.2:n}))})}function hs(i){let e=Ze(i,0,1),t=.85;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}function vp(i){let{spAssets:e,leftTerrain:t,rightTerrain:n,leftArch:s,rightArch:r,leftKinetic:o,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,paperTrainResult:y,trackCurve:_,EXPLODED_LAYERS:g,emissiveWindows:p,localLights:v,glowHaloMap:x,markEntity:m,markIgnore:b}=i;if(!e)return{available:!1,update(){},getTrainChimneyAnchor:()=>null,getMorphSmokeBurst:()=>{}};let S=[],T=[],R=[],M=rt(e.treeClockwork,"SP_TreePlaza_Left"),E=rt(e.treeClockwork,"SP_TreePlaza_Right");M&&(M.position.set(0,0,-.35),M.visible=!1,b(M),t.add(M)),E&&(E.position.set(0,0,-.35),E.visible=!1,b(E),n.add(E));let D=c?.treeSpinGroup||c?.treeWrap,k=rt(e.treeClockwork,"SP_TreeCollar_Root",!1),z=[],L=[],G=new xe(16118506),N=new xe(14198856),Q=new xe,Z=(be,F,me,se,ye,Be,Ue)=>{if(!x||!be)return;let tt=new Yn({map:x,color:Be,transparent:!0,opacity:0,blending:Zt,depthWrite:!1}),mt=new hi(tt);mt.position.set(F,me,se),mt.scale.set(ye,ye,1),b(mt),be.add(mt),Ue.push({mat:tt,baseScale:ye})};if(k&&D){k.position.set(0,0,0),k.visible=!1,b(k),cs(k,S,1.55,3.4);let be=[.44,-.58,.72];for(let F=0;F<3;F++){let me=k.getObjectByName(`SP_Collar_Gear_${F}`);me&&T.push({obj:me,axis:"y",speed:be[F]})}for(let F=0;F<4;F++){let me=k.getObjectByName(`SP_Collar_SatGear_${F}`);me&&T.push({obj:me,axis:"y",speed:F%2===0?-1.25:1.25})}for(let F=0;F<4;F++){let me=F/4*Math.PI*2+Math.PI*.25;Z(k,Math.cos(me)*1.1,1.58,-Math.sin(me)*1.1,.82,16762467,z)}D.add(k)}let K=rt(e.treeClockwork,"SP_Orrery_Root",!1),ue=[];if(K&&D){K.position.set(0,3.98,0),K.visible=!1,b(K),cs(K,S,1.65,3.6);for(let me=0;me<3;me++){let se=K.getObjectByName(`SP_Orrery_Ring_${me}`);se&&ue.push({obj:se,speed:me===0?.72:me===1?-.48:.3})}let be=K.getObjectByName("SP_Orrery_SideGear_0");be&&T.push({obj:be,axis:"x",speed:1.4}),Z(K,0,.76,0,1.18,16769686,L);let F=K.getObjectByName("SP_Orrery_Sun");F&&Z(F,0,0,0,.92,16759362,L),D.add(K)}let ae=rt(e.bridgeGears,"SP_PondBridge_Root"),Te=[];if(ae){ae.position.set(-4.08,.04,.88),ae.rotation.y=.52,ae.scale.setScalar(.92),ae.visible=!1;let be=new Map;ae.traverse(F=>{if(F.isMesh&&(F.castShadow=!0,F.material)){if(!be.has(F.material.uuid)){let me=F.material.clone();me.emissive=new xe(13211200),me.emissiveIntensity=0,be.set(F.material.uuid,me),Te.push(me)}F.material=be.get(F.material.uuid)}}),b(ae),t.add(ae)}let De=[];[{x:-1.42,z:.96,node:"SP_GroundGear_M",s:.72,speed:.42},{x:-1.08,z:1.18,node:"SP_GroundGear_S",s:.7,speed:-.66},{x:1.46,z:1.12,node:"SP_GroundGear_M",s:.72,speed:-.44},{x:1.8,z:.86,node:"SP_GroundGear_S",s:.68,speed:.68}].forEach((be,F)=>{let me=rt(e.bridgeGears,be.node);me&&(me.position.set(be.x,.014,be.z),me.scale.setScalar(be.s),me.visible=!1,b(me),(be.x<0?t:n).add(me),T.push({obj:me,axis:"y",speed:be.speed}),De.push({obj:me,baseScale:be.s,baseY:.014,delay:F*.08}))});let de=[],w=h?.cottageNodes||[],A=["A","B","C","A"];w.forEach((be,F)=>{let me=A[F%A.length],se=rt(e.cottageKit,`SP_Cottage_Wall_${me}`);if(se){se.visible=!1,b(se);let ye=se.getObjectByName("SP_Cottage_HandM");ye&&T.push({obj:ye,axis:"z",speed:-.22});for(let Be of["SP_Cottage_Gear_0","SP_Cottage_Gear_1","SP_Cottage_Gear_2"]){let Ue=se.getObjectByName(Be);Ue&&T.push({obj:Ue,axis:"z",speed:Be.endsWith("1")?-.78:.56})}be.root.add(se),de.push({obj:se,baseScale:1,baseY:0,delay:F*.06,mode:"scale"})}if(be.roofLocal){let ye=rt(e.cottageKit,`SP_Cottage_Roof_${me}`);ye&&(ye.visible=!1,b(ye),be.roofLocal.add(ye),de.push({obj:ye,baseScale:1,baseY:0,delay:.05+F*.06,mode:"scale"}))}});let U=rt(e.carouselWindmill,"SP_Carousel_GearKit");if(U&&d?.root){U.visible=!1,b(U);let be=U.getObjectByName("SP_Carousel_RingGear");be&&T.push({obj:be,axis:"y",speed:.36}),d.root.add(U),de.push({obj:U,baseScale:1,baseY:0,delay:.08,mode:"scaleY"})}let V=rt(e.carouselWindmill,"SP_Windmill_Root",!1),Y=null;V&&(V.position.set(6.55,.02,-3.95),V.rotation.y=-.65,V.scale.setScalar(.76),V.visible=!1,b(V),cs(V,S,.72,2.5),Y=V.getObjectByName("SP_Windmill_Rotor"),r.add(V));let oe=[],X=u?.woodPoles||[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([be,F],me)=>{let se=rt(e.bridgeGears,"SP_Market_GearPole",!1);if(!se)return;se.position.set(be,0,F),se.rotation.y=be<0?.25:-.25,se.visible=!1,b(se);let ye=se.getObjectByName("SP_Market_PoleGear");ye&&T.push({obj:ye,axis:"z",speed:me%2===0?.85:-.85}),u.marketRoot.add(se),oe.push({obj:se,delay:me*.06})});let W=new Ce;W.visible=!1;let I=rt(e.train,"SP_Train_Engine",!1),le=[],q=[];if(I){W.add(I),cs(I,S,.65,2.5);for(let me=0;me<6;me++){let se=I.getObjectByName(`SP_Train_Wheel_${me}`);se&&le.push(se)}let be=I.getObjectByName("SP_Train_Rod_L"),F=I.getObjectByName("SP_Train_Rod_R");be&&q.push(be),F&&q.push(F)}let fe=new _t;fe.position.set(0,.96,.43),W.add(fe);let ge=new Ce;ge.visible=!1;let Ie=rt(e.train,"SP_Train_Tender");Ie&&ge.add(Ie);let Pe=["SP_Train_Coach_0","SP_Train_Coach_1"].map(be=>{let F=new Ce;F.visible=!1;let me=rt(e.train,be,!1);return me&&(F.add(me),cs(me,S,.7,2.4)),F}),O=[{obj:W,offset:0},{obj:ge,offset:.96},{obj:Pe[0],offset:2.02},{obj:Pe[1],offset:3.3}];O.forEach(be=>{b(be.obj),a.add(be.obj)});let P=_.getLength(),ee=new Ce;ee.name="steampunk-aerial-fleet",ee.visible=!1,b(ee),l.add(ee);let he=rt(e.aerialFleet,"SP_Airship_Root",!1),ve=[];if(he){he.scale.setScalar(1.06),he.position.set(3.2,6.25,-3.55),he.rotation.y=-.58,cs(he,S,.85,2.6);for(let be of["SP_Airship_PropRear","SP_Airship_PropL","SP_Airship_PropR"]){let F=he.getObjectByName(be);F&&ve.push(F)}ee.add(he),R.push({obj:he,basePos:he.position.clone(),baseScale:1.06,ampY:.22,freq:.65,phase:.4,rotAmp:.032})}[{node:"SP_Balloon_Teal",pos:[-7.35,4.75,-4.35],s:.96,phase:0},{node:"SP_Balloon_Red",pos:[-5.35,5.85,-4.65],s:1.22,phase:1.9},{node:"SP_Balloon_Purple",pos:[7.15,5,-3.45],s:1.1,phase:3.4}].forEach(be=>{let F=rt(e.aerialFleet,be.node,!1);F&&(F.position.set(...be.pos),F.scale.setScalar(be.s),cs(F,S,1.35,3.2),ee.add(F),R.push({obj:F,basePos:F.position.clone(),baseScale:be.s,ampY:.25,freq:.58,phase:be.phase,rotAmp:.038}))});let Se=[];[{pos:[-2.85,6.05,-2.55],rotY:.68,s:1.02,phase:.2},{pos:[5.45,5.85,-3.2],rotY:-.78,s:.86,phase:2.4}].forEach(be=>{let F=rt(e.aerialFleet,"SP_MechBird_Root",!1);if(!F)return;F.position.set(...be.pos),F.rotation.y=be.rotY,F.scale.setScalar(be.s),cs(F,S,1.1,2.8);let me=F.getObjectByName("SP_Bird_WingL"),se=F.getObjectByName("SP_Bird_WingR"),ye=F.getObjectByName("SP_Bird_BackGear");ye&&T.push({obj:ye,axis:"y",speed:2}),ee.add(F),Se.push({obj:F,wingL:me,wingR:se,basePos:F.position.clone(),baseScale:be.s,phase:be.phase,baseRotY:be.rotY})});let re=72,Me=new Float32Array(re*3),ce=new Float32Array(re*3),Ae=new ot;Ae.setAttribute("position",new yt(Me,3));let Ne=new In({color:16043388,size:.19,transparent:!0,opacity:0,blending:Zt,depthWrite:!1}),Ve=new vn(Ae,Ne);b(Ve),l.add(Ve);let He=0,qe=0,Re=()=>{qe=1.05;for(let be=0;be<re;be++){let F=Math.random()*Math.PI*2,me=.6+Math.random()*5;Me[be*3]=Math.cos(F)*me,Me[be*3+1]=.3+Math.random()*2.5,Me[be*3+2]=Math.sin(F)*me*.72,ce[be*3]=(Math.random()-.5)*.45,ce[be*3+1]=.9+Math.random()*1.8,ce[be*3+2]=(Math.random()-.5)*.45}Ae.attributes.position.needsUpdate=!0};return{available:!0,getTrainChimneyAnchor:()=>fe,triggerMorphBurst:Re,setPrewarmVisible(be){M&&(M.visible=be),E&&(E.visible=be),k&&(k.visible=be),K&&(K.visible=be),ae&&(ae.visible=be),De.forEach(F=>F.obj.visible=be),de.forEach(F=>F.obj.visible=be),oe.forEach(F=>F.obj.visible=be),V&&(V.visible=be),O.forEach(F=>F.obj.visible=be),ee.visible=be},update(be){let{progress:F,dt:me,elapsed:se,nightFactor:ye,speedFactor:Be,openAngleDeg:Ue,explodedAmt:tt,trainProgress:mt,windmillAngle:Ot}=be,Ke=ll(F),$t=Ue>=166,Wt=Ue>20;Math.abs(F-He)>.002&&qe<.25&&Re(),He=F;let jt=hs(Ke.core),ti=Wt&&Ke.core>.01;if(M&&(M.visible=ti,M.scale.set(ke(.9,1,jt),Math.max(.01,jt),ke(.9,1,jt))),E&&(E.visible=ti,E.scale.set(ke(.9,1,jt),Math.max(.01,jt),ke(.9,1,jt))),c?.waistTier?.length){let Oe=Ze(1-Ke.core*1.15,0,1),Dt=ke(.38,1,Oe);c.waistTier.forEach($e=>{$e.visible=Ke.core<.85,$e.scale.set(Dt,ke(.6,1,Oe),Dt)})}if(c?.setWaistClearance&&c.setWaistClearance(Ke.core),k&&(k.visible=ti,k.scale.set(ke(.35,1,jt),ke(.42,1,jt),ke(.35,1,jt))),z.forEach((Oe,Dt)=>{let $e=.86+Math.sin(se*5.2+Dt*1.7)*.14;Oe.mat.opacity=Ke.core*.68*$e}),K){let Oe=hs(Ke.orrery);K.visible=Wt&&Ke.orrery>.01,K.scale.setScalar(Math.max(.01,Oe*1.12)),K.position.y=ke(3.58,3.98,Ze(Oe,0,1.08))}L.forEach((Oe,Dt)=>{let $e=.9+Math.sin(se*2.8+Dt*2.1)*.1;Oe.mat.opacity=Ke.orrery*.72*$e}),ue.forEach(Oe=>{Oe.obj.rotation.y+=me*Oe.speed*(.25+Be*.75)});let ne=Ke.bridge??Ke.ground;if(ae){let Oe=hs(ne);if(ae.visible=Wt&&ne>.01,ae.visible){ae.scale.set(.92*Math.max(.01,Oe),.92*Math.max(.01,Ze(ne*1.15,0,1)),.92*Math.max(.01,Oe)),ae.position.y=.04-(1-Ze(ne,0,1))*.12;let Dt=ne>.1&&ne<.9?Math.sin(ne*Math.PI)*.55:0;Te.forEach($e=>$e.emissiveIntensity=Dt)}}De.forEach(Oe=>{let Dt=Ze((Ke.ground-Oe.delay)/Math.max(.08,1-Oe.delay),0,1),$e=hs(Dt);Oe.obj.visible=Wt&&Dt>.01,Oe.obj.visible&&(Oe.obj.scale.setScalar(Math.max(.005,Oe.baseScale*$e)),Oe.obj.position.y=Oe.baseY-(1-Ze(Dt,0,1))*.06)}),de.forEach(Oe=>{let Dt=Ze((Ke.buildings-Oe.delay)/Math.max(.08,1-Oe.delay),0,1),$e=hs(Dt);Oe.obj.visible=Wt&&Dt>.01,Oe.obj.visible&&(Oe.mode==="scaleY"?Oe.obj.scale.set(Oe.baseScale,Math.max(.01,Oe.baseScale*$e),Oe.baseScale):Oe.obj.scale.setScalar(Math.max(.01,Oe.baseScale*$e)))});let Le=Ke.market??Ke.buildings;if(oe.forEach(Oe=>{let Dt=Ze((Le-Oe.delay)/Math.max(.1,1-Oe.delay),0,1),$e=hs(Dt);Oe.obj.visible=Wt&&Dt>.02,Oe.obj.visible&&Oe.obj.scale.set(1,Math.max(.01,$e),1)}),V){let Oe=Ze((Ke.buildings-.12)/.88,0,1);V.visible=Wt&&Oe>.02,V.scale.setScalar(.76*Math.max(.01,hs(Oe))),Y&&(Y.rotation.z=-Ot)}let Ye=Ke.trainSteam,dt=Ye>.015;O.forEach(Oe=>{let Dt=((mt-Oe.offset/P)%1+1)%1,$e=_.getPointAt(Dt),gn=_.getTangentAt(Dt),H=$t?tt>.05?$e.x<0?o:a:l:$e.x<0?o:a;Oe.obj.parent!==H&&H.add(Oe.obj);let te=!$t&&Math.abs($e.x)<.98;Oe.obj.visible=Ue>35&&!te&&dt,Oe.obj.scale.setScalar(1.22*Math.max(.01,Ye));let pe=H===l?$e.y+.02+tt*g[4].offsetY:$e.y+.02;Oe.obj.position.set($e.x,pe,$e.z),Oe.obj.rotation.set(0,Math.atan2(gn.x,gn.z),0)});let at=se*5.2*Be;le.forEach(Oe=>Oe.rotation.x=at),q.forEach(Oe=>{Oe.position.y=.14+Math.sin(at)*.04,Oe.position.z=.02+Math.cos(at)*.045});let At=Math.max(.15,Be);T.forEach(Oe=>{Oe.obj.rotation[Oe.axis]+=me*Oe.speed*At});let Bt=Ue>140&&Ke.aerial>.01;if(ee.visible=Bt,Bt){let Oe=Ze(Ke.aerial,0,1),Dt=hs(Oe);R.forEach(($e,gn)=>{let H=Math.sin(se*$e.freq+$e.phase);$e.obj.scale.setScalar(Math.max(.01,$e.baseScale*Dt)),$e.obj.position.y=ke($e.basePos.y+.9,$e.basePos.y,Oe)+H*$e.ampY,$e.obj.position.x=$e.basePos.x+Math.sin(se*.35+gn*1.7)*.22,$e.obj.rotation.z=Math.sin(se*.55+$e.phase)*$e.rotAmp}),ve.forEach(($e,gn)=>{$e.rotation.z+=me*(gn===0?9.5:13)*At}),Se.forEach($e=>{let gn=Math.sin(se*5.8+$e.phase)*.52;$e.wingL&&($e.wingL.rotation.z=gn),$e.wingR&&($e.wingR.rotation.z=-gn),$e.obj.scale.setScalar(Math.max(.01,$e.baseScale*Dt)),$e.obj.position.y=ke($e.basePos.y+.8,$e.basePos.y,Oe)+Math.sin(se*1.4+$e.phase)*.2,$e.obj.position.x=$e.basePos.x+Math.cos(se*.45+$e.phase)*.36,$e.obj.rotation.y=$e.baseRotY+Math.sin(se*.45+$e.phase)*.14})}let mn=Ze(F*1.25,0,1);if(S.forEach(Oe=>{Oe.mat.emissiveIntensity=ke(Oe.day,Oe.night,ye)*Math.max(.2,mn)}),qe>0){qe=Math.max(0,qe-me),Ve.visible=!0,Ne.opacity=Math.min(.85,qe*1);for(let Oe=0;Oe<re;Oe++)Me[Oe*3]+=ce[Oe*3]*me,Me[Oe*3+1]+=ce[Oe*3+1]*me,Me[Oe*3+2]+=ce[Oe*3+2]*me;Ae.attributes.position.needsUpdate=!0}else Ve.visible=!1}}}var hl=new B(.6614,-.7466,.0719).normalize(),i1=[{glyph:"\u264C",glyphPos:[-.56,.66],glyphColor:"#f7d282",x:-5.75,y:3.1,z:-14,s:1.24,hero:!0,lineColor:16107636,starColor:16775396,pts:[[-1.62,-.74,1.28],[-.98,.04,1.06],[-.66,-.46,.9],[-.78,-.92,.74],[-.46,-1.32,.78],[.24,.42,1.18],[.68,.24,.8],[.88,-.2,1.34],[.14,.82,.84],[.58,1.26,1.04],[1.36,1.56,.76],[1.32,1.12,.68],[.94,1.02,.72]],edges:[[0,1],[1,5],[5,6],[6,7],[7,2],[2,0],[2,3],[3,4],[5,8],[8,9],[9,10],[10,11],[11,12],[12,9]]},{glyph:"\u264E",glyphPos:[-.08,-.02],glyphColor:"#f5c28e",x:6.15,y:2.95,z:-14,s:1.22,hero:!0,lineColor:15906950,starColor:16774888,pts:[[.02,1.2,1.34],[1.06,.48,1.18],[-.54,.46,.84],[-1.12,.16,1.06],[-1.4,.48,.72],[.72,-.48,1.14],[-.22,-.84,.92],[-.32,-1.2,.74]],edges:[[0,1],[0,2],[2,3],[3,4],[0,5],[1,5],[5,6],[6,7]]},{x:-11.4,y:3.95,z:-13,s:.82,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-1.35,.25,.92],[-.45,.05,1.18],[.42,.35,.96],[1.15,-.25,.84],[-.85,-.58,.88]],edges:[[0,1],[1,2],[2,3],[1,4]]},{x:-10.8,y:1.35,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.95,.45,.96],[-.25,.75,1.08],[.55,.38,.92],[.15,-.42,1.02],[-.68,-.52,.86],[.95,-.25,.82]],edges:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,5]]},{x:11.4,y:4,z:-13,s:.8,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-.85,.55,.92],[-.08,.12,1.2],[.82,.62,1.06],[.18,-.68,.92],[.95,-.45,.84]],edges:[[0,1],[1,2],[1,3],[3,4]]},{x:10.9,y:1.45,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.92,-.42,.88],[-.28,.12,.96],[.26,-.06,1.16],[.76,.52,.94],[1.15,.22,.82],[.55,-.68,.86]],edges:[[0,1],[1,2],[2,3],[3,4],[2,5]]},{x:-16,y:2.85,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.05,-.38,.96],[-.15,.22,1.24],[.88,.62,1.05],[.35,-.42,.94],[-.22,-.88,.85]],edges:[[0,1],[1,2],[1,3],[3,4],[0,3]]},{x:16,y:2.95,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.08,.32,1.02],[-.28,.58,1.2],[.42,.12,.98],[1.05,-.35,.9],[.22,-.72,.92]],edges:[[0,1],[1,2],[2,3],[2,4]]},{x:-6.2,y:3.15,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-1.02,.28,.98],[-.22,.65,1.22],[.48,.16,1.04],[1.08,-.28,.88],[.12,-.58,.92]],edges:[[0,1],[1,2],[2,3],[1,4],[4,2]]},{x:6.4,y:3.05,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-.92,-.28,.94],[-.18,.56,1.24],[.62,.42,1.06],[.92,-.36,.92],[-.08,-.74,.88]],edges:[[0,1],[1,2],[2,3],[3,0],[0,4]]}];function s1(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,r=t.createRadialGradient(n,s,0,n,s,n*.72);r.addColorStop(0,"rgba(255,255,252,0.88)"),r.addColorStop(.14,"rgba(255,244,218,0.44)"),r.addColorStop(.38,"rgba(204,224,255,0.11)"),r.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=r,t.fillRect(0,0,i,i);let o=n*.95,a=n*.86,l=n*.095;t.beginPath(),t.moveTo(n,s-o),t.quadraticCurveTo(n+l,s-l,n+a,s),t.quadraticCurveTo(n+l,s+l,n,s+o),t.quadraticCurveTo(n-l,s+l,n-a,s),t.quadraticCurveTo(n-l,s-l,n,s-o),t.closePath();let c=t.createRadialGradient(n,s,0,n,s,o);c.addColorStop(0,"rgba(255,255,255,1.0)"),c.addColorStop(.24,"rgba(255,252,244,0.98)"),c.addColorStop(.68,"rgba(255,238,205,0.72)"),c.addColorStop(1,"rgba(255,230,192,0.0)"),t.fillStyle=c,t.fill();let h=t.createRadialGradient(n,s,0,n,s,n*.16);h.addColorStop(0,"rgba(255,255,255,1.0)"),h.addColorStop(.55,"rgba(255,254,248,0.92)"),h.addColorStop(1,"rgba(255,250,235,0.0)"),t.fillStyle=h,t.beginPath(),t.arc(n,s,n*.16,0,Math.PI*2),t.fill();let u=new Ts(e);return u.colorSpace=Vt,u}function r1(i,e="#f8dc9e"){if(typeof document>"u")return null;let t=256,n=document.createElement("canvas");n.width=n.height=t;let s=n.getContext("2d");s.clearRect(0,0,t,t),s.textAlign="center",s.textBaseline="middle";let r=`${i}\uFE0E`;s.font='300 132px "Segoe UI Symbol", "Apple Symbols", "Cambria Math", Georgia, serif',s.shadowColor=e,s.shadowBlur=22,s.fillStyle=e,s.globalAlpha=.88,s.fillText(r,t*.5,t*.52),s.shadowBlur=6,s.fillStyle="#fff9ee",s.globalAlpha=.96,s.fillText(r,t*.5,t*.52);let o=new Ts(n);return o.colorSpace=Vt,o}function o1(){let i=new it(42,64,48),e={uTime:{value:0},uOpacity:{value:0},uMwNormal:{value:hl.clone()}},t=new Ut({uniforms:e,side:en,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `});return{mesh:new C(i,t),uniforms:e}}function a1(i,e,t=.092,n=1.56){let s=[],r=[],o=[],a=0;for(let[u,d]of e){let f=d[0]-u[0],y=d[1]-u[1],_=Math.hypot(f,y)+1e-6,g=-y/_*t,p=f/_*t;s.push(u[0]-g,u[1]-p,0,u[0]+g,u[1]+p,0,d[0]+g,d[1]+p,0,d[0]-g,d[1]-p,0),r.push(0,0,0,1,1,1,1,0),o.push(a,a+1,a+2,a,a+2,a+3),a+=4}let l=new ot;l.setAttribute("position",new ct(s,3)),l.setAttribute("uv",new ct(r,2)),l.setIndex(o);let c={uColor:{value:new xe(i)},uOpacity:{value:0},uBoost:{value:n}},h=new Ut({uniforms:c,transparent:!0,depthWrite:!1,blending:Zt,toneMapped:!1,side:vt,vertexShader:`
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
    `});return{mesh:new C(l,h),uniforms:c}}function l1(i,e,t){let n=new Mt(e,t);n.translate(e*.5,0,0);let s={uColor:{value:new xe(i)},uOpacity:{value:0}},r=new Ut({uniforms:s,transparent:!0,depthWrite:!1,blending:Zt,toneMapped:!1,side:vt,vertexShader:`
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
    `}),o=new C(n,r);return o.visible=!1,{mesh:o,uniforms:s}}function Ep(i,e,t){let n=new Ce;n.name="zodiac-celestial-sky",n.visible=!1,t(n),i.add(n);let s=s1()||e,r=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,o=o1();o.mesh.renderOrder=-10,n.add(o.mesh);let a=1500,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a),u=new Float32Array(a),d=20261223,f=()=>(d=d*1664525+1013904223>>>0,d/4294967296),y=[new xe(16775920),new xe(14085887),new xe(16572590),new xe(15325439)],_=[new xe(16776694),new xe(10941183),new xe(16770744),new xe(16176383)],g=new B(0,0,1).cross(hl).normalize(),p=new B().crossVectors(hl,g).normalize(),v=new B;for(let L=0;L<a;L++){let G=L<Math.floor(a*.45),N=L<16||L>=675&&L<697;if(G){let ue=0;do{let ae=f()*Math.PI*2,Te=(f()+f()+f()-1.5)*.16;v.copy(g).multiplyScalar(Math.cos(ae)).addScaledVector(p,Math.sin(ae)).addScaledVector(hl,Te).normalize(),ue++}while(v.y<-.34&&ue<8)}else{let ue=f()*Math.PI*2,ae=-.34+f()*1.32,Te=Math.sqrt(Math.max(0,1-ae*ae));v.set(Te*Math.cos(ue),ae,Te*Math.sin(ue))}let Q=32+f()*7;l[L*3]=v.x*Q,l[L*3+1]=v.y*Q,l[L*3+2]=v.z*Q;let Z=G?_:y,K=N&&G?L%2===0?_[1]:_[2]:Z[Math.floor(f()*Z.length)];c[L*3]=K.r,c[L*3+1]=K.g,c[L*3+2]=K.b,N?h[L]=1.05+f()*.65:G?h[L]=.14+Math.pow(f(),2.6)*.34:h[L]=.16+Math.pow(f(),2.4)*.38,u[L]=f()*Math.PI*2}[{x:-1.4,y:1.5,z:-26,col:10810623,size:1.75},{x:.4,y:3.1,z:-26.5,col:16775132,size:1.85},{x:2.1,y:4.9,z:-25.8,col:10416383,size:1.95},{x:1.5,y:2,z:-26.2,col:16770222,size:1.55},{x:-3.2,y:-.2,z:-26.4,col:16771258,size:1.6},{x:3.8,y:6.4,z:-25.5,col:11990271,size:1.65},{x:-.6,y:5.3,z:-26.8,col:16775654,size:1.45}].forEach((L,G)=>{let N=a-1-G;l[N*3]=L.x,l[N*3+1]=L.y,l[N*3+2]=L.z;let Q=new xe(L.col);c[N*3]=Q.r,c[N*3+1]=Q.g,c[N*3+2]=Q.b,h[N]=L.size,u[N]=G*1.15});let m=new ot;m.setAttribute("position",new yt(l,3)),m.setAttribute("aColor",new yt(c,3)),m.setAttribute("aSize",new yt(h,1)),m.setAttribute("aPhase",new yt(u,1));let b={uTime:{value:0},uOpacity:{value:0},uMap:{value:s},uPixelRatio:{value:r}},S=new Ut({uniforms:b,transparent:!0,depthWrite:!1,blending:Zt,toneMapped:!1,vertexShader:`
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
    `}),T=new vn(m,S);T.renderOrder=-5,n.add(T);let R=[],M=[],E=[];i1.forEach(L=>{let G=new Ce;G.position.set(L.x,L.y,L.z),G.lookAt(0,L.y*.45,0);let N=L.edges.map(([w,A])=>[[L.pts[w][0]*L.s,L.pts[w][1]*L.s],[L.pts[A][0]*L.s,L.pts[A][1]*L.s]]),Q=a1(L.lineColor,N,L.hero?.078:.052,L.hero?1.42:1.05);Q.mesh.renderOrder=-2,G.add(Q.mesh),R.push({u:Q.uniforms,hero:!!L.hero});let Z=L.pts.length,K=new Float32Array(Z*3),ue=new Float32Array(Z),ae=new Float32Array(Z);L.pts.forEach(([w,A,U=1],V)=>{K[V*3]=w*L.s,K[V*3+1]=A*L.s,K[V*3+2]=.03,ue[V]=(L.hero?1.14:.68)*U,ae[V]=V*1.53+L.x*.3});let Te=new ot;Te.setAttribute("position",new yt(K,3)),Te.setAttribute("aSize",new yt(ue,1)),Te.setAttribute("aPhase",new yt(ae,1));let De={uTime:{value:0},uOpacity:{value:0},uColor:{value:new xe(L.starColor)},uMap:{value:s},uPixelRatio:{value:r},uBoost:{value:L.hero?1.52:1.08}},j=new Ut({uniforms:De,transparent:!0,depthWrite:!1,blending:Zt,toneMapped:!1,vertexShader:`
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
      `}),de=new vn(Te,j);if(de.renderOrder=-1,G.add(de),M.push({u:De,hero:!!L.hero}),L.glyph){let w=r1(L.glyph,L.glyphColor);if(w){let A=new Yn({map:w,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1}),U=new hi(A);U.position.set(L.glyphPos[0]*L.s,L.glyphPos[1]*L.s,.06),U.scale.set(1.36,1.36,1),U.renderOrder=0,G.add(U),E.push({mat:A,hero:!!L.hero})}}n.add(G)});let k=[{startX:-7.8,startY:3.15,vx:-3.2,vy:-1.55,z:-13.8,col:9368319,len:3.5,w:.3,dur:3,period:4.4,phase:.9},{startX:2.6,startY:4.45,vx:-3.4,vy:-1.6,z:-13.8,col:16769180,len:3.6,w:.29,dur:3.1,period:4.6,phase:2.1},{startX:11,startY:3.05,vx:-3.1,vy:-1.45,z:-13.6,col:16768162,len:3.3,w:.28,dur:3,period:4.5,phase:1.7},{startX:-14.8,startY:3.65,vx:.6,vy:-1.45,vz:3.1,z:-1.2,col:10154239,len:3.4,w:.29,dur:3,period:4.6,phase:1.5,side:!0},{startX:7.4,startY:3.75,vx:3.2,vy:-1.48,z:13.8,col:16769704,len:3.4,w:.29,dur:3,period:4.7,phase:2.7}].map(L=>{let G=l1(L.col,L.len,L.w);return L.side?(G.mesh.rotation.y=Math.PI*.5,G.mesh.rotation.z=Math.atan2(-L.vy,Math.hypot(L.vx,L.vz||0))):(G.mesh.rotation.z=Math.atan2(-L.vy,-L.vx),L.z>0&&(G.mesh.rotation.y=Math.PI)),G.mesh.renderOrder=1,n.add(G.mesh),{...L,...G}}),z={opacity:0};return{skyRoot:n,flareTex:s,update(L,G,N){n.visible=L,L&&(o.uniforms.uTime.value=N,o.uniforms.uOpacity.value=G,b.uTime.value=N,b.uOpacity.value=G*.96,R.forEach((Q,Z)=>{let K=.9+Math.sin(N*1.45+Z*1.2)*.1;Q.u.uOpacity.value=G*(Q.hero?.95:.54)*K}),M.forEach(Q=>{Q.u.uTime.value=N,Q.u.uOpacity.value=G*(Q.hero?1:.64)}),E.forEach((Q,Z)=>{Q.mat.opacity=G*(Q.hero?.96:.62)*(.92+Math.sin(N*1.3+Z)*.08)}),k.forEach(Q=>{let Z=(N+Q.phase)%Q.period;if(Z<Q.dur){let K=Z/Q.dur,ue=Q.vz||0;Q.mesh.position.set(Q.startX+Q.vx*K,Q.startY+Q.vy*K,Q.z+ue*K);let ae=Math.sin(Math.pow(K,.85)*Math.PI);Q.uniforms.uOpacity.value=G*ae*.96,Q.mesh.visible=!0}else Q.mesh.visible=!1}))},haloRing:{rotation:{z:0}},haloRingMat:z,hsMat:z,lineMats:[],starMats:[],nebulaMats:[],meteors:[]}}function di(i,e,t=.72,n=2.8){let s=new Set;i.traverse(r=>{if(!r.isMesh||!r.material)return;let o=r.material;if(s.has(o.uuid))return;let a=o.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")){s.add(o.uuid);let l=a.includes("StarGlow")||a.includes("CyanGlow"),c=a.includes("RibbonGlow");e.push({mat:o,day:l?1.65:c?.16:t,night:l?3.6:c?.34:n})}})}function Mo(i){let e=Ze(i,0,1);return 1-Math.pow(1-e,3)}function c1(i,e,t){let n=new Ce;n.name="zodiac-pond-constellation",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let s=[[-.78,-.22],[-.42,.08],[-.14,-.18],[.18,.14],[.58,-.05],[.84,.24],[-.52,.38],[.02,.42],[.46,.36]],r=[[0,1],[1,2],[2,3],[3,4],[4,5],[1,6],[6,7],[7,3],[7,8],[8,4]],o=[];for(let[d,f]of r)o.push(s[d][0],0,s[d][1],s[f][0],0,s[f][1]);let a=new ot;a.setAttribute("position",new ct(o,3));let l=new Nt({color:14676735,transparent:!0,opacity:0,blending:Zt,depthWrite:!1});n.add(new Xt(a,l));let c=[];for(let[d,f]of s)c.push(d,.004,f);let h=new ot;h.setAttribute("position",new ct(c,3));let u=new In({color:16773822,map:e,size:.44,transparent:!0,opacity:0,blending:Zt,depthWrite:!1});return n.add(new vn(h,u)),i.add(n),{grp:n,lineMat:l,ptMat:u}}function Mp(i){let{zodAssets:e,leftTerrain:t,rightTerrain:n,rightArch:s,leftArch:r,leftKinetic:o,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,trackCurve:y,EXPLODED_LAYERS:_,glowHaloMap:g,bookCoverMat:p,markIgnore:v}=i;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Eo(0)};let x=[],m=[],b=[],S=(q,fe,ge,Ie,Pe,O,P=.65)=>{if(!g||!q)return;let ee=new Yn({map:g,color:O,transparent:!0,opacity:0,blending:Zt,depthWrite:!1}),he=new hi(ee);he.position.set(fe,ge,Ie),he.scale.set(Pe,Pe,1),v(he),q.add(he),b.push({mat:ee,baseOp:P})},T=rt(e.treeCelestial,"ZOD_TreePlaza_Left"),R=rt(e.treeCelestial,"ZOD_TreePlaza_Right");T&&(T.position.set(0,0,-.35),T.visible=!1,v(T),t.add(T)),R&&(R.position.set(0,0,-.35),R.visible=!1,v(R),n.add(R));let M=c?.treeSpinGroup||c?.treeWrap,E=rt(e.treeCelestial,"ZOD_TreeSpiral_Root",!1);if(E&&M){E.visible=!1,v(E),di(E,x,1.15,2.8);let q=E.getObjectByName("ZOD_OrbitRing_0"),fe=E.getObjectByName("ZOD_OrbitRing_1");q&&m.push({obj:q,axis:"y",speed:.42}),fe&&m.push({obj:fe,axis:"y",speed:-.58}),M.add(E)}let D=rt(e.treeCelestial,"ZOD_StarTopper_Root",!1);if(D&&M){D.position.set(0,4.02,0),D.visible=!1,v(D),di(D,x,1.55,3.6);let q=D.getObjectByName("ZOD_Top_Star"),fe=D.getObjectByName("ZOD_OrbitRing_Top0"),ge=D.getObjectByName("ZOD_OrbitRing_Top1");q&&m.push({obj:q,axis:"y",speed:.68}),fe&&m.push({obj:fe,axis:"y",speed:-.82}),ge&&m.push({obj:ge,axis:"y",speed:.52}),S(D,0,.54,0,1.15,16770202,.22),M.add(D)}let k=c1(t,g,v),z=[],L=h?.cottageNodes||[],G=["A","B","C","A"];L.forEach((q,fe)=>{let ge=G[fe%G.length],Ie=rt(e.cottageKit,`ZOD_Cottage_Wall_${ge}`);if(Ie&&(Ie.visible=!1,v(Ie),di(Ie,x,.9,2.8),q.root.add(Ie),z.push({obj:Ie,baseScale:1,delay:fe*.06,mode:"scale"})),q.roofLocal){let Pe=rt(e.cottageKit,`ZOD_Cottage_Roof_${ge}`);if(Pe){Pe.visible=!1,v(Pe),di(Pe,x,.9,2.8);let O=Pe.getObjectByName("ZOD_OrbitRing_CotB");O&&m.push({obj:O,axis:"y",speed:.75}),q.roofLocal.add(Pe),z.push({obj:Pe,baseScale:1,delay:.05+fe*.06,mode:"scale"})}}});let N=rt(e.carouselWindmill,"ZOD_Carousel_Kit");if(N&&d?.root){N.visible=!1,v(N);let q=N.getObjectByName("ZOD_Carousel_RingGear");q&&m.push({obj:q,axis:"y",speed:.25}),d.root.add(N),z.push({obj:N,baseScale:1,delay:.06,mode:"scaleY"})}let Q=rt(e.carouselWindmill,"ZOD_Carousel_Canopy",!1);if(Q&&(d?.deck||d?.root)){Q.visible=!1,v(Q),di(Q,x,1,2.8);let q=Q.getObjectByName("ZOD_Carousel_Crown");q&&m.push({obj:q,axis:"y",speed:.7}),(d.deck||d.root).add(Q),z.push({obj:Q,baseScale:1,delay:.1,mode:"scaleY"})}let Z=rt(e.carouselWindmill,"ZOD_Pegasus_Root",!1),K=null,ue=null;Z&&(Z.position.set(-4.8,.02,-2.3),Z.rotation.y=.72,Z.scale.setScalar(1.32),Z.visible=!1,v(Z),di(Z,x,1.2,3),K=Z.getObjectByName("ZOD_Peg_WingL"),ue=Z.getObjectByName("ZOD_Peg_WingR"),S(Z,0,.45,0,.92,9287423,.42),r.add(Z),z.push({obj:Z,baseScale:1.32,delay:.14,mode:"scale"}));let ae=rt(e.carouselWindmill,"ZOD_Windmill_Root",!1),Te=null;ae&&(ae.position.set(6.55,.02,-3.95),ae.rotation.y=-.65,ae.scale.setScalar(.76),ae.visible=!1,v(ae),di(ae,x,.85,2.7),Te=ae.getObjectByName("ZOD_Windmill_Rotor"),s.add(ae));let De=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([q,fe],ge)=>{let Ie=rt(e.carouselWindmill,"ZOD_Market_StarPole",!1);if(!Ie)return;Ie.position.set(q,0,fe),Ie.rotation.y=q<0?.25:-.25,Ie.visible=!1,v(Ie),di(Ie,x,1.3,3.2);let Pe=Ie.getObjectByName("ZOD_PoleStar");Pe&&m.push({obj:Pe,axis:"y",speed:ge%2===0?.95:-.95}),u.marketRoot.add(Ie),De.push({obj:Ie,delay:ge*.06})});let j=new Ce;j.visible=!1;let de=rt(e.train,"ZOD_Train_Engine",!1),w=[],A=[];if(de){j.add(de),di(de,x,.85,2.8);for(let ge=0;ge<6;ge++){let Ie=de.getObjectByName(`ZOD_Train_Wheel_${ge}`);Ie&&w.push(Ie)}let q=de.getObjectByName("ZOD_Train_Rod_L"),fe=de.getObjectByName("ZOD_Train_Rod_R");q&&A.push(q),fe&&A.push(fe)}let U=new Ce;U.visible=!1;let V=rt(e.train,"ZOD_Train_Tender",!1);V&&(U.add(V),di(V,x,1.25,3.2));let Y=["ZOD_Train_Coach_0","ZOD_Train_Coach_1"].map(q=>{let fe=new Ce;fe.visible=!1;let ge=rt(e.train,q,!1);return ge&&(fe.add(ge),di(ge,x,.85,2.7)),fe}),oe=[{obj:j,offset:0},{obj:U,offset:.96},{obj:Y[0],offset:2.02},{obj:Y[1],offset:3.3}];oe.forEach(q=>{v(q.obj),a.add(q.obj)});let X=y.getLength(),W=Ep(l,g,v),I=p?p.color.clone():null,le=new xe(991044);return{available:!0,setPrewarmVisible(q){T&&(T.visible=q),R&&(R.visible=q),E&&(E.visible=q),D&&(D.visible=q),k.grp.visible=q,z.forEach(fe=>fe.obj.visible=q),De.forEach(fe=>fe.obj.visible=q),ae&&(ae.visible=q),oe.forEach(fe=>fe.obj.visible=q),W.skyRoot.visible=q},update(q){let{progress:fe,dt:ge,elapsed:Ie,nightFactor:Pe,speedFactor:O,openAngleDeg:P,explodedAmt:ee,trainProgress:he,windmillAngle:ve}=q,$=Eo(fe),Se=P>=166,J=P>20,re=fe>.002;p&&I&&p.color.copy(I).lerp(le,$.atmosphere);let Me=Mo($.core),ce=re&&J&&$.core>.01;if(T&&(T.visible=ce,T.scale.set(ke(.92,1,Me),Math.max(.01,Me),ke(.92,1,Me))),R&&(R.visible=ce,R.scale.set(ke(.92,1,Me),Math.max(.01,Me),ke(.92,1,Me))),E&&(E.visible=ce,E.scale.set(ke(.86,1,Me),Math.max(.01,Me),ke(.86,1,Me))),D){let Re=Mo($.topper);D.visible=re&&J&&$.topper>.01,D.scale.setScalar(Math.max(.01,Re*1.08)),D.position.y=ke(3.75,4.02,Re)}if(k.grp.visible=re&&J&&$.pond>.01,k.grp.visible){let Re=.86+Math.sin(Ie*2.2)*.14;k.lineMat.opacity=$.pond*.94*Re,k.ptMat.opacity=$.pond*1*Re}if(z.forEach(Re=>{let be=Ze(($.buildings-Re.delay)/Math.max(.08,1-Re.delay),0,1),F=Mo(be);Re.obj.visible=re&&J&&be>.01,Re.obj.visible&&(Re.mode==="scaleY"?Re.obj.scale.set(Re.baseScale,Math.max(.01,Re.baseScale*F),Re.baseScale):Re.obj.scale.setScalar(Math.max(.01,Re.baseScale*F)))}),Z?.visible){let Re=Math.sin(Ie*2.4)*.16;K&&(K.rotation.z=Re),ue&&(ue.rotation.z=-Re)}if(De.forEach(Re=>{let be=Ze(($.market-Re.delay)/Math.max(.1,1-Re.delay),0,1),F=Mo(be);Re.obj.visible=re&&J&&be>.02,Re.obj.visible&&Re.obj.scale.set(1,Math.max(.01,F),1)}),ae){let Re=Ze(($.buildings-.12)/.88,0,1);ae.visible=re&&J&&Re>.02,ae.scale.setScalar(.76*Math.max(.01,Mo(Re))),Te&&(Te.rotation.z=-ve)}let Ae=re&&$.trainZodiac>.015;oe.forEach(Re=>{let be=((he-Re.offset/X)%1+1)%1,F=y.getPointAt(be),me=y.getTangentAt(be),se=Se?ee>.05?F.x<0?o:a:l:F.x<0?o:a;Re.obj.parent!==se&&se.add(Re.obj);let ye=!Se&&Math.abs(F.x)<.98;Re.obj.visible=P>35&&!ye&&Ae,Re.obj.scale.setScalar(1.22*Math.max(.01,$.trainZodiac));let Be=se===l?F.y+.02+ee*_[4].offsetY:F.y+.02;Re.obj.position.set(F.x,Be,F.z),Re.obj.rotation.set(0,Math.atan2(me.x,me.z),0)});let Ne=Ie*5.2*O;w.forEach(Re=>Re.rotation.x=Ne),A.forEach(Re=>{Re.position.y=.14+Math.sin(Ne)*.04,Re.position.z=.02+Math.cos(Ne)*.045});let Ve=Math.max(.2,O);m.forEach(Re=>{Re.obj.rotation[Re.axis]+=ge*Re.speed*Ve}),b.forEach((Re,be)=>{let F=.85+Math.sin(Ie*3.1+be*1.9)*.15;Re.mat.opacity=$.topper*Re.baseOp*F});let He=re&&P>90&&$.sky>.01;W.update(He,$.sky,Ie);let qe=Ze(fe*1.2,0,1);x.forEach(Re=>{Re.mat.emissiveIntensity=ke(Re.day,Re.night,Pe)*Math.max(.2,qe)})}}}var NE=Rr-.34,HE=ui*.5-.34;function bp(i,e,t,n=null,s=null,r=null){let o=i.materials,a=nl(20261225),l=new Ce;l.name="left-page-content";let c=new Ce;c.name="right-page-content";let h=new Ce;h.name="spine-vfold-content",h.position.set(0,-Fi,0),t.leftPageSurface.add(l),t.rightPageSurface.add(c),t.spineCenterGroup.add(h);let u=new Ce,d=new Ce,f=new Ce;l.add(u,d,f);let y=new Ce,_=new Ce,g=new Ce;c.add(y,_,g);let p=new Ce;h.add(p);let v=new Ce;v.name="layer-fx";let x=(W,I,le="solid",q=[],fe=.05)=>(W.name=I,W.userData.clipEntity=I,W.userData.clipCategory=le,W.userData.clipAllowWith=q,W.userData.clipShrink=fe,W),m=W=>(W.userData.clipIgnore=!0,W),b=[],S=(W,I)=>{W.traverse(le=>{le.isMesh&&(le.userData.landmarkId=I,b.push(le))})},T=[],R=[],M=[],E=[],D=new Dn([new B(-5.85,.08,1.9),new B(-5.15,.08,4.08),new B(-2.5,.08,4.28),new B(0,.08,4.28),new B(2.5,.08,4.28),new B(5.15,.08,4.08),new B(5.85,.08,1.9),new B(5.75,.08,.25),new B(4.25,.08,-.95),new B(2.72,.08,-2.25),new B(0,.08,-2.75),new B(-2.72,.08,-2.25),new B(-4.25,.08,-.95),new B(-5.75,.08,.25)],!0,"catmullrom",.45);h1(u,y,o,D),u1(u,y,o,a),n&&n.pond&&n.props?op(u,o,n,e,T,M,S,x):d1(u,o,e,T,M,S,x);let k=n&&n.cottage?ap(d,_,o,n,e,T,M,E,S,x,m):Vf(d,_,o,e,T,M,E,S,x,m),z=n&&n.market?lp(_,o,n,e,T,M,S,x,m):Wf(_,o,e,T,M,S,x,m),L=n&&n.carouselWindmill?cp(d,o,n,e,S,x,m):Xf(d,o,e,S,x,m),G=Yf(_,o,e,S,x,m);f1(d,_,o,e,a,x,m),xp(u,y,d,_,o,T,m);let N=qf(p,u,y,o,i.glowHaloMap,e,T,R,M,S,x,m),Q=rt(r?.treeCelestial,"ZOD_TreeGarlands_Root",!0),Z=Q?.getObjectByName("ZOD_Garlands_Waist")||null;if(Q&&N?.treeSpinGroup){m(Q);let W=new Set;Q.traverse(I=>{if(!I.isMesh||!I.material)return;(I.material.name||"").includes("Bulb")&&!W.has(I.material.uuid)&&(W.add(I.material.uuid),R.push({mat:I.material,phase:.7}))}),N.treeSpinGroup.add(Q)}let K=n&&n.train?hp(v,f,g,o,n,e,D,T,M,S,x,m,fn):$f(v,f,g,o,e,D,M,S,x,m,fn),ue=n&&n.pond?up(f,n,S,x):p1(f,o,S,x),ae=m1(v,o,E,K.chimneyAnchor,m),Te=g1(v,o,m),De=y1(v,a,i.softDotMap,m);ls(u),ls(y),ls(d),ls(_),G?.root&&ls(G.root,new Set(G.root.children.filter(W=>W.type==="Group")));let j=vp({spAssets:s,leftTerrain:u,rightTerrain:y,leftArch:d,rightArch:_,leftKinetic:f,rightKinetic:g,fxRoot:v,treeResult:N,cottagesResult:k,marketResult:z,carouselResult:L,windmillResult:G,paperTrainResult:K,trackCurve:D,EXPLODED_LAYERS:fn,emissiveWindows:T,localLights:M,glowHaloMap:i.glowHaloMap,markEntity:x,markIgnore:m}),de=Mp({zodAssets:r,leftTerrain:u,rightTerrain:y,leftArch:d,rightArch:_,leftKinetic:f,rightKinetic:g,fxRoot:v,treeResult:N,cottagesResult:k,marketResult:z,carouselResult:L,windmillResult:G,trackCurve:D,EXPLODED_LAYERS:fn,glowHaloMap:i.glowHaloMap,bookCoverMat:o.bookCover,markIgnore:m}),w={openAngleDeg:180,explodedAmount:0,targetExplodedAmount:0,themeId:"papercraft",activeStyleId:"steampunk",themeProgress:0,targetThemeProgress:0,steampunkProgress:0,constellationProgress:0,themeAnimActive:!1,themeTransitionDur:3.4,rpm:28,playing:!0,trainProgress:.14,trainBoost:0,treeSpinBoost:0,treeMusicTime:0,roofOpen:!1,roofProgress:0,marketCheerTime:0,pondTwirlTime:0,carouselBoostTime:0,carouselAngle:0,windmillAngle:0,skaterPhase:0,selectedLandmarkId:null,showAudioNodes:!1,snowEnabled:!0,confettiMode:!1,snowDensity:.65,windSpeed:.35};function A(W){W==="steampunk"||W==="constellation"?(w.themeId=W,w.activeStyleId=W,w.targetThemeProgress=1,w.themeAnimActive=!0,W==="steampunk"&&j.triggerMorphBurst&&j.triggerMorphBurst()):(w.themeId="papercraft",w.targetThemeProgress=0,w.themeAnimActive=!0,j.triggerMorphBurst&&w.steampunkProgress>.1&&j.triggerMorphBurst())}function U(W,I=w.activeStyleId){let le=Ze(W,0,1),q=I==="constellation"?"constellation":"steampunk";w.activeStyleId=q,w.themeProgress=le,w.targetThemeProgress=le,w.themeAnimActive=!1,w.themeId=le>=.5?q:"papercraft",w.steampunkProgress=q==="steampunk"?le:0,w.constellationProgress=q==="constellation"?le:0}function V(W){for(let I of e)I.visible=W}function Y(W,I){let le=w.openAngleDeg,q=Rt(160,178,le);w.explodedAmount=ke(w.explodedAmount,w.targetExplodedAmount*q,Math.min(1,W*6.5));let fe=w.explodedAmount;u.position.y=fe*fn[1].offsetY,y.position.y=fe*fn[1].offsetY,d.position.y=fe*fn[2].offsetY,_.position.y=fe*fn[2].offsetY,p.position.y=fe*fn[3].offsetY,f.position.y=fe*fn[4].offsetY,g.position.y=fe*fn[4].offsetY,l.visible=I.itemsVisible,c.visible=I.itemsVisible,h.visible=I.itemsVisible,l.scale.set(1,I.pageScaleY,1),c.scale.set(1,I.pageScaleY,1);let ge=ke(.02,1,Rt(38,165,le));N.treeWrap.scale.set(ge,I.treeScaleY,ke(.18,1,Rt(32,158,le))),h.position.y=ke(.12,-Fi,Rt(20,165,le)),v.visible=le>65}function oe(W){switch(W){case"tree-music":return w.treeSpinBoost=2.6,w.treeMusicTime=4.2,"\u5DF2\u5C55\u5F00\u5723\u8BDE\u6811\u516B\u97F3\u76D2\uFF0C\u5F69\u706F\u5F8B\u52A8\u4E2D";case"train-whistle":return w.trainBoost=2.2,ae.burstTrainSteam(),"\u84B8\u6C7D\u5C0F\u706B\u8F66\u62C9\u54CD\u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B\u5E76\u52A0\u901F\u51FA\u53D1";case"cottage-roof":return w.roofOpen=!w.roofOpen,w.roofOpen?"03 \u53F7\u5C0F\u5C4B\u539A\u96EA\u5C4B\u9876\u5DF2\u6380\u5F00\uFF0C\u7AA5\u89C1\u6696\u5FC3\u58C1\u7089\u4E0E\u6276\u624B\u6905":"03 \u53F7\u5C0F\u5C4B\u5C4B\u9876\u5DF2\u8F7B\u8F7B\u5408\u4E0A";case"market-cheer":return w.marketCheerTime=4,"\u51AC\u65E5\u5E02\u96C6\u4E32\u706F\u70B9\u4EAE\uFF0C\u6BDB\u6BE1\u6751\u6C11\u6B22\u547C\u6447\u94C3";case"pond-twirl":return w.pondTwirlTime=4.2,"\u51B0\u9762\u6ED1\u51B0\u5C0F\u4EBA\u5F00\u542F\u82B1\u6837\u65CB\u8F6C\u8868\u6F14";case"carousel-boost":return w.carouselBoostTime=4.5,"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66\u5F00\u542F\u534E\u5C14\u5179\u52A0\u901F";default:return"\u673A\u5173\u5DF2\u89E6\u53D1"}}function X(W,I,le,q){Y(W,q);let fe=w.playing?w.rpm/28:0;w.trainBoost=Math.max(0,w.trainBoost-W*.72),w.treeSpinBoost=Math.max(0,w.treeSpinBoost-W*.85),w.treeMusicTime=Math.max(0,w.treeMusicTime-W),w.marketCheerTime=Math.max(0,w.marketCheerTime-W),w.pondTwirlTime=Math.max(0,w.pondTwirlTime-W),w.carouselBoostTime=Math.max(0,w.carouselBoostTime-W);let ge=w.openAngleDeg>=166,Ie=ge?.044*fe+.085*w.trainBoost:0;w.trainProgress=(w.trainProgress+W*Ie)%1,K.update(w.trainProgress,I,fe+w.trainBoost,ge,w.openAngleDeg,w.explodedAmount,le);let Pe=.74*fe+(w.pondTwirlTime>0?1.55:0);w.skaterPhase+=W*Pe,ue.update(w.skaterPhase,w.pondTwirlTime>0,I,W);let O=.86*fe+(w.carouselBoostTime>0?2.2:0);w.carouselAngle+=W*O,w.windmillAngle+=W*(.9*fe+(w.carouselBoostTime>0?1.8:0)),L.update(w.carouselAngle,I,le,w.carouselBoostTime>0),G.update(w.windmillAngle),N.update(W,I,le,w.treeSpinBoost,w.treeMusicTime>0);let P=w.roofOpen?1:0;if(w.roofProgress=ke(w.roofProgress,P,Math.min(1,W*6)),k.update(w.roofProgress,I,le),z.update(I,le,w.marketCheerTime>0),w.themeAnimActive){let J=W/Math.max(.5,w.themeTransitionDur),re=w.themeId==="steampunk"?1:0,Me=w.themeId==="constellation"?1:0,ce=re===0&&w.steampunkProgress>0,Ae=Me===0&&w.constellationProgress>0;ce?w.steampunkProgress=Math.max(0,w.steampunkProgress-J*(Me===1?2.6:1)):re===1&&w.constellationProgress<.12&&(w.steampunkProgress=Math.min(1,w.steampunkProgress+J)),Ae?w.constellationProgress=Math.max(0,w.constellationProgress-J*(re===1?2.6:1)):Me===1&&w.steampunkProgress<.12&&(w.constellationProgress=Math.min(1,w.constellationProgress+J)),w.themeProgress=w.activeStyleId==="constellation"?w.constellationProgress:w.steampunkProgress,Math.abs(w.steampunkProgress-re)<1e-4&&Math.abs(w.constellationProgress-Me)<1e-4&&(w.steampunkProgress=re,w.constellationProgress=Me,w.themeAnimActive=!1)}ae.update(W,ge,fe+w.trainBoost),De.update(W,I,w.snowEnabled&&w.openAngleDeg>90,w.confettiMode,w.snowDensity,w.windSpeed),Te.update(I,w.selectedLandmarkId,w.showAudioNodes,K.currentPos,w.explodedAmount);let ee=w.steampunkProgress,he=w.constellationProgress;j.update({progress:ee,dt:W,elapsed:I,nightFactor:le,speedFactor:fe+w.trainBoost,openAngleDeg:w.openAngleDeg,explodedAmt:w.explodedAmount,trainProgress:w.trainProgress,windmillAngle:w.windmillAngle}),de.update({progress:he,dt:W,elapsed:I,nightFactor:le,speedFactor:fe+w.trainBoost,openAngleDeg:w.openAngleDeg,explodedAmt:w.explodedAmount,trainProgress:w.trainProgress,windmillAngle:w.windmillAngle});let ve=ll(ee),$=Eo(he),Se=w.openAngleDeg>20;if(N?.starGroup){let J=Math.min(ve.treeStarOut,$.treeStarOut);N.starGroup.visible=J>.02,N.starGroup.scale.setScalar(Math.max(.01,J))}if(N?.topSnowCap){let J=Math.min(ve.treeStarOut,$.treeStarOut);N.topSnowCap.scale.setScalar(ke(.65,1,J))}if(Q&&(Q.visible=Se),Z){let J=Ze(1-ve.core*1.15,0,1),re=ke(.38,1,J);Z.visible=ve.core<.85,Z.scale.set(re,ke(.6,1,J),re)}if(K?.setMorphScale&&K.setMorphScale(Math.min(ve.trainPaper,$.trainPaper)),G?.root){let J=Ze(1-Math.max(ve.buildings,$.buildings)*1.25,0,1);G.root.visible=Se&&J>.02,G.root.scale.setScalar(.76*Math.max(.01,J))}if(z?.woodPoles?.length){let J=Math.max(ve.market,$.market);z.woodPoles.forEach((re,Me)=>{let ce=Me*.06,Ae=Ze((J-ce)/Math.max(.1,1-ce),0,1),Ne=Ze(1-Ae*1.35,0,1);re.visible=Ne>.02,re.scale.set(1,Math.max(.01,Ne),1)})}if(N?.treeTrimMat){let J=new xe(16118506),re=new xe(14198856),Me=new xe(14334058),ce=Ze(Math.max(ve.core,$.core),0,1);N.treeTrimMat.color.copy(J).lerp(he>=ee?Me:re,ce),N.treeTrimMat.metalness=ke(0,.72,ce),N.treeTrimMat.roughness=ke(.92,.28,ce)}if(N?.treeGreenDarkMat&&N?.treeGreenLightMat){let J=new xe(737330),re=new xe(1334857),Me=$.core;N.treeGreenDarkMat.color.copy(N.baseGreenDarkColor).lerp(J,Me),N.treeGreenLightMat.color.copy(N.baseGreenLightColor).lerp(re,Me),N.treeGreenDarkMat.roughness=ke(.92,.78,Me),N.treeGreenLightMat.roughness=ke(.92,.78,Me)}}return{worldRoot:v,interactiveMeshes:b,emissiveWindows:T,treeFairyMats:R,localLights:M,state:w,steampunkAvailable:j.available,constellationAvailable:de.available,setTheme:A,setThemeProgress:U,setSteampunkPrewarmVisible:W=>{j.setPrewarmVisible&&j.setPrewarmVisible(W),de.setPrewarmVisible&&de.setPrewarmVisible(W)},getThemeProgress:()=>w.themeProgress,getTrainPosition:()=>K.currentPos.clone(),getExplodedOffset:W=>{let I=fn.findIndex(le=>le.id===W);return I>=0?fn[I].offsetY*w.explodedAmount:0},setFoldBlueprintVisible:V,triggerAction:oe,update:X}}function h1(i,e,t,n){let r=new nt(.62,.055,.11),o=new nt(.76,.025,.24),a=new B(0,1,0),l=[],c=[],h=180;for(let v=0;v<=h;v++){let x=v/h,m=n.getPointAt(x),b=n.getTangentAt(x).normalize(),S=new B().crossVectors(b,a).normalize(),T={l:m.clone().addScaledVector(S,-.19).add(new B(0,.05,0)),r:m.clone().addScaledVector(S,.19).add(new B(0,.05,0)),x:m.x};m.x<=-.06?l.push(T):m.x>=.06&&c.push(T)}let u=[],d=[],f=[],y=[],_=new _t;for(let v=0;v<86;v++){let x=v/86,m=n.getPointAt(x),b=n.getTangentAt(x).normalize(),S=m.x<-.02;_.position.set(m.x,.015,m.z),_.lookAt(m.x+b.x,.015,m.z+b.z),_.updateMatrix(),(S?u:d).push(_.matrix.clone()),_.position.set(m.x,.036,m.z),_.lookAt(m.x+b.x,.036,m.z+b.z),_.updateMatrix(),(S?f:y).push(_.matrix.clone())}let g=(v,x,m,b,S)=>{if(b.length===0)return;let T=new Pn(x,m,b.length);for(let R=0;R<b.length;R++)T.setMatrixAt(R,b[R]);T.instanceMatrix.needsUpdate=!0,T.castShadow=S,T.receiveShadow=!0,T.userData.clipIgnore=!0,v.add(T)};g(i,o,t.kraft,u,!1),g(e,o,t.kraft,d,!1),g(i,r,t.barkDark,f,!1),g(e,r,t.barkDark,y,!1);let p=(v,x)=>{let m=[],b=[];for(let S=0;S<v.length;S++){let T=v[S];b.length>0&&b[b.length-1].l.distanceTo(T.l)>.85&&(b.length>=2&&m.push(b),b=[]),b.push(T)}b.length>=2&&m.push(b);for(let S of m)for(let T of["l","r"]){let R=new Dn(S.map(E=>E[T]),!1),M=new C(new xr(R,Math.max(16,S.length*2),.026,6,!1),t.metalDark);M.castShadow=!0,x.add(M)}};p(l,i),p(c,e)}function u1(i,e,t,n){let s=[[-6.95,.9],[-6.85,2.7],[-6.6,4.35],[-4.55,4.82],[-1.35,4.8]],r=[[6.95,.9],[6.85,2.7],[6.6,4.35],[4.55,4.82],[1.35,4.8]],o=(a,l,c)=>{let h=new Ce;h.position.set(l,0,c);let u=2+Math.floor(n()*3);for(let d=0;d<u;d++){let f=.16+n()*.1,y=new C(new xi(f,1),t.cotton),_=.48;y.scale.set(1.12,_,.96),y.position.set((n()-.5)*.34,f*_+.01,(n()-.5)*.2),y.receiveShadow=!0,h.add(y)}a.add(h)};s.forEach(([a,l])=>o(i,a,l)),r.forEach(([a,l])=>o(e,a,l))}function d1(i,e,t,n,s,r,o){let a=new Ce;a.position.set(-3.05,.02,2.05),o(a,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let l=(m=1)=>{let b=new Qi,S=[[-1.95,.15],[-1.65,1.05],[-.55,1.25],[.35,.85],[1.25,1.12],[1.95,.4],[1.75,-.68],[.75,-1.18],[-.45,-.95],[-1.55,-.88]].map(([T,R])=>new we(T*m,R*m));return b.moveTo(S[0].x,S[0].y),b.splineThru([...S.slice(1),S[0]]),b},c=new es(l(1.06),{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.04,bevelSegments:2});c.rotateX(-Math.PI*.5);let h=new C(c,e.paperSnow);h.position.y=.02,h.receiveShadow=!0,h.castShadow=!0,a.add(h);let u=new es(l(.95),{depth:.145,bevelEnabled:!1});u.rotateX(-Math.PI*.5);let d=new C(u,e.ice);d.receiveShadow=!0,a.add(d);let f=[];for(let m=0;m<=56;m++){let b=Sr(m/56*Math.PI*2,1.18,.72);f.push(new B(b.x,.155,b.z))}let y=new Fn(new ot().setFromPoints(f),new Nt({color:16777215,transparent:!0,opacity:.58}));a.add(y);for(let m=0;m<8;m++){let b=-.3+m/7*(Math.PI*1.15),S=Math.cos(b)*2.08,T=Math.sin(b)*1.32,R=new C(Ee(.085,.36,.085,.025,2),e.barkDark);R.position.set(S,.24,T),R.castShadow=!0;let M=new C(new it(.048,8,6),e.paperSnow);if(M.scale.set(1.05,.65,1.05),M.position.set(S,.43,T),a.add(R,M),m<7){let E=-.3+(m+1)/7*(Math.PI*1.15),D=Math.cos(E)*2.08,k=Math.sin(E)*1.32,z=Math.hypot(D-S,k-T);for(let L of[.22,.34]){let G=new C(Ee(z,.048,.044,.016,2),e.corrugatedBrown);G.position.set((S+D)/2,L,(T+k)/2),G.rotation.y=-Math.atan2(k-T,D-S),a.add(G)}}}let _=xo(e);_.position.set(-.35,.14,1.48),_.rotation.y=Math.PI,a.add(_);let g=sl(e,n,s);g.position.set(1.92,.12,-.58);let p=sl(e,n,s);p.position.set(-1.95,.12,-.45),a.add(g,p);let v=[[-1.45,1.05,.34,.42],[1.48,.92,.3,.38],[1.25,-1.08,.28,.36]];for(let[m,b,S,T]of v){let R=new C(new xi(S,2),e.cotton);R.scale.set(1.45,T,.95),R.position.set(m,S*T+.08,b),R.receiveShadow=!0,a.add(R)}let x=new Xt(new tn(c,28),new Nt({color:10373691,transparent:!0,opacity:.65}));x.visible=!1,h.add(x),t.push(x),r(a,"pond"),i.add(a)}function f1(i,e,t,n,s,r,o){[[-6.95,-4.4],[-6.9,1.55],[-6.8,3.65],[-6.7,4.45],[-.48,-4.45],[6.95,-1.75],[6.85,1.55],[6.8,3.65],[6.7,4.45],[.48,-4.45]].forEach(([l,c],h)=>{let u=new Ce;u.position.set(l,.08,c),r(u,`pine-${h}`,"pine",["terrain"],.12),Jn(u,t,1.25,1.25,.008,o);let d=.62+s()*.28,f=new C(new ze(.06,.095,.36,6),t.barkDark);f.position.y=.18,u.add(f);let y=h%2===0?t.feltGreen:t.feltGreenLight;for(let g=0;g<3;g++){let p=os(.54-g*.12,.66-g*.06,8,.76),v=new C(p,y);v.position.y=.58+g*.36,v.castShadow=!0,v.receiveShadow=!0,u.add(v);let x=new C(os(.55-g*.12,.12,8,.8),t.paperSnow);if(x.position.y=.3+g*.36,u.add(x),g===0&&h%3===0){let m=new Xt(new tn(p,18),new Nt({color:10373691,transparent:!0,opacity:.55}));m.visible=!1,v.add(m),n.push(m)}}let _=new C(new St(.15,.2,8),t.paperSnow);_.position.y=1.62,u.add(_),u.scale.setScalar(d),(l<0?i:e).add(u)})}function p1(i,e,t,n){let r=[{offset:0,color:10373691,rx:1.18,rz:.74},{offset:Math.PI*2/3,color:4024915,rx:1.12,rz:.7},{offset:Math.PI*4/3,color:14262347,rx:1.06,rz:.66}].map((o,a)=>{let l=Vh(e,o.color,!0);return n(l.root,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l.root,"pond"),i.add(l.root),{...l,...o}});return{update(o,a,l,c){for(let h of r){let u=Sr(o+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll;let d=Math.sin(l*5.2+h.offset)*.42;h.legL.rotation.x=d,h.legR.rotation.x=-d,h.armL.rotation.x=-d*.6,h.armR.rotation.x=d*.6}}}}function m1(i,e,t,n,s){let r=[],o=new xi(.15,1),a=d=>{let f=new We({color:16513267,roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),y=new C(o,f);return s(y),y.visible=!1,i.add(y),{mesh:y,mat:f,isTrain:d,age:0,life:1.6+Math.random()*.7,vel:new B,active:!1,driftSeed:Math.random()*Math.PI*2}};for(let d=0;d<16;d++)r.push(a(!1));for(let d=0;d<16;d++)r.push(a(!0));let l=new B,c=0,h=0,u=(d,f,y=.55)=>{let _=r.find(g=>g.isTrain===f&&!g.active);!_||!d||(d.getWorldPosition(l),_.active=!0,_.age=0,_.life=f?1.55+Math.random()*.5:2.4+Math.random()*.85,_.mesh.position.copy(l),_.mesh.scale.setScalar(y),_.mat.opacity=f?.74:.62,_.mesh.visible=!0,_.vel.set((Math.random()-.5)*.16,f?.82:.44,(Math.random()-.5)*.16))};return{burstTrainSteam(){for(let d=0;d<6;d++)u(n,!0,.78+d*.08)},update(d,f,y){f&&(c+=d,c>.42&&t.length>0&&(c=0,u(t[Math.floor(Math.random()*t.length)],!1,.46)),h+=d*Math.max(.4,y),h>.19&&(h=0,u(n,!0,.5)));for(let _ of r){if(!_.active)continue;_.age+=d;let g=_.age/_.life;if(g>=1){_.active=!1,_.mesh.visible=!1,_.mat.opacity=0;continue}_.mesh.position.addScaledVector(_.vel,d),_.mesh.position.x+=Math.sin(_.age*3.2+_.driftSeed)*d*.2,_.mesh.position.z+=Math.cos(_.age*2.4+_.driftSeed)*d*.1;let p=(_.isTrain?.38:.32)+Math.pow(g,.72)*(_.isTrain?.92:.76);_.mesh.scale.setScalar(p);let v=Math.min(1,g/.14),x=Math.pow(Math.max(0,1-g),1.55);_.mat.opacity=(_.isTrain?.62:.46)*v*x}}}}function g1(i,e,t){let n=new Ce;t(n);let s=new C(new _r(.95,1.08,32),new Et({color:14262347,side:vt,transparent:!0,opacity:.9})),r=new C(new _r(1.26,1.33,32),new Et({color:10373691,side:vt,transparent:!0,opacity:.72}));s.rotation.x=-Math.PI*.5,r.rotation.x=-Math.PI*.5,n.add(s,r),n.visible=!1,i.add(n);let o=En.map(a=>{let l=new C(new _r(.8,.92,32),new Et({color:4024915,side:vt,transparent:!0,opacity:.55}));return t(l),l.rotation.x=-Math.PI*.5,l.position.set(a.audioPos[0],.22,a.audioPos[2]),l.visible=!1,i.add(l),{id:a.id,mesh:l,phase:Math.random()*6}});return{update(a,l,c,h,u){if(l&&u<.2){let d=En.find(f=>f.id===l);if(d){n.visible=!0;let f=l==="train"?[h.x,.24,h.z]:[d.target[0],.24,d.target[2]];n.position.set(f[0],f[1],f[2]),n.scale.setScalar(1+Math.sin(a*4.5)*.08),r.rotation.z=a*.6}}else n.visible=!1;for(let d of o){if(d.mesh.visible=c,!c)continue;d.id==="train"&&d.mesh.position.set(h.x,.24,h.z);let f=(a*.65+d.phase)%1;d.mesh.scale.setScalar(.65+f*1.9),d.mesh.material.opacity=(1-f)*.65}}}}function y1(i,e,t,n){let o=new Float32Array(2040),a=new Float32Array(680),l=new Float32Array(680);for(let b=0;b<680;b++)o[b*3]=(e()-.5)*20,o[b*3+1]=.2+e()*11.5,o[b*3+2]=(e()-.5)*16,a[b]=.65+e()*1.1,l[b]=e()*Math.PI*2;let c=new ot;c.setAttribute("position",new yt(o.subarray(0,460*3),3));let h=new In({color:16054524,map:t,size:.12,transparent:!0,opacity:.72,alphaTest:.03,depthWrite:!1}),u=new vn(c,h);n(u),i.add(u);let d=new ot;d.setAttribute("position",new yt(o.subarray(460*3),3));let f=new In({color:16777215,map:t,size:.2,transparent:!0,opacity:.54,alphaTest:.03,depthWrite:!1}),y=new vn(d,f);n(y),i.add(y);let _=new Mt(.14,.1),g=new Et({side:vt}),p=260,v=new Pn(_,g,p);n(v);let x=[new xe(10373691),new xe(14262347),new xe(4024915),new xe(16117739)];for(let b=0;b<p;b++)v.setColorAt(b,x[b%x.length]);v.instanceColor.needsUpdate=!0,v.visible=!1,i.add(v);let m=new _t;return{update(b,S,T,R,M,E){let D=T&&!R;if(u.visible=D,y.visible=D,v.visible=T&&R,!T)return;let k=Ze(M,0,1),z=R?Math.max(10,Math.floor(p*k)):Math.max(10,Math.floor(680*k));for(let L=0;L<z;L++){let G=L*3;o[G+1]-=b*a[L]*.88,o[G]+=Math.sin(S*.8+l[L])*b*.32+b*E*1.35,o[G+1]<.1&&(o[G+1]=11.2,o[G]=(e()-.5)*20,o[G+2]=(e()-.5)*16),o[G]>10.5&&(o[G]=-10.5)}if(R){v.count=z;for(let L=0;L<z;L++){let G=L*3;m.position.set(o[G],o[G+1],o[G+2]),m.rotation.set(S*2.1+l[L],S*1.5+L*.3,S*1.1+l[L]),m.updateMatrix(),v.setMatrixAt(L,m.matrix)}v.instanceMatrix.needsUpdate=!0}else{let L=Math.min(460,Math.max(6,Math.floor(460*k))),G=Math.min(220,Math.max(4,Math.floor(220*k)));c.setDrawRange(0,L),d.setDrawRange(0,G),c.attributes.position.needsUpdate=!0,d.attributes.position.needsUpdate=!0}}}}var ei=[{hour:6,skyTop:new xe(5390152),skyBottom:new xe(10384472),fog:new xe(8215110),keyColor:new xe(16765074),keyIntensity:1.92,keyPos:new B(-12,9.2,8.5),hemiSky:new xe(15259074),hemiGround:new xe(5651499),hemiIntensity:.58,fillIntensity:.28,fogDensity:.009,nightFactor:.22},{hour:13,skyTop:new xe(3285272),skyBottom:new xe(5979434),fog:new xe(4796706),keyColor:new xe(16769461),keyIntensity:2.05,keyPos:new B(12.5,11.6,9.5),hemiSky:new xe(12769518),hemiGround:new xe(4862240),hemiIntensity:.42,fillIntensity:.22,fogDensity:.0072,nightFactor:.08},{hour:17.5,skyTop:new xe(2629176),skyBottom:new xe(11689782),fog:new xe(5058616),keyColor:new xe(16749124),keyIntensity:1.55,keyPos:new B(14,6.8,6.5),hemiSky:new xe(7229282),hemiGround:new xe(3153944),hemiIntensity:.36,fillIntensity:.18,fogDensity:.011,nightFactor:.72},{hour:22,skyTop:new xe(462878),skyBottom:new xe(1254459),fog:new xe(924719),keyColor:new xe(8696557),keyIntensity:.66,keyPos:new B(-8.5,12.5,9),hemiSky:new xe(2441830),hemiGround:new xe(1314572),hemiIntensity:.22,fillIntensity:.13,fogDensity:.014,nightFactor:1}];function wp(i,e,t={}){let n=!!t.isMobile,s=new Rs(16774628,2);s.position.set(10,16,11),s.castShadow=!0;let r=n?1024:2048;s.shadow.mapSize.set(r,r),n||(s.shadow.radius=2.4),s.shadow.camera.near=2,s.shadow.camera.far=36;let o=9.8;s.shadow.camera.left=-o,s.shadow.camera.right=o,s.shadow.camera.top=o,s.shadow.camera.bottom=-o,s.shadow.bias=-.0012,s.shadow.normalBias=.05,i.add(s);let a=new Ga(16513008,9401436,1.2);i.add(a);let l=new Rs(11982062,.55);l.position.set(-11,7,-9),i.add(l);let c=new Ma(15591130,.021);i.fog=c;let h={uTopColor:{value:new xe(11980509)},uBottomColor:{value:new xe(15920096)}},u=new it(56,28,18),d=new Ut({uniforms:h,side:en,depthWrite:!1,vertexShader:`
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
    `}),f=new C(u,d);i.add(f);let y=240,_=new Float32Array(y*3);for(let Te=0;Te<y;Te++){let De=Math.random()*Math.PI*2,j=Math.acos(.25+Math.random()*.75),de=42;_[Te*3]=de*Math.sin(j)*Math.cos(De),_[Te*3+1]=de*Math.cos(j),_[Te*3+2]=de*Math.sin(j)*Math.sin(De)}let g=new ot;g.setAttribute("position",new yt(_,3));let p=new In({color:16774088,map:e,size:.42,transparent:!0,opacity:0,alphaTest:.04,depthWrite:!1}),v=new vn(g,p);i.add(v);let x=0,m=new xe,b=new xe,S=new xe(330778),T=new xe(1451842),R=new xe(858670),M=new xe(16757852),E=new xe(4088472),D=new xe(7028250),k=new xe(11982062),z=new xe(6196937),L=new xe(198420),G=new xe(727096),N=new xe(396580),Q=new xe(13623551),Z=new xe(4942020),K=new xe(1972284),ue=new xe(9349887);function ae(Te,De,j=0,de=0){let w=Ze(Te,6,24),A=Ze(j,0,1),U=Ze(de,0,1),V=Math.max(A,U),Y=ei[0],oe=ei[ei.length-1],X=0;if(w>=ei[ei.length-1].hour)Y=oe=ei[ei.length-1],X=0;else for(let q=0;q<ei.length-1;q++)if(w>=ei[q].hour&&w<=ei[q+1].hour){Y=ei[q],oe=ei[q+1],X=(w-Y.hour)/(oe.hour-Y.hour);break}m.copy(Y.skyTop).lerp(oe.skyTop,X),b.copy(Y.skyBottom).lerp(oe.skyBottom,X),m.lerp(S,A*.92).lerp(L,U*.96),b.lerp(T,A*.92).lerp(G,U*.94),h.uTopColor.value.copy(m),h.uBottomColor.value.copy(b),c.color.copy(Y.fog).lerp(oe.fog,X).lerp(R,A*.85).lerp(N,U*.92),c.density=ke(Y.fogDensity??.012,oe.fogDensity??.012,X)*ke(1,.56,U)*ke(1,.88,A),i.background&&i.background.isColor?i.background.copy(c.color):i.background=c.color.clone(),s.color.copy(Y.keyColor).lerp(oe.keyColor,X).lerp(M,A*.72).lerp(Q,U*.65);let W=ke(Y.keyIntensity,oe.keyIntensity,X);s.intensity=ke(W,Math.min(W,1.38),V*.76),s.position.copy(Y.keyPos).lerp(oe.keyPos,X),s.position.y=ke(s.position.y,Math.min(s.position.y,9.2),V*.55),a.color.copy(Y.hemiSky).lerp(oe.hemiSky,X).lerp(E,A*.72).lerp(Z,U*.8),a.groundColor.copy(Y.hemiGround).lerp(oe.hemiGround,X).lerp(D,A*.72).lerp(K,U*.82),a.intensity=ke(ke(Y.hemiIntensity,oe.hemiIntensity,X),.34,U*.88)*ke(1,.82,A),l.color.copy(k).lerp(z,A*.65).lerp(ue,U*.85),l.intensity=ke(ke(Y.fillIntensity,oe.fillIntensity,X),.54,U*.86)+A*.08,x=ke(Y.nightFactor,oe.nightFactor,X);let I=Ze(Math.max(x,A*.78,U*.88),0,1);i.environmentIntensity=ke(.24,.14,x)+A*ke(.22,.16,x)+U*ke(.42,.34,x);let le=Ze((x-.35)/.65,0,.95);if(p.opacity=Math.max(le,A*.96)*(1-U*.96),De){for(let q of De.emissiveWindows)q.mat.emissiveIntensity=ke(q.day,q.night,I);for(let q of De.localLights)q.light.intensity=ke(q.day,q.night,I)*ke(1,q.zodMult??1,U)}return I}return{applyHour:ae,getNightFactor:()=>x,update(Te){p.opacity>.05&&(v.rotation.y=Te*.008)}}}var ul={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_1=new Ji(-1,1,1,-1,0,1),wu=class extends ot{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},x1=new wu,us=class{constructor(e){this._mesh=new C(x1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Pr=class extends zn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rs.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new us(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var bo=class extends zn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},dl=class extends zn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new we);this._width=n.width,this._height=n.height,t=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pr(ul),this.copyPass.material.blending=mi,this.clock=new br}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}bo!==void 0&&(o instanceof bo?n=!0:o instanceof dl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pl=class extends zn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Tp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ir=class i extends zn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new xe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,o,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new pn(r,o,{type:un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new pn(r,o,{type:un});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Tp;this.highPassUniforms=rs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new we(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ul;this.copyUniforms=rs.clone(h.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Zt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new xe,this.oldClearAlpha=1,this.basic=new Et,this.fsQuad=new us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new we(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ut({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ir.BlurDirectionX=new we(1,0);Ir.BlurDirectionY=new we(0,1);var Sp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ml=class extends zn{constructor(){super();let e=Sp;this.uniforms=rs.clone(e.uniforms),this.material=new Ua({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===It&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Eh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var v1={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uFocusY:{value:.5},uBandWidth:{value:.25},uVignette:{value:.16},uResolution:{value:new we(1280,720)}},vertexShader:`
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
  `};function E1(i){if(typeof window>"u"||typeof navigator>"u")return!1;let e=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(e),n=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);if(t||n)return!1;let s=i.getContext();return s?i.capabilities&&i.capabilities.isWebGL2?!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")):!!(s.getExtension("EXT_color_buffer_half_float")&&s.getExtension("OES_texture_half_float_linear")):!1}function Rp(i,e,t){let n=E1(i),s=null,r=null,o=null,a=0,l=0,c=1280,h=720,u=1,d=!1;function f(){if(!n)return!1;if(s)return!0;try{let y=i.getContext(),_=new pn(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(h*u)),{type:un,minFilter:qt,magFilter:qt});s=new fl(i,_);let g=new pl(e,t);r=new Ir(new we(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),.06+l*.24,.38,1.18),o=new Pr(v1),o.uniforms.uStrength.value=a,o.uniforms.uVignette.value=.14+l*.14,o.uniforms.uResolution.value.set(c*u,h*u);let p=new ml;if(s.addPass(g),s.addPass(r),s.addPass(o),s.addPass(p),s.setPixelRatio(u),s.setSize(c,h),!d&&y){d=!0,i.setRenderTarget(_);let v=y.checkFramebufferStatus(y.FRAMEBUFFER);if(i.setRenderTarget(null),v!==y.FRAMEBUFFER_COMPLETE)throw new Error(`HalfFloat FBO incomplete: 0x${v.toString(16)}`)}return!0}catch(y){return console.warn("[\u540E\u5904\u7406] \u56DE\u9000\u81F3\u539F\u751F\u76F4\u51FA\u6E32\u67D3:",y?.message||y),s&&(s.dispose(),s=null),n=!1,!1}}return{isSupported:()=>n,setTiltShift(y){a=Math.max(0,Math.min(1,y)),o&&(o.uniforms.uStrength.value=a)},setBloomForNight(y){l=Math.max(0,Math.min(1,y)),r&&(r.strength=.06+l*.24),o&&(o.uniforms.uVignette.value=.14+l*.14)},resize(y,_,g){c=Math.max(1,y),h=Math.max(1,_),u=g,s&&(s.setPixelRatio(g),s.setSize(c,h),r.setSize(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),o.uniforms.uResolution.value.set(c*g,h*g))},render(){if(!n||a<=.005&&l<.22){i.render(e,t);return}f()?s.render():i.render(e,t)},dispose(){s&&s.dispose()}}}function Tu(i,e,t={}){let n=[`[\u7EB8\u827A\u666F\u89C2] ${e}`];for(let[r,o]of Object.entries(t))o!==void 0&&(typeof o=="number"&&!Number.isInteger(o)?n.push(`${r}=${o.toFixed(2)}`):n.push(`${r}=${String(o)}`));let s=n.join(" ");i==="error"?console.error(s):i==="warn"?console.warn(s):console.log(s)}var an={info:(i,e)=>Tu("info",i,e),warn:(i,e)=>Tu("warn",i,e),error:(i,e)=>Tu("error",i,e)};var Ap=[[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[783.99,.5],[523.25,.75],[587.33,.25],[659.25,1.5],[0,.5],[698.46,.5],[698.46,.5],[698.46,.75],[698.46,.25],[698.46,.5],[659.25,.5],[659.25,.5],[659.25,.25],[659.25,.25],[659.25,.5],[587.33,.5],[587.33,.5],[659.25,.5],[587.33,1],[783.99,1]];function Cp(){let i=null,e=null,t=null,n=null,s=null,r=null,o=null,a=null,l=0,c={unlocked:!1,enabled:!1,masterVol:.72,musicVol:.65,ambientVol:.55,sfxVol:.8};function h(){if(i)return!0;let m=window.AudioContext||window.webkitAudioContext;if(!m)return an.warn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Audio API"),!1;i=new m,e=i.createGain(),t=i.createGain(),n=i.createGain(),s=i.createGain(),r=i.createAnalyser(),r.fftSize=256,e.gain.value=0,t.gain.value=c.musicVol,n.gain.value=c.ambientVol,s.gain.value=c.sfxVol,t.connect(e),n.connect(e),s.connect(e),e.connect(r),r.connect(i.destination);let b=i.sampleRate*2;o=i.createBuffer(1,b,i.sampleRate);let S=o.getChannelData(0);for(let T=0;T<b;T++)S[T]=Math.random()*2-1;return u(),f(),c.unlocked=!0,an.info("\u7A7A\u95F4\u97F3\u666F\u5F15\u64CE\u5DF2\u521D\u59CB\u5316",{sampleRate:i.sampleRate}),!0}function u(){let m=i.createBufferSource();m.buffer=o,m.loop=!0;let b=i.createBiquadFilter();b.type="bandpass",b.frequency.value=340,b.Q.value=.85;let S=i.createOscillator(),T=i.createGain();S.frequency.value=.14,T.gain.value=180,S.connect(T),T.connect(b.frequency);let R=i.createGain();R.gain.value=.14,m.connect(b),b.connect(R),R.connect(n),m.start(),S.start()}function d(m,b=.8,S=0,T=.22){if(!i||!c.enabled||m<=0)return;let R=i.currentTime,M=i.createOscillator(),E=i.createOscillator(),D=i.createGain(),k=i.createStereoPanner();M.type="sine",M.frequency.setValueAtTime(m,R),E.type="triangle",E.frequency.setValueAtTime(m*2,R);let z=i.createGain();z.gain.value=.22,D.gain.setValueAtTime(1e-4,R),D.gain.exponentialRampToValueAtTime(T,R+.015),D.gain.exponentialRampToValueAtTime(1e-4,R+b),k.pan.value=Ze(S,-.85,.85),M.connect(D),E.connect(z),z.connect(D),D.connect(k),k.connect(t),M.start(R),E.start(R),M.stop(R+b+.05),E.stop(R+b+.05)}function f(){let m=()=>{if(!i)return;let[b,S]=Ap[l%Ap.length];l++,c.enabled&&b>0&&d(b,S*.82,0,.16),a=window.setTimeout(m,S*380)};m()}function y(){if(!h()||!c.enabled)return;let m=i.currentTime,b=i.createBufferSource();b.buffer=o;let S=i.createBiquadFilter();S.type="bandpass",S.frequency.setValueAtTime(1600,m),S.frequency.exponentialRampToValueAtTime(750,m+.24),S.Q.value=1.6;let T=i.createGain();T.gain.setValueAtTime(.001,m),T.gain.linearRampToValueAtTime(.22,m+.05),T.gain.exponentialRampToValueAtTime(.001,m+.28),b.connect(S),S.connect(T),T.connect(s),b.start(m),b.stop(m+.3)}function _(){if(!h()||!c.enabled)return;let m=i.currentTime;for(let b of[0,.36])for(let S of[392,493.88,587.33]){let T=i.createOscillator(),R=i.createGain();T.type="triangle",T.frequency.setValueAtTime(S,m+b),R.gain.setValueAtTime(.001,m+b),R.gain.linearRampToValueAtTime(.085,m+b+.04),R.gain.exponentialRampToValueAtTime(.001,m+b+.32),T.connect(R),R.connect(s),T.start(m+b),T.stop(m+b+.35)}}function g(){!h()||!c.enabled||[1046.5,1318.5,1567.98].forEach((m,b)=>{window.setTimeout(()=>d(m,.6,(b-1)*.35,.14),b*95)})}function p(){if(!i)return;let m=i.currentTime,b=c.enabled?c.masterVol:0;e.gain.cancelScheduledValues(m),e.gain.setTargetAtTime(b,m,.08),t.gain.setTargetAtTime(c.musicVol,m,.06),n.gain.setTargetAtTime(c.ambientVol,m,.06),s.gain.setTargetAtTime(c.sfxVol,m,.06)}function v(m){if(!i||!c.enabled)return;let b=Ze(1.15-(m-5)/26,.45,1);t.gain.setTargetAtTime(c.musicVol*b,i.currentTime,.12)}function x(m,b){if(!m)return;let S=m.getContext("2d"),T=m.width,R=m.height;S.clearRect(0,0,T,R),S.strokeStyle="rgba(130, 108, 82, 0.25)",S.lineWidth=1,S.beginPath(),S.moveTo(0,R/2),S.lineTo(T,R/2),S.stroke();let M=(D,k,z,L)=>{S.strokeStyle=D,S.lineWidth=1.6,S.beginPath();let G=48;for(let N=0;N<=G;N++){let Q=N/G,Z=Q*T,K=Math.sin(Q*Math.PI),ue=Math.sin(Q*Math.PI*L+b*3.2+z)*K*k;if(r&&c.enabled){let Te=new Uint8Array(r.frequencyBinCount);r.getByteTimeDomainData(Te);let De=Math.floor(Q*(Te.length-1)),j=(Te[De]-128)/128;ue=ue*.4+j*R*.42*K}let ae=R/2+ue;N===0?S.moveTo(Z,ae):S.lineTo(Z,ae)}S.stroke()},E=c.enabled?R*.28*c.masterVol:R*.04;M("#D9A04B",E,0,5.2),M("#3D6A53",E*.65,1.4,7.6)}return{state:c,async toggle(m){let b=m!==void 0?m:!c.enabled;if(c.enabled=b,b&&h()){if(i.state==="suspended")try{await i.resume()}catch{}d(783.99,.55,0,.14)}return p(),an.info("\u5207\u6362\u7A7A\u95F4\u97F3\u6548\u5F00\u5173",{enabled:c.enabled}),c.enabled},setVolumes({master:m,music:b,ambient:S,sfx:T}){m!==void 0&&(c.masterVol=Ze(m,0,1)),b!==void 0&&(c.musicVol=Ze(b,0,1)),S!==void 0&&(c.ambientVol=Ze(S,0,1)),T!==void 0&&(c.sfxVol=Ze(T,0,1)),p()},playPaperRustle:y,playTrainWhistle:_,playBellBurst:g,playClockworkMorph(m=!0){if(!h()||!c.enabled)return;let b=i.currentTime;for(let E=0;E<8;E++){let D=i.createOscillator(),k=i.createGain(),z=b+E*.085,L=m?420+E*55:860-E*55;D.type="triangle",D.frequency.setValueAtTime(L,z),D.frequency.exponentialRampToValueAtTime(L*.55,z+.045),k.gain.setValueAtTime(.001,z),k.gain.linearRampToValueAtTime(.11,z+.006),k.gain.exponentialRampToValueAtTime(.001,z+.055),D.connect(k),k.connect(s),D.start(z),D.stop(z+.065)}let S=i.createBufferSource();S.buffer=o;let T=i.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(m?1100:1800,b+.15),T.frequency.exponentialRampToValueAtTime(m?2400:750,b+1.15),T.Q.value=1.6;let R=i.createGain();R.gain.setValueAtTime(.001,b+.12),R.gain.linearRampToValueAtTime(.16,b+.36),R.gain.exponentialRampToValueAtTime(.001,b+1.35),S.connect(T),T.connect(R),R.connect(s),S.start(b+.12),S.stop(b+1.4),(m?[392,493.88,587.33,783.99]:[523.25,659.25,783.99]).forEach((E,D)=>{window.setTimeout(()=>d(E,1.15,(D-1.5)*.22,.13),520+D*90)})},playMusicChord(){!h()||!c.enabled||[523.25,659.25,783.99,1046.5].forEach((m,b)=>{window.setTimeout(()=>d(m,1.1,(b-1.5)*.25,.15),b*110)})},playCelestialMorph(m=!0){if(!h()||!c.enabled)return;(m?[523.25,659.25,783.99,987.77,1318.5,1567.98]:[1318.5,987.77,783.99,659.25,523.25]).forEach((S,T)=>{window.setTimeout(()=>d(S,1.35,(T-2.5)*.2,.12),T*95)})},updateSpatial:v,drawWaveform:x,dispose(){a&&clearTimeout(a),i&&i.close().catch(()=>{})}}}function wo(i){let e=i;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}function To(i){let e=i;for(;e;){if(e.userData&&e.userData.clipIgnore)return!0;e=e.parent}return!1}function Pp(i,e=64,t=[]){let n=i.geometry;if(!n||!n.attributes||!n.attributes.position)return t;let s=n.attributes.position,r=s.count;if(r===0)return t;let o=Math.max(1,Math.floor(r/e)),a=new B;for(let l=0;l<r;l+=o)a.fromBufferAttribute(s,l).applyMatrix4(i.matrixWorld),t.push(a.clone());return t}function M1(i,e=.04){let t=new Tn,n=new Tn,s=!1;return i.traverse(r=>{!r.isMesh||!wo(r)||To(r)||r.material&&r.material.transparent&&r.material.opacity<.35||r.geometry&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),n.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld),n.isEmpty()||(t.union(n),s=!0))}),!s||t.isEmpty()||e>0&&(t.expandByVector(new B(-e,-e*.5,-e)),t.min.x>=t.max.x||t.min.y>=t.max.y||t.min.z>=t.max.z)?null:t}function b1(i,e){let t=Math.min(i.max.x,e.max.x)-Math.max(i.min.x,e.min.x),n=Math.min(i.max.y,e.max.y)-Math.max(i.min.y,e.min.y),s=Math.min(i.max.z,e.max.z)-Math.max(i.min.z,e.min.z);if(t<=0||n<=0||s<=0)return null;let r=Math.min(t,n,s),o=new B((Math.max(i.min.x,e.min.x)+Math.min(i.max.x,e.max.x))*.5,(Math.max(i.min.y,e.min.y)+Math.min(i.max.y,e.max.y))*.5,(Math.max(i.min.z,e.min.z)+Math.min(i.max.z,e.max.z))*.5);return{depth:r,overlap:[t,n,s],center:o}}function Ds(i,e){if(!e)return{visibleInCamera:!0,ndc:null};let t=i.clone().project(e);return{visibleInCamera:t.z>=-1&&t.z<=1&&Math.abs(t.x)<=1.02&&Math.abs(t.y)<=1.02,ndc:[Number(t.x.toFixed(3)),Number(t.y.toFixed(3)),Number(t.z.toFixed(3))]}}function Dp(i){let{bookRoot:e,leftPageSurface:t,rightPageSurface:n,spineCenterGroup:s,fxRoot:r,bookAngleDeg:o,bookHalfW:a,bookDepth:l,camera:c=null,label:h=`angle=${o}`,backTol:u=.05,overflowTol:d=.08,overlapTol:f=.14,checkSolidOverlap:y=!0}=i;e.updateMatrixWorld(!0),r&&r.updateMatrixWorld(!0);let _=t.matrixWorld.clone().invert(),g=n.matrixWorld.clone().invert(),p=[],v=(S,T,R)=>{let M=S.get(T);(!M||R.depth>M.depth)&&S.set(T,R)},x=new Map,m=new Map;if(o<=5){let S=[{tag:"left-content",node:t},{tag:"right-content",node:n},{tag:"spine-content",node:s}];for(let T of S)T.node&&T.node.traverse(R=>{if(!(!R.isMesh||To(R))&&wo(R)){let M=new B;R.getWorldPosition(M),p.push({kind:"closed-leak",label:h,subject:R.name||T.tag,target:"closed-cover",depth:1,worldPos:[M.x,M.y,M.z],...Ds(M,c),message:`0\xB0 \u5408\u62E2\u6001\u4E0B\u4ECD\u5B58\u5728\u53EF\u89C1\u5185\u90E8\u7F51\u683C ${R.name||T.tag}`})}});return p}let b=(S,T)=>{let R=T==="left"?_:g;S.traverse(M=>{if(!M.isMesh||!wo(M)||To(M))return;let E=Ip(M)||`${T}-mesh`,D=Pp(M,48);for(let k of D){let z=k.clone().applyMatrix4(R);if(z.y<-u){let L=-z.y,G=Ds(k,c);v(x,`${T}:${E}`,{kind:"book-back",label:h,subject:E,target:`${T}-book-back`,depth:L,worldPos:[k.x,k.y,k.z],...G,message:`${E} \u7A7F\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u80CC\u9762 depth=${L.toFixed(3)}`})}if(o>=165){let L=Math.abs(z.x)-(a+d),G=Math.abs(z.z)-(l*.5+d),N=Math.max(L,G);if(N>0){let Q=Ds(k,c);v(m,`${T}:${E}`,{kind:"page-overflow",label:h,subject:E,target:`${T}-page-edge`,depth:N,worldPos:[k.x,k.y,k.z],...Q,message:`${E} \u6EA2\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u8FB9\u7F18 over=${N.toFixed(3)}`})}}else{let L=T==="left"?z.x-.18:-.18-z.x;if(L>d){let G=Ds(k,c);v(x,`${T}-cross:${E}`,{kind:"vfold-clip",label:h,subject:E,target:`${T==="left"?"right":"left"}-page-plane`,depth:L,worldPos:[k.x,k.y,k.z],...G,message:`${E} \u7FFB\u4E66\u65F6\u8D8A\u8FC7\u4E66\u810A\u4E2D\u7F1D cross=${L.toFixed(3)}`})}}}})};b(t,"left"),b(n,"right"),s&&o>=25&&s.traverse(S=>{if(!S.isMesh||!wo(S)||To(S))return;let T=Ip(S)||"vfold-tree",R=Pp(S,36);for(let M of R){let E=M.clone().applyMatrix4(_),D=M.clone().applyMatrix4(g);if(E.x<-.12&&E.y<-.14){let k=-E.y;v(x,`vfold-l:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"left-page-back",depth:k,worldPos:[M.x,M.y,M.z],...Ds(M,c),message:`${T} \u7A7F\u5165\u5DE6\u4E66\u9875\u80CC\u9762 depth=${k.toFixed(3)}`})}if(D.x>.12&&D.y<-.14){let k=-D.y;v(x,`vfold-r:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"right-page-back",depth:k,worldPos:[M.x,M.y,M.z],...Ds(M,c),message:`${T} \u7A7F\u5165\u53F3\u4E66\u9875\u80CC\u9762 depth=${k.toFixed(3)}`})}}});for(let S of x.values())p.push(S);for(let S of m.values())p.push(S);if(y&&o>=165){let S=[],T=new Set,R=M=>{M&&M.traverse(E=>{if(!E.userData||!E.userData.clipEntity||T.has(E)||!wo(E)||To(E))return;T.add(E);let D=M1(E,Number(E.userData.clipShrink??.05));D&&S.push({name:E.userData.clipEntity,category:E.userData.clipCategory||"solid",allowWith:E.userData.clipAllowWith||[],box:D})})};R(t),R(n),R(s),R(r);for(let M=0;M<S.length;M++)for(let E=M+1;E<S.length;E++){let D=S[M],k=S[E];if(w1(D,k))continue;let z=b1(D.box,k.box);if(!z||z.depth<f)continue;let L=Ds(z.center,c);p.push({kind:"solid-overlap",label:h,subject:D.name,target:k.name,depth:z.depth,overlap:z.overlap.map(G=>Number(G.toFixed(3))),worldPos:[z.center.x,z.center.y,z.center.z],...L,message:`\u5B9E\u4F53\u7A7F\u6A21 ${D.name} <-> ${k.name} depth=${z.depth.toFixed(3)}`})}}return p}function Ip(i){let e=i;for(;e;){if(e.userData&&e.userData.clipEntity)return e.userData.clipEntity;e=e.parent}return null}function w1(i,e){return!!(i.name===e.name||i.allowWith.includes(e.name)||e.allowWith.includes(i.name)||i.allowWith.includes(e.category)||e.allowWith.includes(i.category)||i.category==="train"&&e.category==="train"||i.category==="pine"&&e.category==="pine"||i.category==="plaza"&&e.category==="plaza")}function Lp(i){let e=new Ce;e.name="clipping-debug-markers",e.userData.clipIgnore=!0,i.add(e);let t=new it(.22,12,12),n=new Et({color:16722731,transparent:!0,opacity:.82,depthTest:!1});return{show(s){this.clear();for(let r of s){let o=new C(t,n);o.position.set(r.worldPos[0],r.worldPos[1],r.worldPos[2]),o.renderOrder=999,e.add(o)}},clear(){for(;e.children.length>0;)e.remove(e.children[0])}}}var Np={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',sliders:'<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>',orbit:'<path d="M4.5 12a7.5 3.6 0 1 0 15 0a7.5 3.6 0 1 0 -15 0"/><path d="M12 4.5a7.5 7.5 0 0 1 6.7 4.2"/><path d="M16.2 8.7h2.7V6"/>',map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',soundOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 5.2L12 7.2l2.5-2M9.5 18.8L12 16.8l2.5 2"/>',book:'<path d="M12 6.5c-2.2-1.6-5.2-2-8-1.5v12.5c2.8-.5 5.8-.1 8 1.5 2.2-1.6 5.2-2 8-1.5V5c-2.8-.5-5.8-.1-8 1.5z"/><path d="M12 6.5V19"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',moon:'<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a5.8 5.8 0 0 0 10 10z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 4.2 1.8c-.9.7-1.8 1.2-1.8 2.4"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',scissors:'<circle cx="6.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="16.5" r="2.5"/><path d="M8.6 9L19 16.5M8.6 15L19 7.5"/>',play:'<path d="M7.5 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.8" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/>',prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',layers:'<path d="M12 4l8 4.2-8 4.3-8-4.3z"/><path d="M4 12.2l8 4.2 8-4.2"/><path d="M4 16.2l8 4.2 8-4.2"/>',pin:'<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',spark:'<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8z"/>',whistle:'<path d="M4 14.5a5 5 0 1 1 8.5 3.6H4z"/><path d="M12.5 12H20l-2-3h-5.5"/><path d="M16 5.5v2M19.5 6.5l-1.3 1.3"/>',compass:'<circle cx="12" cy="12" r="9"/><polygon points="12,6 14.4,12 12,18 9.6,12" fill="currentColor" stroke="none" opacity="0.22"/><path d="M12 6l2.4 6L12 18l-2.4-6z"/>'};function pt(i){return`<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${Np[i]||Np.spark}</svg></span>`}function Hp(i){i.innerHTML=`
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
  `;let e=i.querySelector("#exploded-label-layer"),t=fn.map(r=>{let o=document.createElement("span");return o.className="layer-tag",o.textContent=r.name,o.hidden=!0,e.appendChild(o),{layer:r,el:o}}),n=r=>i.querySelector(r),s=null;return{el:{viewport:n("#viewport-frame"),canvas:n("#scene-canvas"),waveform:n("#waveform-canvas"),modeBadge:n("#mode-badge"),sidebarLeft:n("#sidebar-left"),sidebarRight:n("#sidebar-right"),drawerBackdrop:n("#drawer-backdrop"),btnLeftDrawer:n("#btn-left-drawer"),btnRightDrawer:n("#btn-right-drawer"),btnCloseLeft:n("#btn-close-left"),btnCloseRight:n("#btn-close-right"),btnToggleBook:n("#btn-toggle-book"),btnToggleTheme:n("#btn-toggle-theme"),btnToggleDayNight:n("#btn-toggle-daynight"),themeButtons:Array.from(i.querySelectorAll("[data-theme-btn]")),themePhaseTag:n("#theme-phase-tag"),sliderThemeMorph:n("#slider-theme-morph"),valThemeMorph:n("#val-theme-morph"),btnToggleAudio:n("#btn-toggle-audio"),btnHelp:n("#btn-help"),btnHelpClose:n("#btn-help-close"),helpModal:n("#help-modal"),navButtons:Array.from(i.querySelectorAll("[data-nav]")),landmarkButtons:Array.from(i.querySelectorAll(".landmark-item")),tourBar:n("#tour-bar"),tourStatus:n("#tour-status"),btnTourPrev:n("#btn-tour-prev"),btnTourPlay:n("#btn-tour-play"),btnTourNext:n("#btn-tour-next"),btnTourExit:n("#btn-tour-exit"),btnCompass:n("#btn-compass"),compassNeedle:n("#compass-needle"),hudPitch:n("#hud-pitch"),hudZoom:n("#hud-zoom"),btnZoomIn:n("#btn-zoom-in"),btnZoomOut:n("#btn-zoom-out"),btnResetView:n("#btn-reset-view"),storyCard:n("#story-card"),cardCode:n("#card-code"),cardCategory:n("#card-category"),cardTitle:n("#card-title"),cardIllustration:n("#card-illustration"),cardStory:n("#card-story"),cardCraft:n("#card-craft"),btnCardClose:n("#btn-card-close"),btnCardAction:n("#btn-card-action"),cardActionLabel:n("#card-action-label"),btnCardSound:n("#btn-card-sound"),btnAutoOrbit:n("#btn-auto-orbit"),btnReplayOpen:n("#btn-replay-open"),btnDockHome:n("#btn-dock-home"),btnDockBlueprint:n("#btn-dock-blueprint"),sliderTime:n("#slider-time"),timeReadout:n("#time-readout"),timeMarks:Array.from(i.querySelectorAll(".time-mark")),bookPhaseTag:n("#book-phase-tag"),sliderBookAngle:n("#slider-book-angle"),valBookAngle:n("#val-book-angle"),chkExploded:n("#chk-exploded"),sliderExploded:n("#slider-exploded"),valExploded:n("#val-exploded"),chkBlueprint:n("#chk-blueprint"),sliderZoom:n("#slider-zoom"),valZoom:n("#val-zoom"),sliderDof:n("#slider-dof"),valDof:n("#val-dof"),sliderRpm:n("#slider-rpm"),valRpm:n("#val-rpm"),btnKineticsPlay:n("#btn-kinetics-play"),btnTrainWhistle:n("#btn-train-whistle"),chkSnow:n("#chk-snow"),chkConfetti:n("#chk-confetti"),sliderSnowDensity:n("#slider-snow-density"),valSnowDensity:n("#val-snow-density"),sliderWind:n("#slider-wind"),valWind:n("#val-wind"),chkAudioNodes:n("#chk-audio-nodes"),sliderVolMaster:n("#slider-vol-master"),valVolMaster:n("#val-vol-master"),sliderVolMusic:n("#slider-vol-music"),valVolMusic:n("#val-vol-music"),sliderVolAmbient:n("#slider-vol-ambient"),valVolAmbient:n("#val-vol-ambient"),sliderVolSfx:n("#slider-vol-sfx"),valVolSfx:n("#val-vol-sfx"),sectionWeather:n("#section-weather"),sectionAudio:n("#section-audio"),explodedLabelEls:t,toast:n("#toast")},showToast(r){let o=n("#toast");o.textContent=r,o.hidden=!1,o.classList.add("is-visible"),clearTimeout(s),s=window.setTimeout(()=>{o.classList.remove("is-visible"),window.setTimeout(()=>{o.hidden=!0},220)},2400)},syncTimeUI(r){let o=zh(r);n("#slider-time").value=String(r),n("#time-readout").textContent=`${Bf(r)} \xB7 ${o.label}`,i.querySelectorAll(".time-mark").forEach(h=>{let u=Number(h.dataset.hour);h.classList.toggle("is-active",zh(u).key===o.key)});let a=o.key==="night",l=n(".app-shell");l&&(l.dataset.theme=a?"night":"day");let c=n("#btn-toggle-daynight");c.innerHTML=`${pt(a?"sun":"moon")}<span class="pill-label">${a?"\u56DE\u5230\u5348\u540E":"\u96EA\u591C\u6A21\u5F0F"}</span>`},syncBookUI(r){let o=Math.round(r),a=Hf(o);n("#slider-book-angle").value=String(o),n("#val-book-angle").textContent=`${o}\xB0`,n("#book-phase-tag").textContent=a.label;let l=n("#btn-toggle-book"),c=o<30;l.innerHTML=`${pt("book")}<span class="pill-label">${c?"\u7FFB\u5F00\u7ACB\u4F53\u4E66":"\u5408\u4E0A\u7ACB\u4F53\u4E66"}</span>`},syncAudioUI(r){let o=n("#btn-toggle-audio");o.classList.toggle("is-active",r),o.innerHTML=`${pt(r?"sound":"soundOff")}<span class="pill-label">${r?"\u97F3\u6548\u5F00\u542F":"\u97F3\u6548\u5173\u95ED"}</span>`},syncThemeUI(r,o,a="papercraft"){let l=Math.round(Math.max(0,Math.min(1,r))*100),c=a==="steampunk"&&r>=.5,h=a==="constellation"&&r>=.5,u=h?"constellation":c?"steampunk":"papercraft",d=n(".app-shell");d&&(d.dataset.style=u),n("#slider-theme-morph").value=String(l),n("#val-theme-morph").textContent=`${l}%`,n("#theme-phase-tag").textContent=o||(h?"\u661F\u7A7A\u661F\u5EA7":c?"\u84B8\u6C7D\u670B\u514B":"\u7AE5\u8BDD\u7EB8\u827A"),i.querySelectorAll("[data-theme-btn]").forEach(y=>{y.classList.toggle("is-active",y.dataset.themeBtn===u)});let f=n("#btn-toggle-theme");if(f){f.classList.toggle("is-active",c||h);let y=h?"\u8FD8\u539F\u7EB8\u827A":c?"\u661F\u7A7A\u661F\u5EA7":"\u84B8\u6C7D\u670B\u514B";f.innerHTML=`${pt("spark")}<span class="pill-label">${y}</span>`}},openStoryCard(r,o){if(!r){n("#story-card").hidden=!0;return}n("#card-code").textContent=r.code,n("#card-category").textContent=r.category,n("#card-title").textContent=r.name,n("#card-illustration").innerHTML=zf(r.id),n("#card-story").textContent=r.story,n("#card-craft").textContent=r.craftNote,n("#card-action-label").textContent=r.actionLabel;let a=n("#story-card");a.classList.toggle("dock-left",o>=.5),a.classList.toggle("dock-right",o<.5),a.hidden=!1,a.classList.remove("is-unfolding"),a.offsetWidth,a.classList.add("is-unfolding")},syncCameraHud(r,o,a){let l=kh(r);n("#compass-needle").style.transform=`rotate(${l.toFixed(1)}deg)`;let c=Math.round(90-kh(o));n("#hud-pitch").textContent=`\u4EF0\u89D2 ${c}\xB0`;let h=`${a.toFixed(1)}x`;n("#hud-zoom").textContent=h,n("#val-zoom").textContent=h,n("#slider-zoom").value=a.toFixed(1)},setDrawer(r,o){let a=n("#sidebar-left"),l=n("#sidebar-right"),c=n("#drawer-backdrop");r==="left"?(a.classList.toggle("is-open",o),o&&l.classList.remove("is-open")):r==="right"?(l.classList.toggle("is-open",o),o&&a.classList.remove("is-open")):(a.classList.remove("is-open"),l.classList.remove("is-open")),c.hidden=!(a.classList.contains("is-open")||l.classList.contains("is-open"))}}}var T1=34,Su=4.6,Ru=24,Au=new B(.4,11.4,21.8),Cu=new B(0,1.35,.25),S1=new B(2.8,15.2,26.8),R1=new B(0,2.9,0);async function A1(){let i=document.getElementById("app");if(!i)return;let e=Hp(i),{el:t}=e,n=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent||"")||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),s=n?1:1.75,r=new Ea({canvas:t.canvas,antialias:!0,powerPreference:"default"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,s)),r.shadowMap.enabled=!0,r.shadowMap.type=n?Ya:_h,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0,r.toneMapping=mo,r.toneMappingExposure=.94,r.outputColorSpace=Vt;let o=new Ms,a=new gr(r),l=new el,c=new C(new Mt(18,18),new Et({color:16767382,side:vt}));c.position.set(0,12,6),c.lookAt(0,0,0);let h=new C(new Mt(14,10),new Et({color:16759132,side:vt}));h.position.set(12,5,4),h.lookAt(0,0,0);let u=new C(new Mt(14,12),new Et({color:3429762,side:vt}));u.position.set(-12,6,-6),u.lookAt(0,0,0),l.add(c,h,u);let d=a.fromScene(l,.04),f=new Ms;f.background=new xe(791590);let y=new C(new Mt(18,14),new Et({color:16775922,side:vt}));y.position.set(10,11,10),y.lookAt(0,0,0);let _=new C(new Mt(20,20),new Et({color:10665983,side:vt}));_.position.set(0,14,0),_.lookAt(0,0,0);let g=new C(new Mt(16,12),new Et({color:8033023,side:vt}));g.position.set(-12,7,-8),g.lookAt(0,0,0);let p=new C(new Mt(12,10),new Et({color:16770238,side:vt}));p.position.set(12,3,-4),p.lookAt(0,0,0),f.add(y,_,g,p);let v=a.fromScene(f,.035);o.environment=d.texture,o.environmentIntensity=.26;let x=new nn(36,16/9,.5,85);x.position.copy(Au);let m=new Qa(x,t.canvas);m.target.copy(Cu),m.enableDamping=!0,m.dampingFactor=.065,m.minDistance=Su,m.maxDistance=T1,m.minPolarAngle=Ps.degToRad(15),m.maxPolarAngle=Ps.degToRad(70),m.autoRotateSpeed=.85,m.update();let b=[],S=Of(),T=kf(S,b),R=n?2:Math.min(8,r.capabilities.getMaxAnisotropy()||4),M=async()=>{if(window.location.protocol==="file:")return null;try{let ne=await new tl().loadAsync("./assets/env/victorian_studio.hdr?v=23");ne.mapping=Qr;let Le=a.fromEquirectangular(ne);return ne.dispose(),Le}catch(ne){return an.warn("\u68DA\u62CD HDRI \u52A0\u8F7D\u5931\u8D25\uFF0C\u7EE7\u7EED\u4F7F\u7528\u7A0B\u5E8F\u5316\u73AF\u5883\u53CD\u5C04",{error:ne?.message||String(ne)}),null}},[E,D,k,z]=await Promise.all([np("./assets/models/",R),ip("./assets/models/",R),sp("./assets/models/",R,{isMobile:n}),M()]),L=z?z.texture:d.texture;z&&(o.environment=z.texture,d.dispose()),a.dispose();let G=ne=>{let Le=ne>=.35?v.texture:L;o.environment!==Le&&(o.environment=Le)},N=bp(S,b,{leftPageSurface:T.leftPageSurface,rightPageSurface:T.rightPageSurface,spineCenterGroup:T.spineCenterGroup},E,D,k),Q=wp(o,S.softDotMap,{isMobile:n}),Z=Rp(r,o,x),K=Cp();o.add(T.deskGroup),o.add(T.bookRoot),o.add(N.worldRoot),ls(T.deskGroup),Z.setTiltShift(0);let ue=Lp(o),ae=(ne=!0)=>{let Le=Dp({bookRoot:T.bookRoot,leftPageSurface:T.leftPageSurface,rightPageSurface:T.rightPageSurface,spineCenterGroup:T.spineCenterGroup,fxRoot:N.worldRoot,bookAngleDeg:j,bookHalfW:Rr,bookDepth:ui,camera:x,label:`live angle=${j.toFixed(1)}`}),Ye=Le.filter(dt=>dt.visibleInCamera);return ne&&ue.show(Ye),{total:Le.length,visible:Ye.length,findings:Ye}};window.__clippingKit={run:()=>ae(!1),highlight:()=>ae(!0),clear:()=>ue.clear()};let Te=!1;t.canvas.addEventListener("webglcontextlost",ne=>{ne.preventDefault(),Te=!0,an.warn("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u7B49\u5F85\u6D4F\u89C8\u5668\u6062\u590D"),e.showToast("\u56FE\u5F62\u6E32\u67D3\u4E0A\u4E0B\u6587\u6682\u65F6\u4E22\u5931\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u2026")}),t.canvas.addEventListener("webglcontextrestored",()=>{Te=!1,an.info("WebGL \u4E0A\u4E0B\u6587\u5DF2\u6062\u590D\uFF0C\u91CD\u65B0\u7F16\u8BD1\u7740\u8272\u5668"),r.compile(o,x),e.showToast("\u753B\u9762\u5DF2\u6062\u590D")}),window.__perfStats=()=>({calls:r.info.render.calls,triangles:r.info.render.triangles,programs:r.info.programs?r.info.programs.length:0,geometries:r.info.memory.geometries,textures:r.info.memory.textures,contextLost:Te});let De=14.2,j=52,de={active:!0,from:52,to:180,t:0,dur:1.45},w=null,A=null,U=!1,V=!1,Y=!0,oe=0,X=0,W={x:0,y:0},I=Q.applyHour(De,N,N.state.steampunkProgress,N.state.constellationProgress),le=T.updateOpenAngle(j);N.state.openAngleDeg=j,N.setSteampunkPrewarmVisible(!0),r.compile(o,x),N.setSteampunkPrewarmVisible(!1),e.syncTimeUI(De),e.syncBookUI(180),e.syncThemeUI(0,cl(0),"papercraft");function q(){let ne=x.position.distanceTo(m.target);return 1+Ze((Ru-ne)/(Ru-Su),0,1)*9}function fe(ne){let Ye=(Ze(ne,1,10)-1)/9,dt=ke(Ru,Su,Ye),at=new B().subVectors(x.position,m.target).normalize();x.position.copy(m.target).addScaledVector(at,dt),m.update()}function ge(ne,Le,Ye=1.05){w={fromPos:x.position.clone(),toPos:new B(...ne),fromTarget:m.target.clone(),toTarget:new B(...Le),t:0,dur:Ye}}function Ie(ne,Le=1.65){de={active:!0,from:j,to:Ze(ne,0,180),t:0,dur:Le},K.playPaperRustle(),an.info("\u64AD\u653E\u7ACB\u4F53\u4E66\u6298\u53E0\u52A8\u753B",{fromDeg:j,toDeg:ne})}function Pe(ne,Le={}){let Ye=En.find(Bt=>Bt.id===ne);if(!Ye)return;j<150&&Ie(180,1.35),A=ne,N.state.selectedLandmarkId=ne;let dt=ne==="train"?[N.getTrainPosition().x,.75,N.getTrainPosition().z]:[Ye.target[0],Ye.target[1]+N.getExplodedOffset(ne==="tree"?"tree":ne==="pond"?"terrain":"arch"),Ye.target[2]];if(!Le.skipFly){let Bt=ne==="train"?[dt[0]-4.2,3.8,dt[2]+5.2]:Ye.cameraPos;ge(Bt,dt,1)}let At=(new B(...Ye.hotspotPos).project(x).x+1)*.5;e.openStoryCard(Ye,At),K.playPaperRustle(),t.landmarkButtons.forEach(Bt=>Bt.classList.toggle("is-active",Bt.dataset.landmark===ne)),t.modeBadge.textContent=`\u805A\u7126 \xB7 ${Ye.shortName}`,an.info("\u9009\u4E2D\u5730\u6807\u5E76\u5C55\u5F00\u6545\u4E8B\u5361",{landmarkId:ne})}function O(){A=null,N.state.selectedLandmarkId=null,e.openStoryCard(null,0),t.landmarkButtons.forEach(ne=>ne.classList.remove("is-active")),V||(t.modeBadge.textContent=N.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5")}function P(){O(),he(),ge(Au.toArray(),Cu.toArray(),1.05),j<170&&Ie(180,1.5),e.setDrawer("none",!1),an.info("\u590D\u4F4D\u81F3\u5168\u666F\u89C6\u89D2")}function ee(){V=!0,Y=!0,X=0,t.tourBar.hidden=!1,t.btnTourPlay.innerHTML=pt("pause"),t.modeBadge.textContent="\u7EB8\u827A\u6F2B\u6E38\u4E2D",ve(0),e.setDrawer("none",!1)}function he(){V=!1,t.tourBar.hidden=!0,t.modeBadge.textContent=N.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"}function ve(ne){oe=(ne%En.length+En.length)%En.length,X=0;let Le=En[oe];t.tourStatus.textContent=`${Le.code} / 0${En.length} \xB7 ${Le.name}`,Pe(Le.id)}function $(ne){De=Ze(ne,6,24),G(N.state.constellationProgress),I=Q.applyHour(De,N,N.state.steampunkProgress,N.state.constellationProgress),r.toneMappingExposure=ke(.94,1.06,Math.max(N.state.steampunkProgress,N.state.constellationProgress)),Z.setBloomForNight(I),e.syncTimeUI(De)}Z.setBloomForNight(I);function Se(ne){if(ne==="steampunk"&&!N.steampunkAvailable){e.showToast("\u84B8\u6C7D\u670B\u514B\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}if(ne==="constellation"&&!N.constellationAvailable){e.showToast("\u661F\u7A7A\u661F\u5EA7\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}j<150&&Ie(180,1.35),N.setTheme(ne),ne==="constellation"?(K.playCelestialMorph(!0),e.showToast("\u6B63\u5728\u70B9\u4EAE\u5341\u4E8C\u5BAB\u661F\u76D8\u4E0E\u94F6\u6CB3\uFF0C\u8FC7\u6E21\u81F3\u661F\u7A7A\u661F\u5EA7\u5947\u5883\u2026")):ne==="steampunk"?(K.playClockworkMorph(!0),e.showToast("\u6B63\u5728\u542F\u52A8\u53D1\u6761\u673A\u68B0\uFF0C\u8FC7\u6E21\u81F3\u84B8\u6C7D\u670B\u514B\u573A\u666F\u2026")):(K.playCelestialMorph(!1),e.showToast("\u6B63\u5728\u6536\u8D77\u4E3B\u9898\u673A\u5173\uFF0C\u8FD8\u539F\u7AE5\u8BDD\u7EB8\u827A\u5723\u8BDE\u2026")),an.info("\u89E6\u53D1\u573A\u666F\u98CE\u683C\u8FC7\u6E21",{themeId:ne})}function J(){let ne=N.state.themeId;Se(ne==="papercraft"?N.steampunkAvailable?"steampunk":"constellation":ne==="steampunk"&&N.constellationAvailable?"constellation":"papercraft")}function re(ne){let Le=En.find(dt=>dt.id===ne);if(!Le)return;let Ye=N.triggerAction(Le.actionKind);e.showToast(Ye),Le.actionKind==="train-whistle"?K.playTrainWhistle():Le.actionKind==="tree-music"?K.playMusicChord():Le.actionKind==="market-cheer"||Le.actionKind==="pond-twirl"?K.playBellBurst():K.playPaperRustle(),an.info("\u89E6\u53D1\u5730\u6807\u4E92\u52A8\u673A\u5173",{landmarkId:ne,action:Le.actionKind})}t.btnLeftDrawer.addEventListener("click",()=>e.setDrawer("left",!0)),t.btnRightDrawer.addEventListener("click",()=>e.setDrawer("right",!0)),t.btnCloseLeft.addEventListener("click",()=>e.setDrawer("left",!1)),t.btnCloseRight.addEventListener("click",()=>e.setDrawer("right",!1)),t.drawerBackdrop.addEventListener("click",()=>e.setDrawer("none",!1)),t.btnToggleTheme.addEventListener("click",J),t.themeButtons.forEach(ne=>{ne.addEventListener("click",()=>Se(ne.dataset.themeBtn))}),t.sliderThemeMorph.addEventListener("input",ne=>{let Le=Number(ne.target.value)/100,Ye=N.state.activeStyleId||"steampunk";Ye==="steampunk"&&!N.steampunkAvailable&&Le>0||Ye==="constellation"&&!N.constellationAvailable&&Le>0||(N.setThemeProgress(Le,Ye),G(N.state.constellationProgress),I=Q.applyHour(De,N,N.state.steampunkProgress,N.state.constellationProgress),r.toneMappingExposure=ke(.94,1.06,Math.max(N.state.steampunkProgress,N.state.constellationProgress)),Z.setBloomForNight(I),e.syncThemeUI(Le,cl(Le,Ye),N.state.themeId))}),t.btnToggleBook.addEventListener("click",()=>{let ne=j<90?180:0;Ie(ne,1.55),ne===0&&O()}),t.btnToggleDayNight.addEventListener("click",()=>{let ne=De>=19?13.5:22;$(ne),an.info("\u4E00\u952E\u5207\u6362\u663C\u591C",{hour:ne})}),t.btnToggleAudio.addEventListener("click",async()=>{let ne=await K.toggle();e.syncAudioUI(ne),e.showToast(ne?"\u5DF2\u5F00\u542F\u7A7A\u95F4\u516B\u97F3\u76D2\u4E0E\u51AC\u65E5\u97F3\u666F":"\u5DF2\u9759\u97F3\u7A7A\u95F4\u97F3\u666F")}),t.btnHelp.addEventListener("click",()=>{t.helpModal.hidden=!1}),t.btnHelpClose.addEventListener("click",()=>{t.helpModal.hidden=!0}),t.helpModal.addEventListener("click",ne=>{ne.target===t.helpModal&&(t.helpModal.hidden=!0)}),t.navButtons.forEach(ne=>{ne.addEventListener("click",()=>{t.navButtons.forEach(Ye=>Ye.classList.remove("is-active")),ne.classList.add("is-active");let Le=ne.dataset.nav;Le==="overview"?P():Le==="tour"?ee():Le==="sounds"?(N.state.showAudioNodes=!0,t.chkAudioNodes.checked=!0,K.toggle(!0).then(Ye=>e.syncAudioUI(Ye)),t.sectionAudio.scrollIntoView({behavior:"smooth",block:"center"}),e.setDrawer("right",!0),e.showToast("\u5DF2\u6FC0\u6D3B 3D \u7A7A\u95F4\u97F3\u6E90\u8109\u51B2\u5149\u5708")):Le==="weather"&&(N.state.snowEnabled=!0,N.state.confettiMode=!N.state.confettiMode,t.chkSnow.checked=!0,t.chkConfetti.checked=N.state.confettiMode,t.sectionWeather.scrollIntoView({behavior:"smooth",block:"center"}),e.showToast(N.state.confettiMode?"\u5DF2\u5207\u6362\u4E3A\u526A\u7EB8\u5F69\u5C51\u6C1B\u56F4":"\u5DF2\u5207\u6362\u4E3A\u51AC\u65E5\u7ED2\u96EA\u6C1B\u56F4"))})}),t.landmarkButtons.forEach(ne=>{ne.addEventListener("click",()=>{Pe(ne.dataset.landmark),e.setDrawer("none",!1)})}),t.btnTourPrev.addEventListener("click",()=>ve(oe-1)),t.btnTourNext.addEventListener("click",()=>ve(oe+1)),t.btnTourExit.addEventListener("click",()=>{he(),O()}),t.btnTourPlay.addEventListener("click",()=>{Y=!Y,t.btnTourPlay.innerHTML=pt(Y?"pause":"play")}),t.btnCardClose.addEventListener("click",O),t.btnCardAction.addEventListener("click",()=>{A&&re(A)}),t.btnCardSound.addEventListener("click",async()=>{if(!K.state.enabled){let ne=await K.toggle(!0);e.syncAudioUI(ne)}A==="train"?K.playTrainWhistle():A==="tree"?K.playMusicChord():K.playBellBurst()}),t.btnCompass.addEventListener("click",()=>{let ne=x.position.distanceTo(m.target),Le=m.getPolarAngle(),Ye=m.target.clone(),dt=[Ye.x,Ye.y+Math.cos(Le)*ne,Ye.z+Math.sin(Le)*ne];ge(dt,Ye.toArray(),.75)}),t.btnZoomIn.addEventListener("click",()=>fe(q()+1)),t.btnZoomOut.addEventListener("click",()=>fe(q()-1)),t.btnResetView.addEventListener("click",P),t.btnAutoOrbit.addEventListener("click",()=>{m.autoRotate=!m.autoRotate,t.btnAutoOrbit.setAttribute("aria-pressed",String(m.autoRotate)),t.btnAutoOrbit.classList.toggle("is-active",m.autoRotate)}),t.btnReplayOpen.addEventListener("click",()=>{O(),j=0,T.updateOpenAngle(0),N.state.openAngleDeg=0,Ie(180,2)}),t.btnDockHome.addEventListener("click",P);let Me=ne=>{U=ne!==void 0?ne:!U,N.setFoldBlueprintVisible(U),t.chkBlueprint.checked=U,t.btnDockBlueprint.setAttribute("aria-pressed",String(U)),t.btnDockBlueprint.classList.toggle("is-active",U),an.info("\u5207\u6362\u6298\u75D5\u88C1\u5207\u84DD\u56FE",{visible:U})};t.btnDockBlueprint.addEventListener("click",()=>Me()),t.chkBlueprint.addEventListener("change",ne=>Me(ne.target.checked)),t.sliderTime.addEventListener("input",ne=>$(Number(ne.target.value))),t.timeMarks.forEach(ne=>{ne.addEventListener("click",()=>{$(Number(ne.dataset.hour)),an.info("\u5207\u6362\u663C\u591C\u5173\u952E\u5E27",{label:ne.textContent,hour:Number(ne.dataset.hour)})})}),t.sliderBookAngle.addEventListener("input",ne=>{de.active=!1,j=Number(ne.target.value),le=T.updateOpenAngle(j),N.state.openAngleDeg=j,e.syncBookUI(j)});let ce=ne=>{let Le=Ze(ne,0,100),Ye=N.state.targetExplodedAmount<=.05;Le>5&&j<176&&Ie(180,.9),N.state.targetExplodedAmount=Le/100,t.sliderExploded.value=String(Le),t.valExploded.textContent=`${Le}%`,t.chkExploded.checked=Le>2,!A&&!V&&(t.modeBadge.textContent=Le>5?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"),Ye&&Le>=50?(O(),ge(S1.toArray(),R1.toArray(),.9)):!Ye&&Le===0&&!A&&ge(Au.toArray(),Cu.toArray(),.85)};t.chkExploded.addEventListener("change",ne=>ce(ne.target.checked?100:0)),t.sliderExploded.addEventListener("input",ne=>ce(Number(ne.target.value))),t.sliderZoom.addEventListener("input",ne=>fe(Number(ne.target.value))),t.sliderDof.addEventListener("input",ne=>{let Le=Number(ne.target.value);t.valDof.textContent=`${Le}%`,Z.setTiltShift(Le/100)}),t.sliderRpm.addEventListener("input",ne=>{let Le=Number(ne.target.value);N.state.rpm=Le,t.valRpm.textContent=`${Le} RPM`}),t.btnKineticsPlay.addEventListener("click",()=>{N.state.playing=!N.state.playing,t.btnKineticsPlay.innerHTML=`${pt(N.state.playing?"pause":"play")}<span>${N.state.playing?"\u6682\u505C\u673A\u5173":"\u542F\u52A8\u673A\u5173"}</span>`,an.info("\u5207\u6362\u673A\u5173\u542F\u505C",{playing:N.state.playing})}),t.btnTrainWhistle.addEventListener("click",()=>re("train")),t.chkSnow.addEventListener("change",ne=>{N.state.snowEnabled=ne.target.checked}),t.chkConfetti.addEventListener("change",ne=>{N.state.confettiMode=ne.target.checked}),t.sliderSnowDensity.addEventListener("input",ne=>{let Le=Number(ne.target.value);N.state.snowDensity=Le/100,t.valSnowDensity.textContent=`${Le}%`}),t.sliderWind.addEventListener("input",ne=>{let Le=Number(ne.target.value);N.state.windSpeed=Le/100,t.valWind.textContent=`${Le}%`}),t.chkAudioNodes.addEventListener("change",ne=>{N.state.showAudioNodes=ne.target.checked});let Ae=(ne,Le,Ye)=>{ne.addEventListener("input",dt=>{let at=Number(dt.target.value);Le.textContent=`${at}%`,K.setVolumes({[Ye]:at/100})})};Ae(t.sliderVolMaster,t.valVolMaster,"master"),Ae(t.sliderVolMusic,t.valVolMusic,"music"),Ae(t.sliderVolAmbient,t.valVolAmbient,"ambient"),Ae(t.sliderVolSfx,t.valVolSfx,"sfx");let Ne=new Wa,Ve=new we,He=(ne,Le)=>{let Ye=t.canvas.getBoundingClientRect();Ve.x=(ne-Ye.left)/Ye.width*2-1,Ve.y=-((Le-Ye.top)/Ye.height)*2+1,Ne.setFromCamera(Ve,x);let dt=Ne.intersectObjects(N.interactiveMeshes,!1);return dt.length>0&&dt[0].object.userData.landmarkId||null};t.canvas.addEventListener("pointerdown",ne=>{W={x:ne.clientX,y:ne.clientY},w=null}),t.canvas.addEventListener("pointerup",ne=>{if(Math.hypot(ne.clientX-W.x,ne.clientY-W.y)>6)return;let Ye=He(ne.clientX,ne.clientY);Ye&&Pe(Ye)});let qe=0;t.canvas.addEventListener("pointermove",ne=>{if(ne.buttons!==0||N.state.themeAnimActive||de.active)return;let Le=performance.now();if(Le-qe<60)return;qe=Le;let Ye=He(ne.clientX,ne.clientY);t.canvas.style.cursor=Ye?"pointer":"grab"}),t.canvas.addEventListener("dblclick",ne=>{let Le=He(ne.clientX,ne.clientY);Le?Pe(Le):P()}),window.addEventListener("keydown",ne=>{if(!(ne.target&&["INPUT","TEXTAREA"].includes(ne.target.tagName)))if(ne.key==="Escape")t.helpModal.hidden?A&&O():t.helpModal.hidden=!0;else if(ne.code==="Space")ne.preventDefault(),t.btnKineticsPlay.click();else if(ne.key==="t"||ne.key==="T")J();else if(ne.key>="1"&&ne.key<="6"){let Le=Number(ne.key)-1;En[Le]&&Pe(En[Le].id)}else V&&ne.key==="ArrowRight"?ve(oe+1):V&&ne.key==="ArrowLeft"&&ve(oe-1)}),new URLSearchParams(window.location.search).get("clipping")==="1"&&window.setTimeout(()=>{let ne=ae(!0);an.info("\u7A7F\u6A21\u8C03\u8BD5\u6A21\u5F0F\u626B\u63CF\u5B8C\u6210",{visible:ne.visible,total:ne.total})},1800);let Re=window.innerWidth<=1120,be=1280,F=720;function me(){let ne=window.innerWidth<=1120;ne&&!Re&&e.setDrawer("none",!1),Re=ne;let Le=t.viewport.getBoundingClientRect(),Ye=Math.max(1,Math.floor(Le.width)),dt=Math.max(1,Math.floor(Le.height)),at=Math.min(window.devicePixelRatio||1,s),At=Ye/dt;be=Ye,F=dt,x.aspect=At,x.fov=At<.75?56:At<1?48:36,x.updateProjectionMatrix(),r.setPixelRatio(at),r.setSize(Ye,dt,!1),Z.resize(Ye,dt,at)}new ResizeObserver(me).observe(t.viewport),window.addEventListener("resize",me),me();let ye=new B,Be=new br,Ue=0;function tt(){let ne=N.state.explodedAmount>.25;for(let Le of t.explodedLabelEls)if(Le.el.hidden=!ne,!!ne)if(ye.set(Le.layer.labelPos[0],Le.layer.offsetY*N.state.explodedAmount+.5,Le.layer.labelPos[2]),ye.project(x),ye.z>-1&&ye.z<1){let Ye=Ze((ye.x*.5+.5)*be,86,be-86),dt=Ze((-ye.y*.5+.5)*F,26,F-26);Le.el.style.transform=`translate(${Ye.toFixed(1)}px, ${dt.toFixed(1)}px) translate(-50%, -50%)`}else Le.el.hidden=!0}let mt=null,Ot=document.hidden,Ke=0,$t=!1;m.addEventListener("start",()=>{$t=!0}),m.addEventListener("end",()=>{$t=!1});function Wt(){Ot||mt!==null||(mt=requestAnimationFrame(ti))}document.addEventListener("visibilitychange",()=>{Ot=document.hidden,Ot?mt!==null&&(cancelAnimationFrame(mt),mt=null):(Be.getDelta(),Wt())});let jt=0;function ti(ne=0){if(mt=null,Ot||(Wt(),!($t||de.active||!!w||m.autoRotate||N.state.themeAnimActive)&&ne-Ke<31))return;Ke=ne;let Ye=Math.min(Be.getDelta(),.06),dt=Be.elapsedTime;if(de.active){de.t+=Ye/de.dur;let mn=Fh(Math.min(1,de.t));j=ke(de.from,de.to,mn),le=T.updateOpenAngle(j),N.state.openAngleDeg=j,de.t>=1?(de.active=!1,j=de.to,le=T.updateOpenAngle(j),e.syncBookUI(j)):dt-Ue>.08&&e.syncBookUI(j)}if(w){w.t+=Ye/w.dur;let mn=Fh(Math.min(1,w.t));x.position.lerpVectors(w.fromPos,w.toPos,mn),m.target.lerpVectors(w.fromTarget,w.toTarget,mn),w.t>=1&&(w=null)}m.target.x=Ze(m.target.x,-7,7),m.target.z=Ze(m.target.z,-6,6),m.target.y=Ze(m.target.y,.2,4.5),m.update(),V&&Y&&(X+=Ye,X>6.5&&ve(oe+1));let at=N.state.steampunkProgress,At=N.state.constellationProgress;if(Q.update(dt),N.update(Ye,dt,I,le),Math.abs(N.state.steampunkProgress-at)>1e-5||Math.abs(N.state.constellationProgress-At)>1e-5){let mn=N.state.themeProgress,Oe=N.state.activeStyleId;G(N.state.constellationProgress),I=Q.applyHour(De,N,N.state.steampunkProgress,N.state.constellationProgress),r.toneMappingExposure=ke(.94,1.06,Math.max(N.state.steampunkProgress,N.state.constellationProgress)),Z.setBloomForNight(I),(!N.state.themeAnimActive||ne-Ue>65)&&(Ue=ne,e.syncThemeUI(mn,cl(mn,Oe),N.state.themeId))}jt++;let Bt=de.active||N.state.themeAnimActive?3:6;if(jt>=Bt&&(jt=0,r.shadowMap.needsUpdate=!0),Z.render(),tt(),K.state.enabled){let mn=x.position.distanceTo(m.target);K.updateSpatial(mn),K.drawWaveform(t.waveform,dt)}dt-Ue>.08&&(Ue=dt,e.syncCameraHud(m.getAzimuthalAngle(),m.getPolarAngle(),q()))}an.info("\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2\u521D\u59CB\u5316\u5B8C\u6210",{landmarks:En.length,layers:fn.length,glbLoaded:!!E}),Wt()}A1();})();
