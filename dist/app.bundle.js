(()=>{var Eh="170",Cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wp=0,Nu=1,Xp=2;var $a=1,Mh=2,Pi=3,xi=0,Xt=1,gt=2,yi=0,so=1,Ot=2,Bu=3,Uu=4,Yp=5,Es=100,qp=101,$p=102,Zp=103,jp=104,Kp=200,Jp=201,Qp=202,e0=203,ic=204,sc=205,t0=206,n0=207,i0=208,s0=209,o0=210,r0=211,a0=212,l0=213,c0=214,oc=0,rc=1,ac=2,co=3,lc=4,cc=5,hc=6,uc=7,cf=0,h0=1,u0=2,Qi=0,bh=1,wh=2,Th=3,Sh=4,d0=5,yr=6,Rh=7,ku="attached",f0="detached",hf=300,ho=301,uo=302,nr=303,dc=304,Za=306,_i=1e3,hi=1001,ir=1002,Mn=1003,Ah=1004;var to=1005;var $t=1006,jo=1007;var ui=1008;var Ni=1009,uf=1010,df=1011,sr=1012,Ch=1013,bs=1014,Rn=1015,pn=1016,Ph=1017,Ih=1018,fo=1020,ff=35902,pf=1021,mf=1022,qn=1023,gf=1024,yf=1025,oo=1026,po=1027,Lh=1028,Dh=1029,xf=1030,Hh=1031;var Nh=1033,ha=33776,ua=33777,da=33778,fa=33779,fc=35840,pc=35841,mc=35842,gc=35843,yc=36196,xc=37492,_c=37496,vc=37808,Ec=37809,Mc=37810,bc=37811,wc=37812,Tc=37813,Sc=37814,Rc=37815,Ac=37816,Cc=37817,Pc=37818,Ic=37819,Lc=37820,Dc=37821,pa=36492,Hc=36494,Nc=36495,_f=36283,Bc=36284,Uc=36285,kc=36286;var mo=2300,go=2301,vl=2302,Ou=2400,Fu=2401,zu=2402,p0=2500;var vf=0,ja=1,xr=2,m0=3200,g0=3201;var Ef=0,y0=1,Ki="",bt="srgb",mn="srgb-linear",Ka="linear",Nt="srgb";var Bs=7680;var Gu=519,x0=512,_0=513,v0=514,Mf=515,E0=516,M0=517,b0=518,w0=519,Oc=35044;var Vu="300 es",Di=2e3,ma=2001,Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wu=1234567,ro=Math.PI/180,yo=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function Bh(i,e){return(i%e+e)%e}function T0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function S0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ko(i,e,t){return(1-t)*i+t*e}function R0(i,e,t,n){return Ko(i,e,1-Math.exp(-t*n))}function A0(i,e=1){return e-Math.abs(Bh(i,e*2)-e)}function C0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function P0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function I0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function L0(i,e){return i+Math.random()*(e-i)}function D0(i){return i*(.5-Math.random())}function H0(i){i!==void 0&&(Wu=i);let e=Wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function N0(i){return i*ro}function B0(i){return i*yo}function U0(i){return(i&i-1)===0&&i!==0}function k0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function O0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function F0(i,e,t,n,s){let o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),u=o((e-n)/2),d=r((e-n)/2),f=o((n-e)/2),m=r((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Is={DEG2RAD:ro,RAD2DEG:yo,generateUUID:$n,clamp:Jt,euclideanModulo:Bh,mapLinear:T0,inverseLerp:S0,lerp:Ko,damp:R0,pingpong:A0,smoothstep:C0,smootherstep:P0,randInt:I0,randFloat:L0,randFloatSpread:D0,seededRandom:H0,degToRad:N0,radToDeg:B0,isPowerOfTwo:U0,ceilPowerOfTwo:k0,floorPowerOfTwo:O0,setQuaternionFromProperEuler:F0,normalize:Bt,denormalize:ci},Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class i{constructor(e,t,n,s,o,r,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c)}set(e,t,n,s,o,r,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],y=s[3],p=s[6],b=s[1],v=s[4],g=s[7],w=s[2],S=s[5],T=s[8];return o[0]=r*x+a*b+l*w,o[3]=r*y+a*v+l*S,o[6]=r*p+a*g+l*T,o[1]=c*x+h*b+u*w,o[4]=c*y+h*v+u*S,o[7]=c*p+h*g+u*T,o[2]=d*x+f*b+m*w,o[5]=d*y+f*v+m*S,o[8]=d*p+f*g+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*r)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*o-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new ft;function bf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function z0(){let i=or("canvas");return i.style.display="block",i}var Xu={};function $o(i){i in Xu||(Xu[i]=!0,console.warn(i))}function G0(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function V0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function W0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _t={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Nt&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Nt&&(i.r=ao(i.r),i.g=ao(i.g),i.b=ao(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?Ka:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yu=[.64,.33,.3,.6,.15,.06],qu=[.2126,.7152,.0722],$u=[.3127,.329],Zu=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t.define({[mn]:{primaries:Yu,whitePoint:$u,transfer:Ka,toXYZ:Zu,fromXYZ:ju,luminanceCoefficients:qu,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:Yu,whitePoint:$u,transfer:Nt,toXYZ:Zu,fromXYZ:ju,luminanceCoefficients:qu,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}});var Us,Fc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Us===void 0&&(Us=or("canvas")),Us.width=e.width,Us.height=e.height;let n=Us.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Hi(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,ga=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ml(s[r].image)):o.push(Ml(s[r]))}else o=Ml(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Y0=0,cn=class i extends Bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,o=$t,r=ui,a=qn,l=Ni,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=$n(),this.name="",this.source=new ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=hf;cn.DEFAULT_ANISOTROPY=1;var Lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],y=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+y)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,g=(f+1)/2,w=(p+1)/2,S=(h+d)/4,T=(u+x)/4,R=(m+y)/4;return v>g&&v>w?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=S/n,o=T/n):g>w?g<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(g),n=S/s,o=R/s):w<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),n=T/o,s=R/o),this.set(n,s,o,t),this}let b=Math.sqrt((y-m)*(y-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(y-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends Bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ga(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=o[r+0],f=o[r+1],m=o[r+2],x=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let y=1-a,p=l*d+c*f+h*m+u*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),S=Math.atan2(w,p*b);y=Math.sin(y*S)/w,a=Math.sin(a*S)/w}let g=a*b;if(l=l*y+d*g,c=c*y+f*g,h=h*y+m*g,u=u*y+x*g,y===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),d=l(n/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*n),h=2*(a*t-o*s),u=2*(o*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new U,Ku=new hn,An=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,oi):oi.fromBufferAttribute(o,r),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uo),Cr.subVectors(this.max,Uo),ks.subVectors(e.a,Uo),Os.subVectors(e.b,Uo),Fs.subVectors(e.c,Uo),Xi.subVectors(Os,ks),Yi.subVectors(Fs,Os),ps.subVectors(ks,Fs);let t=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-ps.z,ps.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,ps.z,0,-ps.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-ps.y,ps.x,0];return!wl(t,ks,Os,Fs,Cr)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,ks,Os,Fs,Cr))?!1:(Pr.crossVectors(Xi,Yi),t=[Pr.x,Pr.y,Pr.z],wl(t,ks,Os,Fs,Cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new U,new U,new U,new U,new U,new U,new U,new U],oi=new U,Ar=new An,ks=new U,Os=new U,Fs=new U,Xi=new U,Yi=new U,ps=new U,Uo=new U,Cr=new U,Pr=new U,ms=new U;function wl(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ms.fromArray(i,o);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var q0=new An,ko=new U,Tl=new U,Fn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q0.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);let t=ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ko,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(Tl)),this.expandByPoint(ko.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new U,Sl=new U,Ir=new U,qi=new U,Rl=new U,Lr=new U,Al=new U,Ui=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sl.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(Sl);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Ir),a=qi.dot(this.direction),l=-qi.dot(Ir),c=qi.lengthSq(),h=Math.abs(1-r*r),u,d,f,m;if(h>0)if(u=r*l-a,d=r*a-l,m=o*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sl).addScaledVector(Ir,d),f}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,o){Rl.subVectors(t,e),Lr.subVectors(n,e),Al.crossVectors(Rl,Lr);let r=this.direction.dot(Al),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;qi.subVectors(this.origin,e);let l=a*this.direction.dot(Lr.crossVectors(qi,Lr));if(l<0)return null;let c=a*this.direction.dot(Rl.cross(qi));if(c<0||l+c>r)return null;let h=-a*qi.dot(Al);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,o,r,a,l,c,h,u,d,f,m,x,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c,h,u,d,f,m,x,y)}set(e,t,n,s,o,r,a,l,c,h,u,d,f,m,x,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),o=1/zs.setFromMatrixColumn(e,1).length(),r=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let d=r*h,f=r*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=r*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*a,t[4]=-r*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*h,t[9]=x-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let d=r*h,f=r*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=r*l,f=r*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=r*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($0,e,Z0)}lookAt(e,t,n){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),$i.crossVectors(n,kn),$i.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),$i.crossVectors(n,kn)),$i.normalize(),Dr.crossVectors(kn,$i),s[0]=$i.x,s[4]=Dr.x,s[8]=kn.x,s[1]=$i.y,s[5]=Dr.y,s[9]=kn.y,s[2]=$i.z,s[6]=Dr.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],y=n[10],p=n[14],b=n[3],v=n[7],g=n[11],w=n[15],S=s[0],T=s[4],R=s[8],_=s[12],E=s[1],I=s[5],k=s[9],F=s[13],C=s[2],z=s[6],N=s[10],j=s[14],W=s[3],Y=s[7],Q=s[11],ee=s[15];return o[0]=r*S+a*E+l*C+c*W,o[4]=r*T+a*I+l*z+c*Y,o[8]=r*R+a*k+l*N+c*Q,o[12]=r*_+a*F+l*j+c*ee,o[1]=h*S+u*E+d*C+f*W,o[5]=h*T+u*I+d*z+f*Y,o[9]=h*R+u*k+d*N+f*Q,o[13]=h*_+u*F+d*j+f*ee,o[2]=m*S+x*E+y*C+p*W,o[6]=m*T+x*I+y*z+p*Y,o[10]=m*R+x*k+y*N+p*Q,o[14]=m*_+x*F+y*j+p*ee,o[3]=b*S+v*E+g*C+w*W,o[7]=b*T+v*I+g*z+w*Y,o[11]=b*R+v*k+g*N+w*Q,o[15]=b*_+v*F+g*j+w*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],y=e[11],p=e[15];return m*(+o*l*u-s*c*u-o*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+o*r*d-s*r*f+s*c*h-o*l*h)+y*(+t*c*u-t*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*r*u-n*r*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],y=e[14],p=e[15],b=u*y*c-x*d*c+x*l*f-a*y*f-u*l*p+a*d*p,v=m*d*c-h*y*c-m*l*f+r*y*f+h*l*p-r*d*p,g=h*x*c-m*u*c+m*a*f-r*x*f-h*a*p+r*u*p,w=m*u*l-h*x*l-m*a*d+r*x*d+h*a*y-r*u*y,S=t*b+n*v+s*g+o*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=b*T,e[1]=(x*d*o-u*y*o-x*s*f+n*y*f+u*s*p-n*d*p)*T,e[2]=(a*y*o-x*l*o+x*s*c-n*y*c-a*s*p+n*l*p)*T,e[3]=(u*l*o-a*d*o-u*s*c+n*d*c+a*s*f-n*l*f)*T,e[4]=v*T,e[5]=(h*y*o-m*d*o+m*s*f-t*y*f-h*s*p+t*d*p)*T,e[6]=(m*l*o-r*y*o-m*s*c+t*y*c+r*s*p-t*l*p)*T,e[7]=(r*d*o-h*l*o+h*s*c-t*d*c-r*s*f+t*l*f)*T,e[8]=g*T,e[9]=(m*u*o-h*x*o-m*n*f+t*x*f+h*n*p-t*u*p)*T,e[10]=(r*x*o-m*a*o+m*n*c-t*x*c-r*n*p+t*a*p)*T,e[11]=(h*a*o-r*u*o-h*n*c+t*u*c+r*n*f-t*a*f)*T,e[12]=w*T,e[13]=(h*x*s-m*u*s+m*n*d-t*x*d-h*n*y+t*u*y)*T,e[14]=(m*a*s-r*x*s-m*n*l+t*x*l+r*n*y-t*a*y)*T,e[15]=(r*u*s-h*a*s+h*n*l-t*u*l-r*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,m=o*u,x=r*h,y=r*u,p=a*u,b=l*c,v=l*h,g=l*u,w=n.x,S=n.y,T=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+g)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(f-g)*S,s[5]=(1-(d+p))*S,s[6]=(y+b)*S,s[7]=0,s[8]=(m+v)*T,s[9]=(y-b)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=zs.set(s[0],s[1],s[2]).length(),r=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],ri.copy(this);let c=1/o,h=1/r,u=1/a;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Di){let l=this.elements,c=2*o/(t-e),h=2*o/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(a===Di)f=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===ma)f=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Di){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(r-o),d=(t+e)*c,f=(n+s)*h,m,x;if(a===Di)m=(r+o)*u,x=-2*u;else if(a===ma)m=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new U,ri=new nt,$0=new U(0,0,0),Z0=new U(1,1,1),$i=new U,Dr=new U,kn=new U,Ju=new nt,Qu=new hn,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j0=0,ed=new U,Gs=new hn,Si=new nt,Hr=new U,Oo=new U,K0=new U,J0=new hn,td=new U(1,0,0),nd=new U(0,1,0),id=new U(0,0,1),sd={type:"added"},Q0={type:"removed"},Vs={type:"childadded",child:null},Cl={type:"childremoved",child:null},vt=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new In,n=new hn,s=new U(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new ft}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hr.copy(e):Hr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Oo,Hr,this.up):Si.lookAt(Hr,Oo,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Si),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q0),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,K0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,J0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vt.DEFAULT_UP=new U(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new U,Ri=new U,Pl=new U,Ai=new U,Ws=new U,Xs=new U,od=new U,Il=new U,Ll=new U,Dl=new U,Hl=new Lt,Nl=new Lt,Bl=new Lt,Ii=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){ai.subVectors(s,t),Ri.subVectors(n,t),Pl.subVectors(e,t);let r=ai.dot(ai),a=ai.dot(Ri),l=ai.dot(Pl),c=Ri.dot(Ri),h=Ri.dot(Pl),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(r*h-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,o,r,a,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ai.x),l.addScaledVector(r,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,o,r){return Hl.setScalar(0),Nl.setScalar(0),Bl.setScalar(0),Hl.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Hl,o.x),r.addScaledVector(Nl,o.y),r.addScaledVector(Bl,o.z),r}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Ri.subVectors(e,t),ai.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ai.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;Ws.subVectors(s,n),Xs.subVectors(o,n),Il.subVectors(e,n);let l=Ws.dot(Il),c=Xs.dot(Il);if(l<=0&&c<=0)return t.copy(n);Ll.subVectors(e,s);let h=Ws.dot(Ll),u=Xs.dot(Ll);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ws,r);Dl.subVectors(e,o);let f=Ws.dot(Dl),m=Xs.dot(Dl);if(m>=0&&f<=m)return t.copy(o);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Xs,a);let y=h*m-f*u;if(y<=0&&u-h>=0&&f-m>=0)return od.subVectors(o,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(od,a);let p=1/(y+x+d);return r=x*p,a=d*p,t.copy(n).addScaledVector(Ws,r).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Bh(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Ul(r,o,e+1/3),this.g=Ul(r,o,e),this.b=Ul(r,o,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=bt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return _t.fromWorkingColorSpace(En.copy(this),e),Math.round(Jt(En.r*255,0,255))*65536+Math.round(Jt(En.g*255,0,255))*256+Math.round(Jt(En.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(En.copy(this),t);let n=En.r,s=En.g,o=En.b,r=Math.max(n,s,o),a=Math.min(n,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=bt){_t.fromWorkingColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(Nr);let n=Ko(Zi.h,Nr.h,t),s=Ko(Zi.s,Nr.s,t),o=Ko(Zi.l,Nr.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new _e;_e.NAMES=wf;var em=0,Ln=class extends Bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=$n(),this.name="",this.blending=so,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ht=class extends Ln{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Li=tm();function tm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,o[l]=c|h}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:o,exponentTable:r,offsetTable:a}}function nm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Jt(i,-65504,65504),Li.floatView[0]=i;let e=Li.uint32View[0],t=e>>23&511;return Li.baseTable[t]+((e&8388607)>>Li.shiftTable[t])}function im(i){let e=i>>10;return Li.uint32View[0]=Li.mantissaTable[Li.offsetTable[e]+(i&1023)]+Li.exponentTable[e],Li.floatView[0]}var _r={toHalfFloat:nm,fromHalfFloat:im},Kt=new U,Br=new Se,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),o=Bt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oc&&(e.usage=this.usage),e}};var xa=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},sm=0,Yn=new nt,kl=new vt,Ys=new U,On=new An,Fo=new An,ln=new U,tt=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bf(e)?_a:xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ft().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new at(n,3))}else{for(let n=0,s=t.count;n<s;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];On.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(On.min,Fo.min),On.expandByPoint(ln),ln.addVectors(On.max,Fo.max),On.expandByPoint(ln)):(On.expandByPoint(Fo.min),On.expandByPoint(Fo.max))}On.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)ln.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),ln.add(Ys)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;let c=new U,h=new U,u=new U,d=new Se,f=new Se,m=new Se,x=new U,y=new U;function p(R,_,E){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,E),d.fromBufferAttribute(o,R),f.fromBufferAttribute(o,_),m.fromBufferAttribute(o,E),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),y.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[R].add(x),a[_].add(x),a[E].add(x),l[R].add(y),l[_].add(y),l[E].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,_=b.length;R<_;++R){let E=b[R],I=E.start,k=E.count;for(let F=I,C=I+k;F<C;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new U,g=new U,w=new U,S=new U;function T(R){w.fromBufferAttribute(s,R),S.copy(w);let _=a[R];v.copy(_),v.sub(w.multiplyScalar(w.dot(_))).normalize(),g.crossVectors(S,_);let I=g.dot(l[R])<0?-1:1;r.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,_=b.length;R<_;++R){let E=b[R],I=E.start,k=E.count;for(let F=I,C=I+k;F<C;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,o=new U,r=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),y=e.getX(d+2);s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,y=l.length;x<y;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new st(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new nt,gs=new Ui,Ur=new Fn,ad=new U,kr=new U,Or=new U,Fr=new U,Ol=new U,zr=new U,ld=new U,Gr=new U,P=class extends vt{constructor(e=new tt,t=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){zr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],u=o[l];h!==0&&(Ol.fromBufferAttribute(u,e),r?zr.addScaledVector(Ol,h):zr.addScaledVector(Ol.sub(t),h))}t.add(zr)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(o),gs.copy(e.ray).recast(e.near),!(Ur.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Ur,ad)===null||gs.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(rd.copy(o).invert(),gs.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){let y=d[m],p=r[y.materialIndex],b=Math.max(y.start,f.start),v=Math.min(a.count,Math.min(y.start+y.count,f.start+f.count));for(let g=b,w=v;g<w;g+=3){let S=a.getX(g),T=a.getX(g+1),R=a.getX(g+2);s=Vr(this,p,e,n,c,h,u,S,T,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let y=m,p=x;y<p;y+=3){let b=a.getX(y),v=a.getX(y+1),g=a.getX(y+2);s=Vr(this,r,e,n,c,h,u,b,v,g),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){let y=d[m],p=r[y.materialIndex],b=Math.max(y.start,f.start),v=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let g=b,w=v;g<w;g+=3){let S=g,T=g+1,R=g+2;s=Vr(this,p,e,n,c,h,u,S,T,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let y=m,p=x;y<p;y+=3){let b=y,v=y+1,g=y+2;s=Vr(this,r,e,n,c,h,u,b,v,g),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function om(i,e,t,n,s,o,r,a){let l;if(e.side===Xt?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,e.side===xi,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gr);return c<t.near||c>t.far?null:{distance:c,point:Gr.clone(),object:i}}function Vr(i,e,t,n,s,o,r,a,l,c){i.getVertexPosition(a,kr),i.getVertexPosition(l,Or),i.getVertexPosition(c,Fr);let h=om(i,e,t,n,kr,Or,Fr,ld);if(h){let u=new U;Ii.getBarycoord(ld,kr,Or,Fr,u),s&&(h.uv=Ii.getInterpolatedAttribute(s,a,l,c,u,new Se)),o&&(h.uv1=Ii.getInterpolatedAttribute(o,a,l,c,u,new Se)),r&&(h.normal=Ii.getInterpolatedAttribute(r,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Ii.getNormal(kr,Or,Fr,d.normal),h.face=d,h.barycoord=u}return h}var Qe=class i extends tt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,r,o,0),m("z","y","x",1,-1,n,t,-e,r,o,1),m("x","z","y",1,1,e,n,t,s,r,2),m("x","z","y",1,-1,e,n,-t,s,r,3),m("x","y","z",1,-1,e,t,n,s,o,4),m("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(x,y,p,b,v,g,w,S,T,R,_){let E=g/T,I=w/R,k=g/2,F=w/2,C=S/2,z=T+1,N=R+1,j=0,W=0,Y=new U;for(let Q=0;Q<N;Q++){let ee=Q*I-F;for(let Z=0;Z<z;Z++){let oe=Z*E-k;Y[x]=oe*b,Y[y]=ee*v,Y[p]=C,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[y]=0,Y[p]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Z/T),u.push(1-Q/R),j+=1}}for(let Q=0;Q<R;Q++)for(let ee=0;ee<T;ee++){let Z=d+ee+z*Q,oe=d+ee+z*(Q+1),X=d+(ee+1)+z*(Q+1),ne=d+(ee+1)+z*Q;l.push(Z,oe,ne),l.push(oe,X,ne),W+=6}a.addGroup(f,W,_),f+=W,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=xo(i[t]);for(let s in n)e[s]=n[s]}return e}function rm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var as={clone:xo,merge:Sn},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends Ln{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},va=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new U,cd=new Se,hd=new Se,tn=class extends va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,cd,hd),t.subVectors(hd,cd)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,$s=1,Vc=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(qs,$s,e,t);s.layers=this.layers,this.add(s);let o=new tn(qs,$s,e,t);o.layers=this.layers,this.add(o);let r=new tn(qs,$s,e,t);r.layers=this.layers,this.add(r);let a=new tn(qs,$s,e,t);a.layers=this.layers,this.add(a);let l=new tn(qs,$s,e,t);l.layers=this.layers,this.add(l);let c=new tn(qs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ea=class extends cn{constructor(e,t,n,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ho,super(e,t,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wc=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ea(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),o=new wt({name:"CubemapFromEquirect",uniforms:xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:yi});o.uniforms.tEquirect.value=t;let r=new P(s,o),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=$t),new Vc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},Fl=new U,cm=new U,hm=new ft,li=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hm.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Fn,Wr=new U,ar=class{constructor(e=new li,t=new li,n=new li,s=new li,o=new li,r=new li){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di){let n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],y=s[11],p=s[12],b=s[13],v=s[14],g=s[15];if(n[0].setComponents(l-o,d-c,y-f,g-p).normalize(),n[1].setComponents(l+o,d+c,y+f,g+p).normalize(),n[2].setComponents(l+r,d+h,y+m,g+b).normalize(),n[3].setComponents(l-r,d-h,y-m,g-b).normalize(),n[4].setComponents(l-a,d-u,y-x,g-v).normalize(),t===Di)n[5].setComponents(l+a,d+u,y+x,g+v).normalize();else if(t===ma)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wr.x=s.normal.x>0?e.max.x:e.min.x,Wr.y=s.normal.y>0?e.max.y:e.min.y,Wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sf(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function um(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var Et=class i extends tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],x=[],y=[];for(let p=0;p<h;p++){let b=p*d-r;for(let v=0;v<c;v++){let g=v*u-o;m.push(g,-b,0),x.push(0,0,1),y.push(v/a),y.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let v=b+c*p,g=b+c*(p+1),w=b+1+c*(p+1),S=b+1+c*p;f.push(v,g,S),f.push(g,w,S)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,hg=`struct PhysicalMaterial {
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
}`,ug=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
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
}`,xy=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`uniform float scale;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Sy=`uniform vec3 diffuse;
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
}`,Ry=`#define LAMBERT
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
}`,Ay=`#define LAMBERT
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
}`,Cy=`#define MATCAP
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
}`,Py=`#define MATCAP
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
}`,Iy=`#define NORMAL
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define PHONG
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
}`,Hy=`#define PHONG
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
}`,Ny=`#define STANDARD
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
}`,By=`#define STANDARD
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
}`,Uy=`#define TOON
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
}`,ky=`#define TOON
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
}`,Oy=`uniform float size;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Gy=`uniform vec3 color;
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
}`,Vy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:ym,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:vm,batching_vertex:Em,begin_vertex:Mm,beginnormal_vertex:bm,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Im,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Hm,common:Nm,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:Um,displacementmap_pars_vertex:km,displacementmap_vertex:Om,emissivemap_fragment:Fm,emissivemap_pars_fragment:zm,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:Ym,envmap_pars_vertex:qm,envmap_physical_pars_fragment:sg,envmap_vertex:$m,fog_vertex:Zm,fog_pars_vertex:jm,fog_fragment:Km,fog_pars_fragment:Jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:eg,lights_lambert_fragment:tg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:og,lights_toon_pars_fragment:rg,lights_phong_fragment:ag,lights_phong_pars_fragment:lg,lights_physical_fragment:cg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:dg,lights_fragment_end:fg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:yg,map_fragment:xg,map_pars_fragment:_g,map_particle_fragment:vg,map_particle_pars_fragment:Eg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:bg,morphinstance_vertex:wg,morphcolor_vertex:Tg,morphnormal_vertex:Sg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Ag,normal_fragment_begin:Cg,normal_fragment_maps:Pg,normal_pars_fragment:Ig,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:kg,opaque_fragment:Og,packing:Fg,premultiplied_alpha_fragment:zg,project_vertex:Gg,dithering_fragment:Vg,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:$g,shadowmap_vertex:Zg,shadowmask_pars_fragment:jg,skinbase_vertex:Kg,skinning_pars_vertex:Jg,skinning_vertex:Qg,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:oy,transmission_pars_fragment:ry,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:hy,background_vert:uy,background_frag:dy,backgroundCube_vert:fy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:yy,depth_frag:xy,distanceRGBA_vert:_y,distanceRGBA_frag:vy,equirect_vert:Ey,equirect_frag:My,linedashed_vert:by,linedashed_frag:wy,meshbasic_vert:Ty,meshbasic_frag:Sy,meshlambert_vert:Ry,meshlambert_frag:Ay,meshmatcap_vert:Cy,meshmatcap_frag:Py,meshnormal_vert:Iy,meshnormal_frag:Ly,meshphong_vert:Dy,meshphong_frag:Hy,meshphysical_vert:Ny,meshphysical_frag:By,meshtoon_vert:Uy,meshtoon_frag:ky,points_vert:Oy,points_frag:Fy,shadow_vert:zy,shadow_frag:Gy,sprite_vert:Vy,sprite_frag:Wy},Ge={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},gi={basic:{uniforms:Sn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Sn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new _e(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Sn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Sn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Sn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new _e(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Sn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Sn([Ge.points,Ge.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Sn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Sn([Ge.common,Ge.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Sn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Sn([Ge.sprite,Ge.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Sn([Ge.common,Ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Sn([Ge.lights,Ge.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};gi.physical={uniforms:Sn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Xr={r:0,b:0,g:0},xs=new In,Xy=new nt;function Yy(i,e,t,n,s,o,r){let a=new _e(0),l=o===!0?0:1,c,h,u=null,d=0,f=null;function m(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1,g=m(b);g===null?p(a,l):g&&g.isColor&&(p(g,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,v){let g=m(v);g&&(g.isCubeTexture||g.mapping===Za)?(h===void 0&&(h=new P(new Qe(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:xo(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xs.copy(v.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(xs)),h.material.toneMapped=_t.getTransfer(g.colorSpace)!==Nt,(u!==g||d!==g.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=g,d=g.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new P(new Et(2,2),new wt({name:"BackgroundMaterial",uniforms:xo(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=_t.getTransfer(g.colorSpace)!==Nt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(Xr,Tf(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:y}}function qy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),o=s,r=!1;function a(E,I,k,F,C){let z=!1,N=u(F,k,I);o!==N&&(o=N,c(o.object)),z=f(E,F,k,C),z&&m(E,F,k,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,g(E,I,k,F),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,I,k){let F=k.wireframe===!0,C=n[E.id];C===void 0&&(C={},n[E.id]=C);let z=C[I.id];z===void 0&&(z={},C[I.id]=z);let N=z[F];return N===void 0&&(N=d(l()),z[F]=N),N}function d(E){let I=[],k=[],F=[];for(let C=0;C<t;C++)I[C]=0,k[C]=0,F[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:F,object:E,attributes:{},index:null}}function f(E,I,k,F){let C=o.attributes,z=I.attributes,N=0,j=k.getAttributes();for(let W in j)if(j[W].location>=0){let Q=C[W],ee=z[W];if(ee===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor)),Q===void 0||Q.attribute!==ee||ee&&Q.data!==ee.data)return!0;N++}return o.attributesNum!==N||o.index!==F}function m(E,I,k,F){let C={},z=I.attributes,N=0,j=k.getAttributes();for(let W in j)if(j[W].location>=0){let Q=z[W];Q===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor));let ee={};ee.attribute=Q,Q&&Q.data&&(ee.data=Q.data),C[W]=ee,N++}o.attributes=C,o.attributesNum=N,o.index=F}function x(){let E=o.newAttributes;for(let I=0,k=E.length;I<k;I++)E[I]=0}function y(E){p(E,0)}function p(E,I){let k=o.newAttributes,F=o.enabledAttributes,C=o.attributeDivisors;k[E]=1,F[E]===0&&(i.enableVertexAttribArray(E),F[E]=1),C[E]!==I&&(i.vertexAttribDivisor(E,I),C[E]=I)}function b(){let E=o.newAttributes,I=o.enabledAttributes;for(let k=0,F=I.length;k<F;k++)I[k]!==E[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function v(E,I,k,F,C,z,N){N===!0?i.vertexAttribIPointer(E,I,k,C,z):i.vertexAttribPointer(E,I,k,F,C,z)}function g(E,I,k,F){x();let C=F.attributes,z=k.getAttributes(),N=I.defaultAttributeValues;for(let j in z){let W=z[j];if(W.location>=0){let Y=C[j];if(Y===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor)),Y!==void 0){let Q=Y.normalized,ee=Y.itemSize,Z=e.get(Y);if(Z===void 0)continue;let oe=Z.buffer,X=Z.type,ne=Z.bytesPerElement,A=X===i.INT||X===i.UNSIGNED_INT||Y.gpuType===Ch;if(Y.isInterleavedBufferAttribute){let M=Y.data,B=M.stride,V=Y.offset;if(M.isInstancedInterleavedBuffer){for(let q=0;q<W.locationSize;q++)p(W.location+q,M.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=M.meshPerAttribute*M.count)}else for(let q=0;q<W.locationSize;q++)y(W.location+q);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let q=0;q<W.locationSize;q++)v(W.location+q,ee/W.locationSize,X,Q,B*ne,(V+ee/W.locationSize*q)*ne,A)}else{if(Y.isInstancedBufferAttribute){for(let M=0;M<W.locationSize;M++)p(W.location+M,Y.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let M=0;M<W.locationSize;M++)y(W.location+M);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let M=0;M<W.locationSize;M++)v(W.location+M,ee/W.locationSize,X,Q,ee*ne,ee/W.locationSize*M*ne,A)}}else if(N!==void 0){let Q=N[j];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(W.location,Q);break;case 3:i.vertexAttrib3fv(W.location,Q);break;case 4:i.vertexAttrib4fv(W.location,Q);break;default:i.vertexAttrib1fv(W.location,Q)}}}}b()}function w(){R();for(let E in n){let I=n[E];for(let k in I){let F=I[k];for(let C in F)h(F[C].object),delete F[C];delete I[k]}delete n[E]}}function S(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let k in I){let F=I[k];for(let C in F)h(F[C].object),delete F[C];delete I[k]}delete n[E.id]}function T(E){for(let I in n){let k=n[I];if(k[E.id]===void 0)continue;let F=k[E.id];for(let C in F)h(F[C].object),delete F[C];delete k[E.id]}}function R(){_(),r=!0,o!==s&&(o=s,c(o.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:y,disableUnusedAttributes:b}}function $y(i,e,t){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zy(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==qn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ni&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Rn&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:g,vertexTextures:w,maxSamples:S}}function jy(i){let e=this,t=null,n=0,s=!1,o=!1,r=new li,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,y=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||o&&!y)o?h(null):c();else{let b=o?0:n,v=b*4,g=p.clippingState||null;l.value=g,g=h(m,d,v,f);for(let w=0;w!==v;++w)g[w]=t[w];p.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,y=null;if(x!==0){if(y=l.value,m!==!0||y===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(y===null||y.length<p)&&(y=new Float32Array(p));for(let v=0,g=f;v!==x;++v,g+=4)r.copy(u[v]).applyMatrix4(b,a),r.normal.toArray(y,g),y[g+3]=r.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,y}}function Ky(i){let e=new WeakMap;function t(r,a){return a===nr?r.mapping=ho:a===dc&&(r.mapping=uo),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===nr||a===dc)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Wc(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var es=class extends va{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},no=4,ud=[.125,.215,.35,.446,.526,.582],Ms=20,zl=new es,dd=new _e,Gl=null,Vl=0,Wl=0,Xl=!1,vs=(1+Math.sqrt(5))/2,Zs=1/vs,fd=[new U(-vs,Zs,0),new U(vs,Zs,0),new U(-Zs,0,vs),new U(Zs,0,vs),new U(0,vs,-Zs),new U(0,vs,Zs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],_o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Gl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gl,Vl,Wl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ho||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:pn,format:qn,colorSpace:mn,depthBuffer:!1},s=pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jy(o)),this._blurMaterial=Qy(o,e,t)}return s}_compileMaterial(e){let t=new P(this._lodPlanes[0],e);this._renderer.compile(t,zl)}_sceneToCubeUV(e,t,n,s){let a=new tn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(dd),h.toneMapping=Qi,h.autoClear=!1;let f=new ht({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new P(new Qe,f),x=!1,y=e.background;y?y.isColor&&(f.color.copy(y),e.background=null,x=!0):(f.color.copy(dd),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Yr(s,b*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ho||e.mapping===uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new P(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;Yr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,zl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=fd[(s-o-1)%fd.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new P(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Ms-1),x=o/m,y=isFinite(o)?1+Math.floor(h*x):Ms;y>Ms&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ms}`);let p=[],b=0;for(let T=0;T<Ms;++T){let R=T/x,_=Math.exp(-R*R/2);p.push(_),T===0?b+=_:T<y&&(b+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let g=this._sizeLods[s],w=3*g*(s>v-no?s-v+no:0),S=4*(this._cubeSize-g);Yr(t,w,S,3*g,2*g),l.setRenderTarget(t),l.render(u,zl)}};function Jy(i){let e=[],t=[],n=[],s=i,o=i-no+1+ud.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let l=1/a;r>i-no?l=ud[r-i+no-1]:r===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,y=2,p=1,b=new Float32Array(x*m*f),v=new Float32Array(y*m*f),g=new Float32Array(p*m*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,R=S>2?0:-1,_=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];b.set(_,x*m*S),v.set(d,y*m*S);let E=[S,S,S,S,S,S];g.set(E,p*m*S)}let w=new tt;w.setAttribute("position",new st(b,x)),w.setAttribute("uv",new st(v,y)),w.setAttribute("faceIndex",new st(g,p)),e.push(w),s>no&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pd(i,e,t){let n=new _n(i,e,t);return n.texture.mapping=Za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Qy(i,e,t){let n=new Float32Array(Ms),s=new U(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function md(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function gd(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function e1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===nr||l===dc,h=l===ho||l===uo;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _o(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new _o(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function t1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$o("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function n1(i,e,t,n){let s={},o=new WeakMap;function r(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let y=0,p=x.length;y<p;y++)e.remove(x[y])}d.removeEventListener("dispose",r),delete s[d.id];let f=o.get(d);f&&(e.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let y=0,p=x.length;y<p;y++)e.update(x[y],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,g=b.length;v<g;v+=3){let w=b[v+0],S=b[v+1],T=b[v+2];d.push(w,S,S,T,T,w)}}else if(m!==void 0){let b=m.array;x=m.version;for(let v=0,g=b.length/3-1;v<g;v+=3){let w=v+0,S=v+1,T=v+2;d.push(w,S,S,T,T,w)}}else return;let y=new(bf(d)?_a:xa)(d,1);y.version=x;let p=o.get(u);p&&e.remove(p),o.set(u,y)}function h(u){let d=o.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function i1(i,e,t){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,o,d*r),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,o,d*r,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,m);let y=0;for(let p=0;p<m;p++)y+=f[p];t.update(y,n,1)}function u(d,f,m,x){if(m===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],x[p]);else{y.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function s1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,e,t){let n=new WeakMap,s=new Lt;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let g=a.attributes.position.count*v,w=1;g>e.maxTextureSize&&(w=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let S=new Float32Array(g*w*4*u),T=new ya(S,g,w,u);T.type=Rn,T.needsUpdate=!0;let R=v*4;for(let E=0;E<u;E++){let I=y[E],k=p[E],F=b[E],C=g*w*4*E;for(let z=0;z<I.count;z++){let N=z*R;f===!0&&(s.fromBufferAttribute(I,z),S[C+N+0]=s.x,S[C+N+1]=s.y,S[C+N+2]=s.z,S[C+N+3]=0),m===!0&&(s.fromBufferAttribute(k,z),S[C+N+4]=s.x,S[C+N+5]=s.y,S[C+N+6]=s.z,S[C+N+7]=0),x===!0&&(s.fromBufferAttribute(F,z),S[C+N+8]=s.x,S[C+N+9]=s.y,S[C+N+10]=s.z,S[C+N+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Se(g,w)},n.set(a,d),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function r1(i,e,t,n){let s=new WeakMap;function o(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}var Ma=class extends cn{constructor(e,t,n,s,o,r,a,l,c,h=oo){if(h!==oo&&h!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===oo&&(n=bs),n===void 0&&h===po&&(n=fo),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rf=new cn,yd=new Ma(1,1),Af=new ya,Cf=new Gc,Pf=new Ea,xd=[],_d=[],vd=new Float32Array(16),Ed=new Float32Array(9),Md=new Float32Array(4);function Ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=xd[s];if(o===void 0&&(o=new Float32Array(s),xd[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ja(i,e){let t=_d[e];t===void 0&&(t=new Int32Array(e),_d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function a1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function u1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),sn(t,n)}}function d1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),sn(t,n)}}function f1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),sn(t,n)}}function p1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function x1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function M1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(yd.compareFunction=Mf,o=yd):o=Rf,t.setTexture2D(e||o,s)}function b1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cf,s)}function w1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pf,s)}function T1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Af,s)}function S1(i){switch(i){case 5126:return a1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return u1;case 35675:return d1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return y1;case 5125:return x1;case 36294:return _1;case 36295:return v1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}function R1(i,e){i.uniform1fv(this.addr,e)}function A1(i,e){let t=Ro(e,this.size,2);i.uniform2fv(this.addr,t)}function C1(i,e){let t=Ro(e,this.size,3);i.uniform3fv(this.addr,t)}function P1(i,e){let t=Ro(e,this.size,4);i.uniform4fv(this.addr,t)}function I1(i,e){let t=Ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function L1(i,e){let t=Ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function D1(i,e){let t=Ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function H1(i,e){i.uniform1iv(this.addr,e)}function N1(i,e){i.uniform2iv(this.addr,e)}function B1(i,e){i.uniform3iv(this.addr,e)}function U1(i,e){i.uniform4iv(this.addr,e)}function k1(i,e){i.uniform1uiv(this.addr,e)}function O1(i,e){i.uniform2uiv(this.addr,e)}function F1(i,e){i.uniform3uiv(this.addr,e)}function z1(i,e){i.uniform4uiv(this.addr,e)}function G1(i,e,t){let n=this.cache,s=e.length,o=Ja(t,s);nn(n,o)||(i.uniform1iv(this.addr,o),sn(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Rf,o[r])}function V1(i,e,t){let n=this.cache,s=e.length,o=Ja(t,s);nn(n,o)||(i.uniform1iv(this.addr,o),sn(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Cf,o[r])}function W1(i,e,t){let n=this.cache,s=e.length,o=Ja(t,s);nn(n,o)||(i.uniform1iv(this.addr,o),sn(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Pf,o[r])}function X1(i,e,t){let n=this.cache,s=e.length,o=Ja(t,s);nn(n,o)||(i.uniform1iv(this.addr,o),sn(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Af,o[r])}function Y1(i){switch(i){case 5126:return R1;case 35664:return A1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return H1;case 35667:case 35671:return N1;case 35668:case 35672:return B1;case 35669:case 35673:return U1;case 5125:return k1;case 36294:return O1;case 36295:return F1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}var Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S1(t.type)}},Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y1(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},Yl=/(\w+)(\])?(\[|\.)?/g;function bd(i,e){i.seq.push(e),i.map[e.id]=e}function q1(i,e,t){let n=i.name,s=n.length;for(Yl.lastIndex=0;;){let o=Yl.exec(n),r=Yl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){bd(t,c===void 0?new Xc(a,i,e):new Yc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new qc(a),bd(t,u)),t=u}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);q1(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function wd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $1=37297,Z1=0;function j1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}var Td=new ft;function K1(i){_t._getMatrix(Td,_t.workingColorSpace,i);let e=`mat3( ${Td.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+j1(i.getShaderSource(e),r)}else return s}function J1(i,e){let t=K1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Q1(i,e){let t;switch(e){case bh:t="Linear";break;case wh:t="Reinhard";break;case Th:t="Cineon";break;case Sh:t="ACESFilmic";break;case yr:t="AgX";break;case Rh:t="Neutral";break;case d0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qr=new U;function ex(){_t.getLuminanceCoefficients(qr);let i=qr.x.toFixed(4),e=qr.y.toFixed(4),t=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function nx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ix(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Zo(i){return i!==""}function Rd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(sx,rx)}var ox=new Map;function rx(i,e){let t=mt[e];if(t===void 0){let n=ox.get(e);if(n!==void 0)t=mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $c(t)}var ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(i){return i.replace(ax,lx)}function lx(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Pd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function cx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$a?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function hx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ho:case uo:e="ENVMAP_TYPE_CUBE";break;case Za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ux(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function dx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cf:e="ENVMAP_BLENDING_MULTIPLY";break;case h0:e="ENVMAP_BLENDING_MIX";break;case u0:e="ENVMAP_BLENDING_ADD";break}return e}function fx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function px(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=cx(t),c=hx(t),h=ux(t),u=dx(t),d=fx(t),f=tx(t),m=nx(o),x=s.createProgram(),y,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Zo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Zo).join(`
`),p.length>0&&(p+=`
`)):(y=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),p=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?mt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?Q1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,J1("linearToOutputTexel",t.outputColorSpace),ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),r=$c(r),r=Rd(r,t),r=Ad(r,t),a=$c(a),a=Rd(a,t),a=Ad(a,t),r=Cd(r),a=Cd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+y+r,g=b+p+a,w=wd(s,s.VERTEX_SHADER,v),S=wd(s,s.FRAGMENT_SHADER,g);s.attachShader(x,w),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(w).trim(),C=s.getShaderInfoLog(S).trim(),z=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,S);else{let j=Sd(s,w,"vertex"),W=Sd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+j+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||C==="")&&(N=!1);N&&(I.diagnostics={runnable:z,programLog:k,vertexShader:{log:F,prefix:y},fragmentShader:{log:C,prefix:p}})}s.deleteShader(w),s.deleteShader(S),R=new lo(s,x),_=ix(s,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,$1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var mx=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jc(e),t.set(e,n)),n}},jc=class{constructor(e){this.id=mx++,this.code=e,this.usedTimes=0}};function gx(i,e,t,n,s,o,r){let a=new rr,l=new Zc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function y(_,E,I,k,F){let C=k.fog,z=F.geometry,N=_.isMeshStandardMaterial?k.environment:null,j=(_.isMeshStandardMaterial?t:e).get(_.envMap||N),W=j&&j.mapping===Za?j.image.height:null,Y=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ee=Q!==void 0?Q.length:0,Z=0;z.morphAttributes.position!==void 0&&(Z=1),z.morphAttributes.normal!==void 0&&(Z=2),z.morphAttributes.color!==void 0&&(Z=3);let oe,X,ne,A;if(Y){let pt=gi[Y];oe=pt.vertexShader,X=pt.fragmentShader}else oe=_.vertexShader,X=_.fragmentShader,l.update(_),ne=l.getVertexShaderID(_),A=l.getFragmentShaderID(_);let M=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),V=F.isInstancedMesh===!0,q=F.isBatchedMesh===!0,re=!!_.map,$=!!_.matcap,le=!!j,L=!!_.aoMap,se=!!_.lightMap,K=!!_.bumpMap,Ee=!!_.normalMap,pe=!!_.displacementMap,Re=!!_.emissiveMap,Ie=!!_.metalnessMap,O=!!_.roughnessMap,H=_.anisotropy>0,ae=_.clearcoat>0,ye=_.dispersion>0,we=_.iridescence>0,J=_.sheen>0,be=_.transmission>0,ue=H&&!!_.anisotropyMap,ge=ae&&!!_.clearcoatMap,Ae=ae&&!!_.clearcoatNormalMap,fe=ae&&!!_.clearcoatRoughnessMap,Te=we&&!!_.iridescenceMap,Le=we&&!!_.iridescenceThicknessMap,ke=J&&!!_.sheenColorMap,Ne=J&&!!_.sheenRoughnessMap,We=!!_.specularMap,Pe=!!_.specularColorMap,it=!!_.specularIntensityMap,G=be&&!!_.transmissionMap,de=be&&!!_.thicknessMap,te=!!_.gradientMap,me=!!_.alphaMap,He=_.alphaTest>0,Be=!!_.alphaHash,Ke=!!_.extensions,xt=Qi;_.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Ct={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:X,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:A,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:q,batchingColor:q&&F._colorsTexture!==null,instancing:V,instancingColor:V&&F.instanceColor!==null,instancingMorph:V&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:M===null?i.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:mn,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:$,envMap:le,envMapMode:le&&j.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:se,bumpMap:K,normalMap:Ee,displacementMap:d&&pe,emissiveMap:Re,normalMapObjectSpace:Ee&&_.normalMapType===y0,normalMapTangentSpace:Ee&&_.normalMapType===Ef,metalnessMap:Ie,roughnessMap:O,anisotropy:H,anisotropyMap:ue,clearcoat:ae,clearcoatMap:ge,clearcoatNormalMap:Ae,clearcoatRoughnessMap:fe,dispersion:ye,iridescence:we,iridescenceMap:Te,iridescenceThicknessMap:Le,sheen:J,sheenColorMap:ke,sheenRoughnessMap:Ne,specularMap:We,specularColorMap:Pe,specularIntensityMap:it,transmission:be,transmissionMap:G,thicknessMap:de,gradientMap:te,opaque:_.transparent===!1&&_.blending===so&&_.alphaToCoverage===!1,alphaMap:me,alphaTest:He,alphaHash:Be,combine:_.combine,mapUv:re&&x(_.map.channel),aoMapUv:L&&x(_.aoMap.channel),lightMapUv:se&&x(_.lightMap.channel),bumpMapUv:K&&x(_.bumpMap.channel),normalMapUv:Ee&&x(_.normalMap.channel),displacementMapUv:pe&&x(_.displacementMap.channel),emissiveMapUv:Re&&x(_.emissiveMap.channel),metalnessMapUv:Ie&&x(_.metalnessMap.channel),roughnessMapUv:O&&x(_.roughnessMap.channel),anisotropyMapUv:ue&&x(_.anisotropyMap.channel),clearcoatMapUv:ge&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(_.sheenRoughnessMap.channel),specularMapUv:We&&x(_.specularMap.channel),specularColorMapUv:Pe&&x(_.specularColorMap.channel),specularIntensityMapUv:it&&x(_.specularIntensityMap.channel),transmissionMapUv:G&&x(_.transmissionMap.channel),thicknessMapUv:de&&x(_.thicknessMap.channel),alphaMapUv:me&&x(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ee||H),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(re||me),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:B,skinning:F.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Z,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===Nt,decodeVideoTextureEmissive:Re&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===Nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===gt,flipSided:_.side===Xt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(b(E,_),v(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function b(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function v(_,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),_.push(a.mask)}function g(_){let E=m[_.type],I;if(E){let k=gi[E];I=as.clone(k.uniforms)}else I=_.uniforms;return I}function w(_,E){let I;for(let k=0,F=h.length;k<F;k++){let C=h[k];if(C.cacheKey===E){I=C,++I.usedTimes;break}}return I===void 0&&(I=new px(i,E,_,o),h.push(I)),I}function S(_){if(--_.usedTimes===0){let E=h.indexOf(_);h[E]=h[h.length-1],h.pop(),_.destroy()}}function T(_){l.remove(_)}function R(){l.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:g,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:R}}function yx(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function xx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ld(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(u,d,f,m,x,y){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:y},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=y),e++,p}function a(u,d,f,m,x,y){let p=r(u,d,f,m,x,y);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,x,y){let p=r(u,d,f,m,x,y);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||xx),n.length>1&&n.sort(d||Id),s.length>1&&s.sort(d||Id)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function _x(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new Ld,i.set(n,[r])):s>=o.length?(r=new Ld,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new _e};break;case"SpotLight":t={position:new U,direction:new U,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mx=0;function bx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wx(i){let e=new vx,t=Ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,o=new nt,r=new nt;function a(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,y=0,p=0,b=0,v=0,g=0,w=0,S=0,T=0;c.sort(bx);for(let _=0,E=c.length;_<E;_++){let I=c[_],k=I.color,F=I.intensity,C=I.distance,z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],F);T++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,W=t.get(I);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=N,f++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(k).multiplyScalar(F),N.distance=C,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[x]=N;let j=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,j.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=z,g++}x++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(k).multiplyScalar(F),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=N,y++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let j=I.shadow,W=t.get(I);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=I.shadow.matrix,v++}n.point[m]=N,m++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(F),N.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[p]=N,p++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==y||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==v||R.numSpotShadows!==g||R.numSpotMaps!==w||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=y,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=g+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=y,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=v,R.numSpotShadows=g,R.numSpotMaps=w,R.numLightProbes=T,n.version=Mx++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,y=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let v=c[p];if(v.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),u++}else if(v.isSpotLight){let g=n.spot[f];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(y),g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(y),f++}else if(v.isRectAreaLight){let g=n.rectArea[m];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(y),r.identity(),o.copy(v.matrixWorld),o.premultiply(y),r.extractRotation(o),g.halfWidth.set(v.width*.5,0,0),g.halfHeight.set(0,v.height*.5,0),g.halfWidth.applyMatrix4(r),g.halfHeight.applyMatrix4(r),m++}else if(v.isPointLight){let g=n.point[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(y),d++}else if(v.isHemisphereLight){let g=n.hemi[x];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(y),x++}}}return{setup:a,setupView:l,state:n}}function Dd(i){let e=new wx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Tx(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new Dd(i),e.set(s,[a])):o>=r.length?(a=new Dd(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kc=class extends Ln{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jc=class extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`;function Ax(i,e,t){let n=new ar,s=new Se,o=new Se,r=new Lt,a=new Kc({depthPacking:g0}),l=new Jc,c={},h=t.maxTextureSize,u={[xi]:Xt,[Xt]:xi,[gt]:gt},d=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Sx,fragmentShader:Rx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new tt;m.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new P(m,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$a;let p=this.type;this.render=function(S,T,R){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||S.length===0)return;let _=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(yi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==Pi&&this.type===Pi,C=p===Pi&&this.type!==Pi;for(let z=0,N=S.length;z<N;z++){let j=S[z],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Y=W.getFrameExtents();if(s.multiply(Y),o.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Y.x),s.x=o.x*Y.x,W.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Y.y),s.y=o.y*Y.y,W.mapSize.y=o.y)),W.map===null||F===!0||C===!0){let ee=this.type!==Pi?{minFilter:Mn,magFilter:Mn}:{};W.map!==null&&W.map.dispose(),W.map=new _n(s.x,s.y,ee),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Q=W.getViewportCount();for(let ee=0;ee<Q;ee++){let Z=W.getViewport(ee);r.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),k.viewport(r),W.updateMatrices(j,ee),n=W.getFrustum(),g(T,R,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Pi&&b(W,R),W.needsUpdate=!1}p=this.type,y.needsUpdate=!1,i.setRenderTarget(_,E,I)};function b(S,T){let R=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new _n(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,R,f,x,null)}function v(S,T,R,_){let E=null,I=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=E.uuid,F=T.uuid,C=c[k];C===void 0&&(C={},c[k]=C);let z=C[F];z===void 0&&(z=E.clone(),C[F]=z,T.addEventListener("dispose",w)),E=z}if(E.visible=T.visible,E.wireframe=T.wireframe,_===Pi?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:u[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let k=i.properties.get(E);k.light=R}return E}function g(S,T,R,_,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Pi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let F=e.update(S),C=S.material;if(Array.isArray(C)){let z=F.groups;for(let N=0,j=z.length;N<j;N++){let W=z[N],Y=C[W.materialIndex];if(Y&&Y.visible){let Q=v(S,Y,_,E);S.onBeforeShadow(i,S,T,R,F,Q,W),i.renderBufferDirect(R,null,F,Q,S,W),S.onAfterShadow(i,S,T,R,F,Q,W)}}}else if(C.visible){let z=v(S,C,_,E);S.onBeforeShadow(i,S,T,R,F,z,null),i.renderBufferDirect(R,null,F,z,S,null),S.onAfterShadow(i,S,T,R,F,z,null)}}let k=S.children;for(let F=0,C=k.length;F<C;F++)g(k[F],T,R,_,E)}function w(S){S.target.removeEventListener("dispose",w);for(let R in c){let _=c[R],E=S.target.uuid;E in _&&(_[E].dispose(),delete _[E])}}}var Cx={[oc]:rc,[ac]:hc,[lc]:uc,[co]:cc,[rc]:oc,[hc]:ac,[uc]:lc,[cc]:co};function Px(i,e){function t(){let G=!1,de=new Lt,te=null,me=new Lt(0,0,0,0);return{setMask:function(He){te!==He&&!G&&(i.colorMask(He,He,He,He),te=He)},setLocked:function(He){G=He},setClear:function(He,Be,Ke,xt,Ct){Ct===!0&&(He*=xt,Be*=xt,Ke*=xt),de.set(He,Be,Ke,xt),me.equals(de)===!1&&(i.clearColor(He,Be,Ke,xt),me.copy(de))},reset:function(){G=!1,te=null,me.set(-1,0,0,0)}}}function n(){let G=!1,de=!1,te=null,me=null,He=null;return{setReversed:function(Be){if(de!==Be){let Ke=e.get("EXT_clip_control");de?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let xt=He;He=null,this.setClear(xt)}de=Be},getReversed:function(){return de},setTest:function(Be){Be?M(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(Be){te!==Be&&!G&&(i.depthMask(Be),te=Be)},setFunc:function(Be){if(de&&(Be=Cx[Be]),me!==Be){switch(Be){case oc:i.depthFunc(i.NEVER);break;case rc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case co:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Be}},setLocked:function(Be){G=Be},setClear:function(Be){He!==Be&&(de&&(Be=1-Be),i.clearDepth(Be),He=Be)},reset:function(){G=!1,te=null,me=null,He=null,de=!1}}}function s(){let G=!1,de=null,te=null,me=null,He=null,Be=null,Ke=null,xt=null,Ct=null;return{setTest:function(pt){G||(pt?M(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(pt){de!==pt&&!G&&(i.stencilMask(pt),de=pt)},setFunc:function(pt,lt,en){(te!==pt||me!==lt||He!==en)&&(i.stencilFunc(pt,lt,en),te=pt,me=lt,He=en)},setOp:function(pt,lt,en){(Be!==pt||Ke!==lt||xt!==en)&&(i.stencilOp(pt,lt,en),Be=pt,Ke=lt,xt=en)},setLocked:function(pt){G=pt},setClear:function(pt){Ct!==pt&&(i.clearStencil(pt),Ct=pt)},reset:function(){G=!1,de=null,te=null,me=null,He=null,Be=null,Ke=null,xt=null,Ct=null}}}let o=new t,r=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,y=null,p=null,b=null,v=null,g=null,w=null,S=null,T=new _e(0,0,0),R=0,_=!1,E=null,I=null,k=null,F=null,C=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=j>=2);let Y=null,Q={},ee=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),oe=new Lt().fromArray(ee),X=new Lt().fromArray(Z);function ne(G,de,te,me){let He=new Uint8Array(4),Be=i.createTexture();i.bindTexture(G,Be),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<te;Ke++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(de+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Be}let A={};A[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),A[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),A[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),M(i.DEPTH_TEST),r.setFunc(co),K(!1),Ee(Nu),M(i.CULL_FACE),L(yi);function M(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function B(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function V(G,de){return u[G]!==de?(i.bindFramebuffer(G,de),u[G]=de,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function q(G,de){let te=f,me=!1;if(G){te=d.get(de),te===void 0&&(te=[],d.set(de,te));let He=G.textures;if(te.length!==He.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,Ke=He.length;Be<Ke;Be++)te[Be]=i.COLOR_ATTACHMENT0+Be;te.length=He.length,me=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,me=!0);me&&i.drawBuffers(te)}function re(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let $={[Es]:i.FUNC_ADD,[qp]:i.FUNC_SUBTRACT,[$p]:i.FUNC_REVERSE_SUBTRACT};$[Zp]=i.MIN,$[jp]=i.MAX;let le={[Kp]:i.ZERO,[Jp]:i.ONE,[Qp]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[o0]:i.SRC_ALPHA_SATURATE,[i0]:i.DST_COLOR,[t0]:i.DST_ALPHA,[e0]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[s0]:i.ONE_MINUS_DST_COLOR,[n0]:i.ONE_MINUS_DST_ALPHA,[r0]:i.CONSTANT_COLOR,[a0]:i.ONE_MINUS_CONSTANT_COLOR,[l0]:i.CONSTANT_ALPHA,[c0]:i.ONE_MINUS_CONSTANT_ALPHA};function L(G,de,te,me,He,Be,Ke,xt,Ct,pt){if(G===yi){x===!0&&(B(i.BLEND),x=!1);return}if(x===!1&&(M(i.BLEND),x=!0),G!==Yp){if(G!==y||pt!==_){if((p!==Es||g!==Es)&&(i.blendEquation(i.FUNC_ADD),p=Es,g=Es),pt)switch(G){case so:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ot:i.blendFunc(i.ONE,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ot:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,v=null,w=null,S=null,T.set(0,0,0),R=0,y=G,_=pt}return}He=He||de,Be=Be||te,Ke=Ke||me,(de!==p||He!==g)&&(i.blendEquationSeparate($[de],$[He]),p=de,g=He),(te!==b||me!==v||Be!==w||Ke!==S)&&(i.blendFuncSeparate(le[te],le[me],le[Be],le[Ke]),b=te,v=me,w=Be,S=Ke),(xt.equals(T)===!1||Ct!==R)&&(i.blendColor(xt.r,xt.g,xt.b,Ct),T.copy(xt),R=Ct),y=G,_=!1}function se(G,de){G.side===gt?B(i.CULL_FACE):M(i.CULL_FACE);let te=G.side===Xt;de&&(te=!te),K(te),G.blending===so&&G.transparent===!1?L(yi):L(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),o.setMask(G.colorWrite);let me=G.stencilWrite;a.setTest(me),me&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Re(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?M(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(G){E!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),E=G)}function Ee(G){G!==Wp?(M(i.CULL_FACE),G!==I&&(G===Nu?i.cullFace(i.BACK):G===Xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),I=G}function pe(G){G!==k&&(N&&i.lineWidth(G),k=G)}function Re(G,de,te){G?(M(i.POLYGON_OFFSET_FILL),(F!==de||C!==te)&&(i.polygonOffset(de,te),F=de,C=te)):B(i.POLYGON_OFFSET_FILL)}function Ie(G){G?M(i.SCISSOR_TEST):B(i.SCISSOR_TEST)}function O(G){G===void 0&&(G=i.TEXTURE0+z-1),Y!==G&&(i.activeTexture(G),Y=G)}function H(G,de,te){te===void 0&&(Y===null?te=i.TEXTURE0+z-1:te=Y);let me=Q[te];me===void 0&&(me={type:void 0,texture:void 0},Q[te]=me),(me.type!==G||me.texture!==de)&&(Y!==te&&(i.activeTexture(te),Y=te),i.bindTexture(G,de||A[G]),me.type=G,me.texture=de)}function ae(){let G=Q[Y];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ye(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(G){oe.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),oe.copy(G))}function Ne(G){X.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),X.copy(G))}function We(G,de){let te=c.get(de);te===void 0&&(te=new WeakMap,c.set(de,te));let me=te.get(G);me===void 0&&(me=i.getUniformBlockIndex(de,G.name),te.set(G,me))}function Pe(G,de){let me=c.get(de).get(G);l.get(de)!==me&&(i.uniformBlockBinding(de,me,G.__bindingPointIndex),l.set(de,me))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,Q={},u={},d=new WeakMap,f=[],m=null,x=!1,y=null,p=null,b=null,v=null,g=null,w=null,S=null,T=new _e(0,0,0),R=0,_=!1,E=null,I=null,k=null,F=null,C=null,oe.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:M,disable:B,bindFramebuffer:V,drawBuffers:q,useProgram:re,setBlending:L,setMaterial:se,setFlipSided:K,setCullFace:Ee,setLineWidth:pe,setPolygonOffset:Re,setScissorTest:Ie,activeTexture:O,bindTexture:H,unbindTexture:ae,compressedTexImage2D:ye,compressedTexImage3D:we,texImage2D:Te,texImage3D:Le,updateUBOMapping:We,uniformBlockBinding:Pe,texStorage2D:Ae,texStorage3D:fe,texSubImage2D:J,texSubImage3D:be,compressedTexSubImage2D:ue,compressedTexSubImage3D:ge,scissor:ke,viewport:Ne,reset:it}}function Hd(i,e,t,n){let s=Ix(n);switch(t){case pf:return i*e;case gf:return i*e;case yf:return i*e*2;case Lh:return i*e/s.components*s.byteLength;case Dh:return i*e/s.components*s.byteLength;case xf:return i*e*2/s.components*s.byteLength;case Hh:return i*e*2/s.components*s.byteLength;case mf:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case Nh:return i*e*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(i,16)*Math.max(e,8)/4;case fc:case mc:return Math.max(i,8)*Math.max(e,8)/2;case yc:case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case Hc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _f:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ix(i){switch(i){case Ni:case uf:return{byteLength:1,components:1};case sr:case df:case pn:return{byteLength:2,components:1};case Ph:case Ih:return{byteLength:2,components:4};case bs:case Ch:case Rn:return{byteLength:4,components:1};case ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Lx(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,H){return f?new OffscreenCanvas(O,H):or("canvas")}function x(O,H,ae){let ye=1,we=Ie(O);if((we.width>ae||we.height>ae)&&(ye=ae/Math.max(we.width,we.height)),ye<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let J=Math.floor(ye*we.width),be=Math.floor(ye*we.height);u===void 0&&(u=m(J,be));let ue=H?m(J,be):u;return ue.width=J,ue.height=be,ue.getContext("2d").drawImage(O,0,0,J,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+J+"x"+be+")."),ue}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),O;return O}function y(O){return O.generateMipmaps}function p(O){i.generateMipmap(O)}function b(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(O,H,ae,ye,we=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let J=H;if(H===i.RED&&(ae===i.FLOAT&&(J=i.R32F),ae===i.HALF_FLOAT&&(J=i.R16F),ae===i.UNSIGNED_BYTE&&(J=i.R8)),H===i.RED_INTEGER&&(ae===i.UNSIGNED_BYTE&&(J=i.R8UI),ae===i.UNSIGNED_SHORT&&(J=i.R16UI),ae===i.UNSIGNED_INT&&(J=i.R32UI),ae===i.BYTE&&(J=i.R8I),ae===i.SHORT&&(J=i.R16I),ae===i.INT&&(J=i.R32I)),H===i.RG&&(ae===i.FLOAT&&(J=i.RG32F),ae===i.HALF_FLOAT&&(J=i.RG16F),ae===i.UNSIGNED_BYTE&&(J=i.RG8)),H===i.RG_INTEGER&&(ae===i.UNSIGNED_BYTE&&(J=i.RG8UI),ae===i.UNSIGNED_SHORT&&(J=i.RG16UI),ae===i.UNSIGNED_INT&&(J=i.RG32UI),ae===i.BYTE&&(J=i.RG8I),ae===i.SHORT&&(J=i.RG16I),ae===i.INT&&(J=i.RG32I)),H===i.RGB_INTEGER&&(ae===i.UNSIGNED_BYTE&&(J=i.RGB8UI),ae===i.UNSIGNED_SHORT&&(J=i.RGB16UI),ae===i.UNSIGNED_INT&&(J=i.RGB32UI),ae===i.BYTE&&(J=i.RGB8I),ae===i.SHORT&&(J=i.RGB16I),ae===i.INT&&(J=i.RGB32I)),H===i.RGBA_INTEGER&&(ae===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),ae===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),ae===i.UNSIGNED_INT&&(J=i.RGBA32UI),ae===i.BYTE&&(J=i.RGBA8I),ae===i.SHORT&&(J=i.RGBA16I),ae===i.INT&&(J=i.RGBA32I)),H===i.RGB&&ae===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.RGBA){let be=we?Ka:_t.getTransfer(ye);ae===i.FLOAT&&(J=i.RGBA32F),ae===i.HALF_FLOAT&&(J=i.RGBA16F),ae===i.UNSIGNED_BYTE&&(J=be===Nt?i.SRGB8_ALPHA8:i.RGBA8),ae===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),ae===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(O,H){let ae;return O?H===null||H===bs||H===fo?ae=i.DEPTH24_STENCIL8:H===Rn?ae=i.DEPTH32F_STENCIL8:H===sr&&(ae=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):H===null||H===bs||H===fo?ae=i.DEPTH_COMPONENT24:H===Rn?ae=i.DEPTH_COMPONENT32F:H===sr&&(ae=i.DEPTH_COMPONENT16),ae}function w(O,H){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==Mn&&O.minFilter!==$t?Math.log2(Math.max(H.width,H.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?H.mipmaps.length:1}function S(O){let H=O.target;H.removeEventListener("dispose",S),R(H),H.isVideoTexture&&h.delete(H)}function T(O){let H=O.target;H.removeEventListener("dispose",T),E(H)}function R(O){let H=n.get(O);if(H.__webglInit===void 0)return;let ae=O.source,ye=d.get(ae);if(ye){let we=ye[H.__cacheKey];we.usedTimes--,we.usedTimes===0&&_(O),Object.keys(ye).length===0&&d.delete(ae)}n.remove(O)}function _(O){let H=n.get(O);i.deleteTexture(H.__webglTexture);let ae=O.source,ye=d.get(ae);delete ye[H.__cacheKey],r.memory.textures--}function E(O){let H=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(H.__webglFramebuffer[ye]))for(let we=0;we<H.__webglFramebuffer[ye].length;we++)i.deleteFramebuffer(H.__webglFramebuffer[ye][we]);else i.deleteFramebuffer(H.__webglFramebuffer[ye]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[ye])}else{if(Array.isArray(H.__webglFramebuffer))for(let ye=0;ye<H.__webglFramebuffer.length;ye++)i.deleteFramebuffer(H.__webglFramebuffer[ye]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let ye=0;ye<H.__webglColorRenderbuffer.length;ye++)H.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[ye]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}let ae=O.textures;for(let ye=0,we=ae.length;ye<we;ye++){let J=n.get(ae[ye]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(ae[ye])}n.remove(O)}let I=0;function k(){I=0}function F(){let O=I;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),I+=1,O}function C(O){let H=[];return H.push(O.wrapS),H.push(O.wrapT),H.push(O.wrapR||0),H.push(O.magFilter),H.push(O.minFilter),H.push(O.anisotropy),H.push(O.internalFormat),H.push(O.format),H.push(O.type),H.push(O.generateMipmaps),H.push(O.premultiplyAlpha),H.push(O.flipY),H.push(O.unpackAlignment),H.push(O.colorSpace),H.join()}function z(O,H){let ae=n.get(O);if(O.isVideoTexture&&pe(O),O.isRenderTargetTexture===!1&&O.version>0&&ae.__version!==O.version){let ye=O.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(ae,O,H);return}}t.bindTexture(i.TEXTURE_2D,ae.__webglTexture,i.TEXTURE0+H)}function N(O,H){let ae=n.get(O);if(O.version>0&&ae.__version!==O.version){X(ae,O,H);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ae.__webglTexture,i.TEXTURE0+H)}function j(O,H){let ae=n.get(O);if(O.version>0&&ae.__version!==O.version){X(ae,O,H);return}t.bindTexture(i.TEXTURE_3D,ae.__webglTexture,i.TEXTURE0+H)}function W(O,H){let ae=n.get(O);if(O.version>0&&ae.__version!==O.version){ne(ae,O,H);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture,i.TEXTURE0+H)}let Y={[_i]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[ir]:i.MIRRORED_REPEAT},Q={[Mn]:i.NEAREST,[Ah]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ee={[x0]:i.NEVER,[w0]:i.ALWAYS,[_0]:i.LESS,[Mf]:i.LEQUAL,[v0]:i.EQUAL,[b0]:i.GEQUAL,[E0]:i.GREATER,[M0]:i.NOTEQUAL};function Z(O,H){if(H.type===Rn&&e.has("OES_texture_float_linear")===!1&&(H.magFilter===$t||H.magFilter===jo||H.magFilter===to||H.magFilter===ui||H.minFilter===$t||H.minFilter===jo||H.minFilter===to||H.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Y[H.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Y[H.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Y[H.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Q[H.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Q[H.minFilter]),H.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,ee[H.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(H.magFilter===Mn||H.minFilter!==to&&H.minFilter!==ui||H.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(H.anisotropy>1||n.get(H).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(H.anisotropy,s.getMaxAnisotropy())),n.get(H).__currentAnisotropy=H.anisotropy}}}function oe(O,H){let ae=!1;O.__webglInit===void 0&&(O.__webglInit=!0,H.addEventListener("dispose",S));let ye=H.source,we=d.get(ye);we===void 0&&(we={},d.set(ye,we));let J=C(H);if(J!==O.__cacheKey){we[J]===void 0&&(we[J]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,ae=!0),we[J].usedTimes++;let be=we[O.__cacheKey];be!==void 0&&(we[O.__cacheKey].usedTimes--,be.usedTimes===0&&_(H)),O.__cacheKey=J,O.__webglTexture=we[J].texture}return ae}function X(O,H,ae){let ye=i.TEXTURE_2D;(H.isDataArrayTexture||H.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),H.isData3DTexture&&(ye=i.TEXTURE_3D);let we=oe(O,H),J=H.source;t.bindTexture(ye,O.__webglTexture,i.TEXTURE0+ae);let be=n.get(J);if(J.version!==be.__version||we===!0){t.activeTexture(i.TEXTURE0+ae);let ue=_t.getPrimaries(_t.workingColorSpace),ge=H.colorSpace===Ki?null:_t.getPrimaries(H.colorSpace),Ae=H.colorSpace===Ki||ue===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,H.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,H.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let fe=x(H.image,!1,s.maxTextureSize);fe=Re(H,fe);let Te=o.convert(H.format,H.colorSpace),Le=o.convert(H.type),ke=v(H.internalFormat,Te,Le,H.colorSpace,H.isVideoTexture);Z(ye,H);let Ne,We=H.mipmaps,Pe=H.isVideoTexture!==!0,it=be.__version===void 0||we===!0,G=J.dataReady,de=w(H,fe);if(H.isDepthTexture)ke=g(H.format===po,H.type),it&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,ke,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ke,fe.width,fe.height,0,Te,Le,null));else if(H.isDataTexture)if(We.length>0){Pe&&it&&t.texStorage2D(i.TEXTURE_2D,de,ke,We[0].width,We[0].height);for(let te=0,me=We.length;te<me;te++)Ne=We[te],Pe?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ne.width,Ne.height,Te,Le,Ne.data):t.texImage2D(i.TEXTURE_2D,te,ke,Ne.width,Ne.height,0,Te,Le,Ne.data);H.generateMipmaps=!1}else Pe?(it&&t.texStorage2D(i.TEXTURE_2D,de,ke,fe.width,fe.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Te,Le,fe.data)):t.texImage2D(i.TEXTURE_2D,0,ke,fe.width,fe.height,0,Te,Le,fe.data);else if(H.isCompressedTexture)if(H.isCompressedArrayTexture){Pe&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ke,We[0].width,We[0].height,fe.depth);for(let te=0,me=We.length;te<me;te++)if(Ne=We[te],H.format!==qn)if(Te!==null)if(Pe){if(G)if(H.layerUpdates.size>0){let He=Hd(Ne.width,Ne.height,H.format,H.type);for(let Be of H.layerUpdates){let Ke=Ne.data.subarray(Be*He/Ne.data.BYTES_PER_ELEMENT,(Be+1)*He/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Be,Ne.width,Ne.height,1,Te,Ke)}H.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ne.width,Ne.height,fe.depth,Te,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,ke,Ne.width,Ne.height,fe.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ne.width,Ne.height,fe.depth,Te,Le,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,ke,Ne.width,Ne.height,fe.depth,0,Te,Le,Ne.data)}else{Pe&&it&&t.texStorage2D(i.TEXTURE_2D,de,ke,We[0].width,We[0].height);for(let te=0,me=We.length;te<me;te++)Ne=We[te],H.format!==qn?Te!==null?Pe?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Ne.width,Ne.height,Te,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,te,ke,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ne.width,Ne.height,Te,Le,Ne.data):t.texImage2D(i.TEXTURE_2D,te,ke,Ne.width,Ne.height,0,Te,Le,Ne.data)}else if(H.isDataArrayTexture)if(Pe){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ke,fe.width,fe.height,fe.depth),G)if(H.layerUpdates.size>0){let te=Hd(fe.width,fe.height,H.format,H.type);for(let me of H.layerUpdates){let He=fe.data.subarray(me*te/fe.data.BYTES_PER_ELEMENT,(me+1)*te/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,fe.width,fe.height,1,Te,Le,He)}H.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Te,Le,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,fe.width,fe.height,fe.depth,0,Te,Le,fe.data);else if(H.isData3DTexture)Pe?(it&&t.texStorage3D(i.TEXTURE_3D,de,ke,fe.width,fe.height,fe.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Te,Le,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ke,fe.width,fe.height,fe.depth,0,Te,Le,fe.data);else if(H.isFramebufferTexture){if(it)if(Pe)t.texStorage2D(i.TEXTURE_2D,de,ke,fe.width,fe.height);else{let te=fe.width,me=fe.height;for(let He=0;He<de;He++)t.texImage2D(i.TEXTURE_2D,He,ke,te,me,0,Te,Le,null),te>>=1,me>>=1}}else if(We.length>0){if(Pe&&it){let te=Ie(We[0]);t.texStorage2D(i.TEXTURE_2D,de,ke,te.width,te.height)}for(let te=0,me=We.length;te<me;te++)Ne=We[te],Pe?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Te,Le,Ne):t.texImage2D(i.TEXTURE_2D,te,ke,Te,Le,Ne);H.generateMipmaps=!1}else if(Pe){if(it){let te=Ie(fe);t.texStorage2D(i.TEXTURE_2D,de,ke,te.width,te.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Le,fe)}else t.texImage2D(i.TEXTURE_2D,0,ke,Te,Le,fe);y(H)&&p(ye),be.__version=J.version,H.onUpdate&&H.onUpdate(H)}O.__version=H.version}function ne(O,H,ae){if(H.image.length!==6)return;let ye=oe(O,H),we=H.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ae);let J=n.get(we);if(we.version!==J.__version||ye===!0){t.activeTexture(i.TEXTURE0+ae);let be=_t.getPrimaries(_t.workingColorSpace),ue=H.colorSpace===Ki?null:_t.getPrimaries(H.colorSpace),ge=H.colorSpace===Ki||be===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,H.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,H.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ae=H.isCompressedTexture||H.image[0].isCompressedTexture,fe=H.image[0]&&H.image[0].isDataTexture,Te=[];for(let me=0;me<6;me++)!Ae&&!fe?Te[me]=x(H.image[me],!0,s.maxCubemapSize):Te[me]=fe?H.image[me].image:H.image[me],Te[me]=Re(H,Te[me]);let Le=Te[0],ke=o.convert(H.format,H.colorSpace),Ne=o.convert(H.type),We=v(H.internalFormat,ke,Ne,H.colorSpace),Pe=H.isVideoTexture!==!0,it=J.__version===void 0||ye===!0,G=we.dataReady,de=w(H,Le);Z(i.TEXTURE_CUBE_MAP,H);let te;if(Ae){Pe&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,We,Le.width,Le.height);for(let me=0;me<6;me++){te=Te[me].mipmaps;for(let He=0;He<te.length;He++){let Be=te[He];H.format!==qn?ke!==null?Pe?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,0,0,Be.width,Be.height,ke,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,We,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,0,0,Be.width,Be.height,ke,Ne,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,He,We,Be.width,Be.height,0,ke,Ne,Be.data)}}}else{if(te=H.mipmaps,Pe&&it){te.length>0&&de++;let me=Ie(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,We,me.width,me.height)}for(let me=0;me<6;me++)if(fe){Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Te[me].width,Te[me].height,ke,Ne,Te[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,We,Te[me].width,Te[me].height,0,ke,Ne,Te[me].data);for(let He=0;He<te.length;He++){let Ke=te[He].image[me].image;Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,0,0,Ke.width,Ke.height,ke,Ne,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,We,Ke.width,Ke.height,0,ke,Ne,Ke.data)}}else{Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ke,Ne,Te[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,We,ke,Ne,Te[me]);for(let He=0;He<te.length;He++){let Be=te[He];Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,0,0,ke,Ne,Be.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,He+1,We,ke,Ne,Be.image[me])}}}y(H)&&p(i.TEXTURE_CUBE_MAP),J.__version=we.version,H.onUpdate&&H.onUpdate(H)}O.__version=H.version}function A(O,H,ae,ye,we,J){let be=o.convert(ae.format,ae.colorSpace),ue=o.convert(ae.type),ge=v(ae.internalFormat,be,ue,ae.colorSpace),Ae=n.get(H),fe=n.get(ae);if(fe.__renderTarget=H,!Ae.__hasExternalTextures){let Te=Math.max(1,H.width>>J),Le=Math.max(1,H.height>>J);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,J,ge,Te,Le,H.depth,0,be,ue,null):t.texImage2D(we,J,ge,Te,Le,0,be,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Ee(H)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,we,fe.__webglTexture,0,K(H)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,we,fe.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function M(O,H,ae){if(i.bindRenderbuffer(i.RENDERBUFFER,O),H.depthBuffer){let ye=H.depthTexture,we=ye&&ye.isDepthTexture?ye.type:null,J=g(H.stencilBuffer,we),be=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=K(H);Ee(H)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,J,H.width,H.height):ae?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,J,H.width,H.height):i.renderbufferStorage(i.RENDERBUFFER,J,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,O)}else{let ye=H.textures;for(let we=0;we<ye.length;we++){let J=ye[we],be=o.convert(J.format,J.colorSpace),ue=o.convert(J.type),ge=v(J.internalFormat,be,ue,J.colorSpace),Ae=K(H);ae&&Ee(H)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ge,H.width,H.height):Ee(H)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,ge,H.width,H.height):i.renderbufferStorage(i.RENDERBUFFER,ge,H.width,H.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(O,H){if(H&&H.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(H.depthTexture&&H.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ye=n.get(H.depthTexture);ye.__renderTarget=H,(!ye.__webglTexture||H.depthTexture.image.width!==H.width||H.depthTexture.image.height!==H.height)&&(H.depthTexture.image.width=H.width,H.depthTexture.image.height=H.height,H.depthTexture.needsUpdate=!0),z(H.depthTexture,0);let we=ye.__webglTexture,J=K(H);if(H.depthTexture.format===oo)Ee(H)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0);else if(H.depthTexture.format===po)Ee(H)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function V(O){let H=n.get(O),ae=O.isWebGLCubeRenderTarget===!0;if(H.__boundDepthTexture!==O.depthTexture){let ye=O.depthTexture;if(H.__depthDisposeCallback&&H.__depthDisposeCallback(),ye){let we=()=>{delete H.__boundDepthTexture,delete H.__depthDisposeCallback,ye.removeEventListener("dispose",we)};ye.addEventListener("dispose",we),H.__depthDisposeCallback=we}H.__boundDepthTexture=ye}if(O.depthTexture&&!H.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");B(H.__webglFramebuffer,O)}else if(ae){H.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer[ye]),H.__webglDepthbuffer[ye]===void 0)H.__webglDepthbuffer[ye]=i.createRenderbuffer(),M(H.__webglDepthbuffer[ye],O,!1);else{let we=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=H.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),H.__webglDepthbuffer===void 0)H.__webglDepthbuffer=i.createRenderbuffer(),M(H.__webglDepthbuffer,O,!1);else{let ye=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=H.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(O,H,ae){let ye=n.get(O);H!==void 0&&A(ye.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ae!==void 0&&V(O)}function re(O){let H=O.texture,ae=n.get(O),ye=n.get(H);O.addEventListener("dispose",T);let we=O.textures,J=O.isWebGLCubeRenderTarget===!0,be=we.length>1;if(be||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=H.version,r.memory.textures++),J){ae.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(H.mipmaps&&H.mipmaps.length>0){ae.__webglFramebuffer[ue]=[];for(let ge=0;ge<H.mipmaps.length;ge++)ae.__webglFramebuffer[ue][ge]=i.createFramebuffer()}else ae.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(H.mipmaps&&H.mipmaps.length>0){ae.__webglFramebuffer=[];for(let ue=0;ue<H.mipmaps.length;ue++)ae.__webglFramebuffer[ue]=i.createFramebuffer()}else ae.__webglFramebuffer=i.createFramebuffer();if(be)for(let ue=0,ge=we.length;ue<ge;ue++){let Ae=n.get(we[ue]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),r.memory.textures++)}if(O.samples>0&&Ee(O)===!1){ae.__webglMultisampledFramebuffer=i.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let ue=0;ue<we.length;ue++){let ge=we[ue];ae.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ae.__webglColorRenderbuffer[ue]);let Ae=o.convert(ge.format,ge.colorSpace),fe=o.convert(ge.type),Te=v(ge.internalFormat,Ae,fe,ge.colorSpace,O.isXRRenderTarget===!0),Le=K(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Te,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ae.__webglDepthRenderbuffer=i.createRenderbuffer(),M(ae.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),Z(i.TEXTURE_CUBE_MAP,H);for(let ue=0;ue<6;ue++)if(H.mipmaps&&H.mipmaps.length>0)for(let ge=0;ge<H.mipmaps.length;ge++)A(ae.__webglFramebuffer[ue][ge],O,H,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else A(ae.__webglFramebuffer[ue],O,H,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);y(H)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ue=0,ge=we.length;ue<ge;ue++){let Ae=we[ue],fe=n.get(Ae);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),Z(i.TEXTURE_2D,Ae),A(ae.__webglFramebuffer,O,Ae,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),y(Ae)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ue=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ye.__webglTexture),Z(ue,H),H.mipmaps&&H.mipmaps.length>0)for(let ge=0;ge<H.mipmaps.length;ge++)A(ae.__webglFramebuffer[ge],O,H,i.COLOR_ATTACHMENT0,ue,ge);else A(ae.__webglFramebuffer,O,H,i.COLOR_ATTACHMENT0,ue,0);y(H)&&p(ue),t.unbindTexture()}O.depthBuffer&&V(O)}function $(O){let H=O.textures;for(let ae=0,ye=H.length;ae<ye;ae++){let we=H[ae];if(y(we)){let J=b(O),be=n.get(we).__webglTexture;t.bindTexture(J,be),p(J),t.unbindTexture()}}}let le=[],L=[];function se(O){if(O.samples>0){if(Ee(O)===!1){let H=O.textures,ae=O.width,ye=O.height,we=i.COLOR_BUFFER_BIT,J=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(O),ue=H.length>1;if(ue)for(let ge=0;ge<H.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ge=0;ge<H.length;ge++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let Ae=n.get(H[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,ae,ye,0,0,ae,ye,we,i.NEAREST),l===!0&&(le.length=0,L.length=0,le.push(i.COLOR_ATTACHMENT0+ge),O.depthBuffer&&O.resolveDepthBuffer===!1&&(le.push(J),L.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let ge=0;ge<H.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let Ae=n.get(H[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let H=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[H])}}}function K(O){return Math.min(s.maxSamples,O.samples)}function Ee(O){let H=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&H.__useRenderToTexture!==!1}function pe(O){let H=r.render.frame;h.get(O)!==H&&(h.set(O,H),O.update())}function Re(O,H){let ae=O.colorSpace,ye=O.format,we=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ae!==mn&&ae!==Ki&&(_t.getTransfer(ae)===Nt?(ye!==qn||we!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ae)),H}function Ie(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=z,this.setTexture2DArray=N,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=q,this.setupRenderTarget=re,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=A,this.useMultisampledRTT=Ee}function Dx(i,e){function t(n,s=Ki){let o,r=_t.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===Ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return i.BYTE;if(n===df)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Ch)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===pf)return i.ALPHA;if(n===mf)return i.RGB;if(n===qn)return i.RGBA;if(n===gf)return i.LUMINANCE;if(n===yf)return i.LUMINANCE_ALPHA;if(n===oo)return i.DEPTH_COMPONENT;if(n===po)return i.DEPTH_STENCIL;if(n===Lh)return i.RED;if(n===Dh)return i.RED_INTEGER;if(n===xf)return i.RG;if(n===Hh)return i.RG_INTEGER;if(n===Nh)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(r===Nt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ha)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ha)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===pc||n===mc||n===gc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===xc||n===_c)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===yc||n===xc)return r===Nt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===_c)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vc||n===Ec||n===Mc||n===bc||n===wc||n===Tc||n===Sc||n===Rc||n===Ac||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===vc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===Hc||n===Nc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===pa)return r===Nt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_f||n===Bc||n===Uc||n===kc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===pa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qc=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ce=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hx={type:"move"},Jo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),p=this._getHandJoint(c,x);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new cn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:Nx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new Et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Bi{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=new eh,y=t.getContextAttributes(),p=null,b=null,v=[],g=[],w=new Se,S=null,T=new tn;T.viewport=new Lt;let R=new tn;R.viewport=new Lt;let _=[T,R],E=new Qc,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=v[X];return ne===void 0&&(ne=new Jo,v[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=v[X];return ne===void 0&&(ne=new Jo,v[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=v[X];return ne===void 0&&(ne=new Jo,v[X]=ne),ne.getHandSpace()};function F(X){let ne=g.indexOf(X.inputSource);if(ne===-1)return;let A=v[ne];A!==void 0&&(A.update(X.inputSource,X.frame,c||r),A.dispatchEvent({type:X.type,data:X.inputSource}))}function C(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",z);for(let X=0;X<v.length;X++){let ne=g[X];ne!==null&&(g[X]=null,v[X].disconnect(ne))}I=null,k=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",C),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new _n(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let ne=null,A=null,M=null;y.depth&&(M=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?po:oo,A=y.stencil?fo:bs);let B={colorFormat:t.RGBA8,depthFormat:M,scaleFactor:o};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(B),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new _n(d.textureWidth,d.textureHeight,{format:qn,type:Ni,depthTexture:new Ma(d.textureWidth,d.textureHeight,A,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(X){for(let ne=0;ne<X.removed.length;ne++){let A=X.removed[ne],M=g.indexOf(A);M>=0&&(g[M]=null,v[M].disconnect(A))}for(let ne=0;ne<X.added.length;ne++){let A=X.added[ne],M=g.indexOf(A);if(M===-1){for(let V=0;V<v.length;V++)if(V>=g.length){g.push(A),M=V;break}else if(g[V]===null){g[V]=A,M=V;break}if(M===-1)break}let B=v[M];B&&B.connect(A)}}let N=new U,j=new U;function W(X,ne,A){N.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(A.matrixWorld);let M=N.distanceTo(j),B=ne.projectionMatrix.elements,V=A.projectionMatrix.elements,q=B[14]/(B[10]-1),re=B[14]/(B[10]+1),$=(B[9]+1)/B[5],le=(B[9]-1)/B[5],L=(B[8]-1)/B[0],se=(V[8]+1)/V[0],K=q*L,Ee=q*se,pe=M/(-L+se),Re=pe*-L;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Re),X.translateZ(pe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),B[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ie=q+pe,O=re+pe,H=K-Re,ae=Ee+(M-Re),ye=$*re/O*Ie,we=le*re/O*Ie;X.projectionMatrix.makePerspective(H,ae,ye,we,Ie,O),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ne=X.near,A=X.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(A=x.depthFar)),E.near=R.near=T.near=ne,E.far=R.far=T.far=A,(I!==E.near||k!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,k=E.far),T.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,E.layers.mask=T.layers.mask|R.layers.mask;let M=X.parent,B=E.cameras;Y(E,M);for(let V=0;V<B.length;V++)Y(B[V],M);B.length===2?W(E,T,R):E.projectionMatrix.copy(T.projectionMatrix),Q(X,E,M)};function Q(X,ne,A){A===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(A.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=yo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let ee=null;function Z(X,ne){if(h=ne.getViewerPose(c||r),m=ne,h!==null){let A=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let M=!1;A.length!==E.cameras.length&&(E.cameras.length=0,M=!0);for(let V=0;V<A.length;V++){let q=A[V],re=null;if(f!==null)re=f.getViewport(q);else{let le=u.getViewSubImage(d,q);re=le.viewport,V===0&&(e.setRenderTargetTextures(b,le.colorTexture,d.ignoreDepthValues?void 0:le.depthStencilTexture),e.setRenderTarget(b))}let $=_[V];$===void 0&&($=new tn,$.layers.enable(V),$.viewport=new Lt,_[V]=$),$.matrix.fromArray(q.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(q.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(re.x,re.y,re.width,re.height),V===0&&(E.matrix.copy($.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),M===!0&&E.cameras.push($)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")){let V=u.getDepthInformation(A[0]);V&&V.isValid&&V.texture&&x.init(e,V,s.renderState)}}for(let A=0;A<v.length;A++){let M=g[A],B=v[A];M!==null&&B!==void 0&&B.update(M,ne,c||r)}ee&&ee(X,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}let oe=new Sf;oe.setAnimationLoop(Z),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}},_s=new In,Ux=new nt;function kx(i,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function n(y,p){p.color.getRGB(y.fogColor.value,Tf(i)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function s(y,p,b,v,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(y,p):p.isMeshToonMaterial?(o(y,p),u(y,p)):p.isMeshPhongMaterial?(o(y,p),h(y,p)):p.isMeshStandardMaterial?(o(y,p),d(y,p),p.isMeshPhysicalMaterial&&f(y,p,g)):p.isMeshMatcapMaterial?(o(y,p),m(y,p)):p.isMeshDepthMaterial?o(y,p):p.isMeshDistanceMaterial?(o(y,p),x(y,p)):p.isMeshNormalMaterial?o(y,p):p.isLineBasicMaterial?(r(y,p),p.isLineDashedMaterial&&a(y,p)):p.isPointsMaterial?l(y,p,b,v):p.isSpriteMaterial?c(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===Xt&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===Xt&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);let b=e.get(p),v=b.envMap,g=b.envMapRotation;v&&(y.envMap.value=v,_s.copy(g),_s.x*=-1,_s.y*=-1,_s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),y.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(_s)),y.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function r(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function a(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function l(y,p,b,v){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*b,y.scale.value=v*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function c(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function h(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function u(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function d(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function f(y,p,b){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=b.texture,y.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function m(y,p){p.matcap&&(y.matcap.value=p.matcap)}function x(y,p){let b=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(b.matrixWorld),y.nearDistance.value=b.shadow.camera.near,y.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let g=v.program;n.uniformBlockBinding(b,g)}function c(b,v){let g=s[b.id];g===void 0&&(m(b),g=h(b),s[b.id]=g,b.addEventListener("dispose",y));let w=v.program;n.updateUBOMapping(b,w);let S=e.render.frame;o[b.id]!==S&&(d(b),o[b.id]=S)}function h(b){let v=u();b.__bindingPointIndex=v;let g=i.createBuffer(),w=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,g),g}function u(){for(let b=0;b<a;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=s[b.id],g=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,T=g.length;S<T;S++){let R=Array.isArray(g[S])?g[S]:[g[S]];for(let _=0,E=R.length;_<E;_++){let I=R[_];if(f(I,S,_,w)===!0){let k=I.__offset,F=Array.isArray(I.value)?I.value:[I.value],C=0;for(let z=0;z<F.length;z++){let N=F[z],j=x(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,k+C,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,C),C+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,v,g,w){let S=b.value,T=v+"_"+g;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let R=w[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return w[T]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function m(b){let v=b.uniforms,g=0,w=16;for(let T=0,R=v.length;T<R;T++){let _=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,I=_.length;E<I;E++){let k=_[E],F=Array.isArray(k.value)?k.value:[k.value];for(let C=0,z=F.length;C<z;C++){let N=F[C],j=x(N),W=g%w,Y=W%j.boundary,Q=W+Y;g+=Y,Q!==0&&w-Q<j.storage&&(g+=w-Q),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=g,g+=j.storage}}}let S=g%w;return S>0&&(g+=w-S),b.__size=g,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function y(b){let v=b.target;v.removeEventListener("dispose",y);let g=r.indexOf(v.__bindingPointIndex);r.splice(g,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}var ba=class{constructor(e={}){let{canvas:t=z0(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),x=new Int32Array(4),y=null,p=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=Qi,this.toneMappingExposure=1;let g=this,w=!1,S=0,T=0,R=null,_=-1,E=null,I=new Lt,k=new Lt,F=null,C=new _e(0),z=0,N=t.width,j=t.height,W=1,Y=null,Q=null,ee=new Lt(0,0,N,j),Z=new Lt(0,0,N,j),oe=!1,X=new ar,ne=!1,A=!1,M=new nt,B=new nt,V=new U,q=new Lt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function le(){return R===null?W:1}let L=n;function se(D,ie){return t.getContext(D,ie)}try{let D={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eh}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Be,!1),L===null){let ie="webgl2";if(L=se(ie,D),L===null)throw se(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let K,Ee,pe,Re,Ie,O,H,ae,ye,we,J,be,ue,ge,Ae,fe,Te,Le,ke,Ne,We,Pe,it,G;function de(){K=new t1(L),K.init(),Pe=new Dx(L,K),Ee=new Zy(L,K,e,Pe),pe=new Px(L,K),Ee.reverseDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),Re=new s1(L),Ie=new yx,O=new Lx(L,K,pe,Ie,Ee,Pe,Re),H=new Ky(g),ae=new e1(g),ye=new um(L),it=new qy(L,ye),we=new n1(L,ye,Re,it),J=new r1(L,we,ye,Re),ke=new o1(L,Ee,O),fe=new jy(Ie),be=new gx(g,H,ae,K,Ee,it,fe),ue=new kx(g,Ie),ge=new _x,Ae=new Tx(K),Le=new Yy(g,H,ae,pe,J,f,l),Te=new Ax(g,J,Ee),G=new Ox(L,Re,Ee,pe),Ne=new $y(L,K,Re),We=new i1(L,K,Re),Re.programs=be.programs,g.capabilities=Ee,g.extensions=K,g.properties=Ie,g.renderLists=ge,g.shadowMap=Te,g.state=pe,g.info=Re}de();let te=new th(g,L);this.xr=te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let D=K.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=K.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(D){D!==void 0&&(W=D,this.setSize(N,j,!1))},this.getSize=function(D){return D.set(N,j)},this.setSize=function(D,ie,xe=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=D,j=ie,t.width=Math.floor(D*W),t.height=Math.floor(ie*W),xe===!0&&(t.style.width=D+"px",t.style.height=ie+"px"),this.setViewport(0,0,D,ie)},this.getDrawingBufferSize=function(D){return D.set(N*W,j*W).floor()},this.setDrawingBufferSize=function(D,ie,xe){N=D,j=ie,W=xe,t.width=Math.floor(D*xe),t.height=Math.floor(ie*xe),this.setViewport(0,0,D,ie)},this.getCurrentViewport=function(D){return D.copy(I)},this.getViewport=function(D){return D.copy(ee)},this.setViewport=function(D,ie,xe,ve){D.isVector4?ee.set(D.x,D.y,D.z,D.w):ee.set(D,ie,xe,ve),pe.viewport(I.copy(ee).multiplyScalar(W).round())},this.getScissor=function(D){return D.copy(Z)},this.setScissor=function(D,ie,xe,ve){D.isVector4?Z.set(D.x,D.y,D.z,D.w):Z.set(D,ie,xe,ve),pe.scissor(k.copy(Z).multiplyScalar(W).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(D){pe.setScissorTest(oe=D)},this.setOpaqueSort=function(D){Y=D},this.setTransparentSort=function(D){Q=D},this.getClearColor=function(D){return D.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(D=!0,ie=!0,xe=!0){let ve=0;if(D){let ce=!1;if(R!==null){let Ue=R.texture.format;ce=Ue===Nh||Ue===Hh||Ue===Dh}if(ce){let Ue=R.texture.type,Xe=Ue===Ni||Ue===bs||Ue===sr||Ue===fo||Ue===Ph||Ue===Ih,$e=Le.getClearColor(),Ze=Le.getClearAlpha(),rt=$e.r,dt=$e.g,je=$e.b;Xe?(m[0]=rt,m[1]=dt,m[2]=je,m[3]=Ze,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=rt,x[1]=dt,x[2]=je,x[3]=Ze,L.clearBufferiv(L.COLOR,0,x))}else ve|=L.COLOR_BUFFER_BIT}ie&&(ve|=L.DEPTH_BUFFER_BIT),xe&&(ve|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ge.dispose(),Ae.dispose(),Ie.dispose(),H.dispose(),ae.dispose(),J.dispose(),it.dispose(),G.dispose(),be.dispose(),te.dispose(),te.removeEventListener("sessionstart",an),te.removeEventListener("sessionend",yn),he.stop()};function me(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let D=Re.autoReset,ie=Te.enabled,xe=Te.autoUpdate,ve=Te.needsUpdate,ce=Te.type;de(),Re.autoReset=D,Te.enabled=ie,Te.autoUpdate=xe,Te.needsUpdate=ve,Te.type=ce}function Be(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ke(D){let ie=D.target;ie.removeEventListener("dispose",Ke),xt(ie)}function xt(D){Ct(D),Ie.remove(D)}function Ct(D){let ie=Ie.get(D).programs;ie!==void 0&&(ie.forEach(function(xe){be.releaseProgram(xe)}),D.isShaderMaterial&&be.releaseShaderCache(D))}this.renderBufferDirect=function(D,ie,xe,ve,ce,Ue){ie===null&&(ie=re);let Xe=ce.isMesh&&ce.matrixWorld.determinant()<0,$e=Hs(D,ie,xe,ve,ce);pe.setMaterial(ve,Xe);let Ze=xe.index,rt=1;if(ve.wireframe===!0){if(Ze=we.getWireframeAttribute(xe),Ze===void 0)return;rt=2}let dt=xe.drawRange,je=xe.attributes.position,St=dt.start*rt,zt=(dt.start+dt.count)*rt;Ue!==null&&(St=Math.max(St,Ue.start*rt),zt=Math.min(zt,(Ue.start+Ue.count)*rt)),Ze!==null?(St=Math.max(St,0),zt=Math.min(zt,Ze.count)):je!=null&&(St=Math.max(St,0),zt=Math.min(zt,je.count));let Vt=zt-St;if(Vt<0||Vt===1/0)return;it.setup(ce,ve,$e,xe,Ze);let Pn,Dt=Ne;if(Ze!==null&&(Pn=ye.get(Ze),Dt=We,Dt.setIndex(Pn)),ce.isMesh)ve.wireframe===!0?(pe.setLineWidth(ve.wireframeLinewidth*le()),Dt.setMode(L.LINES)):Dt.setMode(L.TRIANGLES);else if(ce.isLine){let Je=ve.linewidth;Je===void 0&&(Je=1),pe.setLineWidth(Je*le()),ce.isLineSegments?Dt.setMode(L.LINES):ce.isLineLoop?Dt.setMode(L.LINE_LOOP):Dt.setMode(L.LINE_STRIP)}else ce.isPoints?Dt.setMode(L.POINTS):ce.isSprite&&Dt.setMode(L.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)Dt.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Dt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Je=ce._multiDrawStarts,bi=ce._multiDrawCounts,Ht=ce._multiDrawCount,si=Ze?ye.get(Ze).bytesPerElement:1,Ns=Ie.get(ve).currentProgram.getUniforms();for(let Un=0;Un<Ht;Un++)Ns.setValue(L,"_gl_DrawID",Un),Dt.render(Je[Un]/si,bi[Un])}else if(ce.isInstancedMesh)Dt.renderInstances(St,Vt,ce.count);else if(xe.isInstancedBufferGeometry){let Je=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,bi=Math.min(xe.instanceCount,Je);Dt.renderInstances(St,Vt,bi)}else Dt.render(St,Vt)};function pt(D,ie,xe){D.transparent===!0&&D.side===gt&&D.forceSinglePass===!1?(D.side=Xt,D.needsUpdate=!0,kt(D,ie,xe),D.side=xi,D.needsUpdate=!0,kt(D,ie,xe),D.side=gt):kt(D,ie,xe)}this.compile=function(D,ie,xe=null){xe===null&&(xe=D),p=Ae.get(xe),p.init(ie),v.push(p),xe.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ie.layers)&&(p.pushLight(ce),ce.castShadow&&p.pushShadow(ce))}),D!==xe&&D.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ie.layers)&&(p.pushLight(ce),ce.castShadow&&p.pushShadow(ce))}),p.setupLights();let ve=new Set;return D.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Ue=ce.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){let $e=Ue[Xe];pt($e,xe,ce),ve.add($e)}else pt(Ue,xe,ce),ve.add(Ue)}),v.pop(),p=null,ve},this.compileAsync=function(D,ie,xe=null){let ve=this.compile(D,ie,xe);return new Promise(ce=>{function Ue(){if(ve.forEach(function(Xe){Ie.get(Xe).currentProgram.isReady()&&ve.delete(Xe)}),ve.size===0){ce(D);return}setTimeout(Ue,10)}K.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let lt=null;function en(D){lt&&lt(D)}function an(){he.stop()}function yn(){he.start()}let he=new Sf;he.setAnimationLoop(en),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(D){lt=D,te.setAnimationLoop(D),D===null?he.stop():he.start()},te.addEventListener("sessionstart",an),te.addEventListener("sessionend",yn),this.render=function(D,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(ie),ie=te.getCamera()),D.isScene===!0&&D.onBeforeRender(g,D,ie,R),p=Ae.get(D,v.length),p.init(ie),v.push(p),B.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),X.setFromProjectionMatrix(B),A=this.localClippingEnabled,ne=fe.init(this.clippingPlanes,A),y=ge.get(D,b.length),y.init(),b.push(y),te.enabled===!0&&te.isPresenting===!0){let Ue=g.xr.getDepthSensingMesh();Ue!==null&&De(Ue,ie,-1/0,g.sortObjects)}De(D,ie,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(Y,Q),$=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,$&&Le.addToRenderList(y,D),this.info.render.frame++,ne===!0&&fe.beginShadows();let xe=p.state.shadowsArray;Te.render(xe,D,ie),ne===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=y.opaque,ce=y.transmissive;if(p.setupLights(),ie.isArrayCamera){let Ue=ie.cameras;if(ce.length>0)for(let Xe=0,$e=Ue.length;Xe<$e;Xe++){let Ze=Ue[Xe];ut(ve,ce,D,Ze)}$&&Le.render(D);for(let Xe=0,$e=Ue.length;Xe<$e;Xe++){let Ze=Ue[Xe];Ye(y,D,Ze,Ze.viewport)}}else ce.length>0&&ut(ve,ce,D,ie),$&&Le.render(D),Ye(y,D,ie);R!==null&&(O.updateMultisampleRenderTarget(R),O.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(g,D,ie),it.resetDefaultState(),_=-1,E=null,v.pop(),v.length>0?(p=v[v.length-1],ne===!0&&fe.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?y=b[b.length-1]:y=null};function De(D,ie,xe,ve){if(D.visible===!1)return;if(D.layers.test(ie.layers)){if(D.isGroup)xe=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ie);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||X.intersectsSprite(D)){ve&&q.setFromMatrixPosition(D.matrixWorld).applyMatrix4(B);let Xe=J.update(D),$e=D.material;$e.visible&&y.push(D,Xe,$e,xe,q.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||X.intersectsObject(D))){let Xe=J.update(D),$e=D.material;if(ve&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),q.copy(D.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),q.copy(Xe.boundingSphere.center)),q.applyMatrix4(D.matrixWorld).applyMatrix4(B)),Array.isArray($e)){let Ze=Xe.groups;for(let rt=0,dt=Ze.length;rt<dt;rt++){let je=Ze[rt],St=$e[je.materialIndex];St&&St.visible&&y.push(D,Xe,St,xe,q.z,je)}}else $e.visible&&y.push(D,Xe,$e,xe,q.z,null)}}let Ue=D.children;for(let Xe=0,$e=Ue.length;Xe<$e;Xe++)De(Ue[Xe],ie,xe,ve)}function Ye(D,ie,xe,ve){let ce=D.opaque,Ue=D.transmissive,Xe=D.transparent;p.setupLightsView(xe),ne===!0&&fe.setGlobalState(g.clippingPlanes,xe),ve&&pe.viewport(I.copy(ve)),ce.length>0&&ct(ce,ie,xe),Ue.length>0&&ct(Ue,ie,xe),Xe.length>0&&ct(Xe,ie,xe),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function ut(D,ie,xe,ve){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ve.id]===void 0&&(p.state.transmissionRenderTarget[ve.id]=new _n(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?pn:Ni,minFilter:ui,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));let Ue=p.state.transmissionRenderTarget[ve.id],Xe=ve.viewport||I;Ue.setSize(Xe.z,Xe.w);let $e=g.getRenderTarget();g.setRenderTarget(Ue),g.getClearColor(C),z=g.getClearAlpha(),z<1&&g.setClearColor(16777215,.5),g.clear(),$&&Le.render(xe);let Ze=g.toneMapping;g.toneMapping=Qi;let rt=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),p.setupLightsView(ve),ne===!0&&fe.setGlobalState(g.clippingPlanes,ve),ct(D,xe,ve),O.updateMultisampleRenderTarget(Ue),O.updateRenderTargetMipmap(Ue),K.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let je=0,St=ie.length;je<St;je++){let zt=ie[je],Vt=zt.object,Pn=zt.geometry,Dt=zt.material,Je=zt.group;if(Dt.side===gt&&Vt.layers.test(ve.layers)){let bi=Dt.side;Dt.side=Xt,Dt.needsUpdate=!0,Pt(Vt,xe,ve,Pn,Dt,Je),Dt.side=bi,Dt.needsUpdate=!0,dt=!0}}dt===!0&&(O.updateMultisampleRenderTarget(Ue),O.updateRenderTargetMipmap(Ue))}g.setRenderTarget($e),g.setClearColor(C,z),rt!==void 0&&(ve.viewport=rt),g.toneMapping=Ze}function ct(D,ie,xe){let ve=ie.isScene===!0?ie.overrideMaterial:null;for(let ce=0,Ue=D.length;ce<Ue;ce++){let Xe=D[ce],$e=Xe.object,Ze=Xe.geometry,rt=ve===null?Xe.material:ve,dt=Xe.group;$e.layers.test(xe.layers)&&Pt($e,ie,xe,Ze,rt,dt)}}function Pt(D,ie,xe,ve,ce,Ue){D.onBeforeRender(g,ie,xe,ve,ce,Ue),D.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ce.onBeforeRender(g,ie,xe,ve,D,Ue),ce.transparent===!0&&ce.side===gt&&ce.forceSinglePass===!1?(ce.side=Xt,ce.needsUpdate=!0,g.renderBufferDirect(xe,ie,ve,ce,D,Ue),ce.side=xi,ce.needsUpdate=!0,g.renderBufferDirect(xe,ie,ve,ce,D,Ue),ce.side=gt):g.renderBufferDirect(xe,ie,ve,ce,D,Ue),D.onAfterRender(g,ie,xe,ve,ce,Ue)}function kt(D,ie,xe){ie.isScene!==!0&&(ie=re);let ve=Ie.get(D),ce=p.state.lights,Ue=p.state.shadowsArray,Xe=ce.state.version,$e=be.getParameters(D,ce.state,Ue,ie,xe),Ze=be.getProgramCacheKey($e),rt=ve.programs;ve.environment=D.isMeshStandardMaterial?ie.environment:null,ve.fog=ie.fog,ve.envMap=(D.isMeshStandardMaterial?ae:H).get(D.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&D.envMap===null?ie.environmentRotation:D.envMapRotation,rt===void 0&&(D.addEventListener("dispose",Ke),rt=new Map,ve.programs=rt);let dt=rt.get(Ze);if(dt!==void 0){if(ve.currentProgram===dt&&ve.lightsStateVersion===Xe)return Mi(D,$e),dt}else $e.uniforms=be.getUniforms(D),D.onBeforeCompile($e,g),dt=be.acquireProgram($e,Ze),rt.set(Ze,dt),ve.uniforms=$e.uniforms;let je=ve.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(je.clippingPlanes=fe.uniform),Mi(D,$e),ve.needsLights=It(D),ve.lightsStateVersion=Xe,ve.needsLights&&(je.ambientLightColor.value=ce.state.ambient,je.lightProbe.value=ce.state.probe,je.directionalLights.value=ce.state.directional,je.directionalLightShadows.value=ce.state.directionalShadow,je.spotLights.value=ce.state.spot,je.spotLightShadows.value=ce.state.spotShadow,je.rectAreaLights.value=ce.state.rectArea,je.ltc_1.value=ce.state.rectAreaLTC1,je.ltc_2.value=ce.state.rectAreaLTC2,je.pointLights.value=ce.state.point,je.pointLightShadows.value=ce.state.pointShadow,je.hemisphereLights.value=ce.state.hemi,je.directionalShadowMap.value=ce.state.directionalShadowMap,je.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,je.spotShadowMap.value=ce.state.spotShadowMap,je.spotLightMatrix.value=ce.state.spotLightMatrix,je.spotLightMap.value=ce.state.spotLightMap,je.pointShadowMap.value=ce.state.pointShadowMap,je.pointShadowMatrix.value=ce.state.pointShadowMatrix),ve.currentProgram=dt,ve.uniformsList=null,dt}function xn(D){if(D.uniformsList===null){let ie=D.currentProgram.getUniforms();D.uniformsList=lo.seqWithValue(ie.seq,D.uniforms)}return D.uniformsList}function Mi(D,ie){let xe=Ie.get(D);xe.outputColorSpace=ie.outputColorSpace,xe.batching=ie.batching,xe.batchingColor=ie.batchingColor,xe.instancing=ie.instancing,xe.instancingColor=ie.instancingColor,xe.instancingMorph=ie.instancingMorph,xe.skinning=ie.skinning,xe.morphTargets=ie.morphTargets,xe.morphNormals=ie.morphNormals,xe.morphColors=ie.morphColors,xe.morphTargetsCount=ie.morphTargetsCount,xe.numClippingPlanes=ie.numClippingPlanes,xe.numIntersection=ie.numClipIntersection,xe.vertexAlphas=ie.vertexAlphas,xe.vertexTangents=ie.vertexTangents,xe.toneMapping=ie.toneMapping}function Hs(D,ie,xe,ve,ce){ie.isScene!==!0&&(ie=re),O.resetTextureUnits();let Ue=ie.fog,Xe=ve.isMeshStandardMaterial?ie.environment:null,$e=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:mn,Ze=(ve.isMeshStandardMaterial?ae:H).get(ve.envMap||Xe),rt=ve.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,dt=!!xe.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),je=!!xe.morphAttributes.position,St=!!xe.morphAttributes.normal,zt=!!xe.morphAttributes.color,Vt=Qi;ve.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Vt=g.toneMapping);let Pn=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,Dt=Pn!==void 0?Pn.length:0,Je=Ie.get(ve),bi=p.state.lights;if(ne===!0&&(A===!0||D!==E)){let Xn=D===E&&ve.id===_;fe.setState(ve,D,Xn)}let Ht=!1;ve.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==bi.state.version||Je.outputColorSpace!==$e||ce.isBatchedMesh&&Je.batching===!1||!ce.isBatchedMesh&&Je.batching===!0||ce.isBatchedMesh&&Je.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&Je.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&Je.instancing===!1||!ce.isInstancedMesh&&Je.instancing===!0||ce.isSkinnedMesh&&Je.skinning===!1||!ce.isSkinnedMesh&&Je.skinning===!0||ce.isInstancedMesh&&Je.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Je.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Je.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Je.instancingMorph===!1&&ce.morphTexture!==null||Je.envMap!==Ze||ve.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==fe.numPlanes||Je.numIntersection!==fe.numIntersection)||Je.vertexAlphas!==rt||Je.vertexTangents!==dt||Je.morphTargets!==je||Je.morphNormals!==St||Je.morphColors!==zt||Je.toneMapping!==Vt||Je.morphTargetsCount!==Dt)&&(Ht=!0):(Ht=!0,Je.__version=ve.version);let si=Je.currentProgram;Ht===!0&&(si=kt(ve,ie,ce));let Ns=!1,Un=!1,No=!1,Wt=si.getUniforms(),mi=Je.uniforms;if(pe.useProgram(si.program)&&(Ns=!0,Un=!0,No=!0),ve.id!==_&&(_=ve.id,Un=!0),Ns||E!==D){pe.buffers.depth.getReversed()?(M.copy(D.projectionMatrix),V0(M),W0(M),Wt.setValue(L,"projectionMatrix",M)):Wt.setValue(L,"projectionMatrix",D.projectionMatrix),Wt.setValue(L,"viewMatrix",D.matrixWorldInverse);let Vi=Wt.map.cameraPosition;Vi!==void 0&&Vi.setValue(L,V.setFromMatrixPosition(D.matrixWorld)),Ee.logarithmicDepthBuffer&&Wt.setValue(L,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&Wt.setValue(L,"isOrthographic",D.isOrthographicCamera===!0),E!==D&&(E=D,Un=!0,No=!0)}if(ce.isSkinnedMesh){Wt.setOptional(L,ce,"bindMatrix"),Wt.setOptional(L,ce,"bindMatrixInverse");let Xn=ce.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),Wt.setValue(L,"boneTexture",Xn.boneTexture,O))}ce.isBatchedMesh&&(Wt.setOptional(L,ce,"batchingTexture"),Wt.setValue(L,"batchingTexture",ce._matricesTexture,O),Wt.setOptional(L,ce,"batchingIdTexture"),Wt.setValue(L,"batchingIdTexture",ce._indirectTexture,O),Wt.setOptional(L,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Wt.setValue(L,"batchingColorTexture",ce._colorsTexture,O));let Bo=xe.morphAttributes;if((Bo.position!==void 0||Bo.normal!==void 0||Bo.color!==void 0)&&ke.update(ce,xe,si),(Un||Je.receiveShadow!==ce.receiveShadow)&&(Je.receiveShadow=ce.receiveShadow,Wt.setValue(L,"receiveShadow",ce.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(mi.envMap.value=Ze,mi.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&ie.environment!==null&&(mi.envMapIntensity.value=ie.environmentIntensity),Un&&(Wt.setValue(L,"toneMappingExposure",g.toneMappingExposure),Je.needsLights&&Oe(mi,No),Ue&&ve.fog===!0&&ue.refreshFogUniforms(mi,Ue),ue.refreshMaterialUniforms(mi,ve,W,j,p.state.transmissionRenderTarget[D.id]),lo.upload(L,xn(Je),mi,O)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(lo.upload(L,xn(Je),mi,O),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&Wt.setValue(L,"center",ce.center),Wt.setValue(L,"modelViewMatrix",ce.modelViewMatrix),Wt.setValue(L,"normalMatrix",ce.normalMatrix),Wt.setValue(L,"modelMatrix",ce.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let Xn=ve.uniformsGroups;for(let Vi=0,Wi=Xn.length;Vi<Wi;Vi++){let Hu=Xn[Vi];G.update(Hu,si),G.bind(Hu,si)}}return si}function Oe(D,ie){D.ambientLightColor.needsUpdate=ie,D.lightProbe.needsUpdate=ie,D.directionalLights.needsUpdate=ie,D.directionalLightShadows.needsUpdate=ie,D.pointLights.needsUpdate=ie,D.pointLightShadows.needsUpdate=ie,D.spotLights.needsUpdate=ie,D.spotLightShadows.needsUpdate=ie,D.rectAreaLights.needsUpdate=ie,D.hemisphereLights.needsUpdate=ie}function It(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,ie,xe){Ie.get(D.texture).__webglTexture=ie,Ie.get(D.depthTexture).__webglTexture=xe;let ve=Ie.get(D);ve.__hasExternalTextures=!0,ve.__autoAllocateDepthBuffer=xe===void 0,ve.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ve.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,ie){let xe=Ie.get(D);xe.__webglFramebuffer=ie,xe.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(D,ie=0,xe=0){R=D,S=ie,T=xe;let ve=!0,ce=null,Ue=!1,Xe=!1;if(D){let Ze=Ie.get(D);if(Ze.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(L.FRAMEBUFFER,null),ve=!1;else if(Ze.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(Ze.__hasExternalTextures)O.rebindTextures(D,Ie.get(D.texture).__webglTexture,Ie.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let je=D.depthTexture;if(Ze.__boundDepthTexture!==je){if(je!==null&&Ie.has(je)&&(D.width!==je.image.width||D.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}let rt=D.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Xe=!0);let dt=Ie.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(dt[ie])?ce=dt[ie][xe]:ce=dt[ie],Ue=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?ce=Ie.get(D).__webglMultisampledFramebuffer:Array.isArray(dt)?ce=dt[xe]:ce=dt,I.copy(D.viewport),k.copy(D.scissor),F=D.scissorTest}else I.copy(ee).multiplyScalar(W).floor(),k.copy(Z).multiplyScalar(W).floor(),F=oe;if(pe.bindFramebuffer(L.FRAMEBUFFER,ce)&&ve&&pe.drawBuffers(D,ce),pe.viewport(I),pe.scissor(k),pe.setScissorTest(F),Ue){let Ze=Ie.get(D.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ze.__webglTexture,xe)}else if(Xe){let Ze=Ie.get(D.texture),rt=ie||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ze.__webglTexture,xe||0,rt)}_=-1},this.readRenderTargetPixels=function(D,ie,xe,ve,ce,Ue,Xe){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Xe!==void 0&&($e=$e[Xe]),$e){pe.bindFramebuffer(L.FRAMEBUFFER,$e);try{let Ze=D.texture,rt=Ze.format,dt=Ze.type;if(!Ee.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=D.width-ve&&xe>=0&&xe<=D.height-ce&&L.readPixels(ie,xe,ve,ce,Pe.convert(rt),Pe.convert(dt),Ue)}finally{let Ze=R!==null?Ie.get(R).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(D,ie,xe,ve,ce,Ue,Xe){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Ie.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Xe!==void 0&&($e=$e[Xe]),$e){let Ze=D.texture,rt=Ze.format,dt=Ze.type;if(!Ee.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ie>=0&&ie<=D.width-ve&&xe>=0&&xe<=D.height-ce){pe.bindFramebuffer(L.FRAMEBUFFER,$e);let je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.bufferData(L.PIXEL_PACK_BUFFER,Ue.byteLength,L.STREAM_READ),L.readPixels(ie,xe,ve,ce,Pe.convert(rt),Pe.convert(dt),0);let St=R!==null?Ie.get(R).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,St);let zt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await G0(L,zt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ue),L.deleteBuffer(je),L.deleteSync(zt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ie=null,xe=0){D.isTexture!==!0&&($o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ie=arguments[0]||null,D=arguments[1]);let ve=Math.pow(2,-xe),ce=Math.floor(D.image.width*ve),Ue=Math.floor(D.image.height*ve),Xe=ie!==null?ie.x:0,$e=ie!==null?ie.y:0;O.setTexture2D(D,0),L.copyTexSubImage2D(L.TEXTURE_2D,xe,0,0,Xe,$e,ce,Ue),pe.unbindTexture()},this.copyTextureToTexture=function(D,ie,xe=null,ve=null,ce=0){D.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture function signature has changed."),ve=arguments[0]||null,D=arguments[1],ie=arguments[2],ce=arguments[3]||0,xe=null);let Ue,Xe,$e,Ze,rt,dt,je,St,zt,Vt=D.isCompressedTexture?D.mipmaps[ce]:D.image;xe!==null?(Ue=xe.max.x-xe.min.x,Xe=xe.max.y-xe.min.y,$e=xe.isBox3?xe.max.z-xe.min.z:1,Ze=xe.min.x,rt=xe.min.y,dt=xe.isBox3?xe.min.z:0):(Ue=Vt.width,Xe=Vt.height,$e=Vt.depth||1,Ze=0,rt=0,dt=0),ve!==null?(je=ve.x,St=ve.y,zt=ve.z):(je=0,St=0,zt=0);let Pn=Pe.convert(ie.format),Dt=Pe.convert(ie.type),Je;ie.isData3DTexture?(O.setTexture3D(ie,0),Je=L.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(O.setTexture2DArray(ie,0),Je=L.TEXTURE_2D_ARRAY):(O.setTexture2D(ie,0),Je=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ie.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ie.unpackAlignment);let bi=L.getParameter(L.UNPACK_ROW_LENGTH),Ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),si=L.getParameter(L.UNPACK_SKIP_PIXELS),Ns=L.getParameter(L.UNPACK_SKIP_ROWS),Un=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Vt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Vt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,rt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,dt);let No=D.isDataArrayTexture||D.isData3DTexture,Wt=ie.isDataArrayTexture||ie.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let mi=Ie.get(D),Bo=Ie.get(ie),Xn=Ie.get(mi.__renderTarget),Vi=Ie.get(Bo.__renderTarget);pe.bindFramebuffer(L.READ_FRAMEBUFFER,Xn.__webglFramebuffer),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Wi=0;Wi<$e;Wi++)No&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.get(D).__webglTexture,ce,dt+Wi),D.isDepthTexture?(Wt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.get(ie).__webglTexture,ce,zt+Wi),L.blitFramebuffer(Ze,rt,Ue,Xe,je,St,Ue,Xe,L.DEPTH_BUFFER_BIT,L.NEAREST)):Wt?L.copyTexSubImage3D(Je,ce,je,St,zt+Wi,Ze,rt,Ue,Xe):L.copyTexSubImage2D(Je,ce,je,St,zt+Wi,Ze,rt,Ue,Xe);pe.bindFramebuffer(L.READ_FRAMEBUFFER,null),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Wt?D.isDataTexture||D.isData3DTexture?L.texSubImage3D(Je,ce,je,St,zt,Ue,Xe,$e,Pn,Dt,Vt.data):ie.isCompressedArrayTexture?L.compressedTexSubImage3D(Je,ce,je,St,zt,Ue,Xe,$e,Pn,Vt.data):L.texSubImage3D(Je,ce,je,St,zt,Ue,Xe,$e,Pn,Dt,Vt):D.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ce,je,St,Ue,Xe,Pn,Dt,Vt.data):D.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ce,je,St,Vt.width,Vt.height,Pn,Vt.data):L.texSubImage2D(L.TEXTURE_2D,ce,je,St,Ue,Xe,Pn,Dt,Vt);L.pixelStorei(L.UNPACK_ROW_LENGTH,bi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,si),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ns),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Un),ce===0&&ie.generateMipmaps&&L.generateMipmap(Je),pe.unbindTexture()},this.copyTextureToTexture3D=function(D,ie,xe=null,ve=null,ce=0){return D.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),xe=arguments[0]||null,ve=arguments[1]||null,D=arguments[2],ie=arguments[3],ce=arguments[4]||0),$o('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ie,xe,ve,ce)},this.initRenderTarget=function(D){Ie.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),pe.unbindTexture()},this.resetState=function(){S=0,T=0,R=null,pe.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}},wa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ws=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new U,Ts=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),o=Bt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Dn=class extends Ln{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js,zo=new U,Ks=new U,Js=new U,Qs=new Se,Go=new Se,If=new nt,$r=new U,Vo=new U,Zr=new U,Nd=new Se,ql=new Se,Bd=new Se,zn=class extends vt{constructor(e=new Dn){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vo(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Ts(n,3,0,!1)),js.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=js,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),If.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Js.z);let n=this.material.rotation,s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));let r=this.center;jr($r.set(-.5,-.5,0),Js,r,Ks,s,o),jr(Vo.set(.5,-.5,0),Js,r,Ks,s,o),jr(Zr.set(.5,.5,0),Js,r,Ks,s,o),Nd.set(0,0),ql.set(1,0),Bd.set(1,1);let a=e.ray.intersectTriangle($r,Vo,Zr,!1,zo);if(a===null&&(jr(Vo.set(-.5,.5,0),Js,r,Ks,s,o),ql.set(0,1),a=e.ray.intersectTriangle($r,Zr,Vo,!1,zo),a===null))return;let l=e.ray.origin.distanceTo(zo);l<e.near||l>e.far||t.push({distance:l,point:zo.clone(),uv:Ii.getInterpolation(zo,$r,Vo,Zr,Nd,ql,Bd,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function jr(i,e,t,n,s,o){Qs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Go.x=o*Qs.x-s*Qs.y,Go.y=s*Qs.x+o*Qs.y):Go.copy(Qs),i.copy(e),i.x+=Go.x,i.y+=Go.y,i.applyMatrix4(If)}var Ud=new U,kd=new Lt,Od=new Lt,Fx=new U,Fd=new nt,Kr=new U,$l=new Fn,zd=new nt,Zl=new Ui,Ta=class extends P{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ku,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kr),this.boundingBox.expandByPoint(Kr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kr),this.boundingSphere.expandByPoint(Kr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$l.copy(this.boundingSphere),$l.applyMatrix4(s),e.ray.intersectsSphere($l)!==!1&&(zd.copy(s).invert(),Zl.copy(e.ray).applyMatrix4(zd),!(this.boundingBox!==null&&Zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ku?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===f0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;kd.fromBufferAttribute(s.attributes.skinIndex,e),Od.fromBufferAttribute(s.attributes.skinWeight,e),Ud.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let r=Od.getComponent(o);if(r!==0){let a=kd.getComponent(o);Fd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fx.copy(Ud).applyMatrix4(Fd),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},lr=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},cr=class extends cn{constructor(e=null,t=1,n=1,s,o,r,a,l,c=Mn,h=Mn,u,d){super(null,r,a,l,c,h,s,o,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gd=new nt,zx=new nt,Sa=class i{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let a=e[o]?e[o].matrixWorld:zx;Gd.multiplyMatrices(a,t[o]),Gd.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cr(t,e,e,qn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let o=e.bones[n],r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new lr),this.bones.push(r),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,o=t.length;s<o;s++){let r=t[s];e.bones.push(r.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ss=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},eo=new nt,Vd=new nt,Jr=[],Wd=new An,Gx=new nt,Wo=new P,Xo=new Fn,Hn=class extends P{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),Wd.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(Wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),Xo.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),e.ray.intersectsSphere(Xo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,eo),Vd.multiplyMatrices(n,eo),Wo.matrixWorld=Vd,Wo.raycast(e,Jr);for(let r=0,a=Jr.length;r<a;r++){let l=Jr[r];l.instanceId=o,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cr(new Float32Array(s*this.count),s,this.count,Lh,Rn));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ut=class extends Ln{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ra=new U,Aa=new U,Xd=new nt,Yo=new Ui,Qr=new Fn,jl=new U,Yd=new U,Gn=class extends vt{constructor(e=new tt,t=new Ut){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Ra.fromBufferAttribute(t,s-1),Aa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Aa);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=o,e.ray.intersectsSphere(Qr)===!1)return;Xd.copy(s).invert(),Yo.copy(e.ray).applyMatrix4(Xd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let x=f,y=m-1;x<y;x+=c){let p=h.getX(x),b=h.getX(x+1),v=ea(this,e,Yo,l,p,b);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),y=h.getX(f),p=ea(this,e,Yo,l,x,y);p&&t.push(p)}}else{let f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let x=f,y=m-1;x<y;x+=c){let p=ea(this,e,Yo,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=ea(this,e,Yo,l,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function ea(i,e,t,n,s,o){let r=i.geometry.attributes.position;if(Ra.fromBufferAttribute(r,s),Aa.fromBufferAttribute(r,o),t.distanceSqToSegment(Ra,Aa,jl,Yd)>n)return;jl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(jl);if(!(l<e.near||l>e.far))return{distance:l,point:Yd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var qd=new U,$d=new U,Yt=class extends Gn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)qd.fromBufferAttribute(t,s),$d.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qd.distanceTo($d);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ca=class extends Gn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},un=class extends Ln{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zd=new nt,nh=new Ui,ta=new Fn,na=new U,Zt=class extends vt{constructor(e=new tt,t=new un){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=o,e.ray.intersectsSphere(ta)===!1)return;Zd.copy(s).invert(),nh.copy(e.ray).applyMatrix4(Zd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=d,x=f;m<x;m++){let y=c.getX(m);na.fromBufferAttribute(u,y),jd(na,y,l,s,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=d,x=f;m<x;m++)na.fromBufferAttribute(u,m),jd(na,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function jd(i,e,t,n,s,o,r){let a=nh.distanceSqToPoint(i);if(a<t){let l=new U;nh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var dn=class extends cn{constructor(e,t,n,s,o,r,a,l,c){super(e,t,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);let h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new Se:new U);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],o=[],r=[],a=new U,l=new nt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new U)}o[0]=new U,r[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(s[f],o[f])}if(t===!0){let f=Math.acos(Jt(o[0].dot(o[e]),-1,1));f/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let m=1;m<=e;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hr=class extends Zn{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ih=class extends hr{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,e=0,t=0,n=0;function s(o,r,a,l){i=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,s(r,a,d,f)},calc:function(o){let r=o*o,a=r*o;return i+e*o+t*r+n*a}}}var ia=new U,Kl=new kh,Jl=new kh,Ql=new kh,Nn=class extends Zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(ia.subVectors(s[0],s[1]).add(s[0]),c=ia);let u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(ia.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),y<1e-4&&(y=x),Kl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,y),Jl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,y),Ql.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,y)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Jl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ql.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Kl.calc(l),Jl.calc(l),Ql.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kd(i,e,t,n,s){let o=(n-e)*.5,r=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*i+t}function Vx(i,e){let t=1-i;return t*t*e}function Wx(i,e){return 2*(1-i)*i*e}function Xx(i,e){return i*i*e}function Qo(i,e,t,n){return Vx(i,e)+Wx(i,t)+Xx(i,n)}function Yx(i,e){let t=1-i;return t*t*t*e}function qx(i,e){let t=1-i;return 3*t*t*i*e}function $x(i,e){return 3*(1-i)*i*i*e}function Zx(i,e){return i*i*i*e}function er(i,e,t,n,s){return Yx(i,e)+qx(i,t)+$x(i,n)+Zx(i,s)}var Pa=class extends Zn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(er(e,s.x,o.x,r.x,a.x),er(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sh=class extends Zn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(er(e,s.x,o.x,r.x,a.x),er(e,s.y,o.y,r.y,a.y),er(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends Zn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oh=class extends Zn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Zn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Qo(e,s.x,o.x,r.x),Qo(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Zn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Qo(e,s.x,o.x,r.x),Qo(e,s.y,o.y,r.y),Qo(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Kd(a,l.x,c.x,h.x,u.x),Kd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Na=Object.freeze({__proto__:null,ArcCurve:ih,CatmullRomCurve3:Nn,CubicBezierCurve:Pa,CubicBezierCurve3:sh,EllipseCurve:hr,LineCurve:Ia,LineCurve3:oh,QuadraticBezierCurve:La,QuadraticBezierCurve3:Da,SplineCurve:Ha}),rh=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Na[s.type]().fromJSON(s))}return this}},Ba=class extends rh{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ia(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new La(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){let a=new Pa(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,o,r,a,l),this}absellipse(e,t,n,s,o,r,a,l){let c=new hr(e,t,n,s,o,r,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Fe=class i extends tt{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],u=[],d=[],f=[],m=0,x=[],y=n/2,p=0;b(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function b(){let g=new U,w=new U,S=0,T=(t-e)/n;for(let R=0;R<=o;R++){let _=[],E=R/o,I=E*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,C=F*l+a,z=Math.sin(C),N=Math.cos(C);w.x=I*z,w.y=-E*n+y,w.z=I*N,u.push(w.x,w.y,w.z),g.set(z,T,N).normalize(),d.push(g.x,g.y,g.z),f.push(F,1-E),_.push(m++)}x.push(_)}for(let R=0;R<s;R++)for(let _=0;_<o;_++){let E=x[_][R],I=x[_+1][R],k=x[_+1][R+1],F=x[_][R+1];(e>0||_!==0)&&(h.push(E,I,F),S+=3),(t>0||_!==o-1)&&(h.push(I,k,F),S+=3)}c.addGroup(p,S,0),p+=S}function v(g){let w=m,S=new Se,T=new U,R=0,_=g===!0?e:t,E=g===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,y*E,0),d.push(0,E,0),f.push(.5,.5),m++;let I=m;for(let k=0;k<=s;k++){let C=k/s*l+a,z=Math.cos(C),N=Math.sin(C);T.x=_*N,T.y=y*E,T.z=_*z,u.push(T.x,T.y,T.z),d.push(0,E,0),S.x=z*.5+.5,S.y=N*.5*E+.5,f.push(S.x,S.y),m++}for(let k=0;k<s;k++){let F=w+k,C=I+k;g===!0?h.push(C,C+1,F):h.push(C+1,C,F),R+=3}c.addGroup(p,R,g===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tt=class i extends Fe{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class i extends tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(o.slice(),3)),this.setAttribute("uv",new at(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new U,g=new U,w=new U;for(let S=0;S<t.length;S+=3)f(t[S+0],v),f(t[S+1],g),f(t[S+2],w),l(v,g,w,b)}function l(b,v,g,w){let S=w+1,T=[];for(let R=0;R<=S;R++){T[R]=[];let _=b.clone().lerp(g,R/S),E=v.clone().lerp(g,R/S),I=S-R;for(let k=0;k<=I;k++)k===0&&R===S?T[R][k]=_:T[R][k]=_.clone().lerp(E,k/I)}for(let R=0;R<S;R++)for(let _=0;_<2*(S-R)-1;_++){let E=Math.floor(_/2);_%2===0?(d(T[R][E+1]),d(T[R+1][E]),d(T[R][E])):(d(T[R][E+1]),d(T[R+1][E+1]),d(T[R+1][E]))}}function c(b){let v=new U;for(let g=0;g<o.length;g+=3)v.x=o[g+0],v.y=o[g+1],v.z=o[g+2],v.normalize().multiplyScalar(b),o[g+0]=v.x,o[g+1]=v.y,o[g+2]=v.z}function h(){let b=new U;for(let v=0;v<o.length;v+=3){b.x=o[v+0],b.y=o[v+1],b.z=o[v+2];let g=y(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;r.push(g,1-w)}m(),u()}function u(){for(let b=0;b<r.length;b+=6){let v=r[b+0],g=r[b+2],w=r[b+4],S=Math.max(v,g,w),T=Math.min(v,g,w);S>.9&&T<.1&&(v<.2&&(r[b+0]+=1),g<.2&&(r[b+2]+=1),w<.2&&(r[b+4]+=1))}}function d(b){o.push(b.x,b.y,b.z)}function f(b,v){let g=b*3;v.x=e[g+0],v.y=e[g+1],v.z=e[g+2]}function m(){let b=new U,v=new U,g=new U,w=new U,S=new Se,T=new Se,R=new Se;for(let _=0,E=0;_<o.length;_+=9,E+=6){b.set(o[_+0],o[_+1],o[_+2]),v.set(o[_+3],o[_+4],o[_+5]),g.set(o[_+6],o[_+7],o[_+8]),S.set(r[E+0],r[E+1]),T.set(r[E+2],r[E+3]),R.set(r[E+4],r[E+5]),w.copy(b).add(v).add(g).divideScalar(3);let I=y(w);x(S,E+0,b,I),x(T,E+2,v,I),x(R,E+4,g,I)}}function x(b,v,g,w){w<0&&b.x===1&&(r[v]=b.x-1),g.x===0&&g.z===0&&(r[v]=w/2/Math.PI+.5)}function y(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ua=class i extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sa=new U,oa=new U,ec=new U,ra=new Ii,Qt=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),o=Math.cos(ro*t),r=e.getIndex(),a=e.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:y,c:p}=ra;if(x.fromBufferAttribute(a,c[0]),y.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),ra.getNormal(ec),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let v=(b+1)%3,g=u[b],w=u[v],S=ra[h[b]],T=ra[h[v]],R=`${g}_${w}`,_=`${w}_${g}`;_ in d&&d[_]?(ec.dot(d[_].normal)<=o&&(f.push(S.x,S.y,S.z),f.push(T.x,T.y,T.z)),d[_]=null):R in d||(d[R]={index0:c[b],index1:c[v],normal:ec.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:y}=d[m];sa.fromBufferAttribute(a,x),oa.fromBufferAttribute(a,y),f.push(sa.x,sa.y,sa.z),f.push(oa.x,oa.y,oa.z)}this.setAttribute("position",new at(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ts=class extends Ba{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ba().fromJSON(s))}return this}},jx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=Lf(i,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,f;if(n&&(o=t_(i,e,o,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let m=t;m<s;m+=t)u=i[m],d=i[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return dr(o,r,t,a,l,f,0),r}};function Lf(i,e,t,n,s){let o,r;if(s===d_(i,e,t,n)>0)for(o=e;o<t;o+=n)r=Jd(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=Jd(o,i[o],i[o+1],r);return r&&Qa(r,r.next)&&(pr(r),r=r.next),r}function Rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qa(t,t.next)||qt(t.prev,t,t.next)===0)){if(pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function dr(i,e,t,n,s,o,r){if(!i)return;!r&&o&&r_(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?Jx(i,n,s,o):Kx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),pr(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=Qx(Rs(i),e,t),dr(i,e,t,n,s,o,2)):r===2&&e_(i,e,t,n,s,o):dr(Rs(i),e,t,n,s,o,1);break}}}function Kx(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,o=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=s>o?s>r?s:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&io(s,a,o,l,r,c,m.x,m.y)&&qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jx(i,e,t,n){let s=i.prev,o=i,r=i.next;if(qt(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,h=s.y,u=o.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,y=h>u?h>d?h:d:u>d?u:d,p=ah(f,m,e,t,n),b=ah(x,y,e,t,n),v=i.prevZ,g=i.nextZ;for(;v&&v.z>=p&&g&&g.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=y&&v!==s&&v!==r&&io(a,h,l,u,c,d,v.x,v.y)&&qt(v.prev,v,v.next)>=0||(v=v.prevZ,g.x>=f&&g.x<=x&&g.y>=m&&g.y<=y&&g!==s&&g!==r&&io(a,h,l,u,c,d,g.x,g.y)&&qt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=y&&v!==s&&v!==r&&io(a,h,l,u,c,d,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;g&&g.z<=b;){if(g.x>=f&&g.x<=x&&g.y>=m&&g.y<=y&&g!==s&&g!==r&&io(a,h,l,u,c,d,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Qx(i,e,t){let n=i;do{let s=n.prev,o=n.next.next;!Qa(s,o)&&Df(s,n,n.next,o)&&fr(s,o)&&fr(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),pr(n),pr(n.next),n=i=o),n=n.next}while(n!==i);return Rs(n)}function e_(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&c_(r,a)){let l=Hf(r,a);r=Rs(r,r.next),l=Rs(l,l.next),dr(r,e,t,n,s,o,0),dr(l,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function t_(i,e,t,n){let s=[],o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*n,l=o<r-1?e[o+1]*n:i.length,c=Lf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(l_(c));for(s.sort(n_),o=0;o<s.length;o++)t=i_(s[o],t);return t}function n_(i,e){return i.x-e.x}function i_(i,e){let t=s_(i,e);if(!t)return e;let n=Hf(t,i);return Rs(n,n.next),Rs(t,t.next)}function s_(i,e){let t=e,n=-1/0,s,o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=o&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&io(r<c?o:n,r,l,c,r<c?n:o,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(o-t.x),fr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&o_(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function o_(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function r_(i,e,t,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,a_(s)}function a_(i){let e,t,n,s,o,r,a,l,c=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,c*=2}while(r>1);return i}function ah(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function l_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function io(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function c_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!h_(i,e)&&(fr(i,e)&&fr(e,i)&&u_(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Qa(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qa(i,e){return i.x===e.x&&i.y===e.y}function Df(i,e,t,n){let s=la(qt(i,e,t)),o=la(qt(i,e,n)),r=la(qt(t,n,i)),a=la(qt(t,n,e));return!!(s!==o&&r!==a||s===0&&aa(i,t,e)||o===0&&aa(i,n,e)||r===0&&aa(t,i,n)||a===0&&aa(t,e,n))}function aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function la(i){return i>0?1:i<0?-1:0}function h_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Df(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fr(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function u_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Hf(i,e){let t=new lh(i.i,i.x,i.y),n=new lh(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function Jd(i,e,t,n){let s=new lh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d_(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}var tr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];Qd(e),ef(n,e);let r=e.length;t.forEach(Qd);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,ef(n,t[l]);let a=jx.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function Qd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ef(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ns=class i extends tt{constructor(e=new ts([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];r(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(o,2)),this.computeVertexNormals();function r(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:f_,v,g=!1,w,S,T,R;p&&(v=p.getSpacedPoints(h),g=!0,d=!1,w=p.computeFrenetFrames(h,!1),S=new U,T=new U,R=new U),d||(y=0,f=0,m=0,x=0);let _=a.extractPoints(c),E=_.shape,I=_.holes;if(!tr.isClockWise(E)){E=E.reverse();for(let $=0,le=I.length;$<le;$++){let L=I[$];tr.isClockWise(L)&&(I[$]=L.reverse())}}let F=tr.triangulateShape(E,I),C=E;for(let $=0,le=I.length;$<le;$++){let L=I[$];E=E.concat(L)}function z($,le,L){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(le,L)}let N=E.length,j=F.length;function W($,le,L){let se,K,Ee,pe=$.x-le.x,Re=$.y-le.y,Ie=L.x-$.x,O=L.y-$.y,H=pe*pe+Re*Re,ae=pe*O-Re*Ie;if(Math.abs(ae)>Number.EPSILON){let ye=Math.sqrt(H),we=Math.sqrt(Ie*Ie+O*O),J=le.x-Re/ye,be=le.y+pe/ye,ue=L.x-O/we,ge=L.y+Ie/we,Ae=((ue-J)*O-(ge-be)*Ie)/(pe*O-Re*Ie);se=J+pe*Ae-$.x,K=be+Re*Ae-$.y;let fe=se*se+K*K;if(fe<=2)return new Se(se,K);Ee=Math.sqrt(fe/2)}else{let ye=!1;pe>Number.EPSILON?Ie>Number.EPSILON&&(ye=!0):pe<-Number.EPSILON?Ie<-Number.EPSILON&&(ye=!0):Math.sign(Re)===Math.sign(O)&&(ye=!0),ye?(se=-Re,K=pe,Ee=Math.sqrt(H)):(se=pe,K=Re,Ee=Math.sqrt(H/2))}return new Se(se/Ee,K/Ee)}let Y=[];for(let $=0,le=C.length,L=le-1,se=$+1;$<le;$++,L++,se++)L===le&&(L=0),se===le&&(se=0),Y[$]=W(C[$],C[L],C[se]);let Q=[],ee,Z=Y.concat();for(let $=0,le=I.length;$<le;$++){let L=I[$];ee=[];for(let se=0,K=L.length,Ee=K-1,pe=se+1;se<K;se++,Ee++,pe++)Ee===K&&(Ee=0),pe===K&&(pe=0),ee[se]=W(L[se],L[Ee],L[pe]);Q.push(ee),Z=Z.concat(ee)}for(let $=0;$<y;$++){let le=$/y,L=f*Math.cos(le*Math.PI/2),se=m*Math.sin(le*Math.PI/2)+x;for(let K=0,Ee=C.length;K<Ee;K++){let pe=z(C[K],Y[K],se);M(pe.x,pe.y,-L)}for(let K=0,Ee=I.length;K<Ee;K++){let pe=I[K];ee=Q[K];for(let Re=0,Ie=pe.length;Re<Ie;Re++){let O=z(pe[Re],ee[Re],se);M(O.x,O.y,-L)}}}let oe=m+x;for(let $=0;$<N;$++){let le=d?z(E[$],Z[$],oe):E[$];g?(T.copy(w.normals[0]).multiplyScalar(le.x),S.copy(w.binormals[0]).multiplyScalar(le.y),R.copy(v[0]).add(T).add(S),M(R.x,R.y,R.z)):M(le.x,le.y,0)}for(let $=1;$<=h;$++)for(let le=0;le<N;le++){let L=d?z(E[le],Z[le],oe):E[le];g?(T.copy(w.normals[$]).multiplyScalar(L.x),S.copy(w.binormals[$]).multiplyScalar(L.y),R.copy(v[$]).add(T).add(S),M(R.x,R.y,R.z)):M(L.x,L.y,u/h*$)}for(let $=y-1;$>=0;$--){let le=$/y,L=f*Math.cos(le*Math.PI/2),se=m*Math.sin(le*Math.PI/2)+x;for(let K=0,Ee=C.length;K<Ee;K++){let pe=z(C[K],Y[K],se);M(pe.x,pe.y,u+L)}for(let K=0,Ee=I.length;K<Ee;K++){let pe=I[K];ee=Q[K];for(let Re=0,Ie=pe.length;Re<Ie;Re++){let O=z(pe[Re],ee[Re],se);g?M(O.x,O.y+v[h-1].y,v[h-1].x+L):M(O.x,O.y,u+L)}}}X(),ne();function X(){let $=s.length/3;if(d){let le=0,L=N*le;for(let se=0;se<j;se++){let K=F[se];B(K[2]+L,K[1]+L,K[0]+L)}le=h+y*2,L=N*le;for(let se=0;se<j;se++){let K=F[se];B(K[0]+L,K[1]+L,K[2]+L)}}else{for(let le=0;le<j;le++){let L=F[le];B(L[2],L[1],L[0])}for(let le=0;le<j;le++){let L=F[le];B(L[0]+N*h,L[1]+N*h,L[2]+N*h)}}n.addGroup($,s.length/3-$,0)}function ne(){let $=s.length/3,le=0;A(C,le),le+=C.length;for(let L=0,se=I.length;L<se;L++){let K=I[L];A(K,le),le+=K.length}n.addGroup($,s.length/3-$,1)}function A($,le){let L=$.length;for(;--L>=0;){let se=L,K=L-1;K<0&&(K=$.length-1);for(let Ee=0,pe=h+y*2;Ee<pe;Ee++){let Re=N*Ee,Ie=N*(Ee+1),O=le+se+Re,H=le+K+Re,ae=le+K+Ie,ye=le+se+Ie;V(O,H,ae,ye)}}}function M($,le,L){l.push($),l.push(le),l.push(L)}function B($,le,L){q($),q(le),q(L);let se=s.length/3,K=b.generateTopUV(n,s,se-3,se-2,se-1);re(K[0]),re(K[1]),re(K[2])}function V($,le,L,se){q($),q(le),q(se),q(le),q(L),q(se);let K=s.length/3,Ee=b.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);re(Ee[0]),re(Ee[1]),re(Ee[3]),re(Ee[1]),re(Ee[2]),re(Ee[3])}function q($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function re($){o.push($.x),o.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return p_(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Na[s.type]().fromJSON(s)),new i(n,e.options)}},f_={generateTopUV:function(i,e,t,n,s){let o=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Se(o,r),new Se(a,l),new Se(c,h)]},generateSideWallUV:function(i,e,t,n,s,o){let r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[o*3],y=e[o*3+1],p=e[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Se(r,1-l),new Se(c,1-u),new Se(d,1-m),new Se(x,1-p)]:[new Se(a,1-l),new Se(h,1-u),new Se(f,1-m),new Se(y,1-p)]}};function p_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vi=class i extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ka=class i extends ur{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Eo=class i extends tt{constructor(e=.5,t=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new U,m=new Se;for(let x=0;x<=s;x++){for(let y=0;y<=n;y++){let p=o+y/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let y=x*(n+1);for(let p=0;p<n;p++){let b=p+y,v=b,g=b+n+1,w=b+n+2,S=b+1;a.push(v,g,S),a.push(g,w,S)}}this.setIndex(a),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var et=class i extends tt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],m=[],x=[],y=[];for(let p=0;p<=n;p++){let b=[],v=p/n,g=0;p===0&&r===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(s+S*o)*Math.sin(r+v*a),u.y=e*Math.cos(r+v*a),u.z=e*Math.sin(s+S*o)*Math.sin(r+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),y.push(S+g,1-v),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let v=h[p][b+1],g=h[p][b],w=h[p+1][b],S=h[p+1][b+1];(p!==0||r>0)&&f.push(v,g,S),(p!==n-1||l<Math.PI)&&f.push(g,w,S)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jt=class i extends tt{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);let r=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*o,y=f/n*Math.PI*2;u.x=(e+t*Math.cos(y))*Math.cos(x),u.y=(e+t*Math.cos(y))*Math.sin(x),u.z=t*Math.sin(y),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,y=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;r.push(x,y,b),r.push(y,p,b)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Mo=class i extends tt{constructor(e=new Da(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new U,l=new U,c=new Se,h=new U,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function x(){for(let v=0;v<t;v++)y(v);y(o===!1?t:0),b(),p()}function y(v){h=e.getPointAt(v/t,h);let g=r.normals[v],w=r.binormals[v];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,R=Math.sin(T),_=-Math.cos(T);l.x=_*g.x+R*w.x,l.y=_*g.y+R*w.y,l.z=_*g.z+R*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let g=1;g<=s;g++){let w=(s+1)*(v-1)+(g-1),S=(s+1)*v+(g-1),T=(s+1)*v+g,R=(s+1)*(v-1)+g;m.push(w,S,R),m.push(S,T,R)}}function b(){for(let v=0;v<=t;v++)for(let g=0;g<=s;g++)c.x=v/t,c.y=g/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Na[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Oa=class extends wt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ve=class extends Ln{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ef,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends Ve{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ca(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function g_(i){function e(s,o){return i[s]-i[o]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function tf(i,e,t){let n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){let a=t[o]*e;for(let l=0;l!==e;++l)s[r++]=i[a+l]}return s}function Nf(i,e,t,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push.apply(t,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=i[s++];while(o!==void 0)}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ch=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ou,endingEnd:Ou}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:o=e,a=2*t-n;break;case zu:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fu:r=e,l=2*n-t;break;case zu:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,y=x*m,p=-d*y+2*d*x-d*m,b=(1+d)*y+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*y+(1.5+f)*x+.5*m,g=f*y-f*x;for(let w=0;w!==a;++w)o[w]=p*r[h+w]+b*r[c+w]+v*r[l+w]+g*r[u+w];return o}},hh=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)o[d]=r[c+d]*u+r[l+d]*h;return o}},uh=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ch(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&m_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=go;var ss=class extends jn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=mo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends jn{};Fa.prototype.ValueTypeName="color";var ki=class extends jn{};ki.prototype.ValueTypeName="number";var dh=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(o,0,r,c-a,r,c,l);return o}},Oi=class extends jn{InterpolantFactoryMethodLinear(e){return new dh(this.times,this.values,this.getValueSize(),e)}};Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends jn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=mo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends jn{};Fi.prototype.ValueTypeName="vector";var za=class{constructor(e="",t=-1,n=[],s=p0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=$n(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(x_(n[r]).scale(s));let o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,r=n.length;o!==r;++o)t.push(jn.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);let h=g_(l);l=tf(l,1,h),c=tf(c,1,h),!s&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new ki(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(o);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let r=[];for(let a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let y=[],p=[];Nf(f,y,p,m),y.length!==0&&x.push(new u(d,y,p))}},s=[],o=e.name||"default",r=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let y=[],p=[];for(let b=0;b!==d[m].morphTargets.length;++b){let v=d[m];y.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new ki(".morphTargetInfluence["+x+"]",y,p))}l=f.length*r}else{let f=".bones["+t[u].name+"]";n(Fi,f+".position",d,"pos",s),n(Oi,f+".quaternion",d,"rot",s),n(Fi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(o,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function y_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return Fi;case"color":return Fa;case"quaternion":return Oi;case"bool":case"boolean":return ss;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function x_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=y_(i.type);if(i.times===void 0){let t=[],n=[];Nf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},fh=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},__=new fh,Ei=class{constructor(e){this.manager=e!==void 0?e:__,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},ph=class extends Error{constructor(e,t){super(e),this.response=t}},bo=class extends Ei{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=Ji.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Ci[e]!==void 0){Ci[e].push({onLoad:t,onProgress:n,onError:s});return}Ci[e]=[],Ci[e].push({onLoad:t,onProgress:n,onError:s});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ci[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,y=new ReadableStream({start(p){b();function b(){u.read().then(({done:v,value:g})=>{if(v)p.close();else{x+=g.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let S=0,T=h.length;S<T;S++){let R=h[S];R.onProgress&&R.onProgress(w)}p.enqueue(g),b()}},v=>{p.error(v)})}}});return new Response(y)}else throw new ph(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ji.add(e,c);let h=Ci[e];delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ci[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var mh=class extends Ei{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=Ji.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;let a=or("img");function l(){h(),Ji.add(e,this),t&&t(this),o.manager.itemEnd(e)}function c(u){h(),s&&s(u),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}};var Ga=class extends Ei{constructor(e){super(e)}load(e,t,n,s){let o=this,r=new cr,a=new bo(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(o.withCredentials),a.load(e,function(l){let c;try{c=o.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?r.image=c.image:c.data!==void 0&&(r.image.width=c.width,r.image.height=c.height,r.image.data=c.data),r.wrapS=c.wrapS!==void 0?c.wrapS:hi,r.wrapT=c.wrapT!==void 0?c.wrapT:hi,r.magFilter=c.magFilter!==void 0?c.magFilter:$t,r.minFilter=c.minFilter!==void 0?c.minFilter:$t,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(r.colorSpace=c.colorSpace),c.flipY!==void 0&&(r.flipY=c.flipY),c.format!==void 0&&(r.format=c.format),c.type!==void 0&&(r.type=c.type),c.mipmaps!==void 0&&(r.mipmaps=c.mipmaps,r.minFilter=ui),c.mipmapCount===1&&(r.minFilter=$t),c.generateMipmaps!==void 0&&(r.generateMipmaps=c.generateMipmaps),r.needsUpdate=!0,t&&t(r,c)},n,s),r}},Va=class extends Ei{constructor(e){super(e)}load(e,t,n,s){let o=new cn,r=new mh(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}},wo=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wa=class extends wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tc=new nt,nf=new U,sf=new U,mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sf),t.updateMatrixWorld(),tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gh=class extends mr{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=yo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},To=class extends wo{constructor(e,t,n=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},of=new nt,qo=new U,nc=new U,yh=class extends mr{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),qo.setFromMatrixPosition(e.matrixWorld),n.position.copy(qo),nc.copy(n.position),nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nc),n.updateMatrixWorld(),s.makeTranslation(-qo.x,-qo.y,-qo.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of)}},fn=class extends wo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xh=class extends mr{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xa=class extends Ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=Ji.get(e);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),o.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ji.add(e,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ji.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});Ji.add(e,l),o.manager.itemStart(e)}};var So=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=rf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=rf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function rf(){return performance.now()}var Oh="\\[\\]\\.:\\/",v_=new RegExp("["+Oh+"]","g"),Fh="[^"+Oh+"]",E_="[^"+Oh.replace("\\.","")+"]",M_=/((?:WC+[\/:])*)/.source.replace("WC",Fh),b_=/(WCOD+)?/.source.replace("WCOD",E_),w_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),T_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),S_=new RegExp("^"+M_+b_+w_+T_+"$"),R_=["material","materials","bones","map"],_h=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v_,"")}static parseTrackName(e){let t=S_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);R_.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=_h;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);var af=new nt,Ya=class{constructor(e,t,n=0,s=1/0){this.ray=new Ui(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return af.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(af),this}intersectObject(e,t=!0,n=[]){return vh(e,this,n,t),n.sort(lf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)vh(e[s],this,n,t);return n.sort(lf),n}};function lf(i,e){return i.distance-e.distance}function vh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let o=i.children;for(let r=0,a=o.length;r<a;r++)vh(o[r],e,t,!0)}}var gr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qa=class extends Bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eh);var Bf={type:"change"},Gh={type:"start"},kf={type:"end"},el=new Ui,Uf=new li,A_=Math.cos(70*Is.DEG2RAD),on=new U,Bn=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zh=1e-6,tl=class extends qa{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Ps.ROTATE,TWO:Ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new hn,this._lastTargetPosition=new U,this._quat=new hn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gr,this._sphericalDelta=new gr,this._scale=1,this._panOffset=new U,this._rotateStart=new Se,this._rotateEnd=new Se,this._rotateDelta=new Se,this._panStart=new Se,this._panEnd=new Se,this._panDelta=new Se,this._dollyStart=new Se,this._dollyEnd=new Se,this._dollyDelta=new Se,this._dollyDirection=new U,this._mouse=new Se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=P_.bind(this),this._onPointerDown=C_.bind(this),this._onPointerUp=I_.bind(this),this._onContextMenu=k_.bind(this),this._onMouseWheel=H_.bind(this),this._onKeyDown=N_.bind(this),this._onTouchStart=B_.bind(this),this._onTouchMove=U_.bind(this),this._onMouseDown=L_.bind(this),this._onMouseMove=D_.bind(this),this._interceptControlDown=O_.bind(this),this._interceptControlUp=F_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bf),this.update(),this.state=Ft.NONE}update(e=null){let t=this.object.position;on.copy(t).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Bn:n>Math.PI&&(n-=Bn),s<-Math.PI?s+=Bn:s>Math.PI&&(s-=Bn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),t.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=on.length();r=this._clampDistance(a*this._scale);let l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(el.origin.copy(this.object.position),el.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(el.direction))<A_?this.object.lookAt(this.target):(Uf.setFromNormalAndCoplanarPoint(this.object.up,this.target),el.intersectPlane(Uf,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zh||this._lastTargetPosition.distanceToSquared(this.target)>zh?(this.dispatchEvent(Bf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bn/60*this.autoRotateSpeed*e:Bn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){on.setFromMatrixColumn(t,0),on.multiplyScalar(-e),this._panOffset.add(on)}_panUp(e,t){this.screenSpacePanning===!0?on.setFromMatrixColumn(t,1):(on.setFromMatrixColumn(t,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(e),this._panOffset.add(on)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;on.copy(s).sub(this.target);let o=on.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function C_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function P_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function I_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kf),this.state=Ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ft.DOLLY;break;case Cs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ft.ROTATE}break;case Cs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(Gh)}function D_(i){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function H_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(i.preventDefault(),this.dispatchEvent(Gh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(kf))}function N_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function B_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ps.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ft.TOUCH_ROTATE;break;case Ps.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case Ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ft.TOUCH_DOLLY_PAN;break;case Ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(Gh)}function U_(i){switch(this._trackPointer(i),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ft.NONE}}function k_(i){this.enabled!==!1&&i.preventDefault()}function O_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function F_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nl=class extends ws{constructor(){super();let e=new Qe;e.deleteAttribute("uv");let t=new Ve({side:Xt}),n=new Ve,s=new fn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new P(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new P(e,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let a=new P(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new P(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new P(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new P(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new P(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new P(e,Ao(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new P(e,Ao(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new P(e,Ao(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new P(e,Ao(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let y=new P(e,Ao(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let p=new P(e,Ao(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ao(i){let e=new ht;return e.color.setScalar(i),e}var il=class extends Ga{constructor(e){super(e),this.type=pn}parse(e){let r=function(R,_){switch(R){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(_||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(_||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(_||""))}},h=`
`,u=function(R,_,E){_=_||1024;let k=R.pos,F=-1,C=0,z="",N=String.fromCharCode.apply(null,new Uint16Array(R.subarray(k,k+128)));for(;0>(F=N.indexOf(h))&&C<_&&k<R.byteLength;)z+=N,C+=N.length,k+=128,N+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(k,k+128)));return-1<F?(E!==!1&&(R.pos+=C+F+1),z+N.slice(0,F)):!1},d=function(R){let _=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},z,N;for((R.pos>=R.byteLength||!(z=u(R)))&&r(1,"no header found"),(N=z.match(_))||r(3,"bad initial token"),C.valid|=1,C.programtype=N[1],C.string+=z+`
`;z=u(R),z!==!1;){if(C.string+=z+`
`,z.charAt(0)==="#"){C.comments+=z+`
`;continue}if((N=z.match(E))&&(C.gamma=parseFloat(N[1])),(N=z.match(I))&&(C.exposure=parseFloat(N[1])),(N=z.match(k))&&(C.valid|=2,C.format=N[1]),(N=z.match(F))&&(C.valid|=4,C.height=parseInt(N[1],10),C.width=parseInt(N[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||r(3,"missing format specifier"),C.valid&4||r(3,"missing image size specifier"),C},f=function(R,_,E){let I=_;if(I<8||I>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);I!==(R[2]<<8|R[3])&&r(3,"wrong scanline width");let k=new Uint8Array(4*_*E);k.length||r(4,"unable to allocate buffer space");let F=0,C=0,z=4*I,N=new Uint8Array(4),j=new Uint8Array(z),W=E;for(;W>0&&C<R.byteLength;){C+4>R.byteLength&&r(1),N[0]=R[C++],N[1]=R[C++],N[2]=R[C++],N[3]=R[C++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=I)&&r(3,"bad rgbe scanline format");let Y=0,Q;for(;Y<z&&C<R.byteLength;){Q=R[C++];let Z=Q>128;if(Z&&(Q-=128),(Q===0||Y+Q>z)&&r(3,"bad scanline data"),Z){let oe=R[C++];for(let X=0;X<Q;X++)j[Y++]=oe}else j.set(R.subarray(C,C+Q),Y),Y+=Q,C+=Q}let ee=I;for(let Z=0;Z<ee;Z++){let oe=0;k[F]=j[Z+oe],oe+=I,k[F+1]=j[Z+oe],oe+=I,k[F+2]=j[Z+oe],oe+=I,k[F+3]=j[Z+oe],F+=4}W--}return k},m=function(R,_,E,I){let k=R[_+3],F=Math.pow(2,k-128)/255;E[I+0]=R[_+0]*F,E[I+1]=R[_+1]*F,E[I+2]=R[_+2]*F,E[I+3]=1},x=function(R,_,E,I){let k=R[_+3],F=Math.pow(2,k-128)/255;E[I+0]=_r.toHalfFloat(Math.min(R[_+0]*F,65504)),E[I+1]=_r.toHalfFloat(Math.min(R[_+1]*F,65504)),E[I+2]=_r.toHalfFloat(Math.min(R[_+2]*F,65504)),E[I+3]=_r.toHalfFloat(1)},y=new Uint8Array(e);y.pos=0;let p=d(y),b=p.width,v=p.height,g=f(y.subarray(y.pos),b,v),w,S,T;switch(this.type){case Rn:T=g.length/4;let R=new Float32Array(T*4);for(let E=0;E<T;E++)m(g,E*4,R,E*4);w=R,S=Rn;break;case pn:T=g.length/4;let _=new Uint16Array(T*4);for(let E=0;E<T;E++)x(g,E*4,_,E*4);w=_,S=pn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:b,height:v,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:S}}setDataType(e){return this.type=e,this}load(e,t,n,s){function o(r,a){switch(r.type){case Rn:case pn:r.colorSpace=mn,r.minFilter=$t,r.magFilter=$t,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,a)}return super.load(e,o,n,s)}};function qe(i,e,t){return Math.max(e,Math.min(t,i))}function ze(i,e,t){return i+(e-i)*t}function z_(i,e,t){return e===i?0:qe((t-i)/(e-i),0,1)}function Rt(i,e,t){let n=z_(i,e,t);return n*n*(3-2*n)}function Vh(i){let e=qe(i,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function G_(i){return i*Math.PI/180}function Wh(i){return i*180/Math.PI}function Of(i){return i<18?{key:"closed",label:"0\xB0 \u5408\u62E2",description:"\u7CBE\u88C5\u4E66\u5408\u62E2\u6536\u7EB3"}:i<50?{key:"opening",label:"30\xB0 \u521D\u542F",description:"\u4E66\u9875\u6380\u5F00\u6298\u75D5\u62C9\u4F38"}:i<85?{key:"terrain",label:"60\xB0 \u5730\u5F62\u5347\u8D77",description:"\u96EA\u4E18\u4E0E\u51B0\u6E56\u5F39\u51FA"}:i<155?{key:"elevate",label:"90\xB0 \u5EFA\u7B51\u7ACB\u8D77",description:"\u6728\u5C4B\u4E0E\u5723\u8BDE\u6811\u8212\u5C55"}:{key:"open",label:"180\xB0 \u5B8C\u5168\u5C55\u5F00",description:"\u7ACB\u4F53\u7EB8\u827A\u5FAE\u7F29\u4E16\u754C\u5C31\u7EEA"}}function Ff(i){let e=qe(i,6,24),t=Math.round(e*60),n=Math.floor(t/60),s=t%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Xh(i){return i<10.5?{key:"morning",label:"\u6E05\u6668",colorTempK:3900}:i<15.8?{key:"day",label:"\u5348\u540E",colorTempK:6200}:i<18.8?{key:"twilight",label:"\u9EC4\u660F",colorTempK:2800}:{key:"night",label:"\u96EA\u591C",colorTempK:9200}}function sl(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Co(i,e,t){let n=1+.14*Math.sin(i*2),s=.28*Math.cos(i*2),o=-.56*Math.sin(i*2),r=Math.cos(i),a=Math.sin(i),l=a*e*n,c=r*t*n,h=e*(r*n+a*s),u=t*(-a*n+r*s),d=Math.atan2(h,u),f=e*(-a*n+2*r*s+a*o),m=t*(-r*n-2*a*s+r*o),x=h*m-u*f,y=h*h+u*u+1e-4,p=qe(x/Math.pow(y,1.5)*.16,-.26,.26);return{x:l,z:c,heading:d,roll:p}}function zf(i){let e=qe(i,0,180),t=G_(180-e),n=-t,s=-t*.5,o=ze(-3.8,0,Rt(0,175,e)),r=ze(.02,1,Rt(22,128,e)),a=ze(.02,1,Rt(24,152,e)),l=ze(.76,1,Rt(24,145,e)),c=e>16;return{leftHingeRotZ:n,spineCenterRotZ:s,bookShiftX:o,pageScaleY:r,treeScaleX:a,treeScaleY:l,itemsVisible:c,cavityHeight:.32}}function At(i,e,t=42,n=1,s=1,o=!0){let r=document.createElement("canvas");r.width=i,r.height=i;let a=r.getContext("2d");e(a,i,sl(t));let l=new dn(r);return l.wrapS=_i,l.wrapT=_i,l.repeat.set(n,s),o&&(l.colorSpace=bt),l.needsUpdate=!0,l}function Gf(){let i=[],e=A=>(i.push(A),A),t=e(At(256,(A,M,B)=>{A.fillStyle="#E8D5B5",A.fillRect(0,0,M,M);for(let V=0;V<4200;V++){let q=B()*M,re=B()*M,$=.04+B()*.08;A.fillStyle=B()>.45?`rgba(148,112,72,${$})`:`rgba(255,248,232,${$})`,A.fillRect(q,re,1+B()*2,1+B()*1.5)}A.strokeStyle="rgba(130,96,60,0.08)",A.lineWidth=.7;for(let V=0;V<240;V++){let q=B()*M,re=B()*M,$=4+B()*10,le=B()*Math.PI*2;A.beginPath(),A.moveTo(q,re),A.lineTo(q+Math.cos(le)*$,re+Math.sin(le)*$),A.stroke()}},101,2,2,!0)),n=e(At(256,(A,M,B)=>{A.fillStyle="#808080",A.fillRect(0,0,M,M);for(let V=0;V<5e3;V++){let q=Math.floor(100+B()*56);A.fillStyle=`rgb(${q},${q},${q})`,A.fillRect(B()*M,B()*M,2,2)}},102,2,2,!1)),s=e(At(256,(A,M,B)=>{A.fillStyle="#808080",A.fillRect(0,0,M,M);for(let V=0;V<2600;V++){let q=Math.floor(86+B()*88);A.strokeStyle=`rgba(${q},${q},${q},0.45)`,A.lineWidth=.9;let re=B()*M,$=B()*M,le=B()*Math.PI*2;A.beginPath(),A.moveTo(re,$),A.lineTo(re+Math.cos(le)*6,$+Math.sin(le)*6),A.stroke()}},201,2,2,!1)),o=e(At(256,(A,M)=>{let B=A.createLinearGradient(0,0,16,0);for(let V=0;V<M;V+=16){let q=A.createLinearGradient(V,0,V+16,0);q.addColorStop(0,"#303030"),q.addColorStop(.5,"#efefef"),q.addColorStop(1,"#303030"),A.fillStyle=q,A.fillRect(V,0,16,M)}},301,3,2,!1)),r=e(At(256,(A,M,B)=>{A.fillStyle="#808080",A.fillRect(0,0,M,M);for(let V=0;V<1200;V++){let q=Math.floor(90+B()*78);A.fillStyle=`rgba(${q},${q},${q},0.28)`;let re=B()*M,$=B()*M;A.beginPath(),A.arc(re,$,2+B()*5,0,Math.PI*2),A.fill()}},401,1,1,!1)),a=e(At(256,(A,M,B)=>{A.fillStyle="#DED3C0",A.fillRect(0,0,M,M);for(let V=0;V<M;V+=4)A.fillStyle=V%8===0?"rgba(130,115,95,0.12)":"rgba(255,250,240,0.16)",A.fillRect(0,V,M,2),A.fillRect(V,0,2,M);for(let V=0;V<800;V++)A.fillStyle=`rgba(110,95,75,${.04+B()*.05})`,A.fillRect(B()*M,B()*M,2,2)},501,3,3,!0)),l=e(At(512,(A,M,B)=>{A.fillStyle="#6A452A",A.fillRect(0,0,M,M);for(let V=0;V<22;V++){let q=B()*M,re=20+B()*54;A.fillStyle=B()>.48?"rgba(146,98,60,0.12)":"rgba(46,27,15,0.16)",A.fillRect(0,q,M,re)}for(let V=0;V<M;V+=2){let q=Math.sin(V*.032+B()*.18)*8+Math.cos(V*.11)*4,re=Math.floor(Vn(102+q+(B()-.5)*14));A.fillStyle=`rgba(${re},${Math.floor(re*.67)},${Math.floor(re*.42)},0.40)`,A.fillRect(0,V,M,2)}A.fillStyle="rgba(34,19,10,0.18)",A.fillRect(0,Math.floor(M*.34),M,2),A.fillRect(0,Math.floor(M*.68),M,2)},601,2,2,!0)),c=e(At(256,(A,M)=>{let B=A.createRadialGradient(M/2,M/2,M*.14,M/2,M/2,M*.46);B.addColorStop(0,"#ffffff"),B.addColorStop(.54,"#ffffff"),B.addColorStop(.76,"#6e6e6e"),B.addColorStop(1,"#000000"),A.fillStyle=B,A.fillRect(0,0,M,M)},602,1,1,!1)),h=e(At(512,(A,M,B)=>{let V=A.createRadialGradient(M/2,M/2,20,M/2,M/2,M*.52);V.addColorStop(0,"#DDF0F8"),V.addColorStop(.68,"#B8D8E8"),V.addColorStop(1,"#98BED2"),A.fillStyle=V,A.fillRect(0,0,M,M),A.strokeStyle="rgba(255,255,255,0.48)";for(let q=0;q<42;q++){A.lineWidth=.7+B()*1.1,A.beginPath();let re=M*(.25+B()*.5),$=M*(.25+B()*.5),le=24+B()*75,L=B()*Math.PI*2;A.arc(re,$,le,L,L+.6+B()*1.4),A.stroke()}},701,1,1,!0)),u=e(At(128,(A,M,B)=>{A.fillStyle="#EFE6D5",A.fillRect(0,0,M,M);for(let V=0;V<M;V+=3){let q=Math.floor(205+(B()-.5)*32);A.fillStyle=`rgb(${q},${q-10},${q-26})`,A.fillRect(0,V,M,1.5)}},801,2,1,!0)),d=A=>e(At(256,(M,B)=>{let V=B/8;for(let q=0;q<8;q++)M.fillStyle=q%2===0?A:"#F5EFEB",M.fillRect(q*V,0,V,B)},901,1,1,!0)),f=e(At(128,(A,M)=>{let B=A.createRadialGradient(M/2,M/2,6,M/2,M/2,M*.65);B.addColorStop(0,"#FFF1BD"),B.addColorStop(.6,"#F2BE5C"),B.addColorStop(1,"#B8722B"),A.fillStyle=B,A.fillRect(0,0,M,M),A.strokeStyle="#6A4428",A.lineWidth=10,A.strokeRect(5,5,M-10,M-10),A.lineWidth=6,A.beginPath(),A.moveTo(M/2,0),A.lineTo(M/2,M),A.moveTo(0,M/2),A.lineTo(M,M/2),A.stroke()},1001,1,1,!0)),m=e(At(64,(A,M)=>{let B=A.createRadialGradient(M/2,M/2,1,M/2,M/2,M*.48);B.addColorStop(0,"rgba(255,255,255,1)"),B.addColorStop(.45,"rgba(255,255,255,0.88)"),B.addColorStop(.8,"rgba(245,250,255,0.28)"),B.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=B,A.fillRect(0,0,M,M)},1101,1,1,!0)),x=A=>e(At(512,(M,B,V)=>{let q=M.createRadialGradient(B*(A==="left"?.62:.38),B*.52,B*.08,B*.5,B*.5,B*.72);q.addColorStop(0,"#F6F1E8"),q.addColorStop(.65,"#ECE5DA"),q.addColorStop(1,"#DFD7CC"),M.fillStyle=q,M.fillRect(0,0,B,B);for(let $=0;$<28;$++){let le=V()*B,L=V()*B,se=38+V()*90,K=M.createRadialGradient(le,L,2,le,L,se);K.addColorStop(0,V()>.45?"rgba(176,192,208,0.11)":"rgba(255,253,248,0.18)"),K.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=K,M.fillRect(le-se,L-se,se*2,se*2)}for(let $=0;$<4200;$++){let le=.025+V()*.045;M.fillStyle=V()>.5?`rgba(128,112,92,${le})`:`rgba(255,253,249,${le})`,M.fillRect(V()*B,V()*B,2.2,1.6)}let re=A==="left"?M.createLinearGradient(B,0,B-110,0):M.createLinearGradient(0,0,110,0);re.addColorStop(0,"rgba(84,64,44,0.32)"),re.addColorStop(.28,"rgba(104,82,60,0.13)"),re.addColorStop(1,"rgba(243,236,224,0)"),M.fillStyle=re,M.fillRect(0,0,B,B),M.strokeStyle="rgba(156,132,104,0.28)",M.lineWidth=4,M.strokeRect(12,12,B-24,B-24)},A==="left"?1201:1202,1,1,!0)),y=e(At(512,(A,M,B)=>{A.fillStyle="#7D7266",A.fillRect(0,0,M,M);let V=16,q=M/V;for(let $=0;$<V;$++){let le=-($%2)*20;for(;le<M;){let L=34+Math.floor(B()*18),se=Math.floor((B()-.5)*30),K=Math.floor((B()-.5)*10);A.fillStyle=`rgb(${Vn(184+se+K)},${Vn(173+se)},${Vn(158+se-K)})`,A.fillRect(le+2,$*q+2,L-4,q-4),A.fillStyle="rgba(255,250,242,0.16)",A.fillRect(le+3,$*q+2,L-6,2),le+=L}}let re=A.createRadialGradient(M*.5,M*.5,M*.31,M*.5,M*.5,M*.52);re.addColorStop(0,"rgba(244,238,230,0)"),re.addColorStop(.76,"rgba(244,238,230,0.06)"),re.addColorStop(1,"rgba(244,238,230,0.82)"),A.fillStyle=re,A.fillRect(0,0,M,M)},1210,1,1,!0)),p=e(At(256,(A,M)=>{let B=A.createRadialGradient(M*.5,M*.5,M*.26,M*.5,M*.5,M*.49);B.addColorStop(0,"#ffffff"),B.addColorStop(.76,"#ffffff"),B.addColorStop(.92,"#777777"),B.addColorStop(1,"#000000"),A.fillStyle=B,A.fillRect(0,0,M,M)},1211,1,1,!1)),b=e(At(256,(A,M)=>{A.fillStyle="#E6D6BC",A.fillRect(0,0,M,M);let B=M/2,V=M/2;A.strokeStyle="rgba(130,104,76,0.32)",A.lineWidth=2;for(let q of[34,62,92,118])A.beginPath(),A.arc(B,V,q,0,Math.PI*2),A.stroke();for(let q=0;q<16;q++){let re=q/16*Math.PI*2;A.beginPath(),A.moveTo(B+Math.cos(re)*34,V+Math.sin(re)*34),A.lineTo(B+Math.cos(re)*124,V+Math.sin(re)*124),A.stroke()}},1301,1,1,!0)),v=e(At(128,(A,M,B)=>{A.fillStyle="#E5DAC8",A.fillRect(0,0,M,M);let V=8,q=M/V,re=M/4;for(let $=0;$<V;$++){let le=$%2*(re*.5);for(let L=-1;L<5;L++){let se=Math.floor(B()*24-12);A.fillStyle=`rgb(${156+se},${76+Math.floor(se*.5)},${59+Math.floor(se*.4)})`,A.fillRect(L*re+le+2,$*q+2,re-4,q-4)}}},1401,1,1,!0)),g=e(At(128,(A,M)=>{let B=A.createRadialGradient(M/2,M/2,4,M/2,M/2,M*.48);B.addColorStop(0,"rgba(26,18,14,0.68)"),B.addColorStop(.52,"rgba(34,25,19,0.32)"),B.addColorStop(1,"rgba(34,25,19,0)"),A.fillStyle=B,A.fillRect(0,0,M,M)},1501,1,1,!0)),w=e(At(64,(A,M)=>{let B=A.createRadialGradient(M/2,M/2,1,M/2,M/2,M*.5);B.addColorStop(0,"rgba(255,244,204,0.92)"),B.addColorStop(.32,"rgba(255,196,102,0.45)"),B.addColorStop(.7,"rgba(255,160,72,0.12)"),B.addColorStop(1,"rgba(255,160,72,0)"),A.fillStyle=B,A.fillRect(0,0,M,M)},1601,1,1,!0)),S=e(At(128,(A,M)=>{A.fillStyle="#E8D5B5",A.fillRect(0,0,M,M),A.strokeStyle="#6C4830",A.lineWidth=8,A.strokeRect(6,6,M-12,M-12),A.fillStyle="#9E4A3B",A.beginPath(),A.arc(M/2,M/2,24,0,Math.PI*2),A.fill(),A.fillStyle="#FAF6F0",A.beginPath(),A.arc(M/2,M/2-2,10,0,Math.PI*2),A.fill()},1701,1,1,!0)),T=e(At(256,(A,M,B)=>{A.fillStyle="#5D3E28",A.fillRect(0,0,M,M);let V=8,q=8,re=M/V,$=M/q;for(let le=0;le<V;le++){let L=le%2*($*.5);for(let se=-1;se<=q;se++){let K=se*$+L,Ee=le*re,pe=Math.floor((B()-.5)*26),Re=Vn(116+pe),Ie=Vn(78+Math.floor(pe*.72)),O=Vn(50+Math.floor(pe*.55));A.fillStyle=`rgb(${Re},${Ie},${O})`,A.beginPath(),A.moveTo(K+1,Ee),A.lineTo(K+$-1,Ee),A.lineTo(K+$-1,Ee+re*.74),A.quadraticCurveTo(K+$*.5,Ee+re*1.1,K+1,Ee+re*.74),A.closePath(),A.fill(),A.strokeStyle="rgba(42,24,14,0.48)",A.lineWidth=1.6,A.stroke()}}},1801,2.2,2,!0)),R=e(At(256,(A,M)=>{A.fillStyle="#484848",A.fillRect(0,0,M,M);let B=8,V=8,q=M/B,re=M/V;for(let $=0;$<B;$++){let le=$%2*(re*.5);for(let L=-1;L<=V;L++){let se=L*re+le,K=$*q,Ee=A.createLinearGradient(0,K,0,K+q);Ee.addColorStop(0,"#606060"),Ee.addColorStop(.8,"#e6e6e6"),Ee.addColorStop(1,"#252525"),A.fillStyle=Ee,A.fillRect(se+1,K,re-2,q-1)}}},1802,2.2,2,!1)),_=e(At(256,(A,M,B)=>{A.fillStyle="#EDE0C8",A.fillRect(0,0,M,M);for(let q=0;q<2400;q++){let re=.03+B()*.05;A.fillStyle=B()>.5?`rgba(148,120,88,${re})`:`rgba(255,250,240,${re})`,A.fillRect(B()*M,B()*M,2,2)}let V=Math.floor(M*.76);A.fillStyle="#A87B51",A.fillRect(0,V,M,M-V),A.strokeStyle="rgba(72,46,24,0.36)",A.lineWidth=2;for(let q=0;q<M;q+=24)A.beginPath(),A.moveTo(q,V),A.lineTo(q,M),A.stroke();A.fillStyle="#6A4428",A.fillRect(0,V-4,M,8)},1901,1,1,!0)),E=e(At(256,(A,M,B)=>{A.fillStyle="#C9BFB0",A.fillRect(0,0,M,M);let V=5,q=M/V;for(let re=0;re<V;re++){let $=re%2*-18;for(;$<M;){let le=34+B()*34,L=Math.floor((B()-.5)*32);A.fillStyle=`rgb(${138+L},${128+Math.floor(L*.9)},${116+Math.floor(L*.8)})`,A.fillRect($+2,re*q+2,le-4,q-4),$+=le}}},2001,2,1,!0)),I=e(At(256,(A,M,B)=>{A.fillStyle="#383838",A.fillRect(0,0,M,M);let V=5,q=M/V;for(let re=0;re<V;re++){let $=re%2*-18;for(;$<M;){let le=34+B()*34,L=Math.floor(175+B()*55);A.fillStyle=`rgb(${L},${L},${L})`,A.fillRect($+3,re*q+3,le-6,q-6),$+=le}}},2002,2,1,!1)),k=e(At(256,(A,M,B)=>{A.fillStyle="#B8895B",A.fillRect(0,0,M,M);let V=10,q=M/V;for(let re=0;re<V;re++){let $=Math.floor((B()-.5)*20),le=re*q,L=A.createLinearGradient(0,le,0,le+q);L.addColorStop(0,`rgb(${Vn(192+$)},${Vn(148+$)},${Vn(102+$)})`),L.addColorStop(.86,`rgb(${Vn(168+$)},${Vn(126+$)},${Vn(82+$)})`),L.addColorStop(1,"rgb(98,66,40)"),A.fillStyle=L,A.fillRect(0,le,M,q);let se=(re*73+31)%(M-32)+16;A.fillStyle="rgba(72,46,24,0.34)",A.fillRect(se,le,2,q)}},2101,1.5,1.5,!0)),F=e(At(256,(A,M)=>{let V=M/10;for(let q=0;q<10;q++){let re=q*V,$=A.createLinearGradient(0,re,0,re+V);$.addColorStop(0,"#9a9a9a"),$.addColorStop(.85,"#efefef"),$.addColorStop(1,"#303030"),A.fillStyle=$,A.fillRect(0,re,M,V)}},2102,1.5,1.5,!1)),C=e(At(256,(A,M,B)=>{A.fillStyle="#E6DDD0",A.fillRect(0,0,M,M);let V=M/2,q=M/2,re=[28,52,76,100,124];for(let $=0;$<re.length-1;$++){let le=re[$],L=re[$+1],se=12+$*4;for(let K=0;K<se;K++){let Ee=K/se*Math.PI*2+$%2*.14,pe=(K+1)/se*Math.PI*2+$%2*.14,Re=Math.floor((B()-.5)*26);A.fillStyle=`rgb(${212+Re},${198+Math.floor(Re*.9)},${178+Math.floor(Re*.8)})`,A.beginPath(),A.arc(V,q,L-1.5,Ee+.015,pe-.015),A.arc(V,q,le+1.5,pe-.015,Ee+.015,!0),A.closePath(),A.fill()}}A.fillStyle="#C9BBA4",A.beginPath(),A.arc(V,q,26,0,Math.PI*2),A.fill()},2201,1,1,!0)),z=e(At(512,(A,M)=>{A.fillStyle="#C99640",A.fillRect(0,0,M,M);let B=8,V=M/B;for(let q=0;q<B;q++){let re=q*V;A.fillStyle="#E8B85B",A.fillRect(re+2,12,V-4,M-24),A.fillStyle="#F5EFEB",A.fillRect(re+8,28,V-16,M-56),A.strokeStyle=q%2===0?"#9E4A3B":"#3D6A53",A.lineWidth=4,A.strokeRect(re+12,34,V-24,M-68),A.fillStyle="#D9A04B",A.beginPath(),A.moveTo(re+V*.5,M*.34),A.lineTo(re+V*.62,M*.5),A.lineTo(re+V*.5,M*.66),A.lineTo(re+V*.38,M*.5),A.closePath(),A.fill()}},2301,1,1,!0)),N=(A,M)=>e(At(256,(B,V)=>{B.fillStyle=A,B.fillRect(0,0,V,V),B.strokeStyle="rgba(20,10,8,0.18)",B.lineWidth=2;for(let q=0;q<V;q+=12)B.beginPath(),B.moveTo(q,0),B.lineTo(q,V),B.stroke();B.strokeStyle=M,B.lineWidth=8,B.strokeRect(10,12,V-20,V-24),B.lineWidth=3,B.strokeRect(20,22,V-40,V-44)},2401,1,1,!0)),j=N("#9E3F32","#E3AC52"),W=N("#2E5943","#E3AC52"),Y=x("left"),Q=x("right"),ee=d("#9E4A3B"),Z=d("#3D6A53"),oe=e(At(256,(A,M)=>{let B=["#9E4A3B","#F5EFEB","#3D6A53","#F5EFEB"],V=M/12;for(let q=0;q<12;q++)A.fillStyle=B[q%B.length],A.fillRect(q*V,0,V,M)},902,1,1,!0)),X={woodDesk:new Ve({map:l,alphaMap:c,transparent:!0,roughness:.86,metalness:.02,bumpMap:n,bumpScale:.012}),bookCover:new Ve({color:3891791,map:s,bumpMap:s,bumpScale:.025,roughness:.9,metalness:.02}),bookSpineGold:new Ve({color:14262347,bumpMap:r,bumpScale:.02,roughness:.3,metalness:.82}),pageEdge:new Ve({map:u,roughness:.92,metalness:0}),paperSnow:new Ve({color:16117739,bumpMap:n,bumpScale:.018,roughness:.93,metalness:0}),pageLinen:new Ve({map:a,bumpMap:n,bumpScale:.016,roughness:.95,metalness:0}),pageTopLeft:new Ve({map:Y,bumpMap:n,bumpScale:.015,roughness:.94}),pageTopRight:new Ve({map:Q,bumpMap:n,bumpScale:.015,roughness:.94}),plazaStone:new Ve({map:b,bumpMap:n,bumpScale:.022,roughness:.9}),brick:new Ve({map:v,bumpMap:n,bumpScale:.032,roughness:.88}),scissorBlue:new Ve({color:3894927,roughness:.42,metalness:.08}),stoneBase:new Ve({color:9339767,bumpMap:n,bumpScale:.03,roughness:.92}),coal:new Ve({color:2500910,roughness:.88,metalness:.12}),kraft:new Ve({map:t,bumpMap:n,bumpScale:.02,roughness:.88,metalness:0}),corrugatedBrown:new Ve({color:11633494,bumpMap:o,bumpScale:.045,roughness:.86,metalness:.02}),cottageWood:new Ve({color:12751716,bumpMap:o,bumpScale:.024,roughness:.85,metalness:.02}),feltGreen:new Ve({color:4024915,bumpMap:s,bumpScale:.032,roughness:.92,metalness:0}),feltGreenLight:new Ve({color:5210984,bumpMap:s,bumpScale:.028,roughness:.9,metalness:0}),crimson:new Ve({color:10373691,bumpMap:s,bumpScale:.026,roughness:.86,metalness:.02}),twilightBlue:new Ve({color:2307142,bumpMap:s,bumpScale:.02,roughness:.72,metalness:.14}),goldFoil:new Ve({color:14920786,bumpMap:r,bumpScale:.022,roughness:.28,metalness:.8,emissive:7029512,emissiveIntensity:.2}),cotton:new Ve({color:16513267,bumpMap:s,bumpScale:.036,roughness:.98,metalness:0}),ice:new Ve({map:h,roughness:.18,metalness:.16,emissive:2247266,emissiveIntensity:.08}),awningRed:new Ve({map:ee,bumpMap:s,bumpScale:.018,roughness:.88,side:gt}),awningGreen:new Ve({map:Z,bumpMap:s,bumpScale:.018,roughness:.88,side:gt}),awningTri:new Ve({map:oe,bumpMap:s,bumpScale:.018,roughness:.88,side:gt}),windowGlow:new Ve({map:f,roughness:.45,emissive:16758860,emissiveMap:f,emissiveIntensity:.5}),lanternBulb:new Ve({color:16770208,emissive:16758850,emissiveIntensity:.8,roughness:.25}),barkDark:new Ve({color:7096368,bumpMap:n,bumpScale:.025,roughness:.9}),metalDark:new Ve({color:3883335,roughness:.42,metalness:.68}),brass:new Ve({color:13211200,roughness:.32,metalness:.78}),contactShadow:new ht({map:g,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,opacity:.86}),marketSign:new Ve({map:S,roughness:.86}),headlampBeam:new ht({color:16769180,transparent:!0,opacity:0,side:gt,depthWrite:!1,blending:Ot}),shingleRoof:new Ve({map:T,bumpMap:R,bumpScale:.055,roughness:.88,metalness:.02}),tudorWall:new Ve({map:_,bumpMap:n,bumpScale:.024,roughness:.9,metalness:0}),stonePlinth:new Ve({map:E,bumpMap:I,bumpScale:.048,roughness:.92,metalness:.02}),woodClapboard:new Ve({map:k,bumpMap:F,bumpScale:.036,roughness:.86,metalness:.02}),plazaTile:new Ve({map:C,bumpMap:n,bumpScale:.026,roughness:.9,metalness:0}),marketCourtyard:new Ve({map:y,alphaMap:p,bumpMap:n,bumpScale:.02,transparent:!0,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),carouselFrieze:new Ve({map:z,bumpMap:r,bumpScale:.018,roughness:.45,metalness:.42}),coachSideRed:new Ve({map:j,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14}),coachSideGreen:new Ve({map:W,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14})},ne=new Ut({color:10373691,transparent:!0,opacity:.78});return{materials:X,softDotMap:m,glowHaloMap:w,foldLineMaterial:ne,attachFoldLines(A,M){if(!A||!A.geometry)return;let B=new Qt(A.geometry,24),V=new Yt(B,ne);V.visible=!1,V.renderOrder=4,A.add(V),M.push(V)},dispose(){i.forEach(A=>A.dispose()),Object.values(X).forEach(A=>A.dispose()),ne.dispose()}}}function Vn(i){return Math.max(0,Math.min(255,i))}var vr=new U;function Kn(i,e,t,n,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;vr.copy(e),vr[n]=0,vr.normalize();let c=.5*r/(r+a),h=1-vr.angleTo(i)/l;return Math.sign(vr[t])===1?h*c:a/(r+a)+c+c*(1-h)}var ol=class extends Qe{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new U,x=.5/s;for(let y=0,p=0;y<h.length;y+=3,p+=2)switch(a.fromArray(h,y),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[y+0]=c.x*Math.sign(a.x)+l.x*o,h[y+1]=c.y*Math.sign(a.y)+l.y*o,h[y+2]=c.z*Math.sign(a.z)+l.z*o,u[y+0]=l.x,u[y+1]=l.y,u[y+2]=l.z,Math.floor(y/f)){case 0:m.set(1,0,0),d[p+0]=Kn(m,l,"z","y",o,n),d[p+1]=1-Kn(m,l,"y","z",o,t);break;case 1:m.set(-1,0,0),d[p+0]=1-Kn(m,l,"z","y",o,n),d[p+1]=1-Kn(m,l,"y","z",o,t);break;case 2:m.set(0,1,0),d[p+0]=1-Kn(m,l,"x","z",o,e),d[p+1]=Kn(m,l,"z","x",o,n);break;case 3:m.set(0,-1,0),d[p+0]=1-Kn(m,l,"x","z",o,e),d[p+1]=1-Kn(m,l,"z","x",o,n);break;case 4:m.set(0,0,1),d[p+0]=1-Kn(m,l,"x","y",o,e),d[p+1]=1-Kn(m,l,"y","x",o,t);break;case 5:m.set(0,0,-1),d[p+0]=Kn(m,l,"x","y",o,e),d[p+1]=1-Kn(m,l,"y","x",o,t);break}}};function Me(i,e,t,n=.04,s=2){let o=Math.min(i,e,t)*.42,r=Math.max(.002,Math.min(n,o));return new ol(i,e,t,s,r)}var Po=7.6,di=10.2,Jn=.28,Qn=.14,zi=.16;function Wf(i,e){let t=i.materials,n=new Ce;n.name="craft-desk";let s=new P(Me(46,.56,20.4,.12,2),t.woodDesk);s.position.set(0,-.7,1.45),s.receiveShadow=!0,n.add(s),V_(n,t,-8.95,-.4,2.55,.56),Yh(n,t,-8.75,-.27,-1.65,14262347,.38),Yh(n,t,-9.05,-.27,-2.55,4024915,.18),Yh(n,t,-8.65,-.27,-.85,10373691,.52),W_(n,t,-8.85,-.39,.55,.42),X_(n,t,8.85,-.31,2.75,-.58),Y_(n,t,8.95,.36,-2.15),q_(n,t);let o=new Ce;o.name="layer-book-casing";let r=Vf(t,"right",e);o.add(r);let a=new Ce;a.name="right-page-surface",a.position.set(0,0,0),o.add(a);let l=new Ce;l.name="left-page-hinge",l.position.set(0,zi,0);let c=new Ce;c.position.set(0,-zi,0);let h=Vf(t,"left",e);c.add(h),l.add(c);let u=new Ce;u.name="left-page-surface",u.position.set(0,-zi,0),l.add(u),o.add(l);let d=new Ce,f=new P(new Qe(.52,.14,di+.62),t.bookCover);f.position.set(0,-Jn-Qn*.5,0),f.receiveShadow=!0,f.castShadow=!0,d.add(f);for(let v of[-3.4,-1.1,1.1,3.4]){let g=new P(new Qe(.54,.15,.15),t.bookSpineGold);g.position.set(0,-Jn-Qn*.5,v),d.add(g)}let m=new P(new Qe(Qn,zi*2+Jn*2+Qn,di+.62),t.bookCover);m.position.set(-.08,zi,0),m.visible=!1,d.add(m),o.add(d);let x=new Ce;x.name="spine-vfold-center",x.position.set(0,zi,0),o.add(x);let y=new P(new Et(.18,di-.12),t.kraft);y.rotation.x=-Math.PI/2,y.position.set(0,.002,0),y.receiveShadow=!0,o.add(y);let p=new P(new Qe(.24,.016,1.38),t.crimson);p.position.set(.02,-.26,di*.5+.56),p.rotation.x=.16,p.castShadow=!0,o.add(p);function b(v){let g=zf(v);return l.rotation.z=g.leftHingeRotZ,x.rotation.z=g.spineCenterRotZ,o.position.x=g.bookShiftX,m.visible=v<75,m.position.x=v<15?0:-.14,g}return{deskGroup:n,bookRoot:o,rightPageSurface:a,leftPageSurface:u,spineCenterGroup:x,leftHinge:l,updateOpenAngle:b}}function Vf(i,e,t){let n=new Ce,s=e==="right"?1:-1,o=Po+.36,r=di+.6,a=s*(o*.5+.04),l=new P(Me(o,Qn,r,.055,2),i.bookCover);l.position.set(a,-Jn-Qn*.5,0),l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=new P(Me(o+.03,.032,r+.03,.014,2),i.bookSpineGold);if(c.position.set(a,-Jn-.014,0),n.add(c),e==="left"){let x=new P(new Qe(o-1.15,.024,r-1.35),i.bookSpineGold);x.position.set(a,-Jn-Qn-.008,0),n.add(x);let y=new P(new Qe(o-1.38,.03,r-1.58),i.bookCover);y.position.set(a,-Jn-Qn-.01,0),n.add(y);let p=new P(new Fe(1.05,1.05,.036,28),i.bookSpineGold);p.position.set(a,-Jn-Qn-.014,-.35),n.add(p);let b=new P(new Fe(.84,.84,.04,24),i.crimson);b.position.set(a,-Jn-Qn-.015,-.35),n.add(b)}for(let x of[-1,1]){let y=new P(Me(.68,Qn+.025,.68,.04,2),i.bookSpineGold);y.position.set(s*(o-.24),-Jn-Qn*.5,x*(r*.5-.26)),n.add(y)}let h=e==="left"?i.pageTopLeft:i.pageTopRight,u=[i.pageEdge,i.pageEdge,h,i.pageLinen,i.pageEdge,i.pageEdge],d=Po-.08,f=new P(new Qe(d,Jn,di),u);f.position.set(s*(d*.5+.08),-Jn*.5,0),f.castShadow=!0,f.receiveShadow=!0,n.add(f);for(let x of[.05,.11]){let y=new P(new Qe(d-x*.9,.028,di-x*.5),i.paperSnow);y.position.set(s*(d*.5+.08),-x*1.4,0),y.receiveShadow=!0,n.add(y)}let m=new Yt(new Qt(f.geometry,30),new Ut({color:10373691,transparent:!0,opacity:.55}));return m.visible=!1,f.add(m),t.push(m),n}function V_(i,e,t,n,s,o){let r=new Ce;r.position.set(t,n,s),r.rotation.y=o;let a=new Qe(.16,.04,2.45),l=new P(a,e.metalDark);l.position.set(.08,.02,.65),l.rotation.y=-.13,l.castShadow=!0;let c=new P(a,e.metalDark);c.position.set(-.08,.055,.65),c.rotation.y=.13,c.castShadow=!0;let h=new jt(.38,.095,10,22),u=new P(h,e.scissorBlue);u.rotation.x=Math.PI/2,u.scale.set(1,1.18,1),u.position.set(-.36,.075,-.82),u.castShadow=!0;let d=new P(h,e.scissorBlue);d.rotation.x=Math.PI/2,d.scale.set(1,1.18,1),d.position.set(.36,.075,-.82),d.castShadow=!0;let f=new P(new Fe(.085,.085,.11,12),e.brass);f.position.set(0,.05,.12),r.add(l,c,u,d,f),i.add(r)}function W_(i,e,t,n,s,o){let r=new Ce;r.position.set(t,n,s),r.rotation.y=o;for(let l=0;l<3;l++){let c=new P(new Qe(1.05,.024,.11),e.paperSnow);c.rotation.y=l*Math.PI/3,c.castShadow=!0,c.receiveShadow=!0,r.add(c)}let a=new P(new Fe(.18,.18,.026,6),e.paperSnow);r.add(a),i.add(r)}function Yh(i,e,t,n,s,o,r){let a=new Ce;a.position.set(t,n,s),a.rotation.set(0,r,Math.PI/2);let l=new Ve({color:o,roughness:.72}),c=new P(new Fe(.15,.15,2.05,12),l);c.castShadow=!0;let h=new P(new Tt(.15,.38,12),l);h.position.y=1.21;let u=new P(new Fe(.158,.158,1.25,12),e.kraft);a.add(c,h,u),i.add(a)}function X_(i,e,t,n,s,o){let r=new Ce;r.position.set(t,n,s),r.rotation.set(0,o,Math.PI/2);let a=new P(new Fe(.12,.12,3,6),e.kraft);a.castShadow=!0;let l=new P(new Tt(.12,.38,8),e.cottageWood);l.position.y=1.69;let c=new P(new Tt(.04,.14,8),e.metalDark);c.position.y=1.82;let h=new P(new Fe(.125,.125,.22,10),e.brass);h.position.y=-1.52;let u=new P(new Fe(.12,.12,.22,10),e.crimson);u.position.y=-1.72,r.add(a,l,c,h,u),i.add(r)}function Y_(i,e,t,n,s){let o=new Ce;o.position.set(t,n,s);let r=new P(new et(.76,18,14),e.cotton);r.castShadow=!0,r.receiveShadow=!0,o.add(r);let a=new jt(.77,.048,8,28);for(let h=0;h<6;h++){let u=new P(a,h%2===0?e.paperSnow:e.cotton);u.rotation.set(h*.72,h*.58,.35+h*.18),o.add(u)}let l=new Nn([new U(.4,-.5,.45),new U(.95,-.68,.85),new U(1.3,-.72,1.28),new U(1.05,-.72,1.82)]),c=new P(new Mo(l,18,.036,6,!1),e.paperSnow);o.add(c),i.add(o)}function q_(i,e){let t=[{x:9,z:.4,w:2.15,d:1.65,r:.25,mat:e.kraft},{x:9.6,z:1.45,w:1.45,d:1.08,r:-.38,mat:e.paperSnow},{x:-9.1,z:1.35,w:1.65,d:1.2,r:-.26,mat:e.kraft},{x:-9.4,z:-.35,w:1.15,d:.85,r:.48,mat:e.paperSnow},{x:2.1,z:6.1,w:1.45,d:.88,r:.18,mat:e.kraft}];for(let n of t){let s=new P(new Qe(n.w,.032,n.d),n.mat);s.position.set(n.x,-.4,n.z),s.rotation.y=n.r,s.receiveShadow=!0,s.castShadow=!0,i.add(s)}}function Xf(i){let e='<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="\u7EB8\u827A\u63D2\u753B">',t="</svg>";switch(i){case"tree":return`${e}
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
      ${t}`}}var wn=[{id:"tree",code:"01",name:"\u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811",shortName:"\u5723\u8BDE\u6811",category:"\u4E2D\u5FC3\u5730\u6807 \xB7 \u97F3\u4E50\u76D2",hotspotPos:[0,5.2,-.3],target:[0,2.2,-.3],cameraPos:[4.8,4.9,7.6],story:"\u8DE8\u5750\u4E8E\u7CBE\u88C5\u7ACB\u4F53\u4E66\u4E2D\u592E\u4E66\u810A\u4E0A\uFF0C\u7531 7 \u5C42\u624B\u98CE\u7434\u5361\u7EB8\u5C42\u53E0\u6491\u8D77\u3002\u7FFB\u5F00\u4E66\u9875\u65F6\u8936\u76B1\u5982\u7434\u98CE\u7BB1\u822C\u8212\u5C55\uFF0C\u9876\u7AEF\u70EB\u91D1\u4E94\u89D2\u661F\u968F\u516B\u97F3\u76D2\u65CB\u5F8B\u8F7B\u8F7B\u65CB\u8F6C\uFF0C\u6811\u4E0B\u6446\u6EE1\u624B\u5DE5\u624E\u5E26\u7684\u7EB8\u793C\u76D2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u653E\u5C04\u624B\u98CE\u7434\u94F0\u94FE \xB7 \u70EB\u91D1\u661F\u9970 \xB7 \u547C\u5438\u706F\u4E32",actionLabel:"\u594F\u54CD\u516B\u97F3\u76D2\u5E76\u65CB\u8F6C",actionKind:"tree-music",audioPos:[0,2,-.3],audioHint:"\u516B\u97F3\u76D2\u5723\u8BDE\u65CB\u5F8B \xB7 \u53D1\u6761\u8F7B\u54CD"},{id:"train",code:"02",name:"\u84B8\u6C7D\u7EB8\u677F\u5C0F\u706B\u8F66",shortName:"\u5C0F\u706B\u8F66",category:"\u52A8\u6001\u673A\u68B0 \xB7 \u8F68\u9053",hotspotPos:[-2,1.35,3.95],target:[-.8,.75,2.8],cameraPos:[-6.8,3.8,8.6],story:"\u91C7\u7528\u7EA2\u7EFF\u53CC\u8272\u74E6\u695E\u5361\u7EB8\u62FC\u642D\u800C\u6210\uFF0C\u914D\u5907\u8F66\u5934\u6696\u5149\u63A2\u7167\u706F\u3001\u5F80\u590D\u8054\u52A8\u9A71\u52A8\u8FDE\u6746\u4E0E\u4E24\u8282\u4EAE\u7A97\u5BA2\u8F66\u53A2\u3002\u6CBF\u7740\u4E66\u9875\u4E0A\u7684\u6298\u75D5\u6728\u8F68\u7F13\u7F13\u7A7F\u884C\uFF0C\u70DF\u56F1\u5410\u51FA\u84EC\u677E\u7684\u68C9\u82B1\u7EB8\u70DF\u56E2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u95ED\u5408\u6837\u6761\u6298\u75D5\u8F68\u9053 \xB7 \u8FDE\u6746\u8F66\u8F6E \xB7 \u68C9\u82B1\u84B8\u6C7D",actionLabel:"\u62C9\u54CD\u84B8\u6C7D\u6C7D\u7B1B",actionKind:"train-whistle",audioPos:[-2,.8,3.8],audioHint:"\u84B8\u6C7D\u8282\u594F \xB7 \u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B"},{id:"cottage",code:"03",name:"\u7EB8\u96D5\u6696\u5FC3\u5C0F\u5C4B",shortName:"\u6696\u5FC3\u5C0F\u5C4B",category:"\u5EFA\u7B51\u4EA4\u4E92 \xB7 \u7FFB\u9876",hotspotPos:[4.48,2.25,-3.85],target:[4.2,.72,-3.85],cameraPos:[6.4,7.6,1.9],story:"\u56DB\u680B\u8986\u7740\u8C61\u7259\u96EA\u6BE1\u7684\u6696\u6728\u8272\u5C0F\u5C4B\u73AF\u62B1\u5723\u8BDE\u5E7F\u573A\u300203 \u53F7\u4E3B\u5C4B\u91C7\u7528\u53CC\u9762\u94F0\u94FE\u5C4B\u9876\u8BBE\u8BA1\u2014\u2014\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5373\u53EF\u6380\u5F00\u539A\u96EA\u5C4B\u9876\uFF0C\u7AA5\u89C1\u5C4B\u5185\u6E29\u6696\u8DF3\u52A8\u7684\u5FAE\u7F29\u58C1\u7089\u3001\u6276\u624B\u6905\u4E0E\u5723\u8BDE\u889C\u3002",craftNote:"\u5DE5\u827A\uFF1A\u53CC\u6298\u75D5\u7FFB\u76D6\u5C4B\u9876 \xB7 \u900F\u5149\u7A97\u819C \xB7 \u5FAE\u7F29\u58C1\u7089",actionLabel:"\u7FFB\u5F00/\u5408\u4E0A\u5C0F\u5C4B\u5C4B\u9876",actionKind:"cottage-roof",audioPos:[4.6,1.1,-1.75],audioHint:"\u6696\u7089\u67F4\u706B\u8F7B\u7206 \xB7 \u5BA4\u5185\u4F4E\u8BED"},{id:"market",code:"04",name:"\u7F8A\u6BDB\u6BE1\u51AC\u65E5\u5E02\u96C6",shortName:"\u51AC\u65E5\u5E02\u96C6",category:"\u7FA4\u843D\u7EC6\u8282 \xB7 \u644A\u4F4D",hotspotPos:[3.25,2.1,2.25],target:[3.25,.85,2.25],cameraPos:[7.4,4.2,7.6],story:"\u56DB\u5EA7\u7EA2\u767D\u4E0E\u68EE\u6797\u7EFF\u6761\u7EB9\u906E\u9633\u7BF7\u644A\u4F4D\u9519\u843D\u6392\u5F00\uFF0C\u7BF7\u9876\u8986\u96EA\u5E76\u914D\u5706\u5F27\u6CE2\u6D6A\u5782\u8FB9\u4E0E\u5F69\u8272\u4E09\u89D2\u7EB8\u65D7\u4E32\u3002\u67DC\u53F0\u4E0A\u6446\u7740\u70ED\u53EF\u53EF\u676F\u4E0E\u8774\u8776\u7ED3\u793C\u76D2\uFF0C\u6234\u7740\u7ED2\u7403\u6BDB\u7EBF\u5E3D\u7684\u7F8A\u6BDB\u6BE1\u6751\u6C11\u6B63\u51D1\u5728\u706F\u5F71\u4E0B\u4E92\u9053\u8282\u65E5\u795D\u798F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u538B\u5236\u7F8A\u6BDB\u6BE1\u6CE2\u6D6A\u7BF7\u5E03 \xB7 \u5F69\u65D7\u4E32 \xB7 \u67DC\u53F0\u5FAE\u7F29\u9053\u5177",actionLabel:"\u70B9\u4EAE\u5E02\u96C6\u4E32\u706F\u4E0E\u94C3\u58F0",actionKind:"market-cheer",audioPos:[3.05,.9,2.05],audioHint:"\u5E02\u96C6\u94DC\u94C3 \xB7 \u6E29\u6696\u8282\u65E5\u55A7\u56A3"},{id:"pond",code:"05",name:"\u51B0\u5C01\u6E9C\u51B0\u573A",shortName:"\u6E9C\u51B0\u573A",category:"\u666F\u89C2\u5207\u9762 \xB7 \u8F68\u8FF9",hotspotPos:[-3.05,1.4,2.05],target:[-3.05,.45,2.05],cameraPos:[-7.2,4.8,7.8],story:"\u4ECE\u5DE6\u4E66\u9875\u526A\u88C1\u51FA\u7684\u6709\u673A\u80BE\u5F62\u53CC\u5C42\u53E0\u7EB8\u51B0\u6E56\uFF0C\u56DB\u5468\u73AF\u7ED5\u6728\u6805\u680F\u3001\u957F\u6905\u4E0E\u590D\u53E4\u6696\u5149\u8DEF\u706F\u3002\u4E09\u4F4D\u6BDB\u6BE1\u6ED1\u51B0\u5C0F\u4EBA\u4EA4\u66FF\u8E6C\u51B0\u3001\u8212\u5C55\u53CC\u81C2\uFF0C\u6CBF\u76F8\u4F4D\u9519\u5F00\u7684\u82B1\u6837\u8F68\u8FF9\u8F7B\u76C8\u6ED1\u884C\u4E14\u6C38\u4E0D\u76F8\u649E\u3002",craftNote:"\u5DE5\u827A\uFF1A\u80BE\u5F62\u53CC\u5C42\u96EA\u5CB8 \xB7 \u53C2\u6570\u5316\u65E0\u78B0\u649E\u8F68\u8FF9 \xB7 \u590D\u53E4\u8DEF\u706F",actionLabel:"\u82B1\u6837\u6ED1\u51B0\u65CB\u8F6C\u52A0\u901F",actionKind:"pond-twirl",audioPos:[-3.05,.5,2.05],audioHint:"\u51B0\u5200\u5212\u51B0 \xB7 \u8F7B\u76C8\u98CE\u94C3\u58F0"},{id:"carousel",code:"06",name:"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66",shortName:"\u6728\u9A6C\u98CE\u8F66",category:"\u52A8\u529B\u5B66 \xB7 \u53CC\u673A\u5173",hotspotPos:[-4.15,2.1,-4.08],target:[-4.15,.9,-4.08],cameraPos:[-8.2,4.6,2.8],story:"\u5E7F\u573A\u897F\u4FA7\u77D7\u7ACB\u7740\u516B\u89D2\u6761\u7EB9\u9876\u68DA\u7684\u7EB8\u827A\u65CB\u8F6C\u6728\u9A6C\uFF0C\u516D\u5339\u5C0F\u9A6C\u968F\u4E50\u5F8B\u4E0A\u4E0B\u8D77\u4F0F\uFF1B\u4E1C\u540E\u65B9\u96EA\u4E18\u4E0A\u7684\u56DB\u53F6\u6728\u683C\u98CE\u8F66\u501F\u7740\u51AC\u65E5\u5FAE\u98CE\u7F13\u7F13\u8F6C\u52A8\uFF0C\u5171\u540C\u6784\u6210\u7ACB\u4F53\u4E66\u7684\u7AE5\u8BDD\u673A\u68B0\u5FC3\u810F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u5206\u5C42\u5706\u9525\u4F1E\u9876 \xB7 \u66F2\u67C4\u4E0A\u4E0B\u8D77\u4F0F \xB7 \u56DB\u53F6\u98CE\u8F6E",actionLabel:"\u5F00\u542F\u6728\u9A6C\u534E\u5C14\u5179\u52A0\u901F",actionKind:"carousel-boost",audioPos:[-3.9,1.2,-1.65],audioHint:"\u6E38\u56ED\u98CE\u7434 \xB7 \u9F7F\u8F6E\u8F7B\u8F6C\u58F0"}],gn=[{id:"book",name:"01 \xB7 \u7CBE\u88C5\u4E66\u58F3\u4E0E\u4E66\u810A",offsetY:0,labelPos:[3.2,.2,3.8]},{id:"terrain",name:"02 \xB7 \u6298\u75D5\u5730\u5F62\u4E0E\u51B0\u6E56\u5207\u5C42",offsetY:.95,labelPos:[-3.8,1.2,2]},{id:"arch",name:"03 \xB7 \u5C0F\u5C4B\u3001\u5E02\u96C6\u4E0E\u56F4\u680F\u7FA4",offsetY:2.1,labelPos:[3.8,2.5,-.8]},{id:"tree",name:"04 \xB7 \u4E2D\u5FC3\u624B\u98CE\u7434\u5723\u8BDE\u6811",offsetY:3.4,labelPos:[0,5.2,-.3]},{id:"kinetic",name:"05 \xB7 \u5C0F\u706B\u8F66\u4E0E\u6ED1\u51B0\u4EBA",offsetY:4.5,labelPos:[-3.4,4.8,2.4]},{id:"fx",name:"06 \xB7 \u98D8\u96EA\u7C92\u5B50\u4E0E\u5149\u6655\u5C42",offsetY:5.6,labelPos:[2.4,5.9,0]}];function ei(i,e,t,n,s=.008,o){let r=new P(new Et(t,n),e.contactShadow);r.rotation.x=-Math.PI*.5,r.position.y=s,r.renderOrder=1,o&&o(r),i.add(r)}function Er(i){let e=new Ce;for(let t of[-.06,.06]){let n=new P(Me(.68,.042,.095,.015,2),i.woodClapboard);n.position.set(0,.16,t),n.castShadow=!0,e.add(n)}for(let t of[.25,.34]){let n=new P(Me(.68,.055,.036,.014,2),i.woodClapboard);n.position.set(0,t,-.1),n.rotation.x=-.14,e.add(n)}for(let t of[-.28,.28]){let n=new P(Me(.052,.18,.22,.016,2),i.barkDark);n.position.set(t,.09,0);let s=new P(Me(.048,.038,.22,.014,2),i.barkDark);s.position.set(t,.24,0);let o=new P(Me(.044,.24,.044,.014,2),i.barkDark);o.position.set(t,.26,-.1),o.rotation.x=-.14,e.add(n,s,o)}return e}function rl(i,e,t){let n=new Ce,s=new P(new Fe(.072,.105,.14,6),i.metalDark);s.position.y=.07;let o=new P(new Fe(.052,.068,.08,6),i.metalDark);o.position.y=.17;let r=new P(new Fe(.028,.04,.88,6),i.metalDark);r.position.y=.62,r.castShadow=!0;let a=new P(new Fe(.115,.06,.05,6),i.metalDark);a.position.y=1.05;let l=i.lanternBulb.clone();e.push({mat:l,day:.22,night:2.6});let c=new P(new Fe(.1,.078,.18,6),l);c.position.y=1.16;for(let d=0;d<6;d++){let f=d/6*Math.PI*2,m=new P(new Qe(.012,.2,.012),i.metalDark);m.position.set(Math.cos(f)*.095,1.16,Math.sin(f)*.095),n.add(m)}let h=new P(new Tt(.155,.12,6),i.metalDark);h.position.y=1.3;let u=new P(new et(.024,6,6),i.brass);return u.position.y=1.38,n.add(s,o,r,a,c,h,u),n}function qh(i,e,t){let n=new Ce,s=new Ve({color:e,roughness:.92}),o=new P(Me(.052,.16,.058,.016,1),i.twilightBlue);o.position.set(-.045,.08,0);let r=new P(Me(.052,.16,.058,.016,1),i.twilightBlue);if(r.position.set(.045,.08,0),t){let y=new Qe(.016,.024,.16),p=new P(y,i.paperSnow);p.position.set(0,-.08,.025);let b=p.clone();o.add(p),r.add(b)}let a=new P(new Tt(.125,.34,10),s);a.position.y=.28,a.castShadow=!0;let l=new P(Me(.048,.2,.048,.016,1),s);l.position.set(-.13,.32,0),l.rotation.z=t?.65:.3;let c=new P(Me(.048,.2,.048,.016,1),s);c.position.set(.13,.32,0),c.rotation.z=t?-.65:-.3;let h=new P(new et(.09,10,10),i.kraft);h.position.y=.51,h.castShadow=!0;let u=new P(new Tt(.1,.15,10),s);u.position.y=.62;let d=new P(new jt(.092,.018,6,10),i.cotton);d.rotation.x=Math.PI*.5,d.position.y=.56;let f=new P(new et(.036,6,6),i.cotton);f.position.y=.7;let m=new P(new jt(.082,.024,6,12),i.cotton);m.rotation.x=Math.PI*.5,m.position.y=.44;let x=new P(Me(.04,.16,.022,.008,1),i.cotton);return x.position.set(.06,.37,-.08),x.rotation.x=.25,n.add(o,r,a,l,c,h,u,d,f,m,x),{root:n,legL:o,legR:r,armL:l,armR:c}}function ls(i,e,t,n){let s=t*2,o=[],r=[0,e*.5,0],a=-e*.5,l=[];for(let h=0;h<s;h++){let u=h/s*Math.PI*2,d=h%2===0?i:i*n,f=a+(h%2===0?-.055:.075);l.push([Math.cos(u)*d,f,Math.sin(u)*d])}for(let h=0;h<s;h++){let u=l[h],d=l[(h+1)%s];o.push(...r,...d,...u),o.push(0,a+.05,0,...u,...d)}let c=new tt;return c.setAttribute("position",new at(o,3)),c.computeVertexNormals(),c}function Yf(i,e,t){let n=new ts;for(let o=0;o<10;o++){let r=o*Math.PI/5+Math.PI/2,a=o%2===0?i:e,l=Math.cos(r)*a,c=Math.sin(r)*a;o===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();let s=new ns(n,{depth:t,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});return s.center(),s}function qf(i,e,t,n,s,o,r,a,l,c){let h=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],u=null,d=null,f=null,m=null;return h.forEach((x,y)=>{let p=new Ce;p.position.set(x.x,.16,x.z),p.rotation.y=x.rot,p.scale.setScalar(x.scale),l(p,x.interactive?"cottage-03":`cottage-${y}`,"cottage",["terrain"],.06),ei(p,t,2.35,1.98,.01,c);let b=1.72,v=1.06,g=1.36,w=.18,S=new P(Me(b+.16,.2,g+.16,.045,2),t.stonePlinth);S.position.y=.1,S.castShadow=!0,S.receiveShadow=!0,p.add(S);let T=new P(Me(.56,.075,.22,.02,2),t.stonePlinth);T.position.set(0,.038,g*.5+.13);let R=new P(Me(.5,.09,.16,.022,2),t.stonePlinth);if(R.position.set(0,.11,g*.5+.08),p.add(T,R),x.interactive){let ge=new P(Me(b,v,.11,.03,2),t.tudorWall);ge.position.set(0,w+v*.5,g*.5-.11*.5);let Ae=new P(Me(b,v,.11,.03,2),t.tudorWall);Ae.position.set(0,w+v*.5,-g*.5+.11*.5);let fe=new P(Me(.11,v,g-.11*2,.03,2),t.tudorWall);fe.position.set(-b*.5+.11*.5,w+v*.5,0);let Te=new P(Me(.11,v,g-.11*2,.03,2),t.tudorWall);Te.position.set(b*.5-.11*.5,w+v*.5,0);let Le=new P(Me(b-.1,.055,g-.1,.018,2),t.woodClapboard);Le.position.set(0,w+.028,0),[ge,Ae,fe,Te,Le].forEach(ct=>{ct.castShadow=!0,ct.receiveShadow=!0,p.add(ct)});let ke=new P(new Qe(b-.24,.28,.02),t.woodClapboard);ke.position.set(0,w+.18,-g*.5+.115),p.add(ke);let Ne=new P(new Fe(.46,.46,.02,20),t.crimson);Ne.position.set(.06,w+.065,.12);let We=new P(new Fe(.36,.36,.024,20),t.kraft);We.position.set(.06,w+.067,.12);let Pe=new P(new Fe(.24,.24,.028,20),t.feltGreen);Pe.position.set(.06,w+.069,.12),p.add(Ne,We,Pe);let it=new P(Me(.56,.62,.26,.036,2),t.brick);it.position.set(-.22,w+.33,-g*.5+.23);let G=new P(Me(.68,.075,.32,.024,2),t.barkDark);G.position.set(-.22,w+.66,-g*.5+.24);for(let ct of[-.18,0,.18]){let Pt=new P(Me(.068,.13,.044,.018,2),t.crimson);Pt.position.set(-.22+ct,w+.55,-g*.5+.38);let kt=new P(Me(.082,.036,.052,.012,2),t.cotton);kt.position.set(-.22+ct,w+.61,-g*.5+.38),p.add(Pt,kt)}for(let ct of[-.24,.24]){let Pt=new P(new Fe(.024,.024,.11,8),t.paperSnow);Pt.position.set(-.22+ct,w+.74,-g*.5+.24);let kt=new P(new et(.02,6,6),t.lanternBulb);kt.position.set(-.22+ct,w+.81,-g*.5+.24),p.add(Pt,kt)}let de=new P(Me(.3,.24,.08,.025,2),new ht({color:3086350}));de.position.set(-.22,w+.18,-g*.5+.34);let te=new P(new Fe(.036,.036,.22,6),t.barkDark);te.rotation.z=Math.PI*.5,te.position.set(-.22,w+.12,-g*.5+.37),f=new P(new Tt(.11,.26,6),new ht({color:16747563})),f.position.set(-.22,w+.22,-g*.5+.37),m=new P(new Tt(.065,.18,6),new ht({color:16770168})),m.position.set(-.22,w+.2,-g*.5+.38),d=new fn(16751421,.8,4,1.5),d.position.set(-.1,w+.56,0),p.add(it,G,de,te,f,m,d);let me=(ct,Pt,kt,xn,Mi,Hs,Oe)=>{let It=new Ce;It.position.set(ct,Pt,kt),It.rotation.y=xn;let D=new P(Me(Mi,Hs,.03,.008,1),t.goldFoil),ie=new P(new Et(Mi-.06,Hs-.06),Oe);ie.position.z=.017,It.add(D,ie),p.add(It)};me(-.22,w+.87,-g*.5+.125,0,.32,.22,t.ice),me(b*.5-.125,w+.72,-.26,-Math.PI*.5,.22,.18,t.kraft),me(b*.5-.125,w+.74,.04,-Math.PI*.5,.2,.22,t.feltGreenLight),me(b*.5-.125,w+.54,.28,-Math.PI*.5,.22,.16,t.crimson);let He=new Ce;He.position.set(.5,w+.06,-.34);let Be=new P(new Fe(.035,.045,.12,6),t.barkDark);Be.position.y=.06;let Ke=new P(new Tt(.18,.26,7),t.feltGreen);Ke.position.y=.22;let xt=new P(new Tt(.13,.24,7),t.feltGreenLight);xt.position.y=.38;let Ct=new P(new ka(.04,0),t.goldFoil);Ct.position.y=.53,He.add(Be,Ke,xt,Ct);for(let ct=0;ct<4;ct++){let Pt=ct/4*Math.PI*2,kt=new P(new et(.022,6,6),ct%2===0?t.lanternBulb:t.crimson);kt.position.set(Math.cos(Pt)*.11,.26+ct%2*.08,Math.sin(Pt)*.11),He.add(kt)}p.add(He);let pt=new Ce,lt=new P(Me(.32,.16,.28,.05,2),t.crimson);lt.position.y=.08;let en=new P(Me(.32,.3,.09,.042,2),t.crimson);en.position.set(0,.24,-.09);let an=new P(Me(.16,.12,.055,.025,2),t.kraft);an.position.set(0,.2,-.02),an.rotation.x=-.25;for(let ct of[-.155,.155]){let Pt=new P(Me(.068,.19,.26,.028,2),t.crimson);Pt.position.set(ct,.15,0),pt.add(Pt)}pt.add(lt,en,an),pt.position.set(.46,w+.06,.16),pt.rotation.y=-.85,p.add(pt);let yn=new P(new Fe(.18,.15,.2,12),t.barkDark);yn.position.set(.04,w+.16,.14);let he=new P(new Fe(.075,.065,.02,10),t.paperSnow);he.position.set(.02,w+.27,.12);let De=new P(new Fe(.036,.03,.065,8),t.crimson);De.position.set(.12,w+.29,.17);let Ye=new P(new Fe(.036,.03,.065,8),t.paperSnow);Ye.position.set(-.04,w+.29,.21),p.add(yn,he,De,Ye);for(let ct=-3;ct<=3;ct++){let Pt=new P(new et(.026,6,6),t.lanternBulb);Pt.position.set(ct*.21,w+.96-Math.cos(ct*.45)*.04,-g*.5+.14),p.add(Pt)}let ut=new Yt(new Qt(new Qe(b,v,g),24),new Ut({color:10373691,transparent:!0,opacity:.72}));ut.position.y=w+v*.5,ut.visible=!1,p.add(ut),n.push(ut)}else{let ue=new P(Me(b,v,g,.055,2),t.tudorWall);ue.position.y=w+v*.5,ue.castShadow=!0,ue.receiveShadow=!0,p.add(ue);let ge=new Yt(new Qt(new Qe(b,v,g),24),new Ut({color:10373691,transparent:!0,opacity:.58}));ge.position.y=w+v*.5,ge.visible=!1,p.add(ge),n.push(ge)}for(let ue of[-b*.5,b*.5])for(let ge of[-g*.5,g*.5]){let Ae=new P(Me(.105,v+.04,.105,.024,2),t.barkDark);Ae.position.set(ue,w+v*.5,ge),p.add(Ae)}let _=new P(Me(b+.06,.072,.08,.02,2),t.barkDark);_.position.set(0,w+v-.04,g*.5+.01);let E=_.clone();E.position.z=-g*.5-.01;let I=new P(Me(b+.07,.055,g+.07,.018,2),t.barkDark);I.position.set(0,w+.028,0),p.add(_,E,I);for(let ue of[-1,1]){let ge=new P(Me(.05,v,.06,.014,1),t.barkDark);ge.position.set(ue*(b*.5+.015),w+v*.5,0),p.add(ge);for(let Ae of[-.46,.46]){let fe=new P(Me(.048,.86,.048,.014,1),t.barkDark);fe.position.set(ue*(b*.5+.015),w+v*.54,Ae>0?.34:-.34),fe.rotation.x=Ae,p.add(fe)}}let k=new P(Me(.46,.64,.065,.028,2),t.barkDark);k.position.set(0,w+.32,g*.5+.02);let F=new P(Me(.36,.56,.062,.022,2),t.woodClapboard);F.position.set(0,w+.29,g*.5+.036);let C=new P(new et(.026,8,8),t.goldFoil);C.position.set(.11,w+.28,g*.5+.075);let z=new P(Me(.56,.055,.22,.018,2),t.shingleRoof);z.position.set(0,w+.66,g*.5+.1),z.rotation.x=.22;let N=new P(Me(.54,.068,.18,.03,2),t.paperSnow);N.position.set(0,w+.71,g*.5+.09),N.rotation.x=.22;for(let ue of[-.22,.22]){let ge=new P(Me(.04,.16,.04,.01,1),t.barkDark);ge.position.set(ue,w+.59,g*.5+.08),ge.rotation.x=-.6,p.add(ge)}let j=new P(new jt(.095,.03,8,14),t.feltGreen);j.position.set(0,w+.44,g*.5+.076);let W=new P(Me(.085,.05,.03,.012,1),t.crimson);W.position.set(0,w+.525,g*.5+.084);let Y=t.lanternBulb.clone();s.push({mat:Y,day:.25,night:2.5});let Q=new P(new et(.044,8,8),Y);Q.position.set(.28,w+.56,g*.5+.086),p.add(k,F,C,z,N,j,W,Q);let ee=t.windowGlow.clone();s.push({mat:ee,day:.32,night:2.5});let Z=(ue,ge,Ae,fe,Te=1)=>{let Le=new Ce;Le.position.set(ue,ge,Ae),Le.rotation.y=fe,Le.scale.setScalar(Te);let ke=new P(Me(.4,.4,.038,.018,2),t.paperSnow),Ne=new P(new Et(.3,.3),ee);Ne.position.z=.021;let We=new P(Me(.32,.026,.026,.008,1),t.barkDark);We.position.z=.026;let Pe=new P(Me(.026,.32,.026,.008,1),t.barkDark);Pe.position.z=.026;let it=new P(Me(.46,.07,.11,.028,2),t.paperSnow);it.position.set(0,-.2,.035);for(let G of[-.23,.23]){let de=new P(Me(.09,.35,.034,.014,2),t.feltGreen);de.position.set(G,0,.018),Le.add(de)}Le.add(ke,Ne,We,Pe,it),p.add(Le)};Z(-.54,w+.56,g*.5+.022,0),Z(.54,w+.56,g*.5+.022,0),Z(b*.5+.022,w+.56,0,Math.PI*.5),Z(-b*.5-.022,w+.56,0,-Math.PI*.5);for(let ue=0;ue<3;ue++){let ge=new P(new Fe(.048,.048,.28,6),t.barkDark);ge.rotation.x=Math.PI*.5,ge.position.set(-b*.5-.07,w+.055+(ue===2?.07:0),.32+(ue===1?.1:ue===2?.05:0)),p.add(ge)}let oe=new Ce;oe.position.set(0,w+v,x.interactive?-g*.5:0);let X=new Ce;X.position.set(0,0,x.interactive?g*.5:0);let ne=new ts;ne.moveTo(-g*.5,0),ne.lineTo(0,.72),ne.lineTo(g*.5,0),ne.closePath();let A=new ns(ne,{depth:.08,bevelEnabled:!1});A.rotateY(Math.PI*.5);for(let ue of[-1,1]){let ge=new P(A,t.tudorWall);ge.position.set(ue*(b*.5-.04)-.04,0,0),X.add(ge);let Ae=new P(Me(.05,.64,.05,.012,1),t.barkDark);Ae.position.set(ue*(b*.5+.012),.32,0),X.add(Ae);let fe=new P(new Et(.18,.2),ee);fe.position.set(ue*(b*.5+.025),.3,0),fe.rotation.y=ue>0?Math.PI*.5:-Math.PI*.5,X.add(fe)}if(x.interactive)for(let ue=-2;ue<=2;ue++){let ge=new P(Me(.06,.06,1,.012,1),t.barkDark);ge.position.set(ue*.38,.38,-.34),ge.rotation.x=-.68;let Ae=ge.clone();Ae.position.z=.34,Ae.rotation.x=.68,X.add(ge,Ae)}let M=1.18,B=.7,V=b+.36,q=new P(Me(V,.075,M,.022,2),t.shingleRoof);q.position.set(0,.38,-.44),q.rotation.x=-B,q.castShadow=!0,q.receiveShadow=!0;let re=new P(Me(V,.075,M,.022,2),t.shingleRoof);re.position.set(0,.38,.44),re.rotation.x=B,re.castShadow=!0,re.receiveShadow=!0,X.add(q,re);let $=new P(Me(V+.04,.09,.09,.02,2),t.barkDark);$.position.y=.76,X.add($);let le=new P(Me(V+.03,.088,.84,.04,2),t.paperSnow);le.position.set(0,.53,-.37),le.rotation.x=-B,le.castShadow=!0,le.receiveShadow=!0;let L=new P(Me(V+.03,.088,.84,.04,2),t.paperSnow);L.position.set(0,.53,.37),L.rotation.x=B,L.castShadow=!0,L.receiveShadow=!0;let se=new P(new Fe(.085,.085,V+.08,12),t.paperSnow);se.rotation.z=Math.PI*.5,se.position.y=.83,X.add(le,L,se);for(let ue=-3;ue<=3;ue++)for(let ge of[-1,1]){let Ae=new P(new et(.095,8,6),t.paperSnow);Ae.scale.set(1.3,.58,.85),Ae.position.set(ue*.28,.28+Math.abs(ue)%2*.04,ge*.61),X.add(Ae)}let K=new Ce;K.position.set(0,.44,g*.28);let Ee=new P(Me(.44,.36,.44,.032,2),t.tudorWall),pe=new P(new Et(.22,.22),ee);pe.position.set(0,0,.226);let Re=new P(new Qe(.23,.02,.02),t.barkDark);Re.position.set(0,0,.232);let Ie=new P(new Qe(.02,.23,.02),t.barkDark);Ie.position.set(0,0,.232);let O=new P(new Tt(.36,.24,4),t.shingleRoof);O.position.set(0,.28,.02),O.rotation.y=Math.PI*.25;let H=new P(new Tt(.32,.21,4),t.paperSnow);H.position.set(0,.33,.04),H.rotation.y=Math.PI*.25,K.add(Ee,pe,Re,Ie,O,H),X.add(K);let ae=new P(Me(.32,.38,.32,.03,2),t.brick);ae.position.set(.52,.56,-.22),ae.castShadow=!0;let ye=new P(Me(.26,.36,.26,.028,2),t.brick);ye.position.set(.52,.88,-.22),ye.castShadow=!0;let we=new P(Me(.34,.075,.34,.024,2),t.stonePlinth);we.position.set(.52,1.08,-.22);for(let ue of[-.06,.06]){let ge=new P(new Fe(.04,.048,.12,8),t.crimson);ge.position.set(.52+ue,1.15,-.22),X.add(ge)}let J=new P(Me(.3,.045,.18,.02,2),t.paperSnow);J.position.set(.52,1.12,-.16),X.add(ae,ye,we,J);let be=new vt;if(be.position.set(.52,1.22,-.22),X.add(be),r.push(be),oe.add(X),p.add(oe),x.interactive){u=oe;let ue=new fn(16758100,.15,4.6,1.8);ue.position.set(0,w+.72,1.18),p.add(ue),o.push({light:ue,day:0,night:1.8}),a(p,"cottage")}x.parent.add(p)}),{update(x,y,p){if(u&&(u.rotation.x=-x*.98),f&&m&&d){let b=.85+Math.sin(y*14)*.14+Math.cos(y*21)*.08;f.scale.set(1,b,1),m.scale.set(1,.8+b*.25,1),d.intensity=(.9+p*2.1+x*2.4)*b}}}}function $f(i,e,t,n,s,o,r,a){let l=new Ce;l.position.set(3.25,.06,2.25);let c=[{x:-.82,z:-.55,rot:.16,red:!0},{x:.72,z:-.62,rot:-.16,red:!1},{x:-.78,z:.65,rot:2.9,red:!1},{x:.8,z:.58,rot:-2.75,red:!0}],h=[];c.forEach((y,p)=>{let b=new Ce;b.position.set(y.x,0,y.z),b.rotation.y=y.rot,r(b,`market-stall-${p}`,"market",["terrain"],.05),ei(b,e,1.56,1,.008,a);let v=new P(Me(1.18,.44,.58,.036,2),e.woodClapboard);v.position.y=.22,v.castShadow=!0,v.receiveShadow=!0;let g=new P(Me(1.26,.065,.66,.025,2),e.kraft);g.position.y=.46;let w=new P(Me(1.1,.52,.05,.014,1),e.woodClapboard);w.position.set(0,.72,-.25),b.add(v,g,w);for(let Q of[.64,.84]){let ee=new P(Me(1.04,.038,.14,.012,1),e.barkDark);ee.position.set(0,Q,-.18),b.add(ee);for(let Z=-1;Z<=1;Z++){let oe=Q>.7?new P(new Fe(.044,.044,.1,8),Z===0?e.goldFoil:Z<0?e.crimson:e.feltGreen):new P(Me(.11,.1,.1,.018,1),Z===0?e.crimson:Z<0?e.kraft:e.feltGreen);oe.position.set(Z*.28,Q+.07,-.18),b.add(oe)}}let S=Me(.065,.98,.065,.018,2);for(let[Q,ee]of[[-.53,-.24],[.53,-.24],[-.53,.24],[.53,.24]]){let Z=new P(S,e.barkDark);Z.position.set(Q,.49,ee),b.add(Z)}for(let Q of[-.53,.53]){let ee=new P(Me(.05,.05,.54,.012,1),e.barkDark);ee.position.set(Q,.96,0),b.add(ee)}let T=y.red?e.awningTri:e.awningGreen,R=new P(Me(1.36,.08,.58,.032,2),T);R.position.set(0,1.07,.22),R.rotation.x=.42,R.castShadow=!0;let _=new P(Me(1.36,.08,.54,.032,2),T);_.position.set(0,1.07,-.2),_.rotation.x=-.42,_.castShadow=!0;let E=new P(Me(1.38,.068,.085,.024,2),e.paperSnow);E.position.set(0,1.19,.01);let I=new P(Me(.56,.062,.28,.028,2),e.paperSnow);I.position.set(-.34,1.13,-.14),I.rotation.x=-.42,b.add(R,_,E,I);for(let Q=-3;Q<=3;Q++){let ee=new P(new Fe(.09,.09,.038,10),Q%2===0?y.red?e.crimson:e.feltGreen:e.paperSnow);ee.rotation.x=Math.PI*.5,ee.position.set(Q*.18,.91,.46),b.add(ee)}for(let Q of[-.14,.14]){let ee=new P(new Qe(.028,.14,.028),e.barkDark);ee.position.set(Q,1.22,.04),b.add(ee)}let k=new P(Me(.42,.17,.038,.014,2),e.marketSign);k.position.set(0,1.3,.04),b.add(k);let F=new P(Me(.16,.15,.15,.022,1),e.crimson);F.position.set(-.34,.565,.02);let C=new P(Me(.175,.165,.032,.008,1),e.goldFoil);F.add(C);let z=new P(Me(.15,.13,.15,.02,1),e.goldFoil);z.position.set(-.08,.555,.05);let N=new P(new Fe(.052,.042,.1,8),e.paperSnow);N.position.set(.22,.54,.02);let j=new P(new Fe(.052,.042,.1,8),e.crimson);j.position.set(.38,.54,-.02),b.add(F,z,N,j);let W=new P(Me(1.16,.095,.085,.038,2),e.feltGreen);W.position.set(0,.34,.31);for(let Q of[-.38,-.18,0,.18,.38]){let ee=new P(new et(.03,6,6),Math.abs(Q)===.18?e.lanternBulb:e.crimson);ee.position.set(Q,.34,.355),b.add(ee)}b.add(W);for(let Q=-2;Q<=2;Q++){let ee=new Ve({color:16770208,emissive:16757575,emissiveIntensity:.7,roughness:.3});h.push(ee),n.push({mat:ee,day:.22,night:2.3});let Z=new P(new et(.04,6,6),ee);Z.position.set(Q*.24,.87,.44),b.add(Z)}let Y=new Yt(new Qt(v.geometry,24),new Ut({color:10373691,transparent:!0,opacity:.65}));Y.visible=!1,v.add(Y),t.push(Y),l.add(b)});let u=[10373691,14262347,4024915,16117739],d=(y,p,b)=>{let v=new Nn([y,p,b]);l.add(new Gn(new tt().setFromPoints(v.getPoints(16)),new Ut({color:7096368})));for(let g=1;g<=5;g++){let w=v.getPoint(g/6),S=new P(new Tt(.068,.14,3),new Ve({color:u[g%u.length],roughness:.85}));S.position.set(w.x,w.y-.06,w.z),S.rotation.z=Math.PI,l.add(S)}};d(new U(-1.18,1,-.45),new U(-.26,.78,-.3),new U(.58,1,-.7)),d(new U(-.7,1,.82),new U(.24,.78,.56),new U(1.16,1,.54));let f=[];[[-.12,.08,10373691],[.28,.24,4024915],[-1.45,.35,14262347],[.92,-.05,2307142],[.06,-.52,10373691],[-.22,.62,4024915]].forEach(([y,p,b],v)=>{let g=qh(e,b,!1);g.root.position.set(y,0,p),g.root.rotation.y=v*1.05,l.add(g.root),f.push(g)});let x=new fn(16758876,0,5.2,1.7);return x.position.set(0,1.32,0),l.add(x),s.push({light:x,day:0,night:2.3}),o(l,"market"),i.add(l),{woodPoles:[],update(y,p,b){f.forEach((v,g)=>{let w=b?.16:.04,S=b?9.5:2.1;v.root.rotation.z=Math.sin(y*S+g*1.4)*w,v.root.position.y=b?Math.abs(Math.sin(y*8+g))*.09:0}),b?h.forEach((v,g)=>{v.emissiveIntensity=1.6+Math.sin(y*16+g*.8)*1.1}):h.forEach(v=>{v.emissiveIntensity=ze(.25,2.3,p)})}}}function Zf(i,e,t,n,s,o){let r=new Ce;r.position.set(-4.15,.12,-4.08),r.scale.setScalar(.65),s(r,"carousel","carousel",["terrain"],.08),ei(r,e,3,3,.008,o);let a=new P(new Fe(1.26,1.34,.18,8),e.woodClapboard);a.position.y=.09,a.castShadow=!0,a.receiveShadow=!0;let l=new P(new Fe(1.16,1.2,.12,8),e.goldFoil);l.position.y=.22,r.add(a,l);let c=new Ce;c.position.y=.28,r.add(c);let h=new P(new Fe(.14,.18,1.56,8),e.goldFoil);h.position.y=.78,c.add(h);let u=new P(new Fe(1.27,1.27,.28,8,1,!0),e.carouselFrieze);u.position.y=1.46,c.add(u);let d=new P(new jt(1.29,.042,8,8),e.goldFoil);d.rotation.x=Math.PI*.5,d.rotation.z=Math.PI/8,d.position.y=1.6;let f=d.clone();f.position.y=1.32,c.add(d,f);let m=new P(new Tt(1.36,.82,8),e.awningTri);m.position.y=2.02,m.castShadow=!0,c.add(m);let x=new P(new et(.13,10,10),e.goldFoil);x.position.y=2.48;let y=new P(new Tt(.055,.18,8),e.goldFoil);y.position.y=2.62,c.add(x,y);let p=new Yt(new Qt(m.geometry,20),new Ut({color:10373691,transparent:!0,opacity:.65}));p.visible=!1,m.add(p),t.push(p);let b=[];for(let g=0;g<16;g++){let w=g/16*Math.PI*2,S=new Ve({color:16773058,emissive:16758860,emissiveIntensity:.85});b.push(S);let T=new P(new et(.048,6,6),S);T.position.set(Math.cos(w)*1.29,1.32,Math.sin(w)*1.29);let R=new P(new et(.04,6,6),S);R.position.set(Math.cos(w)*1.2,.01,Math.sin(w)*1.2),c.add(T,R)}let v=[];for(let g=0;g<6;g++){let w=g/6*Math.PI*2,S=.82,T=new P(new Fe(.022,.022,1.36,6),e.brass);T.position.set(Math.cos(w)*S,.68,Math.sin(w)*S),c.add(T);let R=new Ce,_=g%2===0?e.paperSnow:e.kraft,E=new P(Me(.15,.17,.38,.06,2),_),I=new P(Me(.12,.22,.13,.045,2),_);I.position.set(0,.14,.14),I.rotation.x=.35;let k=new P(Me(.11,.12,.19,.045,2),_);k.position.set(0,.23,.23),k.rotation.x=.2;let F=new P(Me(.05,.16,.06,.02,2),e.goldFoil);F.position.set(0,.19,.09);let C=new P(Me(.05,.14,.05,.02,2),e.goldFoil);C.position.set(0,.02,-.2),C.rotation.x=.4;let z=new P(Me(.175,.072,.175,.03,2),g%2===0?e.crimson:e.feltGreen);z.position.y=.1;let N=Me(.045,.18,.048,.018,2);for(let[j,W,Y]of[[-.04,.12,-.45],[.04,.12,-.25],[-.04,-.12,.45],[.04,-.12,.25]]){let Q=new P(N,_);Q.position.set(j,-.12,W),Q.rotation.x=Y,R.add(Q)}R.add(E,I,k,F,C,z),R.position.set(Math.cos(w)*S,.44,Math.sin(w)*S),R.rotation.y=-w,c.add(R),v.push({group:R,phase:g*1.05})}return n(r,"carousel"),i.add(r),{update(g,w,S,T){c.rotation.y=g,v.forEach(R=>{R.group.position.y=.44+Math.sin(g*2.5+R.phase)*.16}),b.forEach((R,_)=>{let E=T?(Math.sin(w*18+_*.9)*.5+.5)*2.2:0;R.emissiveIntensity=ze(.32,2.2,S)+E})}}}function jf(i,e,t,n,s,o){let r=new Ce;r.position.set(6.55,.02,-3.95),r.rotation.y=-.65,r.scale.setScalar(.76),s(r,"windmill","windmill",["terrain"],.08),ei(r,e,1.85,1.85,.008,o);let a=new P(new Fe(.62,.72,.24,8),e.stonePlinth);a.position.y=.12;let l=new P(new Fe(.36,.58,1.85,8),e.woodClapboard);l.position.y=1.12,l.castShadow=!0,l.receiveShadow=!0;for(let w=0;w<8;w++){let S=w/8*Math.PI*2+Math.PI/8,T=new P(new Qe(.045,1.86,.045),e.barkDark);T.position.set(Math.cos(S)*.47,1.12,Math.sin(S)*.47),T.rotation.y=-S,T.rotation.z=Math.cos(S)*.115,T.rotation.x=-Math.sin(S)*.115,r.add(T)}let c=new P(new Tt(.46,.62,8),e.shingleRoof);c.position.y=2.34,c.castShadow=!0;let h=new P(new et(.06,8,8),e.brass);h.position.y=2.66;let u=new P(new Et(.24,.28),e.windowGlow);u.position.set(0,1.48,.43);let d=new P(Me(.28,.32,.03,.01,1),e.barkDark);d.position.set(0,1.48,.41);let f=new P(Me(.32,.5,.055,.024,2),e.barkDark);f.position.set(0,.46,.55);let m=new P(Me(.24,.42,.06,.02,2),e.woodClapboard);m.position.set(0,.43,.56);let x=new P(new et(.024,6,6),e.goldFoil);x.position.set(.07,.41,.6),r.add(a,l,c,h,d,u,f,m,x);let y=new P(new Fe(.62,.6,.055,8),e.barkDark);y.position.y=1.04;let p=new P(new jt(.58,.022,6,8),e.barkDark);p.rotation.x=Math.PI*.5,p.rotation.z=Math.PI/8,p.position.y=1.24,r.add(y,p);for(let w=0;w<8;w++){let S=w/8*Math.PI*2+Math.PI/8,T=new P(new Fe(.018,.018,.22,6),e.barkDark);T.position.set(Math.cos(S)*.57,1.14,Math.sin(S)*.57);let R=new P(Me(.04,.14,.12,.01,1),e.barkDark);R.position.set(Math.cos(S)*.5,.96,Math.sin(S)*.5),R.rotation.y=-S+Math.PI*.5,R.rotation.x=.45,r.add(T,R)}let b=new Yt(new Qt(l.geometry,24),new Ut({color:10373691,transparent:!0,opacity:.6}));b.visible=!1,l.add(b),t.push(b);let v=new Ce;v.position.set(0,1.84,.44);let g=new P(new Fe(.105,.105,.2,10),e.barkDark);g.rotation.x=Math.PI*.5,v.add(g);for(let w=0;w<4;w++){let S=new Ce;S.rotation.z=w*Math.PI/2;let T=new P(new Qe(.055,1.04,.036),e.barkDark);T.position.y=.55;let R=new P(new Qe(.022,.78,.024),e.barkDark);R.position.set(.27,.62,.015);let _=new P(new Qe(.016,.78,.02),e.woodClapboard);_.position.set(.14,.62,.015),S.add(T,R,_);for(let I=0;I<6;I++){let k=new P(new Qe(.26,.018,.024),e.barkDark);k.position.set(.145,.25+I*.145,.018),S.add(k)}let E=new P(new Et(.24,.76),new Ve({color:16117739,roughness:.9,side:gt,transparent:!0,opacity:.42}));E.position.set(.145,.62,.008),S.add(E),v.add(S)}return r.add(v),n(r,"carousel"),i.add(r),{root:r,update(w){v.rotation.z=-w}}}function Kf(i,e,t,n,s,o,r,a,l,c,h,u){let d=new Ce;d.position.set(0,0,-.35),h(d,"plaza-left","plaza",["terrain","tree-center"],.06);let f=new Ce;f.position.set(0,0,-.35),h(f,"plaza-right","plaza",["terrain","tree-center"],.06);let m=new P(new Fe(1.7,1.8,.12,18,1,!1,Math.PI,Math.PI),n.plazaTile);m.position.y=.06,m.receiveShadow=!0;let x=new P(new Fe(1.16,1.24,.15,18,1,!1,Math.PI,Math.PI),n.paperSnow);x.position.y=.075,x.receiveShadow=!0,d.add(m,x);let y=new P(new Fe(1.7,1.8,.12,18,1,!1,0,Math.PI),n.plazaTile);y.position.y=.06,y.receiveShadow=!0;let p=new P(new Fe(1.16,1.24,.15,18,1,!1,0,Math.PI),n.paperSnow);p.position.y=.075,p.receiveShadow=!0,f.add(y,p);for(let J of[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75]){let be=Math.cos(J)*1.76,ue=Math.sin(J)*1.76,ge=new P(Me(.46,.065,.16,.016,1),n.stonePlinth);ge.position.set(be,.035,ue),ge.rotation.y=-J+Math.PI*.5,(be<0?d:f).add(ge)}for(let J of[-1,1]){let be=J<0?d:f,ue=Er(n);ue.position.set(J*1.42,.12,.42),ue.rotation.y=J>0?-Math.PI*.6:Math.PI*.6,be.add(ue);let ge=rl(n,r,l);ge.position.set(J*1.38,.12,-.78),be.add(ge)}let b=[n.crimson,n.goldFoil,n.feltGreen,n.kraft,n.twilightBlue];for(let J=0;J<12;J++){let be=J/12*Math.PI*2+.18,ue=Math.cos(be)*(.78+J%2*.18),ge=Math.sin(be)*(.78+J%2*.18),Ae=Math.abs(ue)<.22?ue>=0?.26:-.26:ue,fe=.22+J%3*.05,Te=.18+(J+1)%3*.07,Le=new P(Me(fe,Te,fe,.028,2),b[J%b.length]);Le.position.set(Ae,Te*.5+.14,ge),Le.rotation.y=be*.65,Le.castShadow=!0;let ke=new P(Me(fe+.02,Te+.02,.04,.01,1),n.goldFoil),Ne=new P(Me(.04,Te+.02,fe+.02,.01,1),n.goldFoil),We=new P(new jt(.04,.014,6,10),n.goldFoil);We.position.set(-.036,Te*.5+.028,0);let Pe=We.clone();Pe.position.x=.036,Le.add(ke,Ne,We,Pe),(Ae<0?d:f).add(Le)}e.add(d),t.add(f);let v=new Ce;v.position.set(0,.16,-.35),h(v,"tree-center","tree",["plaza","terrain"],.1);let g=new Ce;v.add(g);let w=new P(new Fe(.24,.36,.68,10),n.barkDark);w.position.y=.34,w.castShadow=!0,g.add(w);let S=n.feltGreen.clone(),T=n.feltGreenLight.clone(),R=S.color.clone(),_=T.color.clone(),E=[{r:1.48,h:.96,y:1.02,mat:S},{r:1.3,h:.9,y:1.54,mat:T},{r:1.12,h:.85,y:2.04,mat:S},{r:.94,h:.8,y:2.52,mat:T},{r:.76,h:.74,y:2.98,mat:S},{r:.58,h:.68,y:3.4,mat:T},{r:.39,h:.6,y:3.78,mat:S}],I=[],k=n.paperSnow.clone();E.forEach((J,be)=>{let ue=ls(J.r,J.h,14,.74),ge=new P(ue,J.mat);ge.position.y=J.y,ge.rotation.y=be*.22,ge.castShadow=!0,ge.receiveShadow=!0,g.add(ge);let Ae=new P(ls(J.r+.032,.155,14,.77),k);Ae.position.y=J.y-J.h*.45,Ae.rotation.y=be*.22,g.add(Ae),(be===1||be===2)&&I.push(ge,Ae);let fe=new Yt(new Qt(ue,16),new Ut({color:10373691,transparent:!0,opacity:.7}));fe.visible=!1,ge.add(fe),o.push(fe)});let F=.96,C=2.08,z=[],N=220,j=new et(.033,7,7),W=new Hn(j,n.goldFoil,N),Y=new vt;for(let J=0;J<N;J++){let be=J/(N-1),ue=be*Math.PI*13,ge=.68+be*3.16+Math.sin(ue*3.2)*.05,Ae=ze(1.48,.28,be)+.048,fe=Math.cos(ue)*Ae,Te=Math.sin(ue)*Ae,Le=ze(1.12,.72,be);Y.position.set(fe,ge,Te),Y.scale.setScalar(Le),Y.updateMatrix(),W.setMatrixAt(J,Y.matrix),ge>=F&&ge<=C&&z.push({inst:W,index:J,x:fe,y:ge,z:Te,baseScale:Le})}W.instanceMatrix.needsUpdate=!0,g.add(W);let Q=[16766574,16774088,16760402,16743778],ee=Q.map((J,be)=>{let ue=new Ve({color:J,emissive:J,emissiveIntensity:1.05,roughness:.18});return a.push({mat:ue,phase:be*1.4}),ue}),Z=new et(.048,7,6),oe=[[],[],[],[]],X=[];for(let J=0;J<108;J++){let be=J/107,ue=J%2===0?0:Math.PI,ge=be*Math.PI*13.5+ue+.35,Ae=.66+be*3.22+Math.sin(be*Math.PI*14)*.04,fe=ze(1.48,.25,be)+.036,Te=J%Q.length,Le=Math.cos(ge)*fe,ke=Math.sin(ge)*fe;if(oe[Te].push([Le,Ae,ke]),J%5===0){let Ne=new Dn({map:s,color:Q[Te],transparent:!0,opacity:.26,blending:Ot,depthWrite:!1}),We=new zn(Ne);We.scale.set(.38,.38,1),We.position.set(Le,Ae,ke),u(We),g.add(We),X.push({mat:Ne,phase:J*.48,inWaist:Ae>=F&&Ae<=C})}}oe.forEach((J,be)=>{let ue=new Hn(Z,ee[be],J.length);J.forEach(([ge,Ae,fe],Te)=>{Y.position.set(ge,Ae,fe),Y.scale.setScalar(1),Y.updateMatrix(),ue.setMatrixAt(Te,Y.matrix),Ae>=F&&Ae<=C&&z.push({inst:ue,index:Te,x:ge,y:Ae,z:fe,baseScale:1})}),ue.instanceMatrix.needsUpdate=!0,g.add(ue)});let ne=new et(.092,9,8),A=new Fe(.03,.03,.036,6),M=new Ve({color:15135487,roughness:.22,metalness:.35}),B=new Hn(ne,n.crimson,12),V=new Hn(ne,n.goldFoil,12),q=new Hn(ne,M,6),re=new Hn(A,n.brass,30),$=0,le=0,L=0;for(let J=0;J<30;J++){let be=(J+.35)/30,ue=J*2.39996,ge=.78+be*2.86,Ae=ze(1.42,.38,be),fe=Math.cos(ue)*Ae,Te=Math.sin(ue)*Ae,Le=J%5,ke,Ne;Le===0||Le===2?(ke=B,Ne=$++):Le===1||Le===3?(ke=V,Ne=le++):(ke=q,Ne=L++);let We=ze(1.06,.78,be);Y.position.set(fe,ge,Te),Y.scale.setScalar(We),Y.updateMatrix(),ke.setMatrixAt(Ne,Y.matrix),Y.position.set(fe,ge+.095*We,Te),Y.updateMatrix(),re.setMatrixAt(J,Y.matrix),ge>=F&&ge<=C&&(z.push({inst:ke,index:Ne,x:fe,y:ge,z:Te,baseScale:We}),z.push({inst:re,index:J,x:fe,y:ge+.095*We,z:Te,baseScale:We}))}B.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0,q.instanceMatrix.needsUpdate=!0,re.instanceMatrix.needsUpdate=!0,g.add(B,V,q,re);let se=new P(new Tt(.26,.28,10),n.paperSnow);se.position.y=4.02;let K=new P(Yf(.42,.18,.13),n.goldFoil),Ee=new P(Yf(.28,.11,.18),n.goldFoil);Ee.rotation.z=Math.PI/5;let pe=new Ce;pe.position.y=4.38,pe.add(K,Ee),g.add(se,pe);let Re=new fn(16764782,.25,9,1.45);Re.position.set(0,4.3,0),v.add(Re),l.push({light:Re,day:.25,night:3.4,zodMult:.56});let Ie=new fn(16758876,.15,7.6,1.5);Ie.position.set(0,2.2,1.4),v.add(Ie),l.push({light:Ie,day:.08,night:2.5,zodMult:.26}),c(v,"tree"),c(d,"tree"),c(f,"tree"),i.add(v);let O=0,H=1,ae=-1,ye=new Set;return{treeWrap:v,treeSpinGroup:g,starGroup:pe,topSnowCap:se,waistTier:I,treeTrimMat:k,treeGreenDarkMat:S,treeGreenLightMat:T,baseGreenDarkColor:R,baseGreenLightColor:_,leftPlazaGroup:d,rightPlazaGroup:f,setWaistClearance:J=>{let be=Math.max(0,Math.min(1,J));if(!(Math.abs(be-ae)<.002)){ae=be,H=Math.max(0,Math.min(1,1-be*1.25)),ye.clear();for(let ue of z)Y.position.set(ue.x,ue.y,ue.z),Y.scale.setScalar(ue.baseScale*H),Y.updateMatrix(),ue.inst.setMatrixAt(ue.index,Y.matrix),ye.add(ue.inst);ye.forEach(ue=>{ue.instanceMatrix.needsUpdate=!0})}},update(J,be,ue,ge,Ae){O+=J*(.04+ge*.85),g.rotation.y=Ae?O:Math.sin(be*.3)*.04,pe.rotation.y=be*(Ae?2.8:.72),a.forEach(({mat:fe,phase:Te})=>{let Le=Math.sin(be*(Ae?9:3.2)+Te)*.5+.5;fe.emissiveIntensity=ze(.35,2.3,ue)+Le*(Ae?1.8:.65)}),X.forEach(({mat:fe,phase:Te,inWaist:Le})=>{let ke=Math.sin(be*(Ae?9:3.2)+Te)*.5+.5,Ne=ze(.06,.55,ue)*(.65+.45*ke)+(Ae?.25:0);fe.opacity=Le?Ne*H:Ne})}}}function Jf(i,e,t,n,s,o,r,a,l,c,h){let u=new Ce;u.scale.setScalar(1.22),l(u,"train-engine","train",["terrain","plaza","pond-base"],.04);let d=new P(Me(.48,.13,1.12,.032,2),n.metalDark);d.position.y=.2,d.castShadow=!0;for(let M of[-.26,.26]){let B=new P(new Fe(.075,.075,.26,10),n.brass);B.rotation.x=Math.PI*.5,B.position.set(M,.18,.36),u.add(B)}u.add(d);let f=new P(new Fe(.21,.21,.66,16),n.crimson);f.rotation.x=Math.PI*.5,f.position.set(0,.44,.2),f.castShadow=!0;let m=new P(new Fe(.215,.215,.18,16),n.feltGreen);m.rotation.x=Math.PI*.5,m.position.set(0,.44,.49);let x=new P(new jt(.068,.014,6,12),n.brass);x.position.set(0,.44,.585);let y=new P(new Fe(.032,.032,.03,8),n.goldFoil);y.rotation.x=Math.PI*.5,y.position.set(0,.44,.59),u.add(f,m,x,y);for(let M of[-.06,.1,.28,.44]){let B=new P(new jt(.215,.016,6,16),n.brass);B.position.set(0,.44,M),u.add(B)}for(let M of[-.23,.23]){let B=new P(new Fe(.012,.012,.58,6),n.brass);B.rotation.x=Math.PI*.5,B.position.set(M,.5,.2),u.add(B)}let p=new P(new et(.098,10,10),n.goldFoil);p.scale.set(1,1.15,1),p.position.set(0,.65,.06);let b=new P(new et(.082,10,10),n.brass);b.position.set(0,.63,.26);let v=new P(new Fe(.018,.018,.12,6),n.goldFoil);v.position.set(.08,.68,-.02),u.add(p,b,v);let g=new P(Me(.5,.54,.42,.05,2),n.coachSideRed);g.position.set(0,.54,-.3),g.castShadow=!0;let w=new P(Me(.58,.075,.52,.032,2),n.goldFoil);w.position.set(0,.83,-.3);for(let M of[-.255,.255]){let B=new P(new Et(.22,.2),n.windowGlow);B.position.set(M,.58,-.3),B.rotation.y=M>0?Math.PI*.5:-Math.PI*.5,u.add(B)}u.add(g,w);let S=new P(new Fe(.115,.06,.36,12),n.feltGreen);S.position.set(0,.74,.43);let T=new P(new jt(.115,.02,6,12),n.brass);T.rotation.x=Math.PI*.5,T.position.set(0,.91,.43),u.add(S,T);let R=new vt;R.position.set(0,.96,.43),u.add(R);let _=new P(Me(.08,.08,.1,.015,1),n.brass);_.position.set(0,.62,.58);let E=new P(Me(.12,.12,.11,.025,2),n.goldFoil);E.position.set(0,.66,.58);let I=new P(new et(.058,10,10),n.lanternBulb);I.position.set(0,.66,.635);let k=new fn(16765562,.2,4.2,1.8);k.position.set(0,.56,1);let F=new P(new Tt(.55,1.85,16,1,!0),n.headlampBeam);F.rotation.x=-Math.PI*.5,F.position.set(0,.46,1.48),c(F),u.add(_,E,I,k,F),r.push({light:k,day:0,night:2.5});let C=new P(Me(.46,.04,.05,.01,1),n.crimson);C.position.set(0,.18,.57),u.add(C);for(let M=-3;M<=3;M++){let B=new P(new Qe(.026,.22,.028),n.crimson);B.position.set(M*.064,.11,.64-Math.abs(M)*.018),B.rotation.x=-.52,B.rotation.y=M*.12,u.add(B)}let z=[],N=[],j=(M,B)=>{let V=new Ce,q=new P(new jt(M,.022,6,16),n.goldFoil);q.rotation.y=Math.PI*.5;let re=new P(new Fe(M*.34,M*.34,B,10),n.crimson);re.rotation.z=Math.PI*.5,V.add(q,re);for(let $=0;$<6;$++){let le=new P(new Qe(B*.65,M*1.85,.016),n.goldFoil);le.rotation.x=$/6*Math.PI,V.add(le)}return V};for(let M of[-.27,.27]){for(let V of[-.32,.04,.36]){let q=j(.122,.048);q.position.set(M,.14,V),u.add(q),z.push(q)}let B=new P(Me(.028,.038,.72,.008,1),n.paperSnow);B.position.set(M+(M>0?.035:-.035),.14,.02),u.add(B),N.push(B)}let W=new Yt(new Qt(g.geometry,24),new Ut({color:10373691,transparent:!0,opacity:.7}));W.visible=!1,g.add(W),s.push(W),a(u,"train");let Y=new Ce;Y.scale.setScalar(1.22),l(Y,"train-tender","train",["terrain","plaza","pond-base"],.04);let Q=new P(Me(.46,.12,.66,.032,2),n.metalDark);Q.position.y=.18;let ee=new P(Me(.48,.34,.62,.048,2),n.coachSideGreen);ee.position.y=.38,ee.castShadow=!0;let Z=new P(Me(.51,.038,.65,.014,1),n.goldFoil);Z.position.y=.55;for(let M=0;M<8;M++){let B=new P(new vi(.082,0),n.coal);B.scale.set(1.12,.68,1.08),B.position.set((M%4-1.5)*.08,.54+M%2*.028,(Math.floor(M/4)-.5)*.18),Y.add(B)}for(let M of[-.18,.18])for(let B of[-.25,.25]){let V=j(.095,.04);V.position.set(B,.12,M),Y.add(V)}Y.add(Q,ee,Z),a(Y,"train");let oe=[0,1].map(M=>{let B=new Ce;B.scale.setScalar(1.22),l(B,`train-car-${M}`,"train",["terrain","plaza","pond-base"],.04);let V=new P(Me(.46,.12,.96,.032,2),n.metalDark);V.position.y=.18;let q=new P(Me(.48,.44,.92,.048,2),M===0?n.coachSideRed:n.coachSideGreen);q.position.y=.46,q.castShadow=!0;let re=new P(Me(.54,.072,.98,.032,2),n.paperSnow);re.position.y=.7;let $=new P(Me(.28,.1,.74,.036,2),n.goldFoil);$.position.y=.76;for(let le of[-.22,.22]){let L=new P(new Fe(.038,.038,.06,8),n.brass);L.position.set(0,.83,le),B.add(L)}for(let le of[-.47,.47]){let L=new P(new Qe(.38,.022,.022),n.brass);L.position.set(0,.34,le),B.add(L);for(let se of[-.18,.18]){let K=new P(new Qe(.02,.14,.02),n.brass);K.position.set(se,.28,le),B.add(K)}}for(let le of[-.3,-.1,.1,.3])for(let L of[-.244,.244]){let se=new P(Me(.018,.22,.165,.008,1),n.goldFoil);se.position.set(L,.48,le);let K=new P(new Et(.135,.175),n.windowGlow);K.position.set(L+(L>0?.011:-.011),.48,le),K.rotation.y=L>0?Math.PI*.5:-Math.PI*.5,B.add(se,K)}for(let le of[-.28,.28])for(let L of[-.25,.25]){let se=j(.095,.04);se.position.set(L,.12,le),B.add(se)}return B.add(V,q,re,$),a(B,"train"),B}),X=[{obj:u,offset:0},{obj:Y,offset:.96},{obj:oe[0],offset:2.02},{obj:oe[1],offset:3.3}];X.forEach(M=>t.add(M.obj));let ne=new U,A=o.getLength();return{chimneyAnchor:R,currentPos:ne,update(M,B,V,q,re,$,le=0){n.headlampBeam.opacity=q?ze(0,.2,le):0,X.forEach((se,K)=>{let Ee=((M-se.offset/A)%1+1)%1,pe=o.getPointAt(Ee),Re=o.getTangentAt(Ee),Ie=q?$>.05?pe.x<0?e:t:i:pe.x<0?e:t;se.obj.parent!==Ie&&Ie.add(se.obj);let O=!q&&Math.abs(pe.x)<.98;se.obj.visible=re>35&&!O;let H=Ie===i?pe.y+.02+$*h[4].offsetY:pe.y+.02;se.obj.position.set(pe.x,H,pe.z),se.obj.rotation.set(0,Math.atan2(Re.x,Re.z),0),K===0&&ne.set(pe.x,H,pe.z)});let L=B*5.2*V;z.forEach(se=>se.rotation.x=L),N.forEach(se=>{se.position.y=.14+Math.sin(L)*.045,se.position.z=.02+Math.cos(L)*.05})}}}function ti(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,l=new tt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in o){let u=Qf(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);let m=Qf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Qf(i){let e,t,n,s=-1,o=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new st(r,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function $h(i,e){if(e===vf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===xr||e===ja){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===xr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=i.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Lo=class extends Ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)})}load(e,t,n,s){let o=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=rs.extractUrlBase(e);r=rs.resolveURL(c,this.path)}else r=rs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new bo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let o,r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sp){try{r[Mt.KHR_BINARY_GLTF]=new gu(e)}catch(u){s&&s(u);return}o=JSON.parse(r[Mt.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bu(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){let u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case Mt.KHR_MATERIALS_UNLIT:r[u]=new Qh;break;case Mt.KHR_DRACO_MESH_COMPRESSION:r[u]=new yu(o,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:r[u]=new xu;break;case Mt.KHR_MESH_QUANTIZATION:r[u]=new _u;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,o){n.parse(e,t,s,o)})}};function $_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jh=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],c,h=new _e(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],mn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new As(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fn(h),c.distance=u;break;case"spot":c=new To(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Qh=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return ht}extendParams(e,t,n){let s=[];e.color=new _e(1,1,1),e.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],mn),e.opacity=r[3]}o.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",o.baseColorTexture,bt))}return Promise.all(s)}},eu=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}},tu=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(a,a)}return Promise.all(o)}},nu=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}},su=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;let r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){let a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],mn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,bt)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}},ou=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(o)}},ru=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(a[0],a[1],a[2],mn),Promise.all(o)}},au=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));let a=r.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(a[0],a[1],a[2],mn),r.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,bt)),Promise.all(o)}},cu=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(o)}},hu=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}},uu=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let o=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}},du=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=s.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},fu=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=s.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},pu=class{constructor(e){this.name=Mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},mu=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],l={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let x=new nt,y=new U,p=new hn,b=new U(1,1,1),v=new Hn(m.geometry,m.material,d);for(let g=0;g<d;g++)l.TRANSLATION&&y.fromBufferAttribute(l.TRANSLATION,g),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,g),l.SCALE&&b.fromBufferAttribute(l.SCALE,g),v.setMatrixAt(g,x.compose(y,p,b));for(let g in l)if(g==="_COLOR_0"){let w=l[g];v.instanceColor=new Ss(w.array,w.itemSize,w.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&m.geometry.setAttribute(g,l[g]);vt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},sp="glTF",Mr=12,ep={JSON:1313821514,BIN:5130562},gu=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Mr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Mr,o=new DataView(e,Mr),r=0;for(;r<s;){let a=o.getUint32(r,!0);r+=4;let l=o.getUint32(r,!0);if(r+=4,l===ep.JSON){let c=new Uint8Array(e,Mr+r,a);this.content=n.decode(c)}else if(l===ep.BIN){let c=Mr+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(let h in r){let u=Eu[h]||h.toLowerCase();a[u]=r[h]}for(let h in e.attributes){let u=Eu[h]||h.toLowerCase();if(r[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Io[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],y=l[m];y!==void 0&&(x.normalized=y)}u(f)},a,c,mn,d)})})}},xu=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_u=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},al=class extends is{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,x=m-c,y=-2*f+3*d,p=f-d,b=1-y,v=p-d+u;for(let g=0;g!==a;g++){let w=r[x+g+a],S=r[x+g+l]*h,T=r[m+g+a],R=r[m+g]*h;o[g]=b*w+v*S+y*T+p*R}return o}},Z_=new hn,vu=class extends al{interpolate_(e,t,n,s){let o=super.interpolate_(e,t,n,s);return Z_.fromArray(o).normalize().toArray(o),o}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tp={9728:Mn,9729:$t,9984:Ah,9985:jo,9986:to,9987:ui},np={33071:hi,33648:ir,10497:_i},Zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Eu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j_={CUBICSPLINE:void 0,LINEAR:go,STEP:mo},jh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ve({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xi})),i.DefaultMaterial}function Ls(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function J_(i,e,t){let n=!1,s=!1,o=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(o=!0),n&&s&&o)break}if(!n&&!s&&!o)return Promise.resolve(i);let r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;r.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(o){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),o&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Q_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ev(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Kh(t.attributes):e=i.indices+":"+Kh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Kh(i.targets[n]);return e}function Kh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nv=new nt,bu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,o=!1,r=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||o&&r<98?this.textureLoader=new Va(this.options.manager):this.textureLoader=new Xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return Ls(o,a,s),Gi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,o=t.length;s<o;s++){let r=t[s].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let s=0,o=e.length;s<o;s++){let r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),o=(r,a)=>{let l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(let[c,h]of r.children.entries())o(h,a.children[c])};return o(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let o=e(t[s]);o&&n.push(o)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(o,r){n.load(rs.resolveURL(t.uri,s.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let r=Zh[s.type],a=Io[s.componentType],l=s.normalized===!0,c=new a(s.count*r);return Promise.resolve(new st(c,r,l))}let o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(r){let a=r[0],l=Zh[s.type],c=Io[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,y;if(f&&f!==u){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(b);v||(x=new c(a,p*f,s.count*f/h),v=new vo(x,f/h),t.cache.add(b,v)),y=new Ts(v,l,d%f/h,m)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),y=new st(x,l,m);if(s.sparse!==void 0){let p=Zh.SCALAR,b=Io[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,g=s.sparse.values.byteOffset||0,w=new b(r[1],v,s.sparse.count*p),S=new c(r[2],g,s.sparse.count*l);a!==null&&(y=new st(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let T=0,R=w.length;T<R;T++){let _=w[T];if(y.setX(_,S[T*l]),l>=2&&y.setY(_,S[T*l+1]),l>=3&&y.setZ(_,S[T*l+2]),l>=4&&y.setW(_,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=m}return y})}loadTexture(e){let t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o],a=this.textureLoader;if(r.uri){let l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){let s=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(o.samplers||{})[r.sampler]||{};return h.magFilter=tp[d.magFilter]||$t,h.minFilter=tp[d.minFilter]||ui,h.wrapS=np[d.wrapS]||_i,h.wrapT=np[d.wrapT]||_i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Mn&&h.minFilter!==$t,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let r=s.images[e],a=self.URL||self.webkitURL,l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let y=new cn(x);y.needsUpdate=!0,d(y)}),t.load(rs.resolveURL(u,o.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Gi(u,r),u.userData.mimeType=r.mimeType||tv(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=o.associations.get(r);r=o.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new un,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ut,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||o||r){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ve}loadMaterial(e){let t=this,n=this.json,s=this.extensions,o=n.materials[e],r,a={},l=o.extensions||{},c=[];if(l[Mt.KHR_MATERIALS_UNLIT]){let u=s[Mt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,o,t))}else{let u=o.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],mn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,bt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=gt);let h=o.alphaMode||jh.OPAQUE;if(h===jh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===jh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==ht&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new Se(1,1),o.normalTexture.scale!==void 0)){let u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==ht&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==ht){let u=o.emissiveFactor;a.emissive=new _e().setRGB(u[0],u[1],u[2],mn)}return o.emissiveTexture!==void 0&&r!==ht&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,bt)),Promise.all(c).then(function(){let u=new r(a);return o.name&&(u.name=o.name),Gi(u,o),t.associations.set(u,{materials:e}),o.extensions&&Ls(s,u,o),u})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function o(a){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ip(l,a,t)})}let r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=ev(c),u=s[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=ip(new tt,c,t),s[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,s=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){let h=r[l].material===void 0?K_(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],y=r[f],p,b=c[f];if(y.mode===ni.TRIANGLES||y.mode===ni.TRIANGLE_STRIP||y.mode===ni.TRIANGLE_FAN||y.mode===void 0)p=o.isSkinnedMesh===!0?new Ta(x,b):new P(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),y.mode===ni.TRIANGLE_STRIP?p.geometry=$h(p.geometry,ja):y.mode===ni.TRIANGLE_FAN&&(p.geometry=$h(p.geometry,xr));else if(y.mode===ni.LINES)p=new Yt(x,b);else if(y.mode===ni.LINE_STRIP)p=new Gn(x,b);else if(y.mode===ni.LINE_LOOP)p=new Ca(x,b);else if(y.mode===ni.POINTS)p=new Zt(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(p.geometry.morphAttributes).length>0&&Q_(p,o),p.name=t.createUniqueName(o.name||"mesh_"+e),Gi(p,o),y.extensions&&Ls(s,p,y),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return o.extensions&&Ls(s,u[0],o),u[0];let d=new Ce;o.extensions&&Ls(s,d,o),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(Is.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new es(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,o=t.joints.length;s<o;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let o=s.pop(),r=s,a=[],l=[];for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u){a.push(u);let d=new nt;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Sa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],o=s.name?s.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],x=f.target,y=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,b=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(r.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(m),h.push(x))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],y=u[4],p=[];for(let b=0,v=d.length;b<v;b++){let g=d[b],w=f[b],S=m[b],T=x[b],R=y[b];if(g===void 0)continue;g.updateMatrix&&g.updateMatrix();let _=n._createAnimationTracks(g,w,S,T,R);if(_)for(let E=0;E<_.length;E++)p.push(_[E])}return new za(o,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(o){let r=n._getNodeRef(n.meshCache,s.mesh,o);return s.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,nv)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=t.nodes[e],r=o.name?s.createUniqueName(o.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(s.getDependency("camera",o.camera).then(function(c){return s._getNodeRef(s.cameraCache,o.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new lr:c.length>1?h=new Ce:c.length===1?h=c[0]:h=new vt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Gi(h,o),o.extensions&&Ls(n,h,o),o.matrix!==void 0){let u=new nt;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,o=new Ce;n.name&&(o.name=s.createUniqueName(n.name)),Gi(o,n),n.extensions&&Ls(t,o,n);let r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(s.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)o.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Ln||d instanceof cn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(o),o})}_createAnimationTracks(e,t,n,s,o){let r=[],a=e.name?e.name:e.uuid,l=[];cs[o.path]===cs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(cs[o.path]){case cs.weights:c=ki;break;case cs.rotation:c=Oi;break;case cs.position:case cs.scale:c=Fi;break;default:switch(n.itemSize){case 1:c=ki;break;case 2:case 3:default:c=Fi;break}break}let h=s.interpolation!==void 0?j_[s.interpolation]:go,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+cs[o.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mu(t.constructor),s=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)s[o]=t[o]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Oi?vu:al;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iv(i,e,t){let n=e.attributes,s=new An;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let h=Mu(Io[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let a=new U,l=new U;for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=Mu(Io[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let r=new Fn;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function ip(i,e,t){let n=e.attributes,s=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){i.setAttribute(a,l)})}for(let r in n){let a=Eu[r]||r.toLowerCase();a in i.attributes||s.push(o(n[r],a))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(r)}return _t.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_t.workingColorSpace}" not supported.`),Gi(i,e),iv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?J_(i,e.targets,t):i})}var sv={tree:"hero_tree.glb",props:"hero_props.glb",cottage:"hero_cottage.glb",train:"hero_train.glb",market:"hero_market.glb",pond:"hero_pond.glb",carouselWindmill:"hero_carousel_windmill.glb"},ov={treeClockwork:"sp_tree_clockwork.glb",train:"sp_train.glb",bridgeGears:"sp_bridge_gears.glb",cottageKit:"sp_cottage_kit.glb",carouselWindmill:"sp_carousel_windmill.glb",aerialFleet:"sp_aerial_fleet.glb"},rv={treeCelestial:"zod_tree_celestial.glb",train:"zod_train.glb",cottageKit:"zod_cottage_kit.glb",carouselWindmill:"zod_carousel_windmill.glb"},av=[/^Cottage_(Root|RoofPivot|RoofLocal|Interior|Flame)$/,/^Train_(Engine|Tender|Rod_L|Rod_R|Coach_(Red|Green)|Wheel_\d+)$/,/^Carousel_(Root|Deck|Horse_\d+)$/,/^Windmill_(Root|Rotor)$/,/^Market_(Stall_(Cocoa|Bakery|Gifts|Florist)|Villager_\d+)$/,/^Pond_Base$/,/^Skater_\d+$/,/^Prop_(Lamp|Bench|Gift_\d+)$/,/^Tree_(Root|SpinGroup|Star|FairyBulb_\d+)$/,/^SP_TreePlaza_(Left|Right)$/,/^SP_TreeCollar_Root$/,/^SP_Collar_(Gear|SatGear)_\d+$/,/^SP_Orrery_(Root|Ring_\d+|SideGear_0)$/,/^SP_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^SP_PondBridge_Root$/,/^SP_GroundGear_[MS]$/,/^SP_Market_(GearPole|PoleGear)$/,/^SP_Cottage_(Wall|Roof)_[ABC]$/,/^SP_Cottage_(HandM|Gear_\d+)$/,/^SP_Carousel_(GearKit|RingGear)$/,/^SP_Windmill_(Root|Rotor)$/,/^SP_Airship_(Root|Prop(Rear|L|R))$/,/^SP_Balloon_(Red|Teal|Purple)$/,/^SP_MechBird_Root$/,/^SP_Bird_(Wing[LR]|BackGear)$/,/^ZOD_TreePlaza_(Left|Right)$/,/^ZOD_TreeSpiral_Root$/,/^ZOD_TreeGarlands_Root$/,/^ZOD_Garlands_(Outer|Waist)$/,/^ZOD_OrbitRing_(0|1|Top0|Top1|CotB)$/,/^ZOD_StarTopper_Root$/,/^ZOD_Top_Star$/,/^ZOD_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^ZOD_Cottage_(Wall|Roof)_[ABC]$/,/^ZOD_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^ZOD_Windmill_(Root|Rotor)$/,/^ZOD_Market_StarPole$/,/^ZOD_Pegasus_Root$/,/^ZOD_Peg_Wing[LR]$/];function wu(i){if(!i)return!1;for(let e of av)if(e.test(i))return!0;return!1}function op(i,e,t=!1){let n=i.index?i.toNonIndexed():i.clone();if(n.applyMatrix4(e),!n.attributes.position)return n.dispose(),null;n.attributes.normal||n.computeVertexNormals();let s=n.attributes.position.count;for(let o of Object.keys(n.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&!(t&&o==="uv1")&&n.deleteAttribute(o);return n.attributes.uv||n.setAttribute("uv",new st(new Float32Array(s*2),2)),t&&!n.attributes.uv1&&n.setAttribute("uv1",n.attributes.uv.clone()),n}function hs(i,e=new Set){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=a=>{if(!a||a===i)return!1;if(e.has(a))return!0;let l=typeof a.name=="string"&&a.name.startsWith("pine-");return!!(a.userData?.noBatch||a.userData?.landmarkId||a.userData?.clipEntity&&!l||a.isInstancedMesh||a.isLine||a.isLineSegments||a.isPoints||a.isSprite||a.isLight)},o=a=>{for(let l of[...a.children])if(!s(l))if(l.isMesh&&!Array.isArray(l.material)&&l.material&&l.geometry){if(l.children&&l.children.length>0){o(l);continue}let c=new nt().multiplyMatrices(t,l.matrixWorld),h=`${l.material.uuid}|${l.castShadow?1:0}|${l.receiveShadow?1:0}`,u=n.get(h);u||(u={mat:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,items:[]},n.set(h,u)),u.items.push({mesh:l,relMat:c})}else o(l)};o(i);for(let a of n.values()){if(a.items.length<2)continue;let l=a.items.some(d=>!!d.mesh.geometry?.attributes?.uv1),c=[];for(let d of a.items){let f=op(d.mesh.geometry,d.relMat,l);f&&c.push(f)}if(c.length<2){c.forEach(d=>d.dispose());continue}let h=ti(c,!1);if(c.forEach(d=>d.dispose()),!h)continue;let u=new P(h,a.mat);u.name=`${i.name||"Static"}_Batch`,u.castShadow=a.castShadow,u.receiveShadow=a.receiveShadow,u.userData.clipIgnore=!0,i.add(u);for(let d of a.items)d.mesh.parent&&d.mesh.parent.remove(d.mesh)}let r=a=>{for(let l of[...a.children])s(l)||l.isMesh||(r(l),l.children.length===0&&a.remove(l))};r(i)}function Tu(i){i.updateMatrixWorld(!0);let e=[],t=(n,s)=>{(s||wu(n.name))&&e.push(n);for(let o of n.children)t(o,!1)};t(i,!0);for(let n=e.length-1;n>=0;n--){let s=e[n],o=s.matrixWorld.clone().invert(),r=new Map,a=c=>{for(let h of[...c.children])if(!wu(h.name))if(h.isMesh&&!Array.isArray(h.material)&&h.material&&h.geometry){let u=new nt().multiplyMatrices(o,h.matrixWorld),d=`${h.material.uuid}|${h.castShadow?1:0}|${h.receiveShadow?1:0}`,f=r.get(d);f||(f={mat:h.material,castShadow:h.castShadow,receiveShadow:h.receiveShadow,items:[]},r.set(d,f)),f.items.push({mesh:h,relMat:u})}else a(h)};a(s);for(let c of r.values()){if(c.items.length<2)continue;let h=c.items.some(m=>!!m.mesh.geometry?.attributes?.uv1),u=[];for(let m of c.items){let x=op(m.mesh.geometry,m.relMat,h);x&&u.push(x)}if(u.length<2){u.forEach(m=>m.dispose());continue}let d=ti(u,!1);if(u.forEach(m=>m.dispose()),!d)continue;let f=new P(d,c.mat);f.name=`${s.name||"GLB"}_Merged_${c.mat.name||"Mat"}`,f.castShadow=c.castShadow,f.receiveShadow=c.receiveShadow,s.add(f);for(let m of c.items)m.mesh.parent&&m.mesh.parent.remove(m.mesh),m.mesh.geometry&&m.mesh.geometry.dispose()}let l=c=>{for(let h of[...c.children])wu(h.name)||h.isMesh||(l(h),h.children.length===0&&c.remove(h))};l(s)}}function Su(i,e=8,t={}){let n=t.defaultCastShadow!==!1,s=!!t.isMobile;i.traverse(o=>{if(!o.isMesh)return;o.castShadow=n,o.receiveShadow=!0;let r=o.material;if(!r)return;let a=r.name||"";for(let l of["map","normalMap","bumpMap","roughnessMap","metalnessMap","emissiveMap","aoMap"]){let c=r[l];c&&c.isTexture&&(c.anisotropy=e,c.needsUpdate=!0)}if(r.aoMap&&(r.aoMapIntensity=a.includes("Mat_SP_")||a.includes("Mat_ZOD_")?1.2:1.12),a.includes("SailCloth"))r.transparent=!0,r.opacity=.56,r.side=gt,r.depthWrite=!1,o.castShadow=!1;else if(a.includes("LanternGlass")){o.material=new Ve({name:r.name,color:16774364,transparent:!0,opacity:.3,roughness:.14,metalness:.08,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("GlassDome")){o.material=new Ve({name:r.name,color:16054783,transparent:!0,opacity:.32,roughness:.12,metalness:.05,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("IcePond")){let l=new Ve({name:r.name,color:11196656,emissive:new _e(2052718),emissiveIntensity:.14,map:r.map||null,bumpMap:r.bumpMap||null,bumpScale:.005,roughness:.2,metalness:.06,envMapIntensity:.55});o.material=l,o.castShadow=!1;return}if(a.includes("SnowIvory")&&(r.roughness=.94,r.metalness=0),r.normalMap){let l=r.normalMap.name||r.normalMap.source?.data?.name||"";/Bump/i.test(l)||!a.includes("Mat_SP_")&&r.normalMap?(r.bumpMap=r.normalMap,r.normalMap=null,r.bumpScale=.012,r.needsUpdate=!0):a.includes("Mat_SP_")&&r.normalScale&&r.normalScale.set(.28,.28)}if(a.includes("Mat_SP_BrassBright")?(r.metalness=.78,r.roughness=r.roughnessMap?.26:.22,r.envMapIntensity=2.25):a.includes("Mat_SP_Brass")||a.includes("GoldBrass")||a.includes("Brass")?(r.metalness=.74,r.roughness=r.roughnessMap?.32:.28,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Copper")||a.includes("CopperWarm")?(r.metalness=.76,r.roughness=r.roughnessMap?.3:.26,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Bronze")||a.includes("Mat_SP_Iron")?(r.metalness=.62,r.roughness=r.roughnessMap?.42:.36,r.envMapIntensity=1.85):a.includes("Mat_ZOD_Gold")?(r.metalness=.82,r.roughness=r.roughnessMap?.27:.24,r.envMapIntensity=2.65):a.includes("Mat_ZOD_Brass")||a.includes("Mat_ZOD_Copper")||a.includes("Mat_ZOD_CopperBronze")?(r.metalness=.84,r.roughness=r.roughnessMap?.27:.22,r.envMapIntensity=2.55):a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")?(r.metalness=.34,r.roughness=r.roughnessMap?.3:.25,r.envMapIntensity=1.95):(a.includes("Mat_ZOD_Bronze")||a.includes("Mat_ZOD_Iron"))&&(r.metalness=.68,r.roughness=r.roughnessMap?.36:.3,r.envMapIntensity=2),!s&&(a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")||a.includes("Mat_ZOD_DialRing")||a.includes("Mat_ZOD_Canopy")||a.includes("Mat_ZOD_Valance")||a.includes("Mat_ZOD_TrainPanel")||a.includes("Mat_ZOD_CarouselPlinth"))){let l=new Cn({name:r.name,color:r.color?r.color.clone():new _e(16777215),map:r.map||null,aoMap:r.aoMap||null,aoMapIntensity:r.aoMapIntensity||1.25,emissive:r.emissive?r.emissive.clone():new _e(0),emissiveMap:r.emissiveMap||null,emissiveIntensity:r.emissiveIntensity||0,roughness:a.includes("DialRing")?.34:.28,metalness:a.includes("DialRing")?.24:.34,clearcoat:a.includes("DialRing")?.58:.72,clearcoatRoughness:.14,envMapIntensity:a.includes("DialRing")?1.35:1.95});o.material=l}r.bumpMap&&typeof r.bumpScale=="number"&&r.bumpScale>.03&&(r.bumpScale=.03),a.includes("WindowGlow")?(r.emissiveIntensity=.68,o.castShadow=!1):a.includes("Bulb")?(r.emissiveIntensity=.72,o.castShadow=!1):a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")?(r.emissiveIntensity=1.55,o.castShadow=!1):a.includes("RibbonGlow")?(r.metalness=.06,r.roughness=.52,r.envMapIntensity=.52,r.emissiveIntensity=.16,o.castShadow=!1):a.includes("Mat_ZOD_DialRing")?(r.roughness=.34,r.metalness=.24,r.envMapIntensity=1.35):a.includes("Flame")&&(r.emissiveIntensity=1.8,o.castShadow=!1)})}async function rp(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Lo,n=Object.entries(sv);try{let s=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${i}${r}?v=25`);return Su(a.scene,e,{defaultCastShadow:!0}),Tu(a.scene),[o,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[GLB\u52A0\u8F7D] \u56DE\u9000\u81F3\u7A0B\u5E8F\u5316\u8D44\u4EA7:",s?.message||s),null}}async function ap(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Lo,n=Object.entries(ov);try{let s=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${i}${r}?v=25`),l=o==="train"||o==="carouselWindmill";return Su(a.scene,e,{defaultCastShadow:l}),Tu(a.scene),[o,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[\u84B8\u6C7D\u670B\u514BGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u673A\u68B0\u98CE\u683C\u5C42:",s?.message||s),null}}async function lp(i="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,s=new Lo,o=Object.entries(rv);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await s.loadAsync(`${i}${l}?v=48`),h=n?a==="train"||a==="carouselWindmill":!0;return Su(c.scene,e,{defaultCastShadow:h,isMobile:n}),Tu(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u661F\u5EA7GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u661F\u7A7A\u661F\u5EA7\u98CE\u683C\u5C42:",r?.message||r),null}}function ot(i,e,t=!1){let n=i?.getObjectByName(e);if(!n)return null;let s=n.clone(!0);if(s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1),t){let o=new Map;s.traverse(r=>{if(!r.isMesh||!r.material)return;let a=r.material.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("Flame")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow"))&&(o.has(r.material.uuid)||o.set(r.material.uuid,r.material.clone()),r.material=o.get(r.material.uuid))})}return s}function ll(i,e,t=.32,n=2.4,s=.25,o=2.4){let r=new Set;i.traverse(a=>{if(!a.isMesh||!a.material)return;let l=a.material;if(r.has(l.uuid))return;r.add(l.uuid);let c=l.name||"";c.includes("WindowGlow")?e.push({mat:l,day:t,night:n}):c.includes("Bulb")&&e.push({mat:l,day:s,night:o})})}function cp(i,e,t){let n=ot(i,"Prop_Lamp",!1)||new Ce;return ll(n,e,.45,2.75,.4,2.9),n}function hp(i,e,t,n,s,o,r,a){let l=new Ce;l.position.set(-3.05,.02,2.05),a(l,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let c=ot(t.pond,"Pond_Base");c&&l.add(c);let h=[];for(let x=0;x<=56;x++){let y=Co(x/56*Math.PI*2,1.18,.72);h.push(new U(y.x,.156,y.z))}let u=new Gn(new tt().setFromPoints(h),new Ut({color:16777215,transparent:!0,opacity:.55}));l.add(u);let d=ot(t.props,"Prop_Bench");d&&(d.position.set(-.35,.14,1.48),d.rotation.y=Math.PI,l.add(d));let f=cp(t.props,s,o);f.position.set(1.92,.12,-.58);let m=cp(t.props,s,o);m.position.set(-1.95,.12,-.45),l.add(f,m),r(l,"pond"),i.add(l)}function up(i,e,t,n,s,o,r,a,l,c,h){let u=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],d=null,f=null,m=null,x=[];return u.forEach((y,p)=>{let b=new Ce;b.position.set(y.x,.02,y.z),b.rotation.y=y.rot,b.scale.setScalar(y.scale),c(b,y.interactive?"cottage-03":`cottage-${p}`,"cottage",["terrain"],.06),ei(b,t,2.35,1.98,.01,h);let v=ot(n.cottage,"Cottage_Root",y.interactive),g=null;if(v){b.add(v),ll(v,o,.68,2.55,.65,2.6);let S=v.getObjectByName("Cottage_RoofPivot");g=v.getObjectByName("Cottage_RoofLocal")||S||v;let T=g,R=new vt;if(R.position.set(.52,1.24,-.22),T.add(R),a.push(R),y.interactive){d=S,m=v.getObjectByName("Cottage_Flame"),f=new fn(16751421,.8,4,1.5),f.position.set(-.1,.76,0),b.add(f);let _=new fn(16758100,.15,4.6,1.8);_.position.set(0,.9,1.18),b.add(_),r.push({light:_,day:0,night:1.8}),l(b,"cottage")}else{let _=v.getObjectByName("Cottage_Interior");_&&(_.visible=!1)}}let w=new Yt(new Qt(new Qe(1.72,1.06,1.36),24),new Ut({color:10373691,transparent:!0,opacity:y.interactive?.72:.56}));w.position.y=.73,w.visible=!1,b.add(w),s.push(w),x.push({root:b,roofLocal:g,interactive:y.interactive,idx:p}),y.parent.add(b)}),{cottageNodes:x,update(y,p,b){if(d&&(d.rotation.x=-y*1.04),f){let v=.85+Math.sin(p*14)*.14+Math.cos(p*21)*.08;m&&m.scale.set(1,v,1),f.intensity=(.9+b*2.1+y*2.6)*v}}}}function dp(i,e,t,n,s,o,r,a,l){let c=new Ce;c.position.set(3.42,.02,2.24);let h=new P(new Et(3.48,2.7),e.marketCourtyard);h.rotation.x=-Math.PI*.5,h.position.set(0,.006,.04),h.receiveShadow=!0,l(h),c.add(h);let u=[{x:-.82,z:-.78,rot:.16,node:"Market_Stall_Cocoa"},{x:.84,z:-.78,rot:-.16,node:"Market_Stall_Bakery"},{x:-1.04,z:.34,rot:.52,node:"Market_Stall_Gifts"},{x:1.06,z:.34,rot:-.52,node:"Market_Stall_Florist"}],d=[];u.forEach((w,S)=>{let T=new Ce;T.position.set(w.x,0,w.z),T.rotation.y=w.rot,T.scale.setScalar(.65),a(T,`market-stall-${S}`,"market",["terrain"],.05),ei(T,e,1.56,1,.015,l);let R=ot(t.market,w.node,!0);R&&(T.add(R),R.traverse(E=>{if(!E.isMesh||!E.material)return;(E.material.name||"").includes("Bulb")&&(d.push(E.material),s.push({mat:E.material,day:.72,night:2.5}))}));let _=new Yt(new Qt(new Qe(1.18,.44,.58),24),new Ut({color:10373691,transparent:!0,opacity:.62}));_.position.y=.22,_.visible=!1,T.add(_),n.push(_),c.add(T)});let f=[[-1.56,.56],[-1.3,-1.08],[1.32,-1.08],[1.56,.56]],m=[],x=f.map(([w,S])=>{let T=new P(new Fe(.024,.028,1.05,6),e.barkDark);return T.position.set(w,.525,S),T.castShadow=!0,l(T),c.add(T),m.push(T),new U(w,1.02,S)}),y=[10373691,14262347,4024915,16117739],p=e.lanternBulb.clone();d.push(p),s.push({mat:p,day:.75,night:2.6});for(let w=0;w<x.length-1;w++){let S=x[w],T=x[w+1],R=new U((S.x+T.x)*.5,.84,(S.z+T.z)*.5),_=new Nn([S,R,T]),E=new Gn(new tt().setFromPoints(_.getPoints(16)),new Ut({color:7096368}));l(E),c.add(E);for(let I=1;I<=5;I++){let k=_.getPoint(I/6),F=new P(new Tt(.052,.11,3),new Ve({color:y[(I+w)%y.length],roughness:.88}));if(F.position.set(k.x,k.y-.05,k.z),F.rotation.z=Math.PI,l(F),c.add(F),I%2===1){let C=new P(new et(.026,6,5),p);C.position.set(k.x,k.y-.015,k.z),l(C),c.add(C)}}}let b=[];[{x:-.56,z:-.24,rot:Math.PI+.2},{x:.54,z:-.26,rot:Math.PI-.25},{x:-.58,z:.64,rot:-1.1},{x:.62,z:.6,rot:1.1},{x:.02,z:.26,rot:2.9}].forEach((w,S)=>{let T=ot(t.market,`Market_Villager_${S%3}`);T&&(T.position.set(w.x,.01,w.z),T.rotation.y=w.rot,c.add(T),b.push(T))});let g=new fn(16760420,.5,5.4,1.6);return g.position.set(0,1.35,0),c.add(g),o.push({light:g,day:.5,night:2.8}),r(c,"market"),i.add(c),{marketRoot:c,poleCoords:f,woodPoles:m,update(w,S,T){b.forEach((R,_)=>{let E=T?.16:.035,I=T?9.5:2.1;R.rotation.z=Math.sin(w*I+_*1.4)*E,R.position.y=.01+(T?Math.abs(Math.sin(w*8+_))*.09:0)}),T?d.forEach((R,_)=>{R.emissiveIntensity=1.6+Math.sin(w*16+_*.8)*1.1}):d.forEach(R=>{R.emissiveIntensity=ze(.72,2.5,S)})}}}function fp(i,e,t,n,s,o,r){let a=new Ce;a.position.set(-4.15,.02,-4.08),a.scale.setScalar(.65),o(a,"carousel","carousel",["terrain"],.08),ei(a,e,3,3,.008,r);let l=ot(t.carouselWindmill,"Carousel_Root",!0),c=null,h=[],u=[];if(l){a.add(l),c=l.getObjectByName("Carousel_Deck");for(let f=0;f<6;f++){let m=l.getObjectByName(`Carousel_Horse_${f}`);m&&h.push({group:m,baseY:m.position.y,phase:f*1.05})}let d=new Set;l.traverse(f=>{f.isMesh&&f.material&&(f.material.name||"").includes("Bulb")&&!d.has(f.material.uuid)&&(d.add(f.material.uuid),u.push(f.material))})}return s(a,"carousel"),i.add(a),{root:a,deck:c,update(d,f,m,x){c&&(c.rotation.y=-d),h.forEach(y=>{y.group.position.y=y.baseY+Math.sin(d*2.5+y.phase)*.16}),u.forEach((y,p)=>{let b=x?(Math.sin(f*18+p*.9)*.5+.5)*2.2:0;y.emissiveIntensity=ze(.35,2.2,m)+b})}}}function pp(i,e,t,n,s,o,r,a,l,c,h,u,d){let f=new Ce;f.scale.setScalar(1.22),h(f,"train-engine","train",["terrain","plaza","pond-base"],.04);let m=ot(s.train,"Train_Engine",!0),x=[],y=[];if(m){f.add(m),ll(m,a,.4,2.3,.35,2.6);for(let C=0;C<6;C++){let z=m.getObjectByName(`Train_Wheel_${C}`);z&&x.push(z)}let k=m.getObjectByName("Train_Rod_L"),F=m.getObjectByName("Train_Rod_R");k&&y.push(k),F&&y.push(F)}let p=new vt;p.position.set(0,.96,.43),f.add(p);let b=new To(16767628,.8,10.5,Math.PI*.24,.58,1.35);b.position.set(0,.56,.62);let v=new vt;v.position.set(0,.02,4.2),f.add(b,v),b.target=v,l.push({light:b,day:.9,night:22});let g=new fn(16765562,.15,2.4,1.8);g.position.set(0,.56,.78),f.add(g),l.push({light:g,day:.15,night:2.2}),c(f,"train");let w=new Ce;w.scale.setScalar(1.22),h(w,"train-tender","train",["terrain","plaza","pond-base"],.04);let S=ot(s.train,"Train_Tender");S&&w.add(S),c(w,"train");let T=["Train_Coach_Red","Train_Coach_Green"].map((k,F)=>{let C=new Ce;C.scale.setScalar(1.22),h(C,`train-car-${F}`,"train",["terrain","plaza","pond-base"],.04);let z=ot(s.train,k,!0);return z&&(C.add(z),ll(z,a,.4,2.3,.3,2.4)),c(C,"train"),C}),R=[{obj:f,offset:0},{obj:w,offset:.96},{obj:T[0],offset:2.02},{obj:T[1],offset:3.3}];R.forEach(k=>t.add(k.obj));let _=new U,E=r.getLength(),I=1;return{chimneyAnchor:p,currentPos:_,setMorphScale(k){I=k},update(k,F,C,z,N,j,W=0){let Y=I>.015,Q=!z&&Math.abs(_.x)<.98,ee=N>35&&!Q&&z;b.intensity=ee?ze(.9,22,W):0,g.intensity=ee?ze(.15,2.2,W):0,m&&(m.visible=Y,m.scale.setScalar(Math.max(.01,I))),R.forEach((oe,X)=>{let ne=((k-oe.offset/E)%1+1)%1,A=r.getPointAt(ne),M=r.getTangentAt(ne),B=z?j>.05?A.x<0?e:t:i:A.x<0?e:t;oe.obj.parent!==B&&B.add(oe.obj);let V=!z&&Math.abs(A.x)<.98;X===0?(oe.obj.visible=!0,oe.obj.scale.setScalar(1.22)):(oe.obj.visible=N>35&&!V&&Y,oe.obj.scale.setScalar(1.22*Math.max(.01,I)));let q=B===i?A.y+.02+j*d[4].offsetY:A.y+.02;oe.obj.position.set(A.x,q,A.z),oe.obj.rotation.set(0,Math.atan2(M.x,M.z),0),X===0&&_.set(A.x,q,A.z)});let Z=F*5.2*C;x.forEach(oe=>oe.rotation.x=Z),y.forEach(oe=>{oe.position.y=.14+Math.sin(Z)*.04,oe.position.z=.02+Math.cos(Z)*.045})}}}function mp(i,e,t,n){let o=[{offset:0,rx:1.18,rz:.74},{offset:Math.PI*2/3,rx:1.12,rz:.7},{offset:Math.PI*4/3,rx:1.06,rz:.66}].map((r,a)=>{let l=ot(e.pond,`Skater_${a}`)||new Ce;return n(l,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l,"pond"),i.add(l),{root:l,...r}});return{update(r,a,l,c){for(let h of o){let u=Co(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll+Math.sin(l*4.5+h.offset)*.04}}}}function gp(i,e=14340290){let t=i.paperSnow.clone();return t.color=new _e(e),t.roughness=.94,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2,t}function cl(i,e,t,n,s,o,r){let a=new Nn(e.map(([l,c])=>new U(l,.014,c)));for(let l=0;l<n;l++){let c=n===1?.5:l/(n-1),h=a.getPointAt(c),u=a.getTangentAt(c).normalize(),d=new U(-u.z,0,u.x),f=l%2===0?3:2,m=t*.92/(f===3?3:2.15);for(let x=0;x<f;x++){let y=(x-(f-1)*.5)*(m+.025),p=new P(Me(m,.022,.165,.01,1),(l+x)%2===0?s:o);p.position.set(h.x+d.x*y,.013,h.z+d.z*y),p.rotation.y=Math.atan2(u.x,u.z)+((l*7+x*3)%5-2)*.02,p.receiveShadow=!0,r(p),i.add(p)}}}function yp(i,e){let t=new Ce,n=new P(new et(.18,12,10),i.paperSnow);n.position.y=.14,n.scale.set(1.06,.88,1.06),n.castShadow=!0,n.receiveShadow=!0;let s=new P(new et(.125,12,10),i.paperSnow);s.position.y=.35,s.castShadow=!0;let o=new P(new jt(.105,.028,7,14),i.crimson);o.rotation.x=Math.PI*.5,o.position.y=.268;let r=new P(Me(.046,.145,.024,.008,1),i.crimson);r.position.set(.068,.195,.088),r.rotation.set(-.26,.18,-.22);let a=new P(new et(.116,12,8),e);a.scale.set(1.02,.86,1.02),a.position.set(0,.43,-.01),a.rotation.x=-.18;let l=new P(new jt(.108,.024,7,14),i.paperSnow);l.rotation.x=Math.PI*.5,l.position.set(0,.41,-.008),l.rotation.x=Math.PI*.5-.16;let c=new P(new et(.036,8,6),i.paperSnow);c.position.set(0,.525,-.032);let h=new P(new Tt(.022,.11,7),new Ve({color:14250806,roughness:.85}));h.rotation.x=Math.PI*.5,h.position.set(0,.345,.142);for(let u of[-.044,.044]){let d=new P(new et(.016,6,5),i.coal);d.position.set(u,.378,.114),t.add(d)}for(let u=-2;u<=2;u++){let d=new P(new et(.0085,5,4),i.coal);d.position.set(u*.024,.305+Math.abs(u)*.006,.12-Math.abs(u)*.008),t.add(d)}for(let u of[.185,.12]){let d=new P(new et(.018,6,5),i.coal);d.position.set(0,u,.178),t.add(d)}for(let u of[-1,1]){let d=new P(new Fe(.01,.015,.22,5),i.barkDark);d.position.set(u*.195,.225,.01),d.rotation.z=u*-.95;let f=new P(new Fe(.006,.009,.075,4),i.barkDark);f.position.set(u*.26,.275,.01),f.rotation.z=u*-.35,t.add(d,f)}return t.add(n,s,o,r,a,l,c,h),t}function xp(i){let e=new Ce;for(let o of[-.145,.145]){let r=new P(Me(.024,.024,.56,.008,1),i.metalDark);r.position.set(o,.025,0);let a=new P(new jt(.06,.012,6,12,Math.PI*1.05),i.metalDark);a.rotation.y=Math.PI*.5,a.position.set(o,.078,.26);for(let l of[-.17,.11]){let c=new P(new Qe(.022,.09,.022),i.barkDark);c.position.set(o,.07,l),e.add(c)}e.add(r,a)}let t=new P(new Fe(.011,.011,.3,6),i.barkDark);t.rotation.z=Math.PI*.5,t.position.set(0,.115,.28),e.add(t);for(let o=-1;o<=1;o++){let r=new P(Me(.092,.024,.46,.008,1),i.woodClapboard);r.position.set(o*.104,.12,-.02),r.castShadow=!0,e.add(r)}let n=[{x:-.04,y:.185,z:-.08,s:[.15,.12,.15],r:.16,mat:i.crimson},{x:.08,y:.175,z:.06,s:[.12,.1,.12],r:-.28,mat:i.feltGreen},{x:-.02,y:.285,z:-.06,s:[.1,.095,.1],r:.45,mat:i.crimson}];for(let o of n){let r=new P(Me(o.s[0],o.s[1],o.s[2],.012,1),o.mat);r.position.set(o.x,o.y,o.z),r.rotation.y=o.r,r.castShadow=!0;let a=new P(new Qe(o.s[0]+.012,o.s[1]+.008,.022),i.goldFoil);a.position.copy(r.position),a.rotation.y=o.r,e.add(r,a)}let s=new P(new Tt(.05,.16,6),i.feltGreenLight);return s.rotation.set(.9,.4,.25),s.position.set(.09,.16,-.14),e.add(s),e}function _p(i,e=1){let t=new Ce;[[0,.16,0,.21],[-.16,.12,.07,.15],[.16,.12,-.06,.16]].forEach(([s,o,r,a],l)=>{let c=new P(new vi(a,1),l===0?i.feltGreen:i.feltGreenLight);c.scale.set(1.12,.94,1.06),c.position.set(s,o,r),c.castShadow=!0,c.receiveShadow=!0,t.add(c);for(let u=0;u<5;u++){let d=u/5*Math.PI*2+l*.5,f=new P(new Tt(a*.44,a*.92,4),i.feltGreen);f.position.set(s+Math.cos(d)*a*.72,o+.01,r+Math.sin(d)*a*.72),f.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),t.add(f)}let h=new P(new et(a*.78,10,8),i.paperSnow);h.scale.set(1.08,.42,.96),h.position.set(s,o+a*.68,r),t.add(h)});for(let[s,o,r]of[[-.08,.22,.17],[-.03,.25,.18],[.1,.19,.16],[.02,.27,-.13]]){let a=new P(new et(.03,6,5),i.crimson);a.position.set(s,o,r),t.add(a)}return t.scale.setScalar(e*1.18),t}function vp(i,e){let t=new Ce,n=new P(new Fe(.065,.085,.07,8),i.stoneBase);n.position.y=.035;let s=new P(new Fe(.022,.026,.78,6),i.metalDark);s.position.y=.42,s.castShadow=!0;for(let a of[.74,-.74]){let l=new P(Me(.36,.056,.026,.008,1),i.paperSnow);l.position.set(0,.72,.02),l.rotation.z=a,t.add(l);for(let c of[-.12,.12]){let h=new P(new Qe(.075,.059,.028),i.crimson);h.position.set(Math.cos(a)*c,.72+Math.sin(a)*c,.02),h.rotation.z=a,t.add(h)}}let o=new P(new Qe(.28,.026,.026),i.metalDark);o.position.set(0,.5,.02),t.add(o);let r=i.lanternBulb.clone();r.color=new _e(15224127),r.emissive=new _e(15088686),e.push({mat:r,day:.35,night:2.2});for(let a of[-.11,.11]){let l=new P(new Fe(.052,.052,.04,10),i.metalDark);l.rotation.x=Math.PI*.5,l.position.set(a,.49,.026);let c=new P(new et(.036,8,6),r);c.position.set(a,.49,.048),t.add(l,c)}return t.add(n,s),t}function lv(i){let e=new Ce,t=new P(Me(.24,.35,.026,.008,1),i.barkDark);t.position.set(0,.175,.048),t.rotation.x=-.18,t.castShadow=!0;let n=new P(Me(.24,.35,.026,.008,1),i.barkDark);n.position.set(0,.175,-.048),n.rotation.x=.18,n.castShadow=!0,e.add(t,n);let s=new P(new Et(.18,.24),i.twilightBlue);s.position.set(0,.015,.016),t.add(s);for(let[o,r]of[[.065,.11],[.02,.13],[-.025,.095],[-.065,.12]]){let a=new P(new Et(r,.012),i.paperSnow);a.position.set(0,o,.002),s.add(a)}return e}function Ep(i,e="gifts"){let t=new Ce,n=new P(Me(.32,.14,.24,.012,1),i.woodClapboard);n.position.y=.07,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new P(Me(.34,.028,.26,.008,1),i.barkDark);if(s.position.y=.138,t.add(s),e==="gifts")for(let[o,r,a,l,c]of[[-.07,.2,.01,[.11,.11,.11],i.crimson],[.07,.19,-.02,[.1,.1,.1],i.feltGreen],[0,.26,.01,[.09,.09,.09],i.crimson]]){let h=new P(Me(l[0],l[1],l[2],.01,1),c);h.position.set(o,r,a),h.castShadow=!0;let u=new P(new Qe(l[0]+.01,l[1]+.008,.018),i.goldFoil);u.position.copy(h.position),t.add(h,u)}else for(let[o,r]of[[-.08,-.04],[.02,-.04],[-.05,.05],[.06,.04]]){let a=new P(new Fe(.032,.028,.072,8),i.crimson);a.position.set(o,.17,r);let l=new P(new Fe(.026,.026,.012,8),i.paperSnow);l.position.set(o,.208,r),t.add(a,l)}return t}function Mp(i){let e=new Ce;for(let o of[-.17,.17])for(let r of[-.07,.07]){let a=new P(Me(.032,.34,.032,.008,1),i.barkDark);a.position.set(o,.17,r),a.castShadow=!0,e.add(a)}let t=new P(Me(.37,.026,.17,.006,1),i.barkDark);t.position.y=.026,e.add(t);for(let o=0;o<3;o++){let r=o===2?3:4;for(let a=0;a<r;a++){let l=new P(new Fe(.034,.034,.16,7),(a+o)%2===0?i.cottageWood:i.woodClapboard);l.rotation.x=Math.PI*.5,l.position.set(-((r-1)*.074)*.5+a*.074,.072+o*.068,0),e.add(l)}}let n=new Ce;n.position.set(.32,.135,.01);let s=new P(new Fe(.088,.088,.26,12),i.woodClapboard);s.scale.set(1.06,1,1.06),s.castShadow=!0,n.add(s);for(let o of[-.075,.075]){let r=new P(new jt(.095,.011,6,14),i.metalDark);r.rotation.x=Math.PI*.5,r.position.y=o,n.add(r)}return e.add(n),e}function cv(i,e=1){let t=new Ce,n=[[0,.08,0,.16,1.25,.72,.98],[.18,.055,.08,.105,1.18,.65,1],[-.14,.045,.11,.085,1.12,.62,.95]];for(let[s,o,r,a,l,c,h]of n){let u=new P(new Ua(a,0),i.stoneBase);u.scale.set(l,c,h),u.position.set(s,o,r),u.castShadow=!0,u.receiveShadow=!0;let d=new P(new et(a*.82,8,6),i.paperSnow);d.scale.set(l*.94,.3,h*.9),d.position.set(s,o+a*c*.85,r),t.add(u,d)}return t.scale.setScalar(e),t}function hv(i,e=.65){let t=new Ce,n=new P(new Fe(.05,.08,.3,6),i.barkDark);n.position.y=.15,t.add(n);for(let o=0;o<3;o++){let r=new P(ls(.46-o*.1,.56-o*.06,8,.76),o%2===0?i.feltGreen:i.feltGreenLight);r.position.y=.48+o*.3,r.castShadow=!0,r.receiveShadow=!0;let a=new P(ls(.47-o*.1,.1,8,.8),i.paperSnow);a.position.y=.25+o*.3,t.add(r,a)}let s=new P(new Tt(.12,.18,8),i.paperSnow);return s.position.y=1.38,t.add(s),t.scale.setScalar(e),t}function bp(i,e,t,n,s,o,r){let a=gp(s,12628382),l=gp(s,11180678);cl(i,[[-.2,1.56],[-.2,2.58],[-.2,3.62]],.42,11,a,l,r),cl(e,[[.2,1.56],[.2,2.58],[.2,3.62]],.42,11,l,a,r),cl(i,[[-1.92,-.18],[-2.35,-.12],[-2.8,.22],[-3.04,.82]],.38,10,a,l,r),cl(e,[[1.92,-.18],[2.46,.02],[2.98,.36],[3.38,.86],[3.43,1.44]],.38,13,l,a,r);let c=yp(s,s.crimson);c.position.set(-2.08,.02,.44),c.rotation.y=.65,r(c),t.add(c);let h=yp(s,s.feltGreen);h.position.set(2.14,.02,.76),h.rotation.y=-.35,r(h),n.add(h);let u=xp(s);u.position.set(1.26,.02,1.98),u.rotation.y=.62,r(u),n.add(u);let d=xp(s);d.position.set(4.18,.02,-.02),d.rotation.y=-.45,r(d),n.add(d);let f=Mp(s);f.position.set(5.48,.02,-2.62),f.rotation.y=-.32,r(f),n.add(f);let m=Mp(s);m.position.set(-2.22,.02,-2.96),m.rotation.y=.16,r(m),t.add(m);let x=[[-6.62,.02,.18,.85],[-6.38,.02,-.78,.76]];for(let[_,E,I,k]of x){let F=_p(s,k);F.position.set(_,E,I),r(F),t.add(F)}let y=[[6.62,.02,.22,.85],[6.35,.02,-2.62,.82],[1.32,.02,3.42,.74]];for(let[_,E,I,k]of y){let F=_p(s,k);F.position.set(_,E,I),r(F),n.add(F)}let p=vp(s,o);p.position.set(5.16,.02,4.84),p.rotation.y=-.3,p.scale.setScalar(1.2),r(p),n.add(p);let b=vp(s,o);b.position.set(-6.42,.02,2.32),b.rotation.y=.45,b.scale.setScalar(1.12),r(b),t.add(b);let v=lv(s);v.position.set(3.44,.02,3.46),v.rotation.y=-.18,r(v),n.add(v);let g=Ep(s,"gifts");g.position.set(2.46,.02,3.44),g.rotation.y=.35,r(g),n.add(g);let w=Ep(s,"cocoa");w.position.set(4.38,.02,3.44),w.rotation.y=-.32,r(w),n.add(w);let S=Er(s);S.position.set(4.12,.02,-2.35),S.rotation.y=-.22,r(S),n.add(S);let T=[[t,-5.65,.02,4.74,.92],[t,-2.5,.02,4.82,.8],[n,2.75,.02,4.82,.88],[n,5.62,.02,4.78,.86]];for(let[_,E,I,k,F]of T){let C=cv(s,F);C.position.set(E,I,k),r(C),_.add(C)}let R=[[t,-6.96,.02,-.92,.56],[t,-5.85,.02,-4.42,.6],[n,6.96,.02,-.92,.56]];for(let[_,E,I,k,F]of R){let C=hv(s,F);C.position.set(E,I,k),ei(C,s,.9,.9,.008,r),r(C),_.add(C)}}function hl(i){let e=qe(i,0,1);return{atmosphere:Rt(0,.45,e),core:Rt(.02,.36,e),treeStarOut:1-Rt(.1,.3,e),orrery:Rt(.22,.56,e),bridge:Rt(.16,.56,e),ground:Rt(.2,.58,e),buildings:Rt(.26,.7,e),market:Rt(.28,.64,e),trainPaper:1-Rt(.42,.62,e),trainSteam:Rt(.46,.74,e),aerial:Rt(.55,1,e),sky:Rt(.24,.86,e)}}function br(i){let e=qe(i,0,1);return{atmosphere:Rt(0,.45,e),core:Rt(.04,.38,e),treeStarOut:1-Rt(.12,.32,e),topper:Rt(.22,.56,e),pond:Rt(.16,.54,e),buildings:Rt(.26,.7,e),market:Rt(.28,.64,e),trainPaper:1-Rt(.42,.62,e),trainZodiac:Rt(.46,.74,e),sky:Rt(.4,.96,e)}}function ul(i,e="steampunk"){let t=qe(i,0,1);return t<.04?"\u7AE5\u8BDD\u7EB8\u827A":e==="constellation"?t<.22?"\u661F\u76D8\u521D\u542F":t<.42?"\u661F\u8F68\u7F20\u7ED5":t<.62?"\u5929\u6587\u843D\u6210":t<.8?"\u661F\u8FB0\u63A5\u8F68":t<.96?"\u94F6\u6CB3\u964D\u4E34":"\u661F\u7A7A\u661F\u5EA7":t<.22?"\u53D1\u6761\u89C9\u9192":t<.42?"\u9F7F\u8F6E\u5EF6\u5C55":t<.62?"\u673A\u68B0\u91CD\u6784":t<.8?"\u84B8\u6C7D\u63A5\u8F68":t<.96?"\u98DE\u8247\u5347\u7A7A":"\u84B8\u6C7D\u670B\u514B"}function Ru(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function uv(i,e){let t=i.index?i.toNonIndexed():i.clone();t.applyMatrix4(e),t.attributes.normal||t.computeVertexNormals();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);return t}function dv(){if(typeof document>"u")return null;let i=128,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n,s,0,n,s,n*.65);o.addColorStop(0,"rgba(255,250,235,0.95)"),o.addColorStop(.22,"rgba(255,232,188,0.40)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=n*.88,a=n*.82,l=n*.11;t.beginPath(),t.moveTo(n,s-r),t.quadraticCurveTo(n+l,s-l,n+a,s),t.quadraticCurveTo(n+l,s+l,n,s+r),t.quadraticCurveTo(n-l,s+l,n-a,s),t.quadraticCurveTo(n-l,s-l,n,s-r),t.closePath(),t.fillStyle="rgba(255,252,240,0.96)",t.fill();let c=new dn(e);return c.colorSpace=bt,c}function wp(i,e,t,n,s,o,r){let a=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];i.strokeStyle=o,i.lineWidth=Math.max(2.5,n*.014),i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(1.4,n*.006),i.beginPath(),i.arc(e,t,n*.965,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(2.2,n*.011),i.beginPath(),i.arc(e,t,s,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(1.2,n*.005),i.beginPath(),i.arc(e,t,s*.96,0,Math.PI*2),i.stroke();for(let h=0;h<60;h++){let u=h/60*Math.PI*2-Math.PI*.5,d=h%5===0,f=d?n*.925:n*.942,m=n*.965;i.lineWidth=d?Math.max(2,n*.009):Math.max(1,n*.004),i.beginPath(),i.moveTo(e+Math.cos(u)*f,t+Math.sin(u)*f),i.lineTo(e+Math.cos(u)*m,t+Math.sin(u)*m),i.stroke()}let l=(n*.93+s)*.5,c=Math.round((n-s)*.62);i.fillStyle=r,i.font=`600 ${c}px Georgia, "Times New Roman", serif`,i.textAlign="center",i.textBaseline="middle";for(let h=0;h<12;h++){let u=h/12*Math.PI*2-Math.PI*.5;i.save(),i.translate(e+Math.cos(u)*l,t+Math.sin(u)*l),i.rotate(u+Math.PI*.5),i.fillText(a[h],0,0),i.restore()}}function fv(){if(typeof document>"u")return null;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5;wp(t,n,s,488,382,"rgba(242,208,142,0.92)","rgba(248,220,162,0.95)"),t.strokeStyle="rgba(232,192,122,0.55)",t.lineWidth=3;for(let a=0;a<72;a++){let l=a/72*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*490,s+Math.sin(l)*490),t.lineTo(n+Math.cos(l)*504,s+Math.sin(l)*504),t.stroke()}t.strokeStyle="rgba(238,200,132,0.52)",t.lineWidth=2.2;for(let a of[318,246,168,92])t.beginPath(),t.arc(n,s,a,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(232,194,126,0.34)",t.lineWidth=1.6;for(let a=0;a<12;a++){let l=a/12*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*52,s+Math.sin(l)*52),t.lineTo(n+Math.cos(l)*380,s+Math.sin(l)*380),t.stroke()}let o=[{rx:354,ry:174,rot:-.34,beads:[.35,2.38,4.72]},{rx:326,ry:196,rot:.42,beads:[.95,3.65]},{rx:274,ry:230,rot:-.18,beads:[1.72,5.25]}];for(let a of o){t.save(),t.translate(n,s),t.rotate(a.rot),t.strokeStyle="rgba(246,216,154,0.72)",t.lineWidth=2.6,t.beginPath(),t.ellipse(0,0,a.rx,a.ry,0,0,Math.PI*2),t.stroke();for(let l of a.beads){let c=Math.cos(l)*a.rx,h=Math.sin(l)*a.ry,u=t.createRadialGradient(c,h,0,c,h,16);u.addColorStop(0,"rgba(255,246,214,0.98)"),u.addColorStop(.45,"rgba(242,202,130,0.78)"),u.addColorStop(1,"rgba(242,202,130,0.0)"),t.fillStyle=u,t.beginPath(),t.arc(c,h,16,0,Math.PI*2),t.fill()}t.restore()}t.fillStyle="rgba(248,220,162,0.85)",t.beginPath();for(let a=0;a<16;a++){let l=a/16*Math.PI*2,c=a%2===0?52:18,h=n+Math.cos(l)*c,u=s+Math.sin(l)*c;a===0?t.moveTo(h,u):t.lineTo(h,u)}t.closePath(),t.fill();let r=new dn(e);return r.colorSpace=bt,r.anisotropy=4,r}function pv(){if(typeof document>"u")return null;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5;wp(t,n,s,474,344,"rgba(236,196,128,0.92)","rgba(246,214,154,0.95)");let o=36;t.strokeStyle="rgba(232,190,122,0.78)",t.lineWidth=4,t.beginPath();for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=(a+.25)/o*Math.PI*2,h=(a+.55)/o*Math.PI*2,u=(a+.8)/o*Math.PI*2,d=286,f=318;a===0?t.moveTo(n+Math.cos(l)*d,s+Math.sin(l)*d):t.lineTo(n+Math.cos(l)*d,s+Math.sin(l)*d),t.lineTo(n+Math.cos(c)*f,s+Math.sin(c)*f),t.lineTo(n+Math.cos(h)*f,s+Math.sin(h)*f),t.lineTo(n+Math.cos(u)*d,s+Math.sin(u)*d)}t.closePath(),t.stroke(),t.strokeStyle="rgba(238,198,132,0.74)",t.lineWidth=7.5;for(let a=0;a<8;a++){let l=a/8*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*84,s+Math.sin(l)*84),t.lineTo(n+Math.cos(l)*284,s+Math.sin(l)*284),t.stroke()}t.lineWidth=6,t.beginPath(),t.arc(n,s,242,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,88,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(248,220,164,0.88)",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(-.9)*235,s+Math.sin(-.9)*235),t.stroke(),t.lineWidth=7,t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(-2.45)*320,s+Math.sin(-2.45)*320),t.stroke();let r=new dn(e);return r.colorSpace=bt,r.anisotropy=4,r}function mv(){if(typeof document>"u")return null;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=24,r=418,a=486,l=336,c=114;t.fillStyle="rgba(222,174,104,0.90)",t.beginPath();for(let m=0;m<o;m++){let x=m/o*Math.PI*2,y=(m+.16)/o*Math.PI*2,p=(m+.52)/o*Math.PI*2,b=(m+.68)/o*Math.PI*2;m===0?t.moveTo(n+Math.cos(x)*r,s+Math.sin(x)*r):t.lineTo(n+Math.cos(x)*r,s+Math.sin(x)*r),t.lineTo(n+Math.cos(y)*a,s+Math.sin(y)*a),t.lineTo(n+Math.cos(p)*a,s+Math.sin(p)*a),t.lineTo(n+Math.cos(b)*r,s+Math.sin(b)*r)}t.closePath(),t.fill(),t.save(),t.globalCompositeOperation="destination-out";let h=6,u=.13;for(let m=0;m<h;m++){let x=m/h*Math.PI*2+u,y=(m+1)/h*Math.PI*2-u;t.beginPath(),t.arc(n,s,l,x,y,!1),t.arc(n,s,c,y,x,!0),t.closePath(),t.fill()}t.beginPath(),t.arc(n,s,48,0,Math.PI*2),t.fill(),t.restore(),t.strokeStyle="rgba(255,228,168,0.92)",t.lineWidth=4.5,t.beginPath(),t.arc(n,s,r-12,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,l+8,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,c-8,0,Math.PI*2),t.stroke(),t.fillStyle="rgba(255,236,184,0.85)";let d=(r+l)*.5;for(let m=0;m<12;m++){let x=m/12*Math.PI*2;t.beginPath(),t.arc(n+Math.cos(x)*d,s+Math.sin(x)*d,8,0,Math.PI*2),t.fill()}let f=new dn(e);return f.colorSpace=bt,f.anisotropy=4,f}function gv(i,e){let t=Ru(188907),n=[],s=[],o=[],r=[],a=new nt,l=new hn,c=new U,h=new U(1,1,1),u=new U(0,1,0),d=new Qe(1,1,1),f=new Fe(1,1,1,12),m=new Tt(1,1,4),x=new et(1,14,10,0,Math.PI*2,0,Math.PI*.5),y=new Fe(1,1,.12,16),p=(Z,oe,X,ne,A,M,B,V,q,re,$=0,le=0)=>{let L=Math.sin(X),se=Math.cos(X),K=L*ne+se*A-L*B,Ee=-se*ne+L*A+se*B;c.set(K,M,Ee);let pe=new In(le,-X+$,0,"YXZ");l.setFromEuler(pe),h.set(V,q,re),a.compose(c,l,h),Z.push(uv(oe,a))},b=-12.4,v=(Z,oe,X,ne,A=1.05)=>{let M=ne-1.65,B=M-b;p(Z,d,oe,X,0,b+B*.5,0,A,B,A),p(Z,d,oe,X,0,M-.36,0,A*1.18,.78,A*1.18),p(Z,d,oe,X,0,M+.06,0,A*1.28,.12,A*1.28),p(Z,m,oe,X,0,M+.78,0,A*.78,1.45,A*.78,Math.PI*.25),p(Z,f,oe,X,0,M+1.65,0,.036,.52,.036),p(o,y,oe,X,0,M-.36,A*.62,A*.34,1,A*.34,0,Math.PI*.5);for(let V=0;V<4;V++){let q=M-1.15-V*.52;for(let re of[-.2,.2])p(o,d,oe,X,re,q,A*.52,.09,.22,.06)}},g=(Z,oe,X,ne,A=3.2)=>{let M=ne-1.05,B=M-b;p(Z,d,oe,X,0,b+B*.5,0,A,B,1.5),p(r,x,oe,X,0,M,0,A*.32,1.12,.95),p(r,d,oe,X,-A*.33,M+.32,0,A*.28,.64,.98),p(r,d,oe,X,A*.33,M+.32,0,A*.28,.64,.98);for(let V=-5;V<=5;V++)p(Z,d,oe,X,V/5*A*.46,M+.36,.52,.055,.74,.09);p(Z,d,oe,X,0,M+.68,.52,A*.94,.055,.1),p(Z,f,oe,X,0,M+1.25,0,.04,.34,.04);for(let V=-4;V<=4;V++)p(o,d,oe,X,V*(A*.1),M-.34,.78,.16,.28,.06)},w=(Z,oe,X,ne,A=1.02)=>{let M=ne-A*.88,B=M-b;p(Z,f,oe,X,0,b+B*.5,0,A*1.04,B,A*1.04),p(Z,x,oe,X,0,M,0,A,A*.98,A),p(Z,f,oe,X,0,M+A*1.06,0,.045,.32,.045);for(let V of[-.36,0,.36])p(o,d,oe,X,V,M-.42,A*1.02,.11,.22,.06)},S=(Z,oe,X,ne,A,M,B,V)=>{let q=ne-.62,re=q-b;if(p(Z,d,oe,X,0,b+re*.5,0,A,re,1.35),p(Z,m,oe,X,0,q+.42,0,A*.66,.86,1.05,Math.PI*.25),M&&p(Z,m,oe,X,-A*.24,q+.96,0,.26,1.18,.26,Math.PI*.25),B&&(p(Z,f,oe,X,A*.28,q+.82,-.18,.095,1.48,.095),p(Z,f,oe,X,A*.28,q+1.56,-.18,.14,.1,.14)),V){let $=Math.max(2,Math.floor(A/.56));for(let le=0;le<$;le++){let L=((le+.5)/$-.5)*(A*.7);for(let se=0;se<4;se++){if(t()>.48)continue;let K=q-.38-se*.46;p(o,d,oe,X,L,K,.7,.11,.19,.06)}}}},T=27.6,R=Z=>Z*Math.PI/180,_=[{kind:"clock",a:R(-14.5),topY:-1.75,w:1.02},{kind:"conservatory",a:R(-32),topY:-4.45,w:3.1},{kind:"observatory",a:R(-45),topY:-4.15,w:.96},{kind:"observatory",a:R(28.5),topY:-4.05,w:1.04},{kind:"conservatory",a:R(38.5),topY:-4.4,w:3.3},{kind:"clock",a:R(76),topY:-1.95,w:1},{kind:"conservatory",a:R(112),topY:-4.45,w:3.2},{kind:"observatory",a:R(138),topY:-4.1,w:1},{kind:"clock",a:R(168),topY:-1.85,w:1.02},{kind:"conservatory",a:R(-156),topY:-4.42,w:3.1},{kind:"observatory",a:R(-124),topY:-4.12,w:.98},{kind:"clock",a:R(-96),topY:-1.9,w:1},{kind:"conservatory",a:R(-68),topY:-4.5,w:3.1}];for(let Z of _)Z.kind==="clock"?v(n,Z.a,T,Z.topY,Z.w):Z.kind==="conservatory"?g(n,Z.a,T,Z.topY,Z.w):w(n,Z.a,T,Z.topY,Z.w);let E=86;for(let Z=0;Z<E;Z++){let oe=Z/E*Math.PI*2,X=Math.atan2(Math.sin(oe),Math.cos(oe)),ne=Math.abs(X-R(3))<R(14),A=ne?-6.15+t()*.72:-5.65+t()*1.05,M=1.35+t()*.95,B=!ne&&t()>.76,V=t()>.58;S(n,oe,T+(t()-.5)*.75,A,M,B,V,!0)}let I=30.8,k=68;for(let Z=0;Z<k;Z++){let oe=(Z+.5)/k*Math.PI*2,X=Math.atan2(Math.sin(oe),Math.cos(oe)),A=Math.abs(X-R(3))<R(15)?-5.65+t()*.65:-5.05+t()*1.15,M=1.85+t()*1.15;S(s,oe,I+(t()-.5)*.85,A,M,t()>.78,t()>.66,!1)}d.dispose(),f.dispose(),m.dispose(),x.dispose(),y.dispose();let F=(Z,oe,X,ne)=>({mat:new wt({uniforms:{uOpacity:{value:0},uDarkCol:{value:new _e(Z)},uMistCol:{value:new _e(oe)},uMistAmt:{value:X}},transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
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
      `}),renderOrder:ne}),C=F(2300964,9265990,.76,-4),z=F(3813176,10646610,.86,-5),N=new P(ti(n,!1),C.mat);N.name="steampunk-skyline-near",N.renderOrder=C.renderOrder,n.forEach(Z=>Z.dispose());let j=new P(ti(s,!1),z.mat);j.name="steampunk-skyline-far",j.renderOrder=z.renderOrder,s.forEach(Z=>Z.dispose());let W=new ht({color:16765562,transparent:!0,opacity:0,fog:!1,toneMapped:!1}),Y=new P(ti(o,!1),W);Y.name="steampunk-skyline-windows",Y.renderOrder=-3,o.forEach(Z=>Z.dispose());let Q=new ht({color:14261851,transparent:!0,opacity:0,fog:!1,depthWrite:!1,blending:Ot}),ee=new P(ti(r,!1),Q);return ee.name="steampunk-skyline-glass",ee.renderOrder=-3,r.forEach(Z=>Z.dispose()),e(N),e(j),e(Y),e(ee),i.add(j,N,ee,Y),{nearMat:C.mat,farMat:z.mat,winMat:W,glassMat:Q}}function Tp(i,e,t){let n=new Ce;n.name="steampunk-sky-360",n.visible=!1,t(n),i.add(n);let s={uOpacity:{value:0},uTime:{value:0}},o=new wt({uniforms:s,side:Xt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new P(new et(42,48,32),o);r.name="steampunk-sky-dome",r.renderOrder=-10,n.add(r);let a=dv(),l=780,c=new Float32Array(l*3),h=new Float32Array(l),u=new Float32Array(l),d=Ru(189212);for(let W=0;W<l;W++){let Y=d()*Math.PI*2,Q=-.14+Math.pow(d(),.78)*1.1,ee=Math.sqrt(Math.max(1e-4,1-Q*Q)),Z=39.2;c[W*3]=Math.sin(Y)*ee*Z,c[W*3+1]=Q*Z,c[W*3+2]=-Math.cos(Y)*ee*Z;let oe=d()>.9;h[W]=oe?.55+d()*.42:.16+d()*.24,u[W]=d()*Math.PI*2}let f=new tt;f.setAttribute("position",new st(c,3)),f.setAttribute("aSize",new st(h,1)),f.setAttribute("aPhase",new st(u,1));let m={uOpacity:{value:0},uTime:{value:0},uMap:{value:a},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1}},x=new wt({uniforms:m,transparent:!0,depthWrite:!1,fog:!1,blending:Ot,vertexShader:`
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
    `}),y=new Zt(f,x);y.name="steampunk-sky-stars",y.renderOrder=-9,n.add(y);let p={astrolabe:fv(),roman:pv(),gear:mv()},b=(W,Y,Q=15911293)=>new wt({uniforms:{uMap:{value:W},uOpacity:{value:0},uBaseOp:{value:Y},uTint:{value:new _e(Q)}},transparent:!0,depthWrite:!1,side:gt,fog:!1,blending:Ot,vertexShader:`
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
      `}),v=W=>W*Math.PI/180,g=[{kind:"astrolabe",a:v(0),r:35.4,y:-1.85,size:17.8,speed:.015,op:.38,tint:16043908},{kind:"roman",a:v(-26.5),r:34.4,y:-1.35,size:11.8,speed:-.024,op:.32,tint:15251824},{kind:"gear",a:v(-45),r:35.8,y:1.55,size:8.6,speed:.036,op:.24,tint:14262614},{kind:"gear",a:v(21.5),r:34.8,y:2.35,size:9.2,speed:-.032,op:.29,tint:14855778},{kind:"gear",a:v(27.5),r:33.8,y:-3.25,size:7,speed:.044,op:.26,tint:14459992},{kind:"roman",a:v(41.5),r:34.3,y:-.45,size:12.6,speed:-.02,op:.32,tint:15449460},{kind:"gear",a:v(65),r:35.5,y:1.95,size:8.4,speed:.035,op:.25,tint:14657628},{kind:"astrolabe",a:v(90),r:35.2,y:-1.65,size:15.8,speed:.016,op:.34,tint:15911552},{kind:"roman",a:v(118),r:34.5,y:-.95,size:11.4,speed:-.024,op:.3,tint:15251566},{kind:"gear",a:v(144),r:35.6,y:1.85,size:8.8,speed:.034,op:.26,tint:14460250},{kind:"astrolabe",a:v(178),r:35.4,y:-1.75,size:16.8,speed:-.016,op:.36,tint:16043908},{kind:"roman",a:v(-152),r:34.4,y:-1.05,size:11.8,speed:.022,op:.3,tint:15382896},{kind:"gear",a:v(-128),r:35.2,y:1.95,size:8.6,speed:-.035,op:.25,tint:14591580},{kind:"astrolabe",a:v(-92),r:35.2,y:-1.55,size:15.6,speed:.017,op:.34,tint:15911552},{kind:"roman",a:v(-67),r:34.5,y:-1.15,size:10.8,speed:-.026,op:.29,tint:15119980},{kind:"gear",a:v(-14),r:36.2,y:2.95,size:6.4,speed:.042,op:.21,tint:14459992}],w=new Et(1,1),S=[];for(let W of g){let Y=p[W.kind];if(!Y)continue;let Q=new Ce,ee=Math.sin(W.a)*W.r,Z=-Math.cos(W.a)*W.r;Q.position.set(ee,W.y,Z),Q.lookAt(0,W.y,0);let oe=b(Y,W.op,W.tint),X=new P(w,oe);X.scale.set(W.size,W.size,1),X.renderOrder=-7,Q.add(X),n.add(Q),S.push({mesh:X,mat:oe,speed:W.speed,basePhase:W.a*1.7})}let T=gv(n,t),R={uOpacity:{value:0},uTime:{value:0}},_=new wt({uniforms:R,side:Xt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),E=new P(new Fe(26.8,26.8,7.6,64,1,!0),_);E.name="steampunk-horizon-mist",E.position.y=-7,E.renderOrder=-3,n.add(E);let I=220,k=new Float32Array(I*3),F=[],C=Ru(189911);for(let W=0;W<I;W++){let Y=C()*Math.PI*2,Q=17.5+C()*8.5,ee=-5.5+C()*14;k[W*3]=Math.sin(Y)*Q,k[W*3+1]=ee,k[W*3+2]=-Math.cos(Y)*Q,F.push({a:Y,r:Q,y0:ee,vy:.28+C()*.46,sway:.35+C()*.65,phase:C()*Math.PI*2})}let z=new tt;z.setAttribute("position",new st(k,3));let N=new un({color:16765304,map:e||a,size:.28,transparent:!0,opacity:0,blending:Ot,depthWrite:!1,fog:!1}),j=new Zt(z,N);return j.name="steampunk-embers",j.renderOrder=-2,n.add(j),{skyRoot:n,update(W,Y,Q,ee=1){let Z=W&&Y>.01;if(n.visible=Z,!Z)return;let oe=Math.max(0,Math.min(1,Y)),X=.35+Math.max(0,ee)*.65;s.uOpacity.value=oe,s.uTime.value=Q,m.uOpacity.value=oe,m.uTime.value=Q;for(let ne=0;ne<S.length;ne++){let A=S[ne];A.mat.uniforms.uOpacity.value=oe,A.mesh.rotation.z=A.basePhase+Q*A.speed*X}T.nearMat.uniforms.uOpacity.value=oe,T.farMat.uniforms.uOpacity.value=oe*.9,T.winMat.opacity=oe*(.78+Math.sin(Q*1.6)*.06),T.glassMat.opacity=oe*.16,R.uOpacity.value=oe,R.uTime.value=Q,N.opacity=oe*.62;for(let ne=0;ne<I;ne++){let A=F[ne],M=(A.y0+5.5+Q*A.vy)%14-5.5,B=A.a+Math.sin(Q*.45+A.phase)*.018*A.sway;k[ne*3]=Math.sin(B)*A.r,k[ne*3+1]=M,k[ne*3+2]=-Math.cos(B)*A.r}z.attributes.position.needsUpdate=!0}}}function us(i,e,t=.65,n=2.6){let s=new Set;i.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(s.has(r.uuid))return;let a=r.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow"))&&(s.add(r.uuid),e.push({mat:r,day:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?1.45:t,night:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?3.2:n}))})}function ds(i){let e=qe(i,0,1),t=.85;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}function Sp(i){let{spAssets:e,leftTerrain:t,rightTerrain:n,leftArch:s,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,paperTrainResult:m,trackCurve:x,EXPLODED_LAYERS:y,emissiveWindows:p,localLights:b,glowHaloMap:v,markEntity:g,markIgnore:w}=i;if(!e)return{available:!1,update(){},getTrainChimneyAnchor:()=>null,getMorphSmokeBurst:()=>{}};let S=[],T=[],R=[],_=ot(e.treeClockwork,"SP_TreePlaza_Left"),E=ot(e.treeClockwork,"SP_TreePlaza_Right");_&&(_.position.set(0,0,-.35),_.visible=!1,w(_),t.add(_)),E&&(E.position.set(0,0,-.35),E.visible=!1,w(E),n.add(E));let I=c?.treeSpinGroup||c?.treeWrap,k=ot(e.treeClockwork,"SP_TreeCollar_Root",!1),F=[],C=[],z=new _e(16118506),N=new _e(14198856),j=new _e,W=(G,de,te,me,He,Be,Ke)=>{if(!v||!G)return;let xt=new Dn({map:v,color:Be,transparent:!0,opacity:0,blending:Ot,depthWrite:!1}),Ct=new zn(xt);Ct.position.set(de,te,me),Ct.scale.set(He,He,1),w(Ct),G.add(Ct),Ke.push({mat:xt,baseScale:He})};if(k&&I){k.position.set(0,0,0),k.visible=!1,w(k),us(k,S,1.55,3.4);let G=[.44,-.58,.72];for(let de=0;de<3;de++){let te=k.getObjectByName(`SP_Collar_Gear_${de}`);te&&T.push({obj:te,axis:"y",speed:G[de]})}for(let de=0;de<4;de++){let te=k.getObjectByName(`SP_Collar_SatGear_${de}`);te&&T.push({obj:te,axis:"y",speed:de%2===0?-1.25:1.25})}for(let de=0;de<4;de++){let te=de/4*Math.PI*2+Math.PI*.25;W(k,Math.cos(te)*1.1,1.58,-Math.sin(te)*1.1,.82,16762467,F)}I.add(k)}let Y=ot(e.treeClockwork,"SP_Orrery_Root",!1),Q=[];if(Y&&I){Y.position.set(0,3.98,0),Y.visible=!1,w(Y),us(Y,S,1.65,3.6);for(let te=0;te<3;te++){let me=Y.getObjectByName(`SP_Orrery_Ring_${te}`);me&&Q.push({obj:me,speed:te===0?.72:te===1?-.48:.3})}let G=Y.getObjectByName("SP_Orrery_SideGear_0");G&&T.push({obj:G,axis:"x",speed:1.4}),W(Y,0,.76,0,1.18,16769686,C);let de=Y.getObjectByName("SP_Orrery_Sun");de&&W(de,0,0,0,.92,16759362,C),I.add(Y)}let ee=ot(e.bridgeGears,"SP_PondBridge_Root"),Z=[];if(ee){ee.position.set(-4.08,.04,.88),ee.rotation.y=.52,ee.scale.setScalar(.92),ee.visible=!1;let G=new Map;ee.traverse(de=>{if(de.isMesh&&(de.castShadow=!0,de.material)){if(!G.has(de.material.uuid)){let te=de.material.clone();te.emissive=new _e(13211200),te.emissiveIntensity=0,G.set(de.material.uuid,te),Z.push(te)}de.material=G.get(de.material.uuid)}}),w(ee),t.add(ee)}let oe=[];[{x:-1.42,z:.96,node:"SP_GroundGear_M",s:.72,speed:.42},{x:-1.08,z:1.18,node:"SP_GroundGear_S",s:.7,speed:-.66},{x:1.46,z:1.12,node:"SP_GroundGear_M",s:.72,speed:-.44},{x:1.8,z:.86,node:"SP_GroundGear_S",s:.68,speed:.68}].forEach((G,de)=>{let te=ot(e.bridgeGears,G.node);te&&(te.position.set(G.x,.014,G.z),te.scale.setScalar(G.s),te.visible=!1,w(te),(G.x<0?t:n).add(te),T.push({obj:te,axis:"y",speed:G.speed}),oe.push({obj:te,baseScale:G.s,baseY:.014,delay:de*.08}))});let ne=[],A=h?.cottageNodes||[],M=["A","B","C","A"];A.forEach((G,de)=>{let te=M[de%M.length],me=ot(e.cottageKit,`SP_Cottage_Wall_${te}`);if(me){me.visible=!1,w(me);let He=me.getObjectByName("SP_Cottage_HandM");He&&T.push({obj:He,axis:"z",speed:-.22});for(let Be of["SP_Cottage_Gear_0","SP_Cottage_Gear_1","SP_Cottage_Gear_2"]){let Ke=me.getObjectByName(Be);Ke&&T.push({obj:Ke,axis:"z",speed:Be.endsWith("1")?-.78:.56})}G.root.add(me),ne.push({obj:me,baseScale:1,baseY:0,delay:de*.06,mode:"scale"})}if(G.roofLocal){let He=ot(e.cottageKit,`SP_Cottage_Roof_${te}`);He&&(He.visible=!1,w(He),G.roofLocal.add(He),ne.push({obj:He,baseScale:1,baseY:0,delay:.05+de*.06,mode:"scale"}))}});let B=ot(e.carouselWindmill,"SP_Carousel_GearKit");if(B&&d?.root){B.visible=!1,w(B);let G=B.getObjectByName("SP_Carousel_RingGear");G&&T.push({obj:G,axis:"y",speed:.36}),d.root.add(B),ne.push({obj:B,baseScale:1,baseY:0,delay:.08,mode:"scaleY"})}let V=ot(e.carouselWindmill,"SP_Windmill_Root",!1),q=null;V&&(V.position.set(6.55,.02,-3.95),V.rotation.y=-.65,V.scale.setScalar(.76),V.visible=!1,w(V),us(V,S,.72,2.5),q=V.getObjectByName("SP_Windmill_Rotor"),o.add(V));let re=[],$=u?.woodPoles||[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([G,de],te)=>{let me=ot(e.bridgeGears,"SP_Market_GearPole",!1);if(!me)return;me.position.set(G,0,de),me.rotation.y=G<0?.25:-.25,me.visible=!1,w(me);let He=me.getObjectByName("SP_Market_PoleGear");He&&T.push({obj:He,axis:"z",speed:te%2===0?.85:-.85}),u.marketRoot.add(me),re.push({obj:me,delay:te*.06})});let le=new Ce;le.visible=!1;let L=ot(e.train,"SP_Train_Engine",!1),se=[],K=[];if(L){le.add(L),us(L,S,.65,2.5);for(let te=0;te<6;te++){let me=L.getObjectByName(`SP_Train_Wheel_${te}`);me&&se.push(me)}let G=L.getObjectByName("SP_Train_Rod_L"),de=L.getObjectByName("SP_Train_Rod_R");G&&K.push(G),de&&K.push(de)}let Ee=new vt;Ee.position.set(0,.96,.43),le.add(Ee);let pe=new Ce;pe.visible=!1;let Re=ot(e.train,"SP_Train_Tender");Re&&pe.add(Re);let Ie=["SP_Train_Coach_0","SP_Train_Coach_1"].map(G=>{let de=new Ce;de.visible=!1;let te=ot(e.train,G,!1);return te&&(de.add(te),us(te,S,.7,2.4)),de}),O=[{obj:le,offset:0},{obj:pe,offset:.96},{obj:Ie[0],offset:2.02},{obj:Ie[1],offset:3.3}];O.forEach(G=>{w(G.obj),a.add(G.obj)});let H=x.getLength(),ae=new Ce;ae.name="steampunk-aerial-fleet",ae.visible=!1,w(ae),l.add(ae);let ye=ot(e.aerialFleet,"SP_Airship_Root",!1),we=[];if(ye){ye.scale.setScalar(1.06),ye.position.set(3.2,6.25,-3.55),ye.rotation.y=-.58,us(ye,S,.85,2.6);for(let G of["SP_Airship_PropRear","SP_Airship_PropL","SP_Airship_PropR"]){let de=ye.getObjectByName(G);de&&we.push(de)}ae.add(ye),R.push({obj:ye,basePos:ye.position.clone(),baseScale:1.06,ampY:.22,freq:.65,phase:.4,rotAmp:.032})}[{node:"SP_Balloon_Teal",pos:[-7.35,4.75,-4.35],s:.96,phase:0},{node:"SP_Balloon_Red",pos:[-5.35,5.85,-4.65],s:1.22,phase:1.9},{node:"SP_Balloon_Purple",pos:[7.15,5,-3.45],s:1.1,phase:3.4}].forEach(G=>{let de=ot(e.aerialFleet,G.node,!1);de&&(de.position.set(...G.pos),de.scale.setScalar(G.s),us(de,S,1.35,3.2),ae.add(de),R.push({obj:de,basePos:de.position.clone(),baseScale:G.s,ampY:.25,freq:.58,phase:G.phase,rotAmp:.038}))});let be=[];[{pos:[-2.85,6.05,-2.55],rotY:.68,s:1.02,phase:.2},{pos:[5.45,5.85,-3.2],rotY:-.78,s:.86,phase:2.4}].forEach(G=>{let de=ot(e.aerialFleet,"SP_MechBird_Root",!1);if(!de)return;de.position.set(...G.pos),de.rotation.y=G.rotY,de.scale.setScalar(G.s),us(de,S,1.1,2.8);let te=de.getObjectByName("SP_Bird_WingL"),me=de.getObjectByName("SP_Bird_WingR"),He=de.getObjectByName("SP_Bird_BackGear");He&&T.push({obj:He,axis:"y",speed:2}),ae.add(de),be.push({obj:de,wingL:te,wingR:me,basePos:de.position.clone(),baseScale:G.s,phase:G.phase,baseRotY:G.rotY})});let ge=72,Ae=new Float32Array(ge*3),fe=new Float32Array(ge*3),Te=new tt;Te.setAttribute("position",new st(Ae,3));let Le=new un({color:16043388,size:.19,transparent:!0,opacity:0,blending:Ot,depthWrite:!1}),ke=new Zt(Te,Le);w(ke),l.add(ke);let Ne=0,We=0,Pe=()=>{We=1.05;for(let G=0;G<ge;G++){let de=Math.random()*Math.PI*2,te=.6+Math.random()*5;Ae[G*3]=Math.cos(de)*te,Ae[G*3+1]=.3+Math.random()*2.5,Ae[G*3+2]=Math.sin(de)*te*.72,fe[G*3]=(Math.random()-.5)*.45,fe[G*3+1]=.9+Math.random()*1.8,fe[G*3+2]=(Math.random()-.5)*.45}Te.attributes.position.needsUpdate=!0},it=Tp(l,v,w);return{available:!0,getTrainChimneyAnchor:()=>Ee,triggerMorphBurst:Pe,setPrewarmVisible(G){_&&(_.visible=G),E&&(E.visible=G),k&&(k.visible=G),Y&&(Y.visible=G),ee&&(ee.visible=G),oe.forEach(de=>de.obj.visible=G),ne.forEach(de=>de.obj.visible=G),re.forEach(de=>de.obj.visible=G),V&&(V.visible=G),O.forEach(de=>de.obj.visible=G),ae.visible=G,it.skyRoot.visible=G},update(G){let{progress:de,dt:te,elapsed:me,nightFactor:He,speedFactor:Be,openAngleDeg:Ke,explodedAmt:xt,trainProgress:Ct,windmillAngle:pt}=G,lt=hl(de),en=Ke>=166,an=Ke>20;Math.abs(de-Ne)>.002&&We<.25&&Pe(),Ne=de;let yn=ds(lt.core),he=an&&lt.core>.01;if(_&&(_.visible=he,_.scale.set(ze(.9,1,yn),Math.max(.01,yn),ze(.9,1,yn))),E&&(E.visible=he,E.scale.set(ze(.9,1,yn),Math.max(.01,yn),ze(.9,1,yn))),c?.waistTier?.length){let Oe=qe(1-lt.core*1.15,0,1),It=ze(.38,1,Oe);c.waistTier.forEach(D=>{D.visible=lt.core<.85,D.scale.set(It,ze(.6,1,Oe),It)})}if(c?.setWaistClearance&&c.setWaistClearance(lt.core),k&&(k.visible=he,k.scale.set(ze(.35,1,yn),ze(.42,1,yn),ze(.35,1,yn))),F.forEach((Oe,It)=>{let D=.86+Math.sin(me*5.2+It*1.7)*.14;Oe.mat.opacity=lt.core*.68*D}),Y){let Oe=ds(lt.orrery);Y.visible=an&&lt.orrery>.01,Y.scale.setScalar(Math.max(.01,Oe*1.12)),Y.position.y=ze(3.58,3.98,qe(Oe,0,1.08))}C.forEach((Oe,It)=>{let D=.9+Math.sin(me*2.8+It*2.1)*.1;Oe.mat.opacity=lt.orrery*.72*D}),Q.forEach(Oe=>{Oe.obj.rotation.y+=te*Oe.speed*(.25+Be*.75)});let De=lt.bridge??lt.ground;if(ee){let Oe=ds(De);if(ee.visible=an&&De>.01,ee.visible){ee.scale.set(.92*Math.max(.01,Oe),.92*Math.max(.01,qe(De*1.15,0,1)),.92*Math.max(.01,Oe)),ee.position.y=.04-(1-qe(De,0,1))*.12;let It=De>.1&&De<.9?Math.sin(De*Math.PI)*.55:0;Z.forEach(D=>D.emissiveIntensity=It)}}oe.forEach(Oe=>{let It=qe((lt.ground-Oe.delay)/Math.max(.08,1-Oe.delay),0,1),D=ds(It);Oe.obj.visible=an&&It>.01,Oe.obj.visible&&(Oe.obj.scale.setScalar(Math.max(.005,Oe.baseScale*D)),Oe.obj.position.y=Oe.baseY-(1-qe(It,0,1))*.06)}),ne.forEach(Oe=>{let It=qe((lt.buildings-Oe.delay)/Math.max(.08,1-Oe.delay),0,1),D=ds(It);Oe.obj.visible=an&&It>.01,Oe.obj.visible&&(Oe.mode==="scaleY"?Oe.obj.scale.set(Oe.baseScale,Math.max(.01,Oe.baseScale*D),Oe.baseScale):Oe.obj.scale.setScalar(Math.max(.01,Oe.baseScale*D)))});let Ye=lt.market??lt.buildings;if(re.forEach(Oe=>{let It=qe((Ye-Oe.delay)/Math.max(.1,1-Oe.delay),0,1),D=ds(It);Oe.obj.visible=an&&It>.02,Oe.obj.visible&&Oe.obj.scale.set(1,Math.max(.01,D),1)}),V){let Oe=qe((lt.buildings-.12)/.88,0,1);V.visible=an&&Oe>.02,V.scale.setScalar(.76*Math.max(.01,ds(Oe))),q&&(q.rotation.z=-pt)}let ut=lt.trainSteam,ct=ut>.015;O.forEach(Oe=>{let It=((Ct-Oe.offset/H)%1+1)%1,D=x.getPointAt(It),ie=x.getTangentAt(It),xe=en?xt>.05?D.x<0?r:a:l:D.x<0?r:a;Oe.obj.parent!==xe&&xe.add(Oe.obj);let ve=!en&&Math.abs(D.x)<.98;Oe.obj.visible=Ke>35&&!ve&&ct,Oe.obj.scale.setScalar(1.22*Math.max(.01,ut));let ce=xe===l?D.y+.02+xt*y[4].offsetY:D.y+.02;Oe.obj.position.set(D.x,ce,D.z),Oe.obj.rotation.set(0,Math.atan2(ie.x,ie.z),0)});let Pt=me*5.2*Be;se.forEach(Oe=>Oe.rotation.x=Pt),K.forEach(Oe=>{Oe.position.y=.14+Math.sin(Pt)*.04,Oe.position.z=.02+Math.cos(Pt)*.045});let kt=Math.max(.15,Be);T.forEach(Oe=>{Oe.obj.rotation[Oe.axis]+=te*Oe.speed*kt});let xn=Ke>140&&lt.aerial>.01;if(ae.visible=xn,xn){let Oe=qe(lt.aerial,0,1),It=ds(Oe);R.forEach((D,ie)=>{let xe=Math.sin(me*D.freq+D.phase);D.obj.scale.setScalar(Math.max(.01,D.baseScale*It)),D.obj.position.y=ze(D.basePos.y+.9,D.basePos.y,Oe)+xe*D.ampY,D.obj.position.x=D.basePos.x+Math.sin(me*.35+ie*1.7)*.22,D.obj.rotation.z=Math.sin(me*.55+D.phase)*D.rotAmp}),we.forEach((D,ie)=>{D.rotation.z+=te*(ie===0?9.5:13)*kt}),be.forEach(D=>{let ie=Math.sin(me*5.8+D.phase)*.52;D.wingL&&(D.wingL.rotation.z=ie),D.wingR&&(D.wingR.rotation.z=-ie),D.obj.scale.setScalar(Math.max(.01,D.baseScale*It)),D.obj.position.y=ze(D.basePos.y+.8,D.basePos.y,Oe)+Math.sin(me*1.4+D.phase)*.2,D.obj.position.x=D.basePos.x+Math.cos(me*.45+D.phase)*.36,D.obj.rotation.y=D.baseRotY+Math.sin(me*.45+D.phase)*.14})}let Mi=de>.002&&Ke>90&&(lt.sky??lt.atmosphere)>.01;it.update(Mi,lt.sky??lt.atmosphere,me,kt);let Hs=qe(de*1.25,0,1);if(S.forEach(Oe=>{Oe.mat.emissiveIntensity=ze(Oe.day,Oe.night,He)*Math.max(.2,Hs)}),We>0){We=Math.max(0,We-te),ke.visible=!0,Le.opacity=Math.min(.85,We*1);for(let Oe=0;Oe<ge;Oe++)Ae[Oe*3]+=fe[Oe*3]*te,Ae[Oe*3+1]+=fe[Oe*3+1]*te,Ae[Oe*3+2]+=fe[Oe*3+2]*te;Te.attributes.position.needsUpdate=!0}else ke.visible=!1}}}var dl=new U(.6614,-.7466,.0719).normalize(),yv=[{glyph:"\u264C",glyphPos:[-.56,.66],glyphColor:"#f7d282",x:-5.75,y:3.1,z:-14,s:1.24,hero:!0,lineColor:16107636,starColor:16775396,pts:[[-1.62,-.74,1.28],[-.98,.04,1.06],[-.66,-.46,.9],[-.78,-.92,.74],[-.46,-1.32,.78],[.24,.42,1.18],[.68,.24,.8],[.88,-.2,1.34],[.14,.82,.84],[.58,1.26,1.04],[1.36,1.56,.76],[1.32,1.12,.68],[.94,1.02,.72]],edges:[[0,1],[1,5],[5,6],[6,7],[7,2],[2,0],[2,3],[3,4],[5,8],[8,9],[9,10],[10,11],[11,12],[12,9]]},{glyph:"\u264E",glyphPos:[-.08,-.02],glyphColor:"#f5c28e",x:6.15,y:2.95,z:-14,s:1.22,hero:!0,lineColor:15906950,starColor:16774888,pts:[[.02,1.2,1.34],[1.06,.48,1.18],[-.54,.46,.84],[-1.12,.16,1.06],[-1.4,.48,.72],[.72,-.48,1.14],[-.22,-.84,.92],[-.32,-1.2,.74]],edges:[[0,1],[0,2],[2,3],[3,4],[0,5],[1,5],[5,6],[6,7]]},{x:-11.4,y:3.95,z:-13,s:.82,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-1.35,.25,.92],[-.45,.05,1.18],[.42,.35,.96],[1.15,-.25,.84],[-.85,-.58,.88]],edges:[[0,1],[1,2],[2,3],[1,4]]},{x:-10.8,y:1.35,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.95,.45,.96],[-.25,.75,1.08],[.55,.38,.92],[.15,-.42,1.02],[-.68,-.52,.86],[.95,-.25,.82]],edges:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,5]]},{x:11.4,y:4,z:-13,s:.8,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-.85,.55,.92],[-.08,.12,1.2],[.82,.62,1.06],[.18,-.68,.92],[.95,-.45,.84]],edges:[[0,1],[1,2],[1,3],[3,4]]},{x:10.9,y:1.45,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.92,-.42,.88],[-.28,.12,.96],[.26,-.06,1.16],[.76,.52,.94],[1.15,.22,.82],[.55,-.68,.86]],edges:[[0,1],[1,2],[2,3],[3,4],[2,5]]},{x:-16,y:2.85,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.05,-.38,.96],[-.15,.22,1.24],[.88,.62,1.05],[.35,-.42,.94],[-.22,-.88,.85]],edges:[[0,1],[1,2],[1,3],[3,4],[0,3]]},{x:16,y:2.95,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.08,.32,1.02],[-.28,.58,1.2],[.42,.12,.98],[1.05,-.35,.9],[.22,-.72,.92]],edges:[[0,1],[1,2],[2,3],[2,4]]},{x:-6.2,y:3.15,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-1.02,.28,.98],[-.22,.65,1.22],[.48,.16,1.04],[1.08,-.28,.88],[.12,-.58,.92]],edges:[[0,1],[1,2],[2,3],[1,4],[4,2]]},{x:6.4,y:3.05,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-.92,-.28,.94],[-.18,.56,1.24],[.62,.42,1.06],[.92,-.36,.92],[-.08,-.74,.88]],edges:[[0,1],[1,2],[2,3],[3,0],[0,4]]}];function xv(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n,s,0,n,s,n*.72);o.addColorStop(0,"rgba(255,255,252,0.88)"),o.addColorStop(.14,"rgba(255,244,218,0.44)"),o.addColorStop(.38,"rgba(204,224,255,0.11)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=n*.95,a=n*.86,l=n*.095;t.beginPath(),t.moveTo(n,s-r),t.quadraticCurveTo(n+l,s-l,n+a,s),t.quadraticCurveTo(n+l,s+l,n,s+r),t.quadraticCurveTo(n-l,s+l,n-a,s),t.quadraticCurveTo(n-l,s-l,n,s-r),t.closePath();let c=t.createRadialGradient(n,s,0,n,s,r);c.addColorStop(0,"rgba(255,255,255,1.0)"),c.addColorStop(.24,"rgba(255,252,244,0.98)"),c.addColorStop(.68,"rgba(255,238,205,0.72)"),c.addColorStop(1,"rgba(255,230,192,0.0)"),t.fillStyle=c,t.fill();let h=t.createRadialGradient(n,s,0,n,s,n*.16);h.addColorStop(0,"rgba(255,255,255,1.0)"),h.addColorStop(.55,"rgba(255,254,248,0.92)"),h.addColorStop(1,"rgba(255,250,235,0.0)"),t.fillStyle=h,t.beginPath(),t.arc(n,s,n*.16,0,Math.PI*2),t.fill();let u=new dn(e);return u.colorSpace=bt,u}function _v(i,e="#f8dc9e"){if(typeof document>"u")return null;let t=256,n=document.createElement("canvas");n.width=n.height=t;let s=n.getContext("2d");s.clearRect(0,0,t,t),s.textAlign="center",s.textBaseline="middle";let o=`${i}\uFE0E`;s.font='300 132px "Segoe UI Symbol", "Apple Symbols", "Cambria Math", Georgia, serif',s.shadowColor=e,s.shadowBlur=22,s.fillStyle=e,s.globalAlpha=.88,s.fillText(o,t*.5,t*.52),s.shadowBlur=6,s.fillStyle="#fff9ee",s.globalAlpha=.96,s.fillText(o,t*.5,t*.52);let r=new dn(n);return r.colorSpace=bt,r}function vv(){let i=new et(42,64,48),e={uTime:{value:0},uOpacity:{value:0},uMwNormal:{value:dl.clone()}},t=new wt({uniforms:e,side:Xt,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `});return{mesh:new P(i,t),uniforms:e}}function Ev(i,e,t=.092,n=1.56){let s=[],o=[],r=[],a=0;for(let[u,d]of e){let f=d[0]-u[0],m=d[1]-u[1],x=Math.hypot(f,m)+1e-6,y=-m/x*t,p=f/x*t;s.push(u[0]-y,u[1]-p,0,u[0]+y,u[1]+p,0,d[0]+y,d[1]+p,0,d[0]-y,d[1]-p,0),o.push(0,0,0,1,1,1,1,0),r.push(a,a+1,a+2,a,a+2,a+3),a+=4}let l=new tt;l.setAttribute("position",new at(s,3)),l.setAttribute("uv",new at(o,2)),l.setIndex(r);let c={uColor:{value:new _e(i)},uOpacity:{value:0},uBoost:{value:n}},h=new wt({uniforms:c,transparent:!0,depthWrite:!1,blending:Ot,toneMapped:!1,side:gt,vertexShader:`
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
    `});return{mesh:new P(l,h),uniforms:c}}function Mv(i,e,t){let n=new Et(e,t);n.translate(e*.5,0,0);let s={uColor:{value:new _e(i)},uOpacity:{value:0}},o=new wt({uniforms:s,transparent:!0,depthWrite:!1,blending:Ot,toneMapped:!1,side:gt,vertexShader:`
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
    `}),r=new P(n,o);return r.visible=!1,{mesh:r,uniforms:s}}function Rp(i,e,t){let n=new Ce;n.name="zodiac-celestial-sky",n.visible=!1,t(n),i.add(n);let s=xv()||e,o=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,r=vv();r.mesh.renderOrder=-10,n.add(r.mesh);let a=1500,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a),u=new Float32Array(a),d=20261223,f=()=>(d=d*1664525+1013904223>>>0,d/4294967296),m=[new _e(16775920),new _e(14085887),new _e(16572590),new _e(15325439)],x=[new _e(16776694),new _e(10941183),new _e(16770744),new _e(16176383)],y=new U(0,0,1).cross(dl).normalize(),p=new U().crossVectors(dl,y).normalize(),b=new U;for(let C=0;C<a;C++){let z=C<Math.floor(a*.45),N=C<16||C>=675&&C<697;if(z){let Q=0;do{let ee=f()*Math.PI*2,Z=(f()+f()+f()-1.5)*.16;b.copy(y).multiplyScalar(Math.cos(ee)).addScaledVector(p,Math.sin(ee)).addScaledVector(dl,Z).normalize(),Q++}while(b.y<-.34&&Q<8)}else{let Q=f()*Math.PI*2,ee=-.34+f()*1.32,Z=Math.sqrt(Math.max(0,1-ee*ee));b.set(Z*Math.cos(Q),ee,Z*Math.sin(Q))}let j=32+f()*7;l[C*3]=b.x*j,l[C*3+1]=b.y*j,l[C*3+2]=b.z*j;let W=z?x:m,Y=N&&z?C%2===0?x[1]:x[2]:W[Math.floor(f()*W.length)];c[C*3]=Y.r,c[C*3+1]=Y.g,c[C*3+2]=Y.b,N?h[C]=1.05+f()*.65:z?h[C]=.14+Math.pow(f(),2.6)*.34:h[C]=.16+Math.pow(f(),2.4)*.38,u[C]=f()*Math.PI*2}[{x:-1.4,y:1.5,z:-26,col:10810623,size:1.75},{x:.4,y:3.1,z:-26.5,col:16775132,size:1.85},{x:2.1,y:4.9,z:-25.8,col:10416383,size:1.95},{x:1.5,y:2,z:-26.2,col:16770222,size:1.55},{x:-3.2,y:-.2,z:-26.4,col:16771258,size:1.6},{x:3.8,y:6.4,z:-25.5,col:11990271,size:1.65},{x:-.6,y:5.3,z:-26.8,col:16775654,size:1.45}].forEach((C,z)=>{let N=a-1-z;l[N*3]=C.x,l[N*3+1]=C.y,l[N*3+2]=C.z;let j=new _e(C.col);c[N*3]=j.r,c[N*3+1]=j.g,c[N*3+2]=j.b,h[N]=C.size,u[N]=z*1.15});let g=new tt;g.setAttribute("position",new st(l,3)),g.setAttribute("aColor",new st(c,3)),g.setAttribute("aSize",new st(h,1)),g.setAttribute("aPhase",new st(u,1));let w={uTime:{value:0},uOpacity:{value:0},uMap:{value:s},uPixelRatio:{value:o}},S=new wt({uniforms:w,transparent:!0,depthWrite:!1,blending:Ot,toneMapped:!1,vertexShader:`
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
    `}),T=new Zt(g,S);T.renderOrder=-5,n.add(T);let R=[],_=[],E=[];yv.forEach(C=>{let z=new Ce;z.position.set(C.x,C.y,C.z),z.lookAt(0,C.y*.45,0);let N=C.edges.map(([A,M])=>[[C.pts[A][0]*C.s,C.pts[A][1]*C.s],[C.pts[M][0]*C.s,C.pts[M][1]*C.s]]),j=Ev(C.lineColor,N,C.hero?.078:.052,C.hero?1.42:1.05);j.mesh.renderOrder=-2,z.add(j.mesh),R.push({u:j.uniforms,hero:!!C.hero});let W=C.pts.length,Y=new Float32Array(W*3),Q=new Float32Array(W),ee=new Float32Array(W);C.pts.forEach(([A,M,B=1],V)=>{Y[V*3]=A*C.s,Y[V*3+1]=M*C.s,Y[V*3+2]=.03,Q[V]=(C.hero?1.14:.68)*B,ee[V]=V*1.53+C.x*.3});let Z=new tt;Z.setAttribute("position",new st(Y,3)),Z.setAttribute("aSize",new st(Q,1)),Z.setAttribute("aPhase",new st(ee,1));let oe={uTime:{value:0},uOpacity:{value:0},uColor:{value:new _e(C.starColor)},uMap:{value:s},uPixelRatio:{value:o},uBoost:{value:C.hero?1.52:1.08}},X=new wt({uniforms:oe,transparent:!0,depthWrite:!1,blending:Ot,toneMapped:!1,vertexShader:`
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
      `}),ne=new Zt(Z,X);if(ne.renderOrder=-1,z.add(ne),_.push({u:oe,hero:!!C.hero}),C.glyph){let A=_v(C.glyph,C.glyphColor);if(A){let M=new Dn({map:A,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1}),B=new zn(M);B.position.set(C.glyphPos[0]*C.s,C.glyphPos[1]*C.s,.06),B.scale.set(1.36,1.36,1),B.renderOrder=0,z.add(B),E.push({mat:M,hero:!!C.hero})}}n.add(z)});let k=[{startX:-7.8,startY:3.15,vx:-3.2,vy:-1.55,z:-13.8,col:9368319,len:3.5,w:.3,dur:3,period:4.4,phase:.9},{startX:2.6,startY:4.45,vx:-3.4,vy:-1.6,z:-13.8,col:16769180,len:3.6,w:.29,dur:3.1,period:4.6,phase:2.1},{startX:11,startY:3.05,vx:-3.1,vy:-1.45,z:-13.6,col:16768162,len:3.3,w:.28,dur:3,period:4.5,phase:1.7},{startX:-14.8,startY:3.65,vx:.6,vy:-1.45,vz:3.1,z:-1.2,col:10154239,len:3.4,w:.29,dur:3,period:4.6,phase:1.5,side:!0},{startX:7.4,startY:3.75,vx:3.2,vy:-1.48,z:13.8,col:16769704,len:3.4,w:.29,dur:3,period:4.7,phase:2.7}].map(C=>{let z=Mv(C.col,C.len,C.w);return C.side?(z.mesh.rotation.y=Math.PI*.5,z.mesh.rotation.z=Math.atan2(-C.vy,Math.hypot(C.vx,C.vz||0))):(z.mesh.rotation.z=Math.atan2(-C.vy,-C.vx),C.z>0&&(z.mesh.rotation.y=Math.PI)),z.mesh.renderOrder=1,n.add(z.mesh),{...C,...z}}),F={opacity:0};return{skyRoot:n,flareTex:s,update(C,z,N){n.visible=C,C&&(r.uniforms.uTime.value=N,r.uniforms.uOpacity.value=z,w.uTime.value=N,w.uOpacity.value=z*.96,R.forEach((j,W)=>{let Y=.9+Math.sin(N*1.45+W*1.2)*.1;j.u.uOpacity.value=z*(j.hero?.95:.54)*Y}),_.forEach(j=>{j.u.uTime.value=N,j.u.uOpacity.value=z*(j.hero?1:.64)}),E.forEach((j,W)=>{j.mat.opacity=z*(j.hero?.96:.62)*(.92+Math.sin(N*1.3+W)*.08)}),k.forEach(j=>{let W=(N+j.phase)%j.period;if(W<j.dur){let Y=W/j.dur,Q=j.vz||0;j.mesh.position.set(j.startX+j.vx*Y,j.startY+j.vy*Y,j.z+Q*Y);let ee=Math.sin(Math.pow(Y,.85)*Math.PI);j.uniforms.uOpacity.value=z*ee*.96,j.mesh.visible=!0}else j.mesh.visible=!1}))},haloRing:{rotation:{z:0}},haloRingMat:F,hsMat:F,lineMats:[],starMats:[],nebulaMats:[],meteors:[]}}function fi(i,e,t=.72,n=2.8){let s=new Set;i.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(s.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")){s.add(r.uuid);let l=a.includes("StarGlow")||a.includes("CyanGlow"),c=a.includes("RibbonGlow");e.push({mat:r,day:l?1.65:c?.16:t,night:l?3.6:c?.34:n})}})}function wr(i){let e=qe(i,0,1);return 1-Math.pow(1-e,3)}function bv(i,e,t){let n=new Ce;n.name="zodiac-pond-constellation",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let s=[[-.78,-.22],[-.42,.08],[-.14,-.18],[.18,.14],[.58,-.05],[.84,.24],[-.52,.38],[.02,.42],[.46,.36]],o=[[0,1],[1,2],[2,3],[3,4],[4,5],[1,6],[6,7],[7,3],[7,8],[8,4]],r=[];for(let[d,f]of o)r.push(s[d][0],0,s[d][1],s[f][0],0,s[f][1]);let a=new tt;a.setAttribute("position",new at(r,3));let l=new Ut({color:14676735,transparent:!0,opacity:0,blending:Ot,depthWrite:!1});n.add(new Yt(a,l));let c=[];for(let[d,f]of s)c.push(d,.004,f);let h=new tt;h.setAttribute("position",new at(c,3));let u=new un({color:16773822,map:e,size:.44,transparent:!0,opacity:0,blending:Ot,depthWrite:!1});return n.add(new Zt(h,u)),i.add(n),{grp:n,lineMat:l,ptMat:u}}function Ap(i){let{zodAssets:e,leftTerrain:t,rightTerrain:n,rightArch:s,leftArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,trackCurve:m,EXPLODED_LAYERS:x,glowHaloMap:y,bookCoverMat:p,markIgnore:b}=i;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>br(0)};let v=[],g=[],w=[],S=(K,Ee,pe,Re,Ie,O,H=.65)=>{if(!y||!K)return;let ae=new Dn({map:y,color:O,transparent:!0,opacity:0,blending:Ot,depthWrite:!1}),ye=new zn(ae);ye.position.set(Ee,pe,Re),ye.scale.set(Ie,Ie,1),b(ye),K.add(ye),w.push({mat:ae,baseOp:H})},T=ot(e.treeCelestial,"ZOD_TreePlaza_Left"),R=ot(e.treeCelestial,"ZOD_TreePlaza_Right");T&&(T.position.set(0,0,-.35),T.visible=!1,b(T),t.add(T)),R&&(R.position.set(0,0,-.35),R.visible=!1,b(R),n.add(R));let _=c?.treeSpinGroup||c?.treeWrap,E=ot(e.treeCelestial,"ZOD_TreeSpiral_Root",!1);if(E&&_){E.visible=!1,b(E),fi(E,v,1.15,2.8);let K=E.getObjectByName("ZOD_OrbitRing_0"),Ee=E.getObjectByName("ZOD_OrbitRing_1");K&&g.push({obj:K,axis:"y",speed:.42}),Ee&&g.push({obj:Ee,axis:"y",speed:-.58}),_.add(E)}let I=ot(e.treeCelestial,"ZOD_StarTopper_Root",!1);if(I&&_){I.position.set(0,4.02,0),I.visible=!1,b(I),fi(I,v,1.55,3.6);let K=I.getObjectByName("ZOD_Top_Star"),Ee=I.getObjectByName("ZOD_OrbitRing_Top0"),pe=I.getObjectByName("ZOD_OrbitRing_Top1");K&&g.push({obj:K,axis:"y",speed:.68}),Ee&&g.push({obj:Ee,axis:"y",speed:-.82}),pe&&g.push({obj:pe,axis:"y",speed:.52}),S(I,0,.54,0,1.15,16770202,.22),_.add(I)}let k=bv(t,y,b),F=[],C=h?.cottageNodes||[],z=["A","B","C","A"];C.forEach((K,Ee)=>{let pe=z[Ee%z.length],Re=ot(e.cottageKit,`ZOD_Cottage_Wall_${pe}`);if(Re&&(Re.visible=!1,b(Re),fi(Re,v,.9,2.8),K.root.add(Re),F.push({obj:Re,baseScale:1,delay:Ee*.06,mode:"scale"})),K.roofLocal){let Ie=ot(e.cottageKit,`ZOD_Cottage_Roof_${pe}`);if(Ie){Ie.visible=!1,b(Ie),fi(Ie,v,.9,2.8);let O=Ie.getObjectByName("ZOD_OrbitRing_CotB");O&&g.push({obj:O,axis:"y",speed:.75}),K.roofLocal.add(Ie),F.push({obj:Ie,baseScale:1,delay:.05+Ee*.06,mode:"scale"})}}});let N=ot(e.carouselWindmill,"ZOD_Carousel_Kit");if(N&&d?.root){N.visible=!1,b(N);let K=N.getObjectByName("ZOD_Carousel_RingGear");K&&g.push({obj:K,axis:"y",speed:.25}),d.root.add(N),F.push({obj:N,baseScale:1,delay:.06,mode:"scaleY"})}let j=ot(e.carouselWindmill,"ZOD_Carousel_Canopy",!1);if(j&&(d?.deck||d?.root)){j.visible=!1,b(j),fi(j,v,1,2.8);let K=j.getObjectByName("ZOD_Carousel_Crown");K&&g.push({obj:K,axis:"y",speed:.7}),(d.deck||d.root).add(j),F.push({obj:j,baseScale:1,delay:.1,mode:"scaleY"})}let W=ot(e.carouselWindmill,"ZOD_Pegasus_Root",!1),Y=null,Q=null;W&&(W.position.set(-4.8,.02,-2.3),W.rotation.y=.72,W.scale.setScalar(1.32),W.visible=!1,b(W),fi(W,v,1.2,3),Y=W.getObjectByName("ZOD_Peg_WingL"),Q=W.getObjectByName("ZOD_Peg_WingR"),S(W,0,.45,0,.92,9287423,.42),o.add(W),F.push({obj:W,baseScale:1.32,delay:.14,mode:"scale"}));let ee=ot(e.carouselWindmill,"ZOD_Windmill_Root",!1),Z=null;ee&&(ee.position.set(6.55,.02,-3.95),ee.rotation.y=-.65,ee.scale.setScalar(.76),ee.visible=!1,b(ee),fi(ee,v,.85,2.7),Z=ee.getObjectByName("ZOD_Windmill_Rotor"),s.add(ee));let oe=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([K,Ee],pe)=>{let Re=ot(e.carouselWindmill,"ZOD_Market_StarPole",!1);if(!Re)return;Re.position.set(K,0,Ee),Re.rotation.y=K<0?.25:-.25,Re.visible=!1,b(Re),fi(Re,v,1.3,3.2);let Ie=Re.getObjectByName("ZOD_PoleStar");Ie&&g.push({obj:Ie,axis:"y",speed:pe%2===0?.95:-.95}),u.marketRoot.add(Re),oe.push({obj:Re,delay:pe*.06})});let X=new Ce;X.visible=!1;let ne=ot(e.train,"ZOD_Train_Engine",!1),A=[],M=[];if(ne){X.add(ne),fi(ne,v,.85,2.8);for(let pe=0;pe<6;pe++){let Re=ne.getObjectByName(`ZOD_Train_Wheel_${pe}`);Re&&A.push(Re)}let K=ne.getObjectByName("ZOD_Train_Rod_L"),Ee=ne.getObjectByName("ZOD_Train_Rod_R");K&&M.push(K),Ee&&M.push(Ee)}let B=new Ce;B.visible=!1;let V=ot(e.train,"ZOD_Train_Tender",!1);V&&(B.add(V),fi(V,v,1.25,3.2));let q=["ZOD_Train_Coach_0","ZOD_Train_Coach_1"].map(K=>{let Ee=new Ce;Ee.visible=!1;let pe=ot(e.train,K,!1);return pe&&(Ee.add(pe),fi(pe,v,.85,2.7)),Ee}),re=[{obj:X,offset:0},{obj:B,offset:.96},{obj:q[0],offset:2.02},{obj:q[1],offset:3.3}];re.forEach(K=>{b(K.obj),a.add(K.obj)});let $=m.getLength(),le=Rp(l,y,b),L=p?p.color.clone():null,se=new _e(991044);return{available:!0,setPrewarmVisible(K){T&&(T.visible=K),R&&(R.visible=K),E&&(E.visible=K),I&&(I.visible=K),k.grp.visible=K,F.forEach(Ee=>Ee.obj.visible=K),oe.forEach(Ee=>Ee.obj.visible=K),ee&&(ee.visible=K),re.forEach(Ee=>Ee.obj.visible=K),le.skyRoot.visible=K},update(K){let{progress:Ee,dt:pe,elapsed:Re,nightFactor:Ie,speedFactor:O,openAngleDeg:H,explodedAmt:ae,trainProgress:ye,windmillAngle:we}=K,J=br(Ee),be=H>=166,ue=H>20,ge=Ee>.002;p&&L&&p.color.copy(L).lerp(se,J.atmosphere);let Ae=wr(J.core),fe=ge&&ue&&J.core>.01;if(T&&(T.visible=fe,T.scale.set(ze(.92,1,Ae),Math.max(.01,Ae),ze(.92,1,Ae))),R&&(R.visible=fe,R.scale.set(ze(.92,1,Ae),Math.max(.01,Ae),ze(.92,1,Ae))),E&&(E.visible=fe,E.scale.set(ze(.86,1,Ae),Math.max(.01,Ae),ze(.86,1,Ae))),I){let Pe=wr(J.topper);I.visible=ge&&ue&&J.topper>.01,I.scale.setScalar(Math.max(.01,Pe*1.08)),I.position.y=ze(3.75,4.02,Pe)}if(k.grp.visible=ge&&ue&&J.pond>.01,k.grp.visible){let Pe=.86+Math.sin(Re*2.2)*.14;k.lineMat.opacity=J.pond*.94*Pe,k.ptMat.opacity=J.pond*1*Pe}if(F.forEach(Pe=>{let it=qe((J.buildings-Pe.delay)/Math.max(.08,1-Pe.delay),0,1),G=wr(it);Pe.obj.visible=ge&&ue&&it>.01,Pe.obj.visible&&(Pe.mode==="scaleY"?Pe.obj.scale.set(Pe.baseScale,Math.max(.01,Pe.baseScale*G),Pe.baseScale):Pe.obj.scale.setScalar(Math.max(.01,Pe.baseScale*G)))}),W?.visible){let Pe=Math.sin(Re*2.4)*.16;Y&&(Y.rotation.z=Pe),Q&&(Q.rotation.z=-Pe)}if(oe.forEach(Pe=>{let it=qe((J.market-Pe.delay)/Math.max(.1,1-Pe.delay),0,1),G=wr(it);Pe.obj.visible=ge&&ue&&it>.02,Pe.obj.visible&&Pe.obj.scale.set(1,Math.max(.01,G),1)}),ee){let Pe=qe((J.buildings-.12)/.88,0,1);ee.visible=ge&&ue&&Pe>.02,ee.scale.setScalar(.76*Math.max(.01,wr(Pe))),Z&&(Z.rotation.z=-we)}let Te=ge&&J.trainZodiac>.015;re.forEach(Pe=>{let it=((ye-Pe.offset/$)%1+1)%1,G=m.getPointAt(it),de=m.getTangentAt(it),te=be?ae>.05?G.x<0?r:a:l:G.x<0?r:a;Pe.obj.parent!==te&&te.add(Pe.obj);let me=!be&&Math.abs(G.x)<.98;Pe.obj.visible=H>35&&!me&&Te,Pe.obj.scale.setScalar(1.22*Math.max(.01,J.trainZodiac));let He=te===l?G.y+.02+ae*x[4].offsetY:G.y+.02;Pe.obj.position.set(G.x,He,G.z),Pe.obj.rotation.set(0,Math.atan2(de.x,de.z),0)});let Le=Re*5.2*O;A.forEach(Pe=>Pe.rotation.x=Le),M.forEach(Pe=>{Pe.position.y=.14+Math.sin(Le)*.04,Pe.position.z=.02+Math.cos(Le)*.045});let ke=Math.max(.2,O);g.forEach(Pe=>{Pe.obj.rotation[Pe.axis]+=pe*Pe.speed*ke}),w.forEach((Pe,it)=>{let G=.85+Math.sin(Re*3.1+it*1.9)*.15;Pe.mat.opacity=J.topper*Pe.baseOp*G});let Ne=ge&&H>90&&J.sky>.01;le.update(Ne,J.sky,Re);let We=qe(Ee*1.2,0,1);v.forEach(Pe=>{Pe.mat.emissiveIntensity=ze(Pe.day,Pe.night,Ie)*Math.max(.2,We)})}}}function pl(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function wv(i,e,t){let n=i.index?i.toNonIndexed():i.clone();n.applyMatrix4(e),n.attributes.normal||n.computeVertexNormals();let s=n.attributes.position.count,o=new Float32Array(s*3);for(let r=0;r<s;r++)o[r*3]=t[0],o[r*3+1]=t[1],o[r*3+2]=t[2];for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);return n.setAttribute("color",new st(o,3)),n}function pi(i,e,t,n){let s=new tt,o=new Float32Array([i[0],i[1],i[2],e[0],e[1],e[2],t[0],t[1],t[2]]);s.setAttribute("position",new st(o,3)),s.computeVertexNormals();let r=new Float32Array([n[0],n[1],n[2],n[0],n[1],n[2],n[0],n[1],n[2]]);return s.setAttribute("color",new st(r,3)),s}function fl(i,e,t,n,s){let o=new tt,r=new Float32Array([i[0],i[1],i[2],e[0],e[1],e[2],t[0],t[1],t[2],i[0],i[1],i[2],t[0],t[1],t[2],n[0],n[1],n[2]]);o.setAttribute("position",new st(r,3)),o.computeVertexNormals();let a=new Float32Array(18);for(let l=0;l<6;l++)a[l*3]=s[0],a[l*3+1]=s[1],a[l*3+2]=s[2];return o.setAttribute("color",new st(a,3)),o}function Tv(){if(typeof document>"u")return null;let i=512,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n-10,s,35,n,s,245);o.addColorStop(0,"rgba(255,244,200,0.48)"),o.addColorStop(.45,"rgba(255,228,162,0.16)"),o.addColorStop(1,"rgba(255,220,150,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=document.createElement("canvas");r.width=r.height=i;let a=r.getContext("2d"),l=a.createLinearGradient(n-120,s-120,n+110,s+120);l.addColorStop(0,"#fff9e2"),l.addColorStop(.55,"#fce4a6"),l.addColorStop(1,"#edd086"),a.fillStyle=l,a.beginPath(),a.arc(n,s,134,0,Math.PI*2),a.fill(),a.globalCompositeOperation="destination-out",a.beginPath(),a.arc(n+58,s-34,118,0,Math.PI*2),a.fill(),t.save(),t.shadowColor="rgba(18, 28, 48, 0.42)",t.shadowBlur=14,t.shadowOffsetX=6,t.shadowOffsetY=9,t.drawImage(r,0,0),t.restore();let c=new dn(e);return c.colorSpace=bt,c.anisotropy=4,c}function Cp(i=0){if(typeof document>"u")return null;let e=512,t=256,n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d"),o=(l,c,h)=>{s.beginPath();let u=c+52*h,d=i===0?[[-145,24,46],[-82,-2,62],[6,-24,78],[92,2,58],[150,26,42]]:[[-130,26,44],[-54,-14,68],[38,-8,64],[118,22,46]];s.moveTo(l+d[0][0]-d[0][2]*.78,u);for(let[m,x,y]of d)s.arc(l+m*h,c+x*h,y*h,Math.PI,0,!1);let f=d[d.length-1];s.lineTo(l+f[0]*h+f[2]*h*.85,u),s.closePath()};s.save(),s.shadowColor="rgba(10, 20, 38, 0.40)",s.shadowBlur=16,s.shadowOffsetX=4,s.shadowOffsetY=12,o(e*.5+14,t*.54-6,.96),s.fillStyle="#c8d2de",s.fill(),s.restore(),s.save(),s.shadowColor="rgba(14, 24, 42, 0.32)",s.shadowBlur=10,s.shadowOffsetX=2,s.shadowOffsetY=8,o(e*.5-6,t*.56,.92);let r=s.createLinearGradient(0,t*.25,0,t*.82);r.addColorStop(0,"#f5f6f7"),r.addColorStop(.7,"#ebe7de"),r.addColorStop(1,"#dfcfb8"),s.fillStyle=r,s.fill(),s.restore();let a=new dn(n);return a.colorSpace=bt,a.anisotropy=4,a}function Sv(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5;t.save(),t.translate(n,s),t.strokeStyle="#f5f7fb",t.fillStyle="#f5f7fb",t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(10, 20, 40, 0.45)",t.shadowBlur=8,t.shadowOffsetX=3,t.shadowOffsetY=5,t.lineWidth=6.5,t.beginPath();for(let r=0;r<6;r++){let a=r/6*Math.PI*2,l=Math.cos(a)*24,c=Math.sin(a)*24;r===0?t.moveTo(l,c):t.lineTo(l,c)}t.closePath(),t.stroke();for(let r=0;r<6;r++){t.save(),t.rotate(r/6*Math.PI*2),t.lineWidth=7.5,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-104),t.stroke(),t.lineWidth=6;for(let[a,l]of[[-46,26],[-74,22]])t.beginPath(),t.moveTo(-l*.72,a-l*.68),t.lineTo(0,a),t.lineTo(l*.72,a-l*.68),t.stroke();t.beginPath(),t.moveTo(0,-114),t.lineTo(7,-102),t.lineTo(0,-90),t.lineTo(-7,-102),t.closePath(),t.fill(),t.restore()}t.restore();let o=new dn(e);return o.colorSpace=bt,o.anisotropy=4,o}function Rv(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n,s,8,n,s,118);o.addColorStop(0,"rgba(255,228,150,0.42)"),o.addColorStop(1,"rgba(255,210,120,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=92,a=38,l=[];for(let h=0;h<10;h++){let u=h*Math.PI/5-Math.PI*.5,d=h%2===0?r:a;l.push([n+Math.cos(u)*d,s+Math.sin(u)*d])}for(let h=0;h<10;h++){let u=l[h],d=l[(h+1)%10];t.beginPath(),t.moveTo(n,s),t.lineTo(u[0],u[1]),t.lineTo(d[0],d[1]),t.closePath(),t.fillStyle=h%2===0?"#fde39b":"#d2a24c",t.fill()}let c=new dn(e);return c.colorSpace=bt,c}function Av(){if(typeof document>"u")return null;let i=64,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=t.createRadialGradient(n,n,0,n,n,n*.85);s.addColorStop(0,"rgba(255,254,248,1.0)"),s.addColorStop(.45,"rgba(248,250,255,0.88)"),s.addColorStop(.75,"rgba(230,238,250,0.20)"),s.addColorStop(1,"rgba(230,238,250,0.0)"),t.fillStyle=s,t.fillRect(0,0,i,i);let o=new dn(e);return o.colorSpace=bt,o}function Cv(i,e){let t=pl(20261225),n=[],s=[],o=[],r=-12.4,a=_=>_*Math.PI/180,l=(_,E,I,k,F=0)=>{let C=Math.sin(_),z=Math.cos(_);return[C*(E-F)+z*I,k,-z*(E-F)+C*I]},c=(_,E,I,k,F=.44,C=1.15)=>{let z=r,N=l(_,E,0,I,C),j=l(_,E,-k,z,0),W=l(_,E,k,z,0),Y=l(_,E,0,z,C*.45),Q=[.64,.75,.85],ee=[.46,.59,.72];n.push(pi(j,Y,N,Q)),n.push(pi(Y,W,N,ee));let Z=I-(I- -6.8)*F,oe=(I-Z)/(I-z),X=k*oe,ne=l(_,E,0,I+.03,C+.16),A=l(_,E,-X,Z,.14),M=l(_,E,X,Z,.14),B=l(_,E,0,Z-.72,C*.78+.18),V=l(_,E,-X*.46,Z+.42,C*.44+.17),q=l(_,E,X*.46,Z+.38,C*.44+.17),re=[.95,.96,.98],$=[.83,.88,.93];n.push(pi(A,V,ne,re)),n.push(pi(V,B,ne,re)),n.push(pi(B,q,ne,$)),n.push(pi(q,M,ne,$))},h=(_,E,I,k,F,C=!1)=>{let z=C?[.93,.95,.97]:[.27,.47,.45],N=C?[.79,.85,.9]:[.16,.32,.34],j=[.95,.96,.98],W=[.84,.89,.93],Y=[{y0:0,y1:.44,w:F},{y0:.28,y1:.74,w:F*.76},{y0:.56,y1:1,w:F*.52}];for(let Q of Y){let ee=I+Q.y0*k,Z=I+Q.y1*k,oe=Q.w*.28,X=l(_,E,0,Z,oe),ne=l(_,E,-Q.w,ee,0),A=l(_,E,Q.w,ee,0),M=l(_,E,0,ee-.08,oe);if(n.push(pi(ne,M,X,z)),n.push(pi(M,A,X,N)),!C){let B=Z-(Z-ee)*.38,V=Q.w*.38,q=l(_,E,0,Z+.02,oe+.08),re=l(_,E,-V,B,.06),$=l(_,E,V,B,.06),le=l(_,E,0,B-.06,oe+.09);n.push(pi(re,le,q,j)),n.push(pi(le,$,q,W))}}},u=(_,E,I,k=1)=>{let F=1.85*k,C=1.25*k,z=1.05*k,N=new Qe(1,1,1),j=new nt,W=new hn,Y=new U,Q=new U,ee=(V,q,re,$,le,L,se,K,Ee,pe=0)=>{let Re=l(_,E,re,$,le);Y.set(Re[0],Re[1],Re[2]),W.setFromEuler(new In(0,-_,pe,"YXZ")),Q.set(L,se,K),j.compose(Y,W,Q),V.push(wv(q,j,Ee))};ee(n,N,0,I+C*.5,.25,F,C,z,[.46,.31,.22]);let Z=.85*k,oe=l(_,E,0,I+C+Z,.25+z*.55),X=l(_,E,-F*.64,I+C-.06,.25+z*.55),ne=l(_,E,F*.64,I+C-.06,.25+z*.55);n.push(pi(X,ne,oe,[.44,.29,.2]));let A=l(_,E,0,I+C+Z+.22*k,.25+z*.62),M=l(_,E,-F*.68,I+C+.14*k,.25+z*.62),B=l(_,E,F*.68,I+C+.14*k,.25+z*.62);n.push(fl(X,oe,A,M,[.95,.96,.98])),n.push(fl(oe,ne,B,A,[.85,.89,.94])),ee(n,N,-F*.28,I+C+Z*.72,.22,.22*k,.62*k,.22*k,[.56,.43,.36]);for(let V of[-.52*k,0,.52*k])ee(s,N,V,I+C*.46,.25+z*.52,.26*k,.32*k,.08,[1,.84,.52]);ee(s,N,0,I+C+Z*.34,.25+z*.56,.22*k,.24*k,.08,[1,.87,.58]),N.dispose()},d=(_,E,I,k,F)=>{for(let N=0;N<144;N++){let j=N/144*Math.PI*2,W=(N+1)/144*Math.PI*2,Y=E+I(j),Q=E+I(W),ee=l(j,_,0,Y,0),Z=l(W,_,0,Q,0),oe=l(j,_,0,Y-1.35,0),X=l(W,_,0,Q-1.35,0),ne=l(j,_,0,-24,0),A=l(W,_,0,-24,0);o.push(fl(oe,X,Z,ee,k)),o.push(fl(ne,A,X,oe,F))}},f=[{a:a(-36),y:2.05,w:12.2,sf:.46},{a:a(-22),y:.05,w:10.4,sf:.4},{a:a(-9),y:-1.65,w:9.8,sf:.34},{a:a(6),y:-1.75,w:10.2,sf:.34},{a:a(21),y:0,w:10.4,sf:.4},{a:a(35),y:2,w:12.2,sf:.46},{a:a(56),y:1.05,w:11.4,sf:.42},{a:a(76),y:2.1,w:12,sf:.46},{a:a(96),y:.05,w:10.6,sf:.38},{a:a(118),y:1.75,w:11.8,sf:.44},{a:a(140),y:-.15,w:10.4,sf:.38},{a:a(162),y:1.95,w:12,sf:.46},{a:a(182),y:-.25,w:10.6,sf:.36},{a:a(-156),y:1.85,w:11.8,sf:.45},{a:a(-134),y:-.05,w:10.6,sf:.38},{a:a(-110),y:2.05,w:12,sf:.46},{a:a(-88),y:.05,w:10.6,sf:.38},{a:a(-66),y:1.65,w:11.6,sf:.44},{a:a(-50),y:.15,w:10,sf:.4}];for(let _=0;_<f.length;_++){let E=f[_];c(E.a,33.2+_%2*.55,E.y,E.w,E.sf,1.45)}let m=_=>Math.sin(_*4+.5)*.52+Math.cos(_*7-.8)*.28;d(30.2,-4.65,m,[.85,.9,.95],[.68,.76,.84]);let x=[{a:a(-31.5),s:.96},{a:a(28.5),s:.86},{a:a(33.5),s:1},{a:a(72),s:.94},{a:a(108),s:.9},{a:a(148),s:.96},{a:a(-164),s:.92},{a:a(-126),s:.96},{a:a(-82),s:.92}];for(let _ of x){let E=-4.65+m(_.a)-.15;u(_.a,29.85,E,_.s)}let y=78;for(let _=0;_<y;_++){let E=_/y*Math.PI*2+(t()-.5)*.04,I=!1;for(let j of x)if(Math.abs(Math.atan2(Math.sin(E-j.a),Math.cos(E-j.a)))<a(3.6)){I=!0;break}if(I)continue;let k=-4.65+m(E)-.28,F=Math.atan2(Math.sin(E),Math.cos(E)),z=Math.abs(F)<a(14)?1.85+t()*.85:2.25+t()*1.45,N=z*(.36+t()*.08);h(E,29.6+(t()-.5)*.5,k,z,N,t()>.72)}let p=_=>Math.cos(_*5-.4)*.46+Math.sin(_*9+1.1)*.22;d(27.6,-6.15,p,[.91,.93,.96],[.76,.81,.87]);let b=[{a:a(-43.5),h:3.6,white:!1},{a:a(-40.5),h:3.1,white:!1},{a:a(-37.8),h:2.5,white:!0},{a:a(-35.2),h:2.9,white:!1},{a:a(36.2),h:2.8,white:!1},{a:a(39),h:3.3,white:!1},{a:a(41.8),h:2.7,white:!0},{a:a(44.6),h:3.5,white:!1}];for(let _=56;_<312;_+=12){let E=a(_);t()>.68||b.push({a:E,h:2.4+t()*1.35,white:t()>.72})}for(let _ of b){let E=-6.15+p(_.a)-.25;h(_.a,27.35,E,_.h,_.h*.37,_.white)}let v={uOpacity:{value:1},uNight:{value:1}},g=new wt({uniforms:v,transparent:!0,depthWrite:!0,fog:!1,vertexColors:!0,vertexShader:`
      varying vec3 vColor;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      void main() {
        vColor = color;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform float uNight;
      varying vec3 vColor;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;

      vec3 toLin(vec3 c) {
        return pow(max(c, vec3(0.0)), vec3(2.2));
      }

      void main() {
        // \u8F7B\u67D4\u5B9A\u5411\u6F2B\u53CD\u5C04 + \u7EB8\u827A\u706F\u7BB1\u5E95\u5C42\u67D4\u548C\u6696\u5149\u53CD\u5F39\uFF0C\u4FDD\u7559\u6E05\u6670\u7684\u6298\u7EB8\u660E\u6697\u7ACB\u4F53\u611F
        vec3 n = normalize(vNormalW);
        float key = 0.78 + 0.22 * dot(n, normalize(vec3(-0.45, 0.75, 0.50)));
        // \u663C\u591C\u8272\u6E29\uFF1A\u96EA\u591C\u6E05\u51B7\u975B\u7070\u84DD + \u5E95\u90E8\u6696\u706F\u7BB1\u8F89\u5149\uFF0C\u767D\u663C\u6E29\u6696\u5976\u6CB9\u7EB8\u8272
        vec3 baseCol = toLin(vColor) * key;
        vec3 nightTint = mix(vec3(1.02, 0.98, 0.94), vec3(0.76, 0.84, 0.96), uNight);
        vec3 col = baseCol * nightTint;

        // \u6A21\u62DF\u5723\u8BDE\u7EB8\u96D5\u706F\u7BB1\u4ECE\u5C71\u8C37\u540E\u65B9\u900F\u51FA\u7684\u5FAE\u5999\u6696\u5976\u6CB9\u5E95\u5149\uFF08\u4EC5\u8D34\u8FD1\u4E2D\u4F4E\u5C71\u8C37\uFF09
        float valleyGlow = exp(-pow((vWorldPos.y + 4.4) / 2.6, 2.0)) * (0.20 + 0.24 * uNight);
        col += toLin(vec3(0.96, 0.74, 0.46)) * valleyGlow * 0.26;

        // \u7EC6\u817B\u7EB8\u9762\u808C\u7406\uFF08\u6781\u8F7B\u91CF\u7A0B\u5E8F\u5316\u5FAE\u7C92\uFF09
        float grain = fract(sin(dot(floor(vWorldPos.xz * 22.0), vec2(12.9898, 78.233))) * 43758.5453);
        col *= (0.975 + 0.05 * grain);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `}),w=new P(ti(n,!1),g);w.name="papercraft-alps-and-pines",w.renderOrder=-6,n.forEach(_=>_.dispose());let S=new P(ti(o,!1),g);S.name="papercraft-snow-ribbons",S.renderOrder=-5,o.forEach(_=>_.dispose());let T=new ht({color:16767358,transparent:!0,opacity:1,fog:!1,toneMapped:!1}),R=new P(ti(s,!1),T);return R.name="papercraft-chalet-windows",R.renderOrder=-4,s.forEach(_=>_.dispose()),e(w),e(S),e(R),i.add(w,S,R),{paperUniforms:v,winMat:T}}function Pp(i,e,t){let n=new Ce;n.name="papercraft-sky-360",n.visible=!0,t(n),i.add(n);let s={uOpacity:{value:1},uNight:{value:1},uTime:{value:0}},o=new wt({uniforms:s,side:Xt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform float uNight;
      uniform float uTime;
      varying vec3 vDir;

      vec3 toLin(vec3 srgb) {
        return pow(max(srgb, vec3(0.0)), vec3(2.2)) * 1.04;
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

      void main() {
        vec3 d = normalize(vDir);

        // \u96EA\u591C\uFF1A\u7EAF\u51C0\u6DF1\u9083\u5317\u6B27\u666E\u9C81\u58EB\u5361\u7EB8\u84DD\uFF08\u907F\u514D\u6696\u5149\u4E0A\u6EA2\u53D8\u7070\u8910\uFF09\uFF0C\u4EC5\u8D34\u8FD1\u5C71\u8C37\u5904\u900F\u51FA\u7CBE\u81F4\u6696\u706F\u7BB1\u5149\u8FB9
        vec3 nZenith  = toLin(vec3(0.056, 0.122, 0.222));
        vec3 nMid     = toLin(vec3(0.112, 0.208, 0.332));
        vec3 nBacklit = toLin(vec3(0.840, 0.650, 0.410));

        // \u5348\u540E/\u6E05\u6668\uFF1A\u67D4\u548C\u6696\u7070\u84DD\u7ED8\u672C\u7EB8\u7A7A -> \u5976\u6CB9\u674F\u4EC1\u5730\u5E73\u5149
        vec3 dZenith  = toLin(vec3(0.225, 0.325, 0.455));
        vec3 dMid     = toLin(vec3(0.395, 0.478, 0.578));
        vec3 dBacklit = toLin(vec3(0.920, 0.785, 0.615));

        vec3 cZenith  = mix(dZenith, nZenith, uNight);
        vec3 cMid     = mix(dMid, nMid, uNight);
        vec3 cBacklit = mix(dBacklit, nBacklit, uNight);

        float toMid = smoothstep(-0.28, -0.14, d.y);
        float toTop = smoothstep(-0.10, 0.12, d.y);
        vec3 col = mix(cMid * 0.85, cMid, toMid);
        col = mix(col, cZenith, toTop);

        // \u5C71\u540E\u706F\u7BB1\u514B\u5236\u6696\u5149\u5E26\uFF08\u6536\u7D27\u5728 d.y\u2248-0.19 \u5C71\u810A\u4F4E\u8C37\uFF0C\u886C\u4EAE\u96EA\u5CF0\u8FB9\u7F18\u540C\u65F6\u4FDD\u6301\u4E0A\u7A7A\u7EAF\u6B63\u6DF1\u84DD\uFF09
        float rimGlow = exp(-pow((d.y + 0.19) / 0.068, 2.0));
        col += cBacklit * rimGlow * (0.20 + 0.16 * uNight);

        // \u67D4\u548C\u68C9\u7EB8\u7EA4\u7EF4\u808C\u7406\uFF083D \u7403\u9762\u53CC\u9891\u566A\u58F0\uFF0C\u96F6\u63A5\u7F1D\uFF09
        float paperFib = noise3(d * 24.0) * 0.55 + noise3(d * 68.0) * 0.45;
        col *= (0.955 + 0.09 * paperFib);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `}),r=new P(new et(42,48,32),o);r.name="papercraft-sky-dome",r.renderOrder=-10,n.add(r);let a=Av(),l=520,c=new Float32Array(l*3),h=pl(202601);for(let C=0;C<l;C++){let z=h()*Math.PI*2,N=-.06+Math.pow(h(),.75)*1.02,j=Math.sqrt(Math.max(1e-4,1-N*N)),W=39;c[C*3]=Math.sin(z)*j*W,c[C*3+1]=N*W,c[C*3+2]=-Math.cos(z)*j*W}let u=new tt;u.setAttribute("position",new st(c,3));let d=new un({color:16251391,map:a,size:.26,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}),f=new Zt(u,d);f.name="papercraft-sky-dots",f.renderOrder=-9,n.add(f);let m=C=>C*Math.PI/180,x=Tv(),y=Cp(0),p=Cp(1),b=Sv(),v=Rv(),g=new Et(1,1),w=[],S=(C,z,N,j,W,Y,Q,ee={})=>{if(!C)return null;let Z=new ht({map:C,transparent:!0,opacity:Q,depthWrite:!1,side:gt,fog:!1}),oe=new P(g,Z);oe.position.set(Math.sin(z)*N,j,-Math.cos(z)*N),oe.lookAt(0,j,0),oe.scale.set(W,Y,1),oe.renderOrder=ee.renderOrder??-8,n.add(oe);let X={mesh:oe,mat:Z,baseOp:Q,a0:z,r:N,y:j,isMoon:!!ee.isMoon,isStar:!!ee.isStar,spin:ee.spin||0,drift:ee.drift||0,bobAmp:ee.bobAmp||0,phase:ee.phase||z*2.1};return w.push(X),X};S(x,m(-11.5),35.8,1.95,5.2,5.2,.98,{isMoon:!0,renderOrder:-8});let T=null;if(e){T=new Dn({map:e,color:16772288,transparent:!0,opacity:.26,blending:Ot,depthWrite:!1,fog:!1});let C=new zn(T);C.position.set(Math.sin(m(-11.5))*36.2,1.95,-Math.cos(m(-11.5))*36.2),C.scale.set(7.2,7.2,1),C.renderOrder=-9,n.add(C)}let R=[{a:m(-22.5),y:2.35,w:6.4,h:3.2,v:0},{a:m(12.5),y:1.05,w:5.2,h:2.6,v:1},{a:m(24.5),y:2.45,w:6.8,h:3.4,v:0},{a:m(50),y:1.65,w:5.8,h:2.9,v:1},{a:m(76),y:2.55,w:6.6,h:3.3,v:0},{a:m(104),y:1.25,w:5.4,h:2.7,v:1},{a:m(132),y:2.35,w:6.4,h:3.2,v:0},{a:m(160),y:1.45,w:5.6,h:2.8,v:1},{a:m(-172),y:2.45,w:6.6,h:3.3,v:0},{a:m(-144),y:1.35,w:5.4,h:2.7,v:1},{a:m(-116),y:2.5,w:6.4,h:3.2,v:0},{a:m(-88),y:1.4,w:5.6,h:2.8,v:1},{a:m(-60),y:2.3,w:6.2,h:3.1,v:0},{a:m(-40),y:1.15,w:4.8,h:2.4,v:1}];for(let C=0;C<R.length;C++){let z=R[C];S(z.v===0?y:p,z.a,35+C%3*.45,z.y,z.w,z.h,.96,{drift:.0022*(C%2===0?1:-1),bobAmp:.09,phase:C*1.3,renderOrder:-8})}let _=[{a:m(-29.5),y:3.1,s:1.55},{a:m(-19.5),y:.75,s:1.1},{a:m(7),y:2.75,s:1.85},{a:m(21.5),y:.78,s:1.05},{a:m(38),y:2.7,s:1.5}],E=pl(202699);for(let C=52;C<322;C+=14)_.push({a:m(C+(E()-.5)*6),y:.65+E()*2.85,s:1.05+E()*.85});for(let C=0;C<_.length;C++){let z=_[C];S(b,z.a,34.6,z.y,z.s,z.s,.92,{spin:(C%2===0?1:-1)*.06,bobAmp:.08,phase:C*.9,renderOrder:-7})}let I=[{a:m(-38),y:1.9,s:.86},{a:m(-17.5),y:2.4,s:.82},{a:m(-7.5),y:2.18,s:.88},{a:m(16.5),y:2.42,s:.84},{a:m(32.5),y:1.85,s:.78}],k=pl(202677);for(let C=48;C<320;C+=13)I.push({a:m(C+(k()-.5)*5),y:1.15+k()*2.35,s:.68+k()*.34});for(let C=0;C<I.length;C++){let z=I[C];S(v,z.a,35.4,z.y,z.s,z.s,.94,{isStar:!0,bobAmp:.06,phase:C*1.7,renderOrder:-7})}let F=Cv(n,t);return{skyRoot:n,update(C,z,N,j=1){let W=C&&z>.01;if(n.visible=W,!W)return;let Y=Math.max(0,Math.min(1,z)),Q=Math.max(0,Math.min(1,j));s.uOpacity.value=Y,s.uNight.value=Q,s.uTime.value=N,F.paperUniforms.uOpacity.value=Y,F.paperUniforms.uNight.value=Q,F.winMat.opacity=Y*(.35+.65*Q)*(.94+Math.sin(N*1.8)*.06),d.opacity=Y*Math.max(0,(Q-.25)/.75)*.82,T&&(T.opacity=Y*(.08+.22*Q));for(let ee=0;ee<w.length;ee++){let Z=w[ee],oe=Z.baseOp*Y;(Z.isMoon||Z.isStar)&&(oe*=.28+.72*Q),Z.mat.opacity=oe;let X=Z.a0+Math.sin(N*.16+Z.phase)*Z.drift*8,ne=Z.y+Math.sin(N*.45+Z.phase)*Z.bobAmp;Z.mesh.position.set(Math.sin(X)*Z.r,ne,-Math.cos(X)*Z.r),Z.mesh.lookAt(0,ne,0),Z.spin!==0&&(Z.mesh.rotation.z+=N*Z.spin)}}}}var rM=Po-.34,aM=di*.5-.34;function Ip(i,e,t,n=null,s=null,o=null){let r=i.materials,a=sl(20261225),l=new Ce;l.name="left-page-content";let c=new Ce;c.name="right-page-content";let h=new Ce;h.name="spine-vfold-content",h.position.set(0,-zi,0),t.leftPageSurface.add(l),t.rightPageSurface.add(c),t.spineCenterGroup.add(h);let u=new Ce,d=new Ce,f=new Ce;l.add(u,d,f);let m=new Ce,x=new Ce,y=new Ce;c.add(m,x,y);let p=new Ce;h.add(p);let b=new Ce;b.name="layer-fx";let v=(L,se,K="solid",Ee=[],pe=.05)=>(L.name=se,L.userData.clipEntity=se,L.userData.clipCategory=K,L.userData.clipAllowWith=Ee,L.userData.clipShrink=pe,L),g=L=>(L.userData.clipIgnore=!0,L),w=[],S=(L,se)=>{L.traverse(K=>{K.isMesh&&(K.userData.landmarkId=se,w.push(K))})},T=[],R=[],_=[],E=[],I=new Nn([new U(-5.85,.08,1.9),new U(-5.15,.08,4.08),new U(-2.5,.08,4.28),new U(0,.08,4.28),new U(2.5,.08,4.28),new U(5.15,.08,4.08),new U(5.85,.08,1.9),new U(5.75,.08,.25),new U(4.25,.08,-.95),new U(2.72,.08,-2.25),new U(0,.08,-2.75),new U(-2.72,.08,-2.25),new U(-4.25,.08,-.95),new U(-5.75,.08,.25)],!0,"catmullrom",.45);Pv(u,m,r,I),Iv(u,m,r,a),n&&n.pond&&n.props?hp(u,r,n,e,T,_,S,v):Lv(u,r,e,T,_,S,v);let k=n&&n.cottage?up(d,x,r,n,e,T,_,E,S,v,g):qf(d,x,r,e,T,_,E,S,v,g),F=n&&n.market?dp(x,r,n,e,T,_,S,v,g):$f(x,r,e,T,_,S,v,g),C=n&&n.carouselWindmill?fp(d,r,n,e,S,v,g):Zf(d,r,e,S,v,g),z=jf(x,r,e,S,v,g);Dv(d,x,r,e,a,v,g),bp(u,m,d,x,r,T,g);let N=Kf(p,u,m,r,i.glowHaloMap,e,T,R,_,S,v,g),j=ot(o?.treeCelestial,"ZOD_TreeGarlands_Root",!0),W=j?.getObjectByName("ZOD_Garlands_Waist")||null;if(j&&N?.treeSpinGroup){g(j);let L=new Set;j.traverse(se=>{if(!se.isMesh||!se.material)return;(se.material.name||"").includes("Bulb")&&!L.has(se.material.uuid)&&(L.add(se.material.uuid),R.push({mat:se.material,phase:.7}))}),N.treeSpinGroup.add(j)}let Y=n&&n.train?pp(b,f,y,r,n,e,I,T,_,S,v,g,gn):Jf(b,f,y,r,e,I,_,S,v,g,gn),Q=n&&n.pond?mp(f,n,S,v):Hv(f,r,S,v),ee=Nv(b,r,E,Y.chimneyAnchor,g),Z=Bv(b,r,g),oe=Uv(b,a,i.softDotMap,g);hs(u),hs(m),hs(d),hs(x),z?.root&&hs(z.root,new Set(z.root.children.filter(L=>L.type==="Group")));let X=Sp({spAssets:s,leftTerrain:u,rightTerrain:m,leftArch:d,rightArch:x,leftKinetic:f,rightKinetic:y,fxRoot:b,treeResult:N,cottagesResult:k,marketResult:F,carouselResult:C,windmillResult:z,paperTrainResult:Y,trackCurve:I,EXPLODED_LAYERS:gn,emissiveWindows:T,localLights:_,glowHaloMap:i.glowHaloMap,markEntity:v,markIgnore:g}),ne=Ap({zodAssets:o,leftTerrain:u,rightTerrain:m,leftArch:d,rightArch:x,leftKinetic:f,rightKinetic:y,fxRoot:b,treeResult:N,cottagesResult:k,marketResult:F,carouselResult:C,windmillResult:z,trackCurve:I,EXPLODED_LAYERS:gn,glowHaloMap:i.glowHaloMap,bookCoverMat:r.bookCover,markIgnore:g}),A=Pp(b,i.glowHaloMap,g),M={openAngleDeg:180,explodedAmount:0,targetExplodedAmount:0,themeId:"papercraft",activeStyleId:"steampunk",themeProgress:0,targetThemeProgress:0,steampunkProgress:0,constellationProgress:0,themeAnimActive:!1,themeTransitionDur:3.4,rpm:28,playing:!0,trainProgress:.14,trainBoost:0,treeSpinBoost:0,treeMusicTime:0,roofOpen:!1,roofProgress:0,marketCheerTime:0,pondTwirlTime:0,carouselBoostTime:0,carouselAngle:0,windmillAngle:0,skaterPhase:0,selectedLandmarkId:null,showAudioNodes:!1,snowEnabled:!0,confettiMode:!1,snowDensity:.65,windSpeed:.35};function B(L){L==="steampunk"||L==="constellation"?(M.themeId=L,M.activeStyleId=L,M.targetThemeProgress=1,M.themeAnimActive=!0,L==="steampunk"&&X.triggerMorphBurst&&X.triggerMorphBurst()):(M.themeId="papercraft",M.targetThemeProgress=0,M.themeAnimActive=!0,X.triggerMorphBurst&&M.steampunkProgress>.1&&X.triggerMorphBurst())}function V(L,se=M.activeStyleId){let K=qe(L,0,1),Ee=se==="constellation"?"constellation":"steampunk";M.activeStyleId=Ee,M.themeProgress=K,M.targetThemeProgress=K,M.themeAnimActive=!1,M.themeId=K>=.5?Ee:"papercraft",M.steampunkProgress=Ee==="steampunk"?K:0,M.constellationProgress=Ee==="constellation"?K:0}function q(L){for(let se of e)se.visible=L}function re(L,se){let K=M.openAngleDeg,Ee=Rt(160,178,K);M.explodedAmount=ze(M.explodedAmount,M.targetExplodedAmount*Ee,Math.min(1,L*6.5));let pe=M.explodedAmount;u.position.y=pe*gn[1].offsetY,m.position.y=pe*gn[1].offsetY,d.position.y=pe*gn[2].offsetY,x.position.y=pe*gn[2].offsetY,p.position.y=pe*gn[3].offsetY,f.position.y=pe*gn[4].offsetY,y.position.y=pe*gn[4].offsetY,l.visible=se.itemsVisible,c.visible=se.itemsVisible,h.visible=se.itemsVisible,l.scale.set(1,se.pageScaleY,1),c.scale.set(1,se.pageScaleY,1);let Re=ze(.02,1,Rt(38,165,K));N.treeWrap.scale.set(Re,se.treeScaleY,ze(.18,1,Rt(32,158,K))),h.position.y=ze(.12,-zi,Rt(20,165,K)),b.visible=K>65}function $(L){switch(L){case"tree-music":return M.treeSpinBoost=2.6,M.treeMusicTime=4.2,"\u5DF2\u5C55\u5F00\u5723\u8BDE\u6811\u516B\u97F3\u76D2\uFF0C\u5F69\u706F\u5F8B\u52A8\u4E2D";case"train-whistle":return M.trainBoost=2.2,ee.burstTrainSteam(),"\u84B8\u6C7D\u5C0F\u706B\u8F66\u62C9\u54CD\u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B\u5E76\u52A0\u901F\u51FA\u53D1";case"cottage-roof":return M.roofOpen=!M.roofOpen,M.roofOpen?"03 \u53F7\u5C0F\u5C4B\u539A\u96EA\u5C4B\u9876\u5DF2\u6380\u5F00\uFF0C\u7AA5\u89C1\u6696\u5FC3\u58C1\u7089\u4E0E\u6276\u624B\u6905":"03 \u53F7\u5C0F\u5C4B\u5C4B\u9876\u5DF2\u8F7B\u8F7B\u5408\u4E0A";case"market-cheer":return M.marketCheerTime=4,"\u51AC\u65E5\u5E02\u96C6\u4E32\u706F\u70B9\u4EAE\uFF0C\u6BDB\u6BE1\u6751\u6C11\u6B22\u547C\u6447\u94C3";case"pond-twirl":return M.pondTwirlTime=4.2,"\u51B0\u9762\u6ED1\u51B0\u5C0F\u4EBA\u5F00\u542F\u82B1\u6837\u65CB\u8F6C\u8868\u6F14";case"carousel-boost":return M.carouselBoostTime=4.5,"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66\u5F00\u542F\u534E\u5C14\u5179\u52A0\u901F";default:return"\u673A\u5173\u5DF2\u89E6\u53D1"}}function le(L,se,K,Ee){re(L,Ee);let pe=M.playing?M.rpm/28:0;M.trainBoost=Math.max(0,M.trainBoost-L*.72),M.treeSpinBoost=Math.max(0,M.treeSpinBoost-L*.85),M.treeMusicTime=Math.max(0,M.treeMusicTime-L),M.marketCheerTime=Math.max(0,M.marketCheerTime-L),M.pondTwirlTime=Math.max(0,M.pondTwirlTime-L),M.carouselBoostTime=Math.max(0,M.carouselBoostTime-L);let Re=M.openAngleDeg>=166,Ie=Re?.044*pe+.085*M.trainBoost:0;M.trainProgress=(M.trainProgress+L*Ie)%1,Y.update(M.trainProgress,se,pe+M.trainBoost,Re,M.openAngleDeg,M.explodedAmount,K);let O=.74*pe+(M.pondTwirlTime>0?1.55:0);M.skaterPhase+=L*O,Q.update(M.skaterPhase,M.pondTwirlTime>0,se,L);let H=.86*pe+(M.carouselBoostTime>0?2.2:0);M.carouselAngle+=L*H,M.windmillAngle+=L*(.9*pe+(M.carouselBoostTime>0?1.8:0)),C.update(M.carouselAngle,se,K,M.carouselBoostTime>0),z.update(M.windmillAngle),N.update(L,se,K,M.treeSpinBoost,M.treeMusicTime>0);let ae=M.roofOpen?1:0;if(M.roofProgress=ze(M.roofProgress,ae,Math.min(1,L*6)),k.update(M.roofProgress,se,K),F.update(se,K,M.marketCheerTime>0),M.themeAnimActive){let fe=L/Math.max(.5,M.themeTransitionDur),Te=M.themeId==="steampunk"?1:0,Le=M.themeId==="constellation"?1:0,ke=Te===0&&M.steampunkProgress>0,Ne=Le===0&&M.constellationProgress>0;ke?M.steampunkProgress=Math.max(0,M.steampunkProgress-fe*(Le===1?2.6:1)):Te===1&&M.constellationProgress<.12&&(M.steampunkProgress=Math.min(1,M.steampunkProgress+fe)),Ne?M.constellationProgress=Math.max(0,M.constellationProgress-fe*(Te===1?2.6:1)):Le===1&&M.steampunkProgress<.12&&(M.constellationProgress=Math.min(1,M.constellationProgress+fe)),M.themeProgress=M.activeStyleId==="constellation"?M.constellationProgress:M.steampunkProgress,Math.abs(M.steampunkProgress-Te)<1e-4&&Math.abs(M.constellationProgress-Le)<1e-4&&(M.steampunkProgress=Te,M.constellationProgress=Le,M.themeAnimActive=!1)}ee.update(L,Re,pe+M.trainBoost),oe.update(L,se,M.snowEnabled&&M.openAngleDeg>90,M.confettiMode,M.snowDensity,M.windSpeed),Z.update(se,M.selectedLandmarkId,M.showAudioNodes,Y.currentPos,M.explodedAmount);let ye=M.steampunkProgress,we=M.constellationProgress;X.update({progress:ye,dt:L,elapsed:se,nightFactor:K,speedFactor:pe+M.trainBoost,openAngleDeg:M.openAngleDeg,explodedAmt:M.explodedAmount,trainProgress:M.trainProgress,windmillAngle:M.windmillAngle}),ne.update({progress:we,dt:L,elapsed:se,nightFactor:K,speedFactor:pe+M.trainBoost,openAngleDeg:M.openAngleDeg,explodedAmt:M.explodedAmount,trainProgress:M.trainProgress,windmillAngle:M.windmillAngle});let J=hl(ye),be=br(we),ue=M.openAngleDeg>20,ge=Math.max(J.sky??J.atmosphere,be.sky),Ae=qe(1-ge*1.25,0,1);if(A.update(M.openAngleDeg>90,Ae,se,K),N?.starGroup){let fe=Math.min(J.treeStarOut,be.treeStarOut);N.starGroup.visible=fe>.02,N.starGroup.scale.setScalar(Math.max(.01,fe))}if(N?.topSnowCap){let fe=Math.min(J.treeStarOut,be.treeStarOut);N.topSnowCap.scale.setScalar(ze(.65,1,fe))}if(j&&(j.visible=ue),W){let fe=qe(1-J.core*1.15,0,1),Te=ze(.38,1,fe);W.visible=J.core<.85,W.scale.set(Te,ze(.6,1,fe),Te)}if(Y?.setMorphScale&&Y.setMorphScale(Math.min(J.trainPaper,be.trainPaper)),z?.root){let fe=qe(1-Math.max(J.buildings,be.buildings)*1.25,0,1);z.root.visible=ue&&fe>.02,z.root.scale.setScalar(.76*Math.max(.01,fe))}if(F?.woodPoles?.length){let fe=Math.max(J.market,be.market);F.woodPoles.forEach((Te,Le)=>{let ke=Le*.06,Ne=qe((fe-ke)/Math.max(.1,1-ke),0,1),We=qe(1-Ne*1.35,0,1);Te.visible=We>.02,Te.scale.set(1,Math.max(.01,We),1)})}if(N?.treeTrimMat){let fe=new _e(16118506),Te=new _e(14198856),Le=new _e(14334058),ke=qe(Math.max(J.core,be.core),0,1);N.treeTrimMat.color.copy(fe).lerp(we>=ye?Le:Te,ke),N.treeTrimMat.metalness=ze(0,.72,ke),N.treeTrimMat.roughness=ze(.92,.28,ke)}if(N?.treeGreenDarkMat&&N?.treeGreenLightMat){let fe=new _e(737330),Te=new _e(1334857),Le=be.core;N.treeGreenDarkMat.color.copy(N.baseGreenDarkColor).lerp(fe,Le),N.treeGreenLightMat.color.copy(N.baseGreenLightColor).lerp(Te,Le),N.treeGreenDarkMat.roughness=ze(.92,.78,Le),N.treeGreenLightMat.roughness=ze(.92,.78,Le)}}return{worldRoot:b,interactiveMeshes:w,emissiveWindows:T,treeFairyMats:R,localLights:_,state:M,steampunkAvailable:X.available,constellationAvailable:ne.available,setTheme:B,setThemeProgress:V,setSteampunkPrewarmVisible:L=>{X.setPrewarmVisible&&X.setPrewarmVisible(L),ne.setPrewarmVisible&&ne.setPrewarmVisible(L)},getThemeProgress:()=>M.themeProgress,getTrainPosition:()=>Y.currentPos.clone(),getExplodedOffset:L=>{let se=gn.findIndex(K=>K.id===L);return se>=0?gn[se].offsetY*M.explodedAmount:0},setFoldBlueprintVisible:q,triggerAction:$,update:le}}function Pv(i,e,t,n){let o=new Qe(.62,.055,.11),r=new Qe(.76,.025,.24),a=new U(0,1,0),l=[],c=[],h=180;for(let b=0;b<=h;b++){let v=b/h,g=n.getPointAt(v),w=n.getTangentAt(v).normalize(),S=new U().crossVectors(w,a).normalize(),T={l:g.clone().addScaledVector(S,-.19).add(new U(0,.05,0)),r:g.clone().addScaledVector(S,.19).add(new U(0,.05,0)),x:g.x};g.x<=-.06?l.push(T):g.x>=.06&&c.push(T)}let u=[],d=[],f=[],m=[],x=new vt;for(let b=0;b<86;b++){let v=b/86,g=n.getPointAt(v),w=n.getTangentAt(v).normalize(),S=g.x<-.02;x.position.set(g.x,.015,g.z),x.lookAt(g.x+w.x,.015,g.z+w.z),x.updateMatrix(),(S?u:d).push(x.matrix.clone()),x.position.set(g.x,.036,g.z),x.lookAt(g.x+w.x,.036,g.z+w.z),x.updateMatrix(),(S?f:m).push(x.matrix.clone())}let y=(b,v,g,w,S)=>{if(w.length===0)return;let T=new Hn(v,g,w.length);for(let R=0;R<w.length;R++)T.setMatrixAt(R,w[R]);T.instanceMatrix.needsUpdate=!0,T.castShadow=S,T.receiveShadow=!0,T.userData.clipIgnore=!0,b.add(T)};y(i,r,t.kraft,u,!1),y(e,r,t.kraft,d,!1),y(i,o,t.barkDark,f,!1),y(e,o,t.barkDark,m,!1);let p=(b,v)=>{let g=[],w=[];for(let S=0;S<b.length;S++){let T=b[S];w.length>0&&w[w.length-1].l.distanceTo(T.l)>.85&&(w.length>=2&&g.push(w),w=[]),w.push(T)}w.length>=2&&g.push(w);for(let S of g)for(let T of["l","r"]){let R=new Nn(S.map(E=>E[T]),!1),_=new P(new Mo(R,Math.max(16,S.length*2),.026,6,!1),t.metalDark);_.castShadow=!0,v.add(_)}};p(l,i),p(c,e)}function Iv(i,e,t,n){let s=[[-6.95,.9],[-6.85,2.7],[-6.6,4.35],[-4.55,4.82],[-1.35,4.8]],o=[[6.95,.9],[6.85,2.7],[6.6,4.35],[4.55,4.82],[1.35,4.8]],r=(a,l,c)=>{let h=new Ce;h.position.set(l,0,c);let u=2+Math.floor(n()*3);for(let d=0;d<u;d++){let f=.16+n()*.1,m=new P(new vi(f,1),t.cotton),x=.48;m.scale.set(1.12,x,.96),m.position.set((n()-.5)*.34,f*x+.01,(n()-.5)*.2),m.receiveShadow=!0,h.add(m)}a.add(h)};s.forEach(([a,l])=>r(i,a,l)),o.forEach(([a,l])=>r(e,a,l))}function Lv(i,e,t,n,s,o,r){let a=new Ce;a.position.set(-3.05,.02,2.05),r(a,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let l=(g=1)=>{let w=new ts,S=[[-1.95,.15],[-1.65,1.05],[-.55,1.25],[.35,.85],[1.25,1.12],[1.95,.4],[1.75,-.68],[.75,-1.18],[-.45,-.95],[-1.55,-.88]].map(([T,R])=>new Se(T*g,R*g));return w.moveTo(S[0].x,S[0].y),w.splineThru([...S.slice(1),S[0]]),w},c=new ns(l(1.06),{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.04,bevelSegments:2});c.rotateX(-Math.PI*.5);let h=new P(c,e.paperSnow);h.position.y=.02,h.receiveShadow=!0,h.castShadow=!0,a.add(h);let u=new ns(l(.95),{depth:.145,bevelEnabled:!1});u.rotateX(-Math.PI*.5);let d=new P(u,e.ice);d.receiveShadow=!0,a.add(d);let f=[];for(let g=0;g<=56;g++){let w=Co(g/56*Math.PI*2,1.18,.72);f.push(new U(w.x,.155,w.z))}let m=new Gn(new tt().setFromPoints(f),new Ut({color:16777215,transparent:!0,opacity:.58}));a.add(m);for(let g=0;g<8;g++){let w=-.3+g/7*(Math.PI*1.15),S=Math.cos(w)*2.08,T=Math.sin(w)*1.32,R=new P(Me(.085,.36,.085,.025,2),e.barkDark);R.position.set(S,.24,T),R.castShadow=!0;let _=new P(new et(.048,8,6),e.paperSnow);if(_.scale.set(1.05,.65,1.05),_.position.set(S,.43,T),a.add(R,_),g<7){let E=-.3+(g+1)/7*(Math.PI*1.15),I=Math.cos(E)*2.08,k=Math.sin(E)*1.32,F=Math.hypot(I-S,k-T);for(let C of[.22,.34]){let z=new P(Me(F,.048,.044,.016,2),e.corrugatedBrown);z.position.set((S+I)/2,C,(T+k)/2),z.rotation.y=-Math.atan2(k-T,I-S),a.add(z)}}}let x=Er(e);x.position.set(-.35,.14,1.48),x.rotation.y=Math.PI,a.add(x);let y=rl(e,n,s);y.position.set(1.92,.12,-.58);let p=rl(e,n,s);p.position.set(-1.95,.12,-.45),a.add(y,p);let b=[[-1.45,1.05,.34,.42],[1.48,.92,.3,.38],[1.25,-1.08,.28,.36]];for(let[g,w,S,T]of b){let R=new P(new vi(S,2),e.cotton);R.scale.set(1.45,T,.95),R.position.set(g,S*T+.08,w),R.receiveShadow=!0,a.add(R)}let v=new Yt(new Qt(c,28),new Ut({color:10373691,transparent:!0,opacity:.65}));v.visible=!1,h.add(v),t.push(v),o(a,"pond"),i.add(a)}function Dv(i,e,t,n,s,o,r){[[-6.95,-4.4],[-6.9,1.55],[-6.8,3.65],[-6.7,4.45],[-.48,-4.45],[6.95,-1.75],[6.85,1.55],[6.8,3.65],[6.7,4.45],[.48,-4.45]].forEach(([l,c],h)=>{let u=new Ce;u.position.set(l,.08,c),o(u,`pine-${h}`,"pine",["terrain"],.12),ei(u,t,1.25,1.25,.008,r);let d=.62+s()*.28,f=new P(new Fe(.06,.095,.36,6),t.barkDark);f.position.y=.18,u.add(f);let m=h%2===0?t.feltGreen:t.feltGreenLight;for(let y=0;y<3;y++){let p=ls(.54-y*.12,.66-y*.06,8,.76),b=new P(p,m);b.position.y=.58+y*.36,b.castShadow=!0,b.receiveShadow=!0,u.add(b);let v=new P(ls(.55-y*.12,.12,8,.8),t.paperSnow);if(v.position.y=.3+y*.36,u.add(v),y===0&&h%3===0){let g=new Yt(new Qt(p,18),new Ut({color:10373691,transparent:!0,opacity:.55}));g.visible=!1,b.add(g),n.push(g)}}let x=new P(new Tt(.15,.2,8),t.paperSnow);x.position.y=1.62,u.add(x),u.scale.setScalar(d),(l<0?i:e).add(u)})}function Hv(i,e,t,n){let o=[{offset:0,color:10373691,rx:1.18,rz:.74},{offset:Math.PI*2/3,color:4024915,rx:1.12,rz:.7},{offset:Math.PI*4/3,color:14262347,rx:1.06,rz:.66}].map((r,a)=>{let l=qh(e,r.color,!0);return n(l.root,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l.root,"pond"),i.add(l.root),{...l,...r}});return{update(r,a,l,c){for(let h of o){let u=Co(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll;let d=Math.sin(l*5.2+h.offset)*.42;h.legL.rotation.x=d,h.legR.rotation.x=-d,h.armL.rotation.x=-d*.6,h.armR.rotation.x=d*.6}}}}function Nv(i,e,t,n,s){let o=[],r=new vi(.15,1),a=d=>{let f=new Ve({color:16513267,roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),m=new P(r,f);return s(m),m.visible=!1,i.add(m),{mesh:m,mat:f,isTrain:d,age:0,life:1.6+Math.random()*.7,vel:new U,active:!1,driftSeed:Math.random()*Math.PI*2}};for(let d=0;d<16;d++)o.push(a(!1));for(let d=0;d<16;d++)o.push(a(!0));let l=new U,c=0,h=0,u=(d,f,m=.55)=>{let x=o.find(y=>y.isTrain===f&&!y.active);!x||!d||(d.getWorldPosition(l),x.active=!0,x.age=0,x.life=f?1.55+Math.random()*.5:2.4+Math.random()*.85,x.mesh.position.copy(l),x.mesh.scale.setScalar(m),x.mat.opacity=f?.74:.62,x.mesh.visible=!0,x.vel.set((Math.random()-.5)*.16,f?.82:.44,(Math.random()-.5)*.16))};return{burstTrainSteam(){for(let d=0;d<6;d++)u(n,!0,.78+d*.08)},update(d,f,m){f&&(c+=d,c>.42&&t.length>0&&(c=0,u(t[Math.floor(Math.random()*t.length)],!1,.46)),h+=d*Math.max(.4,m),h>.19&&(h=0,u(n,!0,.5)));for(let x of o){if(!x.active)continue;x.age+=d;let y=x.age/x.life;if(y>=1){x.active=!1,x.mesh.visible=!1,x.mat.opacity=0;continue}x.mesh.position.addScaledVector(x.vel,d),x.mesh.position.x+=Math.sin(x.age*3.2+x.driftSeed)*d*.2,x.mesh.position.z+=Math.cos(x.age*2.4+x.driftSeed)*d*.1;let p=(x.isTrain?.38:.32)+Math.pow(y,.72)*(x.isTrain?.92:.76);x.mesh.scale.setScalar(p);let b=Math.min(1,y/.14),v=Math.pow(Math.max(0,1-y),1.55);x.mat.opacity=(x.isTrain?.62:.46)*b*v}}}}function Bv(i,e,t){let n=new Ce;t(n);let s=new P(new Eo(.95,1.08,32),new ht({color:14262347,side:gt,transparent:!0,opacity:.9})),o=new P(new Eo(1.26,1.33,32),new ht({color:10373691,side:gt,transparent:!0,opacity:.72}));s.rotation.x=-Math.PI*.5,o.rotation.x=-Math.PI*.5,n.add(s,o),n.visible=!1,i.add(n);let r=wn.map(a=>{let l=new P(new Eo(.8,.92,32),new ht({color:4024915,side:gt,transparent:!0,opacity:.55}));return t(l),l.rotation.x=-Math.PI*.5,l.position.set(a.audioPos[0],.22,a.audioPos[2]),l.visible=!1,i.add(l),{id:a.id,mesh:l,phase:Math.random()*6}});return{update(a,l,c,h,u){if(l&&u<.2){let d=wn.find(f=>f.id===l);if(d){n.visible=!0;let f=l==="train"?[h.x,.24,h.z]:[d.target[0],.24,d.target[2]];n.position.set(f[0],f[1],f[2]),n.scale.setScalar(1+Math.sin(a*4.5)*.08),o.rotation.z=a*.6}}else n.visible=!1;for(let d of r){if(d.mesh.visible=c,!c)continue;d.id==="train"&&d.mesh.position.set(h.x,.24,h.z);let f=(a*.65+d.phase)%1;d.mesh.scale.setScalar(.65+f*1.9),d.mesh.material.opacity=(1-f)*.65}}}}function Uv(i,e,t,n){let r=new Float32Array(2040),a=new Float32Array(680),l=new Float32Array(680);for(let w=0;w<680;w++)r[w*3]=(e()-.5)*20,r[w*3+1]=.2+e()*11.5,r[w*3+2]=(e()-.5)*16,a[w]=.65+e()*1.1,l[w]=e()*Math.PI*2;let c=new tt;c.setAttribute("position",new st(r.subarray(0,460*3),3));let h=new un({color:16054524,map:t,size:.12,transparent:!0,opacity:.72,alphaTest:.03,depthWrite:!1}),u=new Zt(c,h);n(u),i.add(u);let d=new tt;d.setAttribute("position",new st(r.subarray(460*3),3));let f=new un({color:16777215,map:t,size:.2,transparent:!0,opacity:.54,alphaTest:.03,depthWrite:!1}),m=new Zt(d,f);n(m),i.add(m);let x=new Et(.14,.1),y=new ht({side:gt}),p=260,b=new Hn(x,y,p);n(b);let v=[new _e(10373691),new _e(14262347),new _e(4024915),new _e(16117739)];for(let w=0;w<p;w++)b.setColorAt(w,v[w%v.length]);b.instanceColor.needsUpdate=!0,b.visible=!1,i.add(b);let g=new vt;return{update(w,S,T,R,_,E){let I=T&&!R;if(u.visible=I,m.visible=I,b.visible=T&&R,!T)return;let k=qe(_,0,1),F=R?Math.max(10,Math.floor(p*k)):Math.max(10,Math.floor(680*k));for(let C=0;C<F;C++){let z=C*3;r[z+1]-=w*a[C]*.88,r[z]+=Math.sin(S*.8+l[C])*w*.32+w*E*1.35,r[z+1]<.1&&(r[z+1]=11.2,r[z]=(e()-.5)*20,r[z+2]=(e()-.5)*16),r[z]>10.5&&(r[z]=-10.5)}if(R){b.count=F;for(let C=0;C<F;C++){let z=C*3;g.position.set(r[z],r[z+1],r[z+2]),g.rotation.set(S*2.1+l[C],S*1.5+C*.3,S*1.1+l[C]),g.updateMatrix(),b.setMatrixAt(C,g.matrix)}b.instanceMatrix.needsUpdate=!0}else{let C=Math.min(460,Math.max(6,Math.floor(460*k))),z=Math.min(220,Math.max(4,Math.floor(220*k)));c.setDrawRange(0,C),d.setDrawRange(0,z),c.attributes.position.needsUpdate=!0,d.attributes.position.needsUpdate=!0}}}}var ii=[{hour:6,skyTop:new _e(5390152),skyBottom:new _e(10384472),fog:new _e(8215110),keyColor:new _e(16765074),keyIntensity:1.92,keyPos:new U(-12,9.2,8.5),hemiSky:new _e(15259074),hemiGround:new _e(5651499),hemiIntensity:.58,fillIntensity:.28,fogDensity:.009,nightFactor:.22},{hour:13,skyTop:new _e(3285272),skyBottom:new _e(5979434),fog:new _e(4796706),keyColor:new _e(16769461),keyIntensity:2.05,keyPos:new U(12.5,11.6,9.5),hemiSky:new _e(12769518),hemiGround:new _e(4862240),hemiIntensity:.42,fillIntensity:.22,fogDensity:.0072,nightFactor:.08},{hour:17.5,skyTop:new _e(2629176),skyBottom:new _e(11689782),fog:new _e(5058616),keyColor:new _e(16749124),keyIntensity:1.55,keyPos:new U(14,6.8,6.5),hemiSky:new _e(7229282),hemiGround:new _e(3153944),hemiIntensity:.36,fillIntensity:.18,fogDensity:.011,nightFactor:.72},{hour:22,skyTop:new _e(462878),skyBottom:new _e(1254459),fog:new _e(924719),keyColor:new _e(8696557),keyIntensity:.66,keyPos:new U(-8.5,12.5,9),hemiSky:new _e(2441830),hemiGround:new _e(1314572),hemiIntensity:.22,fillIntensity:.13,fogDensity:.014,nightFactor:1}];function Lp(i,e,t={}){let n=!!t.isMobile,s=new As(16774628,2);s.position.set(10,16,11),s.castShadow=!0;let o=n?1024:2048;s.shadow.mapSize.set(o,o),n||(s.shadow.radius=2.4),s.shadow.camera.near=2,s.shadow.camera.far=36;let r=9.8;s.shadow.camera.left=-r,s.shadow.camera.right=r,s.shadow.camera.top=r,s.shadow.camera.bottom=-r,s.shadow.bias=-.0012,s.shadow.normalBias=.05,i.add(s);let a=new Wa(16513008,9401436,1.2);i.add(a);let l=new As(11982062,.55);l.position.set(-11,7,-9),i.add(l);let c=new wa(15591130,.021);i.fog=c;let h={uTopColor:{value:new _e(11980509)},uBottomColor:{value:new _e(15920096)}},u=new et(56,28,18),d=new wt({uniforms:h,side:Xt,depthWrite:!1,vertexShader:`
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
    `}),f=new P(u,d);i.add(f);let m=240,x=new Float32Array(m*3);for(let Z=0;Z<m;Z++){let oe=Math.random()*Math.PI*2,X=Math.acos(.25+Math.random()*.75),ne=42;x[Z*3]=ne*Math.sin(X)*Math.cos(oe),x[Z*3+1]=ne*Math.cos(X),x[Z*3+2]=ne*Math.sin(X)*Math.sin(oe)}let y=new tt;y.setAttribute("position",new st(x,3));let p=new un({color:16774088,map:e,size:.42,transparent:!0,opacity:0,alphaTest:.04,depthWrite:!1}),b=new Zt(y,p);i.add(b);let v=0,g=new _e,w=new _e,S=new _e(463652),T=new _e(3810844),R=new _e(1447714),_=new _e(16757852),E=new _e(4088472),I=new _e(7028250),k=new _e(11982062),F=new _e(6196937),C=new _e(198420),z=new _e(727096),N=new _e(396580),j=new _e(13623551),W=new _e(4942020),Y=new _e(1972284),Q=new _e(9349887);function ee(Z,oe,X=0,ne=0){let A=qe(Z,6,24),M=qe(X,0,1),B=qe(ne,0,1),V=Math.max(M,B),q=ii[0],re=ii[ii.length-1],$=0;if(A>=ii[ii.length-1].hour)q=re=ii[ii.length-1],$=0;else for(let se=0;se<ii.length-1;se++)if(A>=ii[se].hour&&A<=ii[se+1].hour){q=ii[se],re=ii[se+1],$=(A-q.hour)/(re.hour-q.hour);break}g.copy(q.skyTop).lerp(re.skyTop,$),w.copy(q.skyBottom).lerp(re.skyBottom,$),g.lerp(S,M*.92).lerp(C,B*.96),w.lerp(T,M*.92).lerp(z,B*.94),h.uTopColor.value.copy(g),h.uBottomColor.value.copy(w),c.color.copy(q.fog).lerp(re.fog,$).lerp(R,M*.85).lerp(N,B*.92),c.density=ze(q.fogDensity??.012,re.fogDensity??.012,$)*ze(1,.56,B)*ze(1,.62,M),i.background&&i.background.isColor?i.background.copy(c.color):i.background=c.color.clone(),s.color.copy(q.keyColor).lerp(re.keyColor,$).lerp(_,M*.72).lerp(j,B*.65);let le=ze(q.keyIntensity,re.keyIntensity,$);s.intensity=ze(le,Math.min(le,1.38),V*.76),s.position.copy(q.keyPos).lerp(re.keyPos,$),s.position.y=ze(s.position.y,Math.min(s.position.y,9.2),V*.55),a.color.copy(q.hemiSky).lerp(re.hemiSky,$).lerp(E,M*.72).lerp(W,B*.8),a.groundColor.copy(q.hemiGround).lerp(re.hemiGround,$).lerp(I,M*.72).lerp(Y,B*.82),a.intensity=ze(ze(q.hemiIntensity,re.hemiIntensity,$),.34,B*.88)*ze(1,.82,M),l.color.copy(k).lerp(F,M*.65).lerp(Q,B*.85),l.intensity=ze(ze(q.fillIntensity,re.fillIntensity,$),.54,B*.86)+M*.08,v=ze(q.nightFactor,re.nightFactor,$);let L=qe(Math.max(v,M*.78,B*.88),0,1);if(i.environmentIntensity=ze(.24,.14,v)+M*ze(.22,.16,v)+B*ze(.42,.34,v),p.opacity=0,oe){for(let se of oe.emissiveWindows)se.mat.emissiveIntensity=ze(se.day,se.night,L);for(let se of oe.localLights)se.light.intensity=ze(se.day,se.night,L)*ze(1,se.zodMult??1,B)}return L}return{applyHour:ee,getNightFactor:()=>v,update(Z){p.opacity>.05&&(b.rotation.y=Z*.008)}}}var ml={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},kv=new es(-1,1,1,-1,0,1),Au=class extends tt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},Ov=new Au,fs=class{constructor(e){this._mesh=new P(Ov,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,kv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Do=class extends Wn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=as.clone(e.uniforms),this.material=new wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new fs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Tr=class extends Wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},gl=class extends Wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var yl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Se);this._width=n.width,this._height=n.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Do(ml),this.copyPass.material.blending=yi,this.clock=new So}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Tr!==void 0&&(r instanceof Tr?n=!0:r instanceof gl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xl=class extends Wn{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _e}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var Dp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ho=class i extends Wn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new _e(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(o,r,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new _n(o,r,{type:pn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new _n(o,r,{type:pn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}let a=Dp;this.highPassUniforms=as.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Se(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ml;this.copyUniforms=as.clone(h.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ot,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _e,this.oldClearAlpha=1,this.basic=new ht,this.fsQuad=new fs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new Se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ho.BlurDirectionX=new Se(1,0);Ho.BlurDirectionY=new Se(0,1);var Hp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var _l=class extends Wn{constructor(){super();let e=Hp;this.uniforms=as.clone(e.uniforms),this.material=new Oa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_t.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Th?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fv={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uFocusY:{value:.5},uBandWidth:{value:.25},uVignette:{value:.16},uResolution:{value:new Se(1280,720)}},vertexShader:`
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
  `};function zv(i){if(typeof window>"u"||typeof navigator>"u")return!1;let e=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(e),n=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);if(t||n)return!1;let s=i.getContext();return s?i.capabilities&&i.capabilities.isWebGL2?!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")):!!(s.getExtension("EXT_color_buffer_half_float")&&s.getExtension("OES_texture_half_float_linear")):!1}function Np(i,e,t){let n=zv(i),s=null,o=null,r=null,a=0,l=0,c=1280,h=720,u=1,d=!1;function f(){if(!n)return!1;if(s)return!0;try{let m=i.getContext(),x=new _n(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(h*u)),{type:pn,minFilter:$t,magFilter:$t});s=new yl(i,x);let y=new xl(e,t);o=new Ho(new Se(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),.06+l*.24,.38,1.18),r=new Do(Fv),r.uniforms.uStrength.value=a,r.uniforms.uVignette.value=.14+l*.14,r.uniforms.uResolution.value.set(c*u,h*u);let p=new _l;if(s.addPass(y),s.addPass(o),s.addPass(r),s.addPass(p),s.setPixelRatio(u),s.setSize(c,h),!d&&m){d=!0,i.setRenderTarget(x);let b=m.checkFramebufferStatus(m.FRAMEBUFFER);if(i.setRenderTarget(null),b!==m.FRAMEBUFFER_COMPLETE)throw new Error(`HalfFloat FBO incomplete: 0x${b.toString(16)}`)}return!0}catch(m){return console.warn("[\u540E\u5904\u7406] \u56DE\u9000\u81F3\u539F\u751F\u76F4\u51FA\u6E32\u67D3:",m?.message||m),s&&(s.dispose(),s=null),n=!1,!1}}return{isSupported:()=>n,setTiltShift(m){a=Math.max(0,Math.min(1,m)),r&&(r.uniforms.uStrength.value=a)},setBloomForNight(m){l=Math.max(0,Math.min(1,m)),o&&(o.strength=.06+l*.24),r&&(r.uniforms.uVignette.value=.14+l*.14)},resize(m,x,y){c=Math.max(1,m),h=Math.max(1,x),u=y,s&&(s.setPixelRatio(y),s.setSize(c,h),o.setSize(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),r.uniforms.uResolution.value.set(c*y,h*y))},render(){if(!n||a<=.005&&l<.22){i.render(e,t);return}f()?s.render():i.render(e,t)},dispose(){s&&s.dispose()}}}function Cu(i,e,t={}){let n=[`[\u7EB8\u827A\u666F\u89C2] ${e}`];for(let[o,r]of Object.entries(t))r!==void 0&&(typeof r=="number"&&!Number.isInteger(r)?n.push(`${o}=${r.toFixed(2)}`):n.push(`${o}=${String(r)}`));let s=n.join(" ");i==="error"?console.error(s):i==="warn"?console.warn(s):console.log(s)}var rn={info:(i,e)=>Cu("info",i,e),warn:(i,e)=>Cu("warn",i,e),error:(i,e)=>Cu("error",i,e)};var Bp=[[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[783.99,.5],[523.25,.75],[587.33,.25],[659.25,1.5],[0,.5],[698.46,.5],[698.46,.5],[698.46,.75],[698.46,.25],[698.46,.5],[659.25,.5],[659.25,.5],[659.25,.25],[659.25,.25],[659.25,.5],[587.33,.5],[587.33,.5],[659.25,.5],[587.33,1],[783.99,1]];function Up(){let i=null,e=null,t=null,n=null,s=null,o=null,r=null,a=null,l=0,c={unlocked:!1,enabled:!1,masterVol:.72,musicVol:.65,ambientVol:.55,sfxVol:.8};function h(){if(i)return!0;let g=window.AudioContext||window.webkitAudioContext;if(!g)return rn.warn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Audio API"),!1;i=new g,e=i.createGain(),t=i.createGain(),n=i.createGain(),s=i.createGain(),o=i.createAnalyser(),o.fftSize=256,e.gain.value=0,t.gain.value=c.musicVol,n.gain.value=c.ambientVol,s.gain.value=c.sfxVol,t.connect(e),n.connect(e),s.connect(e),e.connect(o),o.connect(i.destination);let w=i.sampleRate*2;r=i.createBuffer(1,w,i.sampleRate);let S=r.getChannelData(0);for(let T=0;T<w;T++)S[T]=Math.random()*2-1;return u(),f(),c.unlocked=!0,rn.info("\u7A7A\u95F4\u97F3\u666F\u5F15\u64CE\u5DF2\u521D\u59CB\u5316",{sampleRate:i.sampleRate}),!0}function u(){let g=i.createBufferSource();g.buffer=r,g.loop=!0;let w=i.createBiquadFilter();w.type="bandpass",w.frequency.value=340,w.Q.value=.85;let S=i.createOscillator(),T=i.createGain();S.frequency.value=.14,T.gain.value=180,S.connect(T),T.connect(w.frequency);let R=i.createGain();R.gain.value=.14,g.connect(w),w.connect(R),R.connect(n),g.start(),S.start()}function d(g,w=.8,S=0,T=.22){if(!i||!c.enabled||g<=0)return;let R=i.currentTime,_=i.createOscillator(),E=i.createOscillator(),I=i.createGain(),k=i.createStereoPanner();_.type="sine",_.frequency.setValueAtTime(g,R),E.type="triangle",E.frequency.setValueAtTime(g*2,R);let F=i.createGain();F.gain.value=.22,I.gain.setValueAtTime(1e-4,R),I.gain.exponentialRampToValueAtTime(T,R+.015),I.gain.exponentialRampToValueAtTime(1e-4,R+w),k.pan.value=qe(S,-.85,.85),_.connect(I),E.connect(F),F.connect(I),I.connect(k),k.connect(t),_.start(R),E.start(R),_.stop(R+w+.05),E.stop(R+w+.05)}function f(){let g=()=>{if(!i)return;let[w,S]=Bp[l%Bp.length];l++,c.enabled&&w>0&&d(w,S*.82,0,.16),a=window.setTimeout(g,S*380)};g()}function m(){if(!h()||!c.enabled)return;let g=i.currentTime,w=i.createBufferSource();w.buffer=r;let S=i.createBiquadFilter();S.type="bandpass",S.frequency.setValueAtTime(1600,g),S.frequency.exponentialRampToValueAtTime(750,g+.24),S.Q.value=1.6;let T=i.createGain();T.gain.setValueAtTime(.001,g),T.gain.linearRampToValueAtTime(.22,g+.05),T.gain.exponentialRampToValueAtTime(.001,g+.28),w.connect(S),S.connect(T),T.connect(s),w.start(g),w.stop(g+.3)}function x(){if(!h()||!c.enabled)return;let g=i.currentTime;for(let w of[0,.36])for(let S of[392,493.88,587.33]){let T=i.createOscillator(),R=i.createGain();T.type="triangle",T.frequency.setValueAtTime(S,g+w),R.gain.setValueAtTime(.001,g+w),R.gain.linearRampToValueAtTime(.085,g+w+.04),R.gain.exponentialRampToValueAtTime(.001,g+w+.32),T.connect(R),R.connect(s),T.start(g+w),T.stop(g+w+.35)}}function y(){!h()||!c.enabled||[1046.5,1318.5,1567.98].forEach((g,w)=>{window.setTimeout(()=>d(g,.6,(w-1)*.35,.14),w*95)})}function p(){if(!i)return;let g=i.currentTime,w=c.enabled?c.masterVol:0;e.gain.cancelScheduledValues(g),e.gain.setTargetAtTime(w,g,.08),t.gain.setTargetAtTime(c.musicVol,g,.06),n.gain.setTargetAtTime(c.ambientVol,g,.06),s.gain.setTargetAtTime(c.sfxVol,g,.06)}function b(g){if(!i||!c.enabled)return;let w=qe(1.15-(g-5)/26,.45,1);t.gain.setTargetAtTime(c.musicVol*w,i.currentTime,.12)}function v(g,w){if(!g)return;let S=g.getContext("2d"),T=g.width,R=g.height;S.clearRect(0,0,T,R),S.strokeStyle="rgba(130, 108, 82, 0.25)",S.lineWidth=1,S.beginPath(),S.moveTo(0,R/2),S.lineTo(T,R/2),S.stroke();let _=(I,k,F,C)=>{S.strokeStyle=I,S.lineWidth=1.6,S.beginPath();let z=48;for(let N=0;N<=z;N++){let j=N/z,W=j*T,Y=Math.sin(j*Math.PI),Q=Math.sin(j*Math.PI*C+w*3.2+F)*Y*k;if(o&&c.enabled){let Z=new Uint8Array(o.frequencyBinCount);o.getByteTimeDomainData(Z);let oe=Math.floor(j*(Z.length-1)),X=(Z[oe]-128)/128;Q=Q*.4+X*R*.42*Y}let ee=R/2+Q;N===0?S.moveTo(W,ee):S.lineTo(W,ee)}S.stroke()},E=c.enabled?R*.28*c.masterVol:R*.04;_("#D9A04B",E,0,5.2),_("#3D6A53",E*.65,1.4,7.6)}return{state:c,async toggle(g){let w=g!==void 0?g:!c.enabled;if(c.enabled=w,w&&h()){if(i.state==="suspended")try{await i.resume()}catch{}d(783.99,.55,0,.14)}return p(),rn.info("\u5207\u6362\u7A7A\u95F4\u97F3\u6548\u5F00\u5173",{enabled:c.enabled}),c.enabled},setVolumes({master:g,music:w,ambient:S,sfx:T}){g!==void 0&&(c.masterVol=qe(g,0,1)),w!==void 0&&(c.musicVol=qe(w,0,1)),S!==void 0&&(c.ambientVol=qe(S,0,1)),T!==void 0&&(c.sfxVol=qe(T,0,1)),p()},playPaperRustle:m,playTrainWhistle:x,playBellBurst:y,playClockworkMorph(g=!0){if(!h()||!c.enabled)return;let w=i.currentTime;for(let E=0;E<8;E++){let I=i.createOscillator(),k=i.createGain(),F=w+E*.085,C=g?420+E*55:860-E*55;I.type="triangle",I.frequency.setValueAtTime(C,F),I.frequency.exponentialRampToValueAtTime(C*.55,F+.045),k.gain.setValueAtTime(.001,F),k.gain.linearRampToValueAtTime(.11,F+.006),k.gain.exponentialRampToValueAtTime(.001,F+.055),I.connect(k),k.connect(s),I.start(F),I.stop(F+.065)}let S=i.createBufferSource();S.buffer=r;let T=i.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(g?1100:1800,w+.15),T.frequency.exponentialRampToValueAtTime(g?2400:750,w+1.15),T.Q.value=1.6;let R=i.createGain();R.gain.setValueAtTime(.001,w+.12),R.gain.linearRampToValueAtTime(.16,w+.36),R.gain.exponentialRampToValueAtTime(.001,w+1.35),S.connect(T),T.connect(R),R.connect(s),S.start(w+.12),S.stop(w+1.4),(g?[392,493.88,587.33,783.99]:[523.25,659.25,783.99]).forEach((E,I)=>{window.setTimeout(()=>d(E,1.15,(I-1.5)*.22,.13),520+I*90)})},playMusicChord(){!h()||!c.enabled||[523.25,659.25,783.99,1046.5].forEach((g,w)=>{window.setTimeout(()=>d(g,1.1,(w-1.5)*.25,.15),w*110)})},playCelestialMorph(g=!0){if(!h()||!c.enabled)return;(g?[523.25,659.25,783.99,987.77,1318.5,1567.98]:[1318.5,987.77,783.99,659.25,523.25]).forEach((S,T)=>{window.setTimeout(()=>d(S,1.35,(T-2.5)*.2,.12),T*95)})},updateSpatial:b,drawWaveform:v,dispose(){a&&clearTimeout(a),i&&i.close().catch(()=>{})}}}function Sr(i){let e=i;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}function Rr(i){let e=i;for(;e;){if(e.userData&&e.userData.clipIgnore)return!0;e=e.parent}return!1}function kp(i,e=64,t=[]){let n=i.geometry;if(!n||!n.attributes||!n.attributes.position)return t;let s=n.attributes.position,o=s.count;if(o===0)return t;let r=Math.max(1,Math.floor(o/e)),a=new U;for(let l=0;l<o;l+=r)a.fromBufferAttribute(s,l).applyMatrix4(i.matrixWorld),t.push(a.clone());return t}function Gv(i,e=.04){let t=new An,n=new An,s=!1;return i.traverse(o=>{!o.isMesh||!Sr(o)||Rr(o)||o.material&&o.material.transparent&&o.material.opacity<.35||o.geometry&&(o.geometry.boundingBox||o.geometry.computeBoundingBox(),n.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld),n.isEmpty()||(t.union(n),s=!0))}),!s||t.isEmpty()||e>0&&(t.expandByVector(new U(-e,-e*.5,-e)),t.min.x>=t.max.x||t.min.y>=t.max.y||t.min.z>=t.max.z)?null:t}function Vv(i,e){let t=Math.min(i.max.x,e.max.x)-Math.max(i.min.x,e.min.x),n=Math.min(i.max.y,e.max.y)-Math.max(i.min.y,e.min.y),s=Math.min(i.max.z,e.max.z)-Math.max(i.min.z,e.min.z);if(t<=0||n<=0||s<=0)return null;let o=Math.min(t,n,s),r=new U((Math.max(i.min.x,e.min.x)+Math.min(i.max.x,e.max.x))*.5,(Math.max(i.min.y,e.min.y)+Math.min(i.max.y,e.max.y))*.5,(Math.max(i.min.z,e.min.z)+Math.min(i.max.z,e.max.z))*.5);return{depth:o,overlap:[t,n,s],center:r}}function Ds(i,e){if(!e)return{visibleInCamera:!0,ndc:null};let t=i.clone().project(e);return{visibleInCamera:t.z>=-1&&t.z<=1&&Math.abs(t.x)<=1.02&&Math.abs(t.y)<=1.02,ndc:[Number(t.x.toFixed(3)),Number(t.y.toFixed(3)),Number(t.z.toFixed(3))]}}function Fp(i){let{bookRoot:e,leftPageSurface:t,rightPageSurface:n,spineCenterGroup:s,fxRoot:o,bookAngleDeg:r,bookHalfW:a,bookDepth:l,camera:c=null,label:h=`angle=${r}`,backTol:u=.05,overflowTol:d=.08,overlapTol:f=.14,checkSolidOverlap:m=!0}=i;e.updateMatrixWorld(!0),o&&o.updateMatrixWorld(!0);let x=t.matrixWorld.clone().invert(),y=n.matrixWorld.clone().invert(),p=[],b=(S,T,R)=>{let _=S.get(T);(!_||R.depth>_.depth)&&S.set(T,R)},v=new Map,g=new Map;if(r<=5){let S=[{tag:"left-content",node:t},{tag:"right-content",node:n},{tag:"spine-content",node:s}];for(let T of S)T.node&&T.node.traverse(R=>{if(!(!R.isMesh||Rr(R))&&Sr(R)){let _=new U;R.getWorldPosition(_),p.push({kind:"closed-leak",label:h,subject:R.name||T.tag,target:"closed-cover",depth:1,worldPos:[_.x,_.y,_.z],...Ds(_,c),message:`0\xB0 \u5408\u62E2\u6001\u4E0B\u4ECD\u5B58\u5728\u53EF\u89C1\u5185\u90E8\u7F51\u683C ${R.name||T.tag}`})}});return p}let w=(S,T)=>{let R=T==="left"?x:y;S.traverse(_=>{if(!_.isMesh||!Sr(_)||Rr(_))return;let E=Op(_)||`${T}-mesh`,I=kp(_,48);for(let k of I){let F=k.clone().applyMatrix4(R);if(F.y<-u){let C=-F.y,z=Ds(k,c);b(v,`${T}:${E}`,{kind:"book-back",label:h,subject:E,target:`${T}-book-back`,depth:C,worldPos:[k.x,k.y,k.z],...z,message:`${E} \u7A7F\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u80CC\u9762 depth=${C.toFixed(3)}`})}if(r>=165){let C=Math.abs(F.x)-(a+d),z=Math.abs(F.z)-(l*.5+d),N=Math.max(C,z);if(N>0){let j=Ds(k,c);b(g,`${T}:${E}`,{kind:"page-overflow",label:h,subject:E,target:`${T}-page-edge`,depth:N,worldPos:[k.x,k.y,k.z],...j,message:`${E} \u6EA2\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u8FB9\u7F18 over=${N.toFixed(3)}`})}}else{let C=T==="left"?F.x-.18:-.18-F.x;if(C>d){let z=Ds(k,c);b(v,`${T}-cross:${E}`,{kind:"vfold-clip",label:h,subject:E,target:`${T==="left"?"right":"left"}-page-plane`,depth:C,worldPos:[k.x,k.y,k.z],...z,message:`${E} \u7FFB\u4E66\u65F6\u8D8A\u8FC7\u4E66\u810A\u4E2D\u7F1D cross=${C.toFixed(3)}`})}}}})};w(t,"left"),w(n,"right"),s&&r>=25&&s.traverse(S=>{if(!S.isMesh||!Sr(S)||Rr(S))return;let T=Op(S)||"vfold-tree",R=kp(S,36);for(let _ of R){let E=_.clone().applyMatrix4(x),I=_.clone().applyMatrix4(y);if(E.x<-.12&&E.y<-.14){let k=-E.y;b(v,`vfold-l:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"left-page-back",depth:k,worldPos:[_.x,_.y,_.z],...Ds(_,c),message:`${T} \u7A7F\u5165\u5DE6\u4E66\u9875\u80CC\u9762 depth=${k.toFixed(3)}`})}if(I.x>.12&&I.y<-.14){let k=-I.y;b(v,`vfold-r:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"right-page-back",depth:k,worldPos:[_.x,_.y,_.z],...Ds(_,c),message:`${T} \u7A7F\u5165\u53F3\u4E66\u9875\u80CC\u9762 depth=${k.toFixed(3)}`})}}});for(let S of v.values())p.push(S);for(let S of g.values())p.push(S);if(m&&r>=165){let S=[],T=new Set,R=_=>{_&&_.traverse(E=>{if(!E.userData||!E.userData.clipEntity||T.has(E)||!Sr(E)||Rr(E))return;T.add(E);let I=Gv(E,Number(E.userData.clipShrink??.05));I&&S.push({name:E.userData.clipEntity,category:E.userData.clipCategory||"solid",allowWith:E.userData.clipAllowWith||[],box:I})})};R(t),R(n),R(s),R(o);for(let _=0;_<S.length;_++)for(let E=_+1;E<S.length;E++){let I=S[_],k=S[E];if(Wv(I,k))continue;let F=Vv(I.box,k.box);if(!F||F.depth<f)continue;let C=Ds(F.center,c);p.push({kind:"solid-overlap",label:h,subject:I.name,target:k.name,depth:F.depth,overlap:F.overlap.map(z=>Number(z.toFixed(3))),worldPos:[F.center.x,F.center.y,F.center.z],...C,message:`\u5B9E\u4F53\u7A7F\u6A21 ${I.name} <-> ${k.name} depth=${F.depth.toFixed(3)}`})}}return p}function Op(i){let e=i;for(;e;){if(e.userData&&e.userData.clipEntity)return e.userData.clipEntity;e=e.parent}return null}function Wv(i,e){return!!(i.name===e.name||i.allowWith.includes(e.name)||e.allowWith.includes(i.name)||i.allowWith.includes(e.category)||e.allowWith.includes(i.category)||i.category==="train"&&e.category==="train"||i.category==="pine"&&e.category==="pine"||i.category==="plaza"&&e.category==="plaza")}function zp(i){let e=new Ce;e.name="clipping-debug-markers",e.userData.clipIgnore=!0,i.add(e);let t=new et(.22,12,12),n=new ht({color:16722731,transparent:!0,opacity:.82,depthTest:!1});return{show(s){this.clear();for(let o of s){let r=new P(t,n);r.position.set(o.worldPos[0],o.worldPos[1],o.worldPos[2]),r.renderOrder=999,e.add(r)}},clear(){for(;e.children.length>0;)e.remove(e.children[0])}}}var Gp={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',sliders:'<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>',orbit:'<path d="M4.5 12a7.5 3.6 0 1 0 15 0a7.5 3.6 0 1 0 -15 0"/><path d="M12 4.5a7.5 7.5 0 0 1 6.7 4.2"/><path d="M16.2 8.7h2.7V6"/>',map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',soundOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 5.2L12 7.2l2.5-2M9.5 18.8L12 16.8l2.5 2"/>',book:'<path d="M12 6.5c-2.2-1.6-5.2-2-8-1.5v12.5c2.8-.5 5.8-.1 8 1.5 2.2-1.6 5.2-2 8-1.5V5c-2.8-.5-5.8-.1-8 1.5z"/><path d="M12 6.5V19"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',moon:'<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a5.8 5.8 0 0 0 10 10z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 4.2 1.8c-.9.7-1.8 1.2-1.8 2.4"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',scissors:'<circle cx="6.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="16.5" r="2.5"/><path d="M8.6 9L19 16.5M8.6 15L19 7.5"/>',play:'<path d="M7.5 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.8" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/>',prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',layers:'<path d="M12 4l8 4.2-8 4.3-8-4.3z"/><path d="M4 12.2l8 4.2 8-4.2"/><path d="M4 16.2l8 4.2 8-4.2"/>',pin:'<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',spark:'<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8z"/>',whistle:'<path d="M4 14.5a5 5 0 1 1 8.5 3.6H4z"/><path d="M12.5 12H20l-2-3h-5.5"/><path d="M16 5.5v2M19.5 6.5l-1.3 1.3"/>',compass:'<circle cx="12" cy="12" r="9"/><polygon points="12,6 14.4,12 12,18 9.6,12" fill="currentColor" stroke="none" opacity="0.22"/><path d="M12 6l2.4 6L12 18l-2.4-6z"/>'};function yt(i){return`<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${Gp[i]||Gp.spark}</svg></span>`}function Vp(i){i.innerHTML=`
    <div class="app-shell">
      <!-- \u9876\u90E8\u5BFC\u822A\u680F (56px) -->
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn mobile-only" id="btn-left-drawer" aria-label="\u6253\u5F00\u624B\u4F5C\u5BFC\u89C8">
            ${yt("menu")}
          </button>
          <div class="brand">
            <span class="brand-mark" aria-hidden="true">${yt("book")}</span>
            <span class="brand-title">\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2</span>
          </div>
          <span class="status-pill" id="mode-badge">\u81EA\u7531\u73AF\u7ED5</span>
        </div>

        <div class="topbar-right">
          <button type="button" class="pill-btn" id="btn-toggle-theme" title="\u5E73\u6ED1\u8F6C\u6362\u573A\u666F\u98CE\u683C\uFF08\u5FEB\u6377\u952E T\uFF09">
            ${yt("spark")}
            <span class="pill-label">\u84B8\u6C7D\u670B\u514B</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-book" title="\u7FFB\u5F00\u6216\u5408\u4E0A\u7ACB\u4F53\u4E66">
            ${yt("book")}
            <span class="pill-label">\u5408\u4E0A\u7ACB\u4F53\u4E66</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-daynight" title="\u4E00\u952E\u5207\u6362\u663C\u591C\u6C1B\u56F4">
            ${yt("moon")}
            <span class="pill-label">\u96EA\u591C\u6A21\u5F0F</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-audio" title="\u5F00\u542F\u6216\u5173\u95ED\u7A7A\u95F4\u97F3\u6548">
            ${yt("soundOff")}
            <span class="pill-label">\u97F3\u6548\u5173\u95ED</span>
          </button>
          <button type="button" class="icon-btn" id="btn-help" title="\u64CD\u4F5C\u6307\u5357" aria-label="\u64CD\u4F5C\u6307\u5357">
            ${yt("help")}
          </button>
          <button type="button" class="icon-btn mobile-only" id="btn-right-drawer" aria-label="\u6253\u5F00\u63A7\u5236\u9762\u677F">
            ${yt("sliders")}
          </button>
        </div>
      </header>

      <div class="workspace">
        <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>

        <!-- \u5DE6\u4FA7\u624B\u4F5C\u5BFC\u89C8\u680F (248px) -->
        <aside class="sidebar-left" id="sidebar-left" aria-label="\u624B\u4F5C\u5BFC\u89C8">
          <div class="drawer-head mobile-only">
            <span class="panel-heading">\u624B\u4F5C\u5BFC\u89C8</span>
            <button type="button" class="icon-btn" id="btn-close-left" aria-label="\u5173\u95ED\u5BFC\u89C8">${yt("close")}</button>
          </div>

          <section class="nav-section">
            <h2 class="section-label">\u6838\u5FC3\u6A21\u5F0F</h2>
            <nav class="mode-list" aria-label="\u4E3B\u5BFC\u822A\u6A21\u5F0F">
              <button type="button" class="mode-item is-active" data-nav="overview">
                ${yt("orbit")}
                <span>\u7FFB\u5F00\u5168\u666F</span>
              </button>
              <button type="button" class="mode-item" data-nav="tour">
                ${yt("map")}
                <span>\u7EB8\u827A\u6F2B\u6E38</span>
              </button>
              <button type="button" class="mode-item" data-nav="sounds">
                ${yt("sound")}
                <span>\u624B\u5DE5\u4F5C\u574A\u58F0\u6548</span>
              </button>
              <button type="button" class="mode-item" data-nav="weather">
                ${yt("snow")}
                <span>\u526A\u7EB8\u5929\u6C14</span>
              </button>
            </nav>
          </section>

          <section class="nav-section">
            <h2 class="section-label">\u5730\u6807\u901F\u89C8</h2>
            <ul class="landmark-list" id="landmark-list">
              ${wn.map(o=>`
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
              <button type="button" class="mini-btn" id="btn-tour-prev" aria-label="\u4E0A\u4E00\u7AD9">${yt("prev")}</button>
              <button type="button" class="mini-btn" id="btn-tour-play" aria-label="\u81EA\u52A8\u64AD\u653E/\u6682\u505C">${yt("pause")}</button>
              <span class="tour-status" id="tour-status">01 / 06 \xB7 \u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811</span>
              <button type="button" class="mini-btn" id="btn-tour-next" aria-label="\u4E0B\u4E00\u7AD9">${yt("next")}</button>
              <button type="button" class="mini-btn" id="btn-tour-exit" aria-label="\u9000\u51FA\u6F2B\u6E38">${yt("close")}</button>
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
              <button type="button" class="hud-btn" id="btn-zoom-in" title="\u653E\u5927\u89C6\u89D2" aria-label="\u653E\u5927">${yt("plus")}</button>
              <span class="hud-zoom-val" id="hud-zoom">1.8x</span>
              <button type="button" class="hud-btn" id="btn-zoom-out" title="\u7F29\u5C0F\u89C6\u89D2" aria-label="\u7F29\u5C0F">${yt("minus")}</button>
              <button type="button" class="hud-btn" id="btn-reset-view" title="\u590D\u4F4D\u5168\u666F\u89C6\u89D2" aria-label="\u590D\u4F4D\u89C6\u89D2">${yt("reset")}</button>
            </div>

            <!-- \u6298\u7EB8\u5C55\u5F00\u5F0F\u4FE1\u606F\u5361\uFF08Sheet [07/10]\uFF0C\u5DE6\u53F3\u81EA\u52A8\u53CD\u5411\u505C\u9760\u907F\u514D\u906E\u6321\u76EE\u6807\uFF09 -->
            <article class="story-card" id="story-card" hidden aria-live="polite">
              <span class="card-tape" aria-hidden="true"></span>
              <button type="button" class="card-close" id="btn-card-close" aria-label="\u5173\u95ED\u6545\u4E8B\u5361">${yt("close")}</button>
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
                  ${yt("spark")}
                  <span id="card-action-label">\u594F\u54CD\u516B\u97F3\u76D2</span>
                </button>
                <button type="button" class="secondary-btn" id="btn-card-sound" title="\u8BD5\u542C\u5730\u6807\u7A7A\u95F4\u97F3\u6548">
                  ${yt("sound")}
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
                ${yt("orbit")}
                <span>\u73AF\u7ED5</span>
              </button>
              <button type="button" class="dock-btn" id="btn-replay-open" title="\u4ECE 0\xB0 \u91CD\u64AD\u7ACB\u4F53\u4E66\u5F39\u51FA\u52A8\u753B">
                ${yt("book")}
                <span>\u91CD\u64AD\u7FFB\u4E66</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-home" title="\u56DE\u5230\u5168\u666F\u4E3B\u9875">
                ${yt("home")}
                <span>\u5168\u666F</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-blueprint" title="\u6298\u75D5\u88C1\u5207\u84DD\u56FE" aria-pressed="false">
                ${yt("scissors")}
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
            <button type="button" class="icon-btn" id="btn-close-right" aria-label="\u5173\u95ED\u63A7\u5236\u9762\u677F">${yt("close")}</button>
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
                  ${yt("pause")}
                  <span>\u6682\u505C\u673A\u5173</span>
                </button>
                <button type="button" class="crimson-btn is-full" id="btn-train-whistle">
                  ${yt("whistle")}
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
          <button type="button" class="icon-btn" id="btn-help-close" aria-label="\u5173\u95ED\u6307\u5357">${yt("close")}</button>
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
  `;let e=i.querySelector("#exploded-label-layer"),t=gn.map(o=>{let r=document.createElement("span");return r.className="layer-tag",r.textContent=o.name,r.hidden=!0,e.appendChild(r),{layer:o,el:r}}),n=o=>i.querySelector(o),s=null;return{el:{viewport:n("#viewport-frame"),canvas:n("#scene-canvas"),waveform:n("#waveform-canvas"),modeBadge:n("#mode-badge"),sidebarLeft:n("#sidebar-left"),sidebarRight:n("#sidebar-right"),drawerBackdrop:n("#drawer-backdrop"),btnLeftDrawer:n("#btn-left-drawer"),btnRightDrawer:n("#btn-right-drawer"),btnCloseLeft:n("#btn-close-left"),btnCloseRight:n("#btn-close-right"),btnToggleBook:n("#btn-toggle-book"),btnToggleTheme:n("#btn-toggle-theme"),btnToggleDayNight:n("#btn-toggle-daynight"),themeButtons:Array.from(i.querySelectorAll("[data-theme-btn]")),themePhaseTag:n("#theme-phase-tag"),sliderThemeMorph:n("#slider-theme-morph"),valThemeMorph:n("#val-theme-morph"),btnToggleAudio:n("#btn-toggle-audio"),btnHelp:n("#btn-help"),btnHelpClose:n("#btn-help-close"),helpModal:n("#help-modal"),navButtons:Array.from(i.querySelectorAll("[data-nav]")),landmarkButtons:Array.from(i.querySelectorAll(".landmark-item")),tourBar:n("#tour-bar"),tourStatus:n("#tour-status"),btnTourPrev:n("#btn-tour-prev"),btnTourPlay:n("#btn-tour-play"),btnTourNext:n("#btn-tour-next"),btnTourExit:n("#btn-tour-exit"),btnCompass:n("#btn-compass"),compassNeedle:n("#compass-needle"),hudPitch:n("#hud-pitch"),hudZoom:n("#hud-zoom"),btnZoomIn:n("#btn-zoom-in"),btnZoomOut:n("#btn-zoom-out"),btnResetView:n("#btn-reset-view"),storyCard:n("#story-card"),cardCode:n("#card-code"),cardCategory:n("#card-category"),cardTitle:n("#card-title"),cardIllustration:n("#card-illustration"),cardStory:n("#card-story"),cardCraft:n("#card-craft"),btnCardClose:n("#btn-card-close"),btnCardAction:n("#btn-card-action"),cardActionLabel:n("#card-action-label"),btnCardSound:n("#btn-card-sound"),btnAutoOrbit:n("#btn-auto-orbit"),btnReplayOpen:n("#btn-replay-open"),btnDockHome:n("#btn-dock-home"),btnDockBlueprint:n("#btn-dock-blueprint"),sliderTime:n("#slider-time"),timeReadout:n("#time-readout"),timeMarks:Array.from(i.querySelectorAll(".time-mark")),bookPhaseTag:n("#book-phase-tag"),sliderBookAngle:n("#slider-book-angle"),valBookAngle:n("#val-book-angle"),chkExploded:n("#chk-exploded"),sliderExploded:n("#slider-exploded"),valExploded:n("#val-exploded"),chkBlueprint:n("#chk-blueprint"),sliderZoom:n("#slider-zoom"),valZoom:n("#val-zoom"),sliderDof:n("#slider-dof"),valDof:n("#val-dof"),sliderRpm:n("#slider-rpm"),valRpm:n("#val-rpm"),btnKineticsPlay:n("#btn-kinetics-play"),btnTrainWhistle:n("#btn-train-whistle"),chkSnow:n("#chk-snow"),chkConfetti:n("#chk-confetti"),sliderSnowDensity:n("#slider-snow-density"),valSnowDensity:n("#val-snow-density"),sliderWind:n("#slider-wind"),valWind:n("#val-wind"),chkAudioNodes:n("#chk-audio-nodes"),sliderVolMaster:n("#slider-vol-master"),valVolMaster:n("#val-vol-master"),sliderVolMusic:n("#slider-vol-music"),valVolMusic:n("#val-vol-music"),sliderVolAmbient:n("#slider-vol-ambient"),valVolAmbient:n("#val-vol-ambient"),sliderVolSfx:n("#slider-vol-sfx"),valVolSfx:n("#val-vol-sfx"),sectionWeather:n("#section-weather"),sectionAudio:n("#section-audio"),explodedLabelEls:t,toast:n("#toast")},showToast(o){let r=n("#toast");r.textContent=o,r.hidden=!1,r.classList.add("is-visible"),clearTimeout(s),s=window.setTimeout(()=>{r.classList.remove("is-visible"),window.setTimeout(()=>{r.hidden=!0},220)},2400)},syncTimeUI(o){let r=Xh(o);n("#slider-time").value=String(o),n("#time-readout").textContent=`${Ff(o)} \xB7 ${r.label}`,i.querySelectorAll(".time-mark").forEach(h=>{let u=Number(h.dataset.hour);h.classList.toggle("is-active",Xh(u).key===r.key)});let a=r.key==="night",l=n(".app-shell");l&&(l.dataset.theme=a?"night":"day");let c=n("#btn-toggle-daynight");c.innerHTML=`${yt(a?"sun":"moon")}<span class="pill-label">${a?"\u56DE\u5230\u5348\u540E":"\u96EA\u591C\u6A21\u5F0F"}</span>`},syncBookUI(o){let r=Math.round(o),a=Of(r);n("#slider-book-angle").value=String(r),n("#val-book-angle").textContent=`${r}\xB0`,n("#book-phase-tag").textContent=a.label;let l=n("#btn-toggle-book"),c=r<30;l.innerHTML=`${yt("book")}<span class="pill-label">${c?"\u7FFB\u5F00\u7ACB\u4F53\u4E66":"\u5408\u4E0A\u7ACB\u4F53\u4E66"}</span>`},syncAudioUI(o){let r=n("#btn-toggle-audio");r.classList.toggle("is-active",o),r.innerHTML=`${yt(o?"sound":"soundOff")}<span class="pill-label">${o?"\u97F3\u6548\u5F00\u542F":"\u97F3\u6548\u5173\u95ED"}</span>`},syncThemeUI(o,r,a="papercraft"){let l=Math.round(Math.max(0,Math.min(1,o))*100),c=a==="steampunk"&&o>=.5,h=a==="constellation"&&o>=.5,u=h?"constellation":c?"steampunk":"papercraft",d=n(".app-shell");d&&(d.dataset.style=u),n("#slider-theme-morph").value=String(l),n("#val-theme-morph").textContent=`${l}%`,n("#theme-phase-tag").textContent=r||(h?"\u661F\u7A7A\u661F\u5EA7":c?"\u84B8\u6C7D\u670B\u514B":"\u7AE5\u8BDD\u7EB8\u827A"),i.querySelectorAll("[data-theme-btn]").forEach(m=>{m.classList.toggle("is-active",m.dataset.themeBtn===u)});let f=n("#btn-toggle-theme");if(f){f.classList.toggle("is-active",c||h);let m=h?"\u8FD8\u539F\u7EB8\u827A":c?"\u661F\u7A7A\u661F\u5EA7":"\u84B8\u6C7D\u670B\u514B";f.innerHTML=`${yt("spark")}<span class="pill-label">${m}</span>`}},openStoryCard(o,r){if(!o){n("#story-card").hidden=!0;return}n("#card-code").textContent=o.code,n("#card-category").textContent=o.category,n("#card-title").textContent=o.name,n("#card-illustration").innerHTML=Xf(o.id),n("#card-story").textContent=o.story,n("#card-craft").textContent=o.craftNote,n("#card-action-label").textContent=o.actionLabel;let a=n("#story-card");a.classList.toggle("dock-left",r>=.5),a.classList.toggle("dock-right",r<.5),a.hidden=!1,a.classList.remove("is-unfolding"),a.offsetWidth,a.classList.add("is-unfolding")},syncCameraHud(o,r,a){let l=Wh(o);n("#compass-needle").style.transform=`rotate(${l.toFixed(1)}deg)`;let c=Math.round(90-Wh(r));n("#hud-pitch").textContent=`\u4EF0\u89D2 ${c}\xB0`;let h=`${a.toFixed(1)}x`;n("#hud-zoom").textContent=h,n("#val-zoom").textContent=h,n("#slider-zoom").value=a.toFixed(1)},setDrawer(o,r){let a=n("#sidebar-left"),l=n("#sidebar-right"),c=n("#drawer-backdrop");o==="left"?(a.classList.toggle("is-open",r),r&&l.classList.remove("is-open")):o==="right"?(l.classList.toggle("is-open",r),r&&a.classList.remove("is-open")):(a.classList.remove("is-open"),l.classList.remove("is-open")),c.hidden=!(a.classList.contains("is-open")||l.classList.contains("is-open"))}}}var Xv=34,Pu=4.6,Iu=24,Lu=new U(.4,11.4,21.8),Du=new U(0,1.35,.25),Yv=new U(2.8,15.2,26.8),qv=new U(0,2.9,0);async function $v(){let i=document.getElementById("app");if(!i)return;let e=Vp(i),{el:t}=e,n=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent||"")||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),s=n?1:1.75,o=new ba({canvas:t.canvas,antialias:!0,powerPreference:"default"});o.setPixelRatio(Math.min(window.devicePixelRatio||1,s)),o.shadowMap.enabled=!0,o.shadowMap.type=n?$a:Mh,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,o.toneMapping=yr,o.toneMappingExposure=.94,o.outputColorSpace=bt;let r=new ws,a=new _o(o),l=new nl,c=new P(new Et(18,18),new ht({color:16767382,side:gt}));c.position.set(0,12,6),c.lookAt(0,0,0);let h=new P(new Et(14,10),new ht({color:16759132,side:gt}));h.position.set(12,5,4),h.lookAt(0,0,0);let u=new P(new Et(14,12),new ht({color:3429762,side:gt}));u.position.set(-12,6,-6),u.lookAt(0,0,0),l.add(c,h,u);let d=a.fromScene(l,.04),f=new ws;f.background=new _e(791590);let m=new P(new Et(18,14),new ht({color:16775922,side:gt}));m.position.set(10,11,10),m.lookAt(0,0,0);let x=new P(new Et(20,20),new ht({color:10665983,side:gt}));x.position.set(0,14,0),x.lookAt(0,0,0);let y=new P(new Et(16,12),new ht({color:8033023,side:gt}));y.position.set(-12,7,-8),y.lookAt(0,0,0);let p=new P(new Et(12,10),new ht({color:16770238,side:gt}));p.position.set(12,3,-4),p.lookAt(0,0,0),f.add(m,x,y,p);let b=a.fromScene(f,.035);r.environment=d.texture,r.environmentIntensity=.26;let v=new tn(36,16/9,.5,85);v.position.copy(Lu);let g=new tl(v,t.canvas);g.target.copy(Du),g.enableDamping=!0,g.dampingFactor=.065,g.minDistance=Pu,g.maxDistance=Xv,g.minPolarAngle=Is.degToRad(15),g.maxPolarAngle=Is.degToRad(70),g.autoRotateSpeed=.85,g.update();let w=[],S=Gf(),T=Wf(S,w),R=n?2:Math.min(8,o.capabilities.getMaxAnisotropy()||4),_=async()=>{if(window.location.protocol==="file:")return null;try{let he=await new il().loadAsync("./assets/env/victorian_studio.hdr?v=23");he.mapping=nr;let De=a.fromEquirectangular(he);return he.dispose(),De}catch(he){return rn.warn("\u68DA\u62CD HDRI \u52A0\u8F7D\u5931\u8D25\uFF0C\u7EE7\u7EED\u4F7F\u7528\u7A0B\u5E8F\u5316\u73AF\u5883\u53CD\u5C04",{error:he?.message||String(he)}),null}},[E,I,k,F]=await Promise.all([rp("./assets/models/",R),ap("./assets/models/",R),lp("./assets/models/",R,{isMobile:n}),_()]),C=F?F.texture:d.texture;F&&(r.environment=F.texture,d.dispose()),a.dispose();let z=he=>{let De=he>=.35?b.texture:C;r.environment!==De&&(r.environment=De)},N=Ip(S,w,{leftPageSurface:T.leftPageSurface,rightPageSurface:T.rightPageSurface,spineCenterGroup:T.spineCenterGroup},E,I,k),j=Lp(r,S.softDotMap,{isMobile:n}),W=Np(o,r,v),Y=Up();r.add(T.deskGroup),r.add(T.bookRoot),r.add(N.worldRoot),hs(T.deskGroup),W.setTiltShift(0);let Q=zp(r),ee=(he=!0)=>{let De=Fp({bookRoot:T.bookRoot,leftPageSurface:T.leftPageSurface,rightPageSurface:T.rightPageSurface,spineCenterGroup:T.spineCenterGroup,fxRoot:N.worldRoot,bookAngleDeg:X,bookHalfW:Po,bookDepth:di,camera:v,label:`live angle=${X.toFixed(1)}`}),Ye=De.filter(ut=>ut.visibleInCamera);return he&&Q.show(Ye),{total:De.length,visible:Ye.length,findings:Ye}};window.__clippingKit={run:()=>ee(!1),highlight:()=>ee(!0),clear:()=>Q.clear()};let Z=!1;t.canvas.addEventListener("webglcontextlost",he=>{he.preventDefault(),Z=!0,rn.warn("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u7B49\u5F85\u6D4F\u89C8\u5668\u6062\u590D"),e.showToast("\u56FE\u5F62\u6E32\u67D3\u4E0A\u4E0B\u6587\u6682\u65F6\u4E22\u5931\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u2026")}),t.canvas.addEventListener("webglcontextrestored",()=>{Z=!1,rn.info("WebGL \u4E0A\u4E0B\u6587\u5DF2\u6062\u590D\uFF0C\u91CD\u65B0\u7F16\u8BD1\u7740\u8272\u5668"),o.compile(r,v),e.showToast("\u753B\u9762\u5DF2\u6062\u590D")}),window.__perfStats=()=>({calls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?o.info.programs.length:0,geometries:o.info.memory.geometries,textures:o.info.memory.textures,contextLost:Z});let oe=14.2,X=52,ne={active:!0,from:52,to:180,t:0,dur:1.45},A=null,M=null,B=!1,V=!1,q=!0,re=0,$=0,le={x:0,y:0},L=j.applyHour(oe,N,N.state.steampunkProgress,N.state.constellationProgress),se=T.updateOpenAngle(X);N.state.openAngleDeg=X,N.setSteampunkPrewarmVisible(!0),o.compile(r,v),N.setSteampunkPrewarmVisible(!1),e.syncTimeUI(oe),e.syncBookUI(180),e.syncThemeUI(0,ul(0),"papercraft");function K(){let he=v.position.distanceTo(g.target);return 1+qe((Iu-he)/(Iu-Pu),0,1)*9}function Ee(he){let Ye=(qe(he,1,10)-1)/9,ut=ze(Iu,Pu,Ye),ct=new U().subVectors(v.position,g.target).normalize();v.position.copy(g.target).addScaledVector(ct,ut),g.update()}function pe(he,De,Ye=1.05){A={fromPos:v.position.clone(),toPos:new U(...he),fromTarget:g.target.clone(),toTarget:new U(...De),t:0,dur:Ye}}function Re(he,De=1.65){ne={active:!0,from:X,to:qe(he,0,180),t:0,dur:De},Y.playPaperRustle(),rn.info("\u64AD\u653E\u7ACB\u4F53\u4E66\u6298\u53E0\u52A8\u753B",{fromDeg:X,toDeg:he})}function Ie(he,De={}){let Ye=wn.find(kt=>kt.id===he);if(!Ye)return;X<150&&Re(180,1.35),M=he,N.state.selectedLandmarkId=he;let ut=he==="train"?[N.getTrainPosition().x,.75,N.getTrainPosition().z]:[Ye.target[0],Ye.target[1]+N.getExplodedOffset(he==="tree"?"tree":he==="pond"?"terrain":"arch"),Ye.target[2]];if(!De.skipFly){let kt=he==="train"?[ut[0]-4.2,3.8,ut[2]+5.2]:Ye.cameraPos;pe(kt,ut,1)}let Pt=(new U(...Ye.hotspotPos).project(v).x+1)*.5;e.openStoryCard(Ye,Pt),Y.playPaperRustle(),t.landmarkButtons.forEach(kt=>kt.classList.toggle("is-active",kt.dataset.landmark===he)),t.modeBadge.textContent=`\u805A\u7126 \xB7 ${Ye.shortName}`,rn.info("\u9009\u4E2D\u5730\u6807\u5E76\u5C55\u5F00\u6545\u4E8B\u5361",{landmarkId:he})}function O(){M=null,N.state.selectedLandmarkId=null,e.openStoryCard(null,0),t.landmarkButtons.forEach(he=>he.classList.remove("is-active")),V||(t.modeBadge.textContent=N.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5")}function H(){O(),ye(),pe(Lu.toArray(),Du.toArray(),1.05),X<170&&Re(180,1.5),e.setDrawer("none",!1),rn.info("\u590D\u4F4D\u81F3\u5168\u666F\u89C6\u89D2")}function ae(){V=!0,q=!0,$=0,t.tourBar.hidden=!1,t.btnTourPlay.innerHTML=yt("pause"),t.modeBadge.textContent="\u7EB8\u827A\u6F2B\u6E38\u4E2D",we(0),e.setDrawer("none",!1)}function ye(){V=!1,t.tourBar.hidden=!0,t.modeBadge.textContent=N.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"}function we(he){re=(he%wn.length+wn.length)%wn.length,$=0;let De=wn[re];t.tourStatus.textContent=`${De.code} / 0${wn.length} \xB7 ${De.name}`,Ie(De.id)}function J(he){oe=qe(he,6,24),z(N.state.constellationProgress),L=j.applyHour(oe,N,N.state.steampunkProgress,N.state.constellationProgress),o.toneMappingExposure=ze(.94,1.06,Math.max(N.state.steampunkProgress,N.state.constellationProgress)),W.setBloomForNight(L),e.syncTimeUI(oe)}W.setBloomForNight(L);function be(he){if(he==="steampunk"&&!N.steampunkAvailable){e.showToast("\u84B8\u6C7D\u670B\u514B\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}if(he==="constellation"&&!N.constellationAvailable){e.showToast("\u661F\u7A7A\u661F\u5EA7\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}X<150&&Re(180,1.35),N.setTheme(he),he==="constellation"?(Y.playCelestialMorph(!0),e.showToast("\u6B63\u5728\u70B9\u4EAE\u5341\u4E8C\u5BAB\u661F\u76D8\u4E0E\u94F6\u6CB3\uFF0C\u8FC7\u6E21\u81F3\u661F\u7A7A\u661F\u5EA7\u5947\u5883\u2026")):he==="steampunk"?(Y.playClockworkMorph(!0),e.showToast("\u6B63\u5728\u542F\u52A8\u53D1\u6761\u673A\u68B0\uFF0C\u8FC7\u6E21\u81F3\u84B8\u6C7D\u670B\u514B\u573A\u666F\u2026")):(Y.playCelestialMorph(!1),e.showToast("\u6B63\u5728\u6536\u8D77\u4E3B\u9898\u673A\u5173\uFF0C\u8FD8\u539F\u7AE5\u8BDD\u7EB8\u827A\u5723\u8BDE\u2026")),rn.info("\u89E6\u53D1\u573A\u666F\u98CE\u683C\u8FC7\u6E21",{themeId:he})}function ue(){let he=N.state.themeId;be(he==="papercraft"?N.steampunkAvailable?"steampunk":"constellation":he==="steampunk"&&N.constellationAvailable?"constellation":"papercraft")}function ge(he){let De=wn.find(ut=>ut.id===he);if(!De)return;let Ye=N.triggerAction(De.actionKind);e.showToast(Ye),De.actionKind==="train-whistle"?Y.playTrainWhistle():De.actionKind==="tree-music"?Y.playMusicChord():De.actionKind==="market-cheer"||De.actionKind==="pond-twirl"?Y.playBellBurst():Y.playPaperRustle(),rn.info("\u89E6\u53D1\u5730\u6807\u4E92\u52A8\u673A\u5173",{landmarkId:he,action:De.actionKind})}t.btnLeftDrawer.addEventListener("click",()=>e.setDrawer("left",!0)),t.btnRightDrawer.addEventListener("click",()=>e.setDrawer("right",!0)),t.btnCloseLeft.addEventListener("click",()=>e.setDrawer("left",!1)),t.btnCloseRight.addEventListener("click",()=>e.setDrawer("right",!1)),t.drawerBackdrop.addEventListener("click",()=>e.setDrawer("none",!1)),t.btnToggleTheme.addEventListener("click",ue),t.themeButtons.forEach(he=>{he.addEventListener("click",()=>be(he.dataset.themeBtn))}),t.sliderThemeMorph.addEventListener("input",he=>{let De=Number(he.target.value)/100,Ye=N.state.activeStyleId||"steampunk";Ye==="steampunk"&&!N.steampunkAvailable&&De>0||Ye==="constellation"&&!N.constellationAvailable&&De>0||(N.setThemeProgress(De,Ye),z(N.state.constellationProgress),L=j.applyHour(oe,N,N.state.steampunkProgress,N.state.constellationProgress),o.toneMappingExposure=ze(.94,1.06,Math.max(N.state.steampunkProgress,N.state.constellationProgress)),W.setBloomForNight(L),e.syncThemeUI(De,ul(De,Ye),N.state.themeId))}),t.btnToggleBook.addEventListener("click",()=>{let he=X<90?180:0;Re(he,1.55),he===0&&O()}),t.btnToggleDayNight.addEventListener("click",()=>{let he=oe>=19?13.5:22;J(he),rn.info("\u4E00\u952E\u5207\u6362\u663C\u591C",{hour:he})}),t.btnToggleAudio.addEventListener("click",async()=>{let he=await Y.toggle();e.syncAudioUI(he),e.showToast(he?"\u5DF2\u5F00\u542F\u7A7A\u95F4\u516B\u97F3\u76D2\u4E0E\u51AC\u65E5\u97F3\u666F":"\u5DF2\u9759\u97F3\u7A7A\u95F4\u97F3\u666F")}),t.btnHelp.addEventListener("click",()=>{t.helpModal.hidden=!1}),t.btnHelpClose.addEventListener("click",()=>{t.helpModal.hidden=!0}),t.helpModal.addEventListener("click",he=>{he.target===t.helpModal&&(t.helpModal.hidden=!0)}),t.navButtons.forEach(he=>{he.addEventListener("click",()=>{t.navButtons.forEach(Ye=>Ye.classList.remove("is-active")),he.classList.add("is-active");let De=he.dataset.nav;De==="overview"?H():De==="tour"?ae():De==="sounds"?(N.state.showAudioNodes=!0,t.chkAudioNodes.checked=!0,Y.toggle(!0).then(Ye=>e.syncAudioUI(Ye)),t.sectionAudio.scrollIntoView({behavior:"smooth",block:"center"}),e.setDrawer("right",!0),e.showToast("\u5DF2\u6FC0\u6D3B 3D \u7A7A\u95F4\u97F3\u6E90\u8109\u51B2\u5149\u5708")):De==="weather"&&(N.state.snowEnabled=!0,N.state.confettiMode=!N.state.confettiMode,t.chkSnow.checked=!0,t.chkConfetti.checked=N.state.confettiMode,t.sectionWeather.scrollIntoView({behavior:"smooth",block:"center"}),e.showToast(N.state.confettiMode?"\u5DF2\u5207\u6362\u4E3A\u526A\u7EB8\u5F69\u5C51\u6C1B\u56F4":"\u5DF2\u5207\u6362\u4E3A\u51AC\u65E5\u7ED2\u96EA\u6C1B\u56F4"))})}),t.landmarkButtons.forEach(he=>{he.addEventListener("click",()=>{Ie(he.dataset.landmark),e.setDrawer("none",!1)})}),t.btnTourPrev.addEventListener("click",()=>we(re-1)),t.btnTourNext.addEventListener("click",()=>we(re+1)),t.btnTourExit.addEventListener("click",()=>{ye(),O()}),t.btnTourPlay.addEventListener("click",()=>{q=!q,t.btnTourPlay.innerHTML=yt(q?"pause":"play")}),t.btnCardClose.addEventListener("click",O),t.btnCardAction.addEventListener("click",()=>{M&&ge(M)}),t.btnCardSound.addEventListener("click",async()=>{if(!Y.state.enabled){let he=await Y.toggle(!0);e.syncAudioUI(he)}M==="train"?Y.playTrainWhistle():M==="tree"?Y.playMusicChord():Y.playBellBurst()}),t.btnCompass.addEventListener("click",()=>{let he=v.position.distanceTo(g.target),De=g.getPolarAngle(),Ye=g.target.clone(),ut=[Ye.x,Ye.y+Math.cos(De)*he,Ye.z+Math.sin(De)*he];pe(ut,Ye.toArray(),.75)}),t.btnZoomIn.addEventListener("click",()=>Ee(K()+1)),t.btnZoomOut.addEventListener("click",()=>Ee(K()-1)),t.btnResetView.addEventListener("click",H),t.btnAutoOrbit.addEventListener("click",()=>{g.autoRotate=!g.autoRotate,t.btnAutoOrbit.setAttribute("aria-pressed",String(g.autoRotate)),t.btnAutoOrbit.classList.toggle("is-active",g.autoRotate)}),t.btnReplayOpen.addEventListener("click",()=>{O(),X=0,T.updateOpenAngle(0),N.state.openAngleDeg=0,Re(180,2)}),t.btnDockHome.addEventListener("click",H);let Ae=he=>{B=he!==void 0?he:!B,N.setFoldBlueprintVisible(B),t.chkBlueprint.checked=B,t.btnDockBlueprint.setAttribute("aria-pressed",String(B)),t.btnDockBlueprint.classList.toggle("is-active",B),rn.info("\u5207\u6362\u6298\u75D5\u88C1\u5207\u84DD\u56FE",{visible:B})};t.btnDockBlueprint.addEventListener("click",()=>Ae()),t.chkBlueprint.addEventListener("change",he=>Ae(he.target.checked)),t.sliderTime.addEventListener("input",he=>J(Number(he.target.value))),t.timeMarks.forEach(he=>{he.addEventListener("click",()=>{J(Number(he.dataset.hour)),rn.info("\u5207\u6362\u663C\u591C\u5173\u952E\u5E27",{label:he.textContent,hour:Number(he.dataset.hour)})})}),t.sliderBookAngle.addEventListener("input",he=>{ne.active=!1,X=Number(he.target.value),se=T.updateOpenAngle(X),N.state.openAngleDeg=X,e.syncBookUI(X)});let fe=he=>{let De=qe(he,0,100),Ye=N.state.targetExplodedAmount<=.05;De>5&&X<176&&Re(180,.9),N.state.targetExplodedAmount=De/100,t.sliderExploded.value=String(De),t.valExploded.textContent=`${De}%`,t.chkExploded.checked=De>2,!M&&!V&&(t.modeBadge.textContent=De>5?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"),Ye&&De>=50?(O(),pe(Yv.toArray(),qv.toArray(),.9)):!Ye&&De===0&&!M&&pe(Lu.toArray(),Du.toArray(),.85)};t.chkExploded.addEventListener("change",he=>fe(he.target.checked?100:0)),t.sliderExploded.addEventListener("input",he=>fe(Number(he.target.value))),t.sliderZoom.addEventListener("input",he=>Ee(Number(he.target.value))),t.sliderDof.addEventListener("input",he=>{let De=Number(he.target.value);t.valDof.textContent=`${De}%`,W.setTiltShift(De/100)}),t.sliderRpm.addEventListener("input",he=>{let De=Number(he.target.value);N.state.rpm=De,t.valRpm.textContent=`${De} RPM`}),t.btnKineticsPlay.addEventListener("click",()=>{N.state.playing=!N.state.playing,t.btnKineticsPlay.innerHTML=`${yt(N.state.playing?"pause":"play")}<span>${N.state.playing?"\u6682\u505C\u673A\u5173":"\u542F\u52A8\u673A\u5173"}</span>`,rn.info("\u5207\u6362\u673A\u5173\u542F\u505C",{playing:N.state.playing})}),t.btnTrainWhistle.addEventListener("click",()=>ge("train")),t.chkSnow.addEventListener("change",he=>{N.state.snowEnabled=he.target.checked}),t.chkConfetti.addEventListener("change",he=>{N.state.confettiMode=he.target.checked}),t.sliderSnowDensity.addEventListener("input",he=>{let De=Number(he.target.value);N.state.snowDensity=De/100,t.valSnowDensity.textContent=`${De}%`}),t.sliderWind.addEventListener("input",he=>{let De=Number(he.target.value);N.state.windSpeed=De/100,t.valWind.textContent=`${De}%`}),t.chkAudioNodes.addEventListener("change",he=>{N.state.showAudioNodes=he.target.checked});let Te=(he,De,Ye)=>{he.addEventListener("input",ut=>{let ct=Number(ut.target.value);De.textContent=`${ct}%`,Y.setVolumes({[Ye]:ct/100})})};Te(t.sliderVolMaster,t.valVolMaster,"master"),Te(t.sliderVolMusic,t.valVolMusic,"music"),Te(t.sliderVolAmbient,t.valVolAmbient,"ambient"),Te(t.sliderVolSfx,t.valVolSfx,"sfx");let Le=new Ya,ke=new Se,Ne=(he,De)=>{let Ye=t.canvas.getBoundingClientRect();ke.x=(he-Ye.left)/Ye.width*2-1,ke.y=-((De-Ye.top)/Ye.height)*2+1,Le.setFromCamera(ke,v);let ut=Le.intersectObjects(N.interactiveMeshes,!1);return ut.length>0&&ut[0].object.userData.landmarkId||null};t.canvas.addEventListener("pointerdown",he=>{le={x:he.clientX,y:he.clientY},A=null}),t.canvas.addEventListener("pointerup",he=>{if(Math.hypot(he.clientX-le.x,he.clientY-le.y)>6)return;let Ye=Ne(he.clientX,he.clientY);Ye&&Ie(Ye)});let We=0;t.canvas.addEventListener("pointermove",he=>{if(he.buttons!==0||N.state.themeAnimActive||ne.active)return;let De=performance.now();if(De-We<60)return;We=De;let Ye=Ne(he.clientX,he.clientY);t.canvas.style.cursor=Ye?"pointer":"grab"}),t.canvas.addEventListener("dblclick",he=>{let De=Ne(he.clientX,he.clientY);De?Ie(De):H()}),window.addEventListener("keydown",he=>{if(!(he.target&&["INPUT","TEXTAREA"].includes(he.target.tagName)))if(he.key==="Escape")t.helpModal.hidden?M&&O():t.helpModal.hidden=!0;else if(he.code==="Space")he.preventDefault(),t.btnKineticsPlay.click();else if(he.key==="t"||he.key==="T")ue();else if(he.key>="1"&&he.key<="6"){let De=Number(he.key)-1;wn[De]&&Ie(wn[De].id)}else V&&he.key==="ArrowRight"?we(re+1):V&&he.key==="ArrowLeft"&&we(re-1)}),new URLSearchParams(window.location.search).get("clipping")==="1"&&window.setTimeout(()=>{let he=ee(!0);rn.info("\u7A7F\u6A21\u8C03\u8BD5\u6A21\u5F0F\u626B\u63CF\u5B8C\u6210",{visible:he.visible,total:he.total})},1800);let Pe=window.innerWidth<=1120,it=1280,G=720;function de(){let he=window.innerWidth<=1120;he&&!Pe&&e.setDrawer("none",!1),Pe=he;let De=t.viewport.getBoundingClientRect(),Ye=Math.max(1,Math.floor(De.width)),ut=Math.max(1,Math.floor(De.height)),ct=Math.min(window.devicePixelRatio||1,s),Pt=Ye/ut;it=Ye,G=ut,v.aspect=Pt,v.fov=Pt<.75?56:Pt<1?48:36,v.updateProjectionMatrix(),o.setPixelRatio(ct),o.setSize(Ye,ut,!1),W.resize(Ye,ut,ct)}new ResizeObserver(de).observe(t.viewport),window.addEventListener("resize",de),de();let me=new U,He=new So,Be=0;function Ke(){let he=N.state.explodedAmount>.25;for(let De of t.explodedLabelEls)if(De.el.hidden=!he,!!he)if(me.set(De.layer.labelPos[0],De.layer.offsetY*N.state.explodedAmount+.5,De.layer.labelPos[2]),me.project(v),me.z>-1&&me.z<1){let Ye=qe((me.x*.5+.5)*it,86,it-86),ut=qe((-me.y*.5+.5)*G,26,G-26);De.el.style.transform=`translate(${Ye.toFixed(1)}px, ${ut.toFixed(1)}px) translate(-50%, -50%)`}else De.el.hidden=!0}let xt=null,Ct=document.hidden,pt=0,lt=!1;g.addEventListener("start",()=>{lt=!0}),g.addEventListener("end",()=>{lt=!1});function en(){Ct||xt!==null||(xt=requestAnimationFrame(yn))}document.addEventListener("visibilitychange",()=>{Ct=document.hidden,Ct?xt!==null&&(cancelAnimationFrame(xt),xt=null):(He.getDelta(),en())});let an=0;function yn(he=0){if(xt=null,Ct||(en(),!(lt||ne.active||!!A||g.autoRotate||N.state.themeAnimActive)&&he-pt<31))return;pt=he;let Ye=Math.min(He.getDelta(),.06),ut=He.elapsedTime;if(ne.active){ne.t+=Ye/ne.dur;let xn=Vh(Math.min(1,ne.t));X=ze(ne.from,ne.to,xn),se=T.updateOpenAngle(X),N.state.openAngleDeg=X,ne.t>=1?(ne.active=!1,X=ne.to,se=T.updateOpenAngle(X),e.syncBookUI(X)):ut-Be>.08&&e.syncBookUI(X)}if(A){A.t+=Ye/A.dur;let xn=Vh(Math.min(1,A.t));v.position.lerpVectors(A.fromPos,A.toPos,xn),g.target.lerpVectors(A.fromTarget,A.toTarget,xn),A.t>=1&&(A=null)}g.target.x=qe(g.target.x,-7,7),g.target.z=qe(g.target.z,-6,6),g.target.y=qe(g.target.y,.2,4.5),g.update(),V&&q&&($+=Ye,$>6.5&&we(re+1));let ct=N.state.steampunkProgress,Pt=N.state.constellationProgress;if(j.update(ut),N.update(Ye,ut,L,se),Math.abs(N.state.steampunkProgress-ct)>1e-5||Math.abs(N.state.constellationProgress-Pt)>1e-5){let xn=N.state.themeProgress,Mi=N.state.activeStyleId;z(N.state.constellationProgress),L=j.applyHour(oe,N,N.state.steampunkProgress,N.state.constellationProgress),o.toneMappingExposure=ze(.94,1.06,Math.max(N.state.steampunkProgress,N.state.constellationProgress)),W.setBloomForNight(L),(!N.state.themeAnimActive||he-Be>65)&&(Be=he,e.syncThemeUI(xn,ul(xn,Mi),N.state.themeId))}an++;let kt=ne.active||N.state.themeAnimActive?3:6;if(an>=kt&&(an=0,o.shadowMap.needsUpdate=!0),W.render(),Ke(),Y.state.enabled){let xn=v.position.distanceTo(g.target);Y.updateSpatial(xn),Y.drawWaveform(t.waveform,ut)}ut-Be>.08&&(Be=ut,e.syncCameraHud(g.getAzimuthalAngle(),g.getPolarAngle(),K()))}rn.info("\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2\u521D\u59CB\u5316\u5B8C\u6210",{landmarks:wn.length,layers:gn.length,glbLoaded:!!E}),en()}$v();})();
