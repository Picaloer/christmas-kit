(()=>{var Bh="170",Ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},p0=0,Yu=1,m0=2;var ll=1,kh=2,Ii=3,vi=0,Lt=1,rt=2,_i=0,co=1,dt=2,ju=3,qu=4,g0=5,Rs=100,y0=101,_0=102,v0=103,E0=104,x0=200,M0=201,w0=202,b0=203,_c=204,vc=205,T0=206,S0=207,R0=208,A0=209,C0=210,P0=211,I0=212,D0=213,L0=214,Ec=0,xc=1,Mc=2,mo=3,wc=4,bc=5,Tc=6,Sc=7,Ef=0,H0=1,N0=2,os=0,Oh=1,Uh=2,Fh=3,zh=4,B0=5,Ar=6,Gh=7,$u="attached",k0="detached",xf=300,go=301,yo=302,fr=303,Rc=304,cl=306,Ei=1e3,li=1001,pr=1002,bn=1003,Vh=1004;var ro=1005;var Jt=1006,ar=1007;var ci=1008;var Bi=1009,Mf=1010,wf=1011,mr=1012,Wh=1013,Cs=1014,Cn=1015,yn=1016,Xh=1017,Yh=1018,_o=1020,bf=35902,Tf=1021,Sf=1022,Yn=1023,Rf=1024,Af=1025,ho=1026,vo=1027,jh=1028,qh=1029,Cf=1030,$h=1031;var Kh=1033,wa=33776,ba=33777,Ta=33778,Sa=33779,Ac=35840,Cc=35841,Pc=35842,Ic=35843,Dc=36196,Lc=37492,Hc=37496,Nc=37808,Bc=37809,kc=37810,Oc=37811,Uc=37812,Fc=37813,zc=37814,Gc=37815,Vc=37816,Wc=37817,Xc=37818,Yc=37819,jc=37820,qc=37821,Ra=36492,$c=36494,Kc=36495,Pf=36283,Zc=36284,Jc=36285,Qc=36286;var Eo=2300,xo=2301,Nl=2302,Ku=2400,Zu=2401,Ju=2402,O0=2500;var If=0,hl=1,Cr=2,U0=3200,F0=3201;var Df=0,z0=1,is="",gt="srgb",_n="srgb-linear",ul="linear",kt="srgb";var zs=7680;var Qu=519,G0=512,V0=513,W0=514,Lf=515,X0=516,Y0=517,j0=518,q0=519,eh=35044;var ed="300 es",Hi=2e3,Aa=2001,ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let o=i.indexOf(t);o!==-1&&i.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,uo=Math.PI/180,Mo=180/Math.PI;function jn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function sn(s,e,t){return Math.max(e,Math.min(t,s))}function Zh(s,e){return(s%e+e)%e}function $0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function K0(s,e,t){return s!==e?(t-s)/(e-s):0}function lr(s,e,t){return(1-t)*s+t*e}function Z0(s,e,t,n){return lr(s,e,1-Math.exp(-t*n))}function J0(s,e=1){return e-Math.abs(Zh(s,e*2)-e)}function Q0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function em(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function tm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function nm(s,e){return s+Math.random()*(e-s)}function im(s){return s*(.5-Math.random())}function sm(s){s!==void 0&&(td=s);let e=td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function om(s){return s*uo}function rm(s){return s*Mo}function am(s){return(s&s-1)===0&&s!==0}function lm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function cm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hm(s,e,t,n,i){let o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),u=o((e-n)/2),d=r((e-n)/2),f=o((n-e)/2),m=r((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ai(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ks={DEG2RAD:uo,RAD2DEG:Mo,generateUUID:jn,clamp:sn,euclideanModulo:Zh,mapLinear:$0,inverseLerp:K0,lerp:lr,damp:Z0,pingpong:J0,smoothstep:Q0,smootherstep:em,randInt:tm,randFloat:nm,randFloatSpread:im,seededRandom:sm,degToRad:om,radToDeg:rm,isPowerOfTwo:am,ceilPowerOfTwo:lm,floorPowerOfTwo:cm,setQuaternionFromProperEuler:hm,normalize:Ft,denormalize:ai},Be=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*i+e.x,this.y=o*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class s{constructor(e,t,n,i,o,r,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c)}set(e,t,n,i,o,r,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],x=i[1],w=i[4],y=i[7],b=i[2],M=i[5],T=i[8];return o[0]=r*_+a*x+l*b,o[3]=r*g+a*w+l*M,o[6]=r*p+a*y+l*T,o[1]=c*_+h*x+u*b,o[4]=c*g+h*w+u*M,o[7]=c*p+h*y+u*T,o[2]=d*_+f*x+m*b,o[5]=d*g+f*w+m*M,o[8]=d*p+f*y+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*r)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*o-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-i*c,i*l,-i*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new vt;function Hf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function um(){let s=gr("canvas");return s.style.display="block",s}var nd={};function or(s){s in nd||(nd[s]=!0,console.warn(s))}function dm(s,e,t){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function fm(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Mt={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===kt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===kt&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?ul:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var id=[.64,.33,.3,.6,.15,.06],sd=[.2126,.7152,.0722],od=[.3127,.329],rd=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt.define({[_n]:{primaries:id,whitePoint:od,transfer:ul,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:sd,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:id,whitePoint:od,transfer:kt,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:sd,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}});var Gs,th=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gs===void 0&&(Gs=gr("canvas")),Gs.width=e.width,Gs.height=e.height;let n=Gs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Ni(o[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,Ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(kl(i[r].image)):o.push(kl(i[r]))}else o=kl(i);n.url=o}return t||(e.images[this.uuid]=n),n}};function kl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?th.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gm=0,gn=class s extends ki{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=li,i=li,o=Jt,r=ci,a=Yn,l=Bi,c=s.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=jn(),this.name="",this.source=new Ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=xf;gn.DEFAULT_ANISOTROPY=1;var Dt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,o,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,b=(p+1)/2,M=(h+d)/4,T=(u+_)/4,S=(m+g)/4;return w>y&&w>b?w<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(w),i=M/n,o=T/n):y>b?y<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(y),n=M/i,o=S/i):b<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(b),n=T/o,i=S/o),this.set(n,i,o,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends ki{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new gn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pa=class extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*_,x=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let b=Math.sqrt(w),M=Math.atan2(b,p*x);g=Math.sin(g*M)/b,a=Math.sin(a*M)/b}let y=a*x;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+_*y,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,o,r){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),f=l(i/2),m=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*i,this.y=o[1]*t+o[4]*n+o[7]*i,this.z=o[2]*t+o[5]*n+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*i-a*n),h=2*(a*t-o*i),u=2*(o*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i,this.y=o[1]*t+o[5]*n+o[9]*i,this.z=o[2]*t+o[6]*n+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ol.copy(this).projectOnVector(e),this.sub(Ol)}reflect(e){return this.sub(Ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new z,ld=new on,Pn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ii):ii.fromBufferAttribute(o,r),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let i=e.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Gr.subVectors(this.max,qo),Vs.subVectors(e.a,qo),Ws.subVectors(e.b,qo),Xs.subVectors(e.c,qo),Zi.subVectors(Ws,Vs),Ji.subVectors(Xs,Ws),Es.subVectors(Vs,Xs);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-Es.z,Es.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,Es.z,0,-Es.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-Es.y,Es.x,0];return!Ul(t,Vs,Ws,Xs,Gr)||(t=[1,0,0,0,1,0,0,0,1],!Ul(t,Vs,Ws,Xs,Gr))?!1:(Vr.crossVectors(Zi,Ji),t=[Vr.x,Vr.y,Vr.z],Ul(t,Vs,Ws,Xs,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new z,new z,new z,new z,new z,new z,new z,new z],ii=new z,zr=new Pn,Vs=new z,Ws=new z,Xs=new z,Zi=new z,Ji=new z,Es=new z,qo=new z,Gr=new z,Vr=new z,xs=new z;function Ul(s,e,t,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){xs.fromArray(s,o);let a=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ym=new Pn,$o=new z,Fl=new z,Un=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ym.setFromPoints(e).getCenter(n);let i=0;for(let o=0,r=e.length;o<r;o++)i=Math.max(i,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let t=$o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($o,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(Fl)),this.expandByPoint($o.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Si=new z,zl=new z,Wr=new z,Qi=new z,Gl=new z,Xr=new z,Vl=new z,Oi=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){zl.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(zl);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Wr),a=Qi.dot(this.direction),l=-Qi.dot(Wr),c=Qi.lengthSq(),h=Math.abs(1-r*r),u,d,f,m;if(h>0)if(u=r*l-a,d=r*a-l,m=o*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(zl).addScaledVector(Wr,d),f}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),i=Si.dot(Si)-n*n,o=e.radius*e.radius;if(i>o)return null;let r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,i,o){Gl.subVectors(t,e),Xr.subVectors(n,e),Vl.crossVectors(Gl,Xr);let r=this.direction.dot(Vl),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Qi.subVectors(this.origin,e);let l=a*this.direction.dot(Xr.crossVectors(Qi,Xr));if(l<0)return null;let c=a*this.direction.dot(Gl.cross(Qi));if(c<0||l+c>r)return null;let h=-a*Qi.dot(Vl);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class s{constructor(e,t,n,i,o,r,a,l,c,h,u,d,f,m,_,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c,h,u,d,f,m,_,g)}set(e,t,n,i,o,r,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ys.setFromMatrixColumn(e,0).length(),o=1/Ys.setFromMatrixColumn(e,1).length(),r=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let d=r*h,f=r*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=r*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*a,t[4]=-r*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*h,t[9]=_-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let d=r*h,f=r*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*l,f=r*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_m,e,vm)}lookAt(e,t,n){let i=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),es.crossVectors(n,kn),es.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),es.crossVectors(n,kn)),es.normalize(),Yr.crossVectors(kn,es),i[0]=es.x,i[4]=Yr.x,i[8]=kn.x,i[1]=es.y,i[5]=Yr.y,i[9]=kn.y,i[2]=es.z,i[6]=Yr.z,i[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],w=n[7],y=n[11],b=n[15],M=i[0],T=i[4],S=i[8],E=i[12],v=i[1],R=i[5],N=i[9],L=i[13],A=i[2],k=i[6],V=i[10],Y=i[14],X=i[3],U=i[7],W=i[11],K=i[15];return o[0]=r*M+a*v+l*A+c*X,o[4]=r*T+a*R+l*k+c*U,o[8]=r*S+a*N+l*V+c*W,o[12]=r*E+a*L+l*Y+c*K,o[1]=h*M+u*v+d*A+f*X,o[5]=h*T+u*R+d*k+f*U,o[9]=h*S+u*N+d*V+f*W,o[13]=h*E+u*L+d*Y+f*K,o[2]=m*M+_*v+g*A+p*X,o[6]=m*T+_*R+g*k+p*U,o[10]=m*S+_*N+g*V+p*W,o[14]=m*E+_*L+g*Y+p*K,o[3]=x*M+w*v+y*A+b*X,o[7]=x*T+w*R+y*k+b*U,o[11]=x*S+w*N+y*V+b*W,o[15]=x*E+w*L+y*Y+b*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+o*l*u-i*c*u-o*a*d+n*c*d+i*a*f-n*l*f)+_*(+t*l*f-t*c*d+o*r*d-i*r*f+i*c*h-o*l*h)+g*(+t*c*u-t*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*r*u-n*r*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,w=m*d*c-h*g*c-m*l*f+r*g*f+h*l*p-r*d*p,y=h*_*c-m*u*c+m*a*f-r*_*f-h*a*p+r*u*p,b=m*u*l-h*_*l-m*a*d+r*_*d+h*a*g-r*u*g,M=t*x+n*w+i*y+o*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=x*T,e[1]=(_*d*o-u*g*o-_*i*f+n*g*f+u*i*p-n*d*p)*T,e[2]=(a*g*o-_*l*o+_*i*c-n*g*c-a*i*p+n*l*p)*T,e[3]=(u*l*o-a*d*o-u*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=w*T,e[5]=(h*g*o-m*d*o+m*i*f-t*g*f-h*i*p+t*d*p)*T,e[6]=(m*l*o-r*g*o-m*i*c+t*g*c+r*i*p-t*l*p)*T,e[7]=(r*d*o-h*l*o+h*i*c-t*d*c-r*i*f+t*l*f)*T,e[8]=y*T,e[9]=(m*u*o-h*_*o-m*n*f+t*_*f+h*n*p-t*u*p)*T,e[10]=(r*_*o-m*a*o+m*n*c-t*_*c-r*n*p+t*a*p)*T,e[11]=(h*a*o-r*u*o-h*n*c+t*u*c+r*n*f-t*a*f)*T,e[12]=b*T,e[13]=(h*_*i-m*u*i+m*n*d-t*_*d-h*n*g+t*u*g)*T,e[14]=(m*a*i-r*_*i-m*n*l+t*_*l+r*n*g-t*a*g)*T,e[15]=(r*u*i-h*a*i+h*n*l-t*u*l-r*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,o=e.z;return t[0]*=n,t[4]*=i,t[8]*=o,t[1]*=n,t[5]*=i,t[9]*=o,t[2]*=n,t[6]*=i,t[10]*=o,t[3]*=n,t[7]*=i,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,o,r){return this.set(1,n,o,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,m=o*u,_=r*h,g=r*u,p=a*u,x=l*c,w=l*h,y=l*u,b=n.x,M=n.y,T=n.z;return i[0]=(1-(_+p))*b,i[1]=(f+y)*b,i[2]=(m-w)*b,i[3]=0,i[4]=(f-y)*M,i[5]=(1-(d+p))*M,i[6]=(g+x)*M,i[7]=0,i[8]=(m+w)*T,i[9]=(g-x)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,o=Ys.set(i[0],i[1],i[2]).length(),r=Ys.set(i[4],i[5],i[6]).length(),a=Ys.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),e.x=i[12],e.y=i[13],e.z=i[14],si.copy(this);let c=1/o,h=1/r,u=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,i,o,r,a=Hi){let l=this.elements,c=2*o/(t-e),h=2*o/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(a===Hi)f=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===Aa)f=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,o,r,a=Hi){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(r-o),d=(t+e)*c,f=(n+i)*h,m,_;if(a===Hi)m=(r+o)*u,_=-2*u;else if(a===Aa)m=o*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new z,si=new at,_m=new z(0,0,0),vm=new z(1,1,1),es=new z,Yr=new z,kn=new z,cd=new at,hd=new on,Tn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-sn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hd.setFromEuler(this),this.setFromQuaternion(hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0,ud=new z,js=new on,Ri=new at,jr=new z,Ko=new z,xm=new z,Mm=new on,dd=new z(1,0,0),fd=new z(0,1,0),pd=new z(0,0,1),md={type:"added"},wm={type:"removed"},qs={type:"childadded",child:null},Wl={type:"childremoved",child:null},bt=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new Tn,n=new on,i=new z(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new at},normalMatrix:{value:new vt}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(dd,e)}rotateY(e){return this.rotateOnAxis(fd,e)}rotateZ(e){return this.rotateOnAxis(pd,e)}translateOnAxis(e,t){return ud.copy(e).applyQuaternion(this.quaternion),this.position.add(ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dd,e)}translateY(e){return this.translateOnAxis(fd,e)}translateZ(e){return this.translateOnAxis(pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jr.copy(e):jr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ko,jr,this.up):Ri.lookAt(jr,Ko,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),js.setFromRotationMatrix(Ri),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(md),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(md),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));i.material=a}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};bt.DEFAULT_UP=new z(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new z,Ai=new z,Xl=new z,Ci=new z,$s=new z,Ks=new z,gd=new z,Yl=new z,jl=new z,ql=new z,$l=new Dt,Kl=new Dt,Zl=new Dt,Di=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),oi.subVectors(e,t),i.cross(oi);let o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,t,n,i,o){oi.subVectors(i,t),Ai.subVectors(n,t),Xl.subVectors(e,t);let r=oi.dot(oi),a=oi.dot(Ai),l=oi.dot(Xl),c=Ai.dot(Ai),h=Ai.dot(Xl),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(r*h-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,i,o,r,a,l){return this.getBarycoord(e,t,n,i,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ci.x),l.addScaledVector(r,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(e,t,n,i,o,r){return $l.setScalar(0),Kl.setScalar(0),Zl.setScalar(0),$l.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),Zl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector($l,o.x),r.addScaledVector(Kl,o.y),r.addScaledVector(Zl,o.z),r}static isFrontFacing(e,t,n,i){return oi.subVectors(n,t),Ai.subVectors(e,t),oi.cross(Ai).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),oi.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,o){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,o)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,o=this.c,r,a;$s.subVectors(i,n),Ks.subVectors(o,n),Yl.subVectors(e,n);let l=$s.dot(Yl),c=Ks.dot(Yl);if(l<=0&&c<=0)return t.copy(n);jl.subVectors(e,i);let h=$s.dot(jl),u=Ks.dot(jl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector($s,r);ql.subVectors(e,o);let f=$s.dot(ql),m=Ks.dot(ql);if(m>=0&&f<=m)return t.copy(o);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ks,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return gd.subVectors(o,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(gd,a);let p=1/(g+_+d);return r=_*p,a=d*p,t.copy(n).addScaledVector($s,r).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},qr={h:0,s:0,l:0};function Jl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Mt.workingColorSpace){if(e=Zh(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Jl(r,o,e+1/3),this.g=Jl(r,o,e),this.b=Jl(r,o,e-1/3)}return Mt.toWorkingColorSpace(this,i),this}setStyle(e,t=gt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Mt.fromWorkingColorSpace(wn.copy(this),e),Math.round(sn(wn.r*255,0,255))*65536+Math.round(sn(wn.g*255,0,255))*256+Math.round(sn(wn.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(wn.copy(this),t);let n=wn.r,i=wn.g,o=wn.b,r=Math.max(n,i,o),a=Math.min(n,i,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=gt){Mt.fromWorkingColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,i=wn.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(qr);let n=lr(ts.h,qr.h,t),i=lr(ts.s,qr.s,t),o=lr(ts.l,qr.l,t);return this.setHSL(n,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*i,this.g=o[1]*t+o[4]*n+o[7]*i,this.b=o[2]*t+o[5]*n+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new ee;ee.NAMES=Nf;var bm=0,Ln=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=jn(),this.name="",this.blending=co,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=vc,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_c&&(n.blendSrc=this.blendSrc),this.blendDst!==vc&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=i(e.textures),r=i(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ct=class extends Ln{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Li=Tm();function Tm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,o[l]=c|h}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:o,exponentTable:r,offsetTable:a}}function Sm(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=sn(s,-65504,65504),Li.floatView[0]=s;let e=Li.uint32View[0],t=e>>23&511;return Li.baseTable[t]+((e&8388607)>>Li.shiftTable[t])}function Rm(s){let e=s>>10;return Li.uint32View[0]=Li.mantissaTable[Li.offsetTable[e]+(s&1023)]+Li.exponentTable[e],Li.floatView[0]}var Pr={toHalfFloat:Sm,fromHalfFloat:Rm},nn=new z,$r=new Be,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),o=Ft(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}};var Ia=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Da=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Am=0,Xn=new at,Ql=new bt,Zs=new z,On=new Pn,Zo=new Pn,mn=new z,qe=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hf(e)?Da:Ia)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new vt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,o=e.length;i<o;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ze(n,3))}else{for(let n=0,i=t.count;n<i;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let o=t[n];On.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(On.min,Zo.min),On.expandByPoint(mn),mn.addVectors(On.max,Zo.max),On.expandByPoint(mn)):(On.expandByPoint(Zo.min),On.expandByPoint(Zo.max))}On.getCenter(n);let i=0;for(let o=0,r=e.count;o<r;o++)mn.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(mn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mn.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(e,c),mn.add(Zs)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new z,l[S]=new z;let c=new z,h=new z,u=new z,d=new Be,f=new Be,m=new Be,_=new z,g=new z;function p(S,E,v){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),d.fromBufferAttribute(o,S),f.fromBufferAttribute(o,E),m.fromBufferAttribute(o,v),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[S].add(_),a[E].add(_),a[v].add(_),l[S].add(g),l[E].add(g),l[v].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let S=0,E=x.length;S<E;++S){let v=x[S],R=v.start,N=v.count;for(let L=R,A=R+N;L<A;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new z,y=new z,b=new z,M=new z;function T(S){b.fromBufferAttribute(i,S),M.copy(b);let E=a[S];w.copy(E),w.sub(b.multiplyScalar(b.dot(E))).normalize(),y.crossVectors(M,E);let R=y.dot(l[S])<0?-1:1;r.setXYZW(S,w.x,w.y,w.z,R)}for(let S=0,E=x.length;S<E;++S){let v=x[S],R=v.start,N=v.count;for(let L=R,A=R+N;L<A;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new z,o=new z,r=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yd=new at,Ms=new Oi,Kr=new Un,_d=new z,Zr=new z,Jr=new z,Qr=new z,ec=new z,ea=new z,vd=new z,ta=new z,H=class extends bt{constructor(e=new qe,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(o&&a){ea.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],u=o[l];h!==0&&(ec.fromBufferAttribute(u,e),r?ea.addScaledVector(ec,h):ea.addScaledVector(ec.sub(t),h))}t.add(ea)}return t}raycast(e,t){let n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(o),Ms.copy(e.ray).recast(e.near),!(Kr.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Kr,_d)===null||Ms.origin.distanceToSquared(_d)>(e.far-e.near)**2))&&(yd.copy(o).invert(),Ms.copy(e.ray).applyMatrix4(yd),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let i,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,b=w;y<b;y+=3){let M=a.getX(y),T=a.getX(y+1),S=a.getX(y+2);i=na(this,p,e,n,c,h,u,M,T,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);i=na(this,r,e,n,c,h,u,x,w,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,b=w;y<b;y+=3){let M=y,T=y+1,S=y+2;i=na(this,p,e,n,c,h,u,M,T,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=g,w=g+1,y=g+2;i=na(this,r,e,n,c,h,u,x,w,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Cm(s,e,t,n,i,o,r,a){let l;if(e.side===Lt?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,e.side===vi,a),l===null)return null;ta.copy(a),ta.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ta);return c<t.near||c>t.far?null:{distance:c,point:ta.clone(),object:s}}function na(s,e,t,n,i,o,r,a,l,c){s.getVertexPosition(a,Zr),s.getVertexPosition(l,Jr),s.getVertexPosition(c,Qr);let h=Cm(s,e,t,n,Zr,Jr,Qr,vd);if(h){let u=new z;Di.getBarycoord(vd,Zr,Jr,Qr,u),i&&(h.uv=Di.getInterpolatedAttribute(i,a,l,c,u,new Be)),o&&(h.uv1=Di.getInterpolatedAttribute(o,a,l,c,u,new Be)),r&&(h.normal=Di.getInterpolatedAttribute(r,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};Di.getNormal(Zr,Jr,Qr,d.normal),h.face=d,h.barycoord=u}return h}var it=class s extends qe{constructor(e=1,t=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};let a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,r,o,0),m("z","y","x",1,-1,n,t,-e,r,o,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,o,4),m("x","y","z",-1,-1,e,t,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function m(_,g,p,x,w,y,b,M,T,S,E){let v=y/T,R=b/S,N=y/2,L=b/2,A=M/2,k=T+1,V=S+1,Y=0,X=0,U=new z;for(let W=0;W<V;W++){let K=W*R-L;for(let q=0;q<k;q++){let re=q*v-N;U[_]=re*x,U[g]=K*w,U[p]=A,c.push(U.x,U.y,U.z),U[_]=0,U[g]=0,U[p]=M>0?1:-1,h.push(U.x,U.y,U.z),u.push(q/T),u.push(1-W/S),Y+=1}}for(let W=0;W<S;W++)for(let K=0;K<T;K++){let q=d+K+k*W,re=d+K+k*(W+1),Z=d+(K+1)+k*(W+1),ge=d+(K+1)+k*W;l.push(q,re,ge),l.push(re,Z,ge),X+=6}a.addGroup(f,X,E),f+=X,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wo(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function An(s){let e={};for(let t=0;t<s.length;t++){let n=wo(s[t]);for(let i in n)e[i]=n[i]}return e}function Pm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var fs={clone:wo,merge:An},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends Ln{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},La=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new z,Ed=new Be,xd=new Be,cn=class extends La{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,xd),t.subVectors(xd,Ed)}setViewOffset(e,t,n,i,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,o=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,Qs=1,sh=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(Js,Qs,e,t);i.layers=this.layers,this.add(i);let o=new cn(Js,Qs,e,t);o.layers=this.layers,this.add(o);let r=new cn(Js,Qs,e,t);r.layers=this.layers,this.add(r);let a=new cn(Js,Qs,e,t);a.layers=this.layers,this.add(a);let l=new cn(Js,Qs,e,t);l.layers=this.layers,this.add(l);let c=new cn(Js,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,o),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ha=class extends gn{constructor(e,t,n,i,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:go,super(e,t,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oh=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ha(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new it(5,5,5),o=new ft({name:"CubemapFromEquirect",uniforms:wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:_i});o.uniforms.tEquirect.value=t;let r=new H(i,o),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=Jt),new sh(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(o)}},tc=new z,Lm=new z,Hm=new vt,ri=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=tc.subVectors(n,t).cross(Lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),i=this.coplanarPoint(tc).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new Un,ia=new z,_r=class{constructor(e=new ri,t=new ri,n=new ri,i=new ri,o=new ri,r=new ri){this.planes=[e,t,n,i,o,r]}set(e,t,n,i,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi){let n=this.planes,i=e.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],x=i[13],w=i[14],y=i[15];if(n[0].setComponents(l-o,d-c,g-f,y-p).normalize(),n[1].setComponents(l+o,d+c,g+f,y+p).normalize(),n[2].setComponents(l+r,d+h,g+m,y+x).normalize(),n[3].setComponents(l-r,d-h,g-m,y-x).normalize(),n[4].setComponents(l-a,d-u,g-_,y-w).normalize(),t===Hi)n[5].setComponents(l+a,d+u,g+_,y+w).normalize();else if(t===Aa)n[5].setComponents(a,u,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ia.x=i.normal.x>0?e.max.x:e.min.x,ia.y=i.normal.y>0?e.max.y:e.min.y,ia.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kf(){let s=null,e=!1,t=null,n=null;function i(o,r){t(o,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function Nm(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var Et=class s extends qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let x=p*d-r;for(let w=0;w<c;w++){let y=w*u-o;m.push(y,-x,0),_.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let w=x+c*p,y=x+c*(p+1),b=x+1+c*(p+1),M=x+1+c*p;f.push(w,y,M),f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,Km=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Hg=`struct PhysicalMaterial {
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
}`,Ng=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,o1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,x1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,K1=`uniform vec3 diffuse;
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
}`,Z1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,ey=`#define MATCAP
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
}`,ty=`#define NORMAL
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
}`,ny=`#define NORMAL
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
}`,iy=`#define PHONG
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
}`,sy=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ry=`#define STANDARD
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
}`,ay=`#define TOON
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
}`,ly=`#define TOON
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
}`,cy=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,fy=`uniform float rotation;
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
}`,py=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Bm,alphahash_pars_fragment:km,alphamap_fragment:Om,alphamap_pars_fragment:Um,alphatest_fragment:Fm,alphatest_pars_fragment:zm,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:Ym,beginnormal_vertex:jm,bsdfs:qm,iridescence_fragment:$m,bumpmap_pars_fragment:Km,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:eg,color_fragment:tg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:sg,common:og,cube_uv_reflection_fragment:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ag,envmap_vertex:_g,fog_vertex:vg,fog_pars_vertex:Eg,fog_fragment:xg,fog_pars_fragment:Mg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:bg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Sg,lights_pars_begin:Rg,lights_toon_fragment:Cg,lights_toon_pars_fragment:Pg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Dg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Ng,lights_fragment_maps:Bg,lights_fragment_end:kg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:zg,map_fragment:Gg,map_pars_fragment:Vg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:jg,morphinstance_vertex:qg,morphcolor_vertex:$g,morphnormal_vertex:Kg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Qg,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:d1,dithering_fragment:f1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:_1,shadowmap_vertex:v1,shadowmask_pars_fragment:E1,skinbase_vertex:x1,skinning_pars_vertex:M1,skinning_vertex:w1,skinnormal_vertex:b1,specularmap_fragment:T1,specularmap_pars_fragment:S1,tonemapping_fragment:R1,tonemapping_pars_fragment:A1,transmission_fragment:C1,transmission_pars_fragment:P1,uv_pars_fragment:I1,uv_pars_vertex:D1,uv_vertex:L1,worldpos_vertex:H1,background_vert:N1,background_frag:B1,backgroundCube_vert:k1,backgroundCube_frag:O1,cube_vert:U1,cube_frag:F1,depth_vert:z1,depth_frag:G1,distanceRGBA_vert:V1,distanceRGBA_frag:W1,equirect_vert:X1,equirect_frag:Y1,linedashed_vert:j1,linedashed_frag:q1,meshbasic_vert:$1,meshbasic_frag:K1,meshlambert_vert:Z1,meshlambert_frag:J1,meshmatcap_vert:Q1,meshmatcap_frag:ey,meshnormal_vert:ty,meshnormal_frag:ny,meshphong_vert:iy,meshphong_frag:sy,meshphysical_vert:oy,meshphysical_frag:ry,meshtoon_vert:ay,meshtoon_frag:ly,points_vert:cy,points_frag:hy,shadow_vert:uy,shadow_frag:dy,sprite_vert:fy,sprite_frag:py},je={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},yi={basic:{uniforms:An([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:An([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ee(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:An([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:An([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:An([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new ee(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:An([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:An([je.points,je.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:An([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:An([je.common,je.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:An([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:An([je.sprite,je.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:An([je.common,je.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:An([je.lights,je.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};yi.physical={uniforms:An([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var sa={r:0,b:0,g:0},bs=new Tn,my=new at;function gy(s,e,t,n,i,o,r){let a=new ee(0),l=o===!0?0:1,c,h,u=null,d=0,f=null;function m(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?t:e).get(w)),w}function _(x){let w=!1,y=m(x);y===null?p(a,l):y&&y.isColor&&(p(y,1),w=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,w){let y=m(w);y&&(y.isCubeTexture||y.mapping===cl)?(h===void 0&&(h=new H(new it(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:wo(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bs.copy(w.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(bs)),h.material.toneMapped=Mt.getTransfer(y.colorSpace)!==kt,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new H(new Et(2,2),new ft({name:"BackgroundMaterial",uniforms:wo(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,w){x.getRGB(sa,Bf(s)),n.buffers.color.setClear(sa.r,sa.g,sa.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:g}}function yy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),o=i,r=!1;function a(v,R,N,L,A){let k=!1,V=u(L,N,R);o!==V&&(o=V,c(o.object)),k=f(v,L,N,A),k&&m(v,L,N,A),A!==null&&e.update(A,s.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,y(v,R,N,L),A!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,R,N){let L=N.wireframe===!0,A=n[v.id];A===void 0&&(A={},n[v.id]=A);let k=A[R.id];k===void 0&&(k={},A[R.id]=k);let V=k[L];return V===void 0&&(V=d(l()),k[L]=V),V}function d(v){let R=[],N=[],L=[];for(let A=0;A<t;A++)R[A]=0,N[A]=0,L[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:L,object:v,attributes:{},index:null}}function f(v,R,N,L){let A=o.attributes,k=R.attributes,V=0,Y=N.getAttributes();for(let X in Y)if(Y[X].location>=0){let W=A[X],K=k[X];if(K===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),W===void 0||W.attribute!==K||K&&W.data!==K.data)return!0;V++}return o.attributesNum!==V||o.index!==L}function m(v,R,N,L){let A={},k=R.attributes,V=0,Y=N.getAttributes();for(let X in Y)if(Y[X].location>=0){let W=k[X];W===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(W=v.instanceColor));let K={};K.attribute=W,W&&W.data&&(K.data=W.data),A[X]=K,V++}o.attributes=A,o.attributesNum=V,o.index=L}function _(){let v=o.newAttributes;for(let R=0,N=v.length;R<N;R++)v[R]=0}function g(v){p(v,0)}function p(v,R){let N=o.newAttributes,L=o.enabledAttributes,A=o.attributeDivisors;N[v]=1,L[v]===0&&(s.enableVertexAttribArray(v),L[v]=1),A[v]!==R&&(s.vertexAttribDivisor(v,R),A[v]=R)}function x(){let v=o.newAttributes,R=o.enabledAttributes;for(let N=0,L=R.length;N<L;N++)R[N]!==v[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function w(v,R,N,L,A,k,V){V===!0?s.vertexAttribIPointer(v,R,N,A,k):s.vertexAttribPointer(v,R,N,L,A,k)}function y(v,R,N,L){_();let A=L.attributes,k=N.getAttributes(),V=R.defaultAttributeValues;for(let Y in k){let X=k[Y];if(X.location>=0){let U=A[Y];if(U===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(U=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(U=v.instanceColor)),U!==void 0){let W=U.normalized,K=U.itemSize,q=e.get(U);if(q===void 0)continue;let re=q.buffer,Z=q.type,ge=q.bytesPerElement,P=Z===s.INT||Z===s.UNSIGNED_INT||U.gpuType===Wh;if(U.isInterleavedBufferAttribute){let C=U.data,F=C.stride,j=U.offset;if(C.isInstancedInterleavedBuffer){for(let ie=0;ie<X.locationSize;ie++)p(X.location+ie,C.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ie=0;ie<X.locationSize;ie++)g(X.location+ie);s.bindBuffer(s.ARRAY_BUFFER,re);for(let ie=0;ie<X.locationSize;ie++)w(X.location+ie,K/X.locationSize,Z,W,F*ge,(j+K/X.locationSize*ie)*ge,P)}else{if(U.isInstancedBufferAttribute){for(let C=0;C<X.locationSize;C++)p(X.location+C,U.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let C=0;C<X.locationSize;C++)g(X.location+C);s.bindBuffer(s.ARRAY_BUFFER,re);for(let C=0;C<X.locationSize;C++)w(X.location+C,K/X.locationSize,Z,W,K*ge,K/X.locationSize*C*ge,P)}}else if(V!==void 0){let W=V[Y];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(X.location,W);break;case 3:s.vertexAttrib3fv(X.location,W);break;case 4:s.vertexAttrib4fv(X.location,W);break;default:s.vertexAttrib1fv(X.location,W)}}}}x()}function b(){S();for(let v in n){let R=n[v];for(let N in R){let L=R[N];for(let A in L)h(L[A].object),delete L[A];delete R[N]}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let N in R){let L=R[N];for(let A in L)h(L[A].object),delete L[A];delete R[N]}delete n[v.id]}function T(v){for(let R in n){let N=n[R];if(N[v.id]===void 0)continue;let L=N[v.id];for(let A in L)h(L[A].object),delete L[A];delete N[v.id]}}function S(){E(),r=!0,o!==i&&(o=i,c(o.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function _y(s,e,t){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vy(s,e,t,n){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==Yn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let S=T===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Bi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Cn&&!S)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function Ey(s){let e=this,t=null,n=0,i=!1,o=!1,r=new ri,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||o&&!g)o?h(null):c();else{let x=o?0:n,w=x*4,y=p.clippingState||null;l.value=y,y=h(m,d,w,f);for(let b=0;b!==w;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,y=f;w!==_;++w,y+=4)r.copy(u[w]).applyMatrix4(x,a),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function xy(s){let e=new WeakMap;function t(r,a){return a===fr?r.mapping=go:a===Rc&&(r.mapping=yo),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===fr||a===Rc)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new oh(l.height);return c.fromEquirectangularTexture(s,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var rs=class extends La{constructor(e=-1,t=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,o=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ao=4,Md=[.125,.215,.35,.446,.526,.582],As=20,nc=new rs,wd=new ee,ic=null,sc=0,oc=0,rc=!1,Ss=(1+Math.sqrt(5))/2,eo=1/Ss,bd=[new z(-Ss,eo,0),new z(Ss,eo,0),new z(-eo,0,Ss),new z(eo,0,Ss),new z(0,Ss,-eo),new z(0,Ss,eo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],bo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ic,sc,oc),this._renderer.xr.enabled=rc,e.scissorTest=!1,oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===go||e.mapping===yo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:yn,format:Yn,colorSpace:_n,depthBuffer:!1},i=Td(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=My(o)),this._blurMaterial=wy(o,e,t)}return i}_compileMaterial(e){let t=new H(this._lodPlanes[0],e);this._renderer.compile(t,nc)}_sceneToCubeUV(e,t,n,i){let a=new cn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(wd),h.toneMapping=os,h.autoClear=!1;let f=new ct({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),m=new H(new it,f),_=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(wd),_=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let w=this._cubeSize;oa(i,x*w,p>2?w:0,w,w),h.setRenderTarget(i),_&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===go||e.mapping===yo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let o=i?this._cubemapMaterial:this._equirectMaterial,r=new H(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;oa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,nc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let o=1;o<i;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=bd[(i-o-1)%bd.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,i,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",o),this._halfBlur(r,e,n,n,i,"longitudinal",o)}_halfBlur(e,t,n,i,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new H(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*As-1),_=o/m,g=isFinite(o)?1+Math.floor(h*_):As;g>As&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${As}`);let p=[],x=0;for(let T=0;T<As;++T){let S=T/_,E=Math.exp(-S*S/2);p.push(E),T===0?x+=E:T<g&&(x+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-n;let y=this._sizeLods[i],b=3*y*(i>w-ao?i-w+ao:0),M=4*(this._cubeSize-y);oa(t,b,M,3*y,2*y),l.setRenderTarget(t),l.render(u,nc)}};function My(s){let e=[],t=[],n=[],i=s,o=s-ao+1+Md.length;for(let r=0;r<o;r++){let a=Math.pow(2,i);t.push(a);let l=1/a;r>s-ao?l=Md[r-s+ao-1]:r===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*f),w=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let M=0;M<f;M++){let T=M%3*2/3-1,S=M>2?0:-1,E=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];x.set(E,_*m*M),w.set(d,g*m*M);let v=[M,M,M,M,M,M];y.set(v,p*m*M)}let b=new qe;b.setAttribute("position",new Qe(x,_)),b.setAttribute("uv",new Qe(w,g)),b.setAttribute("faceIndex",new Qe(y,p)),e.push(b),i>ao&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Td(s,e,t){let n=new En(s,e,t);return n.texture.mapping=cl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function wy(s,e,t){let n=new Float32Array(As),i=new z(0,1,0);return new ft({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Sd(){return new ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Rd(){return new ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function by(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===fr||l===Rc,h=l===go||l===yo;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new bo(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new bo(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Ty(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&or("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Sy(s,e,t,n){let i={},o=new WeakMap;function r(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}d.removeEventListener("dispose",r),delete i[d.id];let f=o.get(d);f&&(e.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let _=f[m];for(let g=0,p=_.length;g<p;g++)e.update(_[g],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let x=f.array;_=f.version;for(let w=0,y=x.length;w<y;w+=3){let b=x[w+0],M=x[w+1],T=x[w+2];d.push(b,M,M,T,T,b)}}else if(m!==void 0){let x=m.array;_=m.version;for(let w=0,y=x.length/3-1;w<y;w+=3){let b=w+0,M=w+1,T=w+2;d.push(b,M,M,T,T,b)}}else return;let g=new(Hf(d)?Da:Ia)(d,1);g.version=_;let p=o.get(u);p&&e.remove(p),o.set(u,g)}function h(u){let d=o.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ry(s,e,t){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){s.drawElements(n,f,o,d*r),t.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,o,d*r,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*_[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ay(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=a*(o/3);break;case s.LINES:t.lines+=a*(o/2);break;case s.LINE_STRIP:t.lines+=a*(o-1);break;case s.LINE_LOOP:t.lines+=a*o;break;case s.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Cy(s,e,t){let n=new WeakMap,i=new Dt;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let y=a.attributes.position.count*w,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*b*4*u),T=new Pa(M,y,b,u);T.type=Cn,T.needsUpdate=!0;let S=w*4;for(let v=0;v<u;v++){let R=g[v],N=p[v],L=x[v],A=y*b*4*v;for(let k=0;k<R.count;k++){let V=k*S;f===!0&&(i.fromBufferAttribute(R,k),M[A+V+0]=i.x,M[A+V+1]=i.y,M[A+V+2]=i.z,M[A+V+3]=0),m===!0&&(i.fromBufferAttribute(N,k),M[A+V+4]=i.x,M[A+V+5]=i.y,M[A+V+6]=i.z,M[A+V+7]=0),_===!0&&(i.fromBufferAttribute(L,k),M[A+V+8]=i.x,M[A+V+9]=i.y,M[A+V+10]=i.z,M[A+V+11]=L.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new Be(y,b)},n.set(a,d),a.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function Py(s,e,t,n){let i=new WeakMap;function o(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}var Na=class extends gn{constructor(e,t,n,i,o,r,a,l,c,h=ho){if(h!==ho&&h!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ho&&(n=Cs),n===void 0&&h===vo&&(n=_o),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Of=new gn,Ad=new Na(1,1),Uf=new Pa,Ff=new ih,zf=new Ha,Cd=[],Pd=[],Id=new Float32Array(16),Dd=new Float32Array(9),Ld=new Float32Array(4);function Io(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,o=Cd[i];if(o===void 0&&(o=new Float32Array(i),Cd[i]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,s[r].toArray(o,a)}return o}function hn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function un(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function dl(s,e){let t=Pd[e];t===void 0&&(t=new Int32Array(e),Pd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Iy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2fv(this.addr,e),un(t,e)}}function Ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;s.uniform3fv(this.addr,e),un(t,e)}}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4fv(this.addr,e),un(t,e)}}function Ny(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Ld.set(n),s.uniformMatrix2fv(this.addr,!1,Ld),un(t,n)}}function By(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Dd.set(n),s.uniformMatrix3fv(this.addr,!1,Dd),un(t,n)}}function ky(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Id.set(n),s.uniformMatrix4fv(this.addr,!1,Id),un(t,n)}}function Oy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2iv(this.addr,e),un(t,e)}}function Fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;s.uniform3iv(this.addr,e),un(t,e)}}function zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4iv(this.addr,e),un(t,e)}}function Gy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;s.uniform2uiv(this.addr,e),un(t,e)}}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;s.uniform3uiv(this.addr,e),un(t,e)}}function Xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;s.uniform4uiv(this.addr,e),un(t,e)}}function Yy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Ad.compareFunction=Lf,o=Ad):o=Of,t.setTexture2D(e||o,i)}function jy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ff,i)}function qy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||zf,i)}function $y(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Uf,i)}function Ky(s){switch(s){case 5126:return Iy;case 35664:return Dy;case 35665:return Ly;case 35666:return Hy;case 35674:return Ny;case 35675:return By;case 35676:return ky;case 5124:case 35670:return Oy;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return zy;case 5125:return Gy;case 36294:return Vy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return $y}}function Zy(s,e){s.uniform1fv(this.addr,e)}function Jy(s,e){let t=Io(e,this.size,2);s.uniform2fv(this.addr,t)}function Qy(s,e){let t=Io(e,this.size,3);s.uniform3fv(this.addr,t)}function e_(s,e){let t=Io(e,this.size,4);s.uniform4fv(this.addr,t)}function t_(s,e){let t=Io(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function n_(s,e){let t=Io(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function i_(s,e){let t=Io(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function s_(s,e){s.uniform1iv(this.addr,e)}function o_(s,e){s.uniform2iv(this.addr,e)}function r_(s,e){s.uniform3iv(this.addr,e)}function a_(s,e){s.uniform4iv(this.addr,e)}function l_(s,e){s.uniform1uiv(this.addr,e)}function c_(s,e){s.uniform2uiv(this.addr,e)}function h_(s,e){s.uniform3uiv(this.addr,e)}function u_(s,e){s.uniform4uiv(this.addr,e)}function d_(s,e,t){let n=this.cache,i=e.length,o=dl(t,i);hn(n,o)||(s.uniform1iv(this.addr,o),un(n,o));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||Of,o[r])}function f_(s,e,t){let n=this.cache,i=e.length,o=dl(t,i);hn(n,o)||(s.uniform1iv(this.addr,o),un(n,o));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Ff,o[r])}function p_(s,e,t){let n=this.cache,i=e.length,o=dl(t,i);hn(n,o)||(s.uniform1iv(this.addr,o),un(n,o));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||zf,o[r])}function m_(s,e,t){let n=this.cache,i=e.length,o=dl(t,i);hn(n,o)||(s.uniform1iv(this.addr,o),un(n,o));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Uf,o[r])}function g_(s){switch(s){case 5126:return Zy;case 35664:return Jy;case 35665:return Qy;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return o_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let o=0,r=i.length;o!==r;++o){let a=i[o];a.setValue(e,t[a.id],n)}}},ac=/(\w+)(\])?(\[|\.)?/g;function Hd(s,e){s.seq.push(e),s.map[e.id]=e}function y_(s,e,t){let n=s.name,i=n.length;for(ac.lastIndex=0;;){let o=ac.exec(n),r=ac.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Hd(t,c===void 0?new rh(a,s,e):new ah(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new lh(a),Hd(t,u)),t=u}}}var po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let o=e.getActiveUniform(t,i),r=e.getUniformLocation(t,o.name);y_(o,r,this)}}setValue(e,t,n,i){let o=this.map[t];o!==void 0&&o.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,o=e.length;i!==o;++i){let r=e[i];r.id in t&&n.push(r)}return n}};function Nd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var __=37297,v_=0;function E_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=i;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}var Bd=new vt;function x_(s){Mt._getMatrix(Bd,Mt.workingColorSpace,s);let e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(s)){case ul:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function kd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let o=/ERROR: 0:(\d+)/.exec(i);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+i+`

`+E_(s.getShaderSource(e),r)}else return i}function M_(s,e){let t=x_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w_(s,e){let t;switch(e){case Oh:t="Linear";break;case Uh:t="Reinhard";break;case Fh:t="Cineon";break;case zh:t="ACESFilmic";break;case Ar:t="AgX";break;case Gh:t="Neutral";break;case B0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ra=new z;function b_(){Mt.getLuminanceCoefficients(ra);let s=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function S_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let o=s.getActiveAttrib(e,i),r=o.name,a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:s.getAttribLocation(e,r),locationSize:a}}return t}function rr(s){return s!==""}function Od(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(s){return s.replace(A_,P_)}var C_=new Map;function P_(s,e){let t=xt[e];if(t===void 0){let n=C_.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ch(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(s){return s.replace(I_,D_)}function D_(s,e,t,n){let i="";for(let o=parseInt(e);o<parseInt(t);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function zd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function L_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ll?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===kh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function H_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case go:case yo:e="ENVMAP_TYPE_CUBE";break;case cl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case yo:e="ENVMAP_MODE_REFRACTION";break}return e}function B_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ef:e="ENVMAP_BLENDING_MULTIPLY";break;case H0:e="ENVMAP_BLENDING_MIX";break;case N0:e="ENVMAP_BLENDING_ADD";break}return e}function k_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function O_(s,e,t,n){let i=s.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=L_(t),c=H_(t),h=N_(t),u=B_(t),d=k_(t),f=T_(t),m=S_(o),_=i.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(g=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?xt.tonemapping_pars_fragment:"",t.toneMapping!==os?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),r=ch(r),r=Od(r,t),r=Ud(r,t),a=ch(a),a=Od(a,t),a=Ud(a,t),r=Fd(r),a=Fd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=x+g+r,y=x+p+a,b=Nd(i,i.VERTEX_SHADER,w),M=Nd(i,i.FRAGMENT_SHADER,y);i.attachShader(_,b),i.attachShader(_,M),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(_).trim(),L=i.getShaderInfoLog(b).trim(),A=i.getShaderInfoLog(M).trim(),k=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,b,M);else{let Y=kd(i,b,"vertex"),X=kd(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+Y+`
`+X)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||A==="")&&(V=!1);V&&(R.diagnostics={runnable:k,programLog:N,vertexShader:{log:L,prefix:g},fragmentShader:{log:A,prefix:p}})}i.deleteShader(b),i.deleteShader(M),S=new po(i,_),E=R_(i,_)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,__)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=M,this}var U_=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=U_++,this.code=e,this.usedTimes=0}};function F_(s,e,t,n,i,o,r){let a=new yr,l=new hh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,v,R,N,L){let A=N.fog,k=L.geometry,V=E.isMeshStandardMaterial?N.environment:null,Y=(E.isMeshStandardMaterial?t:e).get(E.envMap||V),X=Y&&Y.mapping===cl?Y.image.height:null,U=m[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let W=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,K=W!==void 0?W.length:0,q=0;k.morphAttributes.position!==void 0&&(q=1),k.morphAttributes.normal!==void 0&&(q=2),k.morphAttributes.color!==void 0&&(q=3);let re,Z,ge,P;if(U){let ot=yi[U];re=ot.vertexShader,Z=ot.fragmentShader}else re=E.vertexShader,Z=E.fragmentShader,l.update(E),ge=l.getVertexShaderID(E),P=l.getFragmentShaderID(E);let C=s.getRenderTarget(),F=s.state.buffers.depth.getReversed(),j=L.isInstancedMesh===!0,ie=L.isBatchedMesh===!0,ye=!!E.map,J=!!E.matcap,fe=!!Y,D=!!E.aoMap,le=!!E.lightMap,ne=!!E.bumpMap,$=!!E.normalMap,me=!!E.displacementMap,we=!!E.emissiveMap,Ie=!!E.metalnessMap,I=!!E.roughnessMap,B=E.anisotropy>0,pe=E.clearcoat>0,_e=E.dispersion>0,Se=E.iridescence>0,ae=E.sheen>0,be=E.transmission>0,de=B&&!!E.anisotropyMap,Q=pe&&!!E.clearcoatMap,xe=pe&&!!E.clearcoatNormalMap,ue=pe&&!!E.clearcoatRoughnessMap,Pe=Se&&!!E.iridescenceMap,Ce=Se&&!!E.iridescenceThicknessMap,Ue=ae&&!!E.sheenColorMap,Ne=ae&&!!E.sheenRoughnessMap,ke=!!E.specularMap,Me=!!E.specularColorMap,se=!!E.specularIntensityMap,G=be&&!!E.transmissionMap,ce=be&&!!E.thicknessMap,he=!!E.gradientMap,Ee=!!E.alphaMap,He=E.alphaTest>0,oe=!!E.alphaHash,Oe=!!E.extensions,Ge=os;E.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ge=s.toneMapping);let lt={shaderID:U,shaderType:E.type,shaderName:E.name,vertexShader:re,fragmentShader:Z,defines:E.defines,customVertexShaderID:ge,customFragmentShaderID:P,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:ie,batchingColor:ie&&L._colorsTexture!==null,instancing:j,instancingColor:j&&L.instanceColor!==null,instancingMorph:j&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:C===null?s.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:_n,alphaToCoverage:!!E.alphaToCoverage,map:ye,matcap:J,envMap:fe,envMapMode:fe&&Y.mapping,envMapCubeUVHeight:X,aoMap:D,lightMap:le,bumpMap:ne,normalMap:$,displacementMap:d&&me,emissiveMap:we,normalMapObjectSpace:$&&E.normalMapType===z0,normalMapTangentSpace:$&&E.normalMapType===Df,metalnessMap:Ie,roughnessMap:I,anisotropy:B,anisotropyMap:de,clearcoat:pe,clearcoatMap:Q,clearcoatNormalMap:xe,clearcoatRoughnessMap:ue,dispersion:_e,iridescence:Se,iridescenceMap:Pe,iridescenceThicknessMap:Ce,sheen:ae,sheenColorMap:Ue,sheenRoughnessMap:Ne,specularMap:ke,specularColorMap:Me,specularIntensityMap:se,transmission:be,transmissionMap:G,thicknessMap:ce,gradientMap:he,opaque:E.transparent===!1&&E.blending===co&&E.alphaToCoverage===!1,alphaMap:Ee,alphaTest:He,alphaHash:oe,combine:E.combine,mapUv:ye&&_(E.map.channel),aoMapUv:D&&_(E.aoMap.channel),lightMapUv:le&&_(E.lightMap.channel),bumpMapUv:ne&&_(E.bumpMap.channel),normalMapUv:$&&_(E.normalMap.channel),displacementMapUv:me&&_(E.displacementMap.channel),emissiveMapUv:we&&_(E.emissiveMap.channel),metalnessMapUv:Ie&&_(E.metalnessMap.channel),roughnessMapUv:I&&_(E.roughnessMap.channel),anisotropyMapUv:de&&_(E.anisotropyMap.channel),clearcoatMapUv:Q&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:xe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&_(E.sheenRoughnessMap.channel),specularMapUv:ke&&_(E.specularMap.channel),specularColorMapUv:Me&&_(E.specularColorMap.channel),specularIntensityMapUv:se&&_(E.specularIntensityMap.channel),transmissionMapUv:G&&_(E.transmissionMap.channel),thicknessMapUv:ce&&_(E.thicknessMap.channel),alphaMapUv:Ee&&_(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&($||B),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(ye||Ee),fog:!!A,useFog:E.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:F,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ge,decodeVideoTexture:ye&&E.map.isVideoTexture===!0&&Mt.getTransfer(E.map.colorSpace)===kt,decodeVideoTextureEmissive:we&&E.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(E.emissiveMap.colorSpace)===kt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rt,flipSided:E.side===Lt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Oe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&E.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function p(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let R in E.defines)v.push(R),v.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(x(v,E),w(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function x(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function w(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let v=m[E.type],R;if(v){let N=yi[v];R=fs.clone(N.uniforms)}else R=E.uniforms;return R}function b(E,v){let R;for(let N=0,L=h.length;N<L;N++){let A=h[N];if(A.cacheKey===v){R=A,++R.usedTimes;break}}return R===void 0&&(R=new O_(s,v,E,o),h.push(R)),R}function M(E){if(--E.usedTimes===0){let v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function T(E){l.remove(E)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:S}}function z_(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:o}}function G_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Gd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vd(){let s=[],e=0,t=[],n=[],i=[];function o(){e=0,t.length=0,n.length=0,i.length=0}function r(u,d,f,m,_,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,d,f,m,_,g){let p=r(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,m,_,g){let p=r(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||G_),n.length>1&&n.sort(d||Gd),i.length>1&&i.sort(d||Gd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function V_(){let s=new WeakMap;function e(n,i){let o=s.get(n),r;return o===void 0?(r=new Vd,s.set(n,[r])):i>=o.length?(r=new Vd,o.push(r)):r=o[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function W_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ee};break;case"SpotLight":t={position:new z,direction:new z,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":t={color:new ee,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function X_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Y_=0;function j_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function q_(s){let e=new W_,t=X_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let i=new z,o=new at,r=new at;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,w=0,y=0,b=0,M=0,T=0;c.sort(j_);for(let E=0,v=c.length;E<v;E++){let R=c[E],N=R.color,L=R.intensity,A=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*L,u+=N.g*L,d+=N.b*L;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],L);T++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,X=t.get(R);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=V,f++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(N).multiplyScalar(L),V.distance=A,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[_]=V;let Y=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,Y.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[_]=Y.matrix,R.castShadow){let X=t.get(R);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=k,y++}_++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(N).multiplyScalar(L),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=V,g++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let Y=R.shadow,X=t.get(R);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=R.shadow.matrix,w++}n.point[m]=V,m++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(L),V.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=V,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==f||S.pointLength!==m||S.spotLength!==_||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==x||S.numPointShadows!==w||S.numSpotShadows!==y||S.numSpotMaps!==b||S.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,S.directionalLength=f,S.pointLength=m,S.spotLength=_,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=x,S.numPointShadows=w,S.numSpotShadows=y,S.numSpotMaps=b,S.numLightProbes=T,n.version=Y_++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let w=c[p];if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(w.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(w.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),r.identity(),o.copy(w.matrixWorld),o.premultiply(g),r.extractRotation(o),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(w.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Wd(s){let e=new q_(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function $_(s){let e=new WeakMap;function t(i,o=0){let r=e.get(i),a;return r===void 0?(a=new Wd(s),e.set(i,[a])):o>=r.length?(a=new Wd(s),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var dh=class extends Ln{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fh=class extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`;function J_(s,e,t){let n=new _r,i=new Be,o=new Be,r=new Dt,a=new dh({depthPacking:F0}),l=new fh,c={},h=t.maxTextureSize,u={[vi]:Lt,[Lt]:vi,[rt]:rt},d=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:K_,fragmentShader:Z_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new H(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ll;let p=this.type;this.render=function(M,T,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let E=s.getRenderTarget(),v=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(_i),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==Ii&&this.type===Ii,A=p===Ii&&this.type!==Ii;for(let k=0,V=M.length;k<V;k++){let Y=M[k],X=Y.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let U=X.getFrameExtents();if(i.multiply(U),o.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/U.x),i.x=o.x*U.x,X.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/U.y),i.y=o.y*U.y,X.mapSize.y=o.y)),X.map===null||L===!0||A===!0){let K=this.type!==Ii?{minFilter:bn,magFilter:bn}:{};X.map!==null&&X.map.dispose(),X.map=new En(i.x,i.y,K),X.map.texture.name=Y.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let W=X.getViewportCount();for(let K=0;K<W;K++){let q=X.getViewport(K);r.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),N.viewport(r),X.updateMatrices(Y,K),n=X.getFrustum(),y(T,S,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===Ii&&x(X,S),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(E,v,R)};function x(M,T){let S=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new En(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,S,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,S,f,_,null)}function w(M,T,S,E){let v=null,R=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)v=R;else if(v=S.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=v.uuid,L=T.uuid,A=c[N];A===void 0&&(A={},c[N]=A);let k=A[L];k===void 0&&(k=v.clone(),A[L]=k,T.addEventListener("dispose",b)),v=k}if(v.visible=T.visible,v.wireframe=T.wireframe,E===Ii?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,S.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=s.properties.get(v);N.light=S}return v}function y(M,T,S,E,v){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===Ii)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=e.update(M),A=M.material;if(Array.isArray(A)){let k=L.groups;for(let V=0,Y=k.length;V<Y;V++){let X=k[V],U=A[X.materialIndex];if(U&&U.visible){let W=w(M,U,E,v);M.onBeforeShadow(s,M,T,S,L,W,X),s.renderBufferDirect(S,null,L,W,M,X),M.onAfterShadow(s,M,T,S,L,W,X)}}}else if(A.visible){let k=w(M,A,E,v);M.onBeforeShadow(s,M,T,S,L,k,null),s.renderBufferDirect(S,null,L,k,M,null),M.onAfterShadow(s,M,T,S,L,k,null)}}let N=M.children;for(let L=0,A=N.length;L<A;L++)y(N[L],T,S,E,v)}function b(M){M.target.removeEventListener("dispose",b);for(let S in c){let E=c[S],v=M.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}var Q_={[Ec]:xc,[Mc]:Tc,[wc]:Sc,[mo]:bc,[xc]:Ec,[Tc]:Mc,[Sc]:wc,[bc]:mo};function ev(s,e){function t(){let G=!1,ce=new Dt,he=null,Ee=new Dt(0,0,0,0);return{setMask:function(He){he!==He&&!G&&(s.colorMask(He,He,He,He),he=He)},setLocked:function(He){G=He},setClear:function(He,oe,Oe,Ge,lt){lt===!0&&(He*=Ge,oe*=Ge,Oe*=Ge),ce.set(He,oe,Oe,Ge),Ee.equals(ce)===!1&&(s.clearColor(He,oe,Oe,Ge),Ee.copy(ce))},reset:function(){G=!1,he=null,Ee.set(-1,0,0,0)}}}function n(){let G=!1,ce=!1,he=null,Ee=null,He=null;return{setReversed:function(oe){if(ce!==oe){let Oe=e.get("EXT_clip_control");ce?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let Ge=He;He=null,this.setClear(Ge)}ce=oe},getReversed:function(){return ce},setTest:function(oe){oe?C(s.DEPTH_TEST):F(s.DEPTH_TEST)},setMask:function(oe){he!==oe&&!G&&(s.depthMask(oe),he=oe)},setFunc:function(oe){if(ce&&(oe=Q_[oe]),Ee!==oe){switch(oe){case Ec:s.depthFunc(s.NEVER);break;case xc:s.depthFunc(s.ALWAYS);break;case Mc:s.depthFunc(s.LESS);break;case mo:s.depthFunc(s.LEQUAL);break;case wc:s.depthFunc(s.EQUAL);break;case bc:s.depthFunc(s.GEQUAL);break;case Tc:s.depthFunc(s.GREATER);break;case Sc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ee=oe}},setLocked:function(oe){G=oe},setClear:function(oe){He!==oe&&(ce&&(oe=1-oe),s.clearDepth(oe),He=oe)},reset:function(){G=!1,he=null,Ee=null,He=null,ce=!1}}}function i(){let G=!1,ce=null,he=null,Ee=null,He=null,oe=null,Oe=null,Ge=null,lt=null;return{setTest:function(ot){G||(ot?C(s.STENCIL_TEST):F(s.STENCIL_TEST))},setMask:function(ot){ce!==ot&&!G&&(s.stencilMask(ot),ce=ot)},setFunc:function(ot,ht,Vt){(he!==ot||Ee!==ht||He!==Vt)&&(s.stencilFunc(ot,ht,Vt),he=ot,Ee=ht,He=Vt)},setOp:function(ot,ht,Vt){(oe!==ot||Oe!==ht||Ge!==Vt)&&(s.stencilOp(ot,ht,Vt),oe=ot,Oe=ht,Ge=Vt)},setLocked:function(ot){G=ot},setClear:function(ot){lt!==ot&&(s.clearStencil(ot),lt=ot)},reset:function(){G=!1,ce=null,he=null,Ee=null,He=null,oe=null,Oe=null,Ge=null,lt=null}}}let o=new t,r=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,w=null,y=null,b=null,M=null,T=new ee(0,0,0),S=0,E=!1,v=null,R=null,N=null,L=null,A=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Y>=2);let U=null,W={},K=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),re=new Dt().fromArray(K),Z=new Dt().fromArray(q);function ge(G,ce,he,Ee){let He=new Uint8Array(4),oe=s.createTexture();s.bindTexture(G,oe),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<he;Oe++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,Ee,0,s.RGBA,s.UNSIGNED_BYTE,He):s.texImage2D(ce+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,He);return oe}let P={};P[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),P[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),P[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),C(s.DEPTH_TEST),r.setFunc(mo),ne(!1),$(Yu),C(s.CULL_FACE),D(_i);function C(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function F(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function j(G,ce){return u[G]!==ce?(s.bindFramebuffer(G,ce),u[G]=ce,G===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ce),G===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function ie(G,ce){let he=f,Ee=!1;if(G){he=d.get(ce),he===void 0&&(he=[],d.set(ce,he));let He=G.textures;if(he.length!==He.length||he[0]!==s.COLOR_ATTACHMENT0){for(let oe=0,Oe=He.length;oe<Oe;oe++)he[oe]=s.COLOR_ATTACHMENT0+oe;he.length=He.length,Ee=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Ee=!0);Ee&&s.drawBuffers(he)}function ye(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let J={[Rs]:s.FUNC_ADD,[y0]:s.FUNC_SUBTRACT,[_0]:s.FUNC_REVERSE_SUBTRACT};J[v0]=s.MIN,J[E0]=s.MAX;let fe={[x0]:s.ZERO,[M0]:s.ONE,[w0]:s.SRC_COLOR,[_c]:s.SRC_ALPHA,[C0]:s.SRC_ALPHA_SATURATE,[R0]:s.DST_COLOR,[T0]:s.DST_ALPHA,[b0]:s.ONE_MINUS_SRC_COLOR,[vc]:s.ONE_MINUS_SRC_ALPHA,[A0]:s.ONE_MINUS_DST_COLOR,[S0]:s.ONE_MINUS_DST_ALPHA,[P0]:s.CONSTANT_COLOR,[I0]:s.ONE_MINUS_CONSTANT_COLOR,[D0]:s.CONSTANT_ALPHA,[L0]:s.ONE_MINUS_CONSTANT_ALPHA};function D(G,ce,he,Ee,He,oe,Oe,Ge,lt,ot){if(G===_i){_===!0&&(F(s.BLEND),_=!1);return}if(_===!1&&(C(s.BLEND),_=!0),G!==g0){if(G!==g||ot!==E){if((p!==Rs||y!==Rs)&&(s.blendEquation(s.FUNC_ADD),p=Rs,y=Rs),ot)switch(G){case co:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dt:s.blendFunc(s.ONE,s.ONE);break;case ju:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case co:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ju:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,w=null,b=null,M=null,T.set(0,0,0),S=0,g=G,E=ot}return}He=He||ce,oe=oe||he,Oe=Oe||Ee,(ce!==p||He!==y)&&(s.blendEquationSeparate(J[ce],J[He]),p=ce,y=He),(he!==x||Ee!==w||oe!==b||Oe!==M)&&(s.blendFuncSeparate(fe[he],fe[Ee],fe[oe],fe[Oe]),x=he,w=Ee,b=oe,M=Oe),(Ge.equals(T)===!1||lt!==S)&&(s.blendColor(Ge.r,Ge.g,Ge.b,lt),T.copy(Ge),S=lt),g=G,E=!1}function le(G,ce){G.side===rt?F(s.CULL_FACE):C(s.CULL_FACE);let he=G.side===Lt;ce&&(he=!he),ne(he),G.blending===co&&G.transparent===!1?D(_i):D(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),o.setMask(G.colorWrite);let Ee=G.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),we(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?C(s.SAMPLE_ALPHA_TO_COVERAGE):F(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(G){v!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),v=G)}function $(G){G!==p0?(C(s.CULL_FACE),G!==R&&(G===Yu?s.cullFace(s.BACK):G===m0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):F(s.CULL_FACE),R=G}function me(G){G!==N&&(V&&s.lineWidth(G),N=G)}function we(G,ce,he){G?(C(s.POLYGON_OFFSET_FILL),(L!==ce||A!==he)&&(s.polygonOffset(ce,he),L=ce,A=he)):F(s.POLYGON_OFFSET_FILL)}function Ie(G){G?C(s.SCISSOR_TEST):F(s.SCISSOR_TEST)}function I(G){G===void 0&&(G=s.TEXTURE0+k-1),U!==G&&(s.activeTexture(G),U=G)}function B(G,ce,he){he===void 0&&(U===null?he=s.TEXTURE0+k-1:he=U);let Ee=W[he];Ee===void 0&&(Ee={type:void 0,texture:void 0},W[he]=Ee),(Ee.type!==G||Ee.texture!==ce)&&(U!==he&&(s.activeTexture(he),U=he),s.bindTexture(G,ce||P[G]),Ee.type=G,Ee.texture=ce)}function pe(){let G=W[U];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function _e(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pe(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(G){re.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),re.copy(G))}function Ne(G){Z.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),Z.copy(G))}function ke(G,ce){let he=c.get(ce);he===void 0&&(he=new WeakMap,c.set(ce,he));let Ee=he.get(G);Ee===void 0&&(Ee=s.getUniformBlockIndex(ce,G.name),he.set(G,Ee))}function Me(G,ce){let Ee=c.get(ce).get(G);l.get(ce)!==Ee&&(s.uniformBlockBinding(ce,Ee,G.__bindingPointIndex),l.set(ce,Ee))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},U=null,W={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,w=null,y=null,b=null,M=null,T=new ee(0,0,0),S=0,E=!1,v=null,R=null,N=null,L=null,A=null,re.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:C,disable:F,bindFramebuffer:j,drawBuffers:ie,useProgram:ye,setBlending:D,setMaterial:le,setFlipSided:ne,setCullFace:$,setLineWidth:me,setPolygonOffset:we,setScissorTest:Ie,activeTexture:I,bindTexture:B,unbindTexture:pe,compressedTexImage2D:_e,compressedTexImage3D:Se,texImage2D:Pe,texImage3D:Ce,updateUBOMapping:ke,uniformBlockBinding:Me,texStorage2D:xe,texStorage3D:ue,texSubImage2D:ae,texSubImage3D:be,compressedTexSubImage2D:de,compressedTexSubImage3D:Q,scissor:Ue,viewport:Ne,reset:se}}function Xd(s,e,t,n){let i=tv(n);switch(t){case Tf:return s*e;case Rf:return s*e;case Af:return s*e*2;case jh:return s*e/i.components*i.byteLength;case qh:return s*e/i.components*i.byteLength;case Cf:return s*e*2/i.components*i.byteLength;case $h:return s*e*2/i.components*i.byteLength;case Sf:return s*e*3/i.components*i.byteLength;case Yn:return s*e*4/i.components*i.byteLength;case Kh:return s*e*4/i.components*i.byteLength;case wa:case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Ic:return Math.max(s,16)*Math.max(e,8)/4;case Ac:case Pc:return Math.max(s,8)*Math.max(e,8)/2;case Dc:case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ra:case $c:case Kc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pf:case Zc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Jc:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tv(s){switch(s){case Bi:case Mf:return{byteLength:1,components:1};case mr:case wf:case yn:return{byteLength:2,components:1};case Xh:case Yh:return{byteLength:2,components:4};case Cs:case Wh:case Cn:return{byteLength:4,components:1};case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function nv(s,e,t,n,i,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,B){return f?new OffscreenCanvas(I,B):gr("canvas")}function _(I,B,pe){let _e=1,Se=Ie(I);if((Se.width>pe||Se.height>pe)&&(_e=pe/Math.max(Se.width,Se.height)),_e<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ae=Math.floor(_e*Se.width),be=Math.floor(_e*Se.height);u===void 0&&(u=m(ae,be));let de=B?m(ae,be):u;return de.width=ae,de.height=be,de.getContext("2d").drawImage(I,0,0,ae,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ae+"x"+be+")."),de}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(I,B,pe,_e,Se=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=B;if(B===s.RED&&(pe===s.FLOAT&&(ae=s.R32F),pe===s.HALF_FLOAT&&(ae=s.R16F),pe===s.UNSIGNED_BYTE&&(ae=s.R8)),B===s.RED_INTEGER&&(pe===s.UNSIGNED_BYTE&&(ae=s.R8UI),pe===s.UNSIGNED_SHORT&&(ae=s.R16UI),pe===s.UNSIGNED_INT&&(ae=s.R32UI),pe===s.BYTE&&(ae=s.R8I),pe===s.SHORT&&(ae=s.R16I),pe===s.INT&&(ae=s.R32I)),B===s.RG&&(pe===s.FLOAT&&(ae=s.RG32F),pe===s.HALF_FLOAT&&(ae=s.RG16F),pe===s.UNSIGNED_BYTE&&(ae=s.RG8)),B===s.RG_INTEGER&&(pe===s.UNSIGNED_BYTE&&(ae=s.RG8UI),pe===s.UNSIGNED_SHORT&&(ae=s.RG16UI),pe===s.UNSIGNED_INT&&(ae=s.RG32UI),pe===s.BYTE&&(ae=s.RG8I),pe===s.SHORT&&(ae=s.RG16I),pe===s.INT&&(ae=s.RG32I)),B===s.RGB_INTEGER&&(pe===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),pe===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),pe===s.UNSIGNED_INT&&(ae=s.RGB32UI),pe===s.BYTE&&(ae=s.RGB8I),pe===s.SHORT&&(ae=s.RGB16I),pe===s.INT&&(ae=s.RGB32I)),B===s.RGBA_INTEGER&&(pe===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),pe===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),pe===s.UNSIGNED_INT&&(ae=s.RGBA32UI),pe===s.BYTE&&(ae=s.RGBA8I),pe===s.SHORT&&(ae=s.RGBA16I),pe===s.INT&&(ae=s.RGBA32I)),B===s.RGB&&pe===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),B===s.RGBA){let be=Se?ul:Mt.getTransfer(_e);pe===s.FLOAT&&(ae=s.RGBA32F),pe===s.HALF_FLOAT&&(ae=s.RGBA16F),pe===s.UNSIGNED_BYTE&&(ae=be===kt?s.SRGB8_ALPHA8:s.RGBA8),pe===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),pe===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function y(I,B){let pe;return I?B===null||B===Cs||B===_o?pe=s.DEPTH24_STENCIL8:B===Cn?pe=s.DEPTH32F_STENCIL8:B===mr&&(pe=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Cs||B===_o?pe=s.DEPTH_COMPONENT24:B===Cn?pe=s.DEPTH_COMPONENT32F:B===mr&&(pe=s.DEPTH_COMPONENT16),pe}function b(I,B){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==bn&&I.minFilter!==Jt?Math.log2(Math.max(B.width,B.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?B.mipmaps.length:1}function M(I){let B=I.target;B.removeEventListener("dispose",M),S(B),B.isVideoTexture&&h.delete(B)}function T(I){let B=I.target;B.removeEventListener("dispose",T),v(B)}function S(I){let B=n.get(I);if(B.__webglInit===void 0)return;let pe=I.source,_e=d.get(pe);if(_e){let Se=_e[B.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&E(I),Object.keys(_e).length===0&&d.delete(pe)}n.remove(I)}function E(I){let B=n.get(I);s.deleteTexture(B.__webglTexture);let pe=I.source,_e=d.get(pe);delete _e[B.__cacheKey],r.memory.textures--}function v(I){let B=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(B.__webglFramebuffer[_e]))for(let Se=0;Se<B.__webglFramebuffer[_e].length;Se++)s.deleteFramebuffer(B.__webglFramebuffer[_e][Se]);else s.deleteFramebuffer(B.__webglFramebuffer[_e]);B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer[_e])}else{if(Array.isArray(B.__webglFramebuffer))for(let _e=0;_e<B.__webglFramebuffer.length;_e++)s.deleteFramebuffer(B.__webglFramebuffer[_e]);else s.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&s.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let _e=0;_e<B.__webglColorRenderbuffer.length;_e++)B.__webglColorRenderbuffer[_e]&&s.deleteRenderbuffer(B.__webglColorRenderbuffer[_e]);B.__webglDepthRenderbuffer&&s.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let pe=I.textures;for(let _e=0,Se=pe.length;_e<Se;_e++){let ae=n.get(pe[_e]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),r.memory.textures--),n.remove(pe[_e])}n.remove(I)}let R=0;function N(){R=0}function L(){let I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function A(I){let B=[];return B.push(I.wrapS),B.push(I.wrapT),B.push(I.wrapR||0),B.push(I.magFilter),B.push(I.minFilter),B.push(I.anisotropy),B.push(I.internalFormat),B.push(I.format),B.push(I.type),B.push(I.generateMipmaps),B.push(I.premultiplyAlpha),B.push(I.flipY),B.push(I.unpackAlignment),B.push(I.colorSpace),B.join()}function k(I,B){let pe=n.get(I);if(I.isVideoTexture&&me(I),I.isRenderTargetTexture===!1&&I.version>0&&pe.__version!==I.version){let _e=I.image;if(_e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(pe,I,B);return}}t.bindTexture(s.TEXTURE_2D,pe.__webglTexture,s.TEXTURE0+B)}function V(I,B){let pe=n.get(I);if(I.version>0&&pe.__version!==I.version){Z(pe,I,B);return}t.bindTexture(s.TEXTURE_2D_ARRAY,pe.__webglTexture,s.TEXTURE0+B)}function Y(I,B){let pe=n.get(I);if(I.version>0&&pe.__version!==I.version){Z(pe,I,B);return}t.bindTexture(s.TEXTURE_3D,pe.__webglTexture,s.TEXTURE0+B)}function X(I,B){let pe=n.get(I);if(I.version>0&&pe.__version!==I.version){ge(pe,I,B);return}t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture,s.TEXTURE0+B)}let U={[Ei]:s.REPEAT,[li]:s.CLAMP_TO_EDGE,[pr]:s.MIRRORED_REPEAT},W={[bn]:s.NEAREST,[Vh]:s.NEAREST_MIPMAP_NEAREST,[ro]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[ar]:s.LINEAR_MIPMAP_NEAREST,[ci]:s.LINEAR_MIPMAP_LINEAR},K={[G0]:s.NEVER,[q0]:s.ALWAYS,[V0]:s.LESS,[Lf]:s.LEQUAL,[W0]:s.EQUAL,[j0]:s.GEQUAL,[X0]:s.GREATER,[Y0]:s.NOTEQUAL};function q(I,B){if(B.type===Cn&&e.has("OES_texture_float_linear")===!1&&(B.magFilter===Jt||B.magFilter===ar||B.magFilter===ro||B.magFilter===ci||B.minFilter===Jt||B.minFilter===ar||B.minFilter===ro||B.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,U[B.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,U[B.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,U[B.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,W[B.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,W[B.minFilter]),B.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,K[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===bn||B.minFilter!==ro&&B.minFilter!==ci||B.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,i.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function re(I,B){let pe=!1;I.__webglInit===void 0&&(I.__webglInit=!0,B.addEventListener("dispose",M));let _e=B.source,Se=d.get(_e);Se===void 0&&(Se={},d.set(_e,Se));let ae=A(B);if(ae!==I.__cacheKey){Se[ae]===void 0&&(Se[ae]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,pe=!0),Se[ae].usedTimes++;let be=Se[I.__cacheKey];be!==void 0&&(Se[I.__cacheKey].usedTimes--,be.usedTimes===0&&E(B)),I.__cacheKey=ae,I.__webglTexture=Se[ae].texture}return pe}function Z(I,B,pe){let _e=s.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(_e=s.TEXTURE_2D_ARRAY),B.isData3DTexture&&(_e=s.TEXTURE_3D);let Se=re(I,B),ae=B.source;t.bindTexture(_e,I.__webglTexture,s.TEXTURE0+pe);let be=n.get(ae);if(ae.version!==be.__version||Se===!0){t.activeTexture(s.TEXTURE0+pe);let de=Mt.getPrimaries(Mt.workingColorSpace),Q=B.colorSpace===is?null:Mt.getPrimaries(B.colorSpace),xe=B.colorSpace===is||de===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,B.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,B.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ue=_(B.image,!1,i.maxTextureSize);ue=we(B,ue);let Pe=o.convert(B.format,B.colorSpace),Ce=o.convert(B.type),Ue=w(B.internalFormat,Pe,Ce,B.colorSpace,B.isVideoTexture);q(_e,B);let Ne,ke=B.mipmaps,Me=B.isVideoTexture!==!0,se=be.__version===void 0||Se===!0,G=ae.dataReady,ce=b(B,ue);if(B.isDepthTexture)Ue=y(B.format===vo,B.type),se&&(Me?t.texStorage2D(s.TEXTURE_2D,1,Ue,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,Ue,ue.width,ue.height,0,Pe,Ce,null));else if(B.isDataTexture)if(ke.length>0){Me&&se&&t.texStorage2D(s.TEXTURE_2D,ce,Ue,ke[0].width,ke[0].height);for(let he=0,Ee=ke.length;he<Ee;he++)Ne=ke[he],Me?G&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Ne.width,Ne.height,Pe,Ce,Ne.data):t.texImage2D(s.TEXTURE_2D,he,Ue,Ne.width,Ne.height,0,Pe,Ce,Ne.data);B.generateMipmaps=!1}else Me?(se&&t.texStorage2D(s.TEXTURE_2D,ce,Ue,ue.width,ue.height),G&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue.width,ue.height,Pe,Ce,ue.data)):t.texImage2D(s.TEXTURE_2D,0,Ue,ue.width,ue.height,0,Pe,Ce,ue.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){Me&&se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Ue,ke[0].width,ke[0].height,ue.depth);for(let he=0,Ee=ke.length;he<Ee;he++)if(Ne=ke[he],B.format!==Yn)if(Pe!==null)if(Me){if(G)if(B.layerUpdates.size>0){let He=Xd(Ne.width,Ne.height,B.format,B.type);for(let oe of B.layerUpdates){let Oe=Ne.data.subarray(oe*He/Ne.data.BYTES_PER_ELEMENT,(oe+1)*He/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,oe,Ne.width,Ne.height,1,Pe,Oe)}B.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Ne.width,Ne.height,ue.depth,Pe,Ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,Ue,Ne.width,Ne.height,ue.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?G&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Ne.width,Ne.height,ue.depth,Pe,Ce,Ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,Ue,Ne.width,Ne.height,ue.depth,0,Pe,Ce,Ne.data)}else{Me&&se&&t.texStorage2D(s.TEXTURE_2D,ce,Ue,ke[0].width,ke[0].height);for(let he=0,Ee=ke.length;he<Ee;he++)Ne=ke[he],B.format!==Yn?Pe!==null?Me?G&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,Ne.width,Ne.height,Pe,Ne.data):t.compressedTexImage2D(s.TEXTURE_2D,he,Ue,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?G&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Ne.width,Ne.height,Pe,Ce,Ne.data):t.texImage2D(s.TEXTURE_2D,he,Ue,Ne.width,Ne.height,0,Pe,Ce,Ne.data)}else if(B.isDataArrayTexture)if(Me){if(se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Ue,ue.width,ue.height,ue.depth),G)if(B.layerUpdates.size>0){let he=Xd(ue.width,ue.height,B.format,B.type);for(let Ee of B.layerUpdates){let He=ue.data.subarray(Ee*he/ue.data.BYTES_PER_ELEMENT,(Ee+1)*he/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ee,ue.width,ue.height,1,Pe,Ce,He)}B.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Pe,Ce,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,ue.width,ue.height,ue.depth,0,Pe,Ce,ue.data);else if(B.isData3DTexture)Me?(se&&t.texStorage3D(s.TEXTURE_3D,ce,Ue,ue.width,ue.height,ue.depth),G&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Pe,Ce,ue.data)):t.texImage3D(s.TEXTURE_3D,0,Ue,ue.width,ue.height,ue.depth,0,Pe,Ce,ue.data);else if(B.isFramebufferTexture){if(se)if(Me)t.texStorage2D(s.TEXTURE_2D,ce,Ue,ue.width,ue.height);else{let he=ue.width,Ee=ue.height;for(let He=0;He<ce;He++)t.texImage2D(s.TEXTURE_2D,He,Ue,he,Ee,0,Pe,Ce,null),he>>=1,Ee>>=1}}else if(ke.length>0){if(Me&&se){let he=Ie(ke[0]);t.texStorage2D(s.TEXTURE_2D,ce,Ue,he.width,he.height)}for(let he=0,Ee=ke.length;he<Ee;he++)Ne=ke[he],Me?G&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Pe,Ce,Ne):t.texImage2D(s.TEXTURE_2D,he,Ue,Pe,Ce,Ne);B.generateMipmaps=!1}else if(Me){if(se){let he=Ie(ue);t.texStorage2D(s.TEXTURE_2D,ce,Ue,he.width,he.height)}G&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,Ce,ue)}else t.texImage2D(s.TEXTURE_2D,0,Ue,Pe,Ce,ue);g(B)&&p(_e),be.__version=ae.version,B.onUpdate&&B.onUpdate(B)}I.__version=B.version}function ge(I,B,pe){if(B.image.length!==6)return;let _e=re(I,B),Se=B.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+pe);let ae=n.get(Se);if(Se.version!==ae.__version||_e===!0){t.activeTexture(s.TEXTURE0+pe);let be=Mt.getPrimaries(Mt.workingColorSpace),de=B.colorSpace===is?null:Mt.getPrimaries(B.colorSpace),Q=B.colorSpace===is||be===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,B.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,B.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let xe=B.isCompressedTexture||B.image[0].isCompressedTexture,ue=B.image[0]&&B.image[0].isDataTexture,Pe=[];for(let Ee=0;Ee<6;Ee++)!xe&&!ue?Pe[Ee]=_(B.image[Ee],!0,i.maxCubemapSize):Pe[Ee]=ue?B.image[Ee].image:B.image[Ee],Pe[Ee]=we(B,Pe[Ee]);let Ce=Pe[0],Ue=o.convert(B.format,B.colorSpace),Ne=o.convert(B.type),ke=w(B.internalFormat,Ue,Ne,B.colorSpace),Me=B.isVideoTexture!==!0,se=ae.__version===void 0||_e===!0,G=Se.dataReady,ce=b(B,Ce);q(s.TEXTURE_CUBE_MAP,B);let he;if(xe){Me&&se&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,ke,Ce.width,Ce.height);for(let Ee=0;Ee<6;Ee++){he=Pe[Ee].mipmaps;for(let He=0;He<he.length;He++){let oe=he[He];B.format!==Yn?Ue!==null?Me?G&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He,0,0,oe.width,oe.height,Ue,oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He,ke,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He,0,0,oe.width,oe.height,Ue,Ne,oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He,ke,oe.width,oe.height,0,Ue,Ne,oe.data)}}}else{if(he=B.mipmaps,Me&&se){he.length>0&&ce++;let Ee=Ie(Pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,ke,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(ue){Me?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Pe[Ee].width,Pe[Ee].height,Ue,Ne,Pe[Ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ke,Pe[Ee].width,Pe[Ee].height,0,Ue,Ne,Pe[Ee].data);for(let He=0;He<he.length;He++){let Oe=he[He].image[Ee].image;Me?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He+1,0,0,Oe.width,Oe.height,Ue,Ne,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He+1,ke,Oe.width,Oe.height,0,Ue,Ne,Oe.data)}}else{Me?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Ue,Ne,Pe[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ke,Ue,Ne,Pe[Ee]);for(let He=0;He<he.length;He++){let oe=he[He];Me?G&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He+1,0,0,Ue,Ne,oe.image[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He+1,ke,Ue,Ne,oe.image[Ee])}}}g(B)&&p(s.TEXTURE_CUBE_MAP),ae.__version=Se.version,B.onUpdate&&B.onUpdate(B)}I.__version=B.version}function P(I,B,pe,_e,Se,ae){let be=o.convert(pe.format,pe.colorSpace),de=o.convert(pe.type),Q=w(pe.internalFormat,be,de,pe.colorSpace),xe=n.get(B),ue=n.get(pe);if(ue.__renderTarget=B,!xe.__hasExternalTextures){let Pe=Math.max(1,B.width>>ae),Ce=Math.max(1,B.height>>ae);Se===s.TEXTURE_3D||Se===s.TEXTURE_2D_ARRAY?t.texImage3D(Se,ae,Q,Pe,Ce,B.depth,0,be,de,null):t.texImage2D(Se,ae,Q,Pe,Ce,0,be,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),$(B)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,Se,ue.__webglTexture,0,ne(B)):(Se===s.TEXTURE_2D||Se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_e,Se,ue.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function C(I,B,pe){if(s.bindRenderbuffer(s.RENDERBUFFER,I),B.depthBuffer){let _e=B.depthTexture,Se=_e&&_e.isDepthTexture?_e.type:null,ae=y(B.stencilBuffer,Se),be=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=ne(B);$(B)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,ae,B.width,B.height):pe?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,ae,B.width,B.height):s.renderbufferStorage(s.RENDERBUFFER,ae,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,I)}else{let _e=B.textures;for(let Se=0;Se<_e.length;Se++){let ae=_e[Se],be=o.convert(ae.format,ae.colorSpace),de=o.convert(ae.type),Q=w(ae.internalFormat,be,de,ae.colorSpace),xe=ne(B);pe&&$(B)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,Q,B.width,B.height):$(B)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe,Q,B.width,B.height):s.renderbufferStorage(s.RENDERBUFFER,Q,B.width,B.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function F(I,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _e=n.get(B.depthTexture);_e.__renderTarget=B,(!_e.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)&&(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),k(B.depthTexture,0);let Se=_e.__webglTexture,ae=ne(B);if(B.depthTexture.format===ho)$(B)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0);else if(B.depthTexture.format===vo)$(B)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function j(I){let B=n.get(I),pe=I.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==I.depthTexture){let _e=I.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),_e){let Se=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,_e.removeEventListener("dispose",Se)};_e.addEventListener("dispose",Se),B.__depthDisposeCallback=Se}B.__boundDepthTexture=_e}if(I.depthTexture&&!B.__autoAllocateDepthBuffer){if(pe)throw new Error("target.depthTexture not supported in Cube render targets");F(B.__webglFramebuffer,I)}else if(pe){B.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer[_e]),B.__webglDepthbuffer[_e]===void 0)B.__webglDepthbuffer[_e]=s.createRenderbuffer(),C(B.__webglDepthbuffer[_e],I,!1);else{let Se=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=B.__webglDepthbuffer[_e];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=s.createRenderbuffer(),C(B.__webglDepthbuffer,I,!1);else{let _e=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=B.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,Se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(I,B,pe){let _e=n.get(I);B!==void 0&&P(_e.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),pe!==void 0&&j(I)}function ye(I){let B=I.texture,pe=n.get(I),_e=n.get(B);I.addEventListener("dispose",T);let Se=I.textures,ae=I.isWebGLCubeRenderTarget===!0,be=Se.length>1;if(be||(_e.__webglTexture===void 0&&(_e.__webglTexture=s.createTexture()),_e.__version=B.version,r.memory.textures++),ae){pe.__webglFramebuffer=[];for(let de=0;de<6;de++)if(B.mipmaps&&B.mipmaps.length>0){pe.__webglFramebuffer[de]=[];for(let Q=0;Q<B.mipmaps.length;Q++)pe.__webglFramebuffer[de][Q]=s.createFramebuffer()}else pe.__webglFramebuffer[de]=s.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){pe.__webglFramebuffer=[];for(let de=0;de<B.mipmaps.length;de++)pe.__webglFramebuffer[de]=s.createFramebuffer()}else pe.__webglFramebuffer=s.createFramebuffer();if(be)for(let de=0,Q=Se.length;de<Q;de++){let xe=n.get(Se[de]);xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture(),r.memory.textures++)}if(I.samples>0&&$(I)===!1){pe.__webglMultisampledFramebuffer=s.createFramebuffer(),pe.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer);for(let de=0;de<Se.length;de++){let Q=Se[de];pe.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let xe=o.convert(Q.format,Q.colorSpace),ue=o.convert(Q.type),Pe=w(Q.internalFormat,xe,ue,Q.colorSpace,I.isXRRenderTarget===!0),Ce=ne(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,Pe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,pe.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(pe.__webglDepthRenderbuffer=s.createRenderbuffer(),C(pe.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,_e.__webglTexture),q(s.TEXTURE_CUBE_MAP,B);for(let de=0;de<6;de++)if(B.mipmaps&&B.mipmaps.length>0)for(let Q=0;Q<B.mipmaps.length;Q++)P(pe.__webglFramebuffer[de][Q],I,B,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Q);else P(pe.__webglFramebuffer[de],I,B,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(B)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let de=0,Q=Se.length;de<Q;de++){let xe=Se[de],ue=n.get(xe);t.bindTexture(s.TEXTURE_2D,ue.__webglTexture),q(s.TEXTURE_2D,xe),P(pe.__webglFramebuffer,I,xe,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),g(xe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,_e.__webglTexture),q(de,B),B.mipmaps&&B.mipmaps.length>0)for(let Q=0;Q<B.mipmaps.length;Q++)P(pe.__webglFramebuffer[Q],I,B,s.COLOR_ATTACHMENT0,de,Q);else P(pe.__webglFramebuffer,I,B,s.COLOR_ATTACHMENT0,de,0);g(B)&&p(de),t.unbindTexture()}I.depthBuffer&&j(I)}function J(I){let B=I.textures;for(let pe=0,_e=B.length;pe<_e;pe++){let Se=B[pe];if(g(Se)){let ae=x(I),be=n.get(Se).__webglTexture;t.bindTexture(ae,be),p(ae),t.unbindTexture()}}}let fe=[],D=[];function le(I){if(I.samples>0){if($(I)===!1){let B=I.textures,pe=I.width,_e=I.height,Se=s.COLOR_BUFFER_BIT,ae=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(I),de=B.length>1;if(de)for(let Q=0;Q<B.length;Q++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Q=0;Q<B.length;Q++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Se|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Se|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[Q]);let xe=n.get(B[Q]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xe,0)}s.blitFramebuffer(0,0,pe,_e,0,0,pe,_e,Se,s.NEAREST),l===!0&&(fe.length=0,D.length=0,fe.push(s.COLOR_ATTACHMENT0+Q),I.depthBuffer&&I.resolveDepthBuffer===!1&&(fe.push(ae),D.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Q=0;Q<B.length;Q++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,be.__webglColorRenderbuffer[Q]);let xe=n.get(B[Q]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let B=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[B])}}}function ne(I){return Math.min(i.maxSamples,I.samples)}function $(I){let B=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function me(I){let B=r.render.frame;h.get(I)!==B&&(h.set(I,B),I.update())}function we(I,B){let pe=I.colorSpace,_e=I.format,Se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||pe!==_n&&pe!==is&&(Mt.getTransfer(pe)===kt?(_e!==Yn||Se!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",pe)),B}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=X,this.rebindTextures=ie,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=P,this.useMultisampledRTT=$}function iv(s,e){function t(n,i=is){let o,r=Mt.getTransfer(i);if(n===Bi)return s.UNSIGNED_BYTE;if(n===Xh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return s.BYTE;if(n===wf)return s.SHORT;if(n===mr)return s.UNSIGNED_SHORT;if(n===Wh)return s.INT;if(n===Cs)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===yn)return s.HALF_FLOAT;if(n===Tf)return s.ALPHA;if(n===Sf)return s.RGB;if(n===Yn)return s.RGBA;if(n===Rf)return s.LUMINANCE;if(n===Af)return s.LUMINANCE_ALPHA;if(n===ho)return s.DEPTH_COMPONENT;if(n===vo)return s.DEPTH_STENCIL;if(n===jh)return s.RED;if(n===qh)return s.RED_INTEGER;if(n===Cf)return s.RG;if(n===$h)return s.RG_INTEGER;if(n===Kh)return s.RGBA_INTEGER;if(n===wa||n===ba||n===Ta||n===Sa)if(r===kt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Cc||n===Pc||n===Ic)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ac)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Lc||n===Hc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Dc||n===Lc)return r===kt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Hc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Bc||n===kc||n===Oc||n===Uc||n===Fc||n===zc||n===Gc||n===Vc||n===Wc||n===Xc||n===Yc||n===jc||n===qc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Nc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===$c||n===Kc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Ra)return r===kt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pf||n===Zc||n===Jc||n===Qc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ra)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_o?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ph=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},De=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new gn,o=e.properties.get(i);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ft({vertexShader:ov,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new Et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends ki{constructor(e,t){super();let n=this,i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=new mh,g=t.getContextAttributes(),p=null,x=null,w=[],y=[],b=new Be,M=null,T=new cn;T.viewport=new Dt;let S=new cn;S.viewport=new Dt;let E=[T,S],v=new ph,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=w[Z];return ge===void 0&&(ge=new cr,w[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=w[Z];return ge===void 0&&(ge=new cr,w[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=w[Z];return ge===void 0&&(ge=new cr,w[Z]=ge),ge.getHandSpace()};function L(Z){let ge=y.indexOf(Z.inputSource);if(ge===-1)return;let P=w[ge];P!==void 0&&(P.update(Z.inputSource,Z.frame,c||r),P.dispatchEvent({type:Z.type,data:Z.inputSource}))}function A(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",A),i.removeEventListener("inputsourceschange",k);for(let Z=0;Z<w.length;Z++){let ge=y[Z];ge!==null&&(y[Z]=null,w[Z].disconnect(ge))}R=null,N=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,x=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",A),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0){let ge={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,t,ge),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new En(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ge=null,P=null,C=null;g.depth&&(C=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=g.stencil?vo:ho,P=g.stencil?_o:Cs);let F={colorFormat:t.RGBA8,depthFormat:C,scaleFactor:o};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(F),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new En(d.textureWidth,d.textureHeight,{format:Yn,type:Bi,depthTexture:new Na(d.textureWidth,d.textureHeight,P,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(Z){for(let ge=0;ge<Z.removed.length;ge++){let P=Z.removed[ge],C=y.indexOf(P);C>=0&&(y[C]=null,w[C].disconnect(P))}for(let ge=0;ge<Z.added.length;ge++){let P=Z.added[ge],C=y.indexOf(P);if(C===-1){for(let j=0;j<w.length;j++)if(j>=y.length){y.push(P),C=j;break}else if(y[j]===null){y[j]=P,C=j;break}if(C===-1)break}let F=w[C];F&&F.connect(P)}}let V=new z,Y=new z;function X(Z,ge,P){V.setFromMatrixPosition(ge.matrixWorld),Y.setFromMatrixPosition(P.matrixWorld);let C=V.distanceTo(Y),F=ge.projectionMatrix.elements,j=P.projectionMatrix.elements,ie=F[14]/(F[10]-1),ye=F[14]/(F[10]+1),J=(F[9]+1)/F[5],fe=(F[9]-1)/F[5],D=(F[8]-1)/F[0],le=(j[8]+1)/j[0],ne=ie*D,$=ie*le,me=C/(-D+le),we=me*-D;if(ge.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(we),Z.translateZ(me),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),F[10]===-1)Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let Ie=ie+me,I=ye+me,B=ne-we,pe=$+(C-we),_e=J*ye/I*Ie,Se=fe*ye/I*Ie;Z.projectionMatrix.makePerspective(B,pe,_e,Se,Ie,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function U(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ge=Z.near,P=Z.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(P=_.depthFar)),v.near=S.near=T.near=ge,v.far=S.far=T.far=P,(R!==v.near||N!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,N=v.far),T.layers.mask=Z.layers.mask|2,S.layers.mask=Z.layers.mask|4,v.layers.mask=T.layers.mask|S.layers.mask;let C=Z.parent,F=v.cameras;U(v,C);for(let j=0;j<F.length;j++)U(F[j],C);F.length===2?X(v,T,S):v.projectionMatrix.copy(T.projectionMatrix),W(Z,v,C)};function W(Z,ge,P){P===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(P.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Mo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let K=null;function q(Z,ge){if(h=ge.getViewerPose(c||r),m=ge,h!==null){let P=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let C=!1;P.length!==v.cameras.length&&(v.cameras.length=0,C=!0);for(let j=0;j<P.length;j++){let ie=P[j],ye=null;if(f!==null)ye=f.getViewport(ie);else{let fe=u.getViewSubImage(d,ie);ye=fe.viewport,j===0&&(e.setRenderTargetTextures(x,fe.colorTexture,d.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(x))}let J=E[j];J===void 0&&(J=new cn,J.layers.enable(j),J.viewport=new Dt,E[j]=J),J.matrix.fromArray(ie.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ie.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ye.x,ye.y,ye.width,ye.height),j===0&&(v.matrix.copy(J.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),C===!0&&v.cameras.push(J)}let F=i.enabledFeatures;if(F&&F.includes("depth-sensing")){let j=u.getDepthInformation(P[0]);j&&j.isValid&&j.texture&&_.init(e,j,i.renderState)}}for(let P=0;P<w.length;P++){let C=y[P],F=w[P];C!==null&&F!==void 0&&F.update(C,ge,c||r)}K&&K(Z,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),m=null}let re=new kf;re.setAnimationLoop(q),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},Ts=new Tn,av=new at;function lv(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Bf(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),u(g,p)):p.isMeshPhongMaterial?(o(g,p),h(g,p)):p.isMeshStandardMaterial?(o(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),_(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Lt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Lt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),w=x.envMap,y=x.envMapRotation;w&&(g.envMap.value=w,Ts.copy(y),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Ts)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function cv(s,e,t,n){let i={},o={},r=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,w){let y=w.program;n.uniformBlockBinding(x,y)}function c(x,w){let y=i[x.id];y===void 0&&(m(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",g));let b=w.program;n.updateUBOMapping(x,b);let M=e.render.frame;o[x.id]!==M&&(d(x),o[x.id]=M)}function h(x){let w=u();x.__bindingPointIndex=w;let y=s.createBuffer(),b=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,y),y}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let w=i[x.id],y=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let M=0,T=y.length;M<T;M++){let S=Array.isArray(y[M])?y[M]:[y[M]];for(let E=0,v=S.length;E<v;E++){let R=S[E];if(f(R,M,E,b)===!0){let N=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],A=0;for(let k=0;k<L.length;k++){let V=L[k],Y=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+A,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,A),A+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,w,y,b){let M=x.value,T=w+"_"+y;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let S=b[T];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return b[T]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function m(x){let w=x.uniforms,y=0,b=16;for(let T=0,S=w.length;T<S;T++){let E=Array.isArray(w[T])?w[T]:[w[T]];for(let v=0,R=E.length;v<R;v++){let N=E[v],L=Array.isArray(N.value)?N.value:[N.value];for(let A=0,k=L.length;A<k;A++){let V=L[A],Y=_(V),X=y%b,U=X%Y.boundary,W=X+U;y+=U,W!==0&&b-W<Y.storage&&(y+=b-W),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=Y.storage}}}let M=y%b;return M>0&&(y+=b-M),x.__size=y,x.__cache={},this}function _(x){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function g(x){let w=x.target;w.removeEventListener("dispose",g);let y=r.indexOf(w.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete o[w.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);r=[],i={},o={}}return{bind:l,update:c,dispose:p}}var Ba=class{constructor(e={}){let{canvas:t=um(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,x=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=os,this.toneMappingExposure=1;let y=this,b=!1,M=0,T=0,S=null,E=-1,v=null,R=new Dt,N=new Dt,L=null,A=new ee(0),k=0,V=t.width,Y=t.height,X=1,U=null,W=null,K=new Dt(0,0,V,Y),q=new Dt(0,0,V,Y),re=!1,Z=new _r,ge=!1,P=!1,C=new at,F=new at,j=new z,ie=new Dt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function fe(){return S===null?X:1}let D=n;function le(O,te){return t.getContext(O,te)}try{let O={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bh}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",oe,!1),D===null){let te="webgl2";if(D=le(te,O),D===null)throw le(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let ne,$,me,we,Ie,I,B,pe,_e,Se,ae,be,de,Q,xe,ue,Pe,Ce,Ue,Ne,ke,Me,se,G;function ce(){ne=new Ty(D),ne.init(),Me=new iv(D,ne),$=new vy(D,ne,e,Me),me=new ev(D,ne),$.reverseDepthBuffer&&d&&me.buffers.depth.setReversed(!0),we=new Ay(D),Ie=new z_,I=new nv(D,ne,me,Ie,$,Me,we),B=new xy(y),pe=new by(y),_e=new Nm(D),se=new yy(D,_e),Se=new Sy(D,_e,we,se),ae=new Py(D,Se,_e,we),Ue=new Cy(D,$,I),ue=new Ey(Ie),be=new F_(y,B,pe,ne,$,se,ue),de=new lv(y,Ie),Q=new V_,xe=new $_(ne),Ce=new gy(y,B,pe,me,ae,f,l),Pe=new J_(y,ae,$),G=new cv(D,we,$,me),Ne=new _y(D,ne,we),ke=new Ry(D,ne,we),we.programs=be.programs,y.capabilities=$,y.extensions=ne,y.properties=Ie,y.renderLists=Q,y.shadowMap=Pe,y.state=me,y.info=we}ce();let he=new gh(y,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let O=ne.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=ne.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(O){O!==void 0&&(X=O,this.setSize(V,Y,!1))},this.getSize=function(O){return O.set(V,Y)},this.setSize=function(O,te,Te=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=O,Y=te,t.width=Math.floor(O*X),t.height=Math.floor(te*X),Te===!0&&(t.style.width=O+"px",t.style.height=te+"px"),this.setViewport(0,0,O,te)},this.getDrawingBufferSize=function(O){return O.set(V*X,Y*X).floor()},this.setDrawingBufferSize=function(O,te,Te){V=O,Y=te,X=Te,t.width=Math.floor(O*Te),t.height=Math.floor(te*Te),this.setViewport(0,0,O,te)},this.getCurrentViewport=function(O){return O.copy(R)},this.getViewport=function(O){return O.copy(K)},this.setViewport=function(O,te,Te,Re){O.isVector4?K.set(O.x,O.y,O.z,O.w):K.set(O,te,Te,Re),me.viewport(R.copy(K).multiplyScalar(X).round())},this.getScissor=function(O){return O.copy(q)},this.setScissor=function(O,te,Te,Re){O.isVector4?q.set(O.x,O.y,O.z,O.w):q.set(O,te,Te,Re),me.scissor(N.copy(q).multiplyScalar(X).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(O){me.setScissorTest(re=O)},this.setOpaqueSort=function(O){U=O},this.setTransparentSort=function(O){W=O},this.getClearColor=function(O){return O.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(O=!0,te=!0,Te=!0){let Re=0;if(O){let ve=!1;if(S!==null){let We=S.texture.format;ve=We===Kh||We===$h||We===qh}if(ve){let We=S.texture.type,$e=We===Bi||We===Cs||We===mr||We===_o||We===Xh||We===Yh,et=Ce.getClearColor(),tt=Ce.getClearAlpha(),mt=et.r,_t=et.g,nt=et.b;$e?(m[0]=mt,m[1]=_t,m[2]=nt,m[3]=tt,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=mt,_[1]=_t,_[2]=nt,_[3]=tt,D.clearBufferiv(D.COLOR,0,_))}else Re|=D.COLOR_BUFFER_BIT}te&&(Re|=D.DEPTH_BUFFER_BIT),Te&&(Re|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Q.dispose(),xe.dispose(),Ie.dispose(),B.dispose(),pe.dispose(),ae.dispose(),se.dispose(),G.dispose(),be.dispose(),he.dispose(),he.removeEventListener("sessionstart",ln),he.removeEventListener("sessionend",Kt),pt.stop()};function Ee(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let O=we.autoReset,te=Pe.enabled,Te=Pe.autoUpdate,Re=Pe.needsUpdate,ve=Pe.type;ce(),we.autoReset=O,Pe.enabled=te,Pe.autoUpdate=Te,Pe.needsUpdate=Re,Pe.type=ve}function oe(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Oe(O){let te=O.target;te.removeEventListener("dispose",Oe),Ge(te)}function Ge(O){lt(O),Ie.remove(O)}function lt(O){let te=Ie.get(O).programs;te!==void 0&&(te.forEach(function(Te){be.releaseProgram(Te)}),O.isShaderMaterial&&be.releaseShaderCache(O))}this.renderBufferDirect=function(O,te,Te,Re,ve,We){te===null&&(te=ye);let $e=ve.isMesh&&ve.matrixWorld.determinant()<0,et=mi(O,te,Te,Re,ve);me.setMaterial(Re,$e);let tt=Te.index,mt=1;if(Re.wireframe===!0){if(tt=Se.getWireframeAttribute(Te),tt===void 0)return;mt=2}let _t=Te.drawRange,nt=Te.attributes.position,Pt=_t.start*mt,Wt=(_t.start+_t.count)*mt;We!==null&&(Pt=Math.max(Pt,We.start*mt),Wt=Math.min(Wt,(We.start+We.count)*mt)),tt!==null?(Pt=Math.max(Pt,0),Wt=Math.min(Wt,tt.count)):nt!=null&&(Pt=Math.max(Pt,0),Wt=Math.min(Wt,nt.count));let Yt=Wt-Pt;if(Yt<0||Yt===1/0)return;se.setup(ve,Re,et,Te,tt);let Dn,Nt=Ne;if(tt!==null&&(Dn=_e.get(tt),Nt=ke,Nt.setIndex(Dn)),ve.isMesh)Re.wireframe===!0?(me.setLineWidth(Re.wireframeLinewidth*fe()),Nt.setMode(D.LINES)):Nt.setMode(D.TRIANGLES);else if(ve.isLine){let st=Re.linewidth;st===void 0&&(st=1),me.setLineWidth(st*fe()),ve.isLineSegments?Nt.setMode(D.LINES):ve.isLineLoop?Nt.setMode(D.LINE_LOOP):Nt.setMode(D.LINE_STRIP)}else ve.isPoints?Nt.setMode(D.POINTS):ve.isSprite&&Nt.setMode(D.TRIANGLES);if(ve.isBatchedMesh)if(ve._multiDrawInstances!==null)Nt.renderMultiDrawInstances(ve._multiDrawStarts,ve._multiDrawCounts,ve._multiDrawCount,ve._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ve._multiDrawStarts,ve._multiDrawCounts,ve._multiDrawCount);else{let st=ve._multiDrawStarts,bi=ve._multiDrawCounts,Bt=ve._multiDrawCount,ni=tt?_e.get(tt).bytesPerElement:1,Fs=Ie.get(Re).currentProgram.getUniforms();for(let Bn=0;Bn<Bt;Bn++)Fs.setValue(D,"_gl_DrawID",Bn),Nt.render(st[Bn]/ni,bi[Bn])}else if(ve.isInstancedMesh)Nt.renderInstances(Pt,Yt,ve.count);else if(Te.isInstancedBufferGeometry){let st=Te._maxInstanceCount!==void 0?Te._maxInstanceCount:1/0,bi=Math.min(Te.instanceCount,st);Nt.renderInstances(Pt,Yt,bi)}else Nt.render(Pt,Yt)};function ot(O,te,Te){O.transparent===!0&&O.side===rt&&O.forceSinglePass===!1?(O.side=Lt,O.needsUpdate=!0,St(O,te,Te),O.side=vi,O.needsUpdate=!0,St(O,te,Te),O.side=rt):St(O,te,Te)}this.compile=function(O,te,Te=null){Te===null&&(Te=O),p=xe.get(Te),p.init(te),w.push(p),Te.traverseVisible(function(ve){ve.isLight&&ve.layers.test(te.layers)&&(p.pushLight(ve),ve.castShadow&&p.pushShadow(ve))}),O!==Te&&O.traverseVisible(function(ve){ve.isLight&&ve.layers.test(te.layers)&&(p.pushLight(ve),ve.castShadow&&p.pushShadow(ve))}),p.setupLights();let Re=new Set;return O.traverse(function(ve){if(!(ve.isMesh||ve.isPoints||ve.isLine||ve.isSprite))return;let We=ve.material;if(We)if(Array.isArray(We))for(let $e=0;$e<We.length;$e++){let et=We[$e];ot(et,Te,ve),Re.add(et)}else ot(We,Te,ve),Re.add(We)}),w.pop(),p=null,Re},this.compileAsync=function(O,te,Te=null){let Re=this.compile(O,te,Te);return new Promise(ve=>{function We(){if(Re.forEach(function($e){Ie.get($e).currentProgram.isReady()&&Re.delete($e)}),Re.size===0){ve(O);return}setTimeout(We,10)}ne.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let ht=null;function Vt(O){ht&&ht(O)}function ln(){pt.stop()}function Kt(){pt.start()}let pt=new kf;pt.setAnimationLoop(Vt),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(O){ht=O,he.setAnimationLoop(O),O===null?pt.stop():pt.start()},he.addEventListener("sessionstart",ln),he.addEventListener("sessionend",Kt),this.render=function(O,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(te),te=he.getCamera()),O.isScene===!0&&O.onBeforeRender(y,O,te,S),p=xe.get(O,w.length),p.init(te),w.push(p),F.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Z.setFromProjectionMatrix(F),P=this.localClippingEnabled,ge=ue.init(this.clippingPlanes,P),g=Q.get(O,x.length),g.init(),x.push(g),he.enabled===!0&&he.isPresenting===!0){let We=y.xr.getDepthSensingMesh();We!==null&&ut(We,te,-1/0,y.sortObjects)}ut(O,te,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(U,W),J=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,J&&Ce.addToRenderList(g,O),this.info.render.frame++,ge===!0&&ue.beginShadows();let Te=p.state.shadowsArray;Pe.render(Te,O,te),ge===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let Re=g.opaque,ve=g.transmissive;if(p.setupLights(),te.isArrayCamera){let We=te.cameras;if(ve.length>0)for(let $e=0,et=We.length;$e<et;$e++){let tt=We[$e];Gt(Re,ve,O,tt)}J&&Ce.render(O);for(let $e=0,et=We.length;$e<et;$e++){let tt=We[$e];Ut(g,O,tt,tt.viewport)}}else ve.length>0&&Gt(Re,ve,O,te),J&&Ce.render(O),Ut(g,O,te);S!==null&&(I.updateMultisampleRenderTarget(S),I.updateRenderTargetMipmap(S)),O.isScene===!0&&O.onAfterRender(y,O,te),se.resetDefaultState(),E=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],ge===!0&&ue.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ut(O,te,Te,Re){if(O.visible===!1)return;if(O.layers.test(te.layers)){if(O.isGroup)Te=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(te);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||Z.intersectsSprite(O)){Re&&ie.setFromMatrixPosition(O.matrixWorld).applyMatrix4(F);let $e=ae.update(O),et=O.material;et.visible&&g.push(O,$e,et,Te,ie.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||Z.intersectsObject(O))){let $e=ae.update(O),et=O.material;if(Re&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),ie.copy(O.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),ie.copy($e.boundingSphere.center)),ie.applyMatrix4(O.matrixWorld).applyMatrix4(F)),Array.isArray(et)){let tt=$e.groups;for(let mt=0,_t=tt.length;mt<_t;mt++){let nt=tt[mt],Pt=et[nt.materialIndex];Pt&&Pt.visible&&g.push(O,$e,Pt,Te,ie.z,nt)}}else et.visible&&g.push(O,$e,et,Te,ie.z,null)}}let We=O.children;for(let $e=0,et=We.length;$e<et;$e++)ut(We[$e],te,Te,Re)}function Ut(O,te,Te,Re){let ve=O.opaque,We=O.transmissive,$e=O.transparent;p.setupLightsView(Te),ge===!0&&ue.setGlobalState(y.clippingPlanes,Te),Re&&me.viewport(R.copy(Re)),ve.length>0&&yt(ve,te,Te),We.length>0&&yt(We,te,Te),$e.length>0&&yt($e,te,Te),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Gt(O,te,Te,Re){if((Te.isScene===!0?Te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Re.id]===void 0&&(p.state.transmissionRenderTarget[Re.id]=new En(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?yn:Bi,minFilter:ci,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let We=p.state.transmissionRenderTarget[Re.id],$e=Re.viewport||R;We.setSize($e.z,$e.w);let et=y.getRenderTarget();y.setRenderTarget(We),y.getClearColor(A),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),J&&Ce.render(Te);let tt=y.toneMapping;y.toneMapping=os;let mt=Re.viewport;if(Re.viewport!==void 0&&(Re.viewport=void 0),p.setupLightsView(Re),ge===!0&&ue.setGlobalState(y.clippingPlanes,Re),yt(O,Te,Re),I.updateMultisampleRenderTarget(We),I.updateRenderTargetMipmap(We),ne.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let nt=0,Pt=te.length;nt<Pt;nt++){let Wt=te[nt],Yt=Wt.object,Dn=Wt.geometry,Nt=Wt.material,st=Wt.group;if(Nt.side===rt&&Yt.layers.test(Re.layers)){let bi=Nt.side;Nt.side=Lt,Nt.needsUpdate=!0,At(Yt,Te,Re,Dn,Nt,st),Nt.side=bi,Nt.needsUpdate=!0,_t=!0}}_t===!0&&(I.updateMultisampleRenderTarget(We),I.updateRenderTargetMipmap(We))}y.setRenderTarget(et),y.setClearColor(A,k),mt!==void 0&&(Re.viewport=mt),y.toneMapping=tt}function yt(O,te,Te){let Re=te.isScene===!0?te.overrideMaterial:null;for(let ve=0,We=O.length;ve<We;ve++){let $e=O[ve],et=$e.object,tt=$e.geometry,mt=Re===null?$e.material:Re,_t=$e.group;et.layers.test(Te.layers)&&At(et,te,Te,tt,mt,_t)}}function At(O,te,Te,Re,ve,We){O.onBeforeRender(y,te,Te,Re,ve,We),O.modelViewMatrix.multiplyMatrices(Te.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ve.onBeforeRender(y,te,Te,Re,O,We),ve.transparent===!0&&ve.side===rt&&ve.forceSinglePass===!1?(ve.side=Lt,ve.needsUpdate=!0,y.renderBufferDirect(Te,te,Re,ve,O,We),ve.side=vi,ve.needsUpdate=!0,y.renderBufferDirect(Te,te,Re,ve,O,We),ve.side=rt):y.renderBufferDirect(Te,te,Re,ve,O,We),O.onAfterRender(y,te,Te,Re,ve,We)}function St(O,te,Te){te.isScene!==!0&&(te=ye);let Re=Ie.get(O),ve=p.state.lights,We=p.state.shadowsArray,$e=ve.state.version,et=be.getParameters(O,ve.state,We,te,Te),tt=be.getProgramCacheKey(et),mt=Re.programs;Re.environment=O.isMeshStandardMaterial?te.environment:null,Re.fog=te.fog,Re.envMap=(O.isMeshStandardMaterial?pe:B).get(O.envMap||Re.environment),Re.envMapRotation=Re.environment!==null&&O.envMap===null?te.environmentRotation:O.envMapRotation,mt===void 0&&(O.addEventListener("dispose",Oe),mt=new Map,Re.programs=mt);let _t=mt.get(tt);if(_t!==void 0){if(Re.currentProgram===_t&&Re.lightsStateVersion===$e)return vn(O,et),_t}else et.uniforms=be.getUniforms(O),O.onBeforeCompile(et,y),_t=be.acquireProgram(et,tt),mt.set(tt,_t),Re.uniforms=et.uniforms;let nt=Re.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(nt.clippingPlanes=ue.uniform),vn(O,et),Re.needsLights=Xe(O),Re.lightsStateVersion=$e,Re.needsLights&&(nt.ambientLightColor.value=ve.state.ambient,nt.lightProbe.value=ve.state.probe,nt.directionalLights.value=ve.state.directional,nt.directionalLightShadows.value=ve.state.directionalShadow,nt.spotLights.value=ve.state.spot,nt.spotLightShadows.value=ve.state.spotShadow,nt.rectAreaLights.value=ve.state.rectArea,nt.ltc_1.value=ve.state.rectAreaLTC1,nt.ltc_2.value=ve.state.rectAreaLTC2,nt.pointLights.value=ve.state.point,nt.pointLightShadows.value=ve.state.pointShadow,nt.hemisphereLights.value=ve.state.hemi,nt.directionalShadowMap.value=ve.state.directionalShadowMap,nt.directionalShadowMatrix.value=ve.state.directionalShadowMatrix,nt.spotShadowMap.value=ve.state.spotShadowMap,nt.spotLightMatrix.value=ve.state.spotLightMatrix,nt.spotLightMap.value=ve.state.spotLightMap,nt.pointShadowMap.value=ve.state.pointShadowMap,nt.pointShadowMatrix.value=ve.state.pointShadowMatrix),Re.currentProgram=_t,Re.uniformsList=null,_t}function pn(O){if(O.uniformsList===null){let te=O.currentProgram.getUniforms();O.uniformsList=po.seqWithValue(te.seq,O.uniforms)}return O.uniformsList}function vn(O,te){let Te=Ie.get(O);Te.outputColorSpace=te.outputColorSpace,Te.batching=te.batching,Te.batchingColor=te.batchingColor,Te.instancing=te.instancing,Te.instancingColor=te.instancingColor,Te.instancingMorph=te.instancingMorph,Te.skinning=te.skinning,Te.morphTargets=te.morphTargets,Te.morphNormals=te.morphNormals,Te.morphColors=te.morphColors,Te.morphTargetsCount=te.morphTargetsCount,Te.numClippingPlanes=te.numClippingPlanes,Te.numIntersection=te.numClipIntersection,Te.vertexAlphas=te.vertexAlphas,Te.vertexTangents=te.vertexTangents,Te.toneMapping=te.toneMapping}function mi(O,te,Te,Re,ve){te.isScene!==!0&&(te=ye),I.resetTextureUnits();let We=te.fog,$e=Re.isMeshStandardMaterial?te.environment:null,et=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:_n,tt=(Re.isMeshStandardMaterial?pe:B).get(Re.envMap||$e),mt=Re.vertexColors===!0&&!!Te.attributes.color&&Te.attributes.color.itemSize===4,_t=!!Te.attributes.tangent&&(!!Re.normalMap||Re.anisotropy>0),nt=!!Te.morphAttributes.position,Pt=!!Te.morphAttributes.normal,Wt=!!Te.morphAttributes.color,Yt=os;Re.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Yt=y.toneMapping);let Dn=Te.morphAttributes.position||Te.morphAttributes.normal||Te.morphAttributes.color,Nt=Dn!==void 0?Dn.length:0,st=Ie.get(Re),bi=p.state.lights;if(ge===!0&&(P===!0||O!==v)){let Wn=O===v&&Re.id===E;ue.setState(Re,O,Wn)}let Bt=!1;Re.version===st.__version?(st.needsLights&&st.lightsStateVersion!==bi.state.version||st.outputColorSpace!==et||ve.isBatchedMesh&&st.batching===!1||!ve.isBatchedMesh&&st.batching===!0||ve.isBatchedMesh&&st.batchingColor===!0&&ve.colorTexture===null||ve.isBatchedMesh&&st.batchingColor===!1&&ve.colorTexture!==null||ve.isInstancedMesh&&st.instancing===!1||!ve.isInstancedMesh&&st.instancing===!0||ve.isSkinnedMesh&&st.skinning===!1||!ve.isSkinnedMesh&&st.skinning===!0||ve.isInstancedMesh&&st.instancingColor===!0&&ve.instanceColor===null||ve.isInstancedMesh&&st.instancingColor===!1&&ve.instanceColor!==null||ve.isInstancedMesh&&st.instancingMorph===!0&&ve.morphTexture===null||ve.isInstancedMesh&&st.instancingMorph===!1&&ve.morphTexture!==null||st.envMap!==tt||Re.fog===!0&&st.fog!==We||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==ue.numPlanes||st.numIntersection!==ue.numIntersection)||st.vertexAlphas!==mt||st.vertexTangents!==_t||st.morphTargets!==nt||st.morphNormals!==Pt||st.morphColors!==Wt||st.toneMapping!==Yt||st.morphTargetsCount!==Nt)&&(Bt=!0):(Bt=!0,st.__version=Re.version);let ni=st.currentProgram;Bt===!0&&(ni=St(Re,te,ve));let Fs=!1,Bn=!1,Yo=!1,jt=ni.getUniforms(),gi=st.uniforms;if(me.useProgram(ni.program)&&(Fs=!0,Bn=!0,Yo=!0),Re.id!==E&&(E=Re.id,Bn=!0),Fs||v!==O){me.buffers.depth.getReversed()?(C.copy(O.projectionMatrix),fm(C),pm(C),jt.setValue(D,"projectionMatrix",C)):jt.setValue(D,"projectionMatrix",O.projectionMatrix),jt.setValue(D,"viewMatrix",O.matrixWorldInverse);let $i=jt.map.cameraPosition;$i!==void 0&&$i.setValue(D,j.setFromMatrixPosition(O.matrixWorld)),$.logarithmicDepthBuffer&&jt.setValue(D,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(Re.isMeshPhongMaterial||Re.isMeshToonMaterial||Re.isMeshLambertMaterial||Re.isMeshBasicMaterial||Re.isMeshStandardMaterial||Re.isShaderMaterial)&&jt.setValue(D,"isOrthographic",O.isOrthographicCamera===!0),v!==O&&(v=O,Bn=!0,Yo=!0)}if(ve.isSkinnedMesh){jt.setOptional(D,ve,"bindMatrix"),jt.setOptional(D,ve,"bindMatrixInverse");let Wn=ve.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),jt.setValue(D,"boneTexture",Wn.boneTexture,I))}ve.isBatchedMesh&&(jt.setOptional(D,ve,"batchingTexture"),jt.setValue(D,"batchingTexture",ve._matricesTexture,I),jt.setOptional(D,ve,"batchingIdTexture"),jt.setValue(D,"batchingIdTexture",ve._indirectTexture,I),jt.setOptional(D,ve,"batchingColorTexture"),ve._colorsTexture!==null&&jt.setValue(D,"batchingColorTexture",ve._colorsTexture,I));let jo=Te.morphAttributes;if((jo.position!==void 0||jo.normal!==void 0||jo.color!==void 0)&&Ue.update(ve,Te,ni),(Bn||st.receiveShadow!==ve.receiveShadow)&&(st.receiveShadow=ve.receiveShadow,jt.setValue(D,"receiveShadow",ve.receiveShadow)),Re.isMeshGouraudMaterial&&Re.envMap!==null&&(gi.envMap.value=tt,gi.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),Re.isMeshStandardMaterial&&Re.envMap===null&&te.environment!==null&&(gi.envMapIntensity.value=te.environmentIntensity),Bn&&(jt.setValue(D,"toneMappingExposure",y.toneMappingExposure),st.needsLights&&Xo(gi,Yo),We&&Re.fog===!0&&de.refreshFogUniforms(gi,We),de.refreshMaterialUniforms(gi,Re,X,Y,p.state.transmissionRenderTarget[O.id]),po.upload(D,pn(st),gi,I)),Re.isShaderMaterial&&Re.uniformsNeedUpdate===!0&&(po.upload(D,pn(st),gi,I),Re.uniformsNeedUpdate=!1),Re.isSpriteMaterial&&jt.setValue(D,"center",ve.center),jt.setValue(D,"modelViewMatrix",ve.modelViewMatrix),jt.setValue(D,"normalMatrix",ve.normalMatrix),jt.setValue(D,"modelMatrix",ve.matrixWorld),Re.isShaderMaterial||Re.isRawShaderMaterial){let Wn=Re.uniformsGroups;for(let $i=0,Ki=Wn.length;$i<Ki;$i++){let Xu=Wn[$i];G.update(Xu,ni),G.bind(Xu,ni)}}return ni}function Xo(O,te){O.ambientLightColor.needsUpdate=te,O.lightProbe.needsUpdate=te,O.directionalLights.needsUpdate=te,O.directionalLightShadows.needsUpdate=te,O.pointLights.needsUpdate=te,O.pointLightShadows.needsUpdate=te,O.spotLights.needsUpdate=te,O.spotLightShadows.needsUpdate=te,O.rectAreaLights.needsUpdate=te,O.hemisphereLights.needsUpdate=te}function Xe(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(O,te,Te){Ie.get(O.texture).__webglTexture=te,Ie.get(O.depthTexture).__webglTexture=Te;let Re=Ie.get(O);Re.__hasExternalTextures=!0,Re.__autoAllocateDepthBuffer=Te===void 0,Re.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,te){let Te=Ie.get(O);Te.__webglFramebuffer=te,Te.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(O,te=0,Te=0){S=O,M=te,T=Te;let Re=!0,ve=null,We=!1,$e=!1;if(O){let tt=Ie.get(O);if(tt.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(D.FRAMEBUFFER,null),Re=!1;else if(tt.__webglFramebuffer===void 0)I.setupRenderTarget(O);else if(tt.__hasExternalTextures)I.rebindTextures(O,Ie.get(O.texture).__webglTexture,Ie.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let nt=O.depthTexture;if(tt.__boundDepthTexture!==nt){if(nt!==null&&Ie.has(nt)&&(O.width!==nt.image.width||O.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(O)}}let mt=O.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&($e=!0);let _t=Ie.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(_t[te])?ve=_t[te][Te]:ve=_t[te],We=!0):O.samples>0&&I.useMultisampledRTT(O)===!1?ve=Ie.get(O).__webglMultisampledFramebuffer:Array.isArray(_t)?ve=_t[Te]:ve=_t,R.copy(O.viewport),N.copy(O.scissor),L=O.scissorTest}else R.copy(K).multiplyScalar(X).floor(),N.copy(q).multiplyScalar(X).floor(),L=re;if(me.bindFramebuffer(D.FRAMEBUFFER,ve)&&Re&&me.drawBuffers(O,ve),me.viewport(R),me.scissor(N),me.setScissorTest(L),We){let tt=Ie.get(O.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+te,tt.__webglTexture,Te)}else if($e){let tt=Ie.get(O.texture),mt=te||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,tt.__webglTexture,Te||0,mt)}E=-1},this.readRenderTargetPixels=function(O,te,Te,Re,ve,We,$e){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Ie.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et){me.bindFramebuffer(D.FRAMEBUFFER,et);try{let tt=O.texture,mt=tt.format,_t=tt.type;if(!$.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=O.width-Re&&Te>=0&&Te<=O.height-ve&&D.readPixels(te,Te,Re,ve,Me.convert(mt),Me.convert(_t),We)}finally{let tt=S!==null?Ie.get(S).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(O,te,Te,Re,ve,We,$e){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Ie.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&$e!==void 0&&(et=et[$e]),et){let tt=O.texture,mt=tt.format,_t=tt.type;if(!$.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=O.width-Re&&Te>=0&&Te<=O.height-ve){me.bindFramebuffer(D.FRAMEBUFFER,et);let nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.bufferData(D.PIXEL_PACK_BUFFER,We.byteLength,D.STREAM_READ),D.readPixels(te,Te,Re,ve,Me.convert(mt),Me.convert(_t),0);let Pt=S!==null?Ie.get(S).__webglFramebuffer:null;me.bindFramebuffer(D.FRAMEBUFFER,Pt);let Wt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await dm(D,Wt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,We),D.deleteBuffer(nt),D.deleteSync(Wt),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,te=null,Te=0){O.isTexture!==!0&&(or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,O=arguments[1]);let Re=Math.pow(2,-Te),ve=Math.floor(O.image.width*Re),We=Math.floor(O.image.height*Re),$e=te!==null?te.x:0,et=te!==null?te.y:0;I.setTexture2D(O,0),D.copyTexSubImage2D(D.TEXTURE_2D,Te,0,0,$e,et,ve,We),me.unbindTexture()},this.copyTextureToTexture=function(O,te,Te=null,Re=null,ve=0){O.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture function signature has changed."),Re=arguments[0]||null,O=arguments[1],te=arguments[2],ve=arguments[3]||0,Te=null);let We,$e,et,tt,mt,_t,nt,Pt,Wt,Yt=O.isCompressedTexture?O.mipmaps[ve]:O.image;Te!==null?(We=Te.max.x-Te.min.x,$e=Te.max.y-Te.min.y,et=Te.isBox3?Te.max.z-Te.min.z:1,tt=Te.min.x,mt=Te.min.y,_t=Te.isBox3?Te.min.z:0):(We=Yt.width,$e=Yt.height,et=Yt.depth||1,tt=0,mt=0,_t=0),Re!==null?(nt=Re.x,Pt=Re.y,Wt=Re.z):(nt=0,Pt=0,Wt=0);let Dn=Me.convert(te.format),Nt=Me.convert(te.type),st;te.isData3DTexture?(I.setTexture3D(te,0),st=D.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(I.setTexture2DArray(te,0),st=D.TEXTURE_2D_ARRAY):(I.setTexture2D(te,0),st=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,te.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,te.unpackAlignment);let bi=D.getParameter(D.UNPACK_ROW_LENGTH),Bt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ni=D.getParameter(D.UNPACK_SKIP_PIXELS),Fs=D.getParameter(D.UNPACK_SKIP_ROWS),Bn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Yt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Yt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,tt),D.pixelStorei(D.UNPACK_SKIP_ROWS,mt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_t);let Yo=O.isDataArrayTexture||O.isData3DTexture,jt=te.isDataArrayTexture||te.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){let gi=Ie.get(O),jo=Ie.get(te),Wn=Ie.get(gi.__renderTarget),$i=Ie.get(jo.__renderTarget);me.bindFramebuffer(D.READ_FRAMEBUFFER,Wn.__webglFramebuffer),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,$i.__webglFramebuffer);for(let Ki=0;Ki<et;Ki++)Yo&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(O).__webglTexture,ve,_t+Ki),O.isDepthTexture?(jt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(te).__webglTexture,ve,Wt+Ki),D.blitFramebuffer(tt,mt,We,$e,nt,Pt,We,$e,D.DEPTH_BUFFER_BIT,D.NEAREST)):jt?D.copyTexSubImage3D(st,ve,nt,Pt,Wt+Ki,tt,mt,We,$e):D.copyTexSubImage2D(st,ve,nt,Pt,Wt+Ki,tt,mt,We,$e);me.bindFramebuffer(D.READ_FRAMEBUFFER,null),me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else jt?O.isDataTexture||O.isData3DTexture?D.texSubImage3D(st,ve,nt,Pt,Wt,We,$e,et,Dn,Nt,Yt.data):te.isCompressedArrayTexture?D.compressedTexSubImage3D(st,ve,nt,Pt,Wt,We,$e,et,Dn,Yt.data):D.texSubImage3D(st,ve,nt,Pt,Wt,We,$e,et,Dn,Nt,Yt):O.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ve,nt,Pt,We,$e,Dn,Nt,Yt.data):O.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ve,nt,Pt,Yt.width,Yt.height,Dn,Yt.data):D.texSubImage2D(D.TEXTURE_2D,ve,nt,Pt,We,$e,Dn,Nt,Yt);D.pixelStorei(D.UNPACK_ROW_LENGTH,bi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ni),D.pixelStorei(D.UNPACK_SKIP_ROWS,Fs),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bn),ve===0&&te.generateMipmaps&&D.generateMipmap(st),me.unbindTexture()},this.copyTextureToTexture3D=function(O,te,Te=null,Re=null,ve=0){return O.isTexture!==!0&&(or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Te=arguments[0]||null,Re=arguments[1]||null,O=arguments[2],te=arguments[3],ve=arguments[4]||0),or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,te,Te,Re,ve)},this.initRenderTarget=function(O){Ie.get(O).__webglFramebuffer===void 0&&I.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?I.setTextureCube(O,0):O.isData3DTexture?I.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?I.setTexture2DArray(O,0):I.setTexture2D(O,0),me.unbindTexture()},this.resetState=function(){M=0,T=0,S=null,me.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}},ka=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},To=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,o=this.stride;i<o;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new z,Is=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),o=Ft(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return new Qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qt=class extends Ln{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},to,Jo=new z,no=new z,io=new z,so=new Be,Qo=new Be,Gf=new at,aa=new z,er=new z,la=new z,Yd=new Be,lc=new Be,jd=new Be,en=class extends bt{constructor(e=new Qt){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new To(t,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new Is(n,3,0,!1)),to.setAttribute("uv",new Is(n,2,3,!1))}this.geometry=to,this.material=e,this.center=new Be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),Gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);let n=this.material.rotation,i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));let r=this.center;ca(aa.set(-.5,-.5,0),io,r,no,i,o),ca(er.set(.5,-.5,0),io,r,no,i,o),ca(la.set(.5,.5,0),io,r,no,i,o),Yd.set(0,0),lc.set(1,0),jd.set(1,1);let a=e.ray.intersectTriangle(aa,er,la,!1,Jo);if(a===null&&(ca(er.set(-.5,.5,0),io,r,no,i,o),lc.set(0,1),a=e.ray.intersectTriangle(aa,la,er,!1,Jo),a===null))return;let l=e.ray.origin.distanceTo(Jo);l<e.near||l>e.far||t.push({distance:l,point:Jo.clone(),uv:Di.getInterpolation(Jo,aa,er,la,Yd,lc,jd,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ca(s,e,t,n,i,o){so.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Qo.x=o*so.x-i*so.y,Qo.y=i*so.x+o*so.y):Qo.copy(so),s.copy(e),s.x+=Qo.x,s.y+=Qo.y,s.applyMatrix4(Gf)}var qd=new z,$d=new Dt,Kd=new Dt,hv=new z,Zd=new at,ha=new z,cc=new Un,Jd=new at,hc=new Oi,Oa=class extends H{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$u,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingBox.expandByPoint(ha)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingSphere.expandByPoint(ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(i),e.ray.intersectsSphere(cc)!==!1&&(Jd.copy(i).invert(),hc.copy(e.ray).applyMatrix4(Jd),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===k0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;$d.fromBufferAttribute(i.attributes.skinIndex,e),Kd.fromBufferAttribute(i.attributes.skinWeight,e),qd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let r=Kd.getComponent(o);if(r!==0){let a=$d.getComponent(o);Zd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hv.copy(qd).applyMatrix4(Zd),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},vr=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Er=class extends gn{constructor(e=null,t=1,n=1,i,o,r,a,l,c=bn,h=bn,u,d){super(null,r,a,l,c,h,i,o,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qd=new at,uv=new at,Ua=class s{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let a=e[o]?e[o].matrixWorld:uv;Qd.multiplyMatrices(a,t[o]),Qd.toArray(n,o*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Er(t,e,e,Yn,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let o=e.bones[n],r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new vr),this.bones.push(r),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,o=t.length;i<o;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ds=class extends Qe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oo=new at,ef=new at,ua=[],tf=new Pn,dv=new at,tr=new H,nr=new Un,Hn=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),tf.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),nr.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,oo),ef.multiplyMatrices(n,oo),tr.matrixWorld=ef,tr.raycast(e,ua);for(let r=0,a=ua.length;r<a;r++){let l=ua[r];l.instanceId=o,l.object=this,t.push(l)}ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(i*this.count),i,this.count,jh,Cn));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Rt=class extends Ln{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fa=new z,za=new z,nf=new at,ir=new Oi,da=new Un,uc=new z,sf=new z,Fn=class extends bt{constructor(e=new qe,t=new Rt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,o=t.count;i<o;i++)Fa.fromBufferAttribute(t,i-1),za.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fa.distanceTo(za);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(i),da.radius+=o,e.ray.intersectsSphere(da)===!1)return;nf.copy(i).invert(),ir.copy(e.ray).applyMatrix4(nf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let _=f,g=m-1;_<g;_+=c){let p=h.getX(_),x=h.getX(_+1),w=fa(this,e,ir,l,p,x);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=fa(this,e,ir,l,_,g);p&&t.push(p)}}else{let f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,g=m-1;_<g;_+=c){let p=fa(this,e,ir,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=fa(this,e,ir,l,m-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function fa(s,e,t,n,i,o){let r=s.geometry.attributes.position;if(Fa.fromBufferAttribute(r,i),za.fromBufferAttribute(r,o),t.distanceSqToSegment(Fa,za,uc,sf)>n)return;uc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(uc);if(!(l<e.near||l>e.far))return{distance:l,point:sf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var of=new z,rf=new z,Ht=class extends Fn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,o=t.count;i<o;i+=2)of.fromBufferAttribute(t,i),rf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+of.distanceTo(rf);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ga=class extends Fn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ot=class extends Ln{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},af=new at,yh=new Oi,pa=new Un,ma=new z,Ct=class extends bt{constructor(e=new qe,t=new Ot){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(i),pa.radius+=o,e.ray.intersectsSphere(pa)===!1)return;af.copy(i).invert(),yh.copy(e.ray).applyMatrix4(af);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);ma.fromBufferAttribute(u,g),lf(ma,g,l,i,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=d,_=f;m<_;m++)ma.fromBufferAttribute(u,m),lf(ma,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function lf(s,e,t,n,i,o,r){let a=yh.distanceSqToPoint(s);if(a<t){let l=new z;yh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var qt=class extends gn{constructor(e,t,n,i,o,r,a,l,c){super(e,t,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(i),t.push(o),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);let h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(e,t){let i=e-1e-4,o=e+1e-4;i<0&&(i=0),o>1&&(o=1);let r=this.getPoint(i),a=this.getPoint(o),l=t||(r.isVector2?new Be:new z);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new z,i=[],o=[],r=[],a=new z,l=new at;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new z)}o[0]=new z,r[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(sn(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(i[f],o[f])}if(t===!0){let f=Math.acos(sn(o[0].dot(o[e]),-1,1));f/=e,i[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let m=1;m<=e;m++)o[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],o[m])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xr=class extends qn{constructor(e=0,t=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Be){let n=t,i=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_h=class extends xr{constructor(e,t,n,i,o,r){super(e,t,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let s=0,e=0,t=0,n=0;function i(o,r,a,l){s=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){let r=o*o,a=r*o;return s+e*o+t*r+n*a}}}var ga=new z,dc=new Qh,fc=new Qh,pc=new Qh,Sn=class extends qn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,o=i.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(ga.subVectors(i[0],i[1]).add(i[0]),c=ga);let u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(ga.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),dc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),fc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),pc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),pc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(dc.calc(l),fc.calc(l),pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cf(s,e,t,n,i){let o=(n-e)*.5,r=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*s+t}function fv(s,e){let t=1-s;return t*t*e}function pv(s,e){return 2*(1-s)*s*e}function mv(s,e){return s*s*e}function hr(s,e,t,n){return fv(s,e)+pv(s,t)+mv(s,n)}function gv(s,e){let t=1-s;return t*t*t*e}function yv(s,e){let t=1-s;return 3*t*t*s*e}function _v(s,e){return 3*(1-s)*s*s*e}function vv(s,e){return s*s*s*e}function ur(s,e,t,n,i){return gv(s,e)+yv(s,t)+_v(s,n)+vv(s,i)}var Va=class extends qn{constructor(e=new Be,t=new Be,n=new Be,i=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Be){let n=t,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ur(e,i.x,o.x,r.x,a.x),ur(e,i.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vh=class extends qn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ur(e,i.x,o.x,r.x,a.x),ur(e,i.y,o.y,r.y,a.y),ur(e,i.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends qn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eh=class extends qn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends qn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,i=this.v0,o=this.v1,r=this.v2;return n.set(hr(e,i.x,o.x,r.x),hr(e,i.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends qn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,o=this.v1,r=this.v2;return n.set(hr(e,i.x,o.x,r.x),hr(e,i.y,o.y,r.y),hr(e,i.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,i=this.points,o=(i.length-1)*e,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(cf(a,l.x,c.x,h.x,u.x),cf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Be().fromArray(i))}return this}},qa=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:Sn,CubicBezierCurve:Va,CubicBezierCurve3:vh,EllipseCurve:xr,LineCurve:Wa,LineCurve3:Eh,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Ya,SplineCurve:ja}),xh=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),o=0;for(;o<i.length;){if(i[o]>=n){let r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,o=this.curves;i<o.length;i++){let r=o[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new qa[i.type]().fromJSON(i))}return this}},$a=class extends xh{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wa(this.currentPoint.clone(),new Be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let o=new Xa(this.currentPoint.clone(),new Be(e,t),new Be(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,o,r){let a=new Va(this.currentPoint.clone(),new Be(e,t),new Be(n,i),new Be(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ja(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,o,r),this}absarc(e,t,n,i,o,r){return this.absellipse(e,t,n,n,i,o,r),this}ellipse(e,t,n,i,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,o,r,a,l),this}absellipse(e,t,n,i,o,r,a,l){let c=new xr(e,t,n,i,o,r,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ka=class s extends qe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let o=[],r=[],a=[],l=[],c=new z,h=new Be;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ze=class s extends qe{constructor(e=1,t=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),o=Math.floor(o);let h=[],u=[],d=[],f=[],m=0,_=[],g=n/2,p=0;x(),r===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function x(){let y=new z,b=new z,M=0,T=(t-e)/n;for(let S=0;S<=o;S++){let E=[],v=S/o,R=v*(t-e)+e;for(let N=0;N<=i;N++){let L=N/i,A=L*l+a,k=Math.sin(A),V=Math.cos(A);b.x=R*k,b.y=-v*n+g,b.z=R*V,u.push(b.x,b.y,b.z),y.set(k,T,V).normalize(),d.push(y.x,y.y,y.z),f.push(L,1-v),E.push(m++)}_.push(E)}for(let S=0;S<i;S++)for(let E=0;E<o;E++){let v=_[E][S],R=_[E+1][S],N=_[E+1][S+1],L=_[E][S+1];(e>0||E!==0)&&(h.push(v,R,L),M+=3),(t>0||E!==o-1)&&(h.push(R,N,L),M+=3)}c.addGroup(p,M,0),p+=M}function w(y){let b=m,M=new Be,T=new z,S=0,E=y===!0?e:t,v=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let R=m;for(let N=0;N<=i;N++){let A=N/i*l+a,k=Math.cos(A),V=Math.sin(A);T.x=E*V,T.y=g*v,T.z=E*k,u.push(T.x,T.y,T.z),d.push(0,v,0),M.x=k*.5+.5,M.y=V*.5*v+.5,f.push(M.x,M.y),m++}for(let N=0;N<i;N++){let L=b+N,A=R+N;y===!0?h.push(A,A+1,L):h.push(A+1,A,L),S+=3}c.addGroup(p,S,y===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wt=class s extends ze{constructor(e=1,t=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mr=class s extends qe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(o.slice(),3)),this.setAttribute("uv",new Ze(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let w=new z,y=new z,b=new z;for(let M=0;M<t.length;M+=3)f(t[M+0],w),f(t[M+1],y),f(t[M+2],b),l(w,y,b,x)}function l(x,w,y,b){let M=b+1,T=[];for(let S=0;S<=M;S++){T[S]=[];let E=x.clone().lerp(y,S/M),v=w.clone().lerp(y,S/M),R=M-S;for(let N=0;N<=R;N++)N===0&&S===M?T[S][N]=E:T[S][N]=E.clone().lerp(v,N/R)}for(let S=0;S<M;S++)for(let E=0;E<2*(M-S)-1;E++){let v=Math.floor(E/2);E%2===0?(d(T[S][v+1]),d(T[S+1][v]),d(T[S][v])):(d(T[S][v+1]),d(T[S+1][v+1]),d(T[S+1][v]))}}function c(x){let w=new z;for(let y=0;y<o.length;y+=3)w.x=o[y+0],w.y=o[y+1],w.z=o[y+2],w.normalize().multiplyScalar(x),o[y+0]=w.x,o[y+1]=w.y,o[y+2]=w.z}function h(){let x=new z;for(let w=0;w<o.length;w+=3){x.x=o[w+0],x.y=o[w+1],x.z=o[w+2];let y=g(x)/2/Math.PI+.5,b=p(x)/Math.PI+.5;r.push(y,1-b)}m(),u()}function u(){for(let x=0;x<r.length;x+=6){let w=r[x+0],y=r[x+2],b=r[x+4],M=Math.max(w,y,b),T=Math.min(w,y,b);M>.9&&T<.1&&(w<.2&&(r[x+0]+=1),y<.2&&(r[x+2]+=1),b<.2&&(r[x+4]+=1))}}function d(x){o.push(x.x,x.y,x.z)}function f(x,w){let y=x*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function m(){let x=new z,w=new z,y=new z,b=new z,M=new Be,T=new Be,S=new Be;for(let E=0,v=0;E<o.length;E+=9,v+=6){x.set(o[E+0],o[E+1],o[E+2]),w.set(o[E+3],o[E+4],o[E+5]),y.set(o[E+6],o[E+7],o[E+8]),M.set(r[v+0],r[v+1]),T.set(r[v+2],r[v+3]),S.set(r[v+4],r[v+5]),b.copy(x).add(w).add(y).divideScalar(3);let R=g(b);_(M,v+0,x,R),_(T,v+2,w,R),_(S,v+4,y,R)}}function _(x,w,y,b){b<0&&x.x===1&&(r[w]=x.x-1),y.x===0&&y.z===0&&(r[w]=b/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Za=class s extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ya=new z,_a=new z,mc=new z,va=new Di,rn=class extends qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),o=Math.cos(uo*t),r=e.getIndex(),a=e.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:g,c:p}=va;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),va.getNormal(mc),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let w=(x+1)%3,y=u[x],b=u[w],M=va[h[x]],T=va[h[w]],S=`${y}_${b}`,E=`${b}_${y}`;E in d&&d[E]?(mc.dot(d[E].normal)<=o&&(f.push(M.x,M.y,M.z),f.push(T.x,T.y,T.z)),d[E]=null):S in d||(d[S]={index0:c[x],index1:c[w],normal:mc.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:g}=d[m];ya.fromBufferAttribute(a,_),_a.fromBufferAttribute(a,g),f.push(ya.x,ya.y,ya.z),f.push(_a.x,_a.y,_a.z)}this.setAttribute("position",new Ze(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},as=class extends $a{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new $a().fromJSON(i))}return this}},Ev={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,o=Vf(s,0,i,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,f;if(n&&(o=Tv(s,e,o,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let m=t;m<i;m+=t)u=s[m],d=s[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return wr(o,r,t,a,l,f,0),r}};function Vf(s,e,t,n,i){let o,r;if(i===Bv(s,e,t,n)>0)for(o=e;o<t;o+=n)r=hf(o,s[o],s[o+1],r);else for(o=t-n;o>=e;o-=n)r=hf(o,s[o],s[o+1],r);return r&&fl(r,r.next)&&(Tr(r),r=r.next),r}function Ls(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(fl(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wr(s,e,t,n,i,o,r){if(!s)return;!r&&o&&Pv(s,n,i,o);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?Mv(s,n,i,o):xv(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Tr(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=wv(Ls(s),e,t),wr(s,e,t,n,i,o,2)):r===2&&bv(s,e,t,n,i,o):wr(Ls(s),e,t,n,i,o,1);break}}}function xv(s){let e=s.prev,t=s,n=s.next;if(Zt(e,t,n)>=0)return!1;let i=e.x,o=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=i<o?i<r?i:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=i>o?i>r?i:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&lo(i,a,o,l,r,c,m.x,m.y)&&Zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Mv(s,e,t,n){let i=s.prev,o=s,r=s.next;if(Zt(i,o,r)>=0)return!1;let a=i.x,l=o.x,c=r.x,h=i.y,u=o.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=Mh(f,m,e,t,n),x=Mh(_,g,e,t,n),w=s.prevZ,y=s.nextZ;for(;w&&w.z>=p&&y&&y.z<=x;){if(w.x>=f&&w.x<=_&&w.y>=m&&w.y<=g&&w!==i&&w!==r&&lo(a,h,l,u,c,d,w.x,w.y)&&Zt(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==i&&y!==r&&lo(a,h,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=_&&w.y>=m&&w.y<=g&&w!==i&&w!==r&&lo(a,h,l,u,c,d,w.x,w.y)&&Zt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==i&&y!==r&&lo(a,h,l,u,c,d,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wv(s,e,t){let n=s;do{let i=n.prev,o=n.next.next;!fl(i,o)&&Wf(i,n,n.next,o)&&br(i,o)&&br(o,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Tr(n),Tr(n.next),n=s=o),n=n.next}while(n!==s);return Ls(n)}function bv(s,e,t,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Lv(r,a)){let l=Xf(r,a);r=Ls(r,r.next),l=Ls(l,l.next),wr(r,e,t,n,i,o,0),wr(l,e,t,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function Tv(s,e,t,n){let i=[],o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*n,l=o<r-1?e[o+1]*n:s.length,c=Vf(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Dv(c));for(i.sort(Sv),o=0;o<i.length;o++)t=Rv(i[o],t);return t}function Sv(s,e){return s.x-e.x}function Rv(s,e){let t=Av(s,e);if(!t)return e;let n=Xf(t,s);return Ls(n,n.next),Ls(t,t.next)}function Av(s,e){let t=e,n=-1/0,i,o=s.x,r=s.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=o&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===o))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;t=i;do o>=t.x&&t.x>=l&&o!==t.x&&lo(r<c?o:n,r,l,c,r<c?n:o,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(o-t.x),br(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Cv(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function Cv(s,e){return Zt(s.prev,s,e.prev)<0&&Zt(e.next,s,s.next)<0}function Pv(s,e,t,n){let i=s;do i.z===0&&(i.z=Mh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Iv(i)}function Iv(s){let e,t,n,i,o,r,a,l,c=1;do{for(t=s,s=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;t=n}o.nextZ=null,c*=2}while(r>1);return s}function Mh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Dv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function lo(s,e,t,n,i,o,r,a){return(i-r)*(e-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(i-r)*(n-a)}function Lv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Hv(s,e)&&(br(s,e)&&br(e,s)&&Nv(s,e)&&(Zt(s.prev,s,e.prev)||Zt(s,e.prev,e))||fl(s,e)&&Zt(s.prev,s,s.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function fl(s,e){return s.x===e.x&&s.y===e.y}function Wf(s,e,t,n){let i=xa(Zt(s,e,t)),o=xa(Zt(s,e,n)),r=xa(Zt(t,n,s)),a=xa(Zt(t,n,e));return!!(i!==o&&r!==a||i===0&&Ea(s,t,e)||o===0&&Ea(s,n,e)||r===0&&Ea(t,s,n)||a===0&&Ea(t,e,n))}function Ea(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function xa(s){return s>0?1:s<0?-1:0}function Hv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Wf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function br(s,e){return Zt(s.prev,s,s.next)<0?Zt(s,e,s.next)>=0&&Zt(s,s.prev,e)>=0:Zt(s,e,s.prev)<0||Zt(s,s.next,e)<0}function Nv(s,e){let t=s,n=!1,i=(s.x+e.x)/2,o=(s.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&i<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Xf(s,e){let t=new wh(s.i,s.x,s.y),n=new wh(e.i,e.x,e.y),i=s.next,o=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function hf(s,e,t,n){let i=new wh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Tr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function wh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bv(s,e,t,n){let i=0;for(let o=e,r=t-n;o<t;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}var dr=class s{static area(e){let t=e.length,n=0;for(let i=t-1,o=0;o<t;i=o++)n+=e[i].x*e[o].y-e[o].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],o=[];uf(e),df(n,e);let r=e.length;t.forEach(uf);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,df(n,t[l]);let a=Ev.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function uf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function df(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ls=class s extends qe{constructor(e=new as([new Be(.5,.5),new Be(-.5,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];r(c)}this.setAttribute("position",new Ze(i,3)),this.setAttribute("uv",new Ze(o,2)),this.computeVertexNormals();function r(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:kv,w,y=!1,b,M,T,S;p&&(w=p.getSpacedPoints(h),y=!0,d=!1,b=p.computeFrenetFrames(h,!1),M=new z,T=new z,S=new z),d||(g=0,f=0,m=0,_=0);let E=a.extractPoints(c),v=E.shape,R=E.holes;if(!dr.isClockWise(v)){v=v.reverse();for(let J=0,fe=R.length;J<fe;J++){let D=R[J];dr.isClockWise(D)&&(R[J]=D.reverse())}}let L=dr.triangulateShape(v,R),A=v;for(let J=0,fe=R.length;J<fe;J++){let D=R[J];v=v.concat(D)}function k(J,fe,D){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(fe,D)}let V=v.length,Y=L.length;function X(J,fe,D){let le,ne,$,me=J.x-fe.x,we=J.y-fe.y,Ie=D.x-J.x,I=D.y-J.y,B=me*me+we*we,pe=me*I-we*Ie;if(Math.abs(pe)>Number.EPSILON){let _e=Math.sqrt(B),Se=Math.sqrt(Ie*Ie+I*I),ae=fe.x-we/_e,be=fe.y+me/_e,de=D.x-I/Se,Q=D.y+Ie/Se,xe=((de-ae)*I-(Q-be)*Ie)/(me*I-we*Ie);le=ae+me*xe-J.x,ne=be+we*xe-J.y;let ue=le*le+ne*ne;if(ue<=2)return new Be(le,ne);$=Math.sqrt(ue/2)}else{let _e=!1;me>Number.EPSILON?Ie>Number.EPSILON&&(_e=!0):me<-Number.EPSILON?Ie<-Number.EPSILON&&(_e=!0):Math.sign(we)===Math.sign(I)&&(_e=!0),_e?(le=-we,ne=me,$=Math.sqrt(B)):(le=me,ne=we,$=Math.sqrt(B/2))}return new Be(le/$,ne/$)}let U=[];for(let J=0,fe=A.length,D=fe-1,le=J+1;J<fe;J++,D++,le++)D===fe&&(D=0),le===fe&&(le=0),U[J]=X(A[J],A[D],A[le]);let W=[],K,q=U.concat();for(let J=0,fe=R.length;J<fe;J++){let D=R[J];K=[];for(let le=0,ne=D.length,$=ne-1,me=le+1;le<ne;le++,$++,me++)$===ne&&($=0),me===ne&&(me=0),K[le]=X(D[le],D[$],D[me]);W.push(K),q=q.concat(K)}for(let J=0;J<g;J++){let fe=J/g,D=f*Math.cos(fe*Math.PI/2),le=m*Math.sin(fe*Math.PI/2)+_;for(let ne=0,$=A.length;ne<$;ne++){let me=k(A[ne],U[ne],le);C(me.x,me.y,-D)}for(let ne=0,$=R.length;ne<$;ne++){let me=R[ne];K=W[ne];for(let we=0,Ie=me.length;we<Ie;we++){let I=k(me[we],K[we],le);C(I.x,I.y,-D)}}}let re=m+_;for(let J=0;J<V;J++){let fe=d?k(v[J],q[J],re):v[J];y?(T.copy(b.normals[0]).multiplyScalar(fe.x),M.copy(b.binormals[0]).multiplyScalar(fe.y),S.copy(w[0]).add(T).add(M),C(S.x,S.y,S.z)):C(fe.x,fe.y,0)}for(let J=1;J<=h;J++)for(let fe=0;fe<V;fe++){let D=d?k(v[fe],q[fe],re):v[fe];y?(T.copy(b.normals[J]).multiplyScalar(D.x),M.copy(b.binormals[J]).multiplyScalar(D.y),S.copy(w[J]).add(T).add(M),C(S.x,S.y,S.z)):C(D.x,D.y,u/h*J)}for(let J=g-1;J>=0;J--){let fe=J/g,D=f*Math.cos(fe*Math.PI/2),le=m*Math.sin(fe*Math.PI/2)+_;for(let ne=0,$=A.length;ne<$;ne++){let me=k(A[ne],U[ne],le);C(me.x,me.y,u+D)}for(let ne=0,$=R.length;ne<$;ne++){let me=R[ne];K=W[ne];for(let we=0,Ie=me.length;we<Ie;we++){let I=k(me[we],K[we],le);y?C(I.x,I.y+w[h-1].y,w[h-1].x+D):C(I.x,I.y,u+D)}}}Z(),ge();function Z(){let J=i.length/3;if(d){let fe=0,D=V*fe;for(let le=0;le<Y;le++){let ne=L[le];F(ne[2]+D,ne[1]+D,ne[0]+D)}fe=h+g*2,D=V*fe;for(let le=0;le<Y;le++){let ne=L[le];F(ne[0]+D,ne[1]+D,ne[2]+D)}}else{for(let fe=0;fe<Y;fe++){let D=L[fe];F(D[2],D[1],D[0])}for(let fe=0;fe<Y;fe++){let D=L[fe];F(D[0]+V*h,D[1]+V*h,D[2]+V*h)}}n.addGroup(J,i.length/3-J,0)}function ge(){let J=i.length/3,fe=0;P(A,fe),fe+=A.length;for(let D=0,le=R.length;D<le;D++){let ne=R[D];P(ne,fe),fe+=ne.length}n.addGroup(J,i.length/3-J,1)}function P(J,fe){let D=J.length;for(;--D>=0;){let le=D,ne=D-1;ne<0&&(ne=J.length-1);for(let $=0,me=h+g*2;$<me;$++){let we=V*$,Ie=V*($+1),I=fe+le+we,B=fe+ne+we,pe=fe+ne+Ie,_e=fe+le+Ie;j(I,B,pe,_e)}}}function C(J,fe,D){l.push(J),l.push(fe),l.push(D)}function F(J,fe,D){ie(J),ie(fe),ie(D);let le=i.length/3,ne=x.generateTopUV(n,i,le-3,le-2,le-1);ye(ne[0]),ye(ne[1]),ye(ne[2])}function j(J,fe,D,le){ie(J),ie(fe),ie(le),ie(fe),ie(D),ie(le);let ne=i.length/3,$=x.generateSideWallUV(n,i,ne-6,ne-3,ne-2,ne-1);ye($[0]),ye($[1]),ye($[3]),ye($[1]),ye($[2]),ye($[3])}function ie(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function ye(J){o.push(J.x),o.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ov(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new qa[i.type]().fromJSON(i)),new s(n,e.options)}},kv={generateTopUV:function(s,e,t,n,i){let o=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Be(o,r),new Be(a,l),new Be(c,h)]},generateSideWallUV:function(s,e,t,n,i,o){let r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],_=e[o*3],g=e[o*3+1],p=e[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Be(r,1-l),new Be(c,1-u),new Be(d,1-m),new Be(_,1-p)]:[new Be(a,1-l),new Be(h,1-u),new Be(f,1-m),new Be(g,1-p)]}};function Ov(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let o=s[n];t.shapes.push(o.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xi=class s extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ja=class s extends Mr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ui=class s extends qe{constructor(e=.5,t=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new z,m=new Be;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){let p=o+g/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){let g=_*(n+1);for(let p=0;p<n;p++){let x=p+g,w=x,y=x+n+1,b=x+n+2,M=x+1;a.push(w,y,M),a.push(y,b,M)}}this.setIndex(a),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Je=class s extends qe{constructor(e=1,t=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],u=new z,d=new z,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let x=[],w=p/n,y=0;p===0&&r===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(i+M*o)*Math.sin(r+w*a),u.y=e*Math.cos(r+w*a),u.z=e*Math.sin(i+M*o)*Math.sin(r+w*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(M+y,1-w),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let w=h[p][x+1],y=h[p][x],b=h[p+1][x],M=h[p+1][x+1];(p!==0||r>0)&&f.push(w,y,M),(p!==n-1||l<Math.PI)&&f.push(y,b,M)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $t=class s extends qe{constructor(e=1,t=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],l=[],c=[],h=new z,u=new z,d=new z;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let _=m/i*o,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let _=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,x=(i+1)*f+m;r.push(_,g,x),r.push(g,p,x)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var So=class s extends qe{constructor(e=new Ya(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new z,l=new z,c=new Be,h=new z,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function _(){for(let w=0;w<t;w++)g(w);g(o===!1?t:0),x(),p()}function g(w){h=e.getPointAt(w/t,h);let y=r.normals[w],b=r.binormals[w];for(let M=0;M<=i;M++){let T=M/i*Math.PI*2,S=Math.sin(T),E=-Math.cos(T);l.x=E*y.x+S*b.x,l.y=E*y.y+S*b.y,l.z=E*y.z+S*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let y=1;y<=i;y++){let b=(i+1)*(w-1)+(y-1),M=(i+1)*w+(y-1),T=(i+1)*w+y,S=(i+1)*(w-1)+y;m.push(b,M,S),m.push(M,T,S)}}function x(){for(let w=0;w<=t;w++)for(let y=0;y<=i;y++)c.x=w/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qa=class extends ft{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ye=class extends Ln{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Df,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends Ye{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ma(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Uv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fv(s){function e(i,o){return s[i]-s[o]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ff(s,e,t){let n=s.length,i=new s.constructor(n);for(let o=0,r=0;r!==n;++o){let a=t[o]*e;for(let l=0;l!==e;++l)i[r++]=s[a+l]}return i}function Yf(s,e,t,n){let i=1,o=s[0];for(;o!==void 0&&o[n]===void 0;)o=s[i++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push.apply(t,r)),o=s[i++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=s[i++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=s[i++];while(o!==void 0)}var cs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i;for(let r=0;r!==i;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bh=class extends cs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(e,t,n){let i=this.parameterPositions,o=e-2,r=e+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Zu:o=e,a=2*t-n;break;case Ju:o=i.length-2,a=t+i[o]-i[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zu:r=e,l=2*n-t;break;case Ju:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,w=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let b=0;b!==a;++b)o[b]=p*r[h+b]+x*r[c+b]+w*r[l+b]+y*r[u+b];return o}},Th=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)o[d]=r[c+d]*u+r[l+d]*h;return o}},Sh=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,o=0,r=i-1;for(;o!==i&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0&&Uv(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Nl,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=xo;var hs=class extends $n{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Eo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends $n{};el.prototype.ValueTypeName="color";var Fi=class extends $n{};Fi.prototype.ValueTypeName="number";var Rh=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)on.slerpFlat(o,0,r,c-a,r,c,l);return o}},zi=class extends $n{InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends $n{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Eo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends $n{};Gi.prototype.ValueTypeName="vector";var tl=class{constructor(e="",t=-1,n=[],i=O0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=jn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Gv(n[r]).scale(i));let o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,r=n.length;o!==r;++o)t.push($n.toJSON(n[o]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);let h=Fv(l);l=ff(l,1,h),c=ff(c,1,h),!i&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new Fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(o);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,_){if(f.length!==0){let g=[],p=[];Yf(f,g,p,m),g.length!==0&&_.push(new u(d,g,p))}},i=[],o=e.name||"default",r=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(let _ in f){let g=[],p=[];for(let x=0;x!==d[m].morphTargets.length;++x){let w=d[m];g.push(w.time),p.push(w.morphTarget===_?1:0)}i.push(new Fi(".morphTargetInfluence["+_+"]",g,p))}l=f.length*r}else{let f=".bones["+t[u].name+"]";n(Gi,f+".position",d,"pos",i),n(zi,f+".quaternion",d,"rot",i),n(Gi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(o,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function zv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return el;case"quaternion":return zi;case"bool":case"boolean":return hs;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Gv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zv(s.type);if(s.times===void 0){let t=[],n=[];Yf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ss={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ah=class{constructor(e,t,n){let i=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Vv=new Ah,Mi=class{constructor(e){this.manager=e!==void 0?e:Vv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,o){n.load(e,i,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Ch=class extends Error{constructor(e,t){super(e),this.response=t}},Ro=class extends Mi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=ss.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:i});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Pi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(p){x();function x(){u.read().then(({done:w,value:y})=>{if(w)p.close();else{_+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let M=0,T=h.length;M<T;M++){let S=h[M];S.onProgress&&S.onProgress(b)}p.enqueue(y),x()}},w=>{p.error(w)})}}});return new Response(g)}else throw new Ch(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{ss.add(e,c);let h=Pi[e];delete Pi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Pi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Pi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ph=class extends Mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=ss.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;let a=gr("img");function l(){h(),ss.add(e,this),t&&t(this),o.manager.itemEnd(e)}function c(u){h(),i&&i(u),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}};var nl=class extends Mi{constructor(e){super(e)}load(e,t,n,i){let o=this,r=new Er,a=new Ro(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(o.withCredentials),a.load(e,function(l){let c;try{c=o.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?r.image=c.image:c.data!==void 0&&(r.image.width=c.width,r.image.height=c.height,r.image.data=c.data),r.wrapS=c.wrapS!==void 0?c.wrapS:li,r.wrapT=c.wrapT!==void 0?c.wrapT:li,r.magFilter=c.magFilter!==void 0?c.magFilter:Jt,r.minFilter=c.minFilter!==void 0?c.minFilter:Jt,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(r.colorSpace=c.colorSpace),c.flipY!==void 0&&(r.flipY=c.flipY),c.format!==void 0&&(r.format=c.format),c.type!==void 0&&(r.type=c.type),c.mipmaps!==void 0&&(r.mipmaps=c.mipmaps,r.minFilter=ci),c.mipmapCount===1&&(r.minFilter=Jt),c.generateMipmaps!==void 0&&(r.generateMipmaps=c.generateMipmaps),r.needsUpdate=!0,t&&t(r,c)},n,i),r}},il=class extends Mi{constructor(e){super(e)}load(e,t,n,i){let o=new gn,r=new Ph(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,i),o}},Ao=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sl=class extends Ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gc=new at,pf=new z,mf=new z,Sr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(pf),mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mf),t.updateMatrixWorld(),gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ih=class extends Sr{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Mo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||i!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=i,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Co=class extends Ao{constructor(e,t,n=0,i=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gf=new at,sr=new z,yc=new z,Dh=class extends Sr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(sr),yc.copy(n.position),yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yc),n.updateMatrixWorld(),i.makeTranslation(-sr.x,-sr.y,-sr.z),gf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gf)}},an=class extends Ao{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Lh=class extends Sr{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ds=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ol=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=ss.get(e);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),o.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return ss.add(e,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ss.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});ss.add(e,l),o.manager.itemStart(e)}};var Po=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=yf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function yf(){return performance.now()}var eu="\\[\\]\\.:\\/",Wv=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",Xv="[^"+eu.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",tu),jv=/(WCOD+)?/.source.replace("WCOD",Xv),qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),$v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),Kv=new RegExp("^"+Yv+jv+qv+$v+"$"),Zv=["material","materials","bones","map"],Hh=class{constructor(e,t,n){let i=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wv,"")}static parseTrackName(e){let t=Kv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let o=n.nodeName.substring(i+1);Zv.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,o=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Hh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);var _f=new at,rl=class{constructor(e,t,n=0,i=1/0){this.ray=new Oi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(e,t=!0,n=[]){return Nh(e,this,n,t),n.sort(vf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,o=e.length;i<o;i++)Nh(e[i],this,n,t);return n.sort(vf),n}};function vf(s,e){return s.distance-e.distance}function Nh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let o=s.children;for(let r=0,a=o.length;r<a;r++)Nh(o[r],e,t,!0)}}var Rr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(sn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var al=class extends ki{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bh);var jf={type:"change"},iu={type:"start"},$f={type:"end"},pl=new Oi,qf=new ri,Jv=Math.cos(70*ks.DEG2RAD),dn=new z,Nn=2*Math.PI,zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nu=1e-6,ml=class extends al{constructor(e,t=null){super(e,t),this.state=zt.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ns.ROTATE,MIDDLE:Ns.DOLLY,RIGHT:Ns.PAN},this.touches={ONE:Bs.ROTATE,TWO:Bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new on,this._lastTargetPosition=new z,this._quat=new on().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new z,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new z,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=eE.bind(this),this._onPointerDown=Qv.bind(this),this._onPointerUp=tE.bind(this),this._onContextMenu=lE.bind(this),this._onMouseWheel=sE.bind(this),this._onKeyDown=oE.bind(this),this._onTouchStart=rE.bind(this),this._onTouchMove=aE.bind(this),this._onMouseDown=nE.bind(this),this._onMouseMove=iE.bind(this),this._interceptControlDown=cE.bind(this),this._interceptControlUp=hE.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jf),this.update(),this.state=zt.NONE}update(e=null){let t=this.object.position;dn.copy(t).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),i<-Math.PI?i+=Nn:i>Math.PI&&(i-=Nn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),t.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=dn.length();r=this._clampDistance(a*this._scale);let l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(pl.origin.copy(this.object.position),pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pl.direction))<Jv?this.object.lookAt(this.target):(qf.setFromNormalAndCoplanarPoint(this.object.up,this.target),pl.intersectPlane(qf,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>nu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nu||this._lastTargetPosition.distanceToSquared(this.target)>nu?(this.dispatchEvent(jf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){dn.setFromMatrixColumn(t,0),dn.multiplyScalar(-e),this._panOffset.add(dn)}_panUp(e,t){this.screenSpacePanning===!0?dn.setFromMatrixColumn(t,1):(dn.setFromMatrixColumn(t,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(e),this._panOffset.add(dn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;dn.copy(i).sub(this.target);let o=dn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,o=Math.sqrt(n*n+i*i);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(i,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,o=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Qv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function eE(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function tE(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($f),this.state=zt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function nE(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=zt.DOLLY;break;case Ns.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=zt.ROTATE}break;case Ns.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=zt.PAN}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(iu)}function iE(s){switch(this.state){case zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function sE(s){this.enabled===!1||this.enableZoom===!1||this.state!==zt.NONE||(s.preventDefault(),this.dispatchEvent(iu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent($f))}function oE(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function rE(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=zt.TOUCH_ROTATE;break;case Bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=zt.TOUCH_PAN;break;default:this.state=zt.NONE}break;case 2:switch(this.touches.TWO){case Bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=zt.TOUCH_DOLLY_PAN;break;case Bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=zt.TOUCH_DOLLY_ROTATE;break;default:this.state=zt.NONE}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(iu)}function aE(s){switch(this._trackPointer(s),this.state){case zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=zt.NONE}}function lE(s){this.enabled!==!1&&s.preventDefault()}function cE(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hE(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var gl=class extends Ps{constructor(){super();let e=new it;e.deleteAttribute("uv");let t=new Ye({side:Lt}),n=new Ye,i=new an(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let o=new H(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new H(e,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let a=new H(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new H(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new H(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new H(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new H(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new H(e,Do(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new H(e,Do(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new H(e,Do(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new H(e,Do(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new H(e,Do(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new H(e,Do(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Do(s){let e=new ct;return e.color.setScalar(s),e}var yl=class extends nl{constructor(e){super(e),this.type=yn}parse(e){let r=function(S,E){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(E||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(E||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(E||""))}},h=`
`,u=function(S,E,v){E=E||1024;let N=S.pos,L=-1,A=0,k="",V=String.fromCharCode.apply(null,new Uint16Array(S.subarray(N,N+128)));for(;0>(L=V.indexOf(h))&&A<E&&N<S.byteLength;)k+=V,A+=V.length,N+=128,V+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(N,N+128)));return-1<L?(v!==!1&&(S.pos+=A+L+1),k+V.slice(0,L)):!1},d=function(S){let E=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,A={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},k,V;for((S.pos>=S.byteLength||!(k=u(S)))&&r(1,"no header found"),(V=k.match(E))||r(3,"bad initial token"),A.valid|=1,A.programtype=V[1],A.string+=k+`
`;k=u(S),k!==!1;){if(A.string+=k+`
`,k.charAt(0)==="#"){A.comments+=k+`
`;continue}if((V=k.match(v))&&(A.gamma=parseFloat(V[1])),(V=k.match(R))&&(A.exposure=parseFloat(V[1])),(V=k.match(N))&&(A.valid|=2,A.format=V[1]),(V=k.match(L))&&(A.valid|=4,A.height=parseInt(V[1],10),A.width=parseInt(V[2],10)),A.valid&2&&A.valid&4)break}return A.valid&2||r(3,"missing format specifier"),A.valid&4||r(3,"missing image size specifier"),A},f=function(S,E,v){let R=E;if(R<8||R>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);R!==(S[2]<<8|S[3])&&r(3,"wrong scanline width");let N=new Uint8Array(4*E*v);N.length||r(4,"unable to allocate buffer space");let L=0,A=0,k=4*R,V=new Uint8Array(4),Y=new Uint8Array(k),X=v;for(;X>0&&A<S.byteLength;){A+4>S.byteLength&&r(1),V[0]=S[A++],V[1]=S[A++],V[2]=S[A++],V[3]=S[A++],(V[0]!=2||V[1]!=2||(V[2]<<8|V[3])!=R)&&r(3,"bad rgbe scanline format");let U=0,W;for(;U<k&&A<S.byteLength;){W=S[A++];let q=W>128;if(q&&(W-=128),(W===0||U+W>k)&&r(3,"bad scanline data"),q){let re=S[A++];for(let Z=0;Z<W;Z++)Y[U++]=re}else Y.set(S.subarray(A,A+W),U),U+=W,A+=W}let K=R;for(let q=0;q<K;q++){let re=0;N[L]=Y[q+re],re+=R,N[L+1]=Y[q+re],re+=R,N[L+2]=Y[q+re],re+=R,N[L+3]=Y[q+re],L+=4}X--}return N},m=function(S,E,v,R){let N=S[E+3],L=Math.pow(2,N-128)/255;v[R+0]=S[E+0]*L,v[R+1]=S[E+1]*L,v[R+2]=S[E+2]*L,v[R+3]=1},_=function(S,E,v,R){let N=S[E+3],L=Math.pow(2,N-128)/255;v[R+0]=Pr.toHalfFloat(Math.min(S[E+0]*L,65504)),v[R+1]=Pr.toHalfFloat(Math.min(S[E+1]*L,65504)),v[R+2]=Pr.toHalfFloat(Math.min(S[E+2]*L,65504)),v[R+3]=Pr.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),x=p.width,w=p.height,y=f(g.subarray(g.pos),x,w),b,M,T;switch(this.type){case Cn:T=y.length/4;let S=new Float32Array(T*4);for(let v=0;v<T;v++)m(y,v*4,S,v*4);b=S,M=Cn;break;case yn:T=y.length/4;let E=new Uint16Array(T*4);for(let v=0;v<T;v++)_(y,v*4,E,v*4);b=E,M=yn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:x,height:w,data:b,header:p.string,gamma:p.gamma,exposure:p.exposure,type:M}}setDataType(e){return this.type=e,this}load(e,t,n,i){function o(r,a){switch(r.type){case Cn:case yn:r.colorSpace=_n,r.minFilter=Jt,r.magFilter=Jt,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,a)}return super.load(e,o,n,i)}};function Ve(s,e,t){return Math.max(e,Math.min(t,s))}function Ae(s,e,t){return s+(e-s)*t}function uE(s,e,t){return e===s?0:Ve((t-s)/(e-s),0,1)}function Ke(s,e,t){let n=uE(s,e,t);return n*n*(3-2*n)}function su(s){let e=Ve(s,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function dE(s){return s*Math.PI/180}function Kf(s){let e=Ve(s,6,24),t=Math.round(e*60),n=Math.floor(t/60),i=t%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function ou(s){return s<10.5?{key:"morning",label:"\u6E05\u6668",colorTempK:3900}:s<15.8?{key:"day",label:"\u5348\u540E",colorTempK:6200}:s<18.8?{key:"twilight",label:"\u9EC4\u660F",colorTempK:2800}:{key:"night",label:"\u96EA\u591C",colorTempK:9200}}function _l(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Lo(s,e,t){let n=1+.14*Math.sin(s*2),i=.28*Math.cos(s*2),o=-.56*Math.sin(s*2),r=Math.cos(s),a=Math.sin(s),l=a*e*n,c=r*t*n,h=e*(r*n+a*i),u=t*(-a*n+r*i),d=Math.atan2(h,u),f=e*(-a*n+2*r*i+a*o),m=t*(-r*n-2*a*i+r*o),_=h*m-u*f,g=h*h+u*u+1e-4,p=Ve(_/Math.pow(g,1.5)*.16,-.26,.26);return{x:l,z:c,heading:d,roll:p}}function Zf(s){let e=Ve(s,0,180),t=dE(180-e),n=-t,i=-t*.5,o=Ae(-3.8,0,Ke(0,175,e)),r=Ae(.02,1,Ke(22,128,e)),a=Ae(.02,1,Ke(24,152,e)),l=Ae(.76,1,Ke(24,145,e)),c=e>16;return{leftHingeRotZ:n,spineCenterRotZ:i,bookShiftX:o,pageScaleY:r,treeScaleX:a,treeScaleY:l,itemsVisible:c,cavityHeight:.32}}function It(s,e,t=42,n=1,i=1,o=!0){let r=document.createElement("canvas");r.width=s,r.height=s;let a=r.getContext("2d");e(a,s,_l(t));let l=new qt(r);return l.wrapS=Ei,l.wrapT=Ei,l.repeat.set(n,i),o&&(l.colorSpace=gt),l.needsUpdate=!0,l}function Jf(){let s=[],e=P=>(s.push(P),P),t=e(It(256,(P,C,F)=>{P.fillStyle="#E8D5B5",P.fillRect(0,0,C,C);for(let j=0;j<4200;j++){let ie=F()*C,ye=F()*C,J=.04+F()*.08;P.fillStyle=F()>.45?`rgba(148,112,72,${J})`:`rgba(255,248,232,${J})`,P.fillRect(ie,ye,1+F()*2,1+F()*1.5)}P.strokeStyle="rgba(130,96,60,0.08)",P.lineWidth=.7;for(let j=0;j<240;j++){let ie=F()*C,ye=F()*C,J=4+F()*10,fe=F()*Math.PI*2;P.beginPath(),P.moveTo(ie,ye),P.lineTo(ie+Math.cos(fe)*J,ye+Math.sin(fe)*J),P.stroke()}},101,2,2,!0)),n=e(It(256,(P,C,F)=>{P.fillStyle="#808080",P.fillRect(0,0,C,C);for(let j=0;j<5e3;j++){let ie=Math.floor(100+F()*56);P.fillStyle=`rgb(${ie},${ie},${ie})`,P.fillRect(F()*C,F()*C,2,2)}},102,2,2,!1)),i=e(It(256,(P,C,F)=>{P.fillStyle="#808080",P.fillRect(0,0,C,C);for(let j=0;j<2600;j++){let ie=Math.floor(86+F()*88);P.strokeStyle=`rgba(${ie},${ie},${ie},0.45)`,P.lineWidth=.9;let ye=F()*C,J=F()*C,fe=F()*Math.PI*2;P.beginPath(),P.moveTo(ye,J),P.lineTo(ye+Math.cos(fe)*6,J+Math.sin(fe)*6),P.stroke()}},201,2,2,!1)),o=e(It(256,(P,C)=>{let F=P.createLinearGradient(0,0,16,0);for(let j=0;j<C;j+=16){let ie=P.createLinearGradient(j,0,j+16,0);ie.addColorStop(0,"#303030"),ie.addColorStop(.5,"#efefef"),ie.addColorStop(1,"#303030"),P.fillStyle=ie,P.fillRect(j,0,16,C)}},301,3,2,!1)),r=e(It(256,(P,C,F)=>{P.fillStyle="#808080",P.fillRect(0,0,C,C);for(let j=0;j<1200;j++){let ie=Math.floor(90+F()*78);P.fillStyle=`rgba(${ie},${ie},${ie},0.28)`;let ye=F()*C,J=F()*C;P.beginPath(),P.arc(ye,J,2+F()*5,0,Math.PI*2),P.fill()}},401,1,1,!1)),a=e(It(256,(P,C,F)=>{P.fillStyle="#DED3C0",P.fillRect(0,0,C,C);for(let j=0;j<C;j+=4)P.fillStyle=j%8===0?"rgba(130,115,95,0.12)":"rgba(255,250,240,0.16)",P.fillRect(0,j,C,2),P.fillRect(j,0,2,C);for(let j=0;j<800;j++)P.fillStyle=`rgba(110,95,75,${.04+F()*.05})`,P.fillRect(F()*C,F()*C,2,2)},501,3,3,!0)),l=e(It(512,(P,C,F)=>{P.fillStyle="#6A452A",P.fillRect(0,0,C,C);for(let j=0;j<22;j++){let ie=F()*C,ye=20+F()*54;P.fillStyle=F()>.48?"rgba(146,98,60,0.12)":"rgba(46,27,15,0.16)",P.fillRect(0,ie,C,ye)}for(let j=0;j<C;j+=2){let ie=Math.sin(j*.032+F()*.18)*8+Math.cos(j*.11)*4,ye=Math.floor(zn(102+ie+(F()-.5)*14));P.fillStyle=`rgba(${ye},${Math.floor(ye*.67)},${Math.floor(ye*.42)},0.40)`,P.fillRect(0,j,C,2)}P.fillStyle="rgba(34,19,10,0.18)",P.fillRect(0,Math.floor(C*.34),C,2),P.fillRect(0,Math.floor(C*.68),C,2)},601,2,2,!0)),c=e(It(256,(P,C)=>{let F=P.createRadialGradient(C/2,C/2,C*.14,C/2,C/2,C*.46);F.addColorStop(0,"#ffffff"),F.addColorStop(.54,"#ffffff"),F.addColorStop(.76,"#6e6e6e"),F.addColorStop(1,"#000000"),P.fillStyle=F,P.fillRect(0,0,C,C)},602,1,1,!1)),h=e(It(512,(P,C,F)=>{let j=P.createRadialGradient(C/2,C/2,20,C/2,C/2,C*.52);j.addColorStop(0,"#DDF0F8"),j.addColorStop(.68,"#B8D8E8"),j.addColorStop(1,"#98BED2"),P.fillStyle=j,P.fillRect(0,0,C,C),P.strokeStyle="rgba(255,255,255,0.48)";for(let ie=0;ie<42;ie++){P.lineWidth=.7+F()*1.1,P.beginPath();let ye=C*(.25+F()*.5),J=C*(.25+F()*.5),fe=24+F()*75,D=F()*Math.PI*2;P.arc(ye,J,fe,D,D+.6+F()*1.4),P.stroke()}},701,1,1,!0)),u=e(It(128,(P,C,F)=>{P.fillStyle="#EFE6D5",P.fillRect(0,0,C,C);for(let j=0;j<C;j+=3){let ie=Math.floor(205+(F()-.5)*32);P.fillStyle=`rgb(${ie},${ie-10},${ie-26})`,P.fillRect(0,j,C,1.5)}},801,2,1,!0)),d=P=>e(It(256,(C,F)=>{let j=F/8;for(let ie=0;ie<8;ie++)C.fillStyle=ie%2===0?P:"#F5EFEB",C.fillRect(ie*j,0,j,F)},901,1,1,!0)),f=e(It(128,(P,C)=>{let F=P.createRadialGradient(C/2,C/2,6,C/2,C/2,C*.65);F.addColorStop(0,"#FFF1BD"),F.addColorStop(.6,"#F2BE5C"),F.addColorStop(1,"#B8722B"),P.fillStyle=F,P.fillRect(0,0,C,C),P.strokeStyle="#6A4428",P.lineWidth=10,P.strokeRect(5,5,C-10,C-10),P.lineWidth=6,P.beginPath(),P.moveTo(C/2,0),P.lineTo(C/2,C),P.moveTo(0,C/2),P.lineTo(C,C/2),P.stroke()},1001,1,1,!0)),m=e(It(64,(P,C)=>{let F=P.createRadialGradient(C/2,C/2,1,C/2,C/2,C*.48);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.45,"rgba(255,255,255,0.88)"),F.addColorStop(.8,"rgba(245,250,255,0.28)"),F.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=F,P.fillRect(0,0,C,C)},1101,1,1,!0)),_=P=>e(It(512,(C,F,j)=>{let ie=C.createRadialGradient(F*(P==="left"?.62:.38),F*.52,F*.08,F*.5,F*.5,F*.72);ie.addColorStop(0,"#F6F1E8"),ie.addColorStop(.65,"#ECE5DA"),ie.addColorStop(1,"#DFD7CC"),C.fillStyle=ie,C.fillRect(0,0,F,F);for(let J=0;J<28;J++){let fe=j()*F,D=j()*F,le=38+j()*90,ne=C.createRadialGradient(fe,D,2,fe,D,le);ne.addColorStop(0,j()>.45?"rgba(176,192,208,0.11)":"rgba(255,253,248,0.18)"),ne.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=ne,C.fillRect(fe-le,D-le,le*2,le*2)}for(let J=0;J<4200;J++){let fe=.025+j()*.045;C.fillStyle=j()>.5?`rgba(128,112,92,${fe})`:`rgba(255,253,249,${fe})`,C.fillRect(j()*F,j()*F,2.2,1.6)}let ye=P==="left"?C.createLinearGradient(F,0,F-110,0):C.createLinearGradient(0,0,110,0);ye.addColorStop(0,"rgba(84,64,44,0.32)"),ye.addColorStop(.28,"rgba(104,82,60,0.13)"),ye.addColorStop(1,"rgba(243,236,224,0)"),C.fillStyle=ye,C.fillRect(0,0,F,F),C.strokeStyle="rgba(156,132,104,0.28)",C.lineWidth=4,C.strokeRect(12,12,F-24,F-24)},P==="left"?1201:1202,1,1,!0)),g=e(It(512,(P,C,F)=>{P.fillStyle="#7D7266",P.fillRect(0,0,C,C);let j=16,ie=C/j;for(let J=0;J<j;J++){let fe=-(J%2)*20;for(;fe<C;){let D=34+Math.floor(F()*18),le=Math.floor((F()-.5)*30),ne=Math.floor((F()-.5)*10);P.fillStyle=`rgb(${zn(184+le+ne)},${zn(173+le)},${zn(158+le-ne)})`,P.fillRect(fe+2,J*ie+2,D-4,ie-4),P.fillStyle="rgba(255,250,242,0.16)",P.fillRect(fe+3,J*ie+2,D-6,2),fe+=D}}let ye=P.createRadialGradient(C*.5,C*.5,C*.31,C*.5,C*.5,C*.52);ye.addColorStop(0,"rgba(244,238,230,0)"),ye.addColorStop(.76,"rgba(244,238,230,0.06)"),ye.addColorStop(1,"rgba(244,238,230,0.82)"),P.fillStyle=ye,P.fillRect(0,0,C,C)},1210,1,1,!0)),p=e(It(256,(P,C)=>{let F=P.createRadialGradient(C*.5,C*.5,C*.26,C*.5,C*.5,C*.49);F.addColorStop(0,"#ffffff"),F.addColorStop(.76,"#ffffff"),F.addColorStop(.92,"#777777"),F.addColorStop(1,"#000000"),P.fillStyle=F,P.fillRect(0,0,C,C)},1211,1,1,!1)),x=e(It(256,(P,C)=>{P.fillStyle="#E6D6BC",P.fillRect(0,0,C,C);let F=C/2,j=C/2;P.strokeStyle="rgba(130,104,76,0.32)",P.lineWidth=2;for(let ie of[34,62,92,118])P.beginPath(),P.arc(F,j,ie,0,Math.PI*2),P.stroke();for(let ie=0;ie<16;ie++){let ye=ie/16*Math.PI*2;P.beginPath(),P.moveTo(F+Math.cos(ye)*34,j+Math.sin(ye)*34),P.lineTo(F+Math.cos(ye)*124,j+Math.sin(ye)*124),P.stroke()}},1301,1,1,!0)),w=e(It(128,(P,C,F)=>{P.fillStyle="#E5DAC8",P.fillRect(0,0,C,C);let j=8,ie=C/j,ye=C/4;for(let J=0;J<j;J++){let fe=J%2*(ye*.5);for(let D=-1;D<5;D++){let le=Math.floor(F()*24-12);P.fillStyle=`rgb(${156+le},${76+Math.floor(le*.5)},${59+Math.floor(le*.4)})`,P.fillRect(D*ye+fe+2,J*ie+2,ye-4,ie-4)}}},1401,1,1,!0)),y=e(It(128,(P,C)=>{let F=P.createRadialGradient(C/2,C/2,4,C/2,C/2,C*.48);F.addColorStop(0,"rgba(26,18,14,0.68)"),F.addColorStop(.52,"rgba(34,25,19,0.32)"),F.addColorStop(1,"rgba(34,25,19,0)"),P.fillStyle=F,P.fillRect(0,0,C,C)},1501,1,1,!0)),b=e(It(64,(P,C)=>{let F=P.createRadialGradient(C/2,C/2,1,C/2,C/2,C*.5);F.addColorStop(0,"rgba(255,244,204,0.92)"),F.addColorStop(.32,"rgba(255,196,102,0.45)"),F.addColorStop(.7,"rgba(255,160,72,0.12)"),F.addColorStop(1,"rgba(255,160,72,0)"),P.fillStyle=F,P.fillRect(0,0,C,C)},1601,1,1,!0)),M=e(It(128,(P,C)=>{P.fillStyle="#E8D5B5",P.fillRect(0,0,C,C),P.strokeStyle="#6C4830",P.lineWidth=8,P.strokeRect(6,6,C-12,C-12),P.fillStyle="#9E4A3B",P.beginPath(),P.arc(C/2,C/2,24,0,Math.PI*2),P.fill(),P.fillStyle="#FAF6F0",P.beginPath(),P.arc(C/2,C/2-2,10,0,Math.PI*2),P.fill()},1701,1,1,!0)),T=e(It(256,(P,C,F)=>{P.fillStyle="#5D3E28",P.fillRect(0,0,C,C);let j=8,ie=8,ye=C/j,J=C/ie;for(let fe=0;fe<j;fe++){let D=fe%2*(J*.5);for(let le=-1;le<=ie;le++){let ne=le*J+D,$=fe*ye,me=Math.floor((F()-.5)*26),we=zn(116+me),Ie=zn(78+Math.floor(me*.72)),I=zn(50+Math.floor(me*.55));P.fillStyle=`rgb(${we},${Ie},${I})`,P.beginPath(),P.moveTo(ne+1,$),P.lineTo(ne+J-1,$),P.lineTo(ne+J-1,$+ye*.74),P.quadraticCurveTo(ne+J*.5,$+ye*1.1,ne+1,$+ye*.74),P.closePath(),P.fill(),P.strokeStyle="rgba(42,24,14,0.48)",P.lineWidth=1.6,P.stroke()}}},1801,2.2,2,!0)),S=e(It(256,(P,C)=>{P.fillStyle="#484848",P.fillRect(0,0,C,C);let F=8,j=8,ie=C/F,ye=C/j;for(let J=0;J<F;J++){let fe=J%2*(ye*.5);for(let D=-1;D<=j;D++){let le=D*ye+fe,ne=J*ie,$=P.createLinearGradient(0,ne,0,ne+ie);$.addColorStop(0,"#606060"),$.addColorStop(.8,"#e6e6e6"),$.addColorStop(1,"#252525"),P.fillStyle=$,P.fillRect(le+1,ne,ye-2,ie-1)}}},1802,2.2,2,!1)),E=e(It(256,(P,C,F)=>{P.fillStyle="#EDE0C8",P.fillRect(0,0,C,C);for(let ie=0;ie<2400;ie++){let ye=.03+F()*.05;P.fillStyle=F()>.5?`rgba(148,120,88,${ye})`:`rgba(255,250,240,${ye})`,P.fillRect(F()*C,F()*C,2,2)}let j=Math.floor(C*.76);P.fillStyle="#A87B51",P.fillRect(0,j,C,C-j),P.strokeStyle="rgba(72,46,24,0.36)",P.lineWidth=2;for(let ie=0;ie<C;ie+=24)P.beginPath(),P.moveTo(ie,j),P.lineTo(ie,C),P.stroke();P.fillStyle="#6A4428",P.fillRect(0,j-4,C,8)},1901,1,1,!0)),v=e(It(256,(P,C,F)=>{P.fillStyle="#C9BFB0",P.fillRect(0,0,C,C);let j=5,ie=C/j;for(let ye=0;ye<j;ye++){let J=ye%2*-18;for(;J<C;){let fe=34+F()*34,D=Math.floor((F()-.5)*32);P.fillStyle=`rgb(${138+D},${128+Math.floor(D*.9)},${116+Math.floor(D*.8)})`,P.fillRect(J+2,ye*ie+2,fe-4,ie-4),J+=fe}}},2001,2,1,!0)),R=e(It(256,(P,C,F)=>{P.fillStyle="#383838",P.fillRect(0,0,C,C);let j=5,ie=C/j;for(let ye=0;ye<j;ye++){let J=ye%2*-18;for(;J<C;){let fe=34+F()*34,D=Math.floor(175+F()*55);P.fillStyle=`rgb(${D},${D},${D})`,P.fillRect(J+3,ye*ie+3,fe-6,ie-6),J+=fe}}},2002,2,1,!1)),N=e(It(256,(P,C,F)=>{P.fillStyle="#B8895B",P.fillRect(0,0,C,C);let j=10,ie=C/j;for(let ye=0;ye<j;ye++){let J=Math.floor((F()-.5)*20),fe=ye*ie,D=P.createLinearGradient(0,fe,0,fe+ie);D.addColorStop(0,`rgb(${zn(192+J)},${zn(148+J)},${zn(102+J)})`),D.addColorStop(.86,`rgb(${zn(168+J)},${zn(126+J)},${zn(82+J)})`),D.addColorStop(1,"rgb(98,66,40)"),P.fillStyle=D,P.fillRect(0,fe,C,ie);let le=(ye*73+31)%(C-32)+16;P.fillStyle="rgba(72,46,24,0.34)",P.fillRect(le,fe,2,ie)}},2101,1.5,1.5,!0)),L=e(It(256,(P,C)=>{let j=C/10;for(let ie=0;ie<10;ie++){let ye=ie*j,J=P.createLinearGradient(0,ye,0,ye+j);J.addColorStop(0,"#9a9a9a"),J.addColorStop(.85,"#efefef"),J.addColorStop(1,"#303030"),P.fillStyle=J,P.fillRect(0,ye,C,j)}},2102,1.5,1.5,!1)),A=e(It(256,(P,C,F)=>{P.fillStyle="#E6DDD0",P.fillRect(0,0,C,C);let j=C/2,ie=C/2,ye=[28,52,76,100,124];for(let J=0;J<ye.length-1;J++){let fe=ye[J],D=ye[J+1],le=12+J*4;for(let ne=0;ne<le;ne++){let $=ne/le*Math.PI*2+J%2*.14,me=(ne+1)/le*Math.PI*2+J%2*.14,we=Math.floor((F()-.5)*26);P.fillStyle=`rgb(${212+we},${198+Math.floor(we*.9)},${178+Math.floor(we*.8)})`,P.beginPath(),P.arc(j,ie,D-1.5,$+.015,me-.015),P.arc(j,ie,fe+1.5,me-.015,$+.015,!0),P.closePath(),P.fill()}}P.fillStyle="#C9BBA4",P.beginPath(),P.arc(j,ie,26,0,Math.PI*2),P.fill()},2201,1,1,!0)),k=e(It(512,(P,C)=>{P.fillStyle="#C99640",P.fillRect(0,0,C,C);let F=8,j=C/F;for(let ie=0;ie<F;ie++){let ye=ie*j;P.fillStyle="#E8B85B",P.fillRect(ye+2,12,j-4,C-24),P.fillStyle="#F5EFEB",P.fillRect(ye+8,28,j-16,C-56),P.strokeStyle=ie%2===0?"#9E4A3B":"#3D6A53",P.lineWidth=4,P.strokeRect(ye+12,34,j-24,C-68),P.fillStyle="#D9A04B",P.beginPath(),P.moveTo(ye+j*.5,C*.34),P.lineTo(ye+j*.62,C*.5),P.lineTo(ye+j*.5,C*.66),P.lineTo(ye+j*.38,C*.5),P.closePath(),P.fill()}},2301,1,1,!0)),V=(P,C)=>e(It(256,(F,j)=>{F.fillStyle=P,F.fillRect(0,0,j,j),F.strokeStyle="rgba(20,10,8,0.18)",F.lineWidth=2;for(let ie=0;ie<j;ie+=12)F.beginPath(),F.moveTo(ie,0),F.lineTo(ie,j),F.stroke();F.strokeStyle=C,F.lineWidth=8,F.strokeRect(10,12,j-20,j-24),F.lineWidth=3,F.strokeRect(20,22,j-40,j-44)},2401,1,1,!0)),Y=V("#9E3F32","#E3AC52"),X=V("#2E5943","#E3AC52"),U=_("left"),W=_("right"),K=d("#9E4A3B"),q=d("#3D6A53"),re=e(It(256,(P,C)=>{let F=["#9E4A3B","#F5EFEB","#3D6A53","#F5EFEB"],j=C/12;for(let ie=0;ie<12;ie++)P.fillStyle=F[ie%F.length],P.fillRect(ie*j,0,j,C)},902,1,1,!0)),Z={woodDesk:new Ye({map:l,roughness:.64,metalness:.05,envMapIntensity:.85,bumpMap:n,bumpScale:.01}),bookCover:new Ye({color:3891791,map:i,bumpMap:i,bumpScale:.025,roughness:.9,metalness:.02}),bookSpineGold:new Ye({color:14262347,bumpMap:r,bumpScale:.02,roughness:.3,metalness:.82}),pageEdge:new Ye({map:u,roughness:.92,metalness:0}),paperSnow:new Ye({color:16117739,bumpMap:n,bumpScale:.018,roughness:.93,metalness:0}),pageLinen:new Ye({map:a,bumpMap:n,bumpScale:.016,roughness:.95,metalness:0}),pageTopLeft:new Ye({map:U,bumpMap:n,bumpScale:.015,roughness:.94}),pageTopRight:new Ye({map:W,bumpMap:n,bumpScale:.015,roughness:.94}),plazaStone:new Ye({map:x,bumpMap:n,bumpScale:.022,roughness:.9}),brick:new Ye({map:w,bumpMap:n,bumpScale:.032,roughness:.88}),scissorBlue:new Ye({color:3894927,roughness:.42,metalness:.08}),stoneBase:new Ye({color:9339767,bumpMap:n,bumpScale:.03,roughness:.92}),coal:new Ye({color:2500910,roughness:.88,metalness:.12}),kraft:new Ye({map:t,bumpMap:n,bumpScale:.02,roughness:.88,metalness:0}),corrugatedBrown:new Ye({color:11633494,bumpMap:o,bumpScale:.045,roughness:.86,metalness:.02}),cottageWood:new Ye({color:12751716,bumpMap:o,bumpScale:.024,roughness:.85,metalness:.02}),feltGreen:new Ye({color:4024915,bumpMap:i,bumpScale:.032,roughness:.92,metalness:0}),feltGreenLight:new Ye({color:5210984,bumpMap:i,bumpScale:.028,roughness:.9,metalness:0}),crimson:new Ye({color:10373691,bumpMap:i,bumpScale:.026,roughness:.86,metalness:.02}),twilightBlue:new Ye({color:2307142,bumpMap:i,bumpScale:.02,roughness:.72,metalness:.14}),goldFoil:new Ye({color:14920786,bumpMap:r,bumpScale:.022,roughness:.28,metalness:.8,emissive:7029512,emissiveIntensity:.2}),cotton:new Ye({color:16513267,bumpMap:i,bumpScale:.036,roughness:.98,metalness:0}),ice:new Ye({map:h,roughness:.18,metalness:.16,emissive:2247266,emissiveIntensity:.08}),awningRed:new Ye({map:K,bumpMap:i,bumpScale:.018,roughness:.88,side:rt}),awningGreen:new Ye({map:q,bumpMap:i,bumpScale:.018,roughness:.88,side:rt}),awningTri:new Ye({map:re,bumpMap:i,bumpScale:.018,roughness:.88,side:rt}),windowGlow:new Ye({map:f,roughness:.45,emissive:16758860,emissiveMap:f,emissiveIntensity:.5}),lanternBulb:new Ye({color:16770208,emissive:16758850,emissiveIntensity:.8,roughness:.25}),barkDark:new Ye({color:7096368,bumpMap:n,bumpScale:.025,roughness:.9}),metalDark:new Ye({color:3883335,roughness:.42,metalness:.68}),brass:new Ye({color:13211200,roughness:.32,metalness:.78}),contactShadow:new ct({map:y,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,opacity:.86}),marketSign:new Ye({map:M,roughness:.86}),headlampBeam:new ct({color:16769180,transparent:!0,opacity:0,side:rt,depthWrite:!1,blending:dt}),shingleRoof:new Ye({map:T,bumpMap:S,bumpScale:.055,roughness:.88,metalness:.02}),tudorWall:new Ye({map:E,bumpMap:n,bumpScale:.024,roughness:.9,metalness:0}),stonePlinth:new Ye({map:v,bumpMap:R,bumpScale:.048,roughness:.92,metalness:.02}),woodClapboard:new Ye({map:N,bumpMap:L,bumpScale:.036,roughness:.86,metalness:.02}),plazaTile:new Ye({map:A,bumpMap:n,bumpScale:.026,roughness:.9,metalness:0}),marketCourtyard:new Ye({map:g,alphaMap:p,bumpMap:n,bumpScale:.02,transparent:!0,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),carouselFrieze:new Ye({map:k,bumpMap:r,bumpScale:.018,roughness:.45,metalness:.42}),coachSideRed:new Ye({map:Y,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14}),coachSideGreen:new Ye({map:X,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14})},ge=new Rt({color:10373691,transparent:!0,opacity:.78});return{materials:Z,softDotMap:m,glowHaloMap:b,foldLineMaterial:ge,attachFoldLines(P,C){if(!P||!P.geometry)return;let F=new rn(P.geometry,24),j=new Ht(F,ge);j.visible=!1,j.renderOrder=4,P.add(j),C.push(j)},dispose(){s.forEach(P=>P.dispose()),Object.values(Z).forEach(P=>P.dispose()),ge.dispose()}}}function zn(s){return Math.max(0,Math.min(255,s))}var Ir=new z;function Kn(s,e,t,n,i,o){let r=2*Math.PI*i/4,a=Math.max(o-2*i,0),l=Math.PI/4;Ir.copy(e),Ir[n]=0,Ir.normalize();let c=.5*r/(r+a),h=1-Ir.angleTo(s)/l;return Math.sign(Ir[t])===1?h*c:a/(r+a)+c+c*(1-h)}var vl=class extends it{constructor(e=1,t=1,n=1,i=2,o=.1){if(i=i*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,i,i,i),i===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new z,l=new z,c=new z(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new z,_=.5/i;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*o,h[g+1]=c.y*Math.sign(a.y)+l.y*o,h[g+2]=c.z*Math.sign(a.z)+l.z*o,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=Kn(m,l,"z","y",o,n),d[p+1]=1-Kn(m,l,"y","z",o,t);break;case 1:m.set(-1,0,0),d[p+0]=1-Kn(m,l,"z","y",o,n),d[p+1]=1-Kn(m,l,"y","z",o,t);break;case 2:m.set(0,1,0),d[p+0]=1-Kn(m,l,"x","z",o,e),d[p+1]=Kn(m,l,"z","x",o,n);break;case 3:m.set(0,-1,0),d[p+0]=1-Kn(m,l,"x","z",o,e),d[p+1]=1-Kn(m,l,"z","x",o,n);break;case 4:m.set(0,0,1),d[p+0]=1-Kn(m,l,"x","y",o,e),d[p+1]=1-Kn(m,l,"y","x",o,t);break;case 5:m.set(0,0,-1),d[p+0]=Kn(m,l,"x","y",o,e),d[p+1]=1-Kn(m,l,"y","x",o,t);break}}};function Le(s,e,t,n=.04,i=2){let o=Math.min(s,e,t)*.42,r=Math.max(.002,Math.min(n,o));return new vl(s,e,t,i,r)}var Ho=7.6,hi=10.2,Zn=.28,Jn=.14,Vi=.16,wi=13.8;function ep(s,e){let t=s.materials,n=new De;n.name="craft-desk";let i=new ze(wi-.04,wi+.08,.38,84),o=new H(i,t.woodDesk);o.position.set(0,-.61,0),o.receiveShadow=!0,n.add(o);let r=new H(new $t(wi-.16,.042,10,96),t.brass);r.rotation.x=Math.PI*.5,r.position.set(0,-.416,0),r.receiveShadow=!0,n.add(r);let a=new Ye({color:3875862,roughness:.72,metalness:.04}),l=new H(new ze(wi-.25,wi-1.1,.72,64),a);l.position.set(0,-1.16,0),n.add(l);let c=new H(new ze(wi-1.9,wi-3.2,2.2,48),a);c.position.set(0,-2.6,0),n.add(c),mE(n,t,-9.65,-.4,2.55,.62),au(n,t,-9.35,-.27,-1.45,14262347,.34),au(n,t,-9.65,-.27,-2.25,4024915,.16),au(n,t,-9.2,-.27,-.68,10373691,.48),ru(n,t,-10.15,-.395,.25,.48,.22),ru(n,t,-10.65,-.395,1.38,.38,-.45),ru(n,t,-9.25,-.395,.92,.32,.85),vE(n,t,-9.05,-.396,1.65,.42),xE(n,t,9.25,.34,-1.95);let h=gE(n,t,10.12,-.42,.18,s.softDotMap),u=yE(n,t,10.02,-.42,1.92);EE(n,t,9.45,-.31,2.68,-.42),_E(n,t,9.3,-.402,3.58,-.54),ME(n,t);let d=fE(n,s.softDotMap),f=new De;f.name="layer-book-casing";let m=Qf(t,"right",e);f.add(m);let _=new De;_.name="right-page-surface",_.position.set(0,0,0),f.add(_);let g=new De;g.name="left-page-hinge",g.position.set(0,Vi,0);let p=new De;p.position.set(0,-Vi,0);let x=Qf(t,"left",e);p.add(x),g.add(p);let w=new De;w.name="left-page-surface",w.position.set(0,-Vi,0),g.add(w),f.add(g);let y=new De,b=new H(new it(.52,.14,hi+.62),t.bookCover);b.position.set(0,-Zn-Jn*.5,0),b.receiveShadow=!0,b.castShadow=!0,y.add(b);for(let N of[-3.4,-1.1,1.1,3.4]){let L=new H(new it(.54,.15,.15),t.bookSpineGold);L.position.set(0,-Zn-Jn*.5,N),y.add(L)}let M=new H(new it(Jn,Vi*2+Zn*2+Jn,hi+.62),t.bookCover);M.position.set(-.08,Vi,0),M.visible=!1,y.add(M),f.add(y);let T=new De;T.name="spine-vfold-center",T.position.set(0,Vi,0),f.add(T);let S=new H(new Et(.18,hi-.12),t.kraft);S.rotation.x=-Math.PI/2,S.position.set(0,.002,0),S.receiveShadow=!0,f.add(S);let E=new H(new it(.24,.016,1.38),t.crimson);E.position.set(.02,-.26,hi*.5+.56),E.rotation.x=.16,E.castShadow=!0,f.add(E);function v(N){let L=Zf(N);return g.rotation.z=L.leftHingeRotZ,T.rotation.z=L.spineCenterRotZ,f.position.x=L.bookShiftX,M.visible=N<75,M.position.x=N<15?0:-.14,L}function R(N,L,A){u.update(N,L),h.update(N),d.update(N,L,A)}return{deskGroup:n,bookRoot:f,rightPageSurface:_,leftPageSurface:w,spineCenterGroup:T,leftHinge:g,updateOpenAngle:v,updateDeskAtmosphere:R}}function fE(s,e){let t=new De;t.name="desk-cloud-sea",t.userData.noBatch=!0,t.userData.clipIgnore=!0;let n=`
    varying vec3 vWorldPos;
    varying vec2 vLocalXZ;
    void main() {
      vLocalXZ = position.xy;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,i=({innerR:L,peakR:A,outerR:k,baseAlpha:V,speed:Y,scale:X})=>new ft({transparent:!0,depthWrite:!1,side:rt,uniforms:{uTime:{value:0},uColorCore:{value:new ee(14477558)},uColorOuter:{value:new ee(5402260)},uGlowColor:{value:new ee(16768936)},uOpacity:{value:V},uInnerR:{value:L},uPeakR:{value:A},uOuterR:{value:k},uSpeed:{value:Y},uScale:{value:X}},vertexShader:n,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColorCore;
        uniform vec3 uColorOuter;
        uniform vec3 uGlowColor;
        uniform float uOpacity;
        uniform float uInnerR;
        uniform float uPeakR;
        uniform float uOuterR;
        uniform float uSpeed;
        uniform float uScale;
        varying vec2 vLocalXZ;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.04 + vec2(1.7, 9.2);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          float r = length(vLocalXZ);
          float ang = atan(vLocalXZ.y, vLocalXZ.x);
          // \u67D4\u548C\u5F84\u5411\u5305\u7EDC\uFF1A\u7D27\u8D34\u5706\u684C\u8FB9\u7F18\u5185\u4FA7\u5E73\u6ED1\u6DE1\u5165\uFF0C\u5411\u5916\u94FA\u5F00\u81F3\u8FDC\u666F\u5C71\u811A\u67D4\u5316\u6D88\u9690
          float fadeIn = smoothstep(uInnerR, uPeakR, r);
          float fadeOut = 1.0 - smoothstep(uPeakR + 1.2, uOuterR, r);
          float radialMask = fadeIn * fadeOut;
          if (radialMask < 0.002) discard;

          vec2 flowA = vLocalXZ * uScale + vec2(uTime * uSpeed, -uTime * uSpeed * 0.62);
          vec2 flowB = vLocalXZ * (uScale * 1.75) + vec2(-uTime * uSpeed * 0.55, uTime * uSpeed * 0.48);
          float n1 = fbm(flowA);
          float n2 = fbm(flowB + vec2(sin(ang * 3.0) * 0.35, cos(ang * 3.0) * 0.35));
          float cloud = smoothstep(0.24, 0.82, n1 * 0.65 + n2 * 0.45);

          float rimProximity = 1.0 - smoothstep(uInnerR, uPeakR + 3.2, r);
          vec3 col = mix(uColorOuter, uColorCore, clamp(cloud * 0.85 + rimProximity * 0.35, 0.0, 1.0));
          // \u684C\u6CBF\u5904\u8F7B\u5EA6\u627F\u63A5\u7ACB\u4F53\u4E66\u4E0E\u684C\u9762\u70DB\u5149\u7684\u6696\u8272\u6563\u5C04\uFF0C\u5B9E\u73B0\u5149\u5F71\u7EDF\u4E00
          col = mix(col, uGlowColor, rimProximity * 0.24 * cloud);

          float alpha = radialMask * (0.28 + 0.72 * cloud) * uOpacity;
          gl_FragColor = vec4(col, alpha);
        }
      `}),o=i({innerR:11.4,peakR:14.3,outerR:31,baseAlpha:.92,speed:.08,scale:.125}),r=new Ui(11.2,31.2,96,10),a=new H(r,o);a.rotation.x=-Math.PI*.5,a.position.y=-.84,t.add(a);let l=i({innerR:12.15,peakR:13.9,outerR:22,baseAlpha:.78,speed:.13,scale:.17}),c=new Ui(12,22.2,96,6),h=new H(c,l);h.rotation.x=-Math.PI*.5,h.position.y=-.32,t.add(h);let u=pE(),d=[],f=36;for(let L=0;L<f;L++){let A=L/f*Math.PI*2+L%3*.05,k=L%2===1,V=k?wi+1.55+L%5*.32:wi-.15+L%4*.28,Y=k?-.38+L%3*.24:-.48+L%3*.18,X=k?7.6+L%4*1.1:5.4+L%3*.85,U=X*(k?.44:.36),W=new Qt({map:u||e||null,color:14477558,transparent:!0,opacity:k?.36:.44,depthWrite:!1}),K=new en(W);K.position.set(Math.cos(A)*V,Y,Math.sin(A)*V),K.scale.set(X,U,1),t.add(K),d.push({sp:K,mat:W,a:A,rad:V,baseY:Y,baseOpacity:k?.34:.42,phase:L*.67,speed:(k?.012:.018)*(L%2===0?1:-1)})}let m=56,_=new Float32Array(m*3),g=[];for(let L=0;L<m;L++){let A=L/m*Math.PI*2+L%7*.19,k=wi-.4+L*37%100/100*4.4,V=-.45+L*53%100/100*1.9;_[L*3]=Math.cos(A)*k,_[L*3+1]=V,_[L*3+2]=Math.sin(A)*k,g.push({a:A,rad:k,phase:L*.71,speed:.14+L%5*.04})}let p=new qe;p.setAttribute("position",new Qe(_,3));let x=new Ot({size:.34,map:e||null,color:16770228,transparent:!0,opacity:.42,depthWrite:!1,blending:dt}),w=new Ct(p,x);t.add(w),s.add(t);let y=["papercraft","steampunk","constellation","candyland","inkwinter","aurora"],b={papercraft:new ee(15660025),steampunk:new ee(15060904),constellation:new ee(10467560),candyland:new ee(16442862),inkwinter:new ee(15133930),aurora:new ee(13823736)},M={papercraft:new ee(8956108),steampunk:new ee(11963226),constellation:new ee(6520248),candyland:new ee(13146554),inkwinter:new ee(9414829),aurora:new ee(8177886)},T={papercraft:new ee(11848416),steampunk:new ee(10384456),constellation:new ee(3822218),candyland:new ee(14530768),inkwinter:new ee(10926524),aurora:new ee(7183288)},S={papercraft:new ee(2637404),steampunk:new ee(4861725),constellation:new ee(1450566),candyland:new ee(5387348),inkwinter:new ee(2505024),aurora:new ee(1985118)},E={papercraft:new ee(16768934),steampunk:new ee(16763256),constellation:new ee(13098239),candyland:new ee(16767210),inkwinter:new ee(16180936),aurora:new ee(9629924)},v=new ee,R=new ee,N=(L,A,k)=>{let V=0;for(let X of y)V+=k[X]||0;let Y=V>1e-5?1/V:1;L.setRGB(0,0,0);for(let X of y){let U=(k[X]||0)*Y;if(U>1e-5){let W=A[X];L.r+=W.r*U,L.g+=W.g*U,L.b+=W.b*U}}};return{update(L,A,k){o.uniforms.uTime.value=L,l.uniforms.uTime.value=L*1.15;let V=k||{papercraft:1},Y=Ve(A||0,0,1);N(v,b,V),N(R,M,V),o.uniforms.uColorCore.value.copy(v).lerp(R,Y),l.uniforms.uColorCore.value.copy(o.uniforms.uColorCore.value),N(v,T,V),N(R,S,V),o.uniforms.uColorOuter.value.copy(v).lerp(R,Y),l.uniforms.uColorOuter.value.copy(o.uniforms.uColorOuter.value),N(o.uniforms.uGlowColor.value,E,V),l.uniforms.uGlowColor.value.copy(o.uniforms.uGlowColor.value),x.color.copy(o.uniforms.uGlowColor.value),x.opacity=Ae(.28,.56,Y);for(let U=0;U<d.length;U++){let W=d[U],K=W.a+L*W.speed;W.sp.position.set(Math.cos(K)*W.rad,W.baseY+Math.sin(L*.45+W.phase)*.12,Math.sin(K)*W.rad),W.mat.color.copy(o.uniforms.uColorCore.value),W.mat.opacity=W.baseOpacity*(.86+Math.sin(L*.6+W.phase)*.14)}let X=p.attributes.position;for(let U=0;U<m;U++){let W=g[U],K=(L*W.speed+W.phase)%1,q=W.a+Math.sin(L*.25+W.phase)*.08;X.setXYZ(U,Math.cos(q)*W.rad,-.42+K*2.1,Math.sin(q)*W.rad)}X.needsUpdate=!0}}}function pE(){if(typeof document>"u")return null;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d");t.clearRect(0,0,s,s);let n=[[128,134,96,.52],[82,142,68,.42],[174,140,68,.42],[108,108,62,.38],[152,112,58,.36]];for(let[o,r,a,l]of n){let c=t.createRadialGradient(o,r,a*.08,o,r,a);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.55,`rgba(255,255,255,${l*.45})`),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(o,r,a,0,Math.PI*2),t.fill()}let i=new qt(e);return i.colorSpace=gt,i.needsUpdate=!0,i}function Qf(s,e,t){let n=new De,i=e==="right"?1:-1,o=Ho+.36,r=hi+.6,a=i*(o*.5+.04),l=new H(Le(o,Jn,r,.055,2),s.bookCover);l.position.set(a,-Zn-Jn*.5,0),l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=new H(Le(o+.03,.032,r+.03,.014,2),s.bookSpineGold);if(c.position.set(a,-Zn-.014,0),n.add(c),e==="left"){let _=new H(new it(o-1.15,.024,r-1.35),s.bookSpineGold);_.position.set(a,-Zn-Jn-.008,0),n.add(_);let g=new H(new it(o-1.38,.03,r-1.58),s.bookCover);g.position.set(a,-Zn-Jn-.01,0),n.add(g);let p=new H(new ze(1.05,1.05,.036,28),s.bookSpineGold);p.position.set(a,-Zn-Jn-.014,-.35),n.add(p);let x=new H(new ze(.84,.84,.04,24),s.crimson);x.position.set(a,-Zn-Jn-.015,-.35),n.add(x)}for(let _ of[-1,1]){let g=new H(Le(.68,Jn+.025,.68,.04,2),s.bookSpineGold);g.position.set(i*(o-.24),-Zn-Jn*.5,_*(r*.5-.26)),n.add(g)}let h=e==="left"?s.pageTopLeft:s.pageTopRight,u=[s.pageEdge,s.pageEdge,h,s.pageLinen,s.pageEdge,s.pageEdge],d=Ho-.08,f=new H(new it(d,Zn,hi),u);f.position.set(i*(d*.5+.08),-Zn*.5,0),f.castShadow=!0,f.receiveShadow=!0,n.add(f);for(let _ of[.05,.11]){let g=new H(new it(d-_*.9,.028,hi-_*.5),s.paperSnow);g.position.set(i*(d*.5+.08),-_*1.4,0),g.receiveShadow=!0,n.add(g)}let m=new Ht(new rn(f.geometry,30),new Rt({color:10373691,transparent:!0,opacity:.55}));return m.visible=!1,f.add(m),t.push(m),n}function mE(s,e,t,n,i,o){let r=new De;r.position.set(t,n,i),r.rotation.y=o;let a=new it(.15,.036,2.35),l=new H(a,e.metalDark);l.position.set(.075,.02,.62),l.rotation.y=-.13,l.castShadow=!0;let c=new H(a,e.metalDark);c.position.set(-.075,.052,.62),c.rotation.y=.13,c.castShadow=!0;let h=new $t(.36,.075,10,22),u=new H(h,e.brass);u.rotation.x=Math.PI/2,u.scale.set(1,1.18,1),u.position.set(-.34,.072,-.78),u.castShadow=!0;let d=new H(h,e.brass);d.rotation.x=Math.PI/2,d.scale.set(1,1.18,1),d.position.set(.34,.072,-.78),d.castShadow=!0;let f=new H(new ze(.08,.08,.1,12),e.brass);f.position.set(0,.048,.12),r.add(l,c,u,d,f),s.add(r)}function ru(s,e,t,n,i,o,r){let a=new De;a.position.set(t,n,i),a.rotation.y=r;for(let c=0;c<5;c++){let h=c/5*Math.PI*2,u=new H(new wt(o*.34,o,4),e.kraft);u.rotation.z=-Math.PI*.5,u.rotation.y=h,u.position.set(Math.cos(h)*o*.42,.08,-Math.sin(h)*o*.42),u.scale.set(1,1,.42),u.castShadow=!0,a.add(u)}let l=new H(new ze(o*.2,o*.32,.14,5),e.paperSnow);l.position.y=.08,a.add(l),s.add(a)}function gE(s,e,t,n,i,o){let r=new De;r.position.set(t,n,i),r.userData.noBatch=!0;let a=new Ye({color:14273464,roughness:.58,metalness:.04}),l=new Ye({color:4926234,roughness:.24,metalness:.08}),c=new H(new ze(.56,.5,.92,24),a);c.position.y=.46,c.castShadow=!0,c.receiveShadow=!0,r.add(c);let h=new H(new $t(.54,.04,8,24),a);h.rotation.x=Math.PI*.5,h.position.y=.91,r.add(h);let u=new H(new Ka(.5,20),l);u.rotation.x=-Math.PI*.5,u.position.y=.85,r.add(u);let d=new H(new $t(.26,.065,8,18,Math.PI*1.15),a);d.rotation.z=-Math.PI*.57,d.position.set(.52,.48,0),d.castShadow=!0,r.add(d);let f=[];for(let m=0;m<3;m++){let _=new Qt({map:o||null,color:16774374,transparent:!0,opacity:.16,depthWrite:!1}),g=new en(_);g.scale.set(.55,.72,1),r.add(g),f.push({sp:g,mat:_,phase:m/3})}return s.add(r),{update(m){for(let _ of f){let g=(m*.26+_.phase)%1;_.sp.position.set(Math.sin(m*1.4+_.phase*6.28)*.14*g,.95+g*1.15,Math.cos(m*1.1+_.phase*6.28)*.1*g);let p=Ae(.38,.95,g);_.sp.scale.set(p,p*1.25,1),_.mat.opacity=Math.sin(g*Math.PI)*.2}}}}function yE(s,e,t,n,i){let o=new De;o.position.set(t,n,i),o.userData.noBatch=!0;let r=new Ye({color:16765592,roughness:.16,metalness:.08,transparent:!0,opacity:.46,depthWrite:!1}),a=new H(new ze(.36,.31,.56,20),r);a.position.y=.28,o.add(a);let l=new H(new ze(.3,.28,.36,18),new Ye({color:16773332,roughness:.82}));l.position.y=.2,o.add(l);let c=new Ye({color:16774338,emissive:16754232,emissiveIntensity:3.2,roughness:.2}),h=new H(new Je(.095,10,8),c);h.scale.set(.62,1.55,.62),h.position.y=.51,o.add(h);let u=new an(16757840,1.35,8.8,1.75);return u.position.set(0,.72,0),o.add(u),s.add(o),{update(d,f){let m=.92+Math.sin(d*11.5)*.06+Math.cos(d*18.3)*.04;h.scale.set(.62,1.55*m,.62),h.position.x=Math.sin(d*9.2)*.008,u.intensity=Ae(.55,2.15,Ve(f||0,0,1))*m,c.emissiveIntensity=Ae(2.2,3.8,Ve(f||0,0,1))*m}}}function _E(s,e,t,n,i,o){let r=new De;r.position.set(t,n,i),r.rotation.y=o;let a=new H(Le(2.85,.045,.42,.01,1),e.cottageWood);a.castShadow=!0,a.receiveShadow=!0,r.add(a);for(let l=-5;l<=5;l++){let c=new H(new it(.022,.048,l%2===0?.14:.08),e.barkDark);c.position.set(l*.24,.002,-.14),r.add(c)}s.add(r)}function vE(s,e,t,n,i,o){let r=new De;r.position.set(t,n,i),r.rotation.y=o;for(let l=0;l<3;l++){let c=new H(new it(.92,.024,.1),e.paperSnow);c.rotation.y=l*Math.PI/3,c.castShadow=!0,c.receiveShadow=!0,r.add(c)}let a=new H(new ze(.16,.16,.026,6),e.paperSnow);r.add(a),s.add(r)}function au(s,e,t,n,i,o,r){let a=new De;a.position.set(t,n,i),a.rotation.set(0,r,Math.PI/2);let l=new Ye({color:o,roughness:.72}),c=new H(new ze(.14,.14,1.98,12),l);c.castShadow=!0;let h=new H(new wt(.14,.36,12),l);h.position.y=1.17;let u=new H(new ze(.148,.148,1.2,12),e.kraft);a.add(c,h,u),s.add(a)}function EE(s,e,t,n,i,o){let r=new De;r.position.set(t,n,i),r.rotation.set(0,o,Math.PI/2);let a=new H(new ze(.11,.11,2.85,6),e.kraft);a.castShadow=!0;let l=new H(new wt(.11,.36,8),e.cottageWood);l.position.y=1.6;let c=new H(new wt(.036,.13,8),e.metalDark);c.position.y=1.73;let h=new H(new ze(.115,.115,.2,10),e.brass);h.position.y=-1.44;let u=new H(new ze(.11,.11,.2,10),e.crimson);u.position.y=-1.62,r.add(a,l,c,h,u),s.add(r)}function xE(s,e,t,n,i){let o=new De;o.position.set(t,n,i);let r=new H(new Je(.74,18,14),e.cotton);r.castShadow=!0,r.receiveShadow=!0,o.add(r);let a=new $t(.75,.046,8,28);for(let h=0;h<6;h++){let u=new H(a,h%2===0?e.paperSnow:e.cotton);u.rotation.set(h*.72,h*.58,.35+h*.18),o.add(u)}let l=new Sn([new z(.4,-.5,.45),new z(.9,-.68,.85),new z(1.22,-.72,1.25),new z(.95,-.72,1.72)]),c=new H(new So(l,18,.034,6,!1),e.paperSnow);o.add(c),s.add(o)}function ME(s,e){let t=[{x:9.25,z:-.55,w:1.85,d:1.45,r:.24,mat:e.kraft},{x:9.35,z:.75,w:1.35,d:1,r:-.34,mat:e.paperSnow},{x:-9.5,z:.95,w:1.55,d:1.15,r:-.26,mat:e.kraft},{x:-9.85,z:-.35,w:1.1,d:.82,r:.48,mat:e.paperSnow},{x:1.85,z:6.25,w:1.38,d:.82,r:.18,mat:e.kraft}];for(let n of t){let i=new H(new it(n.w,.03,n.d),n.mat);i.position.set(n.x,-.402,n.z),i.rotation.y=n.r,i.receiveShadow=!0,i.castShadow=!0,s.add(i)}}var Wi=[{id:"tree",code:"01",name:"\u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811",shortName:"\u5723\u8BDE\u6811",category:"\u4E2D\u5FC3\u5730\u6807 \xB7 \u97F3\u4E50\u76D2",hotspotPos:[0,5.2,-.3],target:[0,2.2,-.3],cameraPos:[4.8,4.9,7.6],story:"\u8DE8\u5750\u4E8E\u7CBE\u88C5\u7ACB\u4F53\u4E66\u4E2D\u592E\u4E66\u810A\u4E0A\uFF0C\u7531 7 \u5C42\u624B\u98CE\u7434\u5361\u7EB8\u5C42\u53E0\u6491\u8D77\u3002\u7FFB\u5F00\u4E66\u9875\u65F6\u8936\u76B1\u5982\u7434\u98CE\u7BB1\u822C\u8212\u5C55\uFF0C\u9876\u7AEF\u70EB\u91D1\u4E94\u89D2\u661F\u968F\u516B\u97F3\u76D2\u65CB\u5F8B\u8F7B\u8F7B\u65CB\u8F6C\uFF0C\u6811\u4E0B\u6446\u6EE1\u624B\u5DE5\u624E\u5E26\u7684\u7EB8\u793C\u76D2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u653E\u5C04\u624B\u98CE\u7434\u94F0\u94FE \xB7 \u70EB\u91D1\u661F\u9970 \xB7 \u547C\u5438\u706F\u4E32",actionLabel:"\u594F\u54CD\u516B\u97F3\u76D2\u5E76\u65CB\u8F6C",actionKind:"tree-music",audioPos:[0,2,-.3],audioHint:"\u516B\u97F3\u76D2\u5723\u8BDE\u65CB\u5F8B \xB7 \u53D1\u6761\u8F7B\u54CD"},{id:"train",code:"02",name:"\u84B8\u6C7D\u7EB8\u677F\u5C0F\u706B\u8F66",shortName:"\u5C0F\u706B\u8F66",category:"\u52A8\u6001\u673A\u68B0 \xB7 \u8F68\u9053",hotspotPos:[-2,1.35,3.95],target:[-.8,.75,2.8],cameraPos:[-6.8,3.8,8.6],story:"\u91C7\u7528\u7EA2\u7EFF\u53CC\u8272\u74E6\u695E\u5361\u7EB8\u62FC\u642D\u800C\u6210\uFF0C\u914D\u5907\u8F66\u5934\u6696\u5149\u63A2\u7167\u706F\u3001\u5F80\u590D\u8054\u52A8\u9A71\u52A8\u8FDE\u6746\u4E0E\u4E24\u8282\u4EAE\u7A97\u5BA2\u8F66\u53A2\u3002\u6CBF\u7740\u4E66\u9875\u4E0A\u7684\u6298\u75D5\u6728\u8F68\u7F13\u7F13\u7A7F\u884C\uFF0C\u70DF\u56F1\u5410\u51FA\u84EC\u677E\u7684\u68C9\u82B1\u7EB8\u70DF\u56E2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u95ED\u5408\u6837\u6761\u6298\u75D5\u8F68\u9053 \xB7 \u8FDE\u6746\u8F66\u8F6E \xB7 \u68C9\u82B1\u84B8\u6C7D",actionLabel:"\u62C9\u54CD\u84B8\u6C7D\u6C7D\u7B1B",actionKind:"train-whistle",audioPos:[-2,.8,3.8],audioHint:"\u84B8\u6C7D\u8282\u594F \xB7 \u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B"},{id:"cottage",code:"03",name:"\u7EB8\u96D5\u6696\u5FC3\u5C0F\u5C4B",shortName:"\u6696\u5FC3\u5C0F\u5C4B",category:"\u5EFA\u7B51\u4EA4\u4E92 \xB7 \u7FFB\u9876",hotspotPos:[4.48,2.25,-3.85],target:[4.2,.72,-3.85],cameraPos:[6.4,7.6,1.9],story:"\u56DB\u680B\u8986\u7740\u8C61\u7259\u96EA\u6BE1\u7684\u6696\u6728\u8272\u5C0F\u5C4B\u73AF\u62B1\u5723\u8BDE\u5E7F\u573A\u300203 \u53F7\u4E3B\u5C4B\u91C7\u7528\u53CC\u9762\u94F0\u94FE\u5C4B\u9876\u8BBE\u8BA1\u2014\u2014\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5373\u53EF\u6380\u5F00\u539A\u96EA\u5C4B\u9876\uFF0C\u7AA5\u89C1\u5C4B\u5185\u6E29\u6696\u8DF3\u52A8\u7684\u5FAE\u7F29\u58C1\u7089\u3001\u6276\u624B\u6905\u4E0E\u5723\u8BDE\u889C\u3002",craftNote:"\u5DE5\u827A\uFF1A\u53CC\u6298\u75D5\u7FFB\u76D6\u5C4B\u9876 \xB7 \u900F\u5149\u7A97\u819C \xB7 \u5FAE\u7F29\u58C1\u7089",actionLabel:"\u7FFB\u5F00/\u5408\u4E0A\u5C0F\u5C4B\u5C4B\u9876",actionKind:"cottage-roof",audioPos:[4.6,1.1,-1.75],audioHint:"\u6696\u7089\u67F4\u706B\u8F7B\u7206 \xB7 \u5BA4\u5185\u4F4E\u8BED"},{id:"market",code:"04",name:"\u7F8A\u6BDB\u6BE1\u51AC\u65E5\u5E02\u96C6",shortName:"\u51AC\u65E5\u5E02\u96C6",category:"\u7FA4\u843D\u7EC6\u8282 \xB7 \u644A\u4F4D",hotspotPos:[3.25,2.1,2.25],target:[3.25,.85,2.25],cameraPos:[7.4,4.2,7.6],story:"\u56DB\u5EA7\u7EA2\u767D\u4E0E\u68EE\u6797\u7EFF\u6761\u7EB9\u906E\u9633\u7BF7\u644A\u4F4D\u9519\u843D\u6392\u5F00\uFF0C\u7BF7\u9876\u8986\u96EA\u5E76\u914D\u5706\u5F27\u6CE2\u6D6A\u5782\u8FB9\u4E0E\u5F69\u8272\u4E09\u89D2\u7EB8\u65D7\u4E32\u3002\u67DC\u53F0\u4E0A\u6446\u7740\u70ED\u53EF\u53EF\u676F\u4E0E\u8774\u8776\u7ED3\u793C\u76D2\uFF0C\u6234\u7740\u7ED2\u7403\u6BDB\u7EBF\u5E3D\u7684\u7F8A\u6BDB\u6BE1\u6751\u6C11\u6B63\u51D1\u5728\u706F\u5F71\u4E0B\u4E92\u9053\u8282\u65E5\u795D\u798F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u538B\u5236\u7F8A\u6BDB\u6BE1\u6CE2\u6D6A\u7BF7\u5E03 \xB7 \u5F69\u65D7\u4E32 \xB7 \u67DC\u53F0\u5FAE\u7F29\u9053\u5177",actionLabel:"\u70B9\u4EAE\u5E02\u96C6\u4E32\u706F\u4E0E\u94C3\u58F0",actionKind:"market-cheer",audioPos:[3.05,.9,2.05],audioHint:"\u5E02\u96C6\u94DC\u94C3 \xB7 \u6E29\u6696\u8282\u65E5\u55A7\u56A3"},{id:"pond",code:"05",name:"\u51B0\u5C01\u6E9C\u51B0\u573A",shortName:"\u6E9C\u51B0\u573A",category:"\u666F\u89C2\u5207\u9762 \xB7 \u8F68\u8FF9",hotspotPos:[-3.05,1.4,2.05],target:[-3.05,.45,2.05],cameraPos:[-7.2,4.8,7.8],story:"\u4ECE\u5DE6\u4E66\u9875\u526A\u88C1\u51FA\u7684\u6709\u673A\u80BE\u5F62\u53CC\u5C42\u53E0\u7EB8\u51B0\u6E56\uFF0C\u56DB\u5468\u73AF\u7ED5\u6728\u6805\u680F\u3001\u957F\u6905\u4E0E\u590D\u53E4\u6696\u5149\u8DEF\u706F\u3002\u4E09\u4F4D\u6BDB\u6BE1\u6ED1\u51B0\u5C0F\u4EBA\u4EA4\u66FF\u8E6C\u51B0\u3001\u8212\u5C55\u53CC\u81C2\uFF0C\u6CBF\u76F8\u4F4D\u9519\u5F00\u7684\u82B1\u6837\u8F68\u8FF9\u8F7B\u76C8\u6ED1\u884C\u4E14\u6C38\u4E0D\u76F8\u649E\u3002",craftNote:"\u5DE5\u827A\uFF1A\u80BE\u5F62\u53CC\u5C42\u96EA\u5CB8 \xB7 \u53C2\u6570\u5316\u65E0\u78B0\u649E\u8F68\u8FF9 \xB7 \u590D\u53E4\u8DEF\u706F",actionLabel:"\u82B1\u6837\u6ED1\u51B0\u65CB\u8F6C\u52A0\u901F",actionKind:"pond-twirl",audioPos:[-3.05,.5,2.05],audioHint:"\u51B0\u5200\u5212\u51B0 \xB7 \u8F7B\u76C8\u98CE\u94C3\u58F0"},{id:"carousel",code:"06",name:"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66",shortName:"\u6728\u9A6C\u98CE\u8F66",category:"\u52A8\u529B\u5B66 \xB7 \u53CC\u673A\u5173",hotspotPos:[-4.15,2.1,-4.08],target:[-4.15,.9,-4.08],cameraPos:[-8.2,4.6,2.8],story:"\u5E7F\u573A\u897F\u4FA7\u77D7\u7ACB\u7740\u516B\u89D2\u6761\u7EB9\u9876\u68DA\u7684\u7EB8\u827A\u65CB\u8F6C\u6728\u9A6C\uFF0C\u516D\u5339\u5C0F\u9A6C\u968F\u4E50\u5F8B\u4E0A\u4E0B\u8D77\u4F0F\uFF1B\u4E1C\u540E\u65B9\u96EA\u4E18\u4E0A\u7684\u56DB\u53F6\u6728\u683C\u98CE\u8F66\u501F\u7740\u51AC\u65E5\u5FAE\u98CE\u7F13\u7F13\u8F6C\u52A8\uFF0C\u5171\u540C\u6784\u6210\u7ACB\u4F53\u4E66\u7684\u7AE5\u8BDD\u673A\u68B0\u5FC3\u810F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u5206\u5C42\u5706\u9525\u4F1E\u9876 \xB7 \u66F2\u67C4\u4E0A\u4E0B\u8D77\u4F0F \xB7 \u56DB\u53F6\u98CE\u8F6E",actionLabel:"\u5F00\u542F\u6728\u9A6C\u534E\u5C14\u5179\u52A0\u901F",actionKind:"carousel-boost",audioPos:[-3.9,1.2,-1.65],audioHint:"\u6E38\u56ED\u98CE\u7434 \xB7 \u9F7F\u8F6E\u8F7B\u8F6C\u58F0"}],xn=[{id:"book",name:"01 \xB7 \u7CBE\u88C5\u4E66\u58F3\u4E0E\u4E66\u810A",offsetY:0,labelPos:[3.2,.2,3.8]},{id:"terrain",name:"02 \xB7 \u6298\u75D5\u5730\u5F62\u4E0E\u51B0\u6E56\u5207\u5C42",offsetY:.95,labelPos:[-3.8,1.2,2]},{id:"arch",name:"03 \xB7 \u5C0F\u5C4B\u3001\u5E02\u96C6\u4E0E\u56F4\u680F\u7FA4",offsetY:2.1,labelPos:[3.8,2.5,-.8]},{id:"tree",name:"04 \xB7 \u4E2D\u5FC3\u624B\u98CE\u7434\u5723\u8BDE\u6811",offsetY:3.4,labelPos:[0,5.2,-.3]},{id:"kinetic",name:"05 \xB7 \u5C0F\u706B\u8F66\u4E0E\u6ED1\u51B0\u4EBA",offsetY:4.5,labelPos:[-3.4,4.8,2.4]},{id:"fx",name:"06 \xB7 \u98D8\u96EA\u7C92\u5B50\u4E0E\u5149\u6655\u5C42",offsetY:5.6,labelPos:[2.4,5.9,0]}];function Qn(s,e,t,n,i=.008,o){let r=new H(new Et(t,n),e.contactShadow);r.rotation.x=-Math.PI*.5,r.position.y=i,r.renderOrder=1,o&&o(r),s.add(r)}function Dr(s){let e=new De;for(let t of[-.06,.06]){let n=new H(Le(.68,.042,.095,.015,2),s.woodClapboard);n.position.set(0,.16,t),n.castShadow=!0,e.add(n)}for(let t of[.25,.34]){let n=new H(Le(.68,.055,.036,.014,2),s.woodClapboard);n.position.set(0,t,-.1),n.rotation.x=-.14,e.add(n)}for(let t of[-.28,.28]){let n=new H(Le(.052,.18,.22,.016,2),s.barkDark);n.position.set(t,.09,0);let i=new H(Le(.048,.038,.22,.014,2),s.barkDark);i.position.set(t,.24,0);let o=new H(Le(.044,.24,.044,.014,2),s.barkDark);o.position.set(t,.26,-.1),o.rotation.x=-.14,e.add(n,i,o)}return e}function El(s,e,t){let n=new De,i=new H(new ze(.072,.105,.14,6),s.metalDark);i.position.y=.07;let o=new H(new ze(.052,.068,.08,6),s.metalDark);o.position.y=.17;let r=new H(new ze(.028,.04,.88,6),s.metalDark);r.position.y=.62,r.castShadow=!0;let a=new H(new ze(.115,.06,.05,6),s.metalDark);a.position.y=1.05;let l=s.lanternBulb.clone();e.push({mat:l,day:.22,night:2.6});let c=new H(new ze(.1,.078,.18,6),l);c.position.y=1.16;for(let d=0;d<6;d++){let f=d/6*Math.PI*2,m=new H(new it(.012,.2,.012),s.metalDark);m.position.set(Math.cos(f)*.095,1.16,Math.sin(f)*.095),n.add(m)}let h=new H(new wt(.155,.12,6),s.metalDark);h.position.y=1.3;let u=new H(new Je(.024,6,6),s.brass);return u.position.y=1.38,n.add(i,o,r,a,c,h,u),n}function lu(s,e,t){let n=new De,i=new Ye({color:e,roughness:.92}),o=new H(Le(.052,.16,.058,.016,1),s.twilightBlue);o.position.set(-.045,.08,0);let r=new H(Le(.052,.16,.058,.016,1),s.twilightBlue);if(r.position.set(.045,.08,0),t){let g=new it(.016,.024,.16),p=new H(g,s.paperSnow);p.position.set(0,-.08,.025);let x=p.clone();o.add(p),r.add(x)}let a=new H(new wt(.125,.34,10),i);a.position.y=.28,a.castShadow=!0;let l=new H(Le(.048,.2,.048,.016,1),i);l.position.set(-.13,.32,0),l.rotation.z=t?.65:.3;let c=new H(Le(.048,.2,.048,.016,1),i);c.position.set(.13,.32,0),c.rotation.z=t?-.65:-.3;let h=new H(new Je(.09,10,10),s.kraft);h.position.y=.51,h.castShadow=!0;let u=new H(new wt(.1,.15,10),i);u.position.y=.62;let d=new H(new $t(.092,.018,6,10),s.cotton);d.rotation.x=Math.PI*.5,d.position.y=.56;let f=new H(new Je(.036,6,6),s.cotton);f.position.y=.7;let m=new H(new $t(.082,.024,6,12),s.cotton);m.rotation.x=Math.PI*.5,m.position.y=.44;let _=new H(Le(.04,.16,.022,.008,1),s.cotton);return _.position.set(.06,.37,-.08),_.rotation.x=.25,n.add(o,r,a,l,c,h,u,d,f,m,_),{root:n,legL:o,legR:r,armL:l,armR:c}}function ps(s,e,t,n){let i=t*2,o=[],r=[0,e*.5,0],a=-e*.5,l=[];for(let h=0;h<i;h++){let u=h/i*Math.PI*2,d=h%2===0?s:s*n,f=a+(h%2===0?-.055:.075);l.push([Math.cos(u)*d,f,Math.sin(u)*d])}for(let h=0;h<i;h++){let u=l[h],d=l[(h+1)%i];o.push(...r,...d,...u),o.push(0,a+.05,0,...u,...d)}let c=new qe;return c.setAttribute("position",new Ze(o,3)),c.computeVertexNormals(),c}function tp(s,e,t){let n=new as;for(let o=0;o<10;o++){let r=o*Math.PI/5+Math.PI/2,a=o%2===0?s:e,l=Math.cos(r)*a,c=Math.sin(r)*a;o===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();let i=new ls(n,{depth:t,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});return i.center(),i}function np(s,e,t,n,i,o,r,a,l,c){let h=[{parent:s,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:s,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],u=null,d=null,f=null,m=null;return h.forEach((_,g)=>{let p=new De;p.position.set(_.x,.16,_.z),p.rotation.y=_.rot,p.scale.setScalar(_.scale),l(p,_.interactive?"cottage-03":`cottage-${g}`,"cottage",["terrain"],.06),Qn(p,t,2.35,1.98,.01,c);let x=1.72,w=1.06,y=1.36,b=.18,M=new H(Le(x+.16,.2,y+.16,.045,2),t.stonePlinth);M.position.y=.1,M.castShadow=!0,M.receiveShadow=!0,p.add(M);let T=new H(Le(.56,.075,.22,.02,2),t.stonePlinth);T.position.set(0,.038,y*.5+.13);let S=new H(Le(.5,.09,.16,.022,2),t.stonePlinth);if(S.position.set(0,.11,y*.5+.08),p.add(T,S),_.interactive){let Q=new H(Le(x,w,.11,.03,2),t.tudorWall);Q.position.set(0,b+w*.5,y*.5-.11*.5);let xe=new H(Le(x,w,.11,.03,2),t.tudorWall);xe.position.set(0,b+w*.5,-y*.5+.11*.5);let ue=new H(Le(.11,w,y-.11*2,.03,2),t.tudorWall);ue.position.set(-x*.5+.11*.5,b+w*.5,0);let Pe=new H(Le(.11,w,y-.11*2,.03,2),t.tudorWall);Pe.position.set(x*.5-.11*.5,b+w*.5,0);let Ce=new H(Le(x-.1,.055,y-.1,.018,2),t.woodClapboard);Ce.position.set(0,b+.028,0),[Q,xe,ue,Pe,Ce].forEach(yt=>{yt.castShadow=!0,yt.receiveShadow=!0,p.add(yt)});let Ue=new H(new it(x-.24,.28,.02),t.woodClapboard);Ue.position.set(0,b+.18,-y*.5+.115),p.add(Ue);let Ne=new H(new ze(.46,.46,.02,20),t.crimson);Ne.position.set(.06,b+.065,.12);let ke=new H(new ze(.36,.36,.024,20),t.kraft);ke.position.set(.06,b+.067,.12);let Me=new H(new ze(.24,.24,.028,20),t.feltGreen);Me.position.set(.06,b+.069,.12),p.add(Ne,ke,Me);let se=new H(Le(.56,.62,.26,.036,2),t.brick);se.position.set(-.22,b+.33,-y*.5+.23);let G=new H(Le(.68,.075,.32,.024,2),t.barkDark);G.position.set(-.22,b+.66,-y*.5+.24);for(let yt of[-.18,0,.18]){let At=new H(Le(.068,.13,.044,.018,2),t.crimson);At.position.set(-.22+yt,b+.55,-y*.5+.38);let St=new H(Le(.082,.036,.052,.012,2),t.cotton);St.position.set(-.22+yt,b+.61,-y*.5+.38),p.add(At,St)}for(let yt of[-.24,.24]){let At=new H(new ze(.024,.024,.11,8),t.paperSnow);At.position.set(-.22+yt,b+.74,-y*.5+.24);let St=new H(new Je(.02,6,6),t.lanternBulb);St.position.set(-.22+yt,b+.81,-y*.5+.24),p.add(At,St)}let ce=new H(Le(.3,.24,.08,.025,2),new ct({color:3086350}));ce.position.set(-.22,b+.18,-y*.5+.34);let he=new H(new ze(.036,.036,.22,6),t.barkDark);he.rotation.z=Math.PI*.5,he.position.set(-.22,b+.12,-y*.5+.37),f=new H(new wt(.11,.26,6),new ct({color:16747563})),f.position.set(-.22,b+.22,-y*.5+.37),m=new H(new wt(.065,.18,6),new ct({color:16770168})),m.position.set(-.22,b+.2,-y*.5+.38),d=new an(16751421,.8,4,1.5),d.position.set(-.1,b+.56,0),p.add(se,G,ce,he,f,m,d);let Ee=(yt,At,St,pn,vn,mi,Xo)=>{let Xe=new De;Xe.position.set(yt,At,St),Xe.rotation.y=pn;let O=new H(Le(vn,mi,.03,.008,1),t.goldFoil),te=new H(new Et(vn-.06,mi-.06),Xo);te.position.z=.017,Xe.add(O,te),p.add(Xe)};Ee(-.22,b+.87,-y*.5+.125,0,.32,.22,t.ice),Ee(x*.5-.125,b+.72,-.26,-Math.PI*.5,.22,.18,t.kraft),Ee(x*.5-.125,b+.74,.04,-Math.PI*.5,.2,.22,t.feltGreenLight),Ee(x*.5-.125,b+.54,.28,-Math.PI*.5,.22,.16,t.crimson);let He=new De;He.position.set(.5,b+.06,-.34);let oe=new H(new ze(.035,.045,.12,6),t.barkDark);oe.position.y=.06;let Oe=new H(new wt(.18,.26,7),t.feltGreen);Oe.position.y=.22;let Ge=new H(new wt(.13,.24,7),t.feltGreenLight);Ge.position.y=.38;let lt=new H(new Ja(.04,0),t.goldFoil);lt.position.y=.53,He.add(oe,Oe,Ge,lt);for(let yt=0;yt<4;yt++){let At=yt/4*Math.PI*2,St=new H(new Je(.022,6,6),yt%2===0?t.lanternBulb:t.crimson);St.position.set(Math.cos(At)*.11,.26+yt%2*.08,Math.sin(At)*.11),He.add(St)}p.add(He);let ot=new De,ht=new H(Le(.32,.16,.28,.05,2),t.crimson);ht.position.y=.08;let Vt=new H(Le(.32,.3,.09,.042,2),t.crimson);Vt.position.set(0,.24,-.09);let ln=new H(Le(.16,.12,.055,.025,2),t.kraft);ln.position.set(0,.2,-.02),ln.rotation.x=-.25;for(let yt of[-.155,.155]){let At=new H(Le(.068,.19,.26,.028,2),t.crimson);At.position.set(yt,.15,0),ot.add(At)}ot.add(ht,Vt,ln),ot.position.set(.46,b+.06,.16),ot.rotation.y=-.85,p.add(ot);let Kt=new H(new ze(.18,.15,.2,12),t.barkDark);Kt.position.set(.04,b+.16,.14);let pt=new H(new ze(.075,.065,.02,10),t.paperSnow);pt.position.set(.02,b+.27,.12);let ut=new H(new ze(.036,.03,.065,8),t.crimson);ut.position.set(.12,b+.29,.17);let Ut=new H(new ze(.036,.03,.065,8),t.paperSnow);Ut.position.set(-.04,b+.29,.21),p.add(Kt,pt,ut,Ut);for(let yt=-3;yt<=3;yt++){let At=new H(new Je(.026,6,6),t.lanternBulb);At.position.set(yt*.21,b+.96-Math.cos(yt*.45)*.04,-y*.5+.14),p.add(At)}let Gt=new Ht(new rn(new it(x,w,y),24),new Rt({color:10373691,transparent:!0,opacity:.72}));Gt.position.y=b+w*.5,Gt.visible=!1,p.add(Gt),n.push(Gt)}else{let de=new H(Le(x,w,y,.055,2),t.tudorWall);de.position.y=b+w*.5,de.castShadow=!0,de.receiveShadow=!0,p.add(de);let Q=new Ht(new rn(new it(x,w,y),24),new Rt({color:10373691,transparent:!0,opacity:.58}));Q.position.y=b+w*.5,Q.visible=!1,p.add(Q),n.push(Q)}for(let de of[-x*.5,x*.5])for(let Q of[-y*.5,y*.5]){let xe=new H(Le(.105,w+.04,.105,.024,2),t.barkDark);xe.position.set(de,b+w*.5,Q),p.add(xe)}let E=new H(Le(x+.06,.072,.08,.02,2),t.barkDark);E.position.set(0,b+w-.04,y*.5+.01);let v=E.clone();v.position.z=-y*.5-.01;let R=new H(Le(x+.07,.055,y+.07,.018,2),t.barkDark);R.position.set(0,b+.028,0),p.add(E,v,R);for(let de of[-1,1]){let Q=new H(Le(.05,w,.06,.014,1),t.barkDark);Q.position.set(de*(x*.5+.015),b+w*.5,0),p.add(Q);for(let xe of[-.46,.46]){let ue=new H(Le(.048,.86,.048,.014,1),t.barkDark);ue.position.set(de*(x*.5+.015),b+w*.54,xe>0?.34:-.34),ue.rotation.x=xe,p.add(ue)}}let N=new H(Le(.46,.64,.065,.028,2),t.barkDark);N.position.set(0,b+.32,y*.5+.02);let L=new H(Le(.36,.56,.062,.022,2),t.woodClapboard);L.position.set(0,b+.29,y*.5+.036);let A=new H(new Je(.026,8,8),t.goldFoil);A.position.set(.11,b+.28,y*.5+.075);let k=new H(Le(.56,.055,.22,.018,2),t.shingleRoof);k.position.set(0,b+.66,y*.5+.1),k.rotation.x=.22;let V=new H(Le(.54,.068,.18,.03,2),t.paperSnow);V.position.set(0,b+.71,y*.5+.09),V.rotation.x=.22;for(let de of[-.22,.22]){let Q=new H(Le(.04,.16,.04,.01,1),t.barkDark);Q.position.set(de,b+.59,y*.5+.08),Q.rotation.x=-.6,p.add(Q)}let Y=new H(new $t(.095,.03,8,14),t.feltGreen);Y.position.set(0,b+.44,y*.5+.076);let X=new H(Le(.085,.05,.03,.012,1),t.crimson);X.position.set(0,b+.525,y*.5+.084);let U=t.lanternBulb.clone();i.push({mat:U,day:.25,night:2.5});let W=new H(new Je(.044,8,8),U);W.position.set(.28,b+.56,y*.5+.086),p.add(N,L,A,k,V,Y,X,W);let K=t.windowGlow.clone();i.push({mat:K,day:.32,night:2.5});let q=(de,Q,xe,ue,Pe=1)=>{let Ce=new De;Ce.position.set(de,Q,xe),Ce.rotation.y=ue,Ce.scale.setScalar(Pe);let Ue=new H(Le(.4,.4,.038,.018,2),t.paperSnow),Ne=new H(new Et(.3,.3),K);Ne.position.z=.021;let ke=new H(Le(.32,.026,.026,.008,1),t.barkDark);ke.position.z=.026;let Me=new H(Le(.026,.32,.026,.008,1),t.barkDark);Me.position.z=.026;let se=new H(Le(.46,.07,.11,.028,2),t.paperSnow);se.position.set(0,-.2,.035);for(let G of[-.23,.23]){let ce=new H(Le(.09,.35,.034,.014,2),t.feltGreen);ce.position.set(G,0,.018),Ce.add(ce)}Ce.add(Ue,Ne,ke,Me,se),p.add(Ce)};q(-.54,b+.56,y*.5+.022,0),q(.54,b+.56,y*.5+.022,0),q(x*.5+.022,b+.56,0,Math.PI*.5),q(-x*.5-.022,b+.56,0,-Math.PI*.5);for(let de=0;de<3;de++){let Q=new H(new ze(.048,.048,.28,6),t.barkDark);Q.rotation.x=Math.PI*.5,Q.position.set(-x*.5-.07,b+.055+(de===2?.07:0),.32+(de===1?.1:de===2?.05:0)),p.add(Q)}let re=new De;re.position.set(0,b+w,_.interactive?-y*.5:0);let Z=new De;Z.position.set(0,0,_.interactive?y*.5:0);let ge=new as;ge.moveTo(-y*.5,0),ge.lineTo(0,.72),ge.lineTo(y*.5,0),ge.closePath();let P=new ls(ge,{depth:.08,bevelEnabled:!1});P.rotateY(Math.PI*.5);for(let de of[-1,1]){let Q=new H(P,t.tudorWall);Q.position.set(de*(x*.5-.04)-.04,0,0),Z.add(Q);let xe=new H(Le(.05,.64,.05,.012,1),t.barkDark);xe.position.set(de*(x*.5+.012),.32,0),Z.add(xe);let ue=new H(new Et(.18,.2),K);ue.position.set(de*(x*.5+.025),.3,0),ue.rotation.y=de>0?Math.PI*.5:-Math.PI*.5,Z.add(ue)}if(_.interactive)for(let de=-2;de<=2;de++){let Q=new H(Le(.06,.06,1,.012,1),t.barkDark);Q.position.set(de*.38,.38,-.34),Q.rotation.x=-.68;let xe=Q.clone();xe.position.z=.34,xe.rotation.x=.68,Z.add(Q,xe)}let C=1.18,F=.7,j=x+.36,ie=new H(Le(j,.075,C,.022,2),t.shingleRoof);ie.position.set(0,.38,-.44),ie.rotation.x=-F,ie.castShadow=!0,ie.receiveShadow=!0;let ye=new H(Le(j,.075,C,.022,2),t.shingleRoof);ye.position.set(0,.38,.44),ye.rotation.x=F,ye.castShadow=!0,ye.receiveShadow=!0,Z.add(ie,ye);let J=new H(Le(j+.04,.09,.09,.02,2),t.barkDark);J.position.y=.76,Z.add(J);let fe=new H(Le(j+.03,.088,.84,.04,2),t.paperSnow);fe.position.set(0,.53,-.37),fe.rotation.x=-F,fe.castShadow=!0,fe.receiveShadow=!0;let D=new H(Le(j+.03,.088,.84,.04,2),t.paperSnow);D.position.set(0,.53,.37),D.rotation.x=F,D.castShadow=!0,D.receiveShadow=!0;let le=new H(new ze(.085,.085,j+.08,12),t.paperSnow);le.rotation.z=Math.PI*.5,le.position.y=.83,Z.add(fe,D,le);for(let de=-3;de<=3;de++)for(let Q of[-1,1]){let xe=new H(new Je(.095,8,6),t.paperSnow);xe.scale.set(1.3,.58,.85),xe.position.set(de*.28,.28+Math.abs(de)%2*.04,Q*.61),Z.add(xe)}let ne=new De;ne.position.set(0,.44,y*.28);let $=new H(Le(.44,.36,.44,.032,2),t.tudorWall),me=new H(new Et(.22,.22),K);me.position.set(0,0,.226);let we=new H(new it(.23,.02,.02),t.barkDark);we.position.set(0,0,.232);let Ie=new H(new it(.02,.23,.02),t.barkDark);Ie.position.set(0,0,.232);let I=new H(new wt(.36,.24,4),t.shingleRoof);I.position.set(0,.28,.02),I.rotation.y=Math.PI*.25;let B=new H(new wt(.32,.21,4),t.paperSnow);B.position.set(0,.33,.04),B.rotation.y=Math.PI*.25,ne.add($,me,we,Ie,I,B),Z.add(ne);let pe=new H(Le(.32,.38,.32,.03,2),t.brick);pe.position.set(.52,.56,-.22),pe.castShadow=!0;let _e=new H(Le(.26,.36,.26,.028,2),t.brick);_e.position.set(.52,.88,-.22),_e.castShadow=!0;let Se=new H(Le(.34,.075,.34,.024,2),t.stonePlinth);Se.position.set(.52,1.08,-.22);for(let de of[-.06,.06]){let Q=new H(new ze(.04,.048,.12,8),t.crimson);Q.position.set(.52+de,1.15,-.22),Z.add(Q)}let ae=new H(Le(.3,.045,.18,.02,2),t.paperSnow);ae.position.set(.52,1.12,-.16),Z.add(pe,_e,Se,ae);let be=new bt;if(be.position.set(.52,1.22,-.22),Z.add(be),r.push(be),re.add(Z),p.add(re),_.interactive){u=re;let de=new an(16758100,.15,4.6,1.8);de.position.set(0,b+.72,1.18),p.add(de),o.push({light:de,day:0,night:1.8}),a(p,"cottage")}_.parent.add(p)}),{update(_,g,p){if(u&&(u.rotation.x=-_*.98),f&&m&&d){let x=.85+Math.sin(g*14)*.14+Math.cos(g*21)*.08;f.scale.set(1,x,1),m.scale.set(1,.8+x*.25,1),d.intensity=(.9+p*2.1+_*2.4)*x}}}}function ip(s,e,t,n,i,o,r,a){let l=new De;l.position.set(3.25,.06,2.25);let c=[{x:-.82,z:-.55,rot:.16,red:!0},{x:.72,z:-.62,rot:-.16,red:!1},{x:-.78,z:.65,rot:2.9,red:!1},{x:.8,z:.58,rot:-2.75,red:!0}],h=[];c.forEach((g,p)=>{let x=new De;x.position.set(g.x,0,g.z),x.rotation.y=g.rot,r(x,`market-stall-${p}`,"market",["terrain"],.05),Qn(x,e,1.56,1,.008,a);let w=new H(Le(1.18,.44,.58,.036,2),e.woodClapboard);w.position.y=.22,w.castShadow=!0,w.receiveShadow=!0;let y=new H(Le(1.26,.065,.66,.025,2),e.kraft);y.position.y=.46;let b=new H(Le(1.1,.52,.05,.014,1),e.woodClapboard);b.position.set(0,.72,-.25),x.add(w,y,b);for(let W of[.64,.84]){let K=new H(Le(1.04,.038,.14,.012,1),e.barkDark);K.position.set(0,W,-.18),x.add(K);for(let q=-1;q<=1;q++){let re=W>.7?new H(new ze(.044,.044,.1,8),q===0?e.goldFoil:q<0?e.crimson:e.feltGreen):new H(Le(.11,.1,.1,.018,1),q===0?e.crimson:q<0?e.kraft:e.feltGreen);re.position.set(q*.28,W+.07,-.18),x.add(re)}}let M=Le(.065,.98,.065,.018,2);for(let[W,K]of[[-.53,-.24],[.53,-.24],[-.53,.24],[.53,.24]]){let q=new H(M,e.barkDark);q.position.set(W,.49,K),x.add(q)}for(let W of[-.53,.53]){let K=new H(Le(.05,.05,.54,.012,1),e.barkDark);K.position.set(W,.96,0),x.add(K)}let T=g.red?e.awningTri:e.awningGreen,S=new H(Le(1.36,.08,.58,.032,2),T);S.position.set(0,1.07,.22),S.rotation.x=.42,S.castShadow=!0;let E=new H(Le(1.36,.08,.54,.032,2),T);E.position.set(0,1.07,-.2),E.rotation.x=-.42,E.castShadow=!0;let v=new H(Le(1.38,.068,.085,.024,2),e.paperSnow);v.position.set(0,1.19,.01);let R=new H(Le(.56,.062,.28,.028,2),e.paperSnow);R.position.set(-.34,1.13,-.14),R.rotation.x=-.42,x.add(S,E,v,R);for(let W=-3;W<=3;W++){let K=new H(new ze(.09,.09,.038,10),W%2===0?g.red?e.crimson:e.feltGreen:e.paperSnow);K.rotation.x=Math.PI*.5,K.position.set(W*.18,.91,.46),x.add(K)}for(let W of[-.14,.14]){let K=new H(new it(.028,.14,.028),e.barkDark);K.position.set(W,1.22,.04),x.add(K)}let N=new H(Le(.42,.17,.038,.014,2),e.marketSign);N.position.set(0,1.3,.04),x.add(N);let L=new H(Le(.16,.15,.15,.022,1),e.crimson);L.position.set(-.34,.565,.02);let A=new H(Le(.175,.165,.032,.008,1),e.goldFoil);L.add(A);let k=new H(Le(.15,.13,.15,.02,1),e.goldFoil);k.position.set(-.08,.555,.05);let V=new H(new ze(.052,.042,.1,8),e.paperSnow);V.position.set(.22,.54,.02);let Y=new H(new ze(.052,.042,.1,8),e.crimson);Y.position.set(.38,.54,-.02),x.add(L,k,V,Y);let X=new H(Le(1.16,.095,.085,.038,2),e.feltGreen);X.position.set(0,.34,.31);for(let W of[-.38,-.18,0,.18,.38]){let K=new H(new Je(.03,6,6),Math.abs(W)===.18?e.lanternBulb:e.crimson);K.position.set(W,.34,.355),x.add(K)}x.add(X);for(let W=-2;W<=2;W++){let K=new Ye({color:16770208,emissive:16757575,emissiveIntensity:.7,roughness:.3});h.push(K),n.push({mat:K,day:.22,night:2.3});let q=new H(new Je(.04,6,6),K);q.position.set(W*.24,.87,.44),x.add(q)}let U=new Ht(new rn(w.geometry,24),new Rt({color:10373691,transparent:!0,opacity:.65}));U.visible=!1,w.add(U),t.push(U),l.add(x)});let u=[10373691,14262347,4024915,16117739],d=(g,p,x)=>{let w=new Sn([g,p,x]);l.add(new Fn(new qe().setFromPoints(w.getPoints(16)),new Rt({color:7096368})));for(let y=1;y<=5;y++){let b=w.getPoint(y/6),M=new H(new wt(.068,.14,3),new Ye({color:u[y%u.length],roughness:.85}));M.position.set(b.x,b.y-.06,b.z),M.rotation.z=Math.PI,l.add(M)}};d(new z(-1.18,1,-.45),new z(-.26,.78,-.3),new z(.58,1,-.7)),d(new z(-.7,1,.82),new z(.24,.78,.56),new z(1.16,1,.54));let f=[];[[-.12,.08,10373691],[.28,.24,4024915],[-1.45,.35,14262347],[.92,-.05,2307142],[.06,-.52,10373691],[-.22,.62,4024915]].forEach(([g,p,x],w)=>{let y=lu(e,x,!1);y.root.position.set(g,0,p),y.root.rotation.y=w*1.05,l.add(y.root),f.push(y)});let _=new an(16758876,0,5.2,1.7);return _.position.set(0,1.32,0),l.add(_),i.push({light:_,day:0,night:2.3}),o(l,"market"),s.add(l),{woodPoles:[],update(g,p,x){f.forEach((w,y)=>{let b=x?.16:.04,M=x?9.5:2.1;w.root.rotation.z=Math.sin(g*M+y*1.4)*b,w.root.position.y=x?Math.abs(Math.sin(g*8+y))*.09:0}),x?h.forEach((w,y)=>{w.emissiveIntensity=1.6+Math.sin(g*16+y*.8)*1.1}):h.forEach(w=>{w.emissiveIntensity=Ae(.25,2.3,p)})}}}function sp(s,e,t,n,i,o){let r=new De;r.position.set(-4.15,.12,-4.08),r.scale.setScalar(.65),i(r,"carousel","carousel",["terrain"],.08),Qn(r,e,3,3,.008,o);let a=new H(new ze(1.26,1.34,.18,8),e.woodClapboard);a.position.y=.09,a.castShadow=!0,a.receiveShadow=!0;let l=new H(new ze(1.16,1.2,.12,8),e.goldFoil);l.position.y=.22,r.add(a,l);let c=new De;c.position.y=.28,r.add(c);let h=new H(new ze(.14,.18,1.56,8),e.goldFoil);h.position.y=.78,c.add(h);let u=new H(new ze(1.27,1.27,.28,8,1,!0),e.carouselFrieze);u.position.y=1.46,c.add(u);let d=new H(new $t(1.29,.042,8,8),e.goldFoil);d.rotation.x=Math.PI*.5,d.rotation.z=Math.PI/8,d.position.y=1.6;let f=d.clone();f.position.y=1.32,c.add(d,f);let m=new H(new wt(1.36,.82,8),e.awningTri);m.position.y=2.02,m.castShadow=!0,c.add(m);let _=new H(new Je(.13,10,10),e.goldFoil);_.position.y=2.48;let g=new H(new wt(.055,.18,8),e.goldFoil);g.position.y=2.62,c.add(_,g);let p=new Ht(new rn(m.geometry,20),new Rt({color:10373691,transparent:!0,opacity:.65}));p.visible=!1,m.add(p),t.push(p);let x=[];for(let y=0;y<16;y++){let b=y/16*Math.PI*2,M=new Ye({color:16773058,emissive:16758860,emissiveIntensity:.85});x.push(M);let T=new H(new Je(.048,6,6),M);T.position.set(Math.cos(b)*1.29,1.32,Math.sin(b)*1.29);let S=new H(new Je(.04,6,6),M);S.position.set(Math.cos(b)*1.2,.01,Math.sin(b)*1.2),c.add(T,S)}let w=[];for(let y=0;y<6;y++){let b=y/6*Math.PI*2,M=.82,T=new H(new ze(.022,.022,1.36,6),e.brass);T.position.set(Math.cos(b)*M,.68,Math.sin(b)*M),c.add(T);let S=new De,E=y%2===0?e.paperSnow:e.kraft,v=new H(Le(.15,.17,.38,.06,2),E),R=new H(Le(.12,.22,.13,.045,2),E);R.position.set(0,.14,.14),R.rotation.x=.35;let N=new H(Le(.11,.12,.19,.045,2),E);N.position.set(0,.23,.23),N.rotation.x=.2;let L=new H(Le(.05,.16,.06,.02,2),e.goldFoil);L.position.set(0,.19,.09);let A=new H(Le(.05,.14,.05,.02,2),e.goldFoil);A.position.set(0,.02,-.2),A.rotation.x=.4;let k=new H(Le(.175,.072,.175,.03,2),y%2===0?e.crimson:e.feltGreen);k.position.y=.1;let V=Le(.045,.18,.048,.018,2);for(let[Y,X,U]of[[-.04,.12,-.45],[.04,.12,-.25],[-.04,-.12,.45],[.04,-.12,.25]]){let W=new H(V,E);W.position.set(Y,-.12,X),W.rotation.x=U,S.add(W)}S.add(v,R,N,L,A,k),S.position.set(Math.cos(b)*M,.44,Math.sin(b)*M),S.rotation.y=-b,c.add(S),w.push({group:S,phase:y*1.05})}return n(r,"carousel"),s.add(r),{update(y,b,M,T){c.rotation.y=y,w.forEach(S=>{S.group.position.y=.44+Math.sin(y*2.5+S.phase)*.16}),x.forEach((S,E)=>{let v=T?(Math.sin(b*18+E*.9)*.5+.5)*2.2:0;S.emissiveIntensity=Ae(.32,2.2,M)+v})}}}function op(s,e,t,n,i,o){let r=new De;r.position.set(6.55,.02,-3.95),r.rotation.y=-.65,r.scale.setScalar(.76),i(r,"windmill","windmill",["terrain"],.08),Qn(r,e,1.85,1.85,.008,o);let a=new H(new ze(.62,.72,.24,8),e.stonePlinth);a.position.y=.12;let l=new H(new ze(.36,.58,1.85,8),e.woodClapboard);l.position.y=1.12,l.castShadow=!0,l.receiveShadow=!0;for(let b=0;b<8;b++){let M=b/8*Math.PI*2+Math.PI/8,T=new H(new it(.045,1.86,.045),e.barkDark);T.position.set(Math.cos(M)*.47,1.12,Math.sin(M)*.47),T.rotation.y=-M,T.rotation.z=Math.cos(M)*.115,T.rotation.x=-Math.sin(M)*.115,r.add(T)}let c=new H(new wt(.46,.62,8),e.shingleRoof);c.position.y=2.34,c.castShadow=!0;let h=new H(new Je(.06,8,8),e.brass);h.position.y=2.66;let u=new H(new Et(.24,.28),e.windowGlow);u.position.set(0,1.48,.43);let d=new H(Le(.28,.32,.03,.01,1),e.barkDark);d.position.set(0,1.48,.41);let f=new H(Le(.32,.5,.055,.024,2),e.barkDark);f.position.set(0,.46,.55);let m=new H(Le(.24,.42,.06,.02,2),e.woodClapboard);m.position.set(0,.43,.56);let _=new H(new Je(.024,6,6),e.goldFoil);_.position.set(.07,.41,.6),r.add(a,l,c,h,d,u,f,m,_);let g=new H(new ze(.62,.6,.055,8),e.barkDark);g.position.y=1.04;let p=new H(new $t(.58,.022,6,8),e.barkDark);p.rotation.x=Math.PI*.5,p.rotation.z=Math.PI/8,p.position.y=1.24,r.add(g,p);for(let b=0;b<8;b++){let M=b/8*Math.PI*2+Math.PI/8,T=new H(new ze(.018,.018,.22,6),e.barkDark);T.position.set(Math.cos(M)*.57,1.14,Math.sin(M)*.57);let S=new H(Le(.04,.14,.12,.01,1),e.barkDark);S.position.set(Math.cos(M)*.5,.96,Math.sin(M)*.5),S.rotation.y=-M+Math.PI*.5,S.rotation.x=.45,r.add(T,S)}let x=new Ht(new rn(l.geometry,24),new Rt({color:10373691,transparent:!0,opacity:.6}));x.visible=!1,l.add(x),t.push(x);let w=new De;w.position.set(0,1.84,.62);let y=new H(new ze(.088,.088,.36,10),e.barkDark);y.rotation.x=Math.PI*.5,y.position.z=-.11,w.add(y);for(let b=0;b<4;b++){let M=new De;M.rotation.z=b*Math.PI/2;let T=new H(new it(.055,1.04,.036),e.barkDark);T.position.y=.55;let S=new H(new it(.022,.78,.024),e.barkDark);S.position.set(.27,.62,.015);let E=new H(new it(.016,.78,.02),e.woodClapboard);E.position.set(.14,.62,.015),M.add(T,S,E);for(let R=0;R<6;R++){let N=new H(new it(.26,.018,.024),e.barkDark);N.position.set(.145,.25+R*.145,.018),M.add(N)}let v=new H(new Et(.24,.76),new Ye({color:16117739,roughness:.9,side:rt,transparent:!0,opacity:.42}));v.position.set(.145,.62,.008),M.add(v),w.add(M)}return r.add(w),n(r,"carousel"),s.add(r),{root:r,update(b){w.rotation.z=-b}}}function rp(s,e,t,n,i,o,r,a,l,c,h,u){let d=new De;d.position.set(0,0,-.35),h(d,"plaza-left","plaza",["terrain","tree-center"],.06);let f=new De;f.position.set(0,0,-.35),h(f,"plaza-right","plaza",["terrain","tree-center"],.06);let m=new H(new ze(1.7,1.8,.12,18,1,!1,Math.PI,Math.PI),n.plazaTile);m.position.y=.06,m.receiveShadow=!0;let _=new H(new ze(1.16,1.24,.15,18,1,!1,Math.PI,Math.PI),n.paperSnow);_.position.y=.075,_.receiveShadow=!0,d.add(m,_);let g=new H(new ze(1.7,1.8,.12,18,1,!1,0,Math.PI),n.plazaTile);g.position.y=.06,g.receiveShadow=!0;let p=new H(new ze(1.16,1.24,.15,18,1,!1,0,Math.PI),n.paperSnow);p.position.y=.075,p.receiveShadow=!0,f.add(g,p);for(let ae of[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75]){let be=Math.cos(ae)*1.76,de=Math.sin(ae)*1.76,Q=new H(Le(.46,.065,.16,.016,1),n.stonePlinth);Q.position.set(be,.035,de),Q.rotation.y=-ae+Math.PI*.5,(be<0?d:f).add(Q)}for(let ae of[-1,1]){let be=ae<0?d:f,de=Dr(n);de.position.set(ae*1.42,.12,.42),de.rotation.y=ae>0?-Math.PI*.6:Math.PI*.6,be.add(de);let Q=El(n,r,l);Q.position.set(ae*1.38,.12,-.78),be.add(Q)}let x=[n.crimson,n.goldFoil,n.feltGreen,n.kraft,n.twilightBlue];for(let ae=0;ae<12;ae++){let be=ae/12*Math.PI*2+.18,de=Math.cos(be)*(.78+ae%2*.18),Q=Math.sin(be)*(.78+ae%2*.18),xe=Math.abs(de)<.22?de>=0?.26:-.26:de,ue=.22+ae%3*.05,Pe=.18+(ae+1)%3*.07,Ce=new H(Le(ue,Pe,ue,.028,2),x[ae%x.length]);Ce.position.set(xe,Pe*.5+.14,Q),Ce.rotation.y=be*.65,Ce.castShadow=!0;let Ue=new H(Le(ue+.02,Pe+.02,.04,.01,1),n.goldFoil),Ne=new H(Le(.04,Pe+.02,ue+.02,.01,1),n.goldFoil),ke=new H(new $t(.04,.014,6,10),n.goldFoil);ke.position.set(-.036,Pe*.5+.028,0);let Me=ke.clone();Me.position.x=.036,Ce.add(Ue,Ne,ke,Me),(xe<0?d:f).add(Ce)}e.add(d),t.add(f);let w=new De;w.position.set(0,.16,-.35),h(w,"tree-center","tree",["plaza","terrain"],.1);let y=new De;w.add(y);let b=new H(new ze(.24,.36,.68,10),n.barkDark);b.position.y=.34,b.castShadow=!0,y.add(b);let M=n.feltGreen.clone(),T=n.feltGreenLight.clone(),S=M.color.clone(),E=T.color.clone(),v=[{r:1.48,h:.96,y:1.02,mat:M},{r:1.3,h:.9,y:1.54,mat:T},{r:1.12,h:.85,y:2.04,mat:M},{r:.94,h:.8,y:2.52,mat:T},{r:.76,h:.74,y:2.98,mat:M},{r:.58,h:.68,y:3.4,mat:T},{r:.39,h:.6,y:3.78,mat:M}],R=[],N=n.paperSnow.clone();v.forEach((ae,be)=>{let de=ps(ae.r,ae.h,14,.74),Q=new H(de,ae.mat);Q.position.y=ae.y,Q.rotation.y=be*.22,Q.castShadow=!0,Q.receiveShadow=!0,y.add(Q);let xe=new H(ps(ae.r+.032,.155,14,.77),N);xe.position.y=ae.y-ae.h*.45,xe.rotation.y=be*.22,y.add(xe),(be===1||be===2)&&R.push(Q,xe);let ue=new Ht(new rn(de,16),new Rt({color:10373691,transparent:!0,opacity:.7}));ue.visible=!1,Q.add(ue),o.push(ue)});let L=.96,A=2.08,k=[],V=220,Y=new Je(.033,7,7),X=new Hn(Y,n.goldFoil,V),U=new bt;for(let ae=0;ae<V;ae++){let be=ae/(V-1),de=be*Math.PI*13,Q=.68+be*3.16+Math.sin(de*3.2)*.05,xe=Ae(1.48,.28,be)+.048,ue=Math.cos(de)*xe,Pe=Math.sin(de)*xe,Ce=Ae(1.12,.72,be);U.position.set(ue,Q,Pe),U.scale.setScalar(Ce),U.updateMatrix(),X.setMatrixAt(ae,U.matrix),Q>=L&&Q<=A&&k.push({inst:X,index:ae,x:ue,y:Q,z:Pe,baseScale:Ce})}X.instanceMatrix.needsUpdate=!0,y.add(X);let W=[16766574,16774088,16760402,16743778],K=W.map((ae,be)=>{let de=new Ye({color:ae,emissive:ae,emissiveIntensity:1.05,roughness:.18});return a.push({mat:de,phase:be*1.4}),de}),q=new Je(.048,7,6),re=[[],[],[],[]],Z=[];for(let ae=0;ae<108;ae++){let be=ae/107,de=ae%2===0?0:Math.PI,Q=be*Math.PI*13.5+de+.35,xe=.66+be*3.22+Math.sin(be*Math.PI*14)*.04,ue=Ae(1.48,.25,be)+.036,Pe=ae%W.length,Ce=Math.cos(Q)*ue,Ue=Math.sin(Q)*ue;if(re[Pe].push([Ce,xe,Ue]),ae%5===0){let Ne=new Qt({map:i,color:W[Pe],transparent:!0,opacity:.26,blending:dt,depthWrite:!1}),ke=new en(Ne);ke.scale.set(.38,.38,1),ke.position.set(Ce,xe,Ue),u(ke),y.add(ke),Z.push({mat:Ne,phase:ae*.48,inWaist:xe>=L&&xe<=A})}}re.forEach((ae,be)=>{let de=new Hn(q,K[be],ae.length);ae.forEach(([Q,xe,ue],Pe)=>{U.position.set(Q,xe,ue),U.scale.setScalar(1),U.updateMatrix(),de.setMatrixAt(Pe,U.matrix),xe>=L&&xe<=A&&k.push({inst:de,index:Pe,x:Q,y:xe,z:ue,baseScale:1})}),de.instanceMatrix.needsUpdate=!0,y.add(de)});let ge=new Je(.092,9,8),P=new ze(.03,.03,.036,6),C=new Ye({color:15135487,roughness:.22,metalness:.35}),F=new Hn(ge,n.crimson,12),j=new Hn(ge,n.goldFoil,12),ie=new Hn(ge,C,6),ye=new Hn(P,n.brass,30),J=0,fe=0,D=0;for(let ae=0;ae<30;ae++){let be=(ae+.35)/30,de=ae*2.39996,Q=.78+be*2.86,xe=Ae(1.42,.38,be),ue=Math.cos(de)*xe,Pe=Math.sin(de)*xe,Ce=ae%5,Ue,Ne;Ce===0||Ce===2?(Ue=F,Ne=J++):Ce===1||Ce===3?(Ue=j,Ne=fe++):(Ue=ie,Ne=D++);let ke=Ae(1.06,.78,be);U.position.set(ue,Q,Pe),U.scale.setScalar(ke),U.updateMatrix(),Ue.setMatrixAt(Ne,U.matrix),U.position.set(ue,Q+.095*ke,Pe),U.updateMatrix(),ye.setMatrixAt(ae,U.matrix),Q>=L&&Q<=A&&(k.push({inst:Ue,index:Ne,x:ue,y:Q,z:Pe,baseScale:ke}),k.push({inst:ye,index:ae,x:ue,y:Q+.095*ke,z:Pe,baseScale:ke}))}F.instanceMatrix.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0,ie.instanceMatrix.needsUpdate=!0,ye.instanceMatrix.needsUpdate=!0,y.add(F,j,ie,ye);let le=new H(new wt(.26,.28,10),n.paperSnow);le.position.y=4.02;let ne=new H(tp(.42,.18,.13),n.goldFoil),$=new H(tp(.28,.11,.18),n.goldFoil);$.rotation.z=Math.PI/5;let me=new De;me.position.y=4.38,me.add(ne,$),y.add(le,me);let we=new an(16764782,.25,9,1.45);we.position.set(0,4.3,0),w.add(we),l.push({light:we,day:.25,night:3.4,zodMult:.56});let Ie=new an(16758876,.15,7.6,1.5);Ie.position.set(0,2.2,1.4),w.add(Ie),l.push({light:Ie,day:.08,night:2.5,zodMult:.26}),c(w,"tree"),c(d,"tree"),c(f,"tree"),s.add(w);let I=0,B=1,pe=-1,_e=new Set;return{treeWrap:w,treeSpinGroup:y,starGroup:me,topSnowCap:le,waistTier:R,treeTrimMat:N,treeGreenDarkMat:M,treeGreenLightMat:T,baseGreenDarkColor:S,baseGreenLightColor:E,leftPlazaGroup:d,rightPlazaGroup:f,setWaistClearance:ae=>{let be=Math.max(0,Math.min(1,ae));if(!(Math.abs(be-pe)<.002)){pe=be,B=Math.max(0,Math.min(1,1-be*1.25)),_e.clear();for(let de of k)U.position.set(de.x,de.y,de.z),U.scale.setScalar(de.baseScale*B),U.updateMatrix(),de.inst.setMatrixAt(de.index,U.matrix),_e.add(de.inst);_e.forEach(de=>{de.instanceMatrix.needsUpdate=!0})}},update(ae,be,de,Q,xe){I+=ae*(.04+Q*.85),y.rotation.y=xe?I:Math.sin(be*.3)*.04,me.rotation.y=be*(xe?2.8:.72),a.forEach(({mat:ue,phase:Pe})=>{let Ce=Math.sin(be*(xe?9:3.2)+Pe)*.5+.5;ue.emissiveIntensity=Ae(.35,2.3,de)+Ce*(xe?1.8:.65)}),Z.forEach(({mat:ue,phase:Pe,inWaist:Ce})=>{let Ue=Math.sin(be*(xe?9:3.2)+Pe)*.5+.5,Ne=Ae(.06,.55,de)*(.65+.45*Ue)+(xe?.25:0);ue.opacity=Ce?Ne*B:Ne})}}}function ap(s,e,t,n,i,o,r,a,l,c,h){let u=new De;u.scale.setScalar(1.22),l(u,"train-engine","train",["terrain","plaza","pond-base"],.04);let d=new H(Le(.48,.13,1.12,.032,2),n.metalDark);d.position.y=.2,d.castShadow=!0;for(let C of[-.26,.26]){let F=new H(new ze(.075,.075,.26,10),n.brass);F.rotation.x=Math.PI*.5,F.position.set(C,.18,.36),u.add(F)}u.add(d);let f=new H(new ze(.21,.21,.66,16),n.crimson);f.rotation.x=Math.PI*.5,f.position.set(0,.44,.2),f.castShadow=!0;let m=new H(new ze(.215,.215,.18,16),n.feltGreen);m.rotation.x=Math.PI*.5,m.position.set(0,.44,.49);let _=new H(new $t(.068,.014,6,12),n.brass);_.position.set(0,.44,.585);let g=new H(new ze(.032,.032,.03,8),n.goldFoil);g.rotation.x=Math.PI*.5,g.position.set(0,.44,.59),u.add(f,m,_,g);for(let C of[-.06,.1,.28,.44]){let F=new H(new $t(.215,.016,6,16),n.brass);F.position.set(0,.44,C),u.add(F)}for(let C of[-.23,.23]){let F=new H(new ze(.012,.012,.58,6),n.brass);F.rotation.x=Math.PI*.5,F.position.set(C,.5,.2),u.add(F)}let p=new H(new Je(.098,10,10),n.goldFoil);p.scale.set(1,1.15,1),p.position.set(0,.65,.06);let x=new H(new Je(.082,10,10),n.brass);x.position.set(0,.63,.26);let w=new H(new ze(.018,.018,.12,6),n.goldFoil);w.position.set(.08,.68,-.02),u.add(p,x,w);let y=new H(Le(.5,.54,.42,.05,2),n.coachSideRed);y.position.set(0,.54,-.3),y.castShadow=!0;let b=new H(Le(.58,.075,.52,.032,2),n.goldFoil);b.position.set(0,.83,-.3);for(let C of[-.255,.255]){let F=new H(new Et(.22,.2),n.windowGlow);F.position.set(C,.58,-.3),F.rotation.y=C>0?Math.PI*.5:-Math.PI*.5,u.add(F)}u.add(y,b);let M=new H(new ze(.115,.06,.36,12),n.feltGreen);M.position.set(0,.74,.43);let T=new H(new $t(.115,.02,6,12),n.brass);T.rotation.x=Math.PI*.5,T.position.set(0,.91,.43),u.add(M,T);let S=new bt;S.position.set(0,.96,.43),u.add(S);let E=new H(Le(.08,.08,.1,.015,1),n.brass);E.position.set(0,.62,.58);let v=new H(Le(.12,.12,.11,.025,2),n.goldFoil);v.position.set(0,.66,.58);let R=new H(new Je(.058,10,10),n.lanternBulb);R.position.set(0,.66,.635);let N=new an(16765562,.2,4.2,1.8);N.position.set(0,.56,1);let L=new H(new wt(.55,1.85,16,1,!0),n.headlampBeam);L.rotation.x=-Math.PI*.5,L.position.set(0,.46,1.48),c(L),u.add(E,v,R,N,L),r.push({light:N,day:0,night:2.5});let A=new H(Le(.46,.04,.05,.01,1),n.crimson);A.position.set(0,.18,.57),u.add(A);for(let C=-3;C<=3;C++){let F=new H(new it(.026,.22,.028),n.crimson);F.position.set(C*.064,.11,.64-Math.abs(C)*.018),F.rotation.x=-.52,F.rotation.y=C*.12,u.add(F)}let k=[],V=[],Y=(C,F)=>{let j=new De,ie=new H(new $t(C,.022,6,16),n.goldFoil);ie.rotation.y=Math.PI*.5;let ye=new H(new ze(C*.34,C*.34,F,10),n.crimson);ye.rotation.z=Math.PI*.5,j.add(ie,ye);for(let J=0;J<6;J++){let fe=new H(new it(F*.65,C*1.85,.016),n.goldFoil);fe.rotation.x=J/6*Math.PI,j.add(fe)}return j};for(let C of[-.27,.27]){for(let j of[-.32,.04,.36]){let ie=Y(.122,.048);ie.position.set(C,.14,j),u.add(ie),k.push(ie)}let F=new H(Le(.028,.038,.72,.008,1),n.paperSnow);F.position.set(C+(C>0?.035:-.035),.14,.02),u.add(F),V.push(F)}let X=new Ht(new rn(y.geometry,24),new Rt({color:10373691,transparent:!0,opacity:.7}));X.visible=!1,y.add(X),i.push(X),a(u,"train");let U=new De;U.scale.setScalar(1.22),l(U,"train-tender","train",["terrain","plaza","pond-base"],.04);let W=new H(Le(.46,.12,.66,.032,2),n.metalDark);W.position.y=.18;let K=new H(Le(.48,.34,.62,.048,2),n.coachSideGreen);K.position.y=.38,K.castShadow=!0;let q=new H(Le(.51,.038,.65,.014,1),n.goldFoil);q.position.y=.55;for(let C=0;C<8;C++){let F=new H(new xi(.082,0),n.coal);F.scale.set(1.12,.68,1.08),F.position.set((C%4-1.5)*.08,.54+C%2*.028,(Math.floor(C/4)-.5)*.18),U.add(F)}for(let C of[-.18,.18])for(let F of[-.25,.25]){let j=Y(.095,.04);j.position.set(F,.12,C),U.add(j)}U.add(W,K,q),a(U,"train");let re=[0,1].map(C=>{let F=new De;F.scale.setScalar(1.22),l(F,`train-car-${C}`,"train",["terrain","plaza","pond-base"],.04);let j=new H(Le(.46,.12,.96,.032,2),n.metalDark);j.position.y=.18;let ie=new H(Le(.48,.44,.92,.048,2),C===0?n.coachSideRed:n.coachSideGreen);ie.position.y=.46,ie.castShadow=!0;let ye=new H(Le(.54,.072,.98,.032,2),n.paperSnow);ye.position.y=.7;let J=new H(Le(.28,.1,.74,.036,2),n.goldFoil);J.position.y=.76;for(let fe of[-.22,.22]){let D=new H(new ze(.038,.038,.06,8),n.brass);D.position.set(0,.83,fe),F.add(D)}for(let fe of[-.47,.47]){let D=new H(new it(.38,.022,.022),n.brass);D.position.set(0,.34,fe),F.add(D);for(let le of[-.18,.18]){let ne=new H(new it(.02,.14,.02),n.brass);ne.position.set(le,.28,fe),F.add(ne)}}for(let fe of[-.3,-.1,.1,.3])for(let D of[-.244,.244]){let le=new H(Le(.018,.22,.165,.008,1),n.goldFoil);le.position.set(D,.48,fe);let ne=new H(new Et(.135,.175),n.windowGlow);ne.position.set(D+(D>0?.011:-.011),.48,fe),ne.rotation.y=D>0?Math.PI*.5:-Math.PI*.5,F.add(le,ne)}for(let fe of[-.28,.28])for(let D of[-.25,.25]){let le=Y(.095,.04);le.position.set(D,.12,fe),F.add(le)}return F.add(j,ie,ye,J),a(F,"train"),F}),Z=[{obj:u,offset:0},{obj:U,offset:.96},{obj:re[0],offset:2.02},{obj:re[1],offset:3.3}];Z.forEach(C=>t.add(C.obj));let ge=new z,P=o.getLength();return{chimneyAnchor:S,currentPos:ge,update(C,F,j,ie,ye,J,fe=0){n.headlampBeam.opacity=ie?Ae(0,.2,fe):0,Z.forEach((le,ne)=>{let $=((C-le.offset/P)%1+1)%1,me=o.getPointAt($),we=o.getTangentAt($),Ie=ie?J>.05?me.x<0?e:t:s:me.x<0?e:t;le.obj.parent!==Ie&&Ie.add(le.obj);let I=!ie&&Math.abs(me.x)<.98;le.obj.visible=ye>35&&!I;let B=Ie===s?me.y+.02+J*h[4].offsetY:me.y+.02;le.obj.position.set(me.x,B,me.z),le.obj.rotation.set(0,Math.atan2(we.x,we.z),0),ne===0&&ge.set(me.x,B,me.z)});let D=F*5.2*j;k.forEach(le=>le.rotation.x=D),V.forEach(le=>{le.position.y=.14+Math.sin(D)*.045,le.position.z=.02+Math.cos(D)*.05})}}}function fn(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new qe,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in o){let u=lp(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<r[h].length;++_)f.push(r[h][_][d]);let m=lp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function lp(s){let e,t,n,i=-1,o=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new Qe(r,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else r.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function cu(s,e){if(e===If)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Cr||e===hl){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Cr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=s.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Yi=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Pu(t)})}load(e,t,n,i){let o=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=ds.extractUrlBase(e);r=ds.resolveURL(c,this.path)}else r=ds.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new Ro(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let o,r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===fp){try{r[Tt.KHR_BINARY_GLTF]=new Iu(e)}catch(u){i&&i(u);return}o=JSON.parse(r[Tt.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ou(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){let u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case Tt.KHR_MATERIALS_UNLIT:r[u]=new pu;break;case Tt.KHR_DRACO_MESH_COMPRESSION:r[u]=new Du(o,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:r[u]=new Lu;break;case Tt.KHR_MESH_QUANTIZATION:r[u]=new Hu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,o){n.parse(e,t,i,o)})}};function wE(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fu=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],c,h=new ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],_n);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new an(h),c.distance=u;break;case"spot":c=new Co(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},pu=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,n){let i=[];e.color=new ee(1,1,1),e.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],_n),e.opacity=r[3]}o.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",o.baseColorTexture,gt))}return Promise.all(i)}},mu=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}},gu=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(o)}},yu=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=i.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}},_u=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}},vu=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[];t.sheenColor=new ee(0,0,0),t.sheenRoughness=0,t.sheen=1;let r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){let a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],_n)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,gt)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}},Eu=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(o)}},xu=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return t.attenuationColor=new ee().setRGB(a[0],a[1],a[2],_n),Promise.all(o)}},Mu=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=i.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));let a=r.specularColorFactor||[1,1,1];return t.specularColor=new ee().setRGB(a[0],a[1],a[2],_n),r.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,gt)),Promise.all(o)}},bu=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(o)}},Tu=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}},Su=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let o=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}},Ru=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=i.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Au=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=i.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Cu=class{constructor(e){this.name=Tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Pu=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],l={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let _=new at,g=new z,p=new on,x=new z(1,1,1),w=new Hn(m.geometry,m.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),w.setMatrixAt(y,_.compose(g,p,x));for(let y in l)if(y==="_COLOR_0"){let b=l[y];w.instanceColor=new Ds(b.array,b.itemSize,b.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,l[y]);bt.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},fp="glTF",Lr=12,cp={JSON:1313821514,BIN:5130562},Iu=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Lr,o=new DataView(e,Lr),r=0;for(;r<i;){let a=o.getUint32(r,!0);r+=4;let l=o.getUint32(r,!0);if(r+=4,l===cp.JSON){let c=new Uint8Array(e,Lr+r,a);this.content=n.decode(c)}else if(l===cp.BIN){let c=Lr+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Du=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(let h in r){let u=Bu[h]||h.toLowerCase();a[u]=r[h]}for(let h in e.attributes){let u=Bu[h]||h.toLowerCase();if(r[h]!==void 0){let d=n.accessors[e.attributes[h]],f=No[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(f)},a,c,_n,d)})})}},Lu=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Hu=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},xl=class extends cs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,_=m-c,g=-2*f+3*d,p=f-d,x=1-g,w=p-d+u;for(let y=0;y!==a;y++){let b=r[_+y+a],M=r[_+y+l]*h,T=r[m+y+a],S=r[m+y]*h;o[y]=x*b+w*M+g*T+p*S}return o}},bE=new on,Nu=class extends xl{interpolate_(e,t,n,i){let o=super.interpolate_(e,t,n,i);return bE.fromArray(o).normalize().toArray(o),o}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},No={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hp={9728:bn,9729:Jt,9984:Vh,9985:ar,9986:ro,9987:ci},up={33071:li,33648:pr,10497:Ei},hu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},TE={CUBICSPLINE:void 0,LINEAR:xo,STEP:Eo},uu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function SE(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ye({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vi})),s.DefaultMaterial}function Os(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function RE(s,e,t){let n=!1,i=!1,o=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),n&&i&&o)break}if(!n&&!i&&!o)return Promise.resolve(s);let r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;r.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(o){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),o&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function AE(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function CE(s){let e,t=s.extensions&&s.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+du(t.attributes):e=s.indices+":"+du(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+du(s.targets[n]);return e}function du(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ku(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function PE(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var IE=new at,Ou=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,o=!1,r=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||o&&r<98?this.textureLoader=new il(this.options.manager):this.textureLoader=new ol(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ro(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Os(o,a,i),Xi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,o=t.length;i<o;i++){let r=t[i].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let i=0,o=e.length;i<o;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),o=(r,a)=>{let l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(let[c,h]of r.children.entries())o(h,a.children[c])};return o(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let o=e(t[i]);o&&n.push(o)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(o,r){n.load(ds.resolveURL(t.uri,i.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=hu[i.type],a=No[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Qe(c,r,l))}let o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(r){let a=r[0],l=hu[i.type],c=No[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,_,g;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,w=t.cache.get(x);w||(_=new c(a,p*f,i.count*f/h),w=new To(_,f/h),t.cache.add(x,w)),g=new Is(w,l,d%f/h,m)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),g=new Qe(_,l,m);if(i.sparse!==void 0){let p=hu.SCALAR,x=No[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,b=new x(r[1],w,i.sparse.count*p),M=new c(r[2],y,i.sparse.count*l);a!==null&&(g=new Qe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,S=b.length;T<S;T++){let E=b[T];if(g.setX(E,M[T*l]),l>=2&&g.setY(E,M[T*l+1]),l>=3&&g.setZ(E,M[T*l+2]),l>=4&&g.setW(E,M[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o],a=this.textureLoader;if(r.uri){let l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){let i=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(o.samplers||{})[r.sampler]||{};return h.magFilter=hp[d.magFilter]||Jt,h.minFilter=hp[d.minFilter]||ci,h.wrapS=up[d.wrapS]||Ei,h.wrapT=up[d.wrapT]||Ei,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==bn&&h.minFilter!==Jt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let r=i.images[e],a=self.URL||self.webkitURL,l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){let g=new gn(_);g.needsUpdate=!0,d(g)}),t.load(ds.resolveURL(u,o.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Xi(u,r),u.userData.mimeType=r.mimeType||PE(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=o.associations.get(r);r=o.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ot,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Rt,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||o||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ye}loadMaterial(e){let t=this,n=this.json,i=this.extensions,o=n.materials[e],r,a={},l=o.extensions||{},c=[];if(l[Tt.KHR_MATERIALS_UNLIT]){let u=i[Tt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,o,t))}else{let u=o.pbrMetallicRoughness||{};if(a.color=new ee(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],_n),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=rt);let h=o.alphaMode||uu.OPAQUE;if(h===uu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===uu.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==ct&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new Be(1,1),o.normalTexture.scale!==void 0)){let u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==ct&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==ct){let u=o.emissiveFactor;a.emissive=new ee().setRGB(u[0],u[1],u[2],_n)}return o.emissiveTexture!==void 0&&r!==ct&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,gt)),Promise.all(c).then(function(){let u=new r(a);return o.name&&(u.name=o.name),Xi(u,o),t.associations.set(u,{materials:e}),o.extensions&&Os(i,u,o),u})}createUniqueName(e){let t=Xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function o(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return dp(l,a,t)})}let r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=CE(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=dp(new qe,c,t),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){let h=r[l].material===void 0?SE(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let _=h[f],g=r[f],p,x=c[f];if(g.mode===ei.TRIANGLES||g.mode===ei.TRIANGLE_STRIP||g.mode===ei.TRIANGLE_FAN||g.mode===void 0)p=o.isSkinnedMesh===!0?new Oa(_,x):new H(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ei.TRIANGLE_STRIP?p.geometry=cu(p.geometry,hl):g.mode===ei.TRIANGLE_FAN&&(p.geometry=cu(p.geometry,Cr));else if(g.mode===ei.LINES)p=new Ht(_,x);else if(g.mode===ei.LINE_STRIP)p=new Fn(_,x);else if(g.mode===ei.LINE_LOOP)p=new Ga(_,x);else if(g.mode===ei.POINTS)p=new Ct(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&AE(p,o),p.name=t.createUniqueName(o.name||"mesh_"+e),Xi(p,o),g.extensions&&Os(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return o.extensions&&Os(i,u[0],o),u[0];let d=new De;o.extensions&&Os(i,d,o),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(ks.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new rs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,o=t.joints.length;i<o;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let o=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u){a.push(u);let d=new at;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ua(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],o=i.name?i.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(r.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),h.push(_))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let x=0,w=d.length;x<w;x++){let y=d[x],b=f[x],M=m[x],T=_[x],S=g[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let E=n._createAnimationTracks(y,b,M,T,S);if(E)for(let v=0;v<E.length;v++)p.push(E[v])}return new tl(o,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(o){let r=n._getNodeRef(n.meshCache,i.mesh,o);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,IE)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=t.nodes[e],r=o.name?i.createUniqueName(o.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(i.getDependency("camera",o.camera).then(function(c){return i._getNodeRef(i.cameraCache,o.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new vr:c.length>1?h=new De:c.length===1?h=c[0]:h=new bt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Xi(h,o),o.extensions&&Os(n,h,o),o.matrix!==void 0){let u=new at;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,o=new De;n.name&&(o.name=i.createUniqueName(n.name)),Xi(o,n),n.extensions&&Os(t,o,n);let r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)o.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Ln||d instanceof gn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(o),o})}_createAnimationTracks(e,t,n,i,o){let r=[],a=e.name?e.name:e.uuid,l=[];ms[o.path]===ms.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ms[o.path]){case ms.weights:c=Fi;break;case ms.rotation:c=zi;break;case ms.position:case ms.scale:c=Gi;break;default:switch(n.itemSize){case 1:c=Fi;break;case 2:case 3:default:c=Gi;break}break}let h=i.interpolation!==void 0?TE[i.interpolation]:xo,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+ms[o.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ku(t.constructor),i=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)i[o]=t[o]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof zi?Nu:xl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function DE(s,e,t){let n=e.attributes,i=new Pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let h=ku(No[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let a=new z,l=new z;for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=ku(No[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let r=new Un;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function dp(s,e,t){let n=e.attributes,i=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){s.setAttribute(a,l)})}for(let r in n){let a=Bu[r]||r.toLowerCase();a in s.attributes||i.push(o(n[r],a))}if(e.indices!==void 0&&!s.index){let r=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(r)}return Mt.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),Xi(s,e),DE(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?RE(s,e.targets,t):s})}var LE={tree:"hero_tree.glb",props:"hero_props.glb",cottage:"hero_cottage.glb",train:"hero_train.glb",market:"hero_market.glb",pond:"hero_pond.glb",carouselWindmill:"hero_carousel_windmill.glb"},HE={treeClockwork:"sp_tree_clockwork.glb",train:"sp_train.glb",bridgeGears:"sp_bridge_gears.glb",cottageKit:"sp_cottage_kit.glb",carouselWindmill:"sp_carousel_windmill.glb",aerialFleet:"sp_aerial_fleet.glb"},NE={treeCelestial:"zod_tree_celestial.glb",train:"zod_train.glb",cottageKit:"zod_cottage_kit.glb",carouselWindmill:"zod_carousel_windmill.glb"},BE={treeCandy:"cnd_tree_candy.glb",train:"cnd_train.glb",cottageKit:"cnd_cottage_kit.glb",carouselWindmill:"cnd_carousel_windmill.glb"},kE={treeInkwinter:"ink_tree_inkwinter.glb",train:"ink_train.glb",cottageKit:"ink_cottage_kit.glb",carouselWindmill:"ink_carousel_windmill.glb"},OE={treeAurora:"aur_tree_aurora.glb",train:"aur_train.glb",cottageKit:"aur_cottage_kit.glb",carouselWindmill:"aur_carousel_windmill.glb"},UE=[/^Cottage_(Root|RoofPivot|RoofLocal|Interior|Flame)$/,/^Cottage_(Shingle_[FB]|Snow_[FB]|Ridge(Beam|Snow)|Dormer)$/,/^Train_(Engine|Tender|Rod_L|Rod_R|Coach_(Red|Green)|Wheel_\d+)$/,/^Carousel_(Root|Deck|Horse_\d+)$/,/^Car_(Roof|Finial|FinialSpike|Frieze|FriezeTop|FriezeBot|FriezeCorner_\d+|Bulb(Mid|Top)_\d+)$/,/^Windmill_(Root|Rotor)$/,/^Market_(Stall_(Cocoa|Bakery|Gifts|Florist)|Villager_\d+)$/,/^Pond_Base$/,/^Skater_\d+$/,/^Prop_(Lamp|Bench|Gift_\d+)$/,/^Tree_(Root|SpinGroup|Star|FairyBulb_\d+)$/,/^SP_TreePlaza_(Left|Right)$/,/^SP_TreeCollar_Root$/,/^SP_Collar_(Gear|SatGear)_\d+$/,/^SP_Orrery_(Root|Ring_\d+|SideGear_0)$/,/^SP_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^SP_PondBridge_Root$/,/^SP_GroundGear_[MS]$/,/^SP_Market_(GearPole|PoleGear)$/,/^SP_Cottage_(Wall|Roof)_[ABC]$/,/^SP_Cottage_(HandM|Gear_\d+)$/,/^SP_Carousel_(GearKit|RingGear)$/,/^SP_Windmill_(Root|Rotor)$/,/^SP_Airship_(Root|Prop(Rear|L|R))$/,/^SP_Balloon_(Red|Teal|Purple)$/,/^SP_MechBird_Root$/,/^SP_Bird_(Wing[LR]|BackGear)$/,/^ZOD_TreePlaza_(Left|Right)$/,/^ZOD_TreeSpiral_Root$/,/^ZOD_TreeGarlands_Root$/,/^ZOD_Garlands_(Outer|Waist)$/,/^ZOD_OrbitRing_(0|1|Top0|Top1|CotB)$/,/^ZOD_StarTopper_Root$/,/^ZOD_Top_Star$/,/^ZOD_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^ZOD_Cottage_(Wall|Roof)_[ABC]$/,/^ZOD_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^ZOD_Windmill_(Root|Rotor)$/,/^ZOD_Market_StarPole$/,/^ZOD_Pegasus_Root$/,/^ZOD_Peg_Wing[LR]$/,/^CND_TreePlaza_(Left|Right)$/,/^CND_TreeSpiral_Root$/,/^CND_CandyTopper_Root$/,/^CND_Top_Lollipop$/,/^CND_CandyOrbit_[01]$/,/^CND_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^CND_Cottage_(Wall|Roof)_[ABC]$/,/^CND_CotB_Pinwheel$/,/^CND_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^CND_Windmill_(Root|Rotor)$/,/^CND_Market_CandyPole$/,/^CND_Gingerbread_Root$/,/^CND_Gingy_Arm[LR]$/,/^CND_Balloon_(Pink|Mint|Lemon|Lavender|Peach)$/,/^INK_TreePlaza_(Left|Right)$/,/^INK_TreeSpiral_Root$/,/^INK_LanternTopper_Root$/,/^INK_Top_Lantern$/,/^INK_CloudOrbit_[01]$/,/^INK_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^INK_Cottage_(Wall|Roof)_[ABC]$/,/^INK_CotB_CloudVane$/,/^INK_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^INK_Windmill_(Root|Rotor)$/,/^INK_Market_LanternPole$/,/^INK_Crane_Root$/,/^INK_Crane_Wing[LR]$/,/^INK_SkyLantern_\d+$/,/^AUR_TreePlaza_(Left|Right)$/,/^AUR_TreeSpiral_Root$/,/^AUR_CrystalTopper_Root$/,/^AUR_Top_Snowflake$/,/^AUR_AuroraOrbit_0$/,/^AUR_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^AUR_Cottage_(Wall|Roof)_[ABC]$/,/^AUR_CotB_SnowVane$/,/^AUR_PondArch_Root$/,/^AUR_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^AUR_Windmill_(Root|Rotor)$/,/^AUR_Market_CrystalPole$/];function Uu(s){if(!s)return!1;for(let e of UE)if(e.test(s))return!0;return!1}function pp(s,e,t=!1){let n=s.index?s.toNonIndexed():s.clone();if(n.applyMatrix4(e),!n.attributes.position)return n.dispose(),null;n.attributes.normal||n.computeVertexNormals();let i=n.attributes.position.count;for(let o of Object.keys(n.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&!(t&&o==="uv1")&&n.deleteAttribute(o);return n.attributes.uv||n.setAttribute("uv",new Qe(new Float32Array(i*2),2)),t&&!n.attributes.uv1&&n.setAttribute("uv1",n.attributes.uv.clone()),n}function gs(s,e=new Set){s.updateMatrixWorld(!0);let t=s.matrixWorld.clone().invert(),n=new Map,i=a=>{if(!a||a===s)return!1;if(e.has(a))return!0;let l=typeof a.name=="string"&&a.name.startsWith("pine-");return!!(a.userData?.noBatch||a.userData?.landmarkId||a.userData?.clipEntity&&!l||a.isInstancedMesh||a.isLine||a.isLineSegments||a.isPoints||a.isSprite||a.isLight)},o=a=>{for(let l of[...a.children])if(!i(l))if(l.isMesh&&!Array.isArray(l.material)&&l.material&&l.geometry){if(l.children&&l.children.length>0){o(l);continue}let c=new at().multiplyMatrices(t,l.matrixWorld),h=`${l.material.uuid}|${l.castShadow?1:0}|${l.receiveShadow?1:0}`,u=n.get(h);u||(u={mat:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,items:[]},n.set(h,u)),u.items.push({mesh:l,relMat:c})}else o(l)};o(s);for(let a of n.values()){if(a.items.length<2)continue;let l=a.items.some(d=>!!d.mesh.geometry?.attributes?.uv1),c=[];for(let d of a.items){let f=pp(d.mesh.geometry,d.relMat,l);f&&c.push(f)}if(c.length<2){c.forEach(d=>d.dispose());continue}let h=fn(c,!1);if(c.forEach(d=>d.dispose()),!h)continue;let u=new H(h,a.mat);u.name=`${s.name||"Static"}_Batch`,u.castShadow=a.castShadow,u.receiveShadow=a.receiveShadow,u.userData.clipIgnore=!0,s.add(u);for(let d of a.items)d.mesh.parent&&d.mesh.parent.remove(d.mesh)}let r=a=>{for(let l of[...a.children])i(l)||l.isMesh||(r(l),l.children.length===0&&a.remove(l))};r(s)}function Bo(s){s.updateMatrixWorld(!0);let e=[],t=(n,i)=>{(i||Uu(n.name))&&e.push(n);for(let o of n.children)t(o,!1)};t(s,!0);for(let n=e.length-1;n>=0;n--){let i=e[n],o=i.matrixWorld.clone().invert(),r=new Map,a=c=>{for(let h of[...c.children])if(!Uu(h.name))if(h.isMesh&&!Array.isArray(h.material)&&h.material&&h.geometry){let u=new at().multiplyMatrices(o,h.matrixWorld),d=`${h.material.uuid}|${h.castShadow?1:0}|${h.receiveShadow?1:0}`,f=r.get(d);f||(f={mat:h.material,castShadow:h.castShadow,receiveShadow:h.receiveShadow,items:[]},r.set(d,f)),f.items.push({mesh:h,relMat:u})}else a(h)};a(i);for(let c of r.values()){if(c.items.length<2)continue;let h=c.items.some(m=>!!m.mesh.geometry?.attributes?.uv1),u=[];for(let m of c.items){let _=pp(m.mesh.geometry,m.relMat,h);_&&u.push(_)}if(u.length<2){u.forEach(m=>m.dispose());continue}let d=fn(u,!1);if(u.forEach(m=>m.dispose()),!d)continue;let f=new H(d,c.mat);f.name=`${i.name||"GLB"}_Merged_${c.mat.name||"Mat"}`,f.castShadow=c.castShadow,f.receiveShadow=c.receiveShadow,i.add(f);for(let m of c.items)m.mesh.parent&&m.mesh.parent.remove(m.mesh),m.mesh.geometry&&m.mesh.geometry.dispose()}let l=c=>{for(let h of[...c.children])Uu(h.name)||h.isMesh||(l(h),h.children.length===0&&c.remove(h))};l(i)}}function ko(s,e=8,t={}){let n=t.defaultCastShadow!==!1,i=!!t.isMobile;s.traverse(o=>{if(!o.isMesh)return;o.castShadow=n,o.receiveShadow=!0;let r=o.material;if(!r)return;let a=r.name||"";for(let l of["map","normalMap","bumpMap","roughnessMap","metalnessMap","emissiveMap","aoMap"]){let c=r[l];c&&c.isTexture&&(c.anisotropy=e,c.needsUpdate=!0)}if(r.aoMap&&(r.aoMapIntensity=a.includes("Mat_SP_")||a.includes("Mat_ZOD_")||a.includes("Mat_CND_")||a.includes("Mat_INK_")?1.18:1.12),a.includes("SailCloth"))r.transparent=!0,r.opacity=.56,r.side=rt,r.depthWrite=!1,o.castShadow=!1;else if(a.includes("LanternGlass")){o.material=new Ye({name:r.name,color:16774364,transparent:!0,opacity:.3,roughness:.14,metalness:.08,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("GlassDome")){o.material=new Ye({name:r.name,color:16054783,transparent:!0,opacity:.32,roughness:.12,metalness:.05,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("IcePond")){let l=new Ye({name:r.name,color:14480639,emissive:new ee(5026022),emissiveIntensity:.28,map:r.map||null,bumpMap:r.bumpMap||null,bumpScale:.005,roughness:.18,metalness:.08,envMapIntensity:.95,side:rt});o.material=l,o.castShadow=!1;return}if(a.includes("SnowIvory")&&(r.roughness=.94,r.metalness=0),r.normalMap){let l=r.normalMap.name||r.normalMap.source?.data?.name||"";/Bump/i.test(l)||!a.includes("Mat_SP_")&&r.normalMap?(r.bumpMap=r.normalMap,r.normalMap=null,r.bumpScale=.012,r.needsUpdate=!0):a.includes("Mat_SP_")&&r.normalScale&&r.normalScale.set(.28,.28)}if(a.includes("Mat_SP_BrassBright")?(r.metalness=.78,r.roughness=r.roughnessMap?.26:.22,r.envMapIntensity=2.25):a.includes("Mat_SP_Brass")||a.includes("GoldBrass")||a.includes("Brass")?(r.metalness=.74,r.roughness=r.roughnessMap?.32:.28,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Copper")||a.includes("CopperWarm")?(r.metalness=.76,r.roughness=r.roughnessMap?.3:.26,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Bronze")||a.includes("Mat_SP_Iron")?(r.metalness=.62,r.roughness=r.roughnessMap?.42:.36,r.envMapIntensity=1.85):a.includes("Mat_ZOD_Gold")?(r.metalness=.82,r.roughness=r.roughnessMap?.27:.24,r.envMapIntensity=2.65):a.includes("Mat_ZOD_Brass")||a.includes("Mat_ZOD_Copper")||a.includes("Mat_ZOD_CopperBronze")?(r.metalness=.84,r.roughness=r.roughnessMap?.27:.22,r.envMapIntensity=2.55):a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")?(r.metalness=.34,r.roughness=r.roughnessMap?.3:.25,r.envMapIntensity=1.95):a.includes("Mat_ZOD_Bronze")||a.includes("Mat_ZOD_Iron")?(r.metalness=.68,r.roughness=r.roughnessMap?.36:.3,r.envMapIntensity=2):a.includes("Mat_CND_CaramelGold")||a.includes("Mat_INK_Gold")?(r.metalness=.8,r.roughness=r.roughnessMap?.28:.24,r.envMapIntensity=2.35):a.includes("Mat_CND_Peppermint")||a.includes("Mat_CND_BerryRed")||a.includes("Mat_CND_Strawberry")?(r.metalness=.08,r.roughness=.22,r.envMapIntensity=1.65):a.includes("Mat_INK_Vermilion")||a.includes("Mat_INK_Celadon")||a.includes("Mat_INK_CanopyTile")?(r.metalness=.16,r.roughness=.24,r.envMapIntensity=1.85):a.includes("Mat_AUR_SilverBright")||a.includes("Mat_AUR_SilverPanel")?(r.metalness=.9,r.roughness=r.roughnessMap?.2:.18,r.envMapIntensity=2.75):a.includes("Mat_AUR_SilverMid")||a.includes("Mat_AUR_SilverDark")?(r.metalness=.84,r.roughness=r.roughnessMap?.28:.24,r.envMapIntensity=2.35):a.includes("Mat_AUR_CrystalGlass")?(r.transparent=!0,r.opacity=.44,r.depthWrite=!1,r.side=rt,r.metalness=.18,r.roughness=.05,r.envMapIntensity=2.95,r.emissive=new ee(7654650),r.emissiveIntensity=.22,o.castShadow=!1):a.includes("Mat_AUR_CrystalIce")||a.includes("Mat_AUR_CrystalDeep")?(r.transparent=!0,r.opacity=.62,r.metalness=.24,r.roughness=.08,r.envMapIntensity=2.75,r.emissive=new ee(6470898),r.emissiveIntensity=.18,o.castShadow=!1):a.includes("Mat_AUR_CanopyGlass")?(r.transparent=!0,r.opacity=.72,r.metalness=.22,r.roughness=.1,r.envMapIntensity=2.6,r.emissive=new ee(6732008),r.emissiveIntensity=.14):a.includes("Mat_AUR_FrostSnow")&&(r.roughness=.34,r.metalness=.08,r.emissive=new ee(5941468),r.emissiveIntensity=.06),!i&&(a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")||a.includes("Mat_ZOD_DialRing")||a.includes("Mat_ZOD_Canopy")||a.includes("Mat_ZOD_Valance")||a.includes("Mat_ZOD_TrainPanel")||a.includes("Mat_ZOD_CarouselPlinth"))){let l=new In({name:r.name,color:r.color?r.color.clone():new ee(16777215),map:r.map||null,aoMap:r.aoMap||null,aoMapIntensity:r.aoMapIntensity||1.25,emissive:r.emissive?r.emissive.clone():new ee(0),emissiveMap:r.emissiveMap||null,emissiveIntensity:r.emissiveIntensity||0,roughness:a.includes("DialRing")?.34:.28,metalness:a.includes("DialRing")?.24:.34,clearcoat:a.includes("DialRing")?.58:.72,clearcoatRoughness:.14,envMapIntensity:a.includes("DialRing")?1.35:1.95});o.material=l}r.bumpMap&&typeof r.bumpScale=="number"&&r.bumpScale>.03&&(r.bumpScale=.03),a.includes("WindowGlow")?(r.emissiveIntensity=.68,o.castShadow=!1):a.includes("Bulb")?(r.emissiveIntensity=.72,o.castShadow=!1):a.includes("Mat_INK_SkyLanternGlow")?(r.color.setHex(16752706),r.emissive.setHex(16738842),r.emissiveIntensity=1.15,o.castShadow=!1):a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("SugarGlow")||a.includes("LanternGlow")?(r.emissiveIntensity=1.55,o.castShadow=!1):a.includes("RibbonGlow")||a.includes("CND_Ribbon")||a.includes("INK_Ribbon")?(r.metalness=.06,r.roughness=.52,r.envMapIntensity=.52,r.emissiveIntensity=.16,o.castShadow=!1):a.includes("Mat_ZOD_DialRing")?(r.roughness=.34,r.metalness=.24,r.envMapIntensity=1.35):a.includes("Flame")&&(r.emissiveIntensity=1.8,o.castShadow=!1)})}async function mp(s="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Yi,n=Object.entries(LE);try{let i=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${s}${r}?v=25`);return ko(a.scene,e,{defaultCastShadow:!0}),Bo(a.scene),[o,a.scene]}));return Object.fromEntries(i)}catch(i){return console.warn("[GLB\u52A0\u8F7D] \u56DE\u9000\u81F3\u7A0B\u5E8F\u5316\u8D44\u4EA7:",i?.message||i),null}}async function gp(s="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new Yi,n=Object.entries(HE);try{let i=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${s}${r}?v=57`),l=o==="train"||o==="carouselWindmill";return ko(a.scene,e,{defaultCastShadow:l}),Bo(a.scene),[o,a.scene]}));return Object.fromEntries(i)}catch(i){return console.warn("[\u84B8\u6C7D\u670B\u514BGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u673A\u68B0\u98CE\u683C\u5C42:",i?.message||i),null}}async function yp(s="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,i=new Yi,o=Object.entries(NE);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await i.loadAsync(`${s}${l}?v=57`),h=n?a==="train"||a==="carouselWindmill":!0;return ko(c.scene,e,{defaultCastShadow:h,isMobile:n}),Bo(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u661F\u5EA7GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u661F\u7A7A\u661F\u5EA7\u98CE\u683C\u5C42:",r?.message||r),null}}async function _p(s="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,i=new Yi,o=Object.entries(BE);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await i.loadAsync(`${s}${l}?v=57`),h=n?a==="train"||a==="carouselWindmill":!0;return ko(c.scene,e,{defaultCastShadow:h,isMobile:n}),Bo(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u7CD6\u679CGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u7CD6\u679C\u59DC\u997C\u98CE\u683C\u5C42:",r?.message||r),null}}async function vp(s="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,i=new Yi,o=Object.entries(kE);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await i.loadAsync(`${s}${l}?v=57`),h=n?a==="train"||a==="carouselWindmill":!0;return ko(c.scene,e,{defaultCastShadow:h,isMobile:n}),Bo(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u6C34\u58A8GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u6C34\u58A8\u96EA\u97F5\u98CE\u683C\u5C42:",r?.message||r),null}}async function Ep(s="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,i=new Yi,o=Object.entries(OE);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await i.loadAsync(`${s}${l}?v=57`),h=n?a==="train"||a==="carouselWindmill":!0;return ko(c.scene,e,{defaultCastShadow:h,isMobile:n}),Bo(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u6781\u5149GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u6781\u5149\u6C34\u6676\u51B0\u5BAB\u98CE\u683C\u5C42:",r?.message||r),null}}function Fe(s,e,t=!1){let n=s?.getObjectByName(e);if(!n)return null;let i=n.clone(!0);if(i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1),t){let o=new Map;i.traverse(r=>{if(!r.isMesh||!r.material)return;let a=r.material.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("Flame")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")||a.includes("SugarGlow")||a.includes("LanternGlow")||a.includes("SkyLanternGlow"))&&(o.has(r.material.uuid)||o.set(r.material.uuid,r.material.clone()),r.material=o.get(r.material.uuid))})}return i}function Ml(s,e,t=.32,n=2.4,i=.25,o=2.4){let r=new Set;s.traverse(a=>{if(!a.isMesh||!a.material)return;let l=a.material;if(r.has(l.uuid))return;r.add(l.uuid);let c=l.name||"";c.includes("WindowGlow")?e.push({mat:l,day:t,night:n}):c.includes("Bulb")&&e.push({mat:l,day:i,night:o})})}function xp(s,e,t){let n=Fe(s,"Prop_Lamp",!1)||new De;return Ml(n,e,.45,2.75,.4,2.9),n}function Mp(s,e,t,n,i,o,r,a){let l=new De;l.position.set(-3.05,.02,2.05),a(l,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let c=Fe(t.pond,"Pond_Base");c&&l.add(c);let h=[];for(let _=0;_<=56;_++){let g=Lo(_/56*Math.PI*2,1.18,.72);h.push(new z(g.x,.156,g.z))}let u=new Fn(new qe().setFromPoints(h),new Rt({color:16777215,transparent:!0,opacity:.55}));l.add(u);let d=Fe(t.props,"Prop_Bench");d&&(d.position.set(-.35,.14,1.48),d.rotation.y=Math.PI,l.add(d));let f=xp(t.props,i,o);f.position.set(1.92,.12,-.58);let m=xp(t.props,i,o);m.position.set(-1.95,.12,-.45),l.add(f,m),r(l,"pond"),s.add(l)}function wp(s,e,t,n,i,o,r,a,l,c,h){let u=[{parent:s,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:s,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],d=null,f=null,m=null,_=[];return u.forEach((g,p)=>{let x=new De;x.position.set(g.x,.02,g.z),x.rotation.y=g.rot,x.scale.setScalar(g.scale),c(x,g.interactive?"cottage-03":`cottage-${p}`,"cottage",["terrain"],.06),Qn(x,t,2.35,1.98,.01,h);let w=Fe(n.cottage,"Cottage_Root",g.interactive),y=null,b=[];if(w){x.add(w),Ml(w,o,.68,2.55,.65,2.6);let T=w.getObjectByName("Cottage_RoofPivot");y=w.getObjectByName("Cottage_RoofLocal")||T||w,y.children.forEach(v=>{/^Cottage_(Shingle_[FB]|Snow_[FB]|Ridge(Beam|Snow)|Dormer)$/.test(v.name||"")&&b.push(v)});let S=y,E=new bt;if(E.position.set(.52,1.24,-.22),S.add(E),a.push(E),g.interactive){d=T,m=w.getObjectByName("Cottage_Flame"),f=new an(16751421,.8,4,1.5),f.position.set(-.1,.76,0),x.add(f);let v=new an(16758100,.15,4.6,1.8);v.position.set(0,.9,1.18),x.add(v),r.push({light:v,day:0,night:1.8}),l(x,"cottage")}else{let v=w.getObjectByName("Cottage_Interior");v&&(v.visible=!1)}}let M=new Ht(new rn(new it(1.72,1.06,1.36),24),new Rt({color:10373691,transparent:!0,opacity:g.interactive?.72:.56}));M.position.y=.73,M.visible=!1,x.add(M),i.push(M),_.push({root:x,roofLocal:y,paperRoofShells:b,interactive:g.interactive,idx:p}),g.parent.add(x)}),{cottageNodes:_,update(g,p,x){if(d&&(d.rotation.x=-g*1.04),f){let w=.85+Math.sin(p*14)*.14+Math.cos(p*21)*.08;m&&m.scale.set(1,w,1),f.intensity=(.9+x*2.1+g*2.6)*w}}}}function bp(s,e,t,n,i,o,r,a,l){let c=new De;c.position.set(3.42,.02,2.24);let h=new H(new Et(3.48,2.7),e.marketCourtyard);h.rotation.x=-Math.PI*.5,h.position.set(0,.006,.04),h.receiveShadow=!0,l(h),c.add(h);let u=[{x:-.82,z:-.78,rot:.16,node:"Market_Stall_Cocoa"},{x:.84,z:-.78,rot:-.16,node:"Market_Stall_Bakery"},{x:-1.04,z:.34,rot:.52,node:"Market_Stall_Gifts"},{x:1.06,z:.34,rot:-.52,node:"Market_Stall_Florist"}],d=[];u.forEach((b,M)=>{let T=new De;T.position.set(b.x,0,b.z),T.rotation.y=b.rot,T.scale.setScalar(.65),a(T,`market-stall-${M}`,"market",["terrain"],.05),Qn(T,e,1.56,1,.015,l);let S=Fe(t.market,b.node,!0);S&&(T.add(S),S.traverse(v=>{if(!v.isMesh||!v.material)return;(v.material.name||"").includes("Bulb")&&(d.push(v.material),i.push({mat:v.material,day:.72,night:2.5}))}));let E=new Ht(new rn(new it(1.18,.44,.58),24),new Rt({color:10373691,transparent:!0,opacity:.62}));E.position.y=.22,E.visible=!1,T.add(E),n.push(E),c.add(T)});let f=[[-1.56,.56],[-1.3,-1.08],[1.32,-1.08],[1.56,.56]],m=[],_=f.map(([b,M])=>{let T=new H(new ze(.024,.028,1.05,6),e.barkDark);return T.position.set(b,.525,M),T.castShadow=!0,l(T),c.add(T),m.push(T),new z(b,1.02,M)}),g=[10373691,14262347,4024915,16117739],p=e.lanternBulb.clone();d.push(p),i.push({mat:p,day:.75,night:2.6});for(let b=0;b<_.length-1;b++){let M=_[b],T=_[b+1],S=new z((M.x+T.x)*.5,.84,(M.z+T.z)*.5),E=new Sn([M,S,T]),v=new Fn(new qe().setFromPoints(E.getPoints(16)),new Rt({color:7096368}));l(v),c.add(v);for(let R=1;R<=5;R++){let N=E.getPoint(R/6),L=new H(new wt(.052,.11,3),new Ye({color:g[(R+b)%g.length],roughness:.88}));if(L.position.set(N.x,N.y-.05,N.z),L.rotation.z=Math.PI,l(L),c.add(L),R%2===1){let A=new H(new Je(.026,6,5),p);A.position.set(N.x,N.y-.015,N.z),l(A),c.add(A)}}}let x=[];[{x:-.56,z:-.24,rot:Math.PI+.2},{x:.54,z:-.26,rot:Math.PI-.25},{x:-.58,z:.64,rot:-1.1},{x:.62,z:.6,rot:1.1},{x:.02,z:.26,rot:2.9}].forEach((b,M)=>{let T=Fe(t.market,`Market_Villager_${M%3}`);T&&(T.position.set(b.x,.01,b.z),T.rotation.y=b.rot,c.add(T),x.push(T))});let y=new an(16760420,.5,5.4,1.6);return y.position.set(0,1.35,0),c.add(y),o.push({light:y,day:.5,night:2.8}),r(c,"market"),s.add(c),{marketRoot:c,poleCoords:f,woodPoles:m,update(b,M,T){x.forEach((S,E)=>{let v=T?.16:.035,R=T?9.5:2.1;S.rotation.z=Math.sin(b*R+E*1.4)*v,S.position.y=.01+(T?Math.abs(Math.sin(b*8+E))*.09:0)}),T?d.forEach((S,E)=>{S.emissiveIntensity=1.6+Math.sin(b*16+E*.8)*1.1}):d.forEach(S=>{S.emissiveIntensity=Ae(.72,2.5,M)})}}}function Tp(s,e,t,n,i,o,r){let a=new De;a.position.set(-4.15,.02,-4.08),a.scale.setScalar(.65),o(a,"carousel","carousel",["terrain"],.08),Qn(a,e,3,3,.008,r);let l=Fe(t.carouselWindmill,"Carousel_Root",!0),c=null,h=[],u=[],d=[];if(l){a.add(l),c=l.getObjectByName("Carousel_Deck"),c&&c.children.forEach(m=>{/^Car_(Roof|Finial|FinialSpike|Frieze|FriezeTop|FriezeBot|FriezeCorner_\d+|Bulb(Mid|Top)_\d+)$/.test(m.name||"")&&d.push(m)});for(let m=0;m<6;m++){let _=l.getObjectByName(`Carousel_Horse_${m}`);_&&h.push({group:_,baseY:_.position.y,phase:m*1.05})}let f=new Set;l.traverse(m=>{m.isMesh&&m.material&&(m.material.name||"").includes("Bulb")&&!f.has(m.material.uuid)&&(f.add(m.material.uuid),u.push(m.material))})}return i(a,"carousel"),s.add(a),{root:a,deck:c,paperCanopyNodes:d,update(f,m,_,g){c&&(c.rotation.y=-f),h.forEach(p=>{p.group.position.y=p.baseY+Math.sin(f*2.5+p.phase)*.16}),u.forEach((p,x)=>{let w=g?(Math.sin(m*18+x*.9)*.5+.5)*2.2:0;p.emissiveIntensity=Ae(.35,2.2,_)+w})}}}function Sp(s,e,t,n,i,o,r,a,l,c,h,u,d){let f=new De;f.scale.setScalar(1.22),h(f,"train-engine","train",["terrain","plaza","pond-base"],.04);let m=Fe(i.train,"Train_Engine",!0),_=[],g=[];if(m){f.add(m),Ml(m,a,.4,2.3,.35,2.6);for(let A=0;A<6;A++){let k=m.getObjectByName(`Train_Wheel_${A}`);k&&_.push(k)}let N=m.getObjectByName("Train_Rod_L"),L=m.getObjectByName("Train_Rod_R");N&&g.push(N),L&&g.push(L)}let p=new bt;p.position.set(0,.96,.43),f.add(p);let x=new Co(16767628,.8,10.5,Math.PI*.24,.58,1.35);x.position.set(0,.56,.62);let w=new bt;w.position.set(0,.02,4.2),f.add(x,w),x.target=w,l.push({light:x,day:.9,night:22});let y=new an(16765562,.15,2.4,1.8);y.position.set(0,.56,.78),f.add(y),l.push({light:y,day:.15,night:2.2}),c(f,"train");let b=new De;b.scale.setScalar(1.22),h(b,"train-tender","train",["terrain","plaza","pond-base"],.04);let M=Fe(i.train,"Train_Tender");M&&b.add(M),c(b,"train");let T=["Train_Coach_Red","Train_Coach_Green"].map((N,L)=>{let A=new De;A.scale.setScalar(1.22),h(A,`train-car-${L}`,"train",["terrain","plaza","pond-base"],.04);let k=Fe(i.train,N,!0);return k&&(A.add(k),Ml(k,a,.4,2.3,.3,2.4)),c(A,"train"),A}),S=[{obj:f,offset:0},{obj:b,offset:.96},{obj:T[0],offset:2.02},{obj:T[1],offset:3.3}];S.forEach(N=>t.add(N.obj));let E=new z,v=r.getLength(),R=1;return{chimneyAnchor:p,currentPos:E,setMorphScale(N){R=N},update(N,L,A,k,V,Y,X=0){let U=R>.015,W=!k&&Math.abs(E.x)<.98,K=V>35&&!W&&k;x.intensity=K?Ae(.9,22,X):0,y.intensity=K?Ae(.15,2.2,X):0,m&&(m.visible=U,m.scale.setScalar(Math.max(.01,R))),S.forEach((re,Z)=>{let ge=((N-re.offset/v)%1+1)%1,P=r.getPointAt(ge),C=r.getTangentAt(ge),F=k?Y>.05?P.x<0?e:t:s:P.x<0?e:t;re.obj.parent!==F&&F.add(re.obj);let j=!k&&Math.abs(P.x)<.98;Z===0?(re.obj.visible=!0,re.obj.scale.setScalar(1.22)):(re.obj.visible=V>35&&!j&&U,re.obj.scale.setScalar(1.22*Math.max(.01,R)));let ie=F===s?P.y+.02+Y*d[4].offsetY:P.y+.02;re.obj.position.set(P.x,ie,P.z),re.obj.rotation.set(0,Math.atan2(C.x,C.z),0),Z===0&&E.set(P.x,ie,P.z)});let q=L*5.2*A;_.forEach(re=>re.rotation.x=q),g.forEach(re=>{re.position.y=.14+Math.sin(q)*.04,re.position.z=.02+Math.cos(q)*.045})}}}function Rp(s,e,t,n){let o=[{offset:0,rx:1.18,rz:.74},{offset:Math.PI*2/3,rx:1.12,rz:.7},{offset:Math.PI*4/3,rx:1.06,rz:.66}].map((r,a)=>{let l=Fe(e.pond,`Skater_${a}`)||new De;return n(l,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l,"pond"),s.add(l),{root:l,...r}});return{update(r,a,l,c){for(let h of o){let u=Lo(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll+Math.sin(l*4.5+h.offset)*.04}}}}function Ap(s,e=14340290){let t=s.paperSnow.clone();return t.color=new ee(e),t.roughness=.94,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2,t}function wl(s,e,t,n,i,o,r){let a=new Sn(e.map(([l,c])=>new z(l,.014,c)));for(let l=0;l<n;l++){let c=n===1?.5:l/(n-1),h=a.getPointAt(c),u=a.getTangentAt(c).normalize(),d=new z(-u.z,0,u.x),f=l%2===0?3:2,m=t*.92/(f===3?3:2.15);for(let _=0;_<f;_++){let g=(_-(f-1)*.5)*(m+.025),p=new H(Le(m,.022,.165,.01,1),(l+_)%2===0?i:o);p.position.set(h.x+d.x*g,.013,h.z+d.z*g),p.rotation.y=Math.atan2(u.x,u.z)+((l*7+_*3)%5-2)*.02,p.receiveShadow=!0,r(p),s.add(p)}}}function Cp(s,e){let t=new De,n=new H(new Je(.18,12,10),s.paperSnow);n.position.y=.14,n.scale.set(1.06,.88,1.06),n.castShadow=!0,n.receiveShadow=!0;let i=new H(new Je(.125,12,10),s.paperSnow);i.position.y=.35,i.castShadow=!0;let o=new H(new $t(.105,.028,7,14),s.crimson);o.rotation.x=Math.PI*.5,o.position.y=.268;let r=new H(Le(.046,.145,.024,.008,1),s.crimson);r.position.set(.068,.195,.088),r.rotation.set(-.26,.18,-.22);let a=new H(new Je(.116,12,8),e);a.scale.set(1.02,.86,1.02),a.position.set(0,.43,-.01),a.rotation.x=-.18;let l=new H(new $t(.108,.024,7,14),s.paperSnow);l.rotation.x=Math.PI*.5,l.position.set(0,.41,-.008),l.rotation.x=Math.PI*.5-.16;let c=new H(new Je(.036,8,6),s.paperSnow);c.position.set(0,.525,-.032);let h=new H(new wt(.022,.11,7),new Ye({color:14250806,roughness:.85}));h.rotation.x=Math.PI*.5,h.position.set(0,.345,.142);for(let u of[-.044,.044]){let d=new H(new Je(.016,6,5),s.coal);d.position.set(u,.378,.114),t.add(d)}for(let u=-2;u<=2;u++){let d=new H(new Je(.0085,5,4),s.coal);d.position.set(u*.024,.305+Math.abs(u)*.006,.12-Math.abs(u)*.008),t.add(d)}for(let u of[.185,.12]){let d=new H(new Je(.018,6,5),s.coal);d.position.set(0,u,.178),t.add(d)}for(let u of[-1,1]){let d=new H(new ze(.01,.015,.22,5),s.barkDark);d.position.set(u*.195,.225,.01),d.rotation.z=u*-.95;let f=new H(new ze(.006,.009,.075,4),s.barkDark);f.position.set(u*.26,.275,.01),f.rotation.z=u*-.35,t.add(d,f)}return t.add(n,i,o,r,a,l,c,h),t}function Pp(s){let e=new De;for(let o of[-.145,.145]){let r=new H(Le(.024,.024,.56,.008,1),s.metalDark);r.position.set(o,.025,0);let a=new H(new $t(.06,.012,6,12,Math.PI*1.05),s.metalDark);a.rotation.y=Math.PI*.5,a.position.set(o,.078,.26);for(let l of[-.17,.11]){let c=new H(new it(.022,.09,.022),s.barkDark);c.position.set(o,.07,l),e.add(c)}e.add(r,a)}let t=new H(new ze(.011,.011,.3,6),s.barkDark);t.rotation.z=Math.PI*.5,t.position.set(0,.115,.28),e.add(t);for(let o=-1;o<=1;o++){let r=new H(Le(.092,.024,.46,.008,1),s.woodClapboard);r.position.set(o*.104,.12,-.02),r.castShadow=!0,e.add(r)}let n=[{x:-.04,y:.185,z:-.08,s:[.15,.12,.15],r:.16,mat:s.crimson},{x:.08,y:.175,z:.06,s:[.12,.1,.12],r:-.28,mat:s.feltGreen},{x:-.02,y:.285,z:-.06,s:[.1,.095,.1],r:.45,mat:s.crimson}];for(let o of n){let r=new H(Le(o.s[0],o.s[1],o.s[2],.012,1),o.mat);r.position.set(o.x,o.y,o.z),r.rotation.y=o.r,r.castShadow=!0;let a=new H(new it(o.s[0]+.012,o.s[1]+.008,.022),s.goldFoil);a.position.copy(r.position),a.rotation.y=o.r,e.add(r,a)}let i=new H(new wt(.05,.16,6),s.feltGreenLight);return i.rotation.set(.9,.4,.25),i.position.set(.09,.16,-.14),e.add(i),e}function Ip(s,e=1){let t=new De;[[0,.16,0,.21],[-.16,.12,.07,.15],[.16,.12,-.06,.16]].forEach(([i,o,r,a],l)=>{let c=new H(new xi(a,1),l===0?s.feltGreen:s.feltGreenLight);c.scale.set(1.12,.94,1.06),c.position.set(i,o,r),c.castShadow=!0,c.receiveShadow=!0,t.add(c);for(let u=0;u<5;u++){let d=u/5*Math.PI*2+l*.5,f=new H(new wt(a*.44,a*.92,4),s.feltGreen);f.position.set(i+Math.cos(d)*a*.72,o+.01,r+Math.sin(d)*a*.72),f.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),t.add(f)}let h=new H(new Je(a*.78,10,8),s.paperSnow);h.scale.set(1.08,.42,.96),h.position.set(i,o+a*.68,r),t.add(h)});for(let[i,o,r]of[[-.08,.22,.17],[-.03,.25,.18],[.1,.19,.16],[.02,.27,-.13]]){let a=new H(new Je(.03,6,5),s.crimson);a.position.set(i,o,r),t.add(a)}return t.scale.setScalar(e*1.18),t}function Dp(s,e){let t=new De,n=new H(new ze(.065,.085,.07,8),s.stoneBase);n.position.y=.035;let i=new H(new ze(.022,.026,.78,6),s.metalDark);i.position.y=.42,i.castShadow=!0;for(let a of[.74,-.74]){let l=new H(Le(.36,.056,.026,.008,1),s.paperSnow);l.position.set(0,.72,.02),l.rotation.z=a,t.add(l);for(let c of[-.12,.12]){let h=new H(new it(.075,.059,.028),s.crimson);h.position.set(Math.cos(a)*c,.72+Math.sin(a)*c,.02),h.rotation.z=a,t.add(h)}}let o=new H(new it(.28,.026,.026),s.metalDark);o.position.set(0,.5,.02),t.add(o);let r=s.lanternBulb.clone();r.color=new ee(15224127),r.emissive=new ee(15088686),e.push({mat:r,day:.35,night:2.2});for(let a of[-.11,.11]){let l=new H(new ze(.052,.052,.04,10),s.metalDark);l.rotation.x=Math.PI*.5,l.position.set(a,.49,.026);let c=new H(new Je(.036,8,6),r);c.position.set(a,.49,.048),t.add(l,c)}return t.add(n,i),t}function FE(s){let e=new De,t=new H(Le(.24,.35,.026,.008,1),s.barkDark);t.position.set(0,.175,.048),t.rotation.x=-.18,t.castShadow=!0;let n=new H(Le(.24,.35,.026,.008,1),s.barkDark);n.position.set(0,.175,-.048),n.rotation.x=.18,n.castShadow=!0,e.add(t,n);let i=new H(new Et(.18,.24),s.twilightBlue);i.position.set(0,.015,.016),t.add(i);for(let[o,r]of[[.065,.11],[.02,.13],[-.025,.095],[-.065,.12]]){let a=new H(new Et(r,.012),s.paperSnow);a.position.set(0,o,.002),i.add(a)}return e}function Lp(s,e="gifts"){let t=new De,n=new H(Le(.32,.14,.24,.012,1),s.woodClapboard);n.position.y=.07,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let i=new H(Le(.34,.028,.26,.008,1),s.barkDark);if(i.position.y=.138,t.add(i),e==="gifts")for(let[o,r,a,l,c]of[[-.07,.2,.01,[.11,.11,.11],s.crimson],[.07,.19,-.02,[.1,.1,.1],s.feltGreen],[0,.26,.01,[.09,.09,.09],s.crimson]]){let h=new H(Le(l[0],l[1],l[2],.01,1),c);h.position.set(o,r,a),h.castShadow=!0;let u=new H(new it(l[0]+.01,l[1]+.008,.018),s.goldFoil);u.position.copy(h.position),t.add(h,u)}else for(let[o,r]of[[-.08,-.04],[.02,-.04],[-.05,.05],[.06,.04]]){let a=new H(new ze(.032,.028,.072,8),s.crimson);a.position.set(o,.17,r);let l=new H(new ze(.026,.026,.012,8),s.paperSnow);l.position.set(o,.208,r),t.add(a,l)}return t}function Hp(s){let e=new De;for(let o of[-.17,.17])for(let r of[-.07,.07]){let a=new H(Le(.032,.34,.032,.008,1),s.barkDark);a.position.set(o,.17,r),a.castShadow=!0,e.add(a)}let t=new H(Le(.37,.026,.17,.006,1),s.barkDark);t.position.y=.026,e.add(t);for(let o=0;o<3;o++){let r=o===2?3:4;for(let a=0;a<r;a++){let l=new H(new ze(.034,.034,.16,7),(a+o)%2===0?s.cottageWood:s.woodClapboard);l.rotation.x=Math.PI*.5,l.position.set(-((r-1)*.074)*.5+a*.074,.072+o*.068,0),e.add(l)}}let n=new De;n.position.set(.32,.135,.01);let i=new H(new ze(.088,.088,.26,12),s.woodClapboard);i.scale.set(1.06,1,1.06),i.castShadow=!0,n.add(i);for(let o of[-.075,.075]){let r=new H(new $t(.095,.011,6,14),s.metalDark);r.rotation.x=Math.PI*.5,r.position.y=o,n.add(r)}return e.add(n),e}function zE(s,e=1){let t=new De,n=[[0,.08,0,.16,1.25,.72,.98],[.18,.055,.08,.105,1.18,.65,1],[-.14,.045,.11,.085,1.12,.62,.95]];for(let[i,o,r,a,l,c,h]of n){let u=new H(new Za(a,0),s.stoneBase);u.scale.set(l,c,h),u.position.set(i,o,r),u.castShadow=!0,u.receiveShadow=!0;let d=new H(new Je(a*.82,8,6),s.paperSnow);d.scale.set(l*.94,.3,h*.9),d.position.set(i,o+a*c*.85,r),t.add(u,d)}return t.scale.setScalar(e),t}function GE(s,e=.65){let t=new De,n=new H(new ze(.05,.08,.3,6),s.barkDark);n.position.y=.15,t.add(n);for(let o=0;o<3;o++){let r=new H(ps(.46-o*.1,.56-o*.06,8,.76),o%2===0?s.feltGreen:s.feltGreenLight);r.position.y=.48+o*.3,r.castShadow=!0,r.receiveShadow=!0;let a=new H(ps(.47-o*.1,.1,8,.8),s.paperSnow);a.position.y=.25+o*.3,t.add(r,a)}let i=new H(new wt(.12,.18,8),s.paperSnow);return i.position.y=1.38,t.add(i),t.scale.setScalar(e),t}function Np(s,e,t,n,i,o,r){let a=Ap(i,12628382),l=Ap(i,11180678);wl(s,[[-.2,1.56],[-.2,2.58],[-.2,3.62]],.42,11,a,l,r),wl(e,[[.2,1.56],[.2,2.58],[.2,3.62]],.42,11,l,a,r),wl(s,[[-1.92,-.18],[-2.35,-.12],[-2.8,.22],[-3.04,.82]],.38,10,a,l,r),wl(e,[[1.92,-.18],[2.46,.02],[2.98,.36],[3.38,.86],[3.43,1.44]],.38,13,l,a,r);let c=Cp(i,i.crimson);c.position.set(-2.08,.02,.44),c.rotation.y=.65,r(c),t.add(c);let h=Cp(i,i.feltGreen);h.position.set(2.14,.02,.76),h.rotation.y=-.35,r(h),n.add(h);let u=Pp(i);u.position.set(1.26,.02,1.98),u.rotation.y=.62,r(u),n.add(u);let d=Pp(i);d.position.set(4.18,.02,-.02),d.rotation.y=-.45,r(d),n.add(d);let f=Hp(i);f.position.set(5.48,.02,-2.62),f.rotation.y=-.32,r(f),n.add(f);let m=Hp(i);m.position.set(-3.26,.02,-3.02),m.rotation.y=.24,r(m),t.add(m);let _=[[-6.62,.02,.18,.85],[-6.38,.02,-.78,.76]];for(let[E,v,R,N]of _){let L=Ip(i,N);L.position.set(E,v,R),r(L),t.add(L)}let g=[[6.62,.02,.22,.85],[6.35,.02,-2.62,.82],[1.32,.02,3.42,.74]];for(let[E,v,R,N]of g){let L=Ip(i,N);L.position.set(E,v,R),r(L),n.add(L)}let p=Dp(i,o);p.position.set(5.16,.02,4.84),p.rotation.y=-.3,p.scale.setScalar(1.2),r(p),n.add(p);let x=Dp(i,o);x.position.set(-6.42,.02,2.32),x.rotation.y=.45,x.scale.setScalar(1.12),r(x),t.add(x);let w=FE(i);w.position.set(3.44,.02,3.46),w.rotation.y=-.18,r(w),n.add(w);let y=Lp(i,"gifts");y.position.set(2.46,.02,3.44),y.rotation.y=.35,r(y),n.add(y);let b=Lp(i,"cocoa");b.position.set(4.38,.02,3.44),b.rotation.y=-.32,r(b),n.add(b);let M=Dr(i);M.position.set(4.12,.02,-2.35),M.rotation.y=-.22,r(M),n.add(M);let T=[[t,-5.65,.02,4.74,.92],[t,-2.5,.02,4.82,.8],[n,2.75,.02,4.82,.88],[n,5.62,.02,4.78,.86]];for(let[E,v,R,N,L]of T){let A=zE(i,L);A.position.set(v,R,N),r(A),E.add(A)}let S=[[t,-6.96,.02,-.92,.56],[t,-5.85,.02,-4.42,.6],[n,6.96,.02,-.92,.56]];for(let[E,v,R,N,L]of S){let A=GE(i,L);A.position.set(v,R,N),Qn(A,i,.9,.9,.008,r),r(A),E.add(A)}}var Oo=[{id:"papercraft",name:"\u7AE5\u8BDD\u7EB8\u827A\u5723\u8BDE",shortName:"\u7AE5\u8BDD\u7EB8\u827A",subtitle:"\u624B\u4F5C\u5361\u7EB8 \xB7 \u7F8A\u6BDB\u6BE1\u5FAE\u7F29",accent:"#9e4a3b"},{id:"steampunk",name:"\u84B8\u6C7D\u670B\u514B\u673A\u68B0\u5947\u5883",shortName:"\u84B8\u6C7D\u670B\u514B",subtitle:"\u9EC4\u94DC\u9F7F\u8F6E \xB7 \u5929\u4F53\u4EEA\u4E0E\u98DE\u8247",accent:"#c8923c"},{id:"constellation",name:"\u661F\u7A7A\u661F\u5EA7\u5947\u5883",shortName:"\u661F\u7A7A\u661F\u5EA7",subtitle:"\u661F\u8F68\u5929\u76D8 \xB7 \u5929\u6587\u5C0F\u5C4B\u4E0E\u94F6\u6CB3\u5217\u8F66",accent:"#5a78c8"},{id:"candyland",name:"\u7CD6\u679C\u59DC\u997C\u4ED9\u5883",shortName:"\u7CD6\u679C\u59DC\u997C",subtitle:"\u7126\u7CD6\u59DC\u997C \xB7 \u62D0\u6756\u7CD6\u4E0E\u9A6C\u5361\u9F99\u6C14\u7403",accent:"#c85076"},{id:"inkwinter",name:"\u6C34\u58A8\u96EA\u97F5\u51AC\u666F",shortName:"\u6C34\u58A8\u96EA\u97F5",subtitle:"\u5BA3\u7EB8\u9752\u7EFF \xB7 \u6731\u7802\u98DE\u6A90\u4E0E\u5B54\u660E\u706F",accent:"#b4322a"},{id:"aurora",name:"\u5317\u6B27\u6781\u5149\u6C34\u6676\u51B0\u5BAB",shortName:"\u6781\u5149\u51B0\u5BAB",subtitle:"\u51B0\u6676\u96EA\u82B1 \xB7 \u62C9\u4E1D\u94C2\u94F6\u4E0E\u5317\u6781\u6781\u5149",accent:"#4da8c9"}],ji=["steampunk","constellation","candyland","inkwinter","aurora"];function bl(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.02,.36,e),treeStarOut:1-Ke(.1,.3,e),orrery:Ke(.22,.56,e),bridge:Ke(.16,.56,e),ground:Ke(.2,.58,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainSteam:Ke(.46,.74,e),aerial:Ke(.55,1,e),sky:Ke(.24,.86,e)}}function Hr(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.04,.38,e),treeStarOut:1-Ke(.12,.32,e),topper:Ke(.22,.56,e),pond:Ke(.16,.54,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainZodiac:Ke(.46,.74,e),sky:Ke(.4,.96,e)}}function Nr(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.04,.38,e),treeStarOut:1-Ke(.12,.32,e),topper:Ke(.22,.56,e),pond:Ke(.16,.54,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainCandy:Ke(.46,.74,e),aerial:Ke(.52,.98,e),sky:Ke(.28,.9,e)}}function Br(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.04,.38,e),treeStarOut:1-Ke(.12,.32,e),topper:Ke(.22,.56,e),pond:Ke(.16,.54,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainInk:Ke(.46,.74,e),aerial:Ke(.52,.98,e),sky:Ke(.28,.9,e)}}function Uo(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.04,.38,e),treeStarOut:1-Ke(.12,.32,e),topper:Ke(.22,.56,e),pond:Ke(.16,.54,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainAurora:Ke(.46,.74,e),sky:Ke(.26,.9,e)}}function Fu(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function VE(s,e){let t=s.index?s.toNonIndexed():s.clone();t.applyMatrix4(e),t.attributes.normal||t.computeVertexNormals();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);return t}function WE(){if(typeof document>"u")return null;let s=128,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n,i,0,n,i,n*.65);o.addColorStop(0,"rgba(255,250,235,0.95)"),o.addColorStop(.22,"rgba(255,232,188,0.40)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=n*.88,a=n*.82,l=n*.11;t.beginPath(),t.moveTo(n,i-r),t.quadraticCurveTo(n+l,i-l,n+a,i),t.quadraticCurveTo(n+l,i+l,n,i+r),t.quadraticCurveTo(n-l,i+l,n-a,i),t.quadraticCurveTo(n-l,i-l,n,i-r),t.closePath(),t.fillStyle="rgba(255,252,240,0.96)",t.fill();let c=new qt(e);return c.colorSpace=gt,c}function Bp(s,e,t,n,i,o,r){let a=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];s.strokeStyle=o,s.lineWidth=Math.max(2.5,n*.014),s.beginPath(),s.arc(e,t,n,0,Math.PI*2),s.stroke(),s.lineWidth=Math.max(1.4,n*.006),s.beginPath(),s.arc(e,t,n*.965,0,Math.PI*2),s.stroke(),s.lineWidth=Math.max(2.2,n*.011),s.beginPath(),s.arc(e,t,i,0,Math.PI*2),s.stroke(),s.lineWidth=Math.max(1.2,n*.005),s.beginPath(),s.arc(e,t,i*.96,0,Math.PI*2),s.stroke();for(let h=0;h<60;h++){let u=h/60*Math.PI*2-Math.PI*.5,d=h%5===0,f=d?n*.925:n*.942,m=n*.965;s.lineWidth=d?Math.max(2,n*.009):Math.max(1,n*.004),s.beginPath(),s.moveTo(e+Math.cos(u)*f,t+Math.sin(u)*f),s.lineTo(e+Math.cos(u)*m,t+Math.sin(u)*m),s.stroke()}let l=(n*.93+i)*.5,c=Math.round((n-i)*.62);s.fillStyle=r,s.font=`600 ${c}px Georgia, "Times New Roman", serif`,s.textAlign="center",s.textBaseline="middle";for(let h=0;h<12;h++){let u=h/12*Math.PI*2-Math.PI*.5;s.save(),s.translate(e+Math.cos(u)*l,t+Math.sin(u)*l),s.rotate(u+Math.PI*.5),s.fillText(a[h],0,0),s.restore()}}function XE(){if(typeof document>"u")return null;let s=1024,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5;Bp(t,n,i,488,382,"rgba(242,208,142,0.92)","rgba(248,220,162,0.95)"),t.strokeStyle="rgba(232,192,122,0.55)",t.lineWidth=3;for(let a=0;a<72;a++){let l=a/72*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*490,i+Math.sin(l)*490),t.lineTo(n+Math.cos(l)*504,i+Math.sin(l)*504),t.stroke()}t.strokeStyle="rgba(238,200,132,0.52)",t.lineWidth=2.2;for(let a of[318,246,168,92])t.beginPath(),t.arc(n,i,a,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(232,194,126,0.34)",t.lineWidth=1.6;for(let a=0;a<12;a++){let l=a/12*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*52,i+Math.sin(l)*52),t.lineTo(n+Math.cos(l)*380,i+Math.sin(l)*380),t.stroke()}let o=[{rx:354,ry:174,rot:-.34,beads:[.35,2.38,4.72]},{rx:326,ry:196,rot:.42,beads:[.95,3.65]},{rx:274,ry:230,rot:-.18,beads:[1.72,5.25]}];for(let a of o){t.save(),t.translate(n,i),t.rotate(a.rot),t.strokeStyle="rgba(246,216,154,0.72)",t.lineWidth=2.6,t.beginPath(),t.ellipse(0,0,a.rx,a.ry,0,0,Math.PI*2),t.stroke();for(let l of a.beads){let c=Math.cos(l)*a.rx,h=Math.sin(l)*a.ry,u=t.createRadialGradient(c,h,0,c,h,16);u.addColorStop(0,"rgba(255,246,214,0.98)"),u.addColorStop(.45,"rgba(242,202,130,0.78)"),u.addColorStop(1,"rgba(242,202,130,0.0)"),t.fillStyle=u,t.beginPath(),t.arc(c,h,16,0,Math.PI*2),t.fill()}t.restore()}t.fillStyle="rgba(248,220,162,0.85)",t.beginPath();for(let a=0;a<16;a++){let l=a/16*Math.PI*2,c=a%2===0?52:18,h=n+Math.cos(l)*c,u=i+Math.sin(l)*c;a===0?t.moveTo(h,u):t.lineTo(h,u)}t.closePath(),t.fill();let r=new qt(e);return r.colorSpace=gt,r.anisotropy=4,r}function YE(){if(typeof document>"u")return null;let s=1024,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5;Bp(t,n,i,474,344,"rgba(236,196,128,0.92)","rgba(246,214,154,0.95)");let o=36;t.strokeStyle="rgba(232,190,122,0.78)",t.lineWidth=4,t.beginPath();for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=(a+.25)/o*Math.PI*2,h=(a+.55)/o*Math.PI*2,u=(a+.8)/o*Math.PI*2,d=286,f=318;a===0?t.moveTo(n+Math.cos(l)*d,i+Math.sin(l)*d):t.lineTo(n+Math.cos(l)*d,i+Math.sin(l)*d),t.lineTo(n+Math.cos(c)*f,i+Math.sin(c)*f),t.lineTo(n+Math.cos(h)*f,i+Math.sin(h)*f),t.lineTo(n+Math.cos(u)*d,i+Math.sin(u)*d)}t.closePath(),t.stroke(),t.strokeStyle="rgba(238,198,132,0.74)",t.lineWidth=7.5;for(let a=0;a<8;a++){let l=a/8*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*84,i+Math.sin(l)*84),t.lineTo(n+Math.cos(l)*284,i+Math.sin(l)*284),t.stroke()}t.lineWidth=6,t.beginPath(),t.arc(n,i,242,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,i,88,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(248,220,164,0.88)",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.moveTo(n,i),t.lineTo(n+Math.cos(-.9)*235,i+Math.sin(-.9)*235),t.stroke(),t.lineWidth=7,t.beginPath(),t.moveTo(n,i),t.lineTo(n+Math.cos(-2.45)*320,i+Math.sin(-2.45)*320),t.stroke();let r=new qt(e);return r.colorSpace=gt,r.anisotropy=4,r}function jE(){if(typeof document>"u")return null;let s=1024,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=24,r=418,a=486,l=336,c=114;t.fillStyle="rgba(222,174,104,0.90)",t.beginPath();for(let m=0;m<o;m++){let _=m/o*Math.PI*2,g=(m+.16)/o*Math.PI*2,p=(m+.52)/o*Math.PI*2,x=(m+.68)/o*Math.PI*2;m===0?t.moveTo(n+Math.cos(_)*r,i+Math.sin(_)*r):t.lineTo(n+Math.cos(_)*r,i+Math.sin(_)*r),t.lineTo(n+Math.cos(g)*a,i+Math.sin(g)*a),t.lineTo(n+Math.cos(p)*a,i+Math.sin(p)*a),t.lineTo(n+Math.cos(x)*r,i+Math.sin(x)*r)}t.closePath(),t.fill(),t.save(),t.globalCompositeOperation="destination-out";let h=6,u=.13;for(let m=0;m<h;m++){let _=m/h*Math.PI*2+u,g=(m+1)/h*Math.PI*2-u;t.beginPath(),t.arc(n,i,l,_,g,!1),t.arc(n,i,c,g,_,!0),t.closePath(),t.fill()}t.beginPath(),t.arc(n,i,48,0,Math.PI*2),t.fill(),t.restore(),t.strokeStyle="rgba(255,228,168,0.92)",t.lineWidth=4.5,t.beginPath(),t.arc(n,i,r-12,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,i,l+8,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,i,c-8,0,Math.PI*2),t.stroke(),t.fillStyle="rgba(255,236,184,0.85)";let d=(r+l)*.5;for(let m=0;m<12;m++){let _=m/12*Math.PI*2;t.beginPath(),t.arc(n+Math.cos(_)*d,i+Math.sin(_)*d,8,0,Math.PI*2),t.fill()}let f=new qt(e);return f.colorSpace=gt,f.anisotropy=4,f}function qE(s,e){let t=Fu(188907),n=[],i=[],o=[],r=[],a=new at,l=new on,c=new z,h=new z(1,1,1),u=new z(0,1,0),d=new it(1,1,1),f=new ze(1,1,1,12),m=new wt(1,1,4),_=new Je(1,14,10,0,Math.PI*2,0,Math.PI*.5),g=new ze(1,1,.12,16),p=(q,re,Z,ge,P,C,F,j,ie,ye,J=0,fe=0)=>{let D=Math.sin(Z),le=Math.cos(Z),ne=D*ge+le*P-D*F,$=-le*ge+D*P+le*F;c.set(ne,C,$);let me=new Tn(fe,-Z+J,0,"YXZ");l.setFromEuler(me),h.set(j,ie,ye),a.compose(c,l,h),q.push(VE(re,a))},x=-12.4,w=(q,re,Z,ge,P=1.05)=>{let C=ge-1.65,F=C-x;p(q,d,re,Z,0,x+F*.5,0,P,F,P),p(q,d,re,Z,0,C-.36,0,P*1.18,.78,P*1.18),p(q,d,re,Z,0,C+.06,0,P*1.28,.12,P*1.28),p(q,m,re,Z,0,C+.78,0,P*.78,1.45,P*.78,Math.PI*.25),p(q,f,re,Z,0,C+1.65,0,.036,.52,.036),p(o,g,re,Z,0,C-.36,P*.62,P*.34,1,P*.34,0,Math.PI*.5);for(let j=0;j<4;j++){let ie=C-1.15-j*.52;for(let ye of[-.2,.2])p(o,d,re,Z,ye,ie,P*.52,.09,.22,.06)}},y=(q,re,Z,ge,P=3.2)=>{let C=ge-1.05,F=C-x;p(q,d,re,Z,0,x+F*.5,0,P,F,1.5),p(r,_,re,Z,0,C,0,P*.32,1.12,.95),p(r,d,re,Z,-P*.33,C+.32,0,P*.28,.64,.98),p(r,d,re,Z,P*.33,C+.32,0,P*.28,.64,.98);for(let j=-5;j<=5;j++)p(q,d,re,Z,j/5*P*.46,C+.36,.52,.055,.74,.09);p(q,d,re,Z,0,C+.68,.52,P*.94,.055,.1),p(q,f,re,Z,0,C+1.25,0,.04,.34,.04);for(let j=-4;j<=4;j++)p(o,d,re,Z,j*(P*.1),C-.34,.78,.16,.28,.06)},b=(q,re,Z,ge,P=1.02)=>{let C=ge-P*.88,F=C-x;p(q,f,re,Z,0,x+F*.5,0,P*1.04,F,P*1.04),p(q,_,re,Z,0,C,0,P,P*.98,P),p(q,f,re,Z,0,C+P*1.06,0,.045,.32,.045);for(let j of[-.36,0,.36])p(o,d,re,Z,j,C-.42,P*1.02,.11,.22,.06)},M=(q,re,Z,ge,P,C,F,j)=>{let ie=ge-.62,ye=ie-x;if(p(q,d,re,Z,0,x+ye*.5,0,P,ye,1.35),p(q,m,re,Z,0,ie+.42,0,P*.66,.86,1.05,Math.PI*.25),C&&p(q,m,re,Z,-P*.24,ie+.96,0,.26,1.18,.26,Math.PI*.25),F&&(p(q,f,re,Z,P*.28,ie+.82,-.18,.095,1.48,.095),p(q,f,re,Z,P*.28,ie+1.56,-.18,.14,.1,.14)),j){let J=Math.max(2,Math.floor(P/.56));for(let fe=0;fe<J;fe++){let D=((fe+.5)/J-.5)*(P*.7);for(let le=0;le<4;le++){if(t()>.48)continue;let ne=ie-.38-le*.46;p(o,d,re,Z,D,ne,.7,.11,.19,.06)}}}},T=27.6,S=q=>q*Math.PI/180,E=[{kind:"clock",a:S(-14.5),topY:-1.75,w:1.02},{kind:"conservatory",a:S(-32),topY:-4.45,w:3.1},{kind:"observatory",a:S(-45),topY:-4.15,w:.96},{kind:"observatory",a:S(28.5),topY:-4.05,w:1.04},{kind:"conservatory",a:S(38.5),topY:-4.4,w:3.3},{kind:"clock",a:S(76),topY:-1.95,w:1},{kind:"conservatory",a:S(112),topY:-4.45,w:3.2},{kind:"observatory",a:S(138),topY:-4.1,w:1},{kind:"clock",a:S(168),topY:-1.85,w:1.02},{kind:"conservatory",a:S(-156),topY:-4.42,w:3.1},{kind:"observatory",a:S(-124),topY:-4.12,w:.98},{kind:"clock",a:S(-96),topY:-1.9,w:1},{kind:"conservatory",a:S(-68),topY:-4.5,w:3.1}];for(let q of E)q.kind==="clock"?w(n,q.a,T,q.topY,q.w):q.kind==="conservatory"?y(n,q.a,T,q.topY,q.w):b(n,q.a,T,q.topY,q.w);let v=86;for(let q=0;q<v;q++){let re=q/v*Math.PI*2,Z=Math.atan2(Math.sin(re),Math.cos(re)),ge=Math.abs(Z-S(3))<S(14),P=ge?-6.15+t()*.72:-5.65+t()*1.05,C=1.35+t()*.95,F=!ge&&t()>.76,j=t()>.58;M(n,re,T+(t()-.5)*.75,P,C,F,j,!0)}let R=30.8,N=68;for(let q=0;q<N;q++){let re=(q+.5)/N*Math.PI*2,Z=Math.atan2(Math.sin(re),Math.cos(re)),P=Math.abs(Z-S(3))<S(15)?-5.65+t()*.65:-5.05+t()*1.15,C=1.85+t()*1.15;M(i,re,R+(t()-.5)*.85,P,C,t()>.78,t()>.66,!1)}d.dispose(),f.dispose(),m.dispose(),_.dispose(),g.dispose();let L=(q,re,Z,ge)=>({mat:new ft({uniforms:{uOpacity:{value:0},uDarkCol:{value:new ee(q)},uMistCol:{value:new ee(re)},uMistAmt:{value:Z}},transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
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
      `}),renderOrder:ge}),A=L(2300964,9265990,.76,-4),k=L(3813176,10646610,.86,-5),V=new H(fn(n,!1),A.mat);V.name="steampunk-skyline-near",V.renderOrder=A.renderOrder,n.forEach(q=>q.dispose());let Y=new H(fn(i,!1),k.mat);Y.name="steampunk-skyline-far",Y.renderOrder=k.renderOrder,i.forEach(q=>q.dispose());let X=new ct({color:16765562,transparent:!0,opacity:0,fog:!1,toneMapped:!1}),U=new H(fn(o,!1),X);U.name="steampunk-skyline-windows",U.renderOrder=-3,o.forEach(q=>q.dispose());let W=new ct({color:14261851,transparent:!0,opacity:0,fog:!1,depthWrite:!1,blending:dt}),K=new H(fn(r,!1),W);return K.name="steampunk-skyline-glass",K.renderOrder=-3,r.forEach(q=>q.dispose()),e(V),e(Y),e(U),e(K),s.add(Y,V,K,U),{nearMat:A.mat,farMat:k.mat,winMat:X,glassMat:W}}function kp(s,e,t){let n=new De;n.name="steampunk-sky-360",n.visible=!1,t(n),s.add(n);let i={uOpacity:{value:0},uTime:{value:0}},o=new ft({uniforms:i,side:Lt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new H(new Je(42,48,32),o);r.name="steampunk-sky-dome",r.renderOrder=-10,n.add(r);let a=WE(),l=780,c=new Float32Array(l*3),h=new Float32Array(l),u=new Float32Array(l),d=Fu(189212);for(let X=0;X<l;X++){let U=d()*Math.PI*2,W=-.14+Math.pow(d(),.78)*1.1,K=Math.sqrt(Math.max(1e-4,1-W*W)),q=39.2;c[X*3]=Math.sin(U)*K*q,c[X*3+1]=W*q,c[X*3+2]=-Math.cos(U)*K*q;let re=d()>.9;h[X]=re?.55+d()*.42:.16+d()*.24,u[X]=d()*Math.PI*2}let f=new qe;f.setAttribute("position",new Qe(c,3)),f.setAttribute("aSize",new Qe(h,1)),f.setAttribute("aPhase",new Qe(u,1));let m={uOpacity:{value:0},uTime:{value:0},uMap:{value:a},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1}},_=new ft({uniforms:m,transparent:!0,depthWrite:!1,fog:!1,blending:dt,vertexShader:`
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
    `}),g=new Ct(f,_);g.name="steampunk-sky-stars",g.renderOrder=-9,n.add(g);let p={astrolabe:XE(),roman:YE(),gear:jE()},x=(X,U,W=15911293)=>new ft({uniforms:{uMap:{value:X},uOpacity:{value:0},uBaseOp:{value:U},uTint:{value:new ee(W)}},transparent:!0,depthWrite:!1,side:rt,fog:!1,blending:dt,vertexShader:`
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
      `}),w=X=>X*Math.PI/180,y=[{kind:"astrolabe",a:w(0),r:35.4,y:-1.85,size:17.8,speed:.015,op:.38,tint:16043908},{kind:"roman",a:w(-26.5),r:34.4,y:-1.35,size:11.8,speed:-.024,op:.32,tint:15251824},{kind:"gear",a:w(-45),r:35.8,y:1.55,size:8.6,speed:.036,op:.24,tint:14262614},{kind:"gear",a:w(21.5),r:34.8,y:2.35,size:9.2,speed:-.032,op:.29,tint:14855778},{kind:"gear",a:w(27.5),r:33.8,y:-3.25,size:7,speed:.044,op:.26,tint:14459992},{kind:"roman",a:w(41.5),r:34.3,y:-.45,size:12.6,speed:-.02,op:.32,tint:15449460},{kind:"gear",a:w(65),r:35.5,y:1.95,size:8.4,speed:.035,op:.25,tint:14657628},{kind:"astrolabe",a:w(90),r:35.2,y:-1.65,size:15.8,speed:.016,op:.34,tint:15911552},{kind:"roman",a:w(118),r:34.5,y:-.95,size:11.4,speed:-.024,op:.3,tint:15251566},{kind:"gear",a:w(144),r:35.6,y:1.85,size:8.8,speed:.034,op:.26,tint:14460250},{kind:"astrolabe",a:w(178),r:35.4,y:-1.75,size:16.8,speed:-.016,op:.36,tint:16043908},{kind:"roman",a:w(-152),r:34.4,y:-1.05,size:11.8,speed:.022,op:.3,tint:15382896},{kind:"gear",a:w(-128),r:35.2,y:1.95,size:8.6,speed:-.035,op:.25,tint:14591580},{kind:"astrolabe",a:w(-92),r:35.2,y:-1.55,size:15.6,speed:.017,op:.34,tint:15911552},{kind:"roman",a:w(-67),r:34.5,y:-1.15,size:10.8,speed:-.026,op:.29,tint:15119980},{kind:"gear",a:w(-14),r:36.2,y:2.95,size:6.4,speed:.042,op:.21,tint:14459992}],b=new Et(1,1),M=[];for(let X of y){let U=p[X.kind];if(!U)continue;let W=new De,K=Math.sin(X.a)*X.r,q=-Math.cos(X.a)*X.r;W.position.set(K,X.y,q),W.lookAt(0,X.y,0);let re=x(U,X.op,X.tint),Z=new H(b,re);Z.scale.set(X.size,X.size,1),Z.renderOrder=-7,W.add(Z),n.add(W),M.push({mesh:Z,mat:re,speed:X.speed,basePhase:X.a*1.7})}let T=qE(n,t),S={uOpacity:{value:0},uTime:{value:0}},E=new ft({uniforms:S,side:Lt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),v=new H(new ze(26.8,26.8,7.6,64,1,!0),E);v.name="steampunk-horizon-mist",v.position.y=-7,v.renderOrder=-3,n.add(v);let R=220,N=new Float32Array(R*3),L=[],A=Fu(189911);for(let X=0;X<R;X++){let U=A()*Math.PI*2,W=17.5+A()*8.5,K=-5.5+A()*14;N[X*3]=Math.sin(U)*W,N[X*3+1]=K,N[X*3+2]=-Math.cos(U)*W,L.push({a:U,r:W,y0:K,vy:.28+A()*.46,sway:.35+A()*.65,phase:A()*Math.PI*2})}let k=new qe;k.setAttribute("position",new Qe(N,3));let V=new Ot({color:16765304,map:e||a,size:.28,transparent:!0,opacity:0,blending:dt,depthWrite:!1,fog:!1}),Y=new Ct(k,V);return Y.name="steampunk-embers",Y.renderOrder=-2,n.add(Y),{skyRoot:n,update(X,U,W,K=1){let q=X&&U>.01;if(n.visible=q,!q)return;let re=Math.max(0,Math.min(1,U)),Z=.35+Math.max(0,K)*.65;i.uOpacity.value=re,i.uTime.value=W,m.uOpacity.value=re,m.uTime.value=W;for(let ge=0;ge<M.length;ge++){let P=M[ge];P.mat.uniforms.uOpacity.value=re,P.mesh.rotation.z=P.basePhase+W*P.speed*Z}T.nearMat.uniforms.uOpacity.value=re,T.farMat.uniforms.uOpacity.value=re*.9,T.winMat.opacity=re*(.78+Math.sin(W*1.6)*.06),T.glassMat.opacity=re*.16,S.uOpacity.value=re,S.uTime.value=W,V.opacity=re*.62;for(let ge=0;ge<R;ge++){let P=L[ge],C=(P.y0+5.5+W*P.vy)%14-5.5,F=P.a+Math.sin(W*.45+P.phase)*.018*P.sway;N[ge*3]=Math.sin(F)*P.r,N[ge*3+1]=C,N[ge*3+2]=-Math.cos(F)*P.r}k.attributes.position.needsUpdate=!0}}}function ys(s,e,t=.65,n=2.6){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow"))&&(i.add(r.uuid),e.push({mat:r,day:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?1.45:t,night:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?3.2:n}))})}function _s(s){let e=Ve(s,0,1),t=.85;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}function Op(s){let{spAssets:e,leftTerrain:t,rightTerrain:n,leftArch:i,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,paperTrainResult:m,trackCurve:_,EXPLODED_LAYERS:g,emissiveWindows:p,localLights:x,glowHaloMap:w,markEntity:y,markIgnore:b}=s;if(!e)return{available:!1,update(){},getTrainChimneyAnchor:()=>null,getMorphSmokeBurst:()=>{}};let M=[],T=[],S=[],E=Fe(e.treeClockwork,"SP_TreePlaza_Left"),v=Fe(e.treeClockwork,"SP_TreePlaza_Right");E&&(E.position.set(0,0,-.35),E.visible=!1,b(E),t.add(E)),v&&(v.position.set(0,0,-.35),v.visible=!1,b(v),n.add(v));let R=c?.treeSpinGroup||c?.treeWrap,N=Fe(e.treeClockwork,"SP_TreeCollar_Root",!1),L=[],A=[],k=new ee(16118506),V=new ee(14198856),Y=new ee,X=(G,ce,he,Ee,He,oe,Oe)=>{if(!w||!G)return;let Ge=new Qt({map:w,color:oe,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),lt=new en(Ge);lt.position.set(ce,he,Ee),lt.scale.set(He,He,1),b(lt),G.add(lt),Oe.push({mat:Ge,baseScale:He})};if(N&&R){N.position.set(0,0,0),N.visible=!1,b(N),ys(N,M,1.55,3.4);let G=[.44,-.58,.72];for(let ce=0;ce<3;ce++){let he=N.getObjectByName(`SP_Collar_Gear_${ce}`);he&&T.push({obj:he,axis:"y",speed:G[ce]})}for(let ce=0;ce<4;ce++){let he=N.getObjectByName(`SP_Collar_SatGear_${ce}`);he&&T.push({obj:he,axis:"y",speed:ce%2===0?-1.25:1.25})}for(let ce=0;ce<4;ce++){let he=ce/4*Math.PI*2+Math.PI*.25;X(N,Math.cos(he)*1.1,1.58,-Math.sin(he)*1.1,.82,16762467,L)}R.add(N)}let U=Fe(e.treeClockwork,"SP_Orrery_Root",!1),W=[];if(U&&R){U.position.set(0,3.98,0),U.visible=!1,b(U),ys(U,M,1.65,3.6);for(let he=0;he<3;he++){let Ee=U.getObjectByName(`SP_Orrery_Ring_${he}`);Ee&&W.push({obj:Ee,speed:he===0?.72:he===1?-.48:.3})}let G=U.getObjectByName("SP_Orrery_SideGear_0");G&&T.push({obj:G,axis:"x",speed:1.4}),X(U,0,.76,0,1.18,16769686,A);let ce=U.getObjectByName("SP_Orrery_Sun");ce&&X(ce,0,0,0,.92,16759362,A),R.add(U)}let K=Fe(e.bridgeGears,"SP_PondBridge_Root"),q=[];if(K){K.position.set(-4.08,.04,.88),K.rotation.y=.52,K.scale.setScalar(.92),K.visible=!1;let G=new Map;K.traverse(ce=>{if(ce.isMesh&&(ce.castShadow=!0,ce.material)){if(!G.has(ce.material.uuid)){let he=ce.material.clone();he.emissive=new ee(13211200),he.emissiveIntensity=0,G.set(ce.material.uuid,he),q.push(he)}ce.material=G.get(ce.material.uuid)}}),b(K),t.add(K)}let re=[];[{x:-1.42,z:.96,node:"SP_GroundGear_M",s:.72,speed:.42},{x:-1.08,z:1.18,node:"SP_GroundGear_S",s:.7,speed:-.66},{x:1.46,z:1.12,node:"SP_GroundGear_M",s:.72,speed:-.44},{x:1.8,z:.86,node:"SP_GroundGear_S",s:.68,speed:.68}].forEach((G,ce)=>{let he=Fe(e.bridgeGears,G.node);he&&(he.position.set(G.x,.014,G.z),he.scale.setScalar(G.s),he.visible=!1,b(he),(G.x<0?t:n).add(he),T.push({obj:he,axis:"y",speed:G.speed}),re.push({obj:he,baseScale:G.s,baseY:.014,delay:ce*.08}))});let ge=[],P=h?.cottageNodes||[],C=["A","B","C","A"];P.forEach((G,ce)=>{let he=C[ce%C.length],Ee=Fe(e.cottageKit,`SP_Cottage_Wall_${he}`);if(Ee){Ee.visible=!1,b(Ee);let He=Ee.getObjectByName("SP_Cottage_HandM");He&&T.push({obj:He,axis:"z",speed:-.22});for(let oe of["SP_Cottage_Gear_0","SP_Cottage_Gear_1","SP_Cottage_Gear_2"]){let Oe=Ee.getObjectByName(oe);Oe&&T.push({obj:Oe,axis:"z",speed:oe.endsWith("1")?-.78:.56})}G.root.add(Ee),ge.push({obj:Ee,baseScale:1,baseY:0,delay:ce*.06,mode:"scale"})}if(G.roofLocal){let He=Fe(e.cottageKit,`SP_Cottage_Roof_${he}`);He&&(He.visible=!1,b(He),G.roofLocal.add(He),ge.push({obj:He,baseScale:1,baseY:0,delay:.05+ce*.06,mode:"scale"}))}});let F=Fe(e.carouselWindmill,"SP_Carousel_GearKit");if(F&&d?.root){F.visible=!1,b(F);let G=F.getObjectByName("SP_Carousel_RingGear");G&&T.push({obj:G,axis:"y",speed:.36}),d.root.add(F),ge.push({obj:F,baseScale:1,baseY:0,delay:.08,mode:"scaleY"})}let j=Fe(e.carouselWindmill,"SP_Windmill_Root",!1),ie=null;j&&(j.position.set(6.55,.02,-3.95),j.rotation.y=-.65,j.scale.setScalar(.76),j.visible=!1,b(j),ys(j,M,.72,2.5),ie=j.getObjectByName("SP_Windmill_Rotor"),o.add(j));let ye=[],J=u?.woodPoles||[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([G,ce],he)=>{let Ee=Fe(e.bridgeGears,"SP_Market_GearPole",!1);if(!Ee)return;Ee.position.set(G,0,ce),Ee.rotation.y=G<0?.25:-.25,Ee.visible=!1,b(Ee);let He=Ee.getObjectByName("SP_Market_PoleGear");He&&T.push({obj:He,axis:"z",speed:he%2===0?.85:-.85}),u.marketRoot.add(Ee),ye.push({obj:Ee,delay:he*.06})});let fe=new De;fe.visible=!1;let D=Fe(e.train,"SP_Train_Engine",!1),le=[],ne=[];if(D){fe.add(D),ys(D,M,.65,2.5);for(let he=0;he<6;he++){let Ee=D.getObjectByName(`SP_Train_Wheel_${he}`);Ee&&le.push(Ee)}let G=D.getObjectByName("SP_Train_Rod_L"),ce=D.getObjectByName("SP_Train_Rod_R");G&&ne.push(G),ce&&ne.push(ce)}let $=new bt;$.position.set(0,.96,.43),fe.add($);let me=new De;me.visible=!1;let we=Fe(e.train,"SP_Train_Tender");we&&me.add(we);let Ie=["SP_Train_Coach_0","SP_Train_Coach_1"].map(G=>{let ce=new De;ce.visible=!1;let he=Fe(e.train,G,!1);return he&&(ce.add(he),ys(he,M,.7,2.4)),ce}),I=[{obj:fe,offset:0},{obj:me,offset:.96},{obj:Ie[0],offset:2.02},{obj:Ie[1],offset:3.3}];I.forEach(G=>{b(G.obj),a.add(G.obj)});let B=_.getLength(),pe=new De;pe.name="steampunk-aerial-fleet",pe.visible=!1,b(pe),l.add(pe);let _e=Fe(e.aerialFleet,"SP_Airship_Root",!1),Se=[];if(_e){_e.scale.setScalar(1.06),_e.position.set(3.2,6.25,-3.55),_e.rotation.y=-.58,ys(_e,M,.85,2.6);for(let G of["SP_Airship_PropRear","SP_Airship_PropL","SP_Airship_PropR"]){let ce=_e.getObjectByName(G);ce&&Se.push(ce)}pe.add(_e),S.push({obj:_e,basePos:_e.position.clone(),baseScale:1.06,ampY:.22,freq:.65,phase:.4,rotAmp:.032})}[{node:"SP_Balloon_Teal",pos:[-7.35,4.75,-4.35],s:.96,phase:0},{node:"SP_Balloon_Red",pos:[-5.35,5.85,-4.65],s:1.22,phase:1.9},{node:"SP_Balloon_Purple",pos:[7.15,5,-3.45],s:1.1,phase:3.4}].forEach(G=>{let ce=Fe(e.aerialFleet,G.node,!1);ce&&(ce.position.set(...G.pos),ce.scale.setScalar(G.s),ys(ce,M,1.35,3.2),pe.add(ce),S.push({obj:ce,basePos:ce.position.clone(),baseScale:G.s,ampY:.25,freq:.58,phase:G.phase,rotAmp:.038}))});let be=[];[{pos:[-2.85,6.05,-2.55],rotY:.68,s:1.02,phase:.2},{pos:[5.45,5.85,-3.2],rotY:-.78,s:.86,phase:2.4}].forEach(G=>{let ce=Fe(e.aerialFleet,"SP_MechBird_Root",!1);if(!ce)return;ce.position.set(...G.pos),ce.rotation.y=G.rotY,ce.scale.setScalar(G.s),ys(ce,M,1.1,2.8);let he=ce.getObjectByName("SP_Bird_WingL"),Ee=ce.getObjectByName("SP_Bird_WingR"),He=ce.getObjectByName("SP_Bird_BackGear");He&&T.push({obj:He,axis:"y",speed:2}),pe.add(ce),be.push({obj:ce,wingL:he,wingR:Ee,basePos:ce.position.clone(),baseScale:G.s,phase:G.phase,baseRotY:G.rotY})});let Q=72,xe=new Float32Array(Q*3),ue=new Float32Array(Q*3),Pe=new qe;Pe.setAttribute("position",new Qe(xe,3));let Ce=new Ot({color:16043388,size:.19,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),Ue=new Ct(Pe,Ce);b(Ue),l.add(Ue);let Ne=0,ke=0,Me=()=>{ke=1.05;for(let G=0;G<Q;G++){let ce=Math.random()*Math.PI*2,he=.6+Math.random()*5;xe[G*3]=Math.cos(ce)*he,xe[G*3+1]=.3+Math.random()*2.5,xe[G*3+2]=Math.sin(ce)*he*.72,ue[G*3]=(Math.random()-.5)*.45,ue[G*3+1]=.9+Math.random()*1.8,ue[G*3+2]=(Math.random()-.5)*.45}Pe.attributes.position.needsUpdate=!0},se=kp(l,w,b);return{available:!0,getTrainChimneyAnchor:()=>$,triggerMorphBurst:Me,setPrewarmVisible(G){E&&(E.visible=G),v&&(v.visible=G),N&&(N.visible=G),U&&(U.visible=G),K&&(K.visible=G),re.forEach(ce=>ce.obj.visible=G),ge.forEach(ce=>ce.obj.visible=G),ye.forEach(ce=>ce.obj.visible=G),j&&(j.visible=G),I.forEach(ce=>ce.obj.visible=G),pe.visible=G,se.skyRoot.visible=G},update(G){let{progress:ce,dt:he,elapsed:Ee,nightFactor:He,speedFactor:oe,openAngleDeg:Oe,explodedAmt:Ge,trainProgress:lt,windmillAngle:ot}=G,ht=bl(ce),Vt=Oe>=166,ln=Oe>20;Math.abs(ce-Ne)>.002&&ke<.25&&Me(),Ne=ce;let Kt=_s(ht.core),pt=ln&&ht.core>.01;if(E&&(E.visible=pt,E.scale.set(Ae(.9,1,Kt),Math.max(.01,Kt),Ae(.9,1,Kt))),v&&(v.visible=pt,v.scale.set(Ae(.9,1,Kt),Math.max(.01,Kt),Ae(.9,1,Kt))),c?.waistTier?.length){let Xe=Ve(1-ht.core*1.15,0,1),O=Ae(.38,1,Xe);c.waistTier.forEach(te=>{te.visible=ht.core<.85,te.scale.set(O,Ae(.6,1,Xe),O)})}if(c?.setWaistClearance&&c.setWaistClearance(ht.core),N&&(N.visible=pt,N.scale.set(Ae(.35,1,Kt),Ae(.42,1,Kt),Ae(.35,1,Kt))),L.forEach((Xe,O)=>{let te=.86+Math.sin(Ee*5.2+O*1.7)*.14;Xe.mat.opacity=ht.core*.68*te}),U){let Xe=_s(ht.orrery);U.visible=ln&&ht.orrery>.01,U.scale.setScalar(Math.max(.01,Xe*1.12)),U.position.y=Ae(3.58,3.98,Ve(Xe,0,1.08))}A.forEach((Xe,O)=>{let te=.9+Math.sin(Ee*2.8+O*2.1)*.1;Xe.mat.opacity=ht.orrery*.72*te}),W.forEach(Xe=>{Xe.obj.rotation.y+=he*Xe.speed*(.25+oe*.75)});let ut=ht.bridge??ht.ground;if(K){let Xe=_s(ut);if(K.visible=ln&&ut>.01,K.visible){K.scale.set(.92*Math.max(.01,Xe),.92*Math.max(.01,Ve(ut*1.15,0,1)),.92*Math.max(.01,Xe)),K.position.y=.04-(1-Ve(ut,0,1))*.12;let O=ut>.1&&ut<.9?Math.sin(ut*Math.PI)*.55:0;q.forEach(te=>te.emissiveIntensity=O)}}re.forEach(Xe=>{let O=Ve((ht.ground-Xe.delay)/Math.max(.08,1-Xe.delay),0,1),te=_s(O);Xe.obj.visible=ln&&O>.01,Xe.obj.visible&&(Xe.obj.scale.setScalar(Math.max(.005,Xe.baseScale*te)),Xe.obj.position.y=Xe.baseY-(1-Ve(O,0,1))*.06)}),ge.forEach(Xe=>{let O=Ve((ht.buildings-Xe.delay)/Math.max(.08,1-Xe.delay),0,1),te=_s(O);Xe.obj.visible=ln&&O>.01,Xe.obj.visible&&(Xe.mode==="scaleY"?Xe.obj.scale.set(Xe.baseScale,Math.max(.01,Xe.baseScale*te),Xe.baseScale):Xe.obj.scale.setScalar(Math.max(.01,Xe.baseScale*te)))});let Ut=ht.market??ht.buildings;if(ye.forEach(Xe=>{let O=Ve((Ut-Xe.delay)/Math.max(.1,1-Xe.delay),0,1),te=_s(O);Xe.obj.visible=ln&&O>.02,Xe.obj.visible&&Xe.obj.scale.set(1,Math.max(.01,te),1)}),j){let Xe=Ve((ht.buildings-.12)/.88,0,1);j.visible=ln&&Xe>.02,j.scale.setScalar(.76*Math.max(.01,_s(Xe))),ie&&(ie.rotation.z=-ot)}let Gt=ht.trainSteam,yt=Gt>.015;I.forEach(Xe=>{let O=((lt-Xe.offset/B)%1+1)%1,te=_.getPointAt(O),Te=_.getTangentAt(O),Re=Vt?Ge>.05?te.x<0?r:a:l:te.x<0?r:a;Xe.obj.parent!==Re&&Re.add(Xe.obj);let ve=!Vt&&Math.abs(te.x)<.98;Xe.obj.visible=Oe>35&&!ve&&yt,Xe.obj.scale.setScalar(1.22*Math.max(.01,Gt));let We=Re===l?te.y+.02+Ge*g[4].offsetY:te.y+.02;Xe.obj.position.set(te.x,We,te.z),Xe.obj.rotation.set(0,Math.atan2(Te.x,Te.z),0)});let At=Ee*5.2*oe;le.forEach(Xe=>Xe.rotation.x=At),ne.forEach(Xe=>{Xe.position.y=.14+Math.sin(At)*.04,Xe.position.z=.02+Math.cos(At)*.045});let St=Math.max(.15,oe);T.forEach(Xe=>{Xe.obj.rotation[Xe.axis]+=he*Xe.speed*St});let pn=Oe>140&&ht.aerial>.01;if(pe.visible=pn,pn){let Xe=Ve(ht.aerial,0,1),O=_s(Xe);S.forEach((te,Te)=>{let Re=Math.sin(Ee*te.freq+te.phase);te.obj.scale.setScalar(Math.max(.01,te.baseScale*O)),te.obj.position.y=Ae(te.basePos.y+.9,te.basePos.y,Xe)+Re*te.ampY,te.obj.position.x=te.basePos.x+Math.sin(Ee*.35+Te*1.7)*.22,te.obj.rotation.z=Math.sin(Ee*.55+te.phase)*te.rotAmp}),Se.forEach((te,Te)=>{te.rotation.z+=he*(Te===0?9.5:13)*St}),be.forEach(te=>{let Te=Math.sin(Ee*5.8+te.phase)*.52;te.wingL&&(te.wingL.rotation.z=Te),te.wingR&&(te.wingR.rotation.z=-Te),te.obj.scale.setScalar(Math.max(.01,te.baseScale*O)),te.obj.position.y=Ae(te.basePos.y+.8,te.basePos.y,Xe)+Math.sin(Ee*1.4+te.phase)*.2,te.obj.position.x=te.basePos.x+Math.cos(Ee*.45+te.phase)*.36,te.obj.rotation.y=te.baseRotY+Math.sin(Ee*.45+te.phase)*.14})}let vn=G.skyOpacity!==void 0?G.skyOpacity:ht.sky??ht.atmosphere,mi=Oe>90&&vn>.01;se.update(mi,vn,Ee,St);let Xo=Ve(ce*1.25,0,1);if(M.forEach(Xe=>{Xe.mat.emissiveIntensity=Ae(Xe.day,Xe.night,He)*Math.max(.2,Xo)}),ke>0){ke=Math.max(0,ke-he),Ue.visible=!0,Ce.opacity=Math.min(.85,ke*1);for(let Xe=0;Xe<Q;Xe++)xe[Xe*3]+=ue[Xe*3]*he,xe[Xe*3+1]+=ue[Xe*3+1]*he,xe[Xe*3+2]+=ue[Xe*3+2]*he;Pe.attributes.position.needsUpdate=!0}else Ue.visible=!1}}}var Tl=new z(.6614,-.7466,.0719).normalize(),$E=[{glyph:"\u264C",glyphPos:[-.56,.66],glyphColor:"#f7d282",x:-5.75,y:3.1,z:-14,s:1.24,hero:!0,lineColor:16107636,starColor:16775396,pts:[[-1.62,-.74,1.28],[-.98,.04,1.06],[-.66,-.46,.9],[-.78,-.92,.74],[-.46,-1.32,.78],[.24,.42,1.18],[.68,.24,.8],[.88,-.2,1.34],[.14,.82,.84],[.58,1.26,1.04],[1.36,1.56,.76],[1.32,1.12,.68],[.94,1.02,.72]],edges:[[0,1],[1,5],[5,6],[6,7],[7,2],[2,0],[2,3],[3,4],[5,8],[8,9],[9,10],[10,11],[11,12],[12,9]]},{glyph:"\u264E",glyphPos:[-.08,-.02],glyphColor:"#f5c28e",x:6.15,y:2.95,z:-14,s:1.22,hero:!0,lineColor:15906950,starColor:16774888,pts:[[.02,1.2,1.34],[1.06,.48,1.18],[-.54,.46,.84],[-1.12,.16,1.06],[-1.4,.48,.72],[.72,-.48,1.14],[-.22,-.84,.92],[-.32,-1.2,.74]],edges:[[0,1],[0,2],[2,3],[3,4],[0,5],[1,5],[5,6],[6,7]]},{x:-11.4,y:3.95,z:-13,s:.82,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-1.35,.25,.92],[-.45,.05,1.18],[.42,.35,.96],[1.15,-.25,.84],[-.85,-.58,.88]],edges:[[0,1],[1,2],[2,3],[1,4]]},{x:-10.8,y:1.35,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.95,.45,.96],[-.25,.75,1.08],[.55,.38,.92],[.15,-.42,1.02],[-.68,-.52,.86],[.95,-.25,.82]],edges:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,5]]},{x:11.4,y:4,z:-13,s:.8,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-.85,.55,.92],[-.08,.12,1.2],[.82,.62,1.06],[.18,-.68,.92],[.95,-.45,.84]],edges:[[0,1],[1,2],[1,3],[3,4]]},{x:10.9,y:1.45,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.92,-.42,.88],[-.28,.12,.96],[.26,-.06,1.16],[.76,.52,.94],[1.15,.22,.82],[.55,-.68,.86]],edges:[[0,1],[1,2],[2,3],[3,4],[2,5]]},{x:-16,y:2.85,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.05,-.38,.96],[-.15,.22,1.24],[.88,.62,1.05],[.35,-.42,.94],[-.22,-.88,.85]],edges:[[0,1],[1,2],[1,3],[3,4],[0,3]]},{x:16,y:2.95,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.08,.32,1.02],[-.28,.58,1.2],[.42,.12,.98],[1.05,-.35,.9],[.22,-.72,.92]],edges:[[0,1],[1,2],[2,3],[2,4]]},{x:-6.2,y:3.15,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-1.02,.28,.98],[-.22,.65,1.22],[.48,.16,1.04],[1.08,-.28,.88],[.12,-.58,.92]],edges:[[0,1],[1,2],[2,3],[1,4],[4,2]]},{x:6.4,y:3.05,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-.92,-.28,.94],[-.18,.56,1.24],[.62,.42,1.06],[.92,-.36,.92],[-.08,-.74,.88]],edges:[[0,1],[1,2],[2,3],[3,0],[0,4]]}];function KE(){if(typeof document>"u")return null;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n,i,0,n,i,n*.72);o.addColorStop(0,"rgba(255,255,252,0.88)"),o.addColorStop(.14,"rgba(255,244,218,0.44)"),o.addColorStop(.38,"rgba(204,224,255,0.11)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=n*.95,a=n*.86,l=n*.095;t.beginPath(),t.moveTo(n,i-r),t.quadraticCurveTo(n+l,i-l,n+a,i),t.quadraticCurveTo(n+l,i+l,n,i+r),t.quadraticCurveTo(n-l,i+l,n-a,i),t.quadraticCurveTo(n-l,i-l,n,i-r),t.closePath();let c=t.createRadialGradient(n,i,0,n,i,r);c.addColorStop(0,"rgba(255,255,255,1.0)"),c.addColorStop(.24,"rgba(255,252,244,0.98)"),c.addColorStop(.68,"rgba(255,238,205,0.72)"),c.addColorStop(1,"rgba(255,230,192,0.0)"),t.fillStyle=c,t.fill();let h=t.createRadialGradient(n,i,0,n,i,n*.16);h.addColorStop(0,"rgba(255,255,255,1.0)"),h.addColorStop(.55,"rgba(255,254,248,0.92)"),h.addColorStop(1,"rgba(255,250,235,0.0)"),t.fillStyle=h,t.beginPath(),t.arc(n,i,n*.16,0,Math.PI*2),t.fill();let u=new qt(e);return u.colorSpace=gt,u}function ZE(s,e="#f8dc9e"){if(typeof document>"u")return null;let t=256,n=document.createElement("canvas");n.width=n.height=t;let i=n.getContext("2d");i.clearRect(0,0,t,t),i.textAlign="center",i.textBaseline="middle";let o=`${s}\uFE0E`;i.font='300 132px "Segoe UI Symbol", "Apple Symbols", "Cambria Math", Georgia, serif',i.shadowColor=e,i.shadowBlur=22,i.fillStyle=e,i.globalAlpha=.88,i.fillText(o,t*.5,t*.52),i.shadowBlur=6,i.fillStyle="#fff9ee",i.globalAlpha=.96,i.fillText(o,t*.5,t*.52);let r=new qt(n);return r.colorSpace=gt,r}function JE(){let s=new Je(42,64,48),e={uTime:{value:0},uOpacity:{value:0},uMwNormal:{value:Tl.clone()}},t=new ft({uniforms:e,side:Lt,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `});return{mesh:new H(s,t),uniforms:e}}function QE(s,e,t=.092,n=1.56){let i=[],o=[],r=[],a=0;for(let[u,d]of e){let f=d[0]-u[0],m=d[1]-u[1],_=Math.hypot(f,m)+1e-6,g=-m/_*t,p=f/_*t;i.push(u[0]-g,u[1]-p,0,u[0]+g,u[1]+p,0,d[0]+g,d[1]+p,0,d[0]-g,d[1]-p,0),o.push(0,0,0,1,1,1,1,0),r.push(a,a+1,a+2,a,a+2,a+3),a+=4}let l=new qe;l.setAttribute("position",new Ze(i,3)),l.setAttribute("uv",new Ze(o,2)),l.setIndex(r);let c={uColor:{value:new ee(s)},uOpacity:{value:0},uBoost:{value:n}},h=new ft({uniforms:c,transparent:!0,depthWrite:!1,blending:dt,toneMapped:!1,side:rt,vertexShader:`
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
    `});return{mesh:new H(l,h),uniforms:c}}function ex(s,e,t){let n=new Et(e,t);n.translate(e*.5,0,0);let i={uColor:{value:new ee(s)},uOpacity:{value:0}},o=new ft({uniforms:i,transparent:!0,depthWrite:!1,blending:dt,toneMapped:!1,side:rt,vertexShader:`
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
    `}),r=new H(n,o);return r.visible=!1,{mesh:r,uniforms:i}}function Up(s,e,t){let n=new De;n.name="zodiac-celestial-sky",n.visible=!1,t(n),s.add(n);let i=KE()||e,o=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,r=JE();r.mesh.renderOrder=-10,n.add(r.mesh);let a=1500,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a),u=new Float32Array(a),d=20261223,f=()=>(d=d*1664525+1013904223>>>0,d/4294967296),m=[new ee(16775920),new ee(14085887),new ee(16572590),new ee(15325439)],_=[new ee(16776694),new ee(10941183),new ee(16770744),new ee(16176383)],g=new z(0,0,1).cross(Tl).normalize(),p=new z().crossVectors(Tl,g).normalize(),x=new z;for(let A=0;A<a;A++){let k=A<Math.floor(a*.45),V=A<16||A>=675&&A<697;if(k){let W=0;do{let K=f()*Math.PI*2,q=(f()+f()+f()-1.5)*.16;x.copy(g).multiplyScalar(Math.cos(K)).addScaledVector(p,Math.sin(K)).addScaledVector(Tl,q).normalize(),W++}while(x.y<-.34&&W<8)}else{let W=f()*Math.PI*2,K=-.34+f()*1.32,q=Math.sqrt(Math.max(0,1-K*K));x.set(q*Math.cos(W),K,q*Math.sin(W))}let Y=32+f()*7;l[A*3]=x.x*Y,l[A*3+1]=x.y*Y,l[A*3+2]=x.z*Y;let X=k?_:m,U=V&&k?A%2===0?_[1]:_[2]:X[Math.floor(f()*X.length)];c[A*3]=U.r,c[A*3+1]=U.g,c[A*3+2]=U.b,V?h[A]=1.05+f()*.65:k?h[A]=.14+Math.pow(f(),2.6)*.34:h[A]=.16+Math.pow(f(),2.4)*.38,u[A]=f()*Math.PI*2}[{x:-1.4,y:1.5,z:-26,col:10810623,size:1.75},{x:.4,y:3.1,z:-26.5,col:16775132,size:1.85},{x:2.1,y:4.9,z:-25.8,col:10416383,size:1.95},{x:1.5,y:2,z:-26.2,col:16770222,size:1.55},{x:-3.2,y:-.2,z:-26.4,col:16771258,size:1.6},{x:3.8,y:6.4,z:-25.5,col:11990271,size:1.65},{x:-.6,y:5.3,z:-26.8,col:16775654,size:1.45}].forEach((A,k)=>{let V=a-1-k;l[V*3]=A.x,l[V*3+1]=A.y,l[V*3+2]=A.z;let Y=new ee(A.col);c[V*3]=Y.r,c[V*3+1]=Y.g,c[V*3+2]=Y.b,h[V]=A.size,u[V]=k*1.15});let y=new qe;y.setAttribute("position",new Qe(l,3)),y.setAttribute("aColor",new Qe(c,3)),y.setAttribute("aSize",new Qe(h,1)),y.setAttribute("aPhase",new Qe(u,1));let b={uTime:{value:0},uOpacity:{value:0},uMap:{value:i},uPixelRatio:{value:o}},M=new ft({uniforms:b,transparent:!0,depthWrite:!1,blending:dt,toneMapped:!1,vertexShader:`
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
    `}),T=new Ct(y,M);T.renderOrder=-5,n.add(T);let S=[],E=[],v=[];$E.forEach(A=>{let k=new De;k.position.set(A.x,A.y,A.z),k.lookAt(0,A.y*.45,0);let V=A.edges.map(([P,C])=>[[A.pts[P][0]*A.s,A.pts[P][1]*A.s],[A.pts[C][0]*A.s,A.pts[C][1]*A.s]]),Y=QE(A.lineColor,V,A.hero?.078:.052,A.hero?1.42:1.05);Y.mesh.renderOrder=-2,k.add(Y.mesh),S.push({u:Y.uniforms,hero:!!A.hero});let X=A.pts.length,U=new Float32Array(X*3),W=new Float32Array(X),K=new Float32Array(X);A.pts.forEach(([P,C,F=1],j)=>{U[j*3]=P*A.s,U[j*3+1]=C*A.s,U[j*3+2]=.03,W[j]=(A.hero?1.14:.68)*F,K[j]=j*1.53+A.x*.3});let q=new qe;q.setAttribute("position",new Qe(U,3)),q.setAttribute("aSize",new Qe(W,1)),q.setAttribute("aPhase",new Qe(K,1));let re={uTime:{value:0},uOpacity:{value:0},uColor:{value:new ee(A.starColor)},uMap:{value:i},uPixelRatio:{value:o},uBoost:{value:A.hero?1.52:1.08}},Z=new ft({uniforms:re,transparent:!0,depthWrite:!1,blending:dt,toneMapped:!1,vertexShader:`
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
      `}),ge=new Ct(q,Z);if(ge.renderOrder=-1,k.add(ge),E.push({u:re,hero:!!A.hero}),A.glyph){let P=ZE(A.glyph,A.glyphColor);if(P){let C=new Qt({map:P,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1}),F=new en(C);F.position.set(A.glyphPos[0]*A.s,A.glyphPos[1]*A.s,.06),F.scale.set(1.36,1.36,1),F.renderOrder=0,k.add(F),v.push({mat:C,hero:!!A.hero})}}n.add(k)});let N=[{startX:-7.8,startY:3.15,vx:-3.2,vy:-1.55,z:-13.8,col:9368319,len:3.5,w:.3,dur:3,period:4.4,phase:.9},{startX:2.6,startY:4.45,vx:-3.4,vy:-1.6,z:-13.8,col:16769180,len:3.6,w:.29,dur:3.1,period:4.6,phase:2.1},{startX:11,startY:3.05,vx:-3.1,vy:-1.45,z:-13.6,col:16768162,len:3.3,w:.28,dur:3,period:4.5,phase:1.7},{startX:-14.8,startY:3.65,vx:.6,vy:-1.45,vz:3.1,z:-1.2,col:10154239,len:3.4,w:.29,dur:3,period:4.6,phase:1.5,side:!0},{startX:7.4,startY:3.75,vx:3.2,vy:-1.48,z:13.8,col:16769704,len:3.4,w:.29,dur:3,period:4.7,phase:2.7}].map(A=>{let k=ex(A.col,A.len,A.w);return A.side?(k.mesh.rotation.y=Math.PI*.5,k.mesh.rotation.z=Math.atan2(-A.vy,Math.hypot(A.vx,A.vz||0))):(k.mesh.rotation.z=Math.atan2(-A.vy,-A.vx),A.z>0&&(k.mesh.rotation.y=Math.PI)),k.mesh.renderOrder=1,n.add(k.mesh),{...A,...k}}),L={opacity:0};return{skyRoot:n,flareTex:i,update(A,k,V){n.visible=A,A&&(r.uniforms.uTime.value=V,r.uniforms.uOpacity.value=k,b.uTime.value=V,b.uOpacity.value=k*.96,S.forEach((Y,X)=>{let U=.9+Math.sin(V*1.45+X*1.2)*.1;Y.u.uOpacity.value=k*(Y.hero?.95:.54)*U}),E.forEach(Y=>{Y.u.uTime.value=V,Y.u.uOpacity.value=k*(Y.hero?1:.64)}),v.forEach((Y,X)=>{Y.mat.opacity=k*(Y.hero?.96:.62)*(.92+Math.sin(V*1.3+X)*.08)}),N.forEach(Y=>{let X=(V+Y.phase)%Y.period;if(X<Y.dur){let U=X/Y.dur,W=Y.vz||0;Y.mesh.position.set(Y.startX+Y.vx*U,Y.startY+Y.vy*U,Y.z+W*U);let K=Math.sin(Math.pow(U,.85)*Math.PI);Y.uniforms.uOpacity.value=k*K*.96,Y.mesh.visible=!0}else Y.mesh.visible=!1}))},haloRing:{rotation:{z:0}},haloRingMat:L,hsMat:L,lineMats:[],starMats:[],nebulaMats:[],meteors:[]}}function ui(s,e,t=.72,n=2.8){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")){i.add(r.uuid);let l=a.includes("StarGlow")||a.includes("CyanGlow"),c=a.includes("RibbonGlow");e.push({mat:r,day:l?1.65:c?.16:t,night:l?3.6:c?.34:n})}})}function kr(s){let e=Ve(s,0,1);return 1-Math.pow(1-e,3)}function tx(s,e,t){let n=new De;n.name="zodiac-pond-constellation",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let i=[[-.78,-.22],[-.42,.08],[-.14,-.18],[.18,.14],[.58,-.05],[.84,.24],[-.52,.38],[.02,.42],[.46,.36]],o=[[0,1],[1,2],[2,3],[3,4],[4,5],[1,6],[6,7],[7,3],[7,8],[8,4]],r=[];for(let[d,f]of o)r.push(i[d][0],0,i[d][1],i[f][0],0,i[f][1]);let a=new qe;a.setAttribute("position",new Ze(r,3));let l=new Rt({color:14676735,transparent:!0,opacity:0,blending:dt,depthWrite:!1});n.add(new Ht(a,l));let c=[];for(let[d,f]of i)c.push(d,.004,f);let h=new qe;h.setAttribute("position",new Ze(c,3));let u=new Ot({color:16773822,map:e,size:.44,transparent:!0,opacity:0,blending:dt,depthWrite:!1});return n.add(new Ct(h,u)),s.add(n),{grp:n,lineMat:l,ptMat:u}}function Fp(s){let{zodAssets:e,leftTerrain:t,rightTerrain:n,rightArch:i,leftArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,trackCurve:m,EXPLODED_LAYERS:_,glowHaloMap:g,bookCoverMat:p,markIgnore:x}=s;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Hr(0)};let w=[],y=[],b=[],M=(ne,$,me,we,Ie,I,B=.65)=>{if(!g||!ne)return;let pe=new Qt({map:g,color:I,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),_e=new en(pe);_e.position.set($,me,we),_e.scale.set(Ie,Ie,1),x(_e),ne.add(_e),b.push({mat:pe,baseOp:B})},T=Fe(e.treeCelestial,"ZOD_TreePlaza_Left"),S=Fe(e.treeCelestial,"ZOD_TreePlaza_Right");T&&(T.position.set(0,0,-.35),T.visible=!1,x(T),t.add(T)),S&&(S.position.set(0,0,-.35),S.visible=!1,x(S),n.add(S));let E=c?.treeSpinGroup||c?.treeWrap,v=Fe(e.treeCelestial,"ZOD_TreeSpiral_Root",!1);if(v&&E){v.visible=!1,x(v),ui(v,w,1.15,2.8);let ne=v.getObjectByName("ZOD_OrbitRing_0"),$=v.getObjectByName("ZOD_OrbitRing_1");ne&&y.push({obj:ne,axis:"y",speed:.42}),$&&y.push({obj:$,axis:"y",speed:-.58}),E.add(v)}let R=Fe(e.treeCelestial,"ZOD_StarTopper_Root",!1);if(R&&E){R.position.set(0,4.02,0),R.visible=!1,x(R),ui(R,w,1.55,3.6);let ne=R.getObjectByName("ZOD_Top_Star"),$=R.getObjectByName("ZOD_OrbitRing_Top0"),me=R.getObjectByName("ZOD_OrbitRing_Top1");ne&&y.push({obj:ne,axis:"y",speed:.68}),$&&y.push({obj:$,axis:"y",speed:-.82}),me&&y.push({obj:me,axis:"y",speed:.52}),M(R,0,.54,0,1.15,16770202,.22),E.add(R)}let N=tx(t,g,x),L=[],A=h?.cottageNodes||[],k=["A","B","C","A"];A.forEach((ne,$)=>{let me=k[$%k.length],we=Fe(e.cottageKit,`ZOD_Cottage_Wall_${me}`);if(we&&(we.visible=!1,x(we),ui(we,w,.9,2.8),ne.root.add(we),L.push({obj:we,baseScale:1,delay:$*.06,mode:"scale"})),ne.roofLocal){let Ie=Fe(e.cottageKit,`ZOD_Cottage_Roof_${me}`);if(Ie){Ie.visible=!1,x(Ie),ui(Ie,w,.9,2.8);let I=Ie.getObjectByName("ZOD_OrbitRing_CotB");I&&y.push({obj:I,axis:"y",speed:.75}),ne.roofLocal.add(Ie),L.push({obj:Ie,baseScale:1,delay:.05+$*.06,mode:"scale"})}}});let V=Fe(e.carouselWindmill,"ZOD_Carousel_Kit");if(V&&d?.root){V.visible=!1,x(V);let ne=V.getObjectByName("ZOD_Carousel_RingGear");ne&&y.push({obj:ne,axis:"y",speed:.25}),d.root.add(V),L.push({obj:V,baseScale:1,delay:.06,mode:"scaleY"})}let Y=Fe(e.carouselWindmill,"ZOD_Carousel_Canopy",!1);if(Y&&(d?.deck||d?.root)){Y.visible=!1,x(Y),ui(Y,w,1,2.8);let ne=Y.getObjectByName("ZOD_Carousel_Crown");ne&&y.push({obj:ne,axis:"y",speed:.7}),(d.deck||d.root).add(Y),L.push({obj:Y,baseScale:1,delay:.1,mode:"scaleY"})}let X=Fe(e.carouselWindmill,"ZOD_Pegasus_Root",!1),U=null,W=null;X&&(X.position.set(-4.8,.02,-2.3),X.rotation.y=.72,X.scale.setScalar(1.32),X.visible=!1,x(X),ui(X,w,1.2,3),U=X.getObjectByName("ZOD_Peg_WingL"),W=X.getObjectByName("ZOD_Peg_WingR"),M(X,0,.45,0,.92,9287423,.42),o.add(X),L.push({obj:X,baseScale:1.32,delay:.14,mode:"scale"}));let K=Fe(e.carouselWindmill,"ZOD_Windmill_Root",!1),q=null;K&&(K.position.set(6.55,.02,-3.95),K.rotation.y=-.65,K.scale.setScalar(.76),K.visible=!1,x(K),ui(K,w,.85,2.7),q=K.getObjectByName("ZOD_Windmill_Rotor"),i.add(K));let re=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([ne,$],me)=>{let we=Fe(e.carouselWindmill,"ZOD_Market_StarPole",!1);if(!we)return;we.position.set(ne,0,$),we.rotation.y=ne<0?.25:-.25,we.visible=!1,x(we),ui(we,w,1.3,3.2);let Ie=we.getObjectByName("ZOD_PoleStar");Ie&&y.push({obj:Ie,axis:"y",speed:me%2===0?.95:-.95}),u.marketRoot.add(we),re.push({obj:we,delay:me*.06})});let Z=new De;Z.visible=!1;let ge=Fe(e.train,"ZOD_Train_Engine",!1),P=[],C=[];if(ge){Z.add(ge),ui(ge,w,.85,2.8);for(let me=0;me<6;me++){let we=ge.getObjectByName(`ZOD_Train_Wheel_${me}`);we&&P.push(we)}let ne=ge.getObjectByName("ZOD_Train_Rod_L"),$=ge.getObjectByName("ZOD_Train_Rod_R");ne&&C.push(ne),$&&C.push($)}let F=new De;F.visible=!1;let j=Fe(e.train,"ZOD_Train_Tender",!1);j&&(F.add(j),ui(j,w,1.25,3.2));let ie=["ZOD_Train_Coach_0","ZOD_Train_Coach_1"].map(ne=>{let $=new De;$.visible=!1;let me=Fe(e.train,ne,!1);return me&&($.add(me),ui(me,w,.85,2.7)),$}),ye=[{obj:Z,offset:0},{obj:F,offset:.96},{obj:ie[0],offset:2.02},{obj:ie[1],offset:3.3}];ye.forEach(ne=>{x(ne.obj),a.add(ne.obj)});let J=m.getLength(),fe=Up(l,g,x),D=p?p.color.clone():null,le=new ee(991044);return{available:!0,setPrewarmVisible(ne){T&&(T.visible=ne),S&&(S.visible=ne),v&&(v.visible=ne),R&&(R.visible=ne),N.grp.visible=ne,L.forEach($=>$.obj.visible=ne),re.forEach($=>$.obj.visible=ne),K&&(K.visible=ne),ye.forEach($=>$.obj.visible=ne),fe.skyRoot.visible=ne},update(ne){let{progress:$,dt:me,elapsed:we,nightFactor:Ie,speedFactor:I,openAngleDeg:B,explodedAmt:pe,trainProgress:_e,windmillAngle:Se}=ne,ae=Hr($),be=B>=166,de=B>20,Q=$>.002;p&&D&&p.color.copy(D).lerp(le,ae.atmosphere);let xe=kr(ae.core),ue=Q&&de&&ae.core>.01;if(T&&(T.visible=ue,T.scale.set(Ae(.92,1,xe),Math.max(.01,xe),Ae(.92,1,xe))),S&&(S.visible=ue,S.scale.set(Ae(.92,1,xe),Math.max(.01,xe),Ae(.92,1,xe))),v&&(v.visible=ue,v.scale.set(Ae(.86,1,xe),Math.max(.01,xe),Ae(.86,1,xe))),R){let se=kr(ae.topper);R.visible=Q&&de&&ae.topper>.01,R.scale.setScalar(Math.max(.01,se*1.08)),R.position.y=Ae(3.75,4.02,se)}if(N.grp.visible=Q&&de&&ae.pond>.01,N.grp.visible){let se=.86+Math.sin(we*2.2)*.14;N.lineMat.opacity=ae.pond*.94*se,N.ptMat.opacity=ae.pond*1*se}if(L.forEach(se=>{let G=Ve((ae.buildings-se.delay)/Math.max(.08,1-se.delay),0,1),ce=kr(G);se.obj.visible=Q&&de&&G>.01,se.obj.visible&&(se.mode==="scaleY"?se.obj.scale.set(se.baseScale,Math.max(.01,se.baseScale*ce),se.baseScale):se.obj.scale.setScalar(Math.max(.01,se.baseScale*ce)))}),X?.visible){let se=Math.sin(we*2.4)*.16;U&&(U.rotation.z=se),W&&(W.rotation.z=-se)}if(re.forEach(se=>{let G=Ve((ae.market-se.delay)/Math.max(.1,1-se.delay),0,1),ce=kr(G);se.obj.visible=Q&&de&&G>.02,se.obj.visible&&se.obj.scale.set(1,Math.max(.01,ce),1)}),K){let se=Ve((ae.buildings-.12)/.88,0,1);K.visible=Q&&de&&se>.02,K.scale.setScalar(.76*Math.max(.01,kr(se))),q&&(q.rotation.z=-Se)}let Pe=Q&&ae.trainZodiac>.015;ye.forEach(se=>{let G=((_e-se.offset/J)%1+1)%1,ce=m.getPointAt(G),he=m.getTangentAt(G),Ee=be?pe>.05?ce.x<0?r:a:l:ce.x<0?r:a;se.obj.parent!==Ee&&Ee.add(se.obj);let He=!be&&Math.abs(ce.x)<.98;se.obj.visible=B>35&&!He&&Pe,se.obj.scale.setScalar(1.22*Math.max(.01,ae.trainZodiac));let oe=Ee===l?ce.y+.02+pe*_[4].offsetY:ce.y+.02;se.obj.position.set(ce.x,oe,ce.z),se.obj.rotation.set(0,Math.atan2(he.x,he.z),0)});let Ce=we*5.2*I;P.forEach(se=>se.rotation.x=Ce),C.forEach(se=>{se.position.y=.14+Math.sin(Ce)*.04,se.position.z=.02+Math.cos(Ce)*.045});let Ue=Math.max(.2,I);y.forEach(se=>{se.obj.rotation[se.axis]+=me*se.speed*Ue}),b.forEach((se,G)=>{let ce=.85+Math.sin(we*3.1+G*1.9)*.15;se.mat.opacity=ae.topper*se.baseOp*ce});let Ne=ne.skyOpacity!==void 0?ne.skyOpacity:ae.sky,ke=B>90&&Ne>.01;fe.update(ke,Ne,we);let Me=Ve($*1.2,0,1);w.forEach(se=>{se.mat.emissiveIntensity=Ae(se.day,se.night,Ie)*Math.max(.2,Me)})}}}function Gp(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Sl(s,e,t,n){let i=new qe;return i.setAttribute("position",new Ze([s[0],s[1],s[2],e[0],e[1],e[2],t[0],t[1],t[2]],3)),i.computeVertexNormals(),i.setAttribute("color",new Ze([n[0],n[1],n[2],n[0],n[1],n[2],n[0],n[1],n[2]],3)),i}function nx(s,e,t){let n=s.index?s.toNonIndexed():s.clone();n.applyMatrix4(e),n.attributes.normal||n.computeVertexNormals();let i=n.attributes.position.count,o=new Float32Array(i*3);for(let r=0;r<i;r++)o[r*3]=t[0],o[r*3+1]=t[1],o[r*3+2]=t[2];for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);return n.setAttribute("color",new Qe(o,3)),n}function zp(s=0){if(typeof document>"u")return null;let e=512,t=256,n=document.createElement("canvas");n.width=e,n.height=t;let i=n.getContext("2d"),o=i.createLinearGradient(0,48,0,t-24);s===0?(o.addColorStop(0,"rgba(255, 224, 218, 0.92)"),o.addColorStop(.55,"rgba(232, 168, 178, 0.85)"),o.addColorStop(1,"rgba(176, 118, 148, 0.50)")):(o.addColorStop(0,"rgba(255, 232, 212, 0.90)"),o.addColorStop(.55,"rgba(236, 178, 172, 0.82)"),o.addColorStop(1,"rgba(182, 124, 146, 0.48)")),i.fillStyle=o;let r=s===0?[[132,160,48],[202,128,66],[284,122,70],[356,150,52],[244,162,60]]:[[150,156,44],[220,128,60],[304,134,62],[368,160,44],[258,164,54]];i.beginPath();for(let[l,c,h]of r)i.moveTo(l+h,c),i.arc(l,c,h,0,Math.PI*2);i.fill();let a=new qt(n);return a.colorSpace=gt,a}function ix(s,e){let t=Gp(4042026),n=[],i=[],o=new ze(1,1,1,10),r=new wt(1,1,10),a=new it(1,1,1),l=new at,c=new z,h=new on,u=new z,d=new Tn,f=(v,R,N,L,A,k=n)=>{c.set(R[0],R[1],R[2]),d.set(0,N,0),h.setFromEuler(d),u.set(L[0],L[1],L[2]),l.compose(c,h,u),k.push(nx(v,l,A))},m=(v,R,N,L,A,k,V,Y)=>{let X=v-L,U=v+L,W=R-.85,K=[Math.sin(v)*W,N+A,-Math.cos(v)*W],q=[Math.sin(v)*(W-.35),N,-Math.cos(v)*(W-.35)],re=[Math.sin(X)*R,N,-Math.cos(X)*R],Z=[Math.sin(U)*R,N,-Math.cos(U)*R];n.push(Sl(re,K,q,k),Sl(q,K,Z,V));let ge=.38,P=(ye,J,fe)=>[ye[0]+(J[0]-ye[0])*fe,ye[1]+(J[1]-ye[1])*fe,ye[2]+(J[2]-ye[2])*fe],C=P(K,re,ge),F=P(K,q,ge*1.15),j=P(K,Z,ge),ie=ye=>[ye[0]*.996,ye[1],ye[2]*.996];n.push(Sl(ie(C),ie(K),ie(F),Y),Sl(ie(F),ie(K),ie(j),[Y[0]*.9,Y[1]*.89,Y[2]*.94]))},_=-3.8;for(let v=0;v<14;v++){let R=v/14*Math.PI*2+.14,N=4.6+v%3*1.1+t()*.8;m(R,33.8,_,.24,N,[.58,.4,.38],[.42,.28,.32],[.97,.92,.91])}for(let v=0;v<16;v++){let R=v/16*Math.PI*2-.08,N=2.9+v%4*.65;m(R,31,_,.19,N,[.68,.44,.36],[.5,.32,.3],[.99,.95,.93])}let g=new ze(28.5,29.8,2.2,72,1,!0);f(g,[0,-3.55,0],0,[1,1,1],[.94,.88,.88]),g.dispose();let p=[21,112,205,292].map(v=>v*Math.PI/180);for(let v of p){let N=Math.sin(v)*30,L=-Math.cos(v)*30,A=-2.55;f(a,[N,A+1,L],-v,[1.8,2,1.1],[.76,.48,.36]),f(o,[N,A+2.4,L],v,[.46,2.4,.46],[.82,.54,.4]),f(r,[N,A+4.35,L],v,[.64,1.55,.64],[.92,.56,.66]);for(let Y of[-1,1]){let X=v+Y*.036,U=Math.sin(X)*(30-.15),W=-Math.cos(X)*(30-.15);f(o,[U,A+1.65,W],X,[.34,1.9,.34],[.74,.46,.36]),f(r,[U,A+3.1,W],X,[.48,1.15,.48],[.96,.72,.76]);let K=Math.sin(X)*(30-.52),q=-Math.cos(X)*(30-.52);f(a,[K,A+1.85,q],-X,[.18,.28,.06],[1,.9,.58],i)}let k=Math.sin(v)*(30-.62),V=-Math.cos(v)*(30-.62);f(a,[k,A+1.15,V],-v,[.28,.42,.06],[1,.9,.58],i),f(a,[k,A+2.55,V],-v,[.2,.32,.06],[1,.9,.58],i)}let x=[-22,65,148,240,322].map(v=>v*Math.PI/180);for(let v of x){let N=Math.sin(v)*29.4,L=-Math.cos(v)*29.4,A=-2.55;f(a,[N,A+.55,L],-v,[1.35,1.1,.95],[.68,.42,.3]),f(r,[N,A+1.52,L],v+Math.PI*.25,[1.15,1,1.15],[.98,.95,.93]);let k=Math.sin(v)*(29.4-.52),V=-Math.cos(v)*(29.4-.52);f(a,[k,A+.56,V],-v,[.22,.28,.05],[1,.88,.52],i)}for(let v=0;v<44;v++){let R=v/44*Math.PI*2+(t()-.5)*.05,N=28.6+v%3*.55,L=Math.sin(R)*N,A=-Math.cos(R)*N,k=.65+t()*.45,V=v%3===0?[.56,.78,.72]:v%3===1?[.88,.74,.78]:[.96,.93,.92];f(r,[L,-2.55+.72*k,A],R,[.52*k,1.45*k,.52*k],V),f(r,[L,-2.55+1.18*k,A],R,[.34*k,.85*k,.34*k],[.99,.96,.95])}let w=fn(n,!1);n.forEach(v=>v.dispose());let y=fn(i,!1);i.forEach(v=>v.dispose()),o.dispose(),r.dispose(),a.dispose();let b={uOpacity:{value:0},uNight:{value:.5}},M=new ft({uniforms:b,side:rt,transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
      attribute vec3 color;
      varying vec3 vColor;
      varying float vY;
      void main() {
        vColor = color;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vY = wp.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform float uNight;
      varying vec3 vColor;
      varying float vY;
      void main() {
        vec3 dayCol = vColor * 1.02;
        vec3 nightCol = vColor * vec3(0.76, 0.64, 0.78) + vec3(0.04, 0.02, 0.05);
        vec3 col = mix(dayCol, nightCol, uNight);
        // \u5E95\u90E8\u67D4\u548C\u6843\u91D1\u8584\u96FE\u8D34\u5408\u684C\u6CBF
        float mist = smoothstep(-3.8, -1.8, vY);
        vec3 mistCol = mix(vec3(0.95, 0.84, 0.84), vec3(0.42, 0.28, 0.38), uNight);
        col = mix(mistCol, col, mist);
        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `}),T=new H(w,M);T.name="candyland-horizon-360",T.renderOrder=-6,e(T),s.add(T);let S=new ct({vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),E=new H(y,S);return E.name="candyland-castle-windows",E.renderOrder=-5,e(E),s.add(E),{horizonUniforms:b,winMat:S}}function Vp(s,e,t){let n=new De;n.name="candyland-sky-360",n.visible=!1,t(n),s.add(n);let i={uOpacity:{value:0},uNight:{value:.5},uTime:{value:0}},o=new ft({uniforms:i,side:Lt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
      vec3 toLin(vec3 srgb) { return pow(max(srgb, vec3(0.0)), vec3(2.2)) * 1.04; }
      void main() {
        vec3 d = normalize(vDir);
        // \u767D\u663C\uFF1A\u6E05\u6F88\u84DD\u7D2B\u7CD6\u971C\u5929\u9876 -> \u7C89\u6843\u6696\u4E91\u971E -> \u5976\u6CB9\u674F\u4EC1\u5730\u5E73\u7EBF
        vec3 dTop = toLin(vec3(0.28, 0.34, 0.56));
        vec3 dMid = toLin(vec3(0.72, 0.54, 0.68));
        vec3 dBot = toLin(vec3(0.96, 0.78, 0.72));
        // \u66AE\u591C\uFF08\u4E25\u683C\u590D\u523B candyland_master_ref.jpg\uFF09\uFF1A\u6DF1\u9083\u975B\u84DD\u591C\u7A7A -> \u66AE\u7D2B\u73AB\u7470 -> \u6696\u6843\u91D1\u5730\u5E73\u971E\u5149
        vec3 nTop = toLin(vec3(0.11, 0.14, 0.28));
        vec3 nMid = toLin(vec3(0.42, 0.30, 0.48));
        vec3 nBot = toLin(vec3(0.86, 0.56, 0.54));

        vec3 cTop = mix(dTop, nTop, uNight);
        vec3 cMid = mix(dMid, nMid, uNight);
        vec3 cBot = mix(dBot, nBot, uNight);

        float t1 = smoothstep(-0.18, 0.02, d.y);
        float t2 = smoothstep(0.00, 0.34, d.y);
        vec3 col = mix(cBot, cMid, t1);
        col = mix(col, cTop, t2);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `}),r=new H(new Je(42,44,28),o);r.name="candyland-sky-dome",r.renderOrder=-10,n.add(r);let a=zp(0),l=zp(1),c=new Et(1,1),h=[];for(let y=0;y<12;y++){let b=y/12*Math.PI*2+.24,M=35.6+y%3*.5,T=3.2+y%3*1.1,S=y%2===0?a:l;if(!S)continue;let E=new ct({map:S,transparent:!0,opacity:0,depthWrite:!1,side:rt,fog:!1}),v=new H(c,E);v.position.set(Math.sin(b)*M,T,-Math.cos(b)*M),v.lookAt(0,T,0),v.scale.set(5.4,2.7,1),v.renderOrder=-8,n.add(v),h.push({mesh:v,mat:E,a0:b,r:M,y:T,drift:(y%2===0?1:-1)*.002,bob:.1,phase:y*1.2})}let u=340,d=new Float32Array(u*3),f=new Float32Array(u*3),m=Gp(404999),_=[[1,.96,.84],[1,.86,.9],[.92,.96,1],[1,.9,.66]];for(let y=0;y<u;y++){let b=m()*Math.PI*2,M=36.5,T=-.02+Math.pow(m(),.72)*.85,S=Math.sqrt(Math.max(.001,1-T*T));d[y*3]=Math.sin(b)*S*M,d[y*3+1]=T*M,d[y*3+2]=-Math.cos(b)*S*M;let E=_[y%_.length];f[y*3]=E[0],f[y*3+1]=E[1],f[y*3+2]=E[2]}let g=new qe;g.setAttribute("position",new Qe(d,3)),g.setAttribute("color",new Qe(f,3));let p=new Ot({vertexColors:!0,map:e||null,size:.36,transparent:!0,opacity:0,blending:dt,depthWrite:!1,fog:!1}),x=new Ct(g,p);x.name="candyland-sugar-sparkles",x.renderOrder=-9,n.add(x);let w=ix(n,t);return{skyRoot:n,update(y,b,M,T=.5){let S=y&&b>.01;if(n.visible=S,!S)return;let E=Math.max(0,Math.min(1,b)),v=Math.max(0,Math.min(1,T));i.uOpacity.value=E,i.uNight.value=v,i.uTime.value=M,w.horizonUniforms.uOpacity.value=E,w.horizonUniforms.uNight.value=v,w.winMat.opacity=E*(.55+.45*v)*(.93+Math.sin(M*2.1)*.07),p.opacity=E*(.45+.5*v),x.rotation.y=M*.008;for(let R=0;R<h.length;R++){let N=h[R];N.mat.opacity=E*(.82-.14*v);let L=N.a0+Math.sin(M*.12+N.phase)*N.drift*8,A=N.y+Math.sin(M*.42+N.phase)*N.bob;N.mesh.position.set(Math.sin(L)*N.r,A,-Math.cos(L)*N.r),N.mesh.lookAt(0,A,0)}}}}function di(s,e,t=.75,n=2.6){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("SugarGlow")||a.includes("CND_Ribbon")){i.add(r.uuid);let l=a.includes("CND_Ribbon"),c=a.includes("SugarGlow");e.push({mat:r,day:l?.14:c?1.35:t,night:l?.3:c?2.85:n})}})}function Fo(s){let e=Ve(s,0,1);return 1-Math.pow(1-e,3)}function sx(s,e,t){let n=new De;n.name="candyland-pond-swirl",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let i=[],o=(_,g,p)=>{for(let x=0;x<6;x++){let w=x/6*Math.PI*2,y=Math.cos(w),b=Math.sin(w);i.push(_,0,g,_+y*p,0,g+b*p);let M=_+y*p*.62,T=g+b*p*.62;for(let S of[-1,1]){let E=w+S*.58;i.push(M,0,T,M+Math.cos(E)*p*.34,0,T+Math.sin(E)*p*.34)}}};o(.28,.24,.26),o(-.56,-.14,.22),o(-.12,-.44,.18);let r=[];for(let _=0;_<32;_++){let g=_/32,p=(_+1)/32,x=g*Math.PI*2.4,w=p*Math.PI*2.4,y=.14+g*.72,b=.14+p*.72;r.push(Math.cos(x)*y,0,Math.sin(x)*y*.6,Math.cos(w)*b,0,Math.sin(w)*b*.6)}let a=new qe;a.setAttribute("position",new Ze(i,3));let l=new Rt({color:16775406,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),c=new qe;c.setAttribute("position",new Ze(r,3));let h=new Rt({color:16766694,transparent:!0,opacity:0,blending:dt,depthWrite:!1});n.add(new Ht(a,l),new Ht(c,h));let u=[[.28,.24],[-.56,-.14],[-.12,-.44],[.58,-.1],[-.42,.34],[.04,.08]],d=[];for(let[_,g]of u)d.push(_,.004,g);let f=new qe;f.setAttribute("position",new Ze(d,3));let m=new Ot({color:16774358,map:e,size:.38,transparent:!0,opacity:0,blending:dt,depthWrite:!1});return n.add(new Ct(f,m)),s.add(n),{grp:n,matA:l,matB:h,pMat:m}}function Wp(s){let{cndAssets:e,leftTerrain:t,rightTerrain:n,leftArch:i,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,trackCurve:f,EXPLODED_LAYERS:m,glowHaloMap:_,markIgnore:g}=s;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Nr(0)};let p=[],x=[],w=[],y=(D,le,ne,$,me,we,Ie=.34)=>{if(!_||!D)return;let I=new Qt({map:_,color:we,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),B=new en(I);B.position.set(le,ne,$),B.scale.set(me,me,1),g(B),D.add(B),w.push({mat:I,baseOp:Ie})},b=Fe(e.treeCandy,"CND_TreePlaza_Left"),M=Fe(e.treeCandy,"CND_TreePlaza_Right");b&&(b.position.set(0,0,-.35),b.visible=!1,g(b),t.add(b)),M&&(M.position.set(0,0,-.35),M.visible=!1,g(M),n.add(M));let T=c?.treeSpinGroup||c?.treeWrap,S=Fe(e.treeCandy,"CND_TreeSpiral_Root",!1);S&&T&&(S.visible=!1,g(S),di(S,p,1,2.5),T.add(S));let E=Fe(e.treeCandy,"CND_CandyTopper_Root",!1);if(E&&T){E.position.set(0,4.02,0),E.visible=!1,g(E),di(E,p,1.35,3);let D=E.getObjectByName("CND_Top_Lollipop"),le=E.getObjectByName("CND_CandyOrbit_0"),ne=E.getObjectByName("CND_CandyOrbit_1");D&&x.push({obj:D,axis:"y",speed:.72}),le&&x.push({obj:le,axis:"y",speed:-.84}),ne&&x.push({obj:ne,axis:"y",speed:.54}),y(E,0,.56,0,1.12,16767206,.26),T.add(E)}let v=sx(t,_,g),R=[],N=h?.cottageNodes||[],L=["A","B","C","A"];N.forEach((D,le)=>{let ne=L[le%L.length],$=Fe(e.cottageKit,`CND_Cottage_Wall_${ne}`);if($&&($.visible=!1,g($),di($,p,.9,2.6),D.root.add($),R.push({obj:$,baseScale:1,delay:le*.06,mode:"scale"})),D.roofLocal){let me=Fe(e.cottageKit,`CND_Cottage_Roof_${ne}`);if(me){me.visible=!1,g(me),di(me,p,.9,2.6);let we=me.getObjectByName("CND_CotB_Pinwheel");we&&x.push({obj:we,axis:"z",speed:1.6}),D.roofLocal.add(me),R.push({obj:me,baseScale:1,delay:.05+le*.06,mode:"scale"})}}});let A=Fe(e.carouselWindmill,"CND_Carousel_Kit");if(A&&d?.root){A.visible=!1,g(A);let D=A.getObjectByName("CND_Carousel_RingGear");D&&x.push({obj:D,axis:"y",speed:.28}),d.root.add(A),R.push({obj:A,baseScale:1,delay:.06,mode:"scaleY"})}let k=Fe(e.carouselWindmill,"CND_Carousel_Canopy",!1);if(k&&(d?.deck||d?.root)){k.visible=!1,g(k),di(k,p,1,2.6);let D=k.getObjectByName("CND_Carousel_Crown");D&&x.push({obj:D,axis:"y",speed:.8}),(d.deck||d.root).add(k),R.push({obj:k,baseScale:1,delay:.1,mode:"scaleY"})}let V=Fe(e.carouselWindmill,"CND_Gingerbread_Root",!1),Y=null,X=null;V&&(V.position.set(-4.8,.02,-2.3),V.rotation.y=.68,V.scale.setScalar(1.36),V.visible=!1,g(V),Y=V.getObjectByName("CND_Gingy_ArmL"),X=V.getObjectByName("CND_Gingy_ArmR"),i.add(V),R.push({obj:V,baseScale:1.36,delay:.14,mode:"scale"}));let U=Fe(e.carouselWindmill,"CND_Windmill_Root",!1),W=null;U&&(U.position.set(6.55,.02,-3.95),U.rotation.y=-.65,U.scale.setScalar(.76),U.visible=!1,g(U),di(U,p,.85,2.6),W=U.getObjectByName("CND_Windmill_Rotor"),o.add(U));let K=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([D,le],ne)=>{let $=Fe(e.carouselWindmill,"CND_Market_CandyPole",!1);$&&($.position.set(D,0,le),$.rotation.y=D<0?.35:Math.PI-.35,$.visible=!1,g($),di($,p,1.25,3),u.marketRoot.add($),K.push({obj:$,delay:ne*.06}))});let q=new De;q.visible=!1;let re=Fe(e.train,"CND_Train_Engine",!1),Z=[],ge=[];if(re){q.add(re),di(re,p,.9,2.7);for(let ne=0;ne<6;ne++){let $=re.getObjectByName(`CND_Train_Wheel_${ne}`);$&&Z.push($)}let D=re.getObjectByName("CND_Train_Rod_L"),le=re.getObjectByName("CND_Train_Rod_R");D&&ge.push(D),le&&ge.push(le)}let P=new De;P.visible=!1;let C=Fe(e.train,"CND_Train_Tender",!1);C&&(P.add(C),di(C,p,1.15,2.8));let F=["CND_Train_Coach_0","CND_Train_Coach_1"].map(D=>{let le=new De;le.visible=!1;let ne=Fe(e.train,D,!1);return ne&&(le.add(ne),di(ne,p,.9,2.6)),le}),j=[{obj:q,offset:0},{obj:P,offset:.96},{obj:F[0],offset:2.02},{obj:F[1],offset:3.3}];j.forEach(D=>{g(D.obj),a.add(D.obj)});let ie=f.getLength(),ye=[{name:"CND_Balloon_Pink",pos:[-3.9,5.2,-3.4],scale:.86,delay:0,amp:.2,freq:1,phase:.4},{name:"CND_Balloon_Mint",pos:[-6,5.8,-4.3],scale:.74,delay:.1,amp:.18,freq:.92,phase:1.8},{name:"CND_Balloon_Lemon",pos:[4,5.4,-3.2],scale:.88,delay:.16,amp:.22,freq:1.08,phase:3.1},{name:"CND_Balloon_Lavender",pos:[6.2,5.9,-4.2],scale:.76,delay:.22,amp:.19,freq:.96,phase:4.5},{name:"CND_Balloon_Peach",pos:[-1.8,6.2,-4.9],scale:.72,delay:.28,amp:.17,freq:1.04,phase:5.4}],J=[];ye.forEach(D=>{let le=Fe(e.carouselWindmill,D.name,!1);le&&(le.position.set(D.pos[0],D.pos[1],D.pos[2]),le.scale.setScalar(D.scale),le.visible=!1,g(le),di(le,p,1.2,2.8),l.add(le),J.push({obj:le,...D}))});let fe=Vp(l,_,g);return{available:!0,setPrewarmVisible(D){b&&(b.visible=D),M&&(M.visible=D),S&&(S.visible=D),E&&(E.visible=D),v.grp.visible=D,R.forEach(le=>le.obj.visible=D),K.forEach(le=>le.obj.visible=D),U&&(U.visible=D),j.forEach(le=>le.obj.visible=D),J.forEach(le=>le.obj.visible=D),fe.skyRoot.visible=D},update(D){let{progress:le,dt:ne,elapsed:$,nightFactor:me,speedFactor:we,openAngleDeg:Ie,explodedAmt:I,trainProgress:B,windmillAngle:pe,skyOpacity:_e}=D,Se=Nr(le),ae=Ie>=166,be=Ie>20,de=le>.002,Q=Fo(Se.core),xe=de&&be&&Se.core>.01;if(b&&(b.visible=xe,b.scale.set(Ae(.92,1,Q),Math.max(.01,Q),Ae(.92,1,Q))),M&&(M.visible=xe,M.scale.set(Ae(.92,1,Q),Math.max(.01,Q),Ae(.92,1,Q))),S&&(S.visible=xe,S.scale.set(Ae(.86,1,Q),Math.max(.01,Q),Ae(.86,1,Q))),E){let se=Fo(Se.topper);E.visible=de&&be&&Se.topper>.01,E.scale.setScalar(Math.max(.01,se*1.06)),E.position.y=Ae(3.75,4.02,se)}if(v.grp.visible=de&&be&&Se.pond>.01,v.grp.visible){v.grp.rotation.y=$*.14;let se=.85+Math.sin($*2)*.15;v.matA.opacity=Se.pond*.82*se,v.matB.opacity=Se.pond*.78*se,v.pMat.opacity=Se.pond*.92*se}if(R.forEach(se=>{let G=Ve((Se.buildings-se.delay)/Math.max(.08,1-se.delay),0,1),ce=Fo(G);se.obj.visible=de&&be&&G>.01,se.obj.visible&&(se.mode==="scaleY"?se.obj.scale.set(se.baseScale,Math.max(.01,se.baseScale*ce),se.baseScale):se.obj.scale.setScalar(Math.max(.01,se.baseScale*ce)))}),V?.visible){let se=Math.sin($*3)*.22;Y&&(Y.rotation.z=se),X&&(X.rotation.z=-se*.85)}if(K.forEach(se=>{let G=Ve((Se.market-se.delay)/Math.max(.1,1-se.delay),0,1),ce=Fo(G);se.obj.visible=de&&be&&G>.02,se.obj.visible&&se.obj.scale.set(1,Math.max(.01,ce),1)}),U){let se=Ve((Se.buildings-.12)/.88,0,1);U.visible=de&&be&&se>.02,U.scale.setScalar(.76*Math.max(.01,Fo(se))),W&&(W.rotation.z=-pe)}let ue=de&&Se.trainCandy>.015;j.forEach(se=>{let G=((B-se.offset/ie)%1+1)%1,ce=f.getPointAt(G),he=f.getTangentAt(G),Ee=ae?I>.05?ce.x<0?r:a:l:ce.x<0?r:a;se.obj.parent!==Ee&&Ee.add(se.obj);let He=!ae&&Math.abs(ce.x)<.98;se.obj.visible=Ie>35&&!He&&ue,se.obj.scale.setScalar(1.22*Math.max(.01,Se.trainCandy));let oe=Ee===l?ce.y+.02+I*m[4].offsetY:ce.y+.02;se.obj.position.set(ce.x,oe,ce.z),se.obj.rotation.set(0,Math.atan2(he.x,he.z),0)});let Pe=$*5.2*we;Z.forEach(se=>se.rotation.x=Pe),ge.forEach(se=>{se.position.y=.14+Math.sin(Pe)*.04,se.position.z=.02+Math.cos(Pe)*.045});let Ce=de&&Ie>90&&Se.aerial>.01;J.forEach(se=>{let G=Ve((Se.aerial-se.delay)/Math.max(.15,1-se.delay),0,1),ce=Fo(G);se.obj.visible=Ce&&G>.02,se.obj.visible&&(se.obj.scale.setScalar(Math.max(.01,se.scale*ce)),se.obj.position.set(se.pos[0]+Math.sin($*.45+se.phase)*.35,Ae(se.pos[1]-1.4,se.pos[1],ce)+Math.sin($*se.freq+se.phase)*se.amp+I*1.4,se.pos[2]+Math.cos($*.38+se.phase)*.25),se.obj.rotation.y=$*.18+se.phase)});let Ue=Math.max(.2,we);x.forEach(se=>{se.obj.rotation[se.axis]+=ne*se.speed*Ue}),w.forEach((se,G)=>{se.mat.opacity=Se.topper*se.baseOp*(.85+Math.sin($*2.8+G)*.15)});let Ne=_e!==void 0?_e:Se.sky,ke=Ie>90&&Ne>.01;fe.update(ke,Ne,$,me);let Me=Ve(le*1.2,0,1);p.forEach(se=>{se.mat.emissiveIntensity=Ae(se.day,se.night,me)*Math.max(.2,Me)})}}}function Xp(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function zu({radius:s,segs:e,baseY:t,heightFn:n,mistRgb:i,midRgb:o,peakRgb:r}){let a=[],l=[],h=[];for(let m=0;m<=e;m++){let _=m/e*Math.PI*2,g=n(_),p=Math.sin(_),x=-Math.cos(_),w=[];for(let y=0;y<=6;y++){let b=y/6,M=t+g*b,T=s+(1-b)*.5;w.push([p*T,M,x*T,b])}h.push(w)}let u=(m,_,g,p,x,w)=>{a.push(m[0],m[1],m[2],_[0],_[1],_[2],g[0],g[1],g[2]),l.push(p[0],p[1],p[2],x[0],x[1],x[2],w[0],w[1],w[2])},d=m=>{if(m<.5){let p=m/.5,x=p*p*(3-2*p);return[i[0]*(1-x)+o[0]*x,i[1]*(1-x)+o[1]*x,i[2]*(1-x)+o[2]*x]}let _=(m-.5)/.5,g=_*_*(3-2*_);return[o[0]*(1-g)+r[0]*g,o[1]*(1-g)+r[1]*g,o[2]*(1-g)+r[2]*g]};for(let m=0;m<e;m++)for(let _=0;_<6;_++){let g=h[m][_],p=h[m+1][_],x=h[m][_+1],w=h[m+1][_+1],y=d(g[3]),b=d(x[3]);u(g,w,x,y,b,b),u(g,p,w,y,y,b)}let f=new qe;return f.setAttribute("position",new Ze(a,3)),f.setAttribute("color",new Ze(l,3)),f.computeVertexNormals(),f}function ox(){if(typeof document>"u")return null;let s=512,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n,i,45,n,i,240);o.addColorStop(0,"rgba(255, 232, 178, 0.55)"),o.addColorStop(.45,"rgba(246, 198, 128, 0.20)"),o.addColorStop(1,"rgba(240, 180, 110, 0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=t.createRadialGradient(n-20,i-16,12,n,i,108);r.addColorStop(0,"#fff9e6"),r.addColorStop(.7,"#fae0a8"),r.addColorStop(1,"#e6b872"),t.fillStyle=r,t.beginPath(),t.arc(n,i,105,0,Math.PI*2),t.fill();let a=new qt(e);return a.colorSpace=gt,a}function rx(){if(typeof document>"u")return null;let s=512,e=160,t=document.createElement("canvas");t.width=s,t.height=e;let n=t.getContext("2d"),i=n.createLinearGradient(0,0,s,0);i.addColorStop(0,"rgba(220, 230, 224, 0.0)"),i.addColorStop(.28,"rgba(218, 228, 224, 0.45)"),i.addColorStop(.55,"rgba(232, 238, 234, 0.62)"),i.addColorStop(.82,"rgba(212, 224, 220, 0.36)"),i.addColorStop(1,"rgba(220, 230, 224, 0.0)"),n.fillStyle=i,n.beginPath(),n.ellipse(256,86,225,32,0,0,Math.PI*2),n.ellipse(185,70,125,24,-.05,0,Math.PI*2),n.ellipse(328,74,130,22,.05,0,Math.PI*2),n.fill();let o=new qt(t);return o.colorSpace=gt,o}function ax(s,e){let t=u=>1-Math.abs(Math.sin(u)),n=u=>{let d=.68+.32*Math.min(1,Math.abs(Math.sin(u*1.5))*1.4);return(2.8+3.4*Math.pow(t(u*3+.65),1.6)+1.8*Math.pow(t(u*7-.9),1.8)+.85*Math.sin(u*13))*d},i=u=>2.1+2.2*Math.pow(t(u*4+1.8),1.7)+1.25*Math.pow(t(u*9+.3),1.9)+.45*Math.cos(u*15),o=u=>1.15+1.35*Math.pow(t(u*5-.5),1.8)+.65*Math.pow(t(u*11+1.2),1.9),r=[zu({radius:34.6,segs:180,baseY:-3.6,heightFn:n,mistRgb:[.68,.76,.74],midRgb:[.24,.37,.4],peakRgb:[.16,.27,.31]}),zu({radius:31.4,segs:168,baseY:-3.6,heightFn:i,mistRgb:[.6,.7,.67],midRgb:[.16,.3,.31],peakRgb:[.09,.19,.21]}),zu({radius:28.6,segs:144,baseY:-3.6,heightFn:o,mistRgb:[.54,.64,.61],midRgb:[.12,.23,.24],peakRgb:[.06,.13,.15]})],a=fn(r,!1);r.forEach(u=>u.dispose());let l={uOpacity:{value:0},uNight:{value:.65}},c=new ft({uniforms:l,side:rt,transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
      attribute vec3 color;
      varying vec3 vColor;
      varying float vY;
      void main() {
        vColor = color;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vY = wp.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform float uNight;
      varying vec3 vColor;
      varying float vY;
      void main() {
        vec3 dayCol = vColor * vec3(1.18, 1.16, 1.12) + vec3(0.08, 0.09, 0.08);
        vec3 nightCol = vColor * vec3(0.76, 0.84, 0.88);
        vec3 col = mix(dayCol, nightCol, uNight);

        // \u5C71\u811A\u6E05\u900F\u5C9A\u96FE\u81EA\u7136\u8854\u63A5\u4E66\u684C\u8FB9\u7F18
        float mistFactor = smoothstep(-3.6, -1.0, vY);
        vec3 valleyMist = mix(vec3(0.84, 0.85, 0.80), vec3(0.32, 0.42, 0.43), uNight);
        col = mix(valleyMist, col, clamp(mistFactor * 0.88 + 0.12, 0.0, 1.0));

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `}),h=new H(a,c);return h.name="inkwinter-shanshui-360",h.renderOrder=-6,e(h),s.add(h),{mtUniforms:l}}function Yp(s,e,t){let n=new De;n.name="inkwinter-sky-360",n.visible=!1,t(n),s.add(n);let i={uOpacity:{value:0},uNight:{value:.65},uTime:{value:0}},o=new ft({uniforms:i,side:Lt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
      vec3 toLin(vec3 srgb) { return pow(max(srgb, vec3(0.0)), vec3(2.2)) * 1.04; }
      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        vec3 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash31(i), hash31(i + vec3(1,0,0)), u.x), mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), u.x), u.y),
          mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), u.x), mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), u.x), u.y),
          u.z
        );
      }
      void main() {
        vec3 d = normalize(vDir);
        // \u767D\u663C\uFF1A\u53E4\u5377\u719F\u5BA3\u7D20\u767D -> \u6DE1\u77F3\u9752\u5929\u9876
        vec3 dTop = toLin(vec3(0.46, 0.58, 0.60));
        vec3 dMid = toLin(vec3(0.76, 0.80, 0.76));
        vec3 dBot = toLin(vec3(0.88, 0.88, 0.82));
        // \u96EA\u591C\uFF08\u5BF9\u9F50 inkwinter_master_ref.jpg\uFF09\uFF1A\u6DF1\u9EDB\u84DD\u591C\u7A7A -> \u9752\u5C9A\u4E91\u6D77\u5730\u5E73
        vec3 nTop = toLin(vec3(0.05, 0.11, 0.16));
        vec3 nMid = toLin(vec3(0.14, 0.25, 0.29));
        vec3 nBot = toLin(vec3(0.42, 0.52, 0.50));

        vec3 cTop = mix(dTop, nTop, uNight);
        vec3 cMid = mix(dMid, nMid, uNight);
        vec3 cBot = mix(dBot, nBot, uNight);

        float t1 = smoothstep(-0.18, 0.04, d.y);
        float t2 = smoothstep(0.02, 0.38, d.y);
        vec3 col = mix(cBot, cMid, t1);
        col = mix(col, cTop, t2);

        float fiber = noise3(d * 26.0) * 0.6 + noise3(d * 72.0) * 0.4;
        col *= (0.95 + 0.10 * fiber);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `}),r=new H(new Je(42,44,28),o);r.name="inkwinter-sky-dome",r.renderOrder=-10,n.add(r);let a=260,l=new Float32Array(a*3),c=Xp(505111);for(let Y=0;Y<a;Y++){let X=c()*Math.PI*2,U=.04+Math.pow(c(),.72)*.85,W=Math.sqrt(Math.max(.001,1-U*U)),K=38;l[Y*3]=Math.sin(X)*W*K,l[Y*3+1]=U*K,l[Y*3+2]=-Math.cos(X)*W*K}let h=new qe;h.setAttribute("position",new Qe(l,3));let u=new Ot({color:16054527,map:e||null,size:.28,transparent:!0,opacity:0,blending:dt,depthWrite:!1,fog:!1}),d=new Ct(h,u);d.name="inkwinter-stars",d.renderOrder=-9,n.add(d);let f=ox(),m=rx(),_=new Et(1,1),g=null;if(f){g=new ct({map:f,transparent:!0,opacity:0,depthWrite:!1,side:rt,fog:!1});let Y=new H(_,g),X=11.5*Math.PI/180;Y.position.set(Math.sin(X)*35.8,4.35,-Math.cos(X)*35.8),Y.lookAt(0,4.35,0),Y.scale.set(4.8,4.8,1),Y.renderOrder=-8,n.add(Y)}let p=[];if(m)for(let Y=0;Y<12;Y++){let X=Y/12*Math.PI*2,U=30.2+Y%2*1.4,W=-1.65+Y%3*.45,K=new ct({map:m,transparent:!0,opacity:0,depthWrite:!1,side:rt,fog:!1}),q=new H(_,K);q.position.set(Math.sin(X)*U,W,-Math.cos(X)*U),q.lookAt(0,W,0),q.scale.set(12.5,2.6,1),q.renderOrder=-5,n.add(q),p.push({mesh:q,mat:K,a0:X,r:U,y:W,speed:(Y%2===0?1:-1)*.006,phase:Y*1.3})}let x=84,w=new Float32Array(x*3),y=new Float32Array(x),b=new Float32Array(x),M=Xp(505888);for(let Y=0;Y<x;Y++){let X=M()*Math.PI*2,U=20+M()*16;w[Y*3]=Math.sin(X)*U,y[Y]=-1+M()*13,w[Y*3+1]=y[Y],w[Y*3+2]=-Math.cos(X)*U,b[Y]=.14+M()*.2}let T=new qe;T.setAttribute("position",new Qe(w,3));let S=new Ot({color:16754760,map:e||null,size:.65,transparent:!0,opacity:0,blending:dt,depthWrite:!1,fog:!1}),E=new Ct(T,S);E.name="inkwinter-distant-lanterns",E.renderOrder=-4,n.add(E);let v=72,R=new Float32Array(v*3),N=new Float32Array(v);for(let Y=0;Y<v;Y++){let X=M()*Math.PI*2,U=10+M()*15;R[Y*3]=Math.sin(X)*U,R[Y*3+1]=M()*10,R[Y*3+2]=-Math.cos(X)*U,N[Y]=.22+M()*.28}let L=new qe;L.setAttribute("position",new Qe(R,3));let A=new Ot({color:14235708,map:e||null,size:.26,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),k=new Ct(L,A);k.name="inkwinter-plum-petals",k.renderOrder=-4,n.add(k);let V=ax(n,t);return{skyRoot:n,update(Y,X,U,W=.65){let K=Y&&X>.01;if(n.visible=K,!K)return;let q=Math.max(0,Math.min(1,X)),re=Math.max(0,Math.min(1,W));i.uOpacity.value=q,i.uNight.value=re,i.uTime.value=U,V.mtUniforms.uOpacity.value=q,V.mtUniforms.uNight.value=re,u.opacity=q*(.28+.65*re),g&&(g.opacity=q*(.78+.22*re));for(let P=0;P<p.length;P++){let C=p[P];C.mat.opacity=q*(.4-.1*re);let F=C.a0+Math.sin(U*.1+C.phase)*.06+U*C.speed*.14;C.mesh.position.set(Math.sin(F)*C.r,C.y,-Math.cos(F)*C.r),C.mesh.lookAt(0,C.y,0)}let Z=T.attributes.position;for(let P=0;P<x;P++){let C=(y[P]+U*b[P]+1)%13-1;Z.setY(P,C)}Z.needsUpdate=!0,S.opacity=q*(.48+.48*re);let ge=L.attributes.position;for(let P=0;P<v;P++){let C=10-(U*N[P]+P*.37)%10.5;ge.setY(P,C)}ge.needsUpdate=!0,k.rotation.y=U*.028,A.opacity=q*.72}}}function fi(s,e,t=.78,n=2.8){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("LanternGlow")||a.includes("SkyLanternGlow")||a.includes("INK_Ribbon")){i.add(r.uuid);let l=a.includes("INK_Ribbon"),c=a.includes("LanternGlow")||a.includes("SkyLanternGlow");e.push({mat:r,day:l?.16:c?1.45:t,night:l?.34:c?3.2:n})}})}function zo(s){let e=Ve(s,0,1);return 1-Math.pow(1-e,3)}function lx(s,e,t){let n=new De;n.name="inkwinter-pond-ripple",n.position.set(-3.05,.162,2.05),n.visible=!1,t(n);let i=[];for(let u of[.28,.5,.74,.94])for(let f=0;f<40;f++){let m=f/40*Math.PI*2,_=(f+1)/40*Math.PI*2;i.push(Math.cos(m)*u,0,Math.sin(m)*u*.62,Math.cos(_)*u,0,Math.sin(_)*u*.62)}let o=new qe;o.setAttribute("position",new Ze(i,3));let r=new Rt({color:13694188,transparent:!0,opacity:0,blending:dt,depthWrite:!1});n.add(new Ht(o,r));let a=new ct({color:16743994,transparent:!0,opacity:0,depthWrite:!1}),l=new ct({color:16765562,transparent:!0,opacity:0,depthWrite:!1}),c=[],h=[{rx:.72,rz:.44,speed:.48,phase:0,scale:1.05},{rx:.58,rz:.34,speed:-.42,phase:2.2,scale:.92},{rx:.8,rz:.48,speed:.36,phase:4.1,scale:.88}];for(let u of h){let d=new De,f=new H(new Je(.055,8,6),a);f.scale.set(.62,.12,2.2);let m=new H(new wt(.052,.13,4),l);m.rotation.x=Math.PI*.5,m.scale.set(1,1,.15),m.position.z=-.14,d.add(f,m),d.scale.setScalar(u.scale),n.add(d),c.push({fish:d,tail:m,...u})}return s.add(n),{grp:n,ringMat:r,koiBodyMat:a,koiFinMat:l,koiList:c}}function jp(s){let{inkAssets:e,leftTerrain:t,rightTerrain:n,leftArch:i,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,trackCurve:f,EXPLODED_LAYERS:m,glowHaloMap:_,markIgnore:g}=s;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Br(0)};let p=[],x=[],w=[],y=(D,le,ne,$,me,we,Ie=.36)=>{if(!_||!D)return;let I=new Qt({map:_,color:we,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),B=new en(I);B.position.set(le,ne,$),B.scale.set(me,me,1),g(B),D.add(B),w.push({mat:I,baseOp:Ie})},b=Fe(e.treeInkwinter,"INK_TreePlaza_Left"),M=Fe(e.treeInkwinter,"INK_TreePlaza_Right");b&&(b.position.set(0,0,-.35),b.visible=!1,g(b),t.add(b)),M&&(M.position.set(0,0,-.35),M.visible=!1,g(M),n.add(M));let T=c?.treeSpinGroup||c?.treeWrap,S=Fe(e.treeInkwinter,"INK_TreeSpiral_Root",!1);S&&T&&(S.visible=!1,g(S),fi(S,p,1.15,2.8),T.add(S));let E=Fe(e.treeInkwinter,"INK_LanternTopper_Root",!1);if(E&&T){E.position.set(0,4.02,0),E.visible=!1,g(E),fi(E,p,1.45,3.3);let D=E.getObjectByName("INK_Top_Lantern"),le=E.getObjectByName("INK_CloudOrbit_0"),ne=E.getObjectByName("INK_CloudOrbit_1");D&&x.push({obj:D,axis:"y",speed:.45}),le&&x.push({obj:le,axis:"y",speed:-.68}),ne&&x.push({obj:ne,axis:"y",speed:.46}),y(E,0,.56,0,1.25,16755302,.3),T.add(E)}let v=lx(t,_,g),R=[],N=h?.cottageNodes||[],L=["A","B","C","A"];N.forEach((D,le)=>{let ne=L[le%L.length],$=Fe(e.cottageKit,`INK_Cottage_Wall_${ne}`);if($&&($.visible=!1,g($),fi($,p,1,2.9),D.root.add($),R.push({obj:$,baseScale:1,delay:le*.06,mode:"scale"})),D.roofLocal){let me=Fe(e.cottageKit,`INK_Cottage_Roof_${ne}`);if(me){me.visible=!1,g(me),fi(me,p,1,2.9);let we=me.getObjectByName("INK_CotB_CloudVane");we&&x.push({obj:we,axis:"y",speed:.72}),D.roofLocal.add(me),R.push({obj:me,baseScale:1,delay:.05+le*.06,mode:"scale"})}}});let A=Fe(e.carouselWindmill,"INK_Carousel_Kit");if(A&&d?.root){A.visible=!1,g(A);let D=A.getObjectByName("INK_Carousel_RingGear");D&&x.push({obj:D,axis:"y",speed:.24}),d.root.add(A),R.push({obj:A,baseScale:1,delay:.06,mode:"scaleY"})}let k=Fe(e.carouselWindmill,"INK_Carousel_Canopy",!1);if(k&&(d?.deck||d?.root)){k.visible=!1,g(k),fi(k,p,1.15,3);let D=k.getObjectByName("INK_Carousel_Crown");D&&x.push({obj:D,axis:"y",speed:.55}),(d.deck||d.root).add(k),R.push({obj:k,baseScale:1,delay:.1,mode:"scaleY"})}let V=Fe(e.carouselWindmill,"INK_Crane_Root",!1),Y=null,X=null;V&&(V.position.set(-4.8,.02,-2.3),V.rotation.y=.72,V.scale.setScalar(1.36),V.visible=!1,g(V),Y=V.getObjectByName("INK_Crane_WingL"),X=V.getObjectByName("INK_Crane_WingR"),i.add(V),R.push({obj:V,baseScale:1.36,delay:.14,mode:"scale"}));let U=Fe(e.carouselWindmill,"INK_Windmill_Root",!1),W=null;U&&(U.position.set(6.55,.02,-3.95),U.rotation.y=-.65,U.scale.setScalar(.76),U.visible=!1,g(U),fi(U,p,.9,2.7),W=U.getObjectByName("INK_Windmill_Rotor"),o.add(U));let K=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([D,le],ne)=>{let $=Fe(e.carouselWindmill,"INK_Market_LanternPole",!1);$&&($.position.set(D,0,le),$.rotation.y=D<0?.32:Math.PI-.32,$.visible=!1,g($),fi($,p,1.35,3.2),u.marketRoot.add($),K.push({obj:$,delay:ne*.06}))});let q=new De;q.visible=!1;let re=Fe(e.train,"INK_Train_Engine",!1),Z=[],ge=[];if(re){q.add(re),fi(re,p,.9,2.8);for(let ne=0;ne<6;ne++){let $=re.getObjectByName(`INK_Train_Wheel_${ne}`);$&&Z.push($)}let D=re.getObjectByName("INK_Train_Rod_L"),le=re.getObjectByName("INK_Train_Rod_R");D&&ge.push(D),le&&ge.push(le)}let P=new De;P.visible=!1;let C=Fe(e.train,"INK_Train_Tender",!1);C&&(P.add(C),fi(C,p,1.3,3.1));let F=["INK_Train_Coach_0","INK_Train_Coach_1"].map(D=>{let le=new De;le.visible=!1;let ne=Fe(e.train,D,!1);return ne&&(le.add(ne),fi(ne,p,.9,2.7)),le}),j=[{obj:q,offset:0},{obj:P,offset:.96},{obj:F[0],offset:2.02},{obj:F[1],offset:3.3}];j.forEach(D=>{g(D.obj),a.add(D.obj)});let ie=f.getLength(),ye=[{name:"INK_SkyLantern_0",pos:[-4.9,5.2,-3.6],scale:.72,delay:0,amp:.24,freq:.82,phase:.6},{name:"INK_SkyLantern_1",pos:[-2.6,5.9,-4.1],scale:.8,delay:.14,amp:.22,freq:.9,phase:2.4},{name:"INK_SkyLantern_2",pos:[4,5.8,-3.4],scale:.68,delay:.24,amp:.2,freq:.78,phase:4.1}],J=[];ye.forEach(D=>{let le=Fe(e.carouselWindmill,D.name,!1);le&&(le.position.set(D.pos[0],D.pos[1],D.pos[2]),le.scale.setScalar(D.scale),le.visible=!1,g(le),fi(le,p,1.45,3.2),y(le,0,.28,0,1.35,16755285,.34),l.add(le),J.push({obj:le,...D}))});let fe=Yp(l,_,g);return{available:!0,setPrewarmVisible(D){b&&(b.visible=D),M&&(M.visible=D),S&&(S.visible=D),E&&(E.visible=D),v.grp.visible=D,R.forEach(le=>le.obj.visible=D),K.forEach(le=>le.obj.visible=D),U&&(U.visible=D),j.forEach(le=>le.obj.visible=D),J.forEach(le=>le.obj.visible=D),fe.skyRoot.visible=D},update(D){let{progress:le,dt:ne,elapsed:$,nightFactor:me,speedFactor:we,openAngleDeg:Ie,explodedAmt:I,trainProgress:B,windmillAngle:pe}=D,_e=Br(le),Se=Ie>=166,ae=Ie>20,be=le>.002,de=zo(_e.core),Q=be&&ae&&_e.core>.01;if(b&&(b.visible=Q,b.scale.set(Ae(.92,1,de),Math.max(.01,de),Ae(.92,1,de))),M&&(M.visible=Q,M.scale.set(Ae(.92,1,de),Math.max(.01,de),Ae(.92,1,de))),S&&(S.visible=Q,S.scale.set(Ae(.86,1,de),Math.max(.01,de),Ae(.86,1,de))),E){let Me=zo(_e.topper);E.visible=be&&ae&&_e.topper>.01,E.scale.setScalar(Math.max(.01,Me*1.06)),E.position.y=Ae(3.75,4.02,Me)}if(v.grp.visible=be&&ae&&_e.pond>.01,v.grp.visible){let Me=.84+Math.sin($*1.8)*.16;v.ringMat.opacity=_e.pond*.72*Me,v.koiBodyMat.opacity=_e.pond*.88,v.koiFinMat.opacity=_e.pond*.82;for(let se of v.koiList){let G=$*se.speed+se.phase,ce=Math.cos(G)*se.rx,he=Math.sin(G)*se.rz,Ee=-Math.sin(G)*se.rx*se.speed,He=Math.cos(G)*se.rz*se.speed;se.fish.position.set(ce,.004,he),se.fish.rotation.y=Math.atan2(Ee,He),se.tail.rotation.y=Math.sin($*6.5+se.phase)*.28}}if(R.forEach(Me=>{let se=Ve((_e.buildings-Me.delay)/Math.max(.08,1-Me.delay),0,1),G=zo(se);Me.obj.visible=be&&ae&&se>.01,Me.obj.visible&&(Me.mode==="scaleY"?Me.obj.scale.set(Me.baseScale,Math.max(.01,Me.baseScale*G),Me.baseScale):Me.obj.scale.setScalar(Math.max(.01,Me.baseScale*G)))}),V?.visible){let Me=Math.sin($*1.9)*.14;Y&&(Y.rotation.z=Me),X&&(X.rotation.z=-Me)}if(K.forEach(Me=>{let se=Ve((_e.market-Me.delay)/Math.max(.1,1-Me.delay),0,1),G=zo(se);Me.obj.visible=be&&ae&&se>.02,Me.obj.visible&&Me.obj.scale.set(1,Math.max(.01,G),1)}),U){let Me=Ve((_e.buildings-.12)/.88,0,1);U.visible=be&&ae&&Me>.02,U.scale.setScalar(.76*Math.max(.01,zo(Me))),W&&(W.rotation.z=-pe)}let xe=be&&_e.trainInk>.015;j.forEach(Me=>{let se=((B-Me.offset/ie)%1+1)%1,G=f.getPointAt(se),ce=f.getTangentAt(se),he=Se?I>.05?G.x<0?r:a:l:G.x<0?r:a;Me.obj.parent!==he&&he.add(Me.obj);let Ee=!Se&&Math.abs(G.x)<.98;Me.obj.visible=Ie>35&&!Ee&&xe,Me.obj.scale.setScalar(1.22*Math.max(.01,_e.trainInk));let He=he===l?G.y+.02+I*m[4].offsetY:G.y+.02;Me.obj.position.set(G.x,He,G.z),Me.obj.rotation.set(0,Math.atan2(ce.x,ce.z),0)});let ue=$*5.2*we;Z.forEach(Me=>Me.rotation.x=ue),ge.forEach(Me=>{Me.position.y=.14+Math.sin(ue)*.04,Me.position.z=.02+Math.cos(ue)*.045});let Pe=be&&Ie>90&&_e.aerial>.01;J.forEach(Me=>{let se=Ve((_e.aerial-Me.delay)/Math.max(.15,1-Me.delay),0,1),G=zo(se);Me.obj.visible=Pe&&se>.02,Me.obj.visible&&(Me.obj.scale.setScalar(Math.max(.01,Me.scale*G)),Me.obj.position.set(Me.pos[0]+Math.sin($*.4+Me.phase)*.32,Ae(Me.pos[1]-1.5,Me.pos[1],G)+Math.sin($*Me.freq+Me.phase)*Me.amp+I*1.4,Me.pos[2]+Math.cos($*.35+Me.phase)*.24),Me.obj.rotation.y=$*.14+Me.phase)});let Ce=Math.max(.2,we);x.forEach(Me=>{Me.obj.rotation[Me.axis]+=ne*Me.speed*Ce}),w.forEach((Me,se)=>{Me.mat.opacity=_e.topper*Me.baseOp*(.84+Math.sin($*2.5+se*1.4)*.16)});let Ue=D.skyOpacity!==void 0?D.skyOpacity:_e.sky,Ne=Ie>90&&Ue>.01;fe.update(Ne,Ue,$,me);let ke=Ve(le*1.2,0,1);p.forEach(Me=>{Me.mat.emissiveIntensity=Ae(Me.day,Me.night,me)*Math.max(.2,ke)})}}}function cx(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Gu({radius:s,segs:e,baseY:t,heightFn:n,snowBias:i=.52}){let o=[],r=[],a=[],l=[];for(let u=0;u<=e;u++){let d=u/e*Math.PI*2,f=n(d),m=Math.sin(d),_=-Math.cos(d),g=(u%2===0?1:-1)*.45+Math.sin(d*11)*.35;a.push([m*(s+1.8),t,_*(s+1.8),0]),l.push([m*(s+g),t+f,_*(s+g),1])}let c=(u,d,f,m,_,g)=>{o.push(u[0],u[1],u[2],d[0],d[1],d[2],f[0],f[1],f[2]),r.push(m[0],m[1],m[2],_[0],_[1],_[2],g[0],g[1],g[2])};for(let u=0;u<e;u++){let d=a[u],f=a[u+1],m=l[u],_=l[u+1],g=.5+.5*Math.sin(u*2.1),p=[0,i,g],x=[1,i,g];c(d,_,m,p,x,x),c(d,f,_,p,p,x)}let h=new qe;return h.setAttribute("position",new Ze(o,3)),h.setAttribute("color",new Ze(r,3)),h.computeVertexNormals(),h}function hx(s,e){let t=u=>1-Math.abs(Math.sin(u)),n=u=>{let d=.36+.64*Math.min(1,Math.pow(Math.abs(Math.sin(u)),.85)*1.35);return(2.2+2.2*Math.pow(t(u*3+.55),1.95)+1.25*Math.pow(t(u*7-.7),2.1)+.55*Math.pow(t(u*13+1),2.2))*d},i=u=>{let d=.42+.58*Math.min(1,Math.abs(Math.sin(u))*1.25);return(1.65+1.55*Math.pow(t(u*4+1.5),2)+.85*Math.pow(t(u*9+.35),2.1)+.32*Math.cos(u*17))*d},o=u=>1.15+1.05*Math.pow(t(u*5-.35),2.05)+.48*Math.pow(t(u*11+.85),2.1),r=[Gu({radius:34.8,segs:156,baseY:-5.8,heightFn:n,snowBias:.48}),Gu({radius:31.6,segs:144,baseY:-5.8,heightFn:i,snowBias:.55}),Gu({radius:28.8,segs:132,baseY:-5.8,heightFn:o,snowBias:.62})],a=fn(r,!1);r.forEach(u=>u.dispose());let l={uOpacity:{value:0},uNight:{value:.8},uTime:{value:0}},c=new ft({uniforms:l,side:rt,transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
      attribute vec3 color;
      varying vec3 vMeta;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vMeta = color;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform float uNight;
      uniform float uTime;
      varying vec3 vMeta;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;

      void main() {
        float hNorm = vMeta.x;
        float snowBias = vMeta.y;
        float texNoise = vMeta.z;

        // \u9510\u5229\u591A\u9762\u6781\u5730\u659C\u5149\uFF1A\u9633\u9762\u971C\u767D\u51B0\u96EA\uFF0C\u9634\u9762\u6DF1\u9083\u5317\u6781\u84DD\u5CA9\uFF08\u7EBF\u6027\u7A7A\u95F4\u914D\u8272\uFF0C\u907F\u514D gamma \u63D0\u4EAE\u53D1\u7070\uFF09
        vec3 sunDir = normalize(vec3(-0.68, 0.52, 0.52));
        float lit = clamp(dot(normalize(vNormalW), sunDir) * 0.5 + 0.5, 0.0, 1.0);
        float snowMask = smoothstep(snowBias - 0.18, snowBias + 0.14, hNorm + (lit - 0.50) * 0.55 + (texNoise - 0.5) * 0.12);

        vec3 dayRock = vec3(0.075, 0.135, 0.225);
        vec3 daySnow = vec3(0.68, 0.80, 0.92);
        vec3 nightRock = vec3(0.012, 0.030, 0.062);
        vec3 nightSnow = vec3(0.24, 0.40, 0.56);

        vec3 rockCol = mix(dayRock, nightRock, uNight) * (0.52 + 0.68 * lit);
        vec3 snowCol = mix(daySnow, nightSnow, uNight) * (0.64 + 0.48 * lit);
        vec3 col = mix(rockCol, snowCol, snowMask);

        // \u5C71\u810A\u51B7\u7FE0/\u51B0\u9752\u6781\u5149\u6F2B\u53CD\u5C04\u9AD8\u5149
        float angle = atan(vWorldPos.x, -vWorldPos.z);
        float aurWave = 0.5 + 0.5 * sin(angle * 3.0 + uTime * 0.35);
        vec3 aurTint = mix(vec3(0.08, 0.72, 0.46), vec3(0.14, 0.56, 0.86), aurWave);
        col += aurTint * smoothstep(0.40, 1.0, hNorm) * snowMask * (0.05 + 0.24 * uNight);

        // \u5C71\u811A\u51B7\u84DD\u5CE1\u6E7E\u51B0\u96FE\u81EA\u7136\u8854\u63A5\u4E66\u684C\u8FB9\u7F18
        float mist = smoothstep(-5.6, -2.4, vWorldPos.y);
        vec3 valleyFog = mix(vec3(0.32, 0.48, 0.64), vec3(0.018, 0.048, 0.095), uNight);
        col = mix(valleyFog, col, clamp(mist * 0.88 + 0.12, 0.0, 1.0));

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `}),h=new H(a,c);return h.name="aurora-fjord-mountains-360",h.renderOrder=-6,e(h),s.add(h),{mtUniforms:l}}function qp(s,e,t){let n=new De;n.name="aurora-sky-360",n.visible=!1,t(n),s.add(n);let i={uOpacity:{value:0},uNight:{value:.8},uTime:{value:0}},o=new ft({uniforms:i,side:Lt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform float uNight;
      uniform float uTime;
      varying vec3 vDir;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      /** \u8BA1\u7B97\u5355\u5C42\u5782\u76F4\u98D8\u5E26\u6781\u5149\u5E18\u5E55\u5F3A\u5EA6\uFF08\u7CBE\u51C6\u6821\u51C6\u5728\u4FEF\u89C6\u4E0E\u5E73\u89C6\u5747\u53EF\u9971\u89C8\u7684 elev \u2208 [-0.14, +0.34]\uFF09 */
      float auroraCurtain(float az, float elev, float t, float freq, float phase, float baseY, float heightSpan) {
        // \u4E1D\u5E26\u6C34\u5E73\u873F\u8712\u66F2\u7EBF
        float wave =
          sin(az * freq + t * 0.22 + phase) * 0.028 +
          sin(az * (freq * 2.2) - t * 0.15 + phase * 1.4) * 0.014 +
          cos(az * (freq * 0.5) + t * 0.10) * 0.018;
        float yRel = (elev - (baseY + wave)) / heightSpan;
        // \u5E95\u90E8\u9510\u5229\u6E05\u4EAE\u4E1D\u5E26\u7F18 + \u5411\u4E0A\u4FEE\u957F\u67D4\u548C\u8870\u51CF
        float vert = smoothstep(0.0, 0.15, yRel) * exp(-max(yRel - 0.12, 0.0) * 2.15);
        // \u7EC6\u817B\u5782\u76F4\u6781\u5149\u5149\u67F1\u4E1D\u7F15
        float rayCoord = az * (freq * 11.0) + sin(az * 4.0 + t * 0.18) * 2.4;
        float rays =
          0.54 +
          0.30 * sin(rayCoord + t * 0.62) +
          0.18 * sin(rayCoord * 2.1 - t * 0.88 + phase);
        // \u5BBD\u5E45\u56E2\u5757\u660E\u6697\u53D8\u5316\uFF0C\u8BA9\u6B63\u9762\u5DE6\u53F3\u4E0E\u4E2D\u592E\u5F62\u6210\u9519\u843D\u6709\u81F4\u7684 3~4 \u9053\u6781\u5149\u4E3B\u5E55
        float cluster = 0.28 + 0.72 * smoothstep(0.14, 0.84, 0.5 + 0.5 * sin(az * (freq * 1.15) - t * 0.12 + phase));
        return vert * clamp(rays, 0.16, 1.18) * cluster;
      }

      void main() {
        vec3 d = normalize(vDir);
        float elev = d.y;
        float az = atan(d.x, -d.z);

        // \u7EBF\u6027\u5149\u7167\u7A7A\u95F4\u7CBE\u786E\u914D\u8272\uFF1A\u767D\u663C\u6E05\u900F\u51B0\u5DDD\u851A\u84DD\uFF0C\u96EA\u591C\u6DF1\u9083\u5317\u6781\u975B\u84DD\uFF08\u675C\u7EDD gamma \u540E\u53D1\u7070\uFF09
        vec3 dayHor = vec3(0.28, 0.46, 0.66);
        vec3 dayZen = vec3(0.055, 0.155, 0.32);
        vec3 nightHor = vec3(0.016, 0.050, 0.105);
        vec3 nightZen = vec3(0.003, 0.011, 0.032);

        float grad = smoothstep(-0.18, 0.22, elev);
        vec3 skyDay = mix(dayHor, dayZen, grad);
        vec3 skyNight = mix(nightHor, nightZen, grad);
        vec3 col = mix(skyDay, skyNight, uNight);

        // \u4E09\u5C42\u9519\u843D\u52A8\u6001\u6781\u5149\u5E18\u5E55\uFF08\u5728\u9ED8\u8BA4 25\xB0 \u4FEF\u89C6\u7A97\u53E3 elev \u2208 [-0.14, +0.09] \u5185\u76F4\u51FB\u6838\u5FC3\u4E3B\u5E55\uFF0C\u540C\u65F6\u5411\u4E0A\u5EF6\u4F38\u81F3 +0.34\uFF09
        float c1 = auroraCurtain(az, elev, uTime, 2.5, 0.45, -0.075, 0.165);
        float c2 = auroraCurtain(az, elev, uTime * 1.12, 3.5, 2.35, -0.045, 0.195);
        float c3 = auroraCurtain(az, elev, uTime * 0.86, 2.0, 4.15, -0.015, 0.240);

        // 1:1 \u590D\u523B aurora_master_ref.jpg\uFF1A\u5E95\u7F18\u4EAE\u7FE1\u7FE0\u7EFF + \u4E2D\u6BB5\u6781\u5149\u9752 + \u4E0A\u7F18\u68A6\u5E7B\u7D2B\u7F57\u5170/\u73AB\u7D2B
        vec3 emerald = vec3(0.06, 0.92, 0.46);
        vec3 arcticCyan = vec3(0.08, 0.74, 0.96);
        vec3 violet = vec3(0.46, 0.16, 0.88);
        vec3 magentaGlow = vec3(0.68, 0.20, 0.76);

        float topBlend = smoothstep(-0.04, 0.085, elev);
        vec3 aurCol =
          c1 * mix(emerald, arcticCyan, topBlend * 0.48) * 0.95 +
          c2 * mix(arcticCyan, violet, topBlend * 0.82) * 0.82 +
          c3 * mix(emerald * 0.55, magentaGlow, topBlend * 0.92) * 0.68;

        // \u4E66\u684C\u540E\u7F18\u4E4B\u4E0A\u5E73\u6ED1\u7EFD\u653E\uFF1A\u767D\u663C\u5448\u68A6\u5E7B\u6D45\u6781\u5149\u4E1D\u5E26\uFF0C\u96EA\u591C\u5219\u7EDA\u70C2\u593A\u76EE
        float aurStrength = mix(0.42, 1.38, uNight) * smoothstep(-0.15, -0.06, elev);
        col += aurCol * aurStrength;

        // \u7480\u74A8\u5317\u6781\u661F\u91CE\uFF08\u6297\u952F\u9F7F\u7EC6\u817B\u5706\u5F62\u661F\u8292\uFF0C\u96F6\u50CF\u7D20\u65B9\u5757\u611F\uFF09
        float starVis = smoothstep(-0.12, 0.01, elev) * mix(0.24, 1.0, uNight);
        vec3 sPosA = d * 175.0;
        vec3 cellA = floor(sPosA);
        vec3 fracA = fract(sPosA) - 0.5;
        float rA = hash31(cellA);
        if (rA > 0.986) {
          float dotA = smoothstep(0.22, 0.03, length(fracA));
          float tw = 0.65 + 0.35 * sin(uTime * 2.2 + rA * 100.0);
          col += vec3(0.84, 0.94, 1.0) * dotA * tw * 1.45 * starVis;
        }
        vec3 sPosB = d * 105.0 + 17.3;
        vec3 cellB = floor(sPosB);
        vec3 fracB = fract(sPosB) - 0.5;
        float rB = hash31(cellB);
        if (rB > 0.993) {
          float dotB = smoothstep(0.18, 0.02, length(fracB));
          float tw = 0.72 + 0.28 * cos(uTime * 1.6 + rB * 80.0);
          col += vec3(0.96, 0.99, 1.0) * dotB * tw * 1.85 * starVis;
        }

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `}),r=new H(new Je(42,48,28),o);r.name="aurora-sky-dome",r.renderOrder=-10,t(r),n.add(r);let{mtUniforms:a}=hx(n,t),l=cx(20261224),c=140,h=new Float32Array(c*3),u=new Float32Array(c),d=new Float32Array(c);for(let g=0;g<c;g++){let p=l()*Math.PI*2,x=11.5+l()*16.5,w=.4+l()*9.5;h[g*3]=Math.cos(p)*x,h[g*3+1]=w,h[g*3+2]=Math.sin(p)*x,d[g]=w,u[g]=l()*Math.PI*2}let f=new qe;f.setAttribute("position",new Qe(h,3));let m=new Ot({color:14350591,map:e||void 0,size:.3,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),_=new Ct(f,m);return _.name="aurora-ice-sparkles",t(_),n.add(_),{root:n,update(g,p,x,w){let y=Math.max(0,Math.min(1,p));if(n.visible=g&&y>.01,!n.visible)return;let b=Math.min(1,Math.max(w,.32));i.uOpacity.value=y,i.uNight.value=b,i.uTime.value=x,a.uOpacity.value=y,a.uNight.value=b,a.uTime.value=x,m.opacity=y*(.35+.45*b);let M=f.attributes.position.array;for(let T=0;T<c;T++)M[T*3+1]=d[T]+Math.sin(x*.55+u[T])*.42;f.attributes.position.needsUpdate=!0}}}function qi(s,e,t=.85,n=3){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("StarGlow")||a.includes("Bulb")||a.includes("CyanGlow")){i.add(r.uuid);let l=a.includes("StarGlow")||a.includes("Bulb"),c=a.includes("CyanGlow");e.push({mat:r,day:l?1.55:c?1.15:t,night:l?3.5:c?2.6:n})}})}function Go(s){let e=Ve(s,0,1);return 1-Math.pow(1-e,3)}function ux({cottagesResult:s,carouselResult:e,marketResult:t,leftTerrain:n,leftKinetic:i,matLibMaterials:o}){let r=[],a=new Set,l=(M,T)=>{if(!M||!M.isMeshStandardMaterial||a.has(M.uuid))return;let S=M.name||"",v=(M.emissive?M.emissive.r+M.emissive.g+M.emissive.b:0)>.25&&(M.emissiveIntensity||0)>.35;/WindowGlow|Bulb|Flame|Filament|Glow|AUR_|SP_|ZOD_|CND_|INK_|ContactShadow/i.test(S)||T!=="pondIce"&&T!=="silverMetal"&&v||(a.add(M.uuid),r.push({mat:M,kind:T,mapStripped:!1,orig:{color:M.color?M.color.clone():new ee(16777215),emissive:M.emissive?M.emissive.clone():new ee(0),emissiveIntensity:M.emissiveIntensity||0,roughness:M.roughness??.85,metalness:M.metalness??0,opacity:M.opacity??1,transparent:!!M.transparent,depthWrite:M.depthWrite!==!1,envMapIntensity:M.envMapIntensity??1,map:M.map||null,bumpMap:M.bumpMap||null}}))},c=(M,T)=>{M&&M.traverse(S=>{if(!S.isMesh||!S.material)return;let E=Array.isArray(S.material)?S.material:[S.material];for(let v of E){let R=v.name||"";/IcePond/i.test(R)?l(v,"pondIce"):/Snow|Cotton/i.test(R)?l(v,"frostSnow"):/Gold|Brass|Copper|Metal/i.test(R)?l(v,"silverMetal"):l(v,T)}})};for(let M of s?.cottageNodes||[]){let T=M.root.getObjectByName("Cottage_Root")||M.root;c(T,"iceBuilding")}let h=e?.root?.getObjectByName("Carousel_Root")||e?.root;c(h,"iceBuilding"),t?.marketRoot&&t.marketRoot.children.forEach(M=>{M.name&&M.name.startsWith("market-stall-")?c(M,"iceMarket"):M.name&&M.name.startsWith("Market_Villager")&&c(M,"iceFigure")}),n&&n.traverse(M=>{M.userData?.clipEntity==="pond-base"&&c(M,"iceBuilding")}),i&&i.children.forEach(M=>{M.userData?.clipEntity&&M.userData.clipEntity.startsWith("skater-")&&c(M,"iceFigure")}),o&&(l(o.feltGreen,"icePine"),l(o.feltGreenLight,"icePine"),l(o.barkDark,"silverTimber"),l(o.bookSpineGold,"silverMetal"),l(o.goldFoil,"silverMetal"),l(o.brass,"silverMetal"),l(o.awningRed,"iceMarket"),l(o.awningGreen,"iceMarket"),l(o.awningTri,"iceMarket"),l(o.cottageWood,"iceBuilding"),l(o.tudorWall,"iceBuilding"),l(o.shingleRoof,"iceBuilding"),l(o.woodClapboard,"iceBuilding"),l(o.stonePlinth,"iceBuilding"),l(o.brick,"iceBuilding"));let u=new ee(13430015),d=new ee(6208754),f=new ee(12904700),m=new ee(6076140),_=new ee(13824255),g=new ee(15792383),p=new ee(14214900),x=new ee(8165040),w=new ee(9495807),y=new ee(3978988),b=-1;return{update(M){let T=Ve(M,0,1);if(Math.abs(T-b)<1e-4)return;b=T;let S=T>.68,E=T>.02;for(let v of r){let{mat:R,kind:N,orig:L}=v;if(!E){R.color.copy(L.color),R.emissive.copy(L.emissive),R.emissiveIntensity=L.emissiveIntensity,R.roughness=L.roughness,R.metalness=L.metalness,R.opacity=L.opacity,R.transparent!==L.transparent&&(R.transparent=L.transparent,R.needsUpdate=!0),R.depthWrite=L.depthWrite,R.envMapIntensity=L.envMapIntensity,v.mapStripped&&(R.map=L.map,R.bumpMap=L.bumpMap,v.mapStripped=!1,R.needsUpdate=!0);continue}if(N==="iceBuilding"||N==="iceMarket"||N==="iceFigure"||N==="icePine"){let A=N==="icePine"?f:N==="iceFigure"?_:u,k=N==="icePine"?m:d,V=N==="iceBuilding"?.54:N==="icePine"?.56:N==="iceFigure"?.62:.58;R.color.copy(L.color).lerp(A,T),R.emissive.copy(L.emissive).lerp(k,T),R.emissiveIntensity=Ae(L.emissiveIntensity,N==="iceBuilding"?.24:.2,T),R.roughness=Ae(L.roughness,.06,T),R.metalness=Ae(L.metalness,.22,T),R.envMapIntensity=Ae(L.envMapIntensity,2.95,T),R.opacity=Ae(L.opacity,V,T),R.transparent||(R.transparent=!0,R.needsUpdate=!0),R.depthWrite=L.depthWrite,S!==v.mapStripped&&(R.map=S?null:L.map,R.bumpMap=S?null:L.bumpMap,v.mapStripped=S,R.needsUpdate=!0)}else N==="frostSnow"?(R.color.copy(L.color).lerp(g,T),R.emissive.copy(L.emissive).lerp(d,T*.25),R.emissiveIntensity=Ae(L.emissiveIntensity,.08,T),R.roughness=Ae(L.roughness,.3,T),R.opacity=Ae(L.opacity,.88,T),R.transparent||(R.transparent=!0,R.needsUpdate=!0)):N==="pondIce"?(R.color.copy(L.color).lerp(w,T),R.emissive.copy(L.emissive).lerp(y,T),R.emissiveIntensity=Ae(L.emissiveIntensity,.58,T),R.roughness=Ae(L.roughness,.14,T),R.metalness=Ae(L.metalness,.1,T),R.envMapIntensity=Ae(L.envMapIntensity,1.85,T)):N==="silverMetal"?(R.color.copy(L.color).lerp(p,T),R.emissive.copy(L.emissive).lerp(d,T*.12),R.emissiveIntensity=Ae(L.emissiveIntensity,.05,T),R.roughness=Ae(L.roughness,.2,T),R.metalness=Ae(L.metalness,.9,T),R.envMapIntensity=Ae(L.envMapIntensity,2.5,T)):N==="silverTimber"&&(R.color.copy(L.color).lerp(x,T),R.roughness=Ae(L.roughness,.28,T),R.metalness=Ae(L.metalness,.72,T),R.envMapIntensity=Ae(L.envMapIntensity,2.1,T))}}}}function dx(s,e){let t=new De;t.name="aurora-pond-shimmer",t.position.set(-3.05,.162,2.05),t.visible=!1,e(t);let n=[];for(let a of[.34,.62,.88])for(let c=0;c<36;c++){let h=c/36*Math.PI*2,u=(c+1)/36*Math.PI*2;n.push(Math.cos(h)*a,0,Math.sin(h)*a*.64,Math.cos(u)*a,0,Math.sin(u)*a*.64)}for(let a=0;a<6;a++){let l=a/6*Math.PI*2,c=Math.cos(l),h=Math.sin(l);n.push(0,0,0,c*.78,0,h*.78*.64)}let i=new qe;i.setAttribute("position",new Ze(n,3));let o=new Rt({color:9368319,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),r=new Ht(i,o);return t.add(r),s.add(t),{grp:t,lineMat:o,lines:r}}function $p(s){let{aurAssets:e,leftTerrain:t,rightTerrain:n,leftArch:i,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,matLibMaterials:f,trackCurve:m,EXPLODED_LAYERS:_,glowHaloMap:g,markIgnore:p}=s;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Uo(0)};let x=[],w=[],y=[],b=($,me,we,Ie,I,B,pe=.34)=>{if(!g||!$)return;let _e=new Qt({map:g,color:B,transparent:!0,opacity:0,blending:dt,depthWrite:!1}),Se=new en(_e);Se.position.set(me,we,Ie),Se.scale.set(I,I,1),p(Se),$.add(Se),y.push({mat:_e,baseOp:pe})},M=Fe(e.treeAurora,"AUR_TreePlaza_Left"),T=Fe(e.treeAurora,"AUR_TreePlaza_Right");M&&(M.position.set(0,0,-.35),M.visible=!1,p(M),t.add(M)),T&&(T.position.set(0,0,-.35),T.visible=!1,p(T),n.add(T));let S=c?.treeSpinGroup||c?.treeWrap,E=Fe(e.treeAurora,"AUR_TreeSpiral_Root",!1);E&&S&&(E.visible=!1,p(E),qi(E,x,1.35,3.2),b(E,0,.92,0,1.65,16766340,.24),S.add(E));let v=Fe(e.treeAurora,"AUR_CrystalTopper_Root",!1);if(v&&S){v.position.set(0,4.02,0),v.visible=!1,p(v),qi(v,x,1.65,3.6);let $=v.getObjectByName("AUR_Top_Snowflake"),me=v.getObjectByName("AUR_AuroraOrbit_0");$&&w.push({obj:$,axis:"y",speed:.36}),me&&w.push({obj:me,axis:"y",speed:-.62}),b(v,0,.58,0,1.48,16770204,.38),S.add(v)}let R=Fe(e.carouselWindmill,"AUR_PondArch_Root",!1),N=.56;if(R){let $=new Sn([new z(-1.92,.014,-.18),new z(-2.35,.014,-.12),new z(-2.8,.014,.22),new z(-3.04,.014,.82)]),me=$.getPointAt(.86),we=$.getTangentAt(.86).normalize();R.position.set(me.x,.02,me.z),R.rotation.y=Math.atan2(we.x,we.z),R.scale.setScalar(N),R.visible=!1,p(R),qi(R,x,1.1,2.8),b(R,0,1.78,0,.85,9368319,.24),t.add(R)}let L=dx(t,p),A=[],k=h?.cottageNodes||[],V=["A","B","C","A"];k.forEach(($,me)=>{let we=V[me%V.length],Ie=Fe(e.cottageKit,`AUR_Cottage_Wall_${we}`);if(Ie&&(Ie.visible=!1,p(Ie),qi(Ie,x,1.2,3.1),$.root.add(Ie),A.push({obj:Ie,baseScale:1,delay:me*.06,mode:"scale"})),$.roofLocal){let I=Fe(e.cottageKit,`AUR_Cottage_Roof_${we}`);if(I){I.visible=!1,p(I),qi(I,x,1.1,2.9);let B=I.getObjectByName("AUR_CotB_SnowVane");B&&w.push({obj:B,axis:"y",speed:.72}),$.roofLocal.add(I),A.push({obj:I,baseScale:1,delay:.05+me*.06,mode:"scale"})}}});let Y=Fe(e.carouselWindmill,"AUR_Carousel_Kit");if(Y&&d?.root){Y.visible=!1,p(Y);let $=Y.getObjectByName("AUR_Carousel_RingGear");$&&w.push({obj:$,axis:"y",speed:.24}),d.root.add(Y),A.push({obj:Y,baseScale:1,delay:.06,mode:"scaleY"})}let X=Fe(e.carouselWindmill,"AUR_Carousel_Canopy",!1);if(X&&(d?.deck||d?.root)){X.visible=!1,p(X),qi(X,x,1.25,3.2);let $=X.getObjectByName("AUR_Carousel_Crown");$&&w.push({obj:$,axis:"y",speed:.58}),(d.deck||d.root).add(X),A.push({obj:X,baseScale:1,delay:.1,mode:"scaleY"})}let U=Fe(e.carouselWindmill,"AUR_Windmill_Root",!1),W=null;U&&(U.position.set(6.55,.02,-3.95),U.rotation.y=-.65,U.scale.setScalar(.76),U.visible=!1,p(U),qi(U,x,1.15,3),W=U.getObjectByName("AUR_Windmill_Rotor"),b(U,0,.65,0,1.05,7006975,.28),o.add(U),A.push({obj:U,baseScale:.76,delay:.12,mode:"scale"}));let K=[];(u?.lampPoleCoords||[]).forEach(($,me)=>{let we=Fe(e.carouselWindmill,"AUR_Market_CrystalPole");we&&(we.position.set($.x,0,$.z),we.visible=!1,p(we),qi(we,x,1.45,3.4),b(we,0,.98,0,.56,16769178,.3),o.add(we),K.push({obj:we,delay:me*.06}))});let re=new De;re.name="aurora-train-root",re.visible=!1,p(re),l.add(re);let Z=[{name:"AUR_Train_Engine",offset:0,rotY:0},{name:"AUR_Train_Tender",offset:-.044,rotY:0},{name:"AUR_Train_Coach_0",offset:-.095,rotY:0},{name:"AUR_Train_Coach_1",offset:-.151,rotY:0}],ge=[],P=[],C=null,F=null;Z.forEach(($,me)=>{let we=Fe(e.train,$.name,!1);if(we){if(we.scale.setScalar(1.22),p(we),qi(we,x,1.35,3.2),me===0){for(let Ie=0;Ie<6;Ie++){let I=we.getObjectByName(`AUR_Train_Wheel_${Ie}`);I&&P.push(I)}C=we.getObjectByName("AUR_Train_Rod_L"),F=we.getObjectByName("AUR_Train_Rod_R"),b(we,0,.69,.66,.55,16773304,.32)}re.add(we),ge.push({obj:we,offset:$.offset,rotY:$.rotY})}});let j=qp(l,g,p),ie=ux({cottagesResult:h,carouselResult:d,marketResult:u,leftTerrain:t,leftKinetic:r,matLibMaterials:f}),ye=new z,J=new z,fe=new z,D=0;function le($){M&&(M.visible=$),T&&(T.visible=$),E&&(E.visible=$),v&&(v.visible=$),R&&(R.visible=$),L&&(L.grp.visible=$),re&&(re.visible=$);for(let me of A)me.obj.visible=$;for(let me of K)me.obj.visible=$;j.root.visible=$}function ne({progress:$,dt:me,elapsed:we,nightFactor:Ie,speedFactor:I,openAngleDeg:B,explodedAmt:pe,trainProgress:_e,windmillAngle:Se,skyOpacity:ae}){let be=Uo($),de=B>20,Q=B>=166,xe=Ve(Math.max(Ie,$*.68),0,1);for(let ke of x)ke.mat.emissiveIntensity=Ae(ke.day,ke.night,xe)*Ve($*1.4,0,1);for(let ke of y)ke.mat.opacity=ke.baseOp*Ae(.45,1,xe)*Ve($*1.4,0,1);let ue=Go(be.core);M&&(M.visible=de&&be.core>.01,M.scale.set(1,Math.max(.01,ue),1)),T&&(T.visible=de&&be.core>.01,T.scale.set(1,Math.max(.01,ue),1)),E&&(E.visible=de&&be.core>.01,E.scale.setScalar(Math.max(.01,ue)));let Pe=Go(be.topper);v&&(v.visible=de&&be.topper>.01,v.scale.setScalar(Math.max(.01,Pe)));let Ce=Go(be.pond);R&&(R.visible=de&&be.pond>.01,R.scale.setScalar(N*Math.max(.01,Ce))),L&&(L.grp.visible=de&&be.pond>.02,L.lineMat.opacity=be.pond*Ae(.32,.62,xe),L.lines.rotation.y=we*.08);for(let ke of A){let Me=Ve((be.buildings-ke.delay)/Math.max(.1,1-ke.delay),0,1),se=Go(Me);ke.obj.visible=de&&Me>.01,ke.obj.visible&&(ke.mode==="scaleY"?ke.obj.scale.set(ke.baseScale,ke.baseScale*Math.max(.01,se),ke.baseScale):ke.obj.scale.setScalar(ke.baseScale*Math.max(.01,se)))}W&&(W.rotation.z=-Se);for(let ke of K){let Me=Ve((be.market-ke.delay)/Math.max(.1,1-ke.delay),0,1),se=Go(Me);ke.obj.visible=de&&Me>.01,ke.obj.scale.set(1,Math.max(.01,se),1)}for(let ke of w)ke.axis==="y"?ke.obj.rotation.y+=me*ke.speed:ke.axis==="z"&&(ke.obj.rotation.z+=me*ke.speed);let Ue=de&&be.trainAurora>.01;if(re.visible=Ue,Ue&&m){D+=me*3.8*I;for(let se of P)se.rotation.x=D;C&&(C.position.y=.14+Math.sin(D)*.032,C.position.z=.02+Math.cos(D)*.032),F&&(F.position.y=.14-Math.sin(D)*.032,F.position.z=.02-Math.cos(D)*.032);let ke=pe*_[4].offsetY,Me=1.22*Go(be.trainAurora);for(let se of ge){let G=((_e+se.offset)%1+1)%1;m.getPointAt(G,ye),m.getTangentAt(G,J);let ce=Q?re:ye.x<0?r:a;se.obj.parent!==ce&&ce.add(se.obj),se.obj.position.set(ye.x,(Q?ke:0)+.04,ye.z),fe.set(ye.x+J.x,se.obj.position.y,ye.z+J.z),se.obj.lookAt(fe),se.obj.rotation.y+=se.rotY,se.obj.scale.setScalar(Math.max(.01,Me))}}ie.update(be.buildings);let Ne=ae!==void 0?ae:be.sky;j.update(B>90&&Ne>.01,Ne,we,Ie)}return{available:!0,setPrewarmVisible:le,update:ne,getMorphWaves:Uo}}function Al(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function fx(s,e,t){let n=s.index?s.toNonIndexed():s.clone();n.applyMatrix4(e),n.attributes.normal||n.computeVertexNormals();let i=n.attributes.position.count,o=new Float32Array(i*3);for(let r=0;r<i;r++)o[r*3]=t[0],o[r*3+1]=t[1],o[r*3+2]=t[2];for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);return n.setAttribute("color",new Qe(o,3)),n}function pi(s,e,t,n){let i=new qe,o=new Float32Array([s[0],s[1],s[2],e[0],e[1],e[2],t[0],t[1],t[2]]);i.setAttribute("position",new Qe(o,3)),i.computeVertexNormals();let r=new Float32Array([n[0],n[1],n[2],n[0],n[1],n[2],n[0],n[1],n[2]]);return i.setAttribute("color",new Qe(r,3)),i}function Rl(s,e,t,n,i){let o=new qe,r=new Float32Array([s[0],s[1],s[2],e[0],e[1],e[2],t[0],t[1],t[2],s[0],s[1],s[2],t[0],t[1],t[2],n[0],n[1],n[2]]);o.setAttribute("position",new Qe(r,3)),o.computeVertexNormals();let a=new Float32Array(18);for(let l=0;l<6;l++)a[l*3]=i[0],a[l*3+1]=i[1],a[l*3+2]=i[2];return o.setAttribute("color",new Qe(a,3)),o}function px(){if(typeof document>"u")return null;let s=512,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n-10,i,35,n,i,245);o.addColorStop(0,"rgba(255,244,200,0.48)"),o.addColorStop(.45,"rgba(255,228,162,0.16)"),o.addColorStop(1,"rgba(255,220,150,0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=document.createElement("canvas");r.width=r.height=s;let a=r.getContext("2d"),l=a.createLinearGradient(n-120,i-120,n+110,i+120);l.addColorStop(0,"#fff9e2"),l.addColorStop(.55,"#fce4a6"),l.addColorStop(1,"#edd086"),a.fillStyle=l,a.beginPath(),a.arc(n,i,134,0,Math.PI*2),a.fill(),a.globalCompositeOperation="destination-out",a.beginPath(),a.arc(n+58,i-34,118,0,Math.PI*2),a.fill(),t.save(),t.shadowColor="rgba(18, 28, 48, 0.42)",t.shadowBlur=14,t.shadowOffsetX=6,t.shadowOffsetY=9,t.drawImage(r,0,0),t.restore();let c=new qt(e);return c.colorSpace=gt,c.anisotropy=4,c}function Kp(s=0){if(typeof document>"u")return null;let e=512,t=256,n=document.createElement("canvas");n.width=e,n.height=t;let i=n.getContext("2d"),o=(l,c,h)=>{i.beginPath();let u=c+52*h,d=s===0?[[-145,24,46],[-82,-2,62],[6,-24,78],[92,2,58],[150,26,42]]:[[-130,26,44],[-54,-14,68],[38,-8,64],[118,22,46]];i.moveTo(l+d[0][0]-d[0][2]*.78,u);for(let[m,_,g]of d)i.arc(l+m*h,c+_*h,g*h,Math.PI,0,!1);let f=d[d.length-1];i.lineTo(l+f[0]*h+f[2]*h*.85,u),i.closePath()};i.save(),i.shadowColor="rgba(10, 20, 38, 0.40)",i.shadowBlur=16,i.shadowOffsetX=4,i.shadowOffsetY=12,o(e*.5+14,t*.54-6,.96),i.fillStyle="#c8d2de",i.fill(),i.restore(),i.save(),i.shadowColor="rgba(14, 24, 42, 0.32)",i.shadowBlur=10,i.shadowOffsetX=2,i.shadowOffsetY=8,o(e*.5-6,t*.56,.92);let r=i.createLinearGradient(0,t*.25,0,t*.82);r.addColorStop(0,"#f5f6f7"),r.addColorStop(.7,"#ebe7de"),r.addColorStop(1,"#dfcfb8"),i.fillStyle=r,i.fill(),i.restore();let a=new qt(n);return a.colorSpace=gt,a.anisotropy=4,a}function mx(){if(typeof document>"u")return null;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5;t.save(),t.translate(n,i),t.strokeStyle="#f5f7fb",t.fillStyle="#f5f7fb",t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(10, 20, 40, 0.45)",t.shadowBlur=8,t.shadowOffsetX=3,t.shadowOffsetY=5,t.lineWidth=6.5,t.beginPath();for(let r=0;r<6;r++){let a=r/6*Math.PI*2,l=Math.cos(a)*24,c=Math.sin(a)*24;r===0?t.moveTo(l,c):t.lineTo(l,c)}t.closePath(),t.stroke();for(let r=0;r<6;r++){t.save(),t.rotate(r/6*Math.PI*2),t.lineWidth=7.5,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-104),t.stroke(),t.lineWidth=6;for(let[a,l]of[[-46,26],[-74,22]])t.beginPath(),t.moveTo(-l*.72,a-l*.68),t.lineTo(0,a),t.lineTo(l*.72,a-l*.68),t.stroke();t.beginPath(),t.moveTo(0,-114),t.lineTo(7,-102),t.lineTo(0,-90),t.lineTo(-7,-102),t.closePath(),t.fill(),t.restore()}t.restore();let o=new qt(e);return o.colorSpace=gt,o.anisotropy=4,o}function gx(){if(typeof document>"u")return null;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n,i,8,n,i,118);o.addColorStop(0,"rgba(255,228,150,0.42)"),o.addColorStop(1,"rgba(255,210,120,0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=92,a=38,l=[];for(let h=0;h<10;h++){let u=h*Math.PI/5-Math.PI*.5,d=h%2===0?r:a;l.push([n+Math.cos(u)*d,i+Math.sin(u)*d])}for(let h=0;h<10;h++){let u=l[h],d=l[(h+1)%10];t.beginPath(),t.moveTo(n,i),t.lineTo(u[0],u[1]),t.lineTo(d[0],d[1]),t.closePath(),t.fillStyle=h%2===0?"#fde39b":"#d2a24c",t.fill()}let c=new qt(e);return c.colorSpace=gt,c}function yx(){if(typeof document>"u")return null;let s=64,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=t.createRadialGradient(n,n,0,n,n,n*.85);i.addColorStop(0,"rgba(255,254,248,1.0)"),i.addColorStop(.45,"rgba(248,250,255,0.88)"),i.addColorStop(.75,"rgba(230,238,250,0.20)"),i.addColorStop(1,"rgba(230,238,250,0.0)"),t.fillStyle=i,t.fillRect(0,0,s,s);let o=new qt(e);return o.colorSpace=gt,o}function _x(s,e){let t=Al(20261225),n=[],i=[],o=[],r=-12.4,a=E=>E*Math.PI/180,l=(E,v,R,N,L=0)=>{let A=Math.sin(E),k=Math.cos(E);return[A*(v-L)+k*R,N,-k*(v-L)+A*R]},c=(E,v,R,N,L=.44,A=1.15)=>{let k=r,V=l(E,v,0,R,A),Y=l(E,v,-N,k,0),X=l(E,v,N,k,0),U=l(E,v,0,k,A*.45),W=[.64,.75,.85],K=[.46,.59,.72];n.push(pi(Y,U,V,W)),n.push(pi(U,X,V,K));let q=R-(R- -6.8)*L,re=(R-q)/(R-k),Z=N*re,ge=l(E,v,0,R+.03,A+.16),P=l(E,v,-Z,q,.14),C=l(E,v,Z,q,.14),F=l(E,v,0,q-.72,A*.78+.18),j=l(E,v,-Z*.46,q+.42,A*.44+.17),ie=l(E,v,Z*.46,q+.38,A*.44+.17),ye=[.95,.96,.98],J=[.83,.88,.93];n.push(pi(P,j,ge,ye)),n.push(pi(j,F,ge,ye)),n.push(pi(F,ie,ge,J)),n.push(pi(ie,C,ge,J))},h=(E,v,R,N,L,A=!1)=>{let k=A?[.93,.95,.97]:[.27,.47,.45],V=A?[.79,.85,.9]:[.16,.32,.34],Y=[.95,.96,.98],X=[.84,.89,.93],U=[{y0:0,y1:.44,w:L},{y0:.28,y1:.74,w:L*.76},{y0:.56,y1:1,w:L*.52}];for(let W of U){let K=R+W.y0*N,q=R+W.y1*N,re=W.w*.28,Z=l(E,v,0,q,re),ge=l(E,v,-W.w,K,0),P=l(E,v,W.w,K,0),C=l(E,v,0,K-.08,re);if(n.push(pi(ge,C,Z,k)),n.push(pi(C,P,Z,V)),!A){let F=q-(q-K)*.38,j=W.w*.38,ie=l(E,v,0,q+.02,re+.08),ye=l(E,v,-j,F,.06),J=l(E,v,j,F,.06),fe=l(E,v,0,F-.06,re+.09);n.push(pi(ye,fe,ie,Y)),n.push(pi(fe,J,ie,X))}}},u=(E,v,R,N=1)=>{let L=1.85*N,A=1.25*N,k=1.05*N,V=new it(1,1,1),Y=new at,X=new on,U=new z,W=new z,K=(j,ie,ye,J,fe,D,le,ne,$,me=0)=>{let we=l(E,v,ye,J,fe);U.set(we[0],we[1],we[2]),X.setFromEuler(new Tn(0,-E,me,"YXZ")),W.set(D,le,ne),Y.compose(U,X,W),j.push(fx(ie,Y,$))};K(n,V,0,R+A*.5,.25,L,A,k,[.46,.31,.22]);let q=.85*N,re=l(E,v,0,R+A+q,.25+k*.55),Z=l(E,v,-L*.64,R+A-.06,.25+k*.55),ge=l(E,v,L*.64,R+A-.06,.25+k*.55);n.push(pi(Z,ge,re,[.44,.29,.2]));let P=l(E,v,0,R+A+q+.22*N,.25+k*.62),C=l(E,v,-L*.68,R+A+.14*N,.25+k*.62),F=l(E,v,L*.68,R+A+.14*N,.25+k*.62);n.push(Rl(Z,re,P,C,[.95,.96,.98])),n.push(Rl(re,ge,F,P,[.85,.89,.94])),K(n,V,-L*.28,R+A+q*.72,.22,.22*N,.62*N,.22*N,[.56,.43,.36]);for(let j of[-.52*N,0,.52*N])K(i,V,j,R+A*.46,.25+k*.52,.26*N,.32*N,.08,[1,.84,.52]);K(i,V,0,R+A+q*.34,.25+k*.56,.22*N,.24*N,.08,[1,.87,.58]),V.dispose()},d=(E,v,R,N,L)=>{for(let V=0;V<144;V++){let Y=V/144*Math.PI*2,X=(V+1)/144*Math.PI*2,U=v+R(Y),W=v+R(X),K=l(Y,E,0,U,0),q=l(X,E,0,W,0),re=l(Y,E,0,U-1.35,0),Z=l(X,E,0,W-1.35,0),ge=l(Y,E,0,-24,0),P=l(X,E,0,-24,0);o.push(Rl(re,Z,q,K,N)),o.push(Rl(ge,P,Z,re,L))}},f=[{a:a(-36),y:2.05,w:12.2,sf:.46},{a:a(-22),y:.05,w:10.4,sf:.4},{a:a(-9),y:-1.65,w:9.8,sf:.34},{a:a(6),y:-1.75,w:10.2,sf:.34},{a:a(21),y:0,w:10.4,sf:.4},{a:a(35),y:2,w:12.2,sf:.46},{a:a(56),y:1.05,w:11.4,sf:.42},{a:a(76),y:2.1,w:12,sf:.46},{a:a(96),y:.05,w:10.6,sf:.38},{a:a(118),y:1.75,w:11.8,sf:.44},{a:a(140),y:-.15,w:10.4,sf:.38},{a:a(162),y:1.95,w:12,sf:.46},{a:a(182),y:-.25,w:10.6,sf:.36},{a:a(-156),y:1.85,w:11.8,sf:.45},{a:a(-134),y:-.05,w:10.6,sf:.38},{a:a(-110),y:2.05,w:12,sf:.46},{a:a(-88),y:.05,w:10.6,sf:.38},{a:a(-66),y:1.65,w:11.6,sf:.44},{a:a(-50),y:.15,w:10,sf:.4}];for(let E=0;E<f.length;E++){let v=f[E];c(v.a,33.2+E%2*.55,v.y,v.w,v.sf,1.45)}let m=E=>Math.sin(E*4+.5)*.52+Math.cos(E*7-.8)*.28;d(30.2,-4.65,m,[.85,.9,.95],[.68,.76,.84]);let _=[{a:a(-31.5),s:.96},{a:a(28.5),s:.86},{a:a(33.5),s:1},{a:a(72),s:.94},{a:a(108),s:.9},{a:a(148),s:.96},{a:a(-164),s:.92},{a:a(-126),s:.96},{a:a(-82),s:.92}];for(let E of _){let v=-4.65+m(E.a)-.15;u(E.a,29.85,v,E.s)}let g=78;for(let E=0;E<g;E++){let v=E/g*Math.PI*2+(t()-.5)*.04,R=!1;for(let Y of _)if(Math.abs(Math.atan2(Math.sin(v-Y.a),Math.cos(v-Y.a)))<a(3.6)){R=!0;break}if(R)continue;let N=-4.65+m(v)-.28,L=Math.atan2(Math.sin(v),Math.cos(v)),k=Math.abs(L)<a(14)?1.85+t()*.85:2.25+t()*1.45,V=k*(.36+t()*.08);h(v,29.6+(t()-.5)*.5,N,k,V,t()>.72)}let p=E=>Math.cos(E*5-.4)*.46+Math.sin(E*9+1.1)*.22;d(27.6,-6.15,p,[.91,.93,.96],[.76,.81,.87]);let x=[{a:a(-43.5),h:3.6,white:!1},{a:a(-40.5),h:3.1,white:!1},{a:a(-37.8),h:2.5,white:!0},{a:a(-35.2),h:2.9,white:!1},{a:a(36.2),h:2.8,white:!1},{a:a(39),h:3.3,white:!1},{a:a(41.8),h:2.7,white:!0},{a:a(44.6),h:3.5,white:!1}];for(let E=56;E<312;E+=12){let v=a(E);t()>.68||x.push({a:v,h:2.4+t()*1.35,white:t()>.72})}for(let E of x){let v=-6.15+p(E.a)-.25;h(E.a,27.35,v,E.h,E.h*.37,E.white)}let w={uOpacity:{value:1},uNight:{value:1}},y=new ft({uniforms:w,transparent:!0,depthWrite:!0,fog:!1,vertexColors:!0,vertexShader:`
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
    `}),b=new H(fn(n,!1),y);b.name="papercraft-alps-and-pines",b.renderOrder=-6,n.forEach(E=>E.dispose());let M=new H(fn(o,!1),y);M.name="papercraft-snow-ribbons",M.renderOrder=-5,o.forEach(E=>E.dispose());let T=new ct({color:16767358,transparent:!0,opacity:1,fog:!1,toneMapped:!1}),S=new H(fn(i,!1),T);return S.name="papercraft-chalet-windows",S.renderOrder=-4,i.forEach(E=>E.dispose()),e(b),e(M),e(S),s.add(b,M,S),{paperUniforms:w,winMat:T}}function Zp(s,e,t){let n=new De;n.name="papercraft-sky-360",n.visible=!0,t(n),s.add(n);let i={uOpacity:{value:1},uNight:{value:1},uTime:{value:0}},o=new ft({uniforms:i,side:Lt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new H(new Je(42,48,32),o);r.name="papercraft-sky-dome",r.renderOrder=-10,n.add(r);let a=yx(),l=520,c=new Float32Array(l*3),h=Al(202601);for(let A=0;A<l;A++){let k=h()*Math.PI*2,V=-.06+Math.pow(h(),.75)*1.02,Y=Math.sqrt(Math.max(1e-4,1-V*V)),X=39;c[A*3]=Math.sin(k)*Y*X,c[A*3+1]=V*X,c[A*3+2]=-Math.cos(k)*Y*X}let u=new qe;u.setAttribute("position",new Qe(c,3));let d=new Ot({color:16251391,map:a,size:.26,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}),f=new Ct(u,d);f.name="papercraft-sky-dots",f.renderOrder=-9,n.add(f);let m=A=>A*Math.PI/180,_=px(),g=Kp(0),p=Kp(1),x=mx(),w=gx(),y=new Et(1,1),b=[],M=(A,k,V,Y,X,U,W,K={})=>{if(!A)return null;let q=new ct({map:A,transparent:!0,opacity:W,depthWrite:!1,side:rt,fog:!1}),re=new H(y,q);re.position.set(Math.sin(k)*V,Y,-Math.cos(k)*V),re.lookAt(0,Y,0),re.scale.set(X,U,1),re.renderOrder=K.renderOrder??-8,n.add(re);let Z={mesh:re,mat:q,baseOp:W,a0:k,r:V,y:Y,isMoon:!!K.isMoon,isStar:!!K.isStar,spin:K.spin||0,drift:K.drift||0,bobAmp:K.bobAmp||0,phase:K.phase||k*2.1};return b.push(Z),Z};M(_,m(-11.5),35.8,1.95,5.2,5.2,.98,{isMoon:!0,renderOrder:-8});let T=null;if(e){T=new Qt({map:e,color:16772288,transparent:!0,opacity:.26,blending:dt,depthWrite:!1,fog:!1});let A=new en(T);A.position.set(Math.sin(m(-11.5))*36.2,1.95,-Math.cos(m(-11.5))*36.2),A.scale.set(7.2,7.2,1),A.renderOrder=-9,n.add(A)}let S=[{a:m(-22.5),y:2.35,w:6.4,h:3.2,v:0},{a:m(12.5),y:1.05,w:5.2,h:2.6,v:1},{a:m(24.5),y:2.45,w:6.8,h:3.4,v:0},{a:m(50),y:1.65,w:5.8,h:2.9,v:1},{a:m(76),y:2.55,w:6.6,h:3.3,v:0},{a:m(104),y:1.25,w:5.4,h:2.7,v:1},{a:m(132),y:2.35,w:6.4,h:3.2,v:0},{a:m(160),y:1.45,w:5.6,h:2.8,v:1},{a:m(-172),y:2.45,w:6.6,h:3.3,v:0},{a:m(-144),y:1.35,w:5.4,h:2.7,v:1},{a:m(-116),y:2.5,w:6.4,h:3.2,v:0},{a:m(-88),y:1.4,w:5.6,h:2.8,v:1},{a:m(-60),y:2.3,w:6.2,h:3.1,v:0},{a:m(-40),y:1.15,w:4.8,h:2.4,v:1}];for(let A=0;A<S.length;A++){let k=S[A];M(k.v===0?g:p,k.a,35+A%3*.45,k.y,k.w,k.h,.96,{drift:.0022*(A%2===0?1:-1),bobAmp:.09,phase:A*1.3,renderOrder:-8})}let E=[{a:m(-29.5),y:3.1,s:1.55},{a:m(-19.5),y:.75,s:1.1},{a:m(7),y:2.75,s:1.85},{a:m(21.5),y:.78,s:1.05},{a:m(38),y:2.7,s:1.5}],v=Al(202699);for(let A=52;A<322;A+=14)E.push({a:m(A+(v()-.5)*6),y:.65+v()*2.85,s:1.05+v()*.85});for(let A=0;A<E.length;A++){let k=E[A];M(x,k.a,34.6,k.y,k.s,k.s,.92,{spin:(A%2===0?1:-1)*.06,bobAmp:.08,phase:A*.9,renderOrder:-7})}let R=[{a:m(-38),y:1.9,s:.86},{a:m(-17.5),y:2.4,s:.82},{a:m(-7.5),y:2.18,s:.88},{a:m(16.5),y:2.42,s:.84},{a:m(32.5),y:1.85,s:.78}],N=Al(202677);for(let A=48;A<320;A+=13)R.push({a:m(A+(N()-.5)*5),y:1.15+N()*2.35,s:.68+N()*.34});for(let A=0;A<R.length;A++){let k=R[A];M(w,k.a,35.4,k.y,k.s,k.s,.94,{isStar:!0,bobAmp:.06,phase:A*1.7,renderOrder:-7})}let L=_x(n,t);return{skyRoot:n,update(A,k,V,Y=1){let X=A&&k>.01;if(n.visible=X,!X)return;let U=Math.max(0,Math.min(1,k)),W=Math.max(0,Math.min(1,Y));i.uOpacity.value=U,i.uNight.value=W,i.uTime.value=V,L.paperUniforms.uOpacity.value=U,L.paperUniforms.uNight.value=W,L.winMat.opacity=U*(.35+.65*W)*(.94+Math.sin(V*1.8)*.06),d.opacity=U*Math.max(0,(W-.25)/.75)*.82,T&&(T.opacity=U*(.08+.22*W));for(let K=0;K<b.length;K++){let q=b[K],re=q.baseOp*U;(q.isMoon||q.isStar)&&(re*=.28+.72*W),q.mat.opacity=re;let Z=q.a0+Math.sin(V*.16+q.phase)*q.drift*8,ge=q.y+Math.sin(V*.45+q.phase)*q.bobAmp;q.mesh.position.set(Math.sin(Z)*q.r,ge,-Math.cos(Z)*q.r),q.mesh.lookAt(0,ge,0),q.spin!==0&&(q.mesh.rotation.z+=V*q.spin)}}}}var y2=Ho-.34,_2=hi*.5-.34;function Jp(s,e,t,n=null,i=null,o=null,r=null,a=null,l=null){let c=s.materials,h=_l(20261225),u=new De;u.name="left-page-content";let d=new De;d.name="right-page-content";let f=new De;f.name="spine-vfold-content",f.position.set(0,-Vi,0),t.leftPageSurface.add(u),t.rightPageSurface.add(d),t.spineCenterGroup.add(f);let m=new De,_=new De,g=new De;u.add(m,_,g);let p=new De,x=new De,w=new De;d.add(p,x,w);let y=new De;f.add(y);let b=new De;b.name="layer-fx";let M=(Q,xe,ue="solid",Pe=[],Ce=.05)=>(Q.name=xe,Q.userData.clipEntity=xe,Q.userData.clipCategory=ue,Q.userData.clipAllowWith=Pe,Q.userData.clipShrink=Ce,Q),T=Q=>(Q.userData.clipIgnore=!0,Q),S=[],E=(Q,xe)=>{Q.traverse(ue=>{ue.isMesh&&(ue.userData.landmarkId=xe,S.push(ue))})},v=[],R=[],N=[],L=[],A=new Sn([new z(-5.85,.08,1.9),new z(-5.15,.08,4.08),new z(-2.5,.08,4.28),new z(0,.08,4.28),new z(2.5,.08,4.28),new z(5.15,.08,4.08),new z(5.85,.08,1.9),new z(5.75,.08,.25),new z(4.25,.08,-.95),new z(2.72,.08,-2.25),new z(0,.08,-2.75),new z(-2.72,.08,-2.25),new z(-4.25,.08,-.95),new z(-5.75,.08,.25)],!0,"catmullrom",.45);vx(m,p,c,A),Ex(m,p,c,h),n&&n.pond&&n.props?Mp(m,c,n,e,v,N,E,M):xx(m,c,e,v,N,E,M);let k=n&&n.cottage?wp(_,x,c,n,e,v,N,L,E,M,T):np(_,x,c,e,v,N,L,E,M,T),V=n&&n.market?bp(x,c,n,e,v,N,E,M,T):ip(x,c,e,v,N,E,M,T),Y=n&&n.carouselWindmill?Tp(_,c,n,e,E,M,T):sp(_,c,e,E,M,T),X=op(x,c,e,E,M,T);Mx(_,x,c,e,h,M,T),Np(m,p,_,x,c,v,T);let U=rp(y,m,p,c,s.glowHaloMap,e,v,R,N,E,M,T),W=Fe(o?.treeCelestial,"ZOD_TreeGarlands_Root",!0),K=W?.getObjectByName("ZOD_Garlands_Waist")||null;if(W&&U?.treeSpinGroup){T(W);let Q=new Set;W.traverse(xe=>{if(!xe.isMesh||!xe.material)return;(xe.material.name||"").includes("Bulb")&&!Q.has(xe.material.uuid)&&(Q.add(xe.material.uuid),R.push({mat:xe.material,phase:.7}))}),U.treeSpinGroup.add(W)}let q=n&&n.train?Sp(b,g,w,c,n,e,A,v,N,E,M,T,xn):ap(b,g,w,c,e,A,N,E,M,T,xn),re=n&&n.pond?Rp(g,n,E,M):wx(g,c,E,M),Z=bx(b,c,L,q.chimneyAnchor,T),ge=Tx(b,c,T),P=Sx(b,h,s.softDotMap,T);gs(m),gs(p),gs(_),gs(x),X?.root&&gs(X.root,new Set(X.root.children.filter(Q=>Q.type==="Group")));let C=Op({spAssets:i,leftTerrain:m,rightTerrain:p,leftArch:_,rightArch:x,leftKinetic:g,rightKinetic:w,fxRoot:b,treeResult:U,cottagesResult:k,marketResult:V,carouselResult:Y,windmillResult:X,paperTrainResult:q,trackCurve:A,EXPLODED_LAYERS:xn,emissiveWindows:v,localLights:N,glowHaloMap:s.glowHaloMap,markEntity:M,markIgnore:T}),F=Fp({zodAssets:o,leftTerrain:m,rightTerrain:p,leftArch:_,rightArch:x,leftKinetic:g,rightKinetic:w,fxRoot:b,treeResult:U,cottagesResult:k,marketResult:V,carouselResult:Y,windmillResult:X,trackCurve:A,EXPLODED_LAYERS:xn,glowHaloMap:s.glowHaloMap,bookCoverMat:null,markIgnore:T}),j=Wp({cndAssets:r,leftTerrain:m,rightTerrain:p,leftArch:_,rightArch:x,leftKinetic:g,rightKinetic:w,fxRoot:b,treeResult:U,cottagesResult:k,marketResult:V,carouselResult:Y,trackCurve:A,EXPLODED_LAYERS:xn,glowHaloMap:s.glowHaloMap,markIgnore:T}),ie=jp({inkAssets:a,leftTerrain:m,rightTerrain:p,leftArch:_,rightArch:x,leftKinetic:g,rightKinetic:w,fxRoot:b,treeResult:U,cottagesResult:k,marketResult:V,carouselResult:Y,trackCurve:A,EXPLODED_LAYERS:xn,glowHaloMap:s.glowHaloMap,markIgnore:T}),ye=$p({aurAssets:l,leftTerrain:m,rightTerrain:p,leftArch:_,rightArch:x,leftKinetic:g,rightKinetic:w,fxRoot:b,treeResult:U,cottagesResult:k,marketResult:V,carouselResult:Y,skatersResult:re,matLibMaterials:c,trackCurve:A,EXPLODED_LAYERS:xn,glowHaloMap:s.glowHaloMap,markIgnore:T}),J=c.bookCover?c.bookCover.color.clone():null,fe={papercraft:J?J.clone():new ee(2641469),steampunk:J?J.clone():new ee(2641469),constellation:new ee(991044),candyland:new ee(7022652),inkwinter:new ee(1780276),aurora:new ee(5404050)},D={papercraft:new ee(16118506),steampunk:new ee(14198856),constellation:new ee(14334058),candyland:new ee(16773364),inkwinter:new ee(14726228),aurora:new ee(15792383)},le={papercraft:U?.baseGreenDarkColor?U.baseGreenDarkColor.clone():new ee(2972229),steampunk:U?.baseGreenDarkColor?U.baseGreenDarkColor.clone():new ee(2972229),constellation:new ee(737330),candyland:new ee(2652258),inkwinter:new ee(1456180),aurora:new ee(11458804)},ne={papercraft:U?.baseGreenLightColor?U.baseGreenLightColor.clone():new ee(4289628),steampunk:U?.baseGreenLightColor?U.baseGreenLightColor.clone():new ee(4289628),constellation:new ee(1334857),candyland:new ee(4958349),inkwinter:new ee(2973270),aurora:new ee(15005439)},$=new ee(6471410),me=["papercraft","steampunk","constellation","candyland","inkwinter","aurora"],we=(Q,xe,ue)=>{let Pe=0;for(let Ue of me)Pe+=ue[Ue]||0;let Ce=Pe>1e-5?1/Pe:1;Q.setRGB(0,0,0);for(let Ue of me){let Ne=(ue[Ue]||0)*Ce;if(Ne>1e-5){let ke=xe[Ue];Q.r+=ke.r*Ne,Q.g+=ke.g*Ne,Q.b+=ke.b*Ne}}},Ie=Zp(b,s.glowHaloMap,T),I={openAngleDeg:180,explodedAmount:0,targetExplodedAmount:0,themeId:"papercraft",activeStyleId:"steampunk",themeProgress:0,targetThemeProgress:0,steampunkProgress:0,constellationProgress:0,candylandProgress:0,inkwinterProgress:0,auroraProgress:0,skyWeights:{papercraft:1,steampunk:0,constellation:0,candyland:0,inkwinter:0,aurora:0},themeAnimActive:!1,themeTransitionDur:3.4,rpm:28,playing:!0,trainProgress:.14,trainBoost:0,treeSpinBoost:0,treeMusicTime:0,roofOpen:!1,roofProgress:0,marketCheerTime:0,pondTwirlTime:0,carouselBoostTime:0,carouselAngle:0,windmillAngle:0,skaterPhase:0,selectedLandmarkId:null,showAudioNodes:!1,snowEnabled:!0,confettiMode:!1,snowDensity:.65,windSpeed:.35},B={steampunk:"steampunkProgress",constellation:"constellationProgress",candyland:"candylandProgress",inkwinter:"inkwinterProgress",aurora:"auroraProgress"};function pe(Q){ji.includes(Q)?(I.themeId=Q,I.activeStyleId=Q,I.targetThemeProgress=1,I.themeAnimActive=!0,Q==="steampunk"&&C.triggerMorphBurst&&C.triggerMorphBurst()):(I.themeId="papercraft",I.targetThemeProgress=0,I.themeAnimActive=!0,C.triggerMorphBurst&&I.steampunkProgress>.1&&C.triggerMorphBurst())}function _e(Q,xe=I.activeStyleId){let ue=Ve(Q,0,1),Pe=ji.includes(xe)?xe:"steampunk";I.activeStyleId=Pe,I.themeProgress=ue,I.targetThemeProgress=ue,I.themeAnimActive=!1,I.themeId=ue>=.5?Pe:"papercraft";for(let Ce of ji)I[B[Ce]]=Ce===Pe?ue:0,I.skyWeights[Ce]=Ce===Pe?ue:0;I.skyWeights.papercraft=1-ue}function Se(Q){for(let xe of e)xe.visible=Q}function ae(Q,xe){let ue=I.openAngleDeg,Pe=Ke(160,178,ue);I.explodedAmount=Ae(I.explodedAmount,I.targetExplodedAmount*Pe,Math.min(1,Q*6.5));let Ce=I.explodedAmount;m.position.y=Ce*xn[1].offsetY,p.position.y=Ce*xn[1].offsetY,_.position.y=Ce*xn[2].offsetY,x.position.y=Ce*xn[2].offsetY,y.position.y=Ce*xn[3].offsetY,g.position.y=Ce*xn[4].offsetY,w.position.y=Ce*xn[4].offsetY,u.visible=xe.itemsVisible,d.visible=xe.itemsVisible,f.visible=xe.itemsVisible,u.scale.set(1,xe.pageScaleY,1),d.scale.set(1,xe.pageScaleY,1);let Ue=Ae(.02,1,Ke(38,165,ue));U.treeWrap.scale.set(Ue,xe.treeScaleY,Ae(.18,1,Ke(32,158,ue))),f.position.y=Ae(.12,-Vi,Ke(20,165,ue)),b.visible=ue>65}function be(Q){switch(Q){case"tree-music":return I.treeSpinBoost=2.6,I.treeMusicTime=4.2,"\u5DF2\u5C55\u5F00\u5723\u8BDE\u6811\u516B\u97F3\u76D2\uFF0C\u5F69\u706F\u5F8B\u52A8\u4E2D";case"train-whistle":return I.trainBoost=2.2,Z.burstTrainSteam(),"\u84B8\u6C7D\u5C0F\u706B\u8F66\u62C9\u54CD\u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B\u5E76\u52A0\u901F\u51FA\u53D1";case"cottage-roof":return I.roofOpen=!I.roofOpen,I.roofOpen?"03 \u53F7\u5C0F\u5C4B\u539A\u96EA\u5C4B\u9876\u5DF2\u6380\u5F00\uFF0C\u7AA5\u89C1\u6696\u5FC3\u58C1\u7089\u4E0E\u6276\u624B\u6905":"03 \u53F7\u5C0F\u5C4B\u5C4B\u9876\u5DF2\u8F7B\u8F7B\u5408\u4E0A";case"market-cheer":return I.marketCheerTime=4,"\u51AC\u65E5\u5E02\u96C6\u4E32\u706F\u70B9\u4EAE\uFF0C\u6BDB\u6BE1\u6751\u6C11\u6B22\u547C\u6447\u94C3";case"pond-twirl":return I.pondTwirlTime=4.2,"\u51B0\u9762\u6ED1\u51B0\u5C0F\u4EBA\u5F00\u542F\u82B1\u6837\u65CB\u8F6C\u8868\u6F14";case"carousel-boost":return I.carouselBoostTime=4.5,"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66\u5F00\u542F\u534E\u5C14\u5179\u52A0\u901F";default:return"\u673A\u5173\u5DF2\u89E6\u53D1"}}function de(Q,xe,ue,Pe){ae(Q,Pe);let Ce=I.playing?I.rpm/28:0;I.trainBoost=Math.max(0,I.trainBoost-Q*.72),I.treeSpinBoost=Math.max(0,I.treeSpinBoost-Q*.85),I.treeMusicTime=Math.max(0,I.treeMusicTime-Q),I.marketCheerTime=Math.max(0,I.marketCheerTime-Q),I.pondTwirlTime=Math.max(0,I.pondTwirlTime-Q),I.carouselBoostTime=Math.max(0,I.carouselBoostTime-Q);let Ue=I.openAngleDeg>=166,Ne=Ue?.044*Ce+.085*I.trainBoost:0;I.trainProgress=(I.trainProgress+Q*Ne)%1,q.update(I.trainProgress,xe,Ce+I.trainBoost,Ue,I.openAngleDeg,I.explodedAmount,ue);let ke=.74*Ce+(I.pondTwirlTime>0?1.55:0);I.skaterPhase+=Q*ke,re.update(I.skaterPhase,I.pondTwirlTime>0,xe,Q);let Me=.86*Ce+(I.carouselBoostTime>0?2.2:0);I.carouselAngle+=Q*Me,I.windmillAngle+=Q*(.9*Ce+(I.carouselBoostTime>0?1.8:0)),Y.update(I.carouselAngle,xe,ue,I.carouselBoostTime>0),X.update(I.windmillAngle),U.update(Q,xe,ue,I.treeSpinBoost,I.treeMusicTime>0);let se=I.roofOpen?1:0;if(I.roofProgress=Ae(I.roofProgress,se,Math.min(1,Q*6)),k.update(I.roofProgress,xe,ue),V.update(xe,ue,I.marketCheerTime>0),I.themeAnimActive){let pt=Q/Math.max(.5,I.themeTransitionDur),ut=Q/1.45,Ut=ji.includes(I.themeId)?I.themeId:null,Gt=Ut||"papercraft",yt=0;for(let St of ji)St!==Ut&&(yt=Math.max(yt,I[B[St]]));let At=!0;for(let St of ji){let pn=B[St],vn=St===Ut?1:0,mi=I[pn];vn===0&&mi>0?I[pn]=Math.max(0,mi-pt*(Ut?2.6:1)):vn===1&&yt<.12&&(I[pn]=Math.min(1,mi+pt)),Math.abs(I[pn]-vn)>1e-4&&(At=!1)}for(let St of["papercraft",...ji]){let pn=St===Gt?1:0,vn=I.skyWeights[St]??0;vn<pn?I.skyWeights[St]=Math.min(pn,vn+ut):vn>pn&&(I.skyWeights[St]=Math.max(pn,vn-ut)),Math.abs(I.skyWeights[St]-pn)>1e-4&&(At=!1)}if(I.themeProgress=I[B[I.activeStyleId]]??0,At){for(let St of ji)I[B[St]]=St===Ut?1:0,I.skyWeights[St]=St===Ut?1:0;I.skyWeights.papercraft=Ut?0:1,I.themeProgress=Ut?1:0,I.themeAnimActive=!1}}Z.update(Q,Ue,Ce+I.trainBoost),P.update(Q,xe,I.snowEnabled&&I.openAngleDeg>90,I.confettiMode,I.snowDensity,I.windSpeed),ge.update(xe,I.selectedLandmarkId,I.showAudioNodes,q.currentPos,I.explodedAmount);let G=I.steampunkProgress,ce=I.constellationProgress,he=I.candylandProgress,Ee=I.inkwinterProgress,He=I.auroraProgress,oe=I.skyWeights,Oe={dt:Q,elapsed:xe,nightFactor:ue,speedFactor:Ce+I.trainBoost,openAngleDeg:I.openAngleDeg,explodedAmt:I.explodedAmount,trainProgress:I.trainProgress,windmillAngle:I.windmillAngle};C.update({progress:G,skyOpacity:oe.steampunk,...Oe}),F.update({progress:ce,skyOpacity:oe.constellation,...Oe}),j.update({progress:he,skyOpacity:oe.candyland,...Oe}),ie.update({progress:Ee,skyOpacity:oe.inkwinter,...Oe}),ye.update({progress:He,skyOpacity:oe.aurora,...Oe});let Ge=bl(G),lt=Hr(ce),ot=Nr(he),ht=Br(Ee),Vt=Uo(He),ln=I.openAngleDeg>20,Kt=Ke(.02,.28,oe.papercraft);if(Ie.update(I.openAngleDeg>90&&oe.papercraft>.01,oe.papercraft,xe,ue),c.bookCover&&J&&we(c.bookCover.color,fe,oe),U?.starGroup){let pt=Math.min(Ge.treeStarOut,lt.treeStarOut,ot.treeStarOut,ht.treeStarOut,Vt.treeStarOut),ut=Math.min(pt,Kt);U.starGroup.visible=ut>.02,U.starGroup.scale.setScalar(Math.max(.01,ut))}if(U?.topSnowCap){let pt=Math.min(Ge.treeStarOut,lt.treeStarOut,ot.treeStarOut,ht.treeStarOut,Vt.treeStarOut),ut=Math.min(pt,Kt);U.topSnowCap.scale.setScalar(Ae(.65,1,ut))}if(W){let pt=Ve(Math.min(1-Math.max(ot.core,ht.core,Vt.core)*1.25,Ke(.02,.35,oe.papercraft+oe.steampunk+oe.constellation)),0,1);W.visible=ln&&pt>.02,W.scale.setScalar(Math.max(.01,pt))}if(K){let pt=Ve(1-Ge.core*1.15,0,1),ut=Ae(.38,1,pt);K.visible=Ge.core<.85,K.scale.set(ut,Ae(.6,1,pt),ut)}if(q?.setMorphScale){let pt=Math.min(Ge.trainPaper,lt.trainPaper,ot.trainPaper,ht.trainPaper,Vt.trainPaper);q.setMorphScale(Math.min(pt,Kt))}if(X?.root){let pt=Ve(1-Math.max(Ge.buildings,lt.buildings,ot.buildings,ht.buildings,Vt.buildings)*1.25,0,1),ut=Math.min(pt,Kt);X.root.visible=ln&&ut>.02,X.root.scale.setScalar(.76*Math.max(.01,ut))}if(V?.woodPoles?.length){let pt=Math.max(Ge.market,lt.market,ot.market,ht.market,Vt.market);V.woodPoles.forEach((ut,Ut)=>{let Gt=Ut*.06,yt=Ve((pt-Gt)/Math.max(.1,1-Gt),0,1),At=Math.min(Ve(1-yt*1.35,0,1),Kt);ut.visible=At>.02,ut.scale.set(1,Math.max(.01,At),1)})}if(k?.cottageNodes?.length){let pt=Ve(1-ht.buildings*1.5,0,1),ut=pt>.02,Ut=Math.max(.01,pt);for(let Gt of k.cottageNodes)if(Gt.paperRoofShells?.length)for(let yt of Gt.paperRoofShells)yt.visible=ut,yt.scale.set(1,Ut,1)}if(Y?.paperCanopyNodes?.length){let pt=Math.max(lt.buildings,ot.buildings,ht.buildings,Vt.buildings),ut=Ke(.02,.35,oe.papercraft+oe.steampunk),Ut=Math.min(Ve(1-pt*1.45,0,1),ut),Gt=Ut>.02,yt=Math.max(.01,Ut);for(let At of Y.paperCanopyNodes)At.visible=Gt,At.scale.setScalar(yt)}if(U?.treeTrimMat){we(U.treeTrimMat.color,D,oe);let pt=Ve(oe.steampunk+oe.constellation+oe.inkwinter+oe.aurora,0,1);U.treeTrimMat.metalness=Ae(0,.78,pt),U.treeTrimMat.roughness=Ae(.92,.22,Ve(pt+oe.candyland*.55,0,1))}if(U?.treeGreenDarkMat&&U?.treeGreenLightMat){we(U.treeGreenDarkMat.color,le,oe),we(U.treeGreenLightMat.color,ne,oe);let pt=Ve(oe.constellation+oe.candyland+oe.inkwinter,0,1),ut=Ve(Math.max(Vt.core,oe.aurora*.85),0,1);U.treeGreenDarkMat.roughness=Ae(Ae(.92,.78,pt),.08,ut),U.treeGreenLightMat.roughness=Ae(Ae(.92,.78,pt),.06,ut),U.treeGreenDarkMat.metalness=Ae(0,.24,ut),U.treeGreenLightMat.metalness=Ae(0,.2,ut),U.treeGreenDarkMat.emissive.setHex(0).lerp($,ut),U.treeGreenLightMat.emissive.setHex(0).lerp($,ut),U.treeGreenDarkMat.emissiveIntensity=.24*ut,U.treeGreenLightMat.emissiveIntensity=.26*ut;let Ut=ut>.05;U.treeGreenDarkMat.transparent!==Ut&&(U.treeGreenDarkMat.transparent=Ut,U.treeGreenDarkMat.needsUpdate=!0),U.treeGreenLightMat.transparent!==Ut&&(U.treeGreenLightMat.transparent=Ut,U.treeGreenLightMat.needsUpdate=!0),U.treeGreenDarkMat.opacity=Ae(1,.56,ut),U.treeGreenLightMat.opacity=Ae(1,.62,ut)}}return{worldRoot:b,interactiveMeshes:S,emissiveWindows:v,treeFairyMats:R,localLights:N,state:I,steampunkAvailable:C.available,constellationAvailable:F.available,candylandAvailable:j.available,inkwinterAvailable:ie.available,auroraAvailable:ye.available,setTheme:pe,setThemeProgress:_e,setSteampunkPrewarmVisible:Q=>{C.setPrewarmVisible&&C.setPrewarmVisible(Q),F.setPrewarmVisible&&F.setPrewarmVisible(Q),j.setPrewarmVisible&&j.setPrewarmVisible(Q),ie.setPrewarmVisible&&ie.setPrewarmVisible(Q),ye.setPrewarmVisible&&ye.setPrewarmVisible(Q)},getThemeProgress:()=>I.themeProgress,getDebugRefs:()=>({cottagesResult:k,carouselResult:Y,windmillResult:X,marketResult:V,treeResult:U,trainResult:q,trackCurve:A}),getTrainPosition:()=>q.currentPos.clone(),getExplodedOffset:Q=>{let xe=xn.findIndex(ue=>ue.id===Q);return xe>=0?xn[xe].offsetY*I.explodedAmount:0},setFoldBlueprintVisible:Se,triggerAction:be,update:de}}function vx(s,e,t,n){let o=new it(.62,.055,.11),r=new it(.76,.025,.24),a=new z(0,1,0),l=[],c=[],h=180;for(let x=0;x<=h;x++){let w=x/h,y=n.getPointAt(w),b=n.getTangentAt(w).normalize(),M=new z().crossVectors(b,a).normalize(),T={l:y.clone().addScaledVector(M,-.19).add(new z(0,.05,0)),r:y.clone().addScaledVector(M,.19).add(new z(0,.05,0)),x:y.x};y.x<=-.06?l.push(T):y.x>=.06&&c.push(T)}let u=[],d=[],f=[],m=[],_=new bt;for(let x=0;x<86;x++){let w=x/86,y=n.getPointAt(w),b=n.getTangentAt(w).normalize(),M=y.x<-.02;_.position.set(y.x,.015,y.z),_.lookAt(y.x+b.x,.015,y.z+b.z),_.updateMatrix(),(M?u:d).push(_.matrix.clone()),_.position.set(y.x,.036,y.z),_.lookAt(y.x+b.x,.036,y.z+b.z),_.updateMatrix(),(M?f:m).push(_.matrix.clone())}let g=(x,w,y,b,M)=>{if(b.length===0)return;let T=new Hn(w,y,b.length);for(let S=0;S<b.length;S++)T.setMatrixAt(S,b[S]);T.instanceMatrix.needsUpdate=!0,T.castShadow=M,T.receiveShadow=!0,T.userData.clipIgnore=!0,x.add(T)};g(s,r,t.kraft,u,!1),g(e,r,t.kraft,d,!1),g(s,o,t.barkDark,f,!1),g(e,o,t.barkDark,m,!1);let p=(x,w)=>{let y=[],b=[];for(let M=0;M<x.length;M++){let T=x[M];b.length>0&&b[b.length-1].l.distanceTo(T.l)>.85&&(b.length>=2&&y.push(b),b=[]),b.push(T)}b.length>=2&&y.push(b);for(let M of y)for(let T of["l","r"]){let S=new Sn(M.map(v=>v[T]),!1),E=new H(new So(S,Math.max(16,M.length*2),.026,6,!1),t.metalDark);E.castShadow=!0,w.add(E)}};p(l,s),p(c,e)}function Ex(s,e,t,n){let i=[[-6.95,.9],[-6.85,2.7],[-6.6,4.35],[-4.55,4.82],[-1.35,4.8]],o=[[6.95,.9],[6.85,2.7],[6.6,4.35],[4.55,4.82],[1.35,4.8]],r=(a,l,c)=>{let h=new De;h.position.set(l,0,c);let u=2+Math.floor(n()*3);for(let d=0;d<u;d++){let f=.16+n()*.1,m=new H(new xi(f,1),t.cotton),_=.48;m.scale.set(1.12,_,.96),m.position.set((n()-.5)*.34,f*_+.01,(n()-.5)*.2),m.receiveShadow=!0,h.add(m)}a.add(h)};i.forEach(([a,l])=>r(s,a,l)),o.forEach(([a,l])=>r(e,a,l))}function xx(s,e,t,n,i,o,r){let a=new De;a.position.set(-3.05,.02,2.05),r(a,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let l=(y=1)=>{let b=new as,M=[[-1.95,.15],[-1.65,1.05],[-.55,1.25],[.35,.85],[1.25,1.12],[1.95,.4],[1.75,-.68],[.75,-1.18],[-.45,-.95],[-1.55,-.88]].map(([T,S])=>new Be(T*y,S*y));return b.moveTo(M[0].x,M[0].y),b.splineThru([...M.slice(1),M[0]]),b},c=new ls(l(1.06),{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.04,bevelSegments:2});c.rotateX(-Math.PI*.5);let h=new H(c,e.paperSnow);h.position.y=.02,h.receiveShadow=!0,h.castShadow=!0,a.add(h);let u=new ls(l(.95),{depth:.145,bevelEnabled:!1});u.rotateX(-Math.PI*.5);let d=new H(u,e.ice);d.receiveShadow=!0,a.add(d);let f=[];for(let y=0;y<=56;y++){let b=Lo(y/56*Math.PI*2,1.18,.72);f.push(new z(b.x,.155,b.z))}let m=new Fn(new qe().setFromPoints(f),new Rt({color:16777215,transparent:!0,opacity:.58}));a.add(m);for(let y=0;y<8;y++){let b=-.3+y/7*(Math.PI*1.15),M=Math.cos(b)*2.08,T=Math.sin(b)*1.32,S=new H(Le(.085,.36,.085,.025,2),e.barkDark);S.position.set(M,.24,T),S.castShadow=!0;let E=new H(new Je(.048,8,6),e.paperSnow);if(E.scale.set(1.05,.65,1.05),E.position.set(M,.43,T),a.add(S,E),y<7){let v=-.3+(y+1)/7*(Math.PI*1.15),R=Math.cos(v)*2.08,N=Math.sin(v)*1.32,L=Math.hypot(R-M,N-T);for(let A of[.22,.34]){let k=new H(Le(L,.048,.044,.016,2),e.corrugatedBrown);k.position.set((M+R)/2,A,(T+N)/2),k.rotation.y=-Math.atan2(N-T,R-M),a.add(k)}}}let _=Dr(e);_.position.set(-.35,.14,1.48),_.rotation.y=Math.PI,a.add(_);let g=El(e,n,i);g.position.set(1.92,.12,-.58);let p=El(e,n,i);p.position.set(-1.95,.12,-.45),a.add(g,p);let x=[[-1.45,1.05,.34,.42],[1.48,.92,.3,.38],[1.25,-1.08,.28,.36]];for(let[y,b,M,T]of x){let S=new H(new xi(M,2),e.cotton);S.scale.set(1.45,T,.95),S.position.set(y,M*T+.08,b),S.receiveShadow=!0,a.add(S)}let w=new Ht(new rn(c,28),new Rt({color:10373691,transparent:!0,opacity:.65}));w.visible=!1,h.add(w),t.push(w),o(a,"pond"),s.add(a)}function Mx(s,e,t,n,i,o,r){[[-6.95,-4.4],[-6.9,1.55],[-6.85,3.32],[-6.68,4.52],[-.54,-4.58],[6.95,-1.75],[6.85,1.55],[6.85,3.32],[6.68,4.52],[.54,-4.58]].forEach(([l,c],h)=>{let u=new De;u.position.set(l,.08,c),o(u,`pine-${h}`,"pine",["terrain"],.12),Qn(u,t,1.25,1.25,.008,r);let d=.62+i()*.28,f=new H(new ze(.06,.095,.36,6),t.barkDark);f.position.y=.18,u.add(f);let m=h%2===0?t.feltGreen:t.feltGreenLight;for(let g=0;g<3;g++){let p=ps(.54-g*.12,.66-g*.06,8,.76),x=new H(p,m);x.position.y=.58+g*.36,x.castShadow=!0,x.receiveShadow=!0,u.add(x);let w=new H(ps(.55-g*.12,.12,8,.8),t.paperSnow);if(w.position.y=.3+g*.36,u.add(w),g===0&&h%3===0){let y=new Ht(new rn(p,18),new Rt({color:10373691,transparent:!0,opacity:.55}));y.visible=!1,x.add(y),n.push(y)}}let _=new H(new wt(.15,.2,8),t.paperSnow);_.position.y=1.62,u.add(_),u.scale.setScalar(d),(l<0?s:e).add(u)})}function wx(s,e,t,n){let o=[{offset:0,color:10373691,rx:1.18,rz:.74},{offset:Math.PI*2/3,color:4024915,rx:1.12,rz:.7},{offset:Math.PI*4/3,color:14262347,rx:1.06,rz:.66}].map((r,a)=>{let l=lu(e,r.color,!0);return n(l.root,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l.root,"pond"),s.add(l.root),{...l,...r}});return{update(r,a,l,c){for(let h of o){let u=Lo(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll;let d=Math.sin(l*5.2+h.offset)*.42;h.legL.rotation.x=d,h.legR.rotation.x=-d,h.armL.rotation.x=-d*.6,h.armR.rotation.x=d*.6}}}}function bx(s,e,t,n,i){let o=[],r=new xi(.15,1),a=d=>{let f=new Ye({color:16513267,roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),m=new H(r,f);return i(m),m.visible=!1,s.add(m),{mesh:m,mat:f,isTrain:d,age:0,life:1.6+Math.random()*.7,vel:new z,active:!1,driftSeed:Math.random()*Math.PI*2}};for(let d=0;d<16;d++)o.push(a(!1));for(let d=0;d<16;d++)o.push(a(!0));let l=new z,c=0,h=0,u=(d,f,m=.55)=>{let _=o.find(g=>g.isTrain===f&&!g.active);!_||!d||(d.getWorldPosition(l),_.active=!0,_.age=0,_.life=f?1.55+Math.random()*.5:2.4+Math.random()*.85,_.mesh.position.copy(l),_.mesh.scale.setScalar(m),_.mat.opacity=f?.74:.62,_.mesh.visible=!0,_.vel.set((Math.random()-.5)*.16,f?.82:.44,(Math.random()-.5)*.16))};return{burstTrainSteam(){for(let d=0;d<6;d++)u(n,!0,.78+d*.08)},update(d,f,m){f&&(c+=d,c>.42&&t.length>0&&(c=0,u(t[Math.floor(Math.random()*t.length)],!1,.46)),h+=d*Math.max(.4,m),h>.19&&(h=0,u(n,!0,.5)));for(let _ of o){if(!_.active)continue;_.age+=d;let g=_.age/_.life;if(g>=1){_.active=!1,_.mesh.visible=!1,_.mat.opacity=0;continue}_.mesh.position.addScaledVector(_.vel,d),_.mesh.position.x+=Math.sin(_.age*3.2+_.driftSeed)*d*.2,_.mesh.position.z+=Math.cos(_.age*2.4+_.driftSeed)*d*.1;let p=(_.isTrain?.38:.32)+Math.pow(g,.72)*(_.isTrain?.92:.76);_.mesh.scale.setScalar(p);let x=Math.min(1,g/.14),w=Math.pow(Math.max(0,1-g),1.55);_.mat.opacity=(_.isTrain?.62:.46)*x*w}}}}function Tx(s,e,t){let n=new De;t(n);let i=new H(new Ui(.95,1.08,32),new ct({color:14262347,side:rt,transparent:!0,opacity:.9})),o=new H(new Ui(1.26,1.33,32),new ct({color:10373691,side:rt,transparent:!0,opacity:.72}));i.rotation.x=-Math.PI*.5,o.rotation.x=-Math.PI*.5,n.add(i,o),n.visible=!1,s.add(n);let r=Wi.map(a=>{let l=new H(new Ui(.8,.92,32),new ct({color:4024915,side:rt,transparent:!0,opacity:.55}));return t(l),l.rotation.x=-Math.PI*.5,l.position.set(a.audioPos[0],.22,a.audioPos[2]),l.visible=!1,s.add(l),{id:a.id,mesh:l,phase:Math.random()*6}});return{update(a,l,c,h,u){if(l&&u<.2){let d=Wi.find(f=>f.id===l);if(d){n.visible=!0;let f=l==="train"?[h.x,.24,h.z]:[d.target[0],.24,d.target[2]];n.position.set(f[0],f[1],f[2]),n.scale.setScalar(1+Math.sin(a*4.5)*.08),o.rotation.z=a*.6}}else n.visible=!1;for(let d of r){if(d.mesh.visible=c,!c)continue;d.id==="train"&&d.mesh.position.set(h.x,.24,h.z);let f=(a*.65+d.phase)%1;d.mesh.scale.setScalar(.65+f*1.9),d.mesh.material.opacity=(1-f)*.65}}}}function Sx(s,e,t,n){let r=new Float32Array(2040),a=new Float32Array(680),l=new Float32Array(680);for(let b=0;b<680;b++)r[b*3]=(e()-.5)*20,r[b*3+1]=.2+e()*11.5,r[b*3+2]=(e()-.5)*16,a[b]=.65+e()*1.1,l[b]=e()*Math.PI*2;let c=new qe;c.setAttribute("position",new Qe(r.subarray(0,460*3),3));let h=new Ot({color:16054524,map:t,size:.12,transparent:!0,opacity:.72,alphaTest:.03,depthWrite:!1}),u=new Ct(c,h);n(u),s.add(u);let d=new qe;d.setAttribute("position",new Qe(r.subarray(460*3),3));let f=new Ot({color:16777215,map:t,size:.2,transparent:!0,opacity:.54,alphaTest:.03,depthWrite:!1}),m=new Ct(d,f);n(m),s.add(m);let _=new Et(.14,.1),g=new ct({side:rt}),p=260,x=new Hn(_,g,p);n(x);let w=[new ee(10373691),new ee(14262347),new ee(4024915),new ee(16117739)];for(let b=0;b<p;b++)x.setColorAt(b,w[b%w.length]);x.instanceColor.needsUpdate=!0,x.visible=!1,s.add(x);let y=new bt;return{update(b,M,T,S,E,v){let R=T&&!S;if(u.visible=R,m.visible=R,x.visible=T&&S,!T)return;let N=Ve(E,0,1),L=S?Math.max(10,Math.floor(p*N)):Math.max(10,Math.floor(680*N));for(let A=0;A<L;A++){let k=A*3;r[k+1]-=b*a[A]*.88,r[k]+=Math.sin(M*.8+l[A])*b*.32+b*v*1.35,r[k+1]<.1&&(r[k+1]=11.2,r[k]=(e()-.5)*20,r[k+2]=(e()-.5)*16),r[k]>10.5&&(r[k]=-10.5)}if(S){x.count=L;for(let A=0;A<L;A++){let k=A*3;y.position.set(r[k],r[k+1],r[k+2]),y.rotation.set(M*2.1+l[A],M*1.5+A*.3,M*1.1+l[A]),y.updateMatrix(),x.setMatrixAt(A,y.matrix)}x.instanceMatrix.needsUpdate=!0}else{let A=Math.min(460,Math.max(6,Math.floor(460*N))),k=Math.min(220,Math.max(4,Math.floor(220*N)));c.setDrawRange(0,A),d.setDrawRange(0,k),c.attributes.position.needsUpdate=!0,d.attributes.position.needsUpdate=!0}}}}var ti=[{hour:6,skyTop:new ee(5390152),skyBottom:new ee(10384472),fog:new ee(8215110),keyColor:new ee(16765074),keyIntensity:1.92,keyPos:new z(-12,9.2,8.5),hemiSky:new ee(15259074),hemiGround:new ee(5651499),hemiIntensity:.58,fillIntensity:.28,fogDensity:.009,nightFactor:.22},{hour:13,skyTop:new ee(3285272),skyBottom:new ee(5979434),fog:new ee(4796706),keyColor:new ee(16769461),keyIntensity:2.05,keyPos:new z(12.5,11.6,9.5),hemiSky:new ee(12769518),hemiGround:new ee(4862240),hemiIntensity:.42,fillIntensity:.22,fogDensity:.0072,nightFactor:.08},{hour:17.5,skyTop:new ee(2629176),skyBottom:new ee(11689782),fog:new ee(5058616),keyColor:new ee(16749124),keyIntensity:1.55,keyPos:new z(14,6.8,6.5),hemiSky:new ee(7229282),hemiGround:new ee(3153944),hemiIntensity:.36,fillIntensity:.18,fogDensity:.011,nightFactor:.72},{hour:22,skyTop:new ee(462878),skyBottom:new ee(1254459),fog:new ee(924719),keyColor:new ee(8696557),keyIntensity:.66,keyPos:new z(-8.5,12.5,9),hemiSky:new ee(2441830),hemiGround:new ee(1314572),hemiIntensity:.22,fillIntensity:.13,fogDensity:.014,nightFactor:1}];function Qp(s,e,t={}){let n=!!t.isMobile,i=new Hs(16774628,2);i.position.set(10,16,11),i.castShadow=!0;let o=n?1024:2048;i.shadow.mapSize.set(o,o),n||(i.shadow.radius=2.4),i.shadow.camera.near=2,i.shadow.camera.far=36;let r=9.8;i.shadow.camera.left=-r,i.shadow.camera.right=r,i.shadow.camera.top=r,i.shadow.camera.bottom=-r,i.shadow.bias=-.0012,i.shadow.normalBias=.05,s.add(i);let a=new sl(16513008,9401436,1.2);s.add(a);let l=new Hs(11982062,.55);l.position.set(-11,7,-9),s.add(l);let c=new ka(15591130,.021);s.fog=c;let h={uTopColor:{value:new ee(11980509)},uBottomColor:{value:new ee(15920096)}},u=new Je(56,28,18),d=new ft({uniforms:h,side:Lt,depthWrite:!1,vertexShader:`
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
    `}),f=new H(u,d);s.add(f);let m=240,_=new Float32Array(m*3);for(let pe=0;pe<m;pe++){let _e=Math.random()*Math.PI*2,Se=Math.acos(.25+Math.random()*.75),ae=42;_[pe*3]=ae*Math.sin(Se)*Math.cos(_e),_[pe*3+1]=ae*Math.cos(Se),_[pe*3+2]=ae*Math.sin(Se)*Math.sin(_e)}let g=new qe;g.setAttribute("position",new Qe(_,3));let p=new Ot({color:16774088,map:e,size:.42,transparent:!0,opacity:0,alphaTest:.04,depthWrite:!1}),x=new Ct(g,p);s.add(x);let w=0,y=new ee,b=new ee,M=new ee(463652),T=new ee(3810844),S=new ee(1447714),E=new ee(16757852),v=new ee(4088472),R=new ee(7028250),N=new ee(11982062),L=new ee(6196937),A=new ee(198420),k=new ee(727096),V=new ee(396580),Y=new ee(13623551),X=new ee(4942020),U=new ee(1972284),W=new ee(9349887),K=new ee(3809342),q=new ee(12873346),re=new ee(5385794),Z=new ee(16769232),ge=new ee(16170448),P=new ee(7619124),C=new ee(10938580),F=new ee(1319464),j=new ee(5794664),ie=new ee(2635834),ye=new ee(16772304),J=new ee(10141880),fe=new ee(3812388),D=new ee(7909544),le=new ee(398118),ne=new ee(1454669),$=new ee(926006),me=new ee(15398399),we=new ee(8967408),Ie=new ee(2504782),I=new ee(7532764);function B(pe,_e,Se=0,ae=0,be=0,de=0,Q=0){let xe=Ve(pe,6,24),ue=Ve(Se,0,1),Pe=Ve(ae,0,1),Ce=Ve(be,0,1),Ue=Ve(de,0,1),Ne=Ve(Q,0,1),ke=Math.max(ue,Pe,Ce,Ue,Ne),Me=ti[0],se=ti[ti.length-1],G=0;if(xe>=ti[ti.length-1].hour)Me=se=ti[ti.length-1],G=0;else for(let He=0;He<ti.length-1;He++)if(xe>=ti[He].hour&&xe<=ti[He+1].hour){Me=ti[He],se=ti[He+1],G=(xe-Me.hour)/(se.hour-Me.hour);break}y.copy(Me.skyTop).lerp(se.skyTop,G),b.copy(Me.skyBottom).lerp(se.skyBottom,G),y.lerp(M,ue*.92).lerp(A,Pe*.96).lerp(K,Ce*.85).lerp(F,Ue*.82).lerp(le,Ne*.92),b.lerp(T,ue*.92).lerp(k,Pe*.94).lerp(q,Ce*.85).lerp(j,Ue*.82).lerp(ne,Ne*.9),h.uTopColor.value.copy(y),h.uBottomColor.value.copy(b),c.color.copy(Me.fog).lerp(se.fog,G).lerp(S,ue*.85).lerp(V,Pe*.92).lerp(re,Ce*.72).lerp(ie,Ue*.72).lerp($,Ne*.86),c.density=Ae(Me.fogDensity??.012,se.fogDensity??.012,G)*Ae(1,.56,Pe)*Ae(1,.62,ue)*Ae(1,.66,Ce)*Ae(1,.7,Ue)*Ae(1,.58,Ne),s.background&&s.background.isColor?s.background.copy(c.color):s.background=c.color.clone(),i.color.copy(Me.keyColor).lerp(se.keyColor,G).lerp(E,ue*.72).lerp(Y,Pe*.65).lerp(Z,Ce*.68).lerp(ye,Ue*.55).lerp(me,Ne*.76);let ce=Ae(Me.keyIntensity,se.keyIntensity,G),he=Math.max(ue,Pe);i.intensity=Ae(ce,Math.min(ce,1.38),he*.76)*Ae(1,1.06,Ce)*Ae(1,.96,Ue)*Ae(1,1.02,Ne),i.position.copy(Me.keyPos).lerp(se.keyPos,G),i.position.y=Ae(i.position.y,Math.min(i.position.y,9.2),ke*.45),a.color.copy(Me.hemiSky).lerp(se.hemiSky,G).lerp(v,ue*.72).lerp(X,Pe*.8).lerp(ge,Ce*.72).lerp(J,Ue*.74).lerp(we,Ne*.8),a.groundColor.copy(Me.hemiGround).lerp(se.hemiGround,G).lerp(R,ue*.72).lerp(U,Pe*.82).lerp(P,Ce*.68).lerp(fe,Ue*.7).lerp(Ie,Ne*.76),a.intensity=Ae(Ae(Me.hemiIntensity,se.hemiIntensity,G),.34,Pe*.88)*Ae(1,.82,ue)*Ae(1,1.18,Ce)*Ae(1,1.05,Ue)*Ae(1,1.04,Ne),l.color.copy(N).lerp(L,ue*.65).lerp(W,Pe*.85).lerp(C,Ce*.72).lerp(D,Ue*.75).lerp(I,Ne*.82),l.intensity=Ae(Ae(Me.fillIntensity,se.fillIntensity,G),.54,Pe*.86)+ue*.08+Ce*.14+Ue*.12+Ne*.18,w=Ae(Me.nightFactor,se.nightFactor,G);let Ee=Ve(Math.max(w,ue*.78,Pe*.88,Ce*.48,Ue*.62,Ne*.7),0,1);if(s.environmentIntensity=Ae(.24,.14,w)+ue*Ae(.22,.16,w)+Pe*Ae(.42,.34,w)+Ce*Ae(.24,.18,w)+Ue*Ae(.28,.22,w)+Ne*Ae(.48,.42,w),p.opacity=0,_e){for(let He of _e.emissiveWindows)He.mat.emissiveIntensity=Ae(He.day,He.night,Ee);for(let He of _e.localLights)He.light.intensity=Ae(He.day,He.night,Ee)*Ae(1,He.zodMult??1,Pe)}return Ee}return{applyHour:B,getNightFactor:()=>w,update(pe){p.opacity>.05&&(x.rotation.y=pe*.008)}}}var Cl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rx=new rs(-1,1,1,-1,0,1),Vu=class extends qe{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}},Ax=new Vu,vs=class{constructor(e){this._mesh=new H(Ax,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vo=class extends Gn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fs.clone(e.uniforms),this.material=new ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Or=class extends Gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}},Pl=class extends Gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Il=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Be);this._width=n.width,this._height=n.height,t=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vo(Cl),this.copyPass.material.blending=_i,this.clock=new Po}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,o=this.passes.length;i<o;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Or!==void 0&&(r instanceof Or?n=!0:r instanceof Pl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dl=class extends Gn{constructor(e,t,n=null,i=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ee}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var e0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Wo=class s extends Gn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Be(e.x,e.y):new Be(256,256),this.clearColor=new ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new En(o,r,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new En(o,r,{type:yn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new En(o,r,{type:yn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}let a=e0;this.highPassUniforms=fs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ft({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Be(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Cl;this.copyUniforms=fs.clone(h.uniforms),this.blendMaterial=new ft({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:dt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ee,this.oldClearAlpha=1,this.basic=new ct,this.fsQuad=new vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new Be(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ft({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Wo.BlurDirectionX=new Be(1,0);Wo.BlurDirectionY=new Be(0,1);var t0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ll=class extends Gn{constructor(){super();let e=t0;this.uniforms=fs.clone(e.uniforms),this.material=new Qa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new vs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Mt.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Cx={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uFocusY:{value:.5},uBandWidth:{value:.25},uVignette:{value:.16},uResolution:{value:new Be(1280,720)}},vertexShader:`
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
  `};function Px(s){if(typeof window>"u"||typeof navigator>"u")return!1;let e=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(e),n=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);if(t||n)return!1;let i=s.getContext();return i?s.capabilities&&s.capabilities.isWebGL2?!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")):!!(i.getExtension("EXT_color_buffer_half_float")&&i.getExtension("OES_texture_half_float_linear")):!1}function n0(s,e,t){let n=Px(s),i=null,o=null,r=null,a=0,l=0,c=1280,h=720,u=1,d=!1;function f(){if(!n)return!1;if(i)return!0;try{let m=s.getContext(),_=new En(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(h*u)),{type:yn,minFilter:Jt,magFilter:Jt});i=new Il(s,_);let g=new Dl(e,t);o=new Wo(new Be(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),.06+l*.24,.38,1.18),r=new Vo(Cx),r.uniforms.uStrength.value=a,r.uniforms.uVignette.value=.14+l*.14,r.uniforms.uResolution.value.set(c*u,h*u);let p=new Ll;if(i.addPass(g),i.addPass(o),i.addPass(r),i.addPass(p),i.setPixelRatio(u),i.setSize(c,h),!d&&m){d=!0,s.setRenderTarget(_);let x=m.checkFramebufferStatus(m.FRAMEBUFFER);if(s.setRenderTarget(null),x!==m.FRAMEBUFFER_COMPLETE)throw new Error(`HalfFloat FBO incomplete: 0x${x.toString(16)}`)}return!0}catch(m){return console.warn("[\u540E\u5904\u7406] \u56DE\u9000\u81F3\u539F\u751F\u76F4\u51FA\u6E32\u67D3:",m?.message||m),i&&(i.dispose(),i=null),n=!1,!1}}return{isSupported:()=>n,setTiltShift(m){a=Math.max(0,Math.min(1,m)),r&&(r.uniforms.uStrength.value=a)},setBloomForNight(m){l=Math.max(0,Math.min(1,m)),o&&(o.strength=.06+l*.24),r&&(r.uniforms.uVignette.value=.14+l*.14)},resize(m,_,g){c=Math.max(1,m),h=Math.max(1,_),u=g,i&&(i.setPixelRatio(g),i.setSize(c,h),o.setSize(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),r.uniforms.uResolution.value.set(c*g,h*g))},render(){if(!n||a<=.005&&l<.22){s.render(e,t);return}f()?i.render():s.render(e,t)},dispose(){i&&i.dispose()}}}function Wu(s,e,t={}){let n=[`[\u7EB8\u827A\u666F\u89C2] ${e}`];for(let[o,r]of Object.entries(t))r!==void 0&&(typeof r=="number"&&!Number.isInteger(r)?n.push(`${o}=${r.toFixed(2)}`):n.push(`${o}=${String(r)}`));let i=n.join(" ");s==="error"?console.error(i):s==="warn"?console.warn(i):console.log(i)}var Vn={info:(s,e)=>Wu("info",s,e),warn:(s,e)=>Wu("warn",s,e),error:(s,e)=>Wu("error",s,e)};var i0=[[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[783.99,.5],[523.25,.75],[587.33,.25],[659.25,1.5],[0,.5],[698.46,.5],[698.46,.5],[698.46,.75],[698.46,.25],[698.46,.5],[659.25,.5],[659.25,.5],[659.25,.25],[659.25,.25],[659.25,.5],[587.33,.5],[587.33,.5],[659.25,.5],[587.33,1],[783.99,1]];function s0(){let s=null,e=null,t=null,n=null,i=null,o=null,r=null,a=null,l=0,c={unlocked:!1,enabled:!1,masterVol:.72,musicVol:.65,ambientVol:.55,sfxVol:.8};function h(){if(s)return!0;let y=window.AudioContext||window.webkitAudioContext;if(!y)return Vn.warn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Audio API"),!1;s=new y,e=s.createGain(),t=s.createGain(),n=s.createGain(),i=s.createGain(),o=s.createAnalyser(),o.fftSize=256,e.gain.value=0,t.gain.value=c.musicVol,n.gain.value=c.ambientVol,i.gain.value=c.sfxVol,t.connect(e),n.connect(e),i.connect(e),e.connect(o),o.connect(s.destination);let b=s.sampleRate*2;r=s.createBuffer(1,b,s.sampleRate);let M=r.getChannelData(0);for(let T=0;T<b;T++)M[T]=Math.random()*2-1;return u(),f(),c.unlocked=!0,Vn.info("\u7A7A\u95F4\u97F3\u666F\u5F15\u64CE\u5DF2\u521D\u59CB\u5316",{sampleRate:s.sampleRate}),!0}function u(){let y=s.createBufferSource();y.buffer=r,y.loop=!0;let b=s.createBiquadFilter();b.type="bandpass",b.frequency.value=340,b.Q.value=.85;let M=s.createOscillator(),T=s.createGain();M.frequency.value=.14,T.gain.value=180,M.connect(T),T.connect(b.frequency);let S=s.createGain();S.gain.value=.14,y.connect(b),b.connect(S),S.connect(n),y.start(),M.start()}function d(y,b=.8,M=0,T=.22){if(!s||!c.enabled||y<=0)return;let S=s.currentTime,E=s.createOscillator(),v=s.createOscillator(),R=s.createGain(),N=s.createStereoPanner();E.type="sine",E.frequency.setValueAtTime(y,S),v.type="triangle",v.frequency.setValueAtTime(y*2,S);let L=s.createGain();L.gain.value=.22,R.gain.setValueAtTime(1e-4,S),R.gain.exponentialRampToValueAtTime(T,S+.015),R.gain.exponentialRampToValueAtTime(1e-4,S+b),N.pan.value=Ve(M,-.85,.85),E.connect(R),v.connect(L),L.connect(R),R.connect(N),N.connect(t),E.start(S),v.start(S),E.stop(S+b+.05),v.stop(S+b+.05)}function f(){let y=()=>{if(!s)return;let[b,M]=i0[l%i0.length];l++,c.enabled&&b>0&&d(b,M*.82,0,.16),a=window.setTimeout(y,M*380)};y()}function m(){if(!h()||!c.enabled)return;let y=s.currentTime,b=s.createBufferSource();b.buffer=r;let M=s.createBiquadFilter();M.type="bandpass",M.frequency.setValueAtTime(1600,y),M.frequency.exponentialRampToValueAtTime(750,y+.24),M.Q.value=1.6;let T=s.createGain();T.gain.setValueAtTime(.001,y),T.gain.linearRampToValueAtTime(.22,y+.05),T.gain.exponentialRampToValueAtTime(.001,y+.28),b.connect(M),M.connect(T),T.connect(i),b.start(y),b.stop(y+.3)}function _(){if(!h()||!c.enabled)return;let y=s.currentTime;for(let b of[0,.36])for(let M of[392,493.88,587.33]){let T=s.createOscillator(),S=s.createGain();T.type="triangle",T.frequency.setValueAtTime(M,y+b),S.gain.setValueAtTime(.001,y+b),S.gain.linearRampToValueAtTime(.085,y+b+.04),S.gain.exponentialRampToValueAtTime(.001,y+b+.32),T.connect(S),S.connect(i),T.start(y+b),T.stop(y+b+.35)}}function g(){!h()||!c.enabled||[1046.5,1318.5,1567.98].forEach((y,b)=>{window.setTimeout(()=>d(y,.6,(b-1)*.35,.14),b*95)})}function p(){if(!s)return;let y=s.currentTime,b=c.enabled?c.masterVol:0;e.gain.cancelScheduledValues(y),e.gain.setTargetAtTime(b,y,.08),t.gain.setTargetAtTime(c.musicVol,y,.06),n.gain.setTargetAtTime(c.ambientVol,y,.06),i.gain.setTargetAtTime(c.sfxVol,y,.06)}function x(y){if(!s||!c.enabled)return;let b=Ve(1.15-(y-5)/26,.45,1);t.gain.setTargetAtTime(c.musicVol*b,s.currentTime,.12)}function w(y,b){if(!y)return;let M=y.getContext("2d"),T=y.width,S=y.height;M.clearRect(0,0,T,S),M.strokeStyle="rgba(130, 108, 82, 0.25)",M.lineWidth=1,M.beginPath(),M.moveTo(0,S/2),M.lineTo(T,S/2),M.stroke();let E=(R,N,L,A)=>{M.strokeStyle=R,M.lineWidth=1.6,M.beginPath();let k=48;for(let V=0;V<=k;V++){let Y=V/k,X=Y*T,U=Math.sin(Y*Math.PI),W=Math.sin(Y*Math.PI*A+b*3.2+L)*U*N;if(o&&c.enabled){let q=new Uint8Array(o.frequencyBinCount);o.getByteTimeDomainData(q);let re=Math.floor(Y*(q.length-1)),Z=(q[re]-128)/128;W=W*.4+Z*S*.42*U}let K=S/2+W;V===0?M.moveTo(X,K):M.lineTo(X,K)}M.stroke()},v=c.enabled?S*.28*c.masterVol:S*.04;E("#D9A04B",v,0,5.2),E("#3D6A53",v*.65,1.4,7.6)}return{state:c,async toggle(y){let b=y!==void 0?y:!c.enabled;if(c.enabled=b,b&&h()){if(s.state==="suspended")try{await s.resume()}catch{}d(783.99,.55,0,.14)}return p(),Vn.info("\u5207\u6362\u7A7A\u95F4\u97F3\u6548\u5F00\u5173",{enabled:c.enabled}),c.enabled},setVolumes({master:y,music:b,ambient:M,sfx:T}){y!==void 0&&(c.masterVol=Ve(y,0,1)),b!==void 0&&(c.musicVol=Ve(b,0,1)),M!==void 0&&(c.ambientVol=Ve(M,0,1)),T!==void 0&&(c.sfxVol=Ve(T,0,1)),p()},playPaperRustle:m,playTrainWhistle:_,playBellBurst:g,playClockworkMorph(y=!0){if(!h()||!c.enabled)return;let b=s.currentTime;for(let v=0;v<8;v++){let R=s.createOscillator(),N=s.createGain(),L=b+v*.085,A=y?420+v*55:860-v*55;R.type="triangle",R.frequency.setValueAtTime(A,L),R.frequency.exponentialRampToValueAtTime(A*.55,L+.045),N.gain.setValueAtTime(.001,L),N.gain.linearRampToValueAtTime(.11,L+.006),N.gain.exponentialRampToValueAtTime(.001,L+.055),R.connect(N),N.connect(i),R.start(L),R.stop(L+.065)}let M=s.createBufferSource();M.buffer=r;let T=s.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(y?1100:1800,b+.15),T.frequency.exponentialRampToValueAtTime(y?2400:750,b+1.15),T.Q.value=1.6;let S=s.createGain();S.gain.setValueAtTime(.001,b+.12),S.gain.linearRampToValueAtTime(.16,b+.36),S.gain.exponentialRampToValueAtTime(.001,b+1.35),M.connect(T),T.connect(S),S.connect(i),M.start(b+.12),M.stop(b+1.4),(y?[392,493.88,587.33,783.99]:[523.25,659.25,783.99]).forEach((v,R)=>{window.setTimeout(()=>d(v,1.15,(R-1.5)*.22,.13),520+R*90)})},playMusicChord(){!h()||!c.enabled||[523.25,659.25,783.99,1046.5].forEach((y,b)=>{window.setTimeout(()=>d(y,1.1,(b-1.5)*.25,.15),b*110)})},playCelestialMorph(y=!0){if(!h()||!c.enabled)return;(y?[523.25,659.25,783.99,987.77,1318.5,1567.98]:[1318.5,987.77,783.99,659.25,523.25]).forEach((M,T)=>{window.setTimeout(()=>d(M,1.35,(T-2.5)*.2,.12),T*95)})},playCandyMorph(y=!0){if(!h()||!c.enabled)return;(y?[659.25,783.99,1046.5,1318.5,1567.98,2093]:[1567.98,1318.5,1046.5,783.99,659.25]).forEach((M,T)=>{window.setTimeout(()=>d(M,.95,(T-2.5)*.18,.11),T*78)})},playInkWinterMorph(y=!0){if(!h()||!c.enabled)return;(y?[523.25,587.33,659.25,783.99,880,1046.5]:[1046.5,880,783.99,659.25,587.33,523.25]).forEach((M,T)=>{window.setTimeout(()=>d(M,1.55,(T-2.5)*.22,.12),T*115)})},playAuroraMorph(y=!0){if(!h()||!c.enabled)return;(y?[783.99,987.77,1174.66,1479.98,1760,2349.32]:[1760,1479.98,1174.66,987.77,783.99]).forEach((M,T)=>{window.setTimeout(()=>d(M,1.65,(T-2.5)*.24,.1),T*92)})},updateSpatial:x,drawWaveform:w,dispose(){a&&clearTimeout(a),s&&s.close().catch(()=>{})}}}function Ur(s){let e=s;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}function Fr(s){let e=s;for(;e;){if(e.userData&&e.userData.clipIgnore)return!0;e=e.parent}return!1}function o0(s,e=64,t=[]){let n=s.geometry;if(!n||!n.attributes||!n.attributes.position)return t;let i=n.attributes.position,o=i.count;if(o===0)return t;let r=Math.max(1,Math.floor(o/e)),a=new z;for(let l=0;l<o;l+=r)a.fromBufferAttribute(i,l).applyMatrix4(s.matrixWorld),t.push(a.clone());return t}function Ix(s,e=.04){let t=new Pn,n=new Pn,i=!1;return s.traverse(o=>{!o.isMesh||!Ur(o)||Fr(o)||o.material&&o.material.transparent&&o.material.opacity<.35||o.geometry&&(o.geometry.boundingBox||o.geometry.computeBoundingBox(),n.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld),n.isEmpty()||(t.union(n),i=!0))}),!i||t.isEmpty()||e>0&&(t.expandByVector(new z(-e,-e*.5,-e)),t.min.x>=t.max.x||t.min.y>=t.max.y||t.min.z>=t.max.z)?null:t}function Dx(s,e){let t=Math.min(s.max.x,e.max.x)-Math.max(s.min.x,e.min.x),n=Math.min(s.max.y,e.max.y)-Math.max(s.min.y,e.min.y),i=Math.min(s.max.z,e.max.z)-Math.max(s.min.z,e.min.z);if(t<=0||n<=0||i<=0)return null;let o=Math.min(t,n,i),r=new z((Math.max(s.min.x,e.min.x)+Math.min(s.max.x,e.max.x))*.5,(Math.max(s.min.y,e.min.y)+Math.min(s.max.y,e.max.y))*.5,(Math.max(s.min.z,e.min.z)+Math.min(s.max.z,e.max.z))*.5);return{depth:o,overlap:[t,n,i],center:r}}function Us(s,e){if(!e)return{visibleInCamera:!0,ndc:null};let t=s.clone().project(e);return{visibleInCamera:t.z>=-1&&t.z<=1&&Math.abs(t.x)<=1.02&&Math.abs(t.y)<=1.02,ndc:[Number(t.x.toFixed(3)),Number(t.y.toFixed(3)),Number(t.z.toFixed(3))]}}function a0(s){let{bookRoot:e,leftPageSurface:t,rightPageSurface:n,spineCenterGroup:i,fxRoot:o,bookAngleDeg:r,bookHalfW:a,bookDepth:l,camera:c=null,label:h=`angle=${r}`,backTol:u=.05,overflowTol:d=.08,overlapTol:f=.14,checkSolidOverlap:m=!0}=s;e.updateMatrixWorld(!0),o&&o.updateMatrixWorld(!0);let _=t.matrixWorld.clone().invert(),g=n.matrixWorld.clone().invert(),p=[],x=(M,T,S)=>{let E=M.get(T);(!E||S.depth>E.depth)&&M.set(T,S)},w=new Map,y=new Map;if(r<=5){let M=[{tag:"left-content",node:t},{tag:"right-content",node:n},{tag:"spine-content",node:i}];for(let T of M)T.node&&T.node.traverse(S=>{if(!(!S.isMesh||Fr(S))&&Ur(S)){let E=new z;S.getWorldPosition(E),p.push({kind:"closed-leak",label:h,subject:S.name||T.tag,target:"closed-cover",depth:1,worldPos:[E.x,E.y,E.z],...Us(E,c),message:`0\xB0 \u5408\u62E2\u6001\u4E0B\u4ECD\u5B58\u5728\u53EF\u89C1\u5185\u90E8\u7F51\u683C ${S.name||T.tag}`})}});return p}let b=(M,T)=>{let S=T==="left"?_:g;M.traverse(E=>{if(!E.isMesh||!Ur(E)||Fr(E))return;let v=r0(E)||`${T}-mesh`,R=o0(E,48);for(let N of R){let L=N.clone().applyMatrix4(S);if(L.y<-u){let A=-L.y,k=Us(N,c);x(w,`${T}:${v}`,{kind:"book-back",label:h,subject:v,target:`${T}-book-back`,depth:A,worldPos:[N.x,N.y,N.z],...k,message:`${v} \u7A7F\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u80CC\u9762 depth=${A.toFixed(3)}`})}if(r>=165){let A=Math.abs(L.x)-(a+d),k=Math.abs(L.z)-(l*.5+d),V=Math.max(A,k);if(V>0){let Y=Us(N,c);x(y,`${T}:${v}`,{kind:"page-overflow",label:h,subject:v,target:`${T}-page-edge`,depth:V,worldPos:[N.x,N.y,N.z],...Y,message:`${v} \u6EA2\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u8FB9\u7F18 over=${V.toFixed(3)}`})}}else{let A=T==="left"?L.x-.18:-.18-L.x;if(A>d){let k=Us(N,c);x(w,`${T}-cross:${v}`,{kind:"vfold-clip",label:h,subject:v,target:`${T==="left"?"right":"left"}-page-plane`,depth:A,worldPos:[N.x,N.y,N.z],...k,message:`${v} \u7FFB\u4E66\u65F6\u8D8A\u8FC7\u4E66\u810A\u4E2D\u7F1D cross=${A.toFixed(3)}`})}}}})};b(t,"left"),b(n,"right"),i&&r>=25&&i.traverse(M=>{if(!M.isMesh||!Ur(M)||Fr(M))return;let T=r0(M)||"vfold-tree",S=o0(M,36);for(let E of S){let v=E.clone().applyMatrix4(_),R=E.clone().applyMatrix4(g);if(v.x<-.12&&v.y<-.14){let N=-v.y;x(w,`vfold-l:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"left-page-back",depth:N,worldPos:[E.x,E.y,E.z],...Us(E,c),message:`${T} \u7A7F\u5165\u5DE6\u4E66\u9875\u80CC\u9762 depth=${N.toFixed(3)}`})}if(R.x>.12&&R.y<-.14){let N=-R.y;x(w,`vfold-r:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"right-page-back",depth:N,worldPos:[E.x,E.y,E.z],...Us(E,c),message:`${T} \u7A7F\u5165\u53F3\u4E66\u9875\u80CC\u9762 depth=${N.toFixed(3)}`})}}});for(let M of w.values())p.push(M);for(let M of y.values())p.push(M);if(m&&r>=165){let M=[],T=new Set,S=E=>{E&&E.traverse(v=>{if(!v.userData||!v.userData.clipEntity||T.has(v)||!Ur(v)||Fr(v))return;T.add(v);let R=Ix(v,Number(v.userData.clipShrink??.05));R&&M.push({name:v.userData.clipEntity,category:v.userData.clipCategory||"solid",allowWith:v.userData.clipAllowWith||[],box:R})})};S(t),S(n),S(i),S(o);for(let E=0;E<M.length;E++)for(let v=E+1;v<M.length;v++){let R=M[E],N=M[v];if(Lx(R,N))continue;let L=Dx(R.box,N.box);if(!L||L.depth<f)continue;let A=Us(L.center,c);p.push({kind:"solid-overlap",label:h,subject:R.name,target:N.name,depth:L.depth,overlap:L.overlap.map(k=>Number(k.toFixed(3))),worldPos:[L.center.x,L.center.y,L.center.z],...A,message:`\u5B9E\u4F53\u7A7F\u6A21 ${R.name} <-> ${N.name} depth=${L.depth.toFixed(3)}`})}}return p}function r0(s){let e=s;for(;e;){if(e.userData&&e.userData.clipEntity)return e.userData.clipEntity;e=e.parent}return null}function Lx(s,e){return!!(s.name===e.name||s.allowWith.includes(e.name)||e.allowWith.includes(s.name)||s.allowWith.includes(e.category)||e.allowWith.includes(s.category)||s.category==="train"&&e.category==="train"||s.category==="pine"&&e.category==="pine"||s.category==="plaza"&&e.category==="plaza")}function l0(s){let e=new De;e.name="clipping-debug-markers",e.userData.clipIgnore=!0,s.add(e);let t=new Je(.22,12,12),n=new ct({color:16722731,transparent:!0,opacity:.82,depthTest:!1});return{show(i){this.clear();for(let o of i){let r=new H(t,n);r.position.set(o.worldPos[0],o.worldPos[1],o.worldPos[2]),r.renderOrder=999,e.add(r)}},clear(){for(;e.children.length>0;)e.remove(e.children[0])}}}var c0={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',sliders:'<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>',orbit:'<path d="M4.5 12a7.5 3.6 0 1 0 15 0a7.5 3.6 0 1 0 -15 0"/><path d="M12 4.5a7.5 7.5 0 0 1 6.7 4.2"/><path d="M16.2 8.7h2.7V6"/>',map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',soundOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 5.2L12 7.2l2.5-2M9.5 18.8L12 16.8l2.5 2"/>',book:'<path d="M12 6.5c-2.2-1.6-5.2-2-8-1.5v12.5c2.8-.5 5.8-.1 8 1.5 2.2-1.6 5.2-2 8-1.5V5c-2.8-.5-5.8-.1-8 1.5z"/><path d="M12 6.5V19"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',moon:'<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a5.8 5.8 0 0 0 10 10z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 4.2 1.8c-.9.7-1.8 1.2-1.8 2.4"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',scissors:'<circle cx="6.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="16.5" r="2.5"/><path d="M8.6 9L19 16.5M8.6 15L19 7.5"/>',play:'<path d="M7.5 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.8" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/>',prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',layers:'<path d="M12 4l8 4.2-8 4.3-8-4.3z"/><path d="M4 12.2l8 4.2 8-4.2"/><path d="M4 16.2l8 4.2 8-4.2"/>',pin:'<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',spark:'<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8z"/>',whistle:'<path d="M4 14.5a5 5 0 1 1 8.5 3.6H4z"/><path d="M12.5 12H20l-2-3h-5.5"/><path d="M16 5.5v2M19.5 6.5l-1.3 1.3"/>',compass:'<circle cx="12" cy="12" r="9"/><polygon points="12,6 14.4,12 12,18 9.6,12" fill="currentColor" stroke="none" opacity="0.22"/><path d="M12 6l2.4 6L12 18l-2.4-6z"/>'};function Hl(s){return`<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${c0[s]||c0.spark}</svg></span>`}function h0(s){s.innerHTML=`
    <div class="app-shell" data-theme="day" data-style="papercraft">
      <!-- 100% \u5168\u5C4F\u6C89\u6D78 3D \u89C6\u53E3 -->
      <main class="stage-full" id="viewport-frame">
        <canvas id="scene-canvas" aria-label="\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2 3D \u4EA4\u4E92\u753B\u5E03"></canvas>

        <!-- 3D \u5730\u6807\u5FAE\u5149\u4FE1\u6807\u5C42\uFF08\u65E0\u5F39\u7A97\uFF0C\u70B9\u51FB\u76F4\u63A5\u64AD\u653E\u5BF9\u5E94\u5730\u6807\u52A8\u753B\uFF09 -->
        <div class="beacon-layer" id="beacon-layer" aria-label="\u573A\u666F\u4E92\u52A8\u5730\u6807"></div>

        <!-- \u9876\u90E8\u5C45\u4E2D\uFF1A6 \u5927\u573A\u666F\u98CE\u683C\u60AC\u6D6E\u80F6\u56CA -->
        <nav class="ambient-theme-bar" aria-label="\u573A\u666F\u98CE\u683C\u53D8\u6362">
          ${Oo.map((o,r)=>`
            <button
              type="button"
              class="theme-chip${r===0?" is-active":""}"
              data-theme-btn="${o.id}"
              aria-pressed="${r===0?"true":"false"}"
            >
              <span class="theme-dot" aria-hidden="true"></span>
              <span>${o.shortName||o.name}</span>
            </button>`).join("")}
        </nav>

        <!-- \u6781\u8F7B\u72B6\u6001\u63D0\u793A\uFF08\u4EC5\u5F02\u5E38\u6062\u590D\u7B49\u5FC5\u8981\u65F6\u523B\u6DE1\u5165\uFF09 -->
        <div class="ambient-toast" id="toast" hidden role="status"></div>

        <!-- \u5E95\u90E8\u5C45\u4E2D\u4E00\u4F53\u5316\u6781\u8584\u60AC\u6D6E\u6761\uFF08\u65F6\u95F4\u8F74 \xB7 \u73AF\u7ED5\u4E0E\u8C03\u901F \xB7 \u58F0\u97F3\u5F00\u5173\uFF09 -->
        <section class="ambient-dock" aria-label="\u65F6\u95F4\u8F74\u3001\u73AF\u7ED5\u901F\u5EA6\u4E0E\u58F0\u97F3\u63A7\u5236">
          <!-- 1. \u663C\u591C\u65F6\u95F4\u8F74 -->
          <div class="dock-timeline">
            <span class="time-value" id="time-readout">16:12</span>
            <div class="timeline-track-wrap">
              <input
                type="range"
                id="slider-time"
                class="ambient-range time-range"
                min="6"
                max="24"
                step="0.05"
                value="16.2"
                aria-label="\u663C\u591C\u65F6\u95F4\u8F74"
              />
              <div class="time-ticks">
                <button type="button" class="time-tick" data-hour="7.0">\u6E05\u6668</button>
                <button type="button" class="time-tick" data-hour="13.5">\u5348\u540E</button>
                <button type="button" class="time-tick is-active" data-hour="16.5">\u9EC4\u660F</button>
                <button type="button" class="time-tick" data-hour="22.0">\u96EA\u591C</button>
              </div>
            </div>
          </div>

          <span class="dock-sep" aria-hidden="true"></span>

          <!-- 2. \u73AF\u7ED5\u5F00\u5173 + \u73AF\u7ED5\u901F\u5EA6\u6ED1\u6761 -->
          <div class="dock-orbit">
            <button
              type="button"
              class="orbit-toggle"
              id="btn-auto-orbit"
              aria-pressed="false"
              title="\u5F00\u542F\u6216\u6682\u505C 360\xB0 \u81EA\u52A8\u73AF\u7ED5"
            >
              ${Hl("orbit")}
              <span>\u73AF\u7ED5</span>
            </button>
            <input
              type="range"
              id="slider-orbit-speed"
              class="ambient-range speed-range"
              min="0.2"
              max="2.5"
              step="0.1"
              value="1.0"
              aria-label="\u73AF\u7ED5\u901F\u5EA6"
            />
            <span class="speed-value" id="val-orbit-speed">1.0x</span>
          </div>

          <span class="dock-sep" aria-hidden="true"></span>

          <!-- 3. \u58F0\u97F3\u5F00\u5173 -->
          <button
            type="button"
            class="sound-toggle"
            id="btn-toggle-audio"
            aria-pressed="false"
            aria-label="\u5F00\u542F\u6216\u5173\u95ED\u58F0\u97F3"
            title="\u5F00\u542F\u6216\u5173\u95ED\u7A7A\u95F4\u97F3\u6548"
          >
            ${Hl("soundOff")}
          </button>
        </section>
      </main>
    </div>
  `;let e=s.querySelector("#beacon-layer"),t=Wi.map(o=>{let r=document.createElement("button");return r.type="button",r.className="landmark-beacon",r.dataset.landmark=o.id,r.setAttribute("aria-label",`${o.shortName}\uFF1A${o.actionLabel}`),r.innerHTML=`<span class="beacon-ring"></span><span class="beacon-core"></span><span class="beacon-tip">${o.shortName}</span>`,e.appendChild(r),{landmark:o,el:r}}),n=o=>s.querySelector(o),i=null;return{el:{shell:n(".app-shell"),viewport:n("#viewport-frame"),canvas:n("#scene-canvas"),themeButtons:Array.from(s.querySelectorAll("[data-theme-btn]")),sliderTime:n("#slider-time"),timeReadout:n("#time-readout"),timeTicks:Array.from(s.querySelectorAll(".time-tick")),btnAutoOrbit:n("#btn-auto-orbit"),sliderOrbitSpeed:n("#slider-orbit-speed"),valOrbitSpeed:n("#val-orbit-speed"),btnToggleAudio:n("#btn-toggle-audio"),beaconItems:t,toast:n("#toast")},showToast(o){let r=n("#toast");r&&(r.textContent=o,r.hidden=!1,r.classList.add("is-visible"),clearTimeout(i),i=window.setTimeout(()=>{r.classList.remove("is-visible"),window.setTimeout(()=>{r.hidden=!0},220)},2200))},syncTimeUI(o){let r=ou(o),a=n("#slider-time"),l=(o-6)/18*100;a.value=String(o),a.style.setProperty("--pct",`${l.toFixed(1)}%`),n("#time-readout").textContent=Kf(o),s.querySelectorAll(".time-tick").forEach(u=>{let d=Number(u.dataset.hour);u.classList.toggle("is-active",ou(d).key===r.key)});let c=r.key==="night"||r.key==="twilight",h=n(".app-shell");h&&(h.dataset.theme=c?"night":"day")},syncThemeUI(o,r="papercraft",a=!1){let c=r!=="papercraft"&&(a||o>=.5)?r:"papercraft",h=n(".app-shell");h&&(h.dataset.style=c),s.querySelectorAll("[data-theme-btn]").forEach(u=>{let d=u.dataset.themeBtn===c;u.classList.toggle("is-active",d),u.setAttribute("aria-pressed",String(d))})},syncOrbitUI(o,r){let a=n("#btn-auto-orbit");a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o));let l=n("#slider-orbit-speed"),c=(r-.2)/(2.5-.2)*100;l.value=r.toFixed(1),l.style.setProperty("--pct",`${c.toFixed(1)}%`),n("#val-orbit-speed").textContent=`${r.toFixed(1)}x`},syncAudioUI(o){let r=n("#btn-toggle-audio");r.classList.toggle("is-active",o),r.setAttribute("aria-pressed",String(o)),r.innerHTML=Hl(o?"sound":"soundOff")},pulseBeacon(o){let r=t.find(a=>a.landmark.id===o);r&&(r.el.classList.remove("is-pulsing"),r.el.offsetWidth,r.el.classList.add("is-pulsing"))}}}var u0=21.8,Hx=6.2,d0=new z(0,9.5,19.3),f0=new z(0,1.15,.25);async function Nx(){let s=document.getElementById("app");if(!s)return;let e=h0(s),{el:t}=e,n=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent||"")||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),i=n?1:1.75,o=new Ba({canvas:t.canvas,antialias:!0,powerPreference:"default"});o.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),o.shadowMap.enabled=!0,o.shadowMap.type=n?ll:kh,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,o.toneMapping=Ar,o.toneMappingExposure=.96,o.outputColorSpace=gt;let r=new Ps,a=new bo(o),l=new gl,c=new H(new Et(18,18),new ct({color:16767382,side:rt}));c.position.set(0,12,6),c.lookAt(0,0,0);let h=new H(new Et(14,10),new ct({color:16759132,side:rt}));h.position.set(12,5,4),h.lookAt(0,0,0);let u=new H(new Et(14,12),new ct({color:3429762,side:rt}));u.position.set(-12,6,-6),u.lookAt(0,0,0),l.add(c,h,u);let d=a.fromScene(l,.04),f=new Ps;f.background=new ee(791590);let m=new H(new Et(18,14),new ct({color:16775922,side:rt}));m.position.set(10,11,10),m.lookAt(0,0,0);let _=new H(new Et(20,20),new ct({color:10665983,side:rt}));_.position.set(0,14,0),_.lookAt(0,0,0);let g=new H(new Et(16,12),new ct({color:8033023,side:rt}));g.position.set(-12,7,-8),g.lookAt(0,0,0);let p=new H(new Et(12,10),new ct({color:16770238,side:rt}));p.position.set(12,3,-4),p.lookAt(0,0,0),f.add(m,_,g,p);let x=a.fromScene(f,.035);r.environment=d.texture,r.environmentIntensity=.28;let w=new cn(36,16/9,.5,90);w.position.copy(d0);let y=1,b=new ml(w,t.canvas);b.target.copy(f0),b.enableDamping=!0,b.dampingFactor=.065,b.enablePan=!1,b.minDistance=Hx,b.maxDistance=u0,b.minPolarAngle=ks.degToRad(26),b.maxPolarAngle=ks.degToRad(64),b.autoRotate=!1,b.autoRotateSpeed=y*.9,b.update();let M=[],T=Jf(),S=ep(T,M),E=n?2:Math.min(8,o.capabilities.getMaxAnisotropy()||4),v=async()=>{if(window.location.protocol==="file:")return null;try{let oe=await new yl().loadAsync("./assets/env/victorian_studio.hdr?v=23");oe.mapping=fr;let Oe=a.fromEquirectangular(oe);return oe.dispose(),Oe}catch(oe){return Vn.warn("\u68DA\u62CD HDRI \u52A0\u8F7D\u5931\u8D25\uFF0C\u7EE7\u7EED\u4F7F\u7528\u7A0B\u5E8F\u5316\u73AF\u5883\u53CD\u5C04",{error:oe?.message||String(oe)}),null}},[R,N,L,A,k,V,Y]=await Promise.all([mp("./assets/models/",E),gp("./assets/models/",E),yp("./assets/models/",E,{isMobile:n}),_p("./assets/models/",E,{isMobile:n}),vp("./assets/models/",E,{isMobile:n}),Ep("./assets/models/",E,{isMobile:n}),v()]),X=Y?Y.texture:d.texture;Y&&(r.environment=Y.texture,d.dispose()),a.dispose();let U=(oe,Oe=0,Ge=0,lt=0)=>{let ht=Math.max(oe,Oe,Ge,lt)>=.35?x.texture:X;r.environment!==ht&&(r.environment=ht)},W=Jp(T,M,{leftPageSurface:S.leftPageSurface,rightPageSurface:S.rightPageSurface,spineCenterGroup:S.spineCenterGroup},R,N,L,A,k,V),K=Qp(r,T.softDotMap,{isMobile:n}),q=n0(o,r,w),re=s0();r.add(S.deskGroup),r.add(S.bookRoot),r.add(W.worldRoot),gs(S.deskGroup),q.setTiltShift(0);let Z=l0(r),ge=(oe=!0)=>{let Oe=a0({bookRoot:S.bookRoot,leftPageSurface:S.leftPageSurface,rightPageSurface:S.rightPageSurface,spineCenterGroup:S.spineCenterGroup,fxRoot:W.worldRoot,bookAngleDeg:J,bookHalfW:Ho,bookDepth:hi,camera:w,label:`live angle=${J.toFixed(1)}`}),Ge=Oe.filter(lt=>lt.visibleInCamera);return oe&&Z.show(Ge),{total:Oe.length,visible:Ge.length,findings:Ge}};window.__clippingKit={run:()=>ge(!1),highlight:()=>ge(!0),clear:()=>Z.clear()};let P=!1;t.canvas.addEventListener("webglcontextlost",oe=>{oe.preventDefault(),P=!0,Vn.warn("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u7B49\u5F85\u6D4F\u89C8\u5668\u6062\u590D"),e.showToast("\u56FE\u5F62\u6E32\u67D3\u4E0A\u4E0B\u6587\u6682\u65F6\u4E22\u5931\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u2026")}),t.canvas.addEventListener("webglcontextrestored",()=>{P=!1,Vn.info("WebGL \u4E0A\u4E0B\u6587\u5DF2\u6062\u590D\uFF0C\u91CD\u65B0\u7F16\u8BD1\u7740\u8272\u5668"),o.compile(r,w),e.showToast("\u753B\u9762\u5DF2\u6062\u590D")}),window.__perfStats=()=>({calls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?o.info.programs.length:0,geometries:o.info.memory.geometries,textures:o.info.memory.textures,contextLost:P});let C=new URLSearchParams(window.location.search),F=Number(C.get("hour")),j=(C.get("theme")||"").trim().toLowerCase(),ie=Oo.some(oe=>oe.id===j)?j:"",ye=Number.isFinite(F)&&F>=6&&F<=24?F:16.2,J=ie?180:68,fe=ie?{active:!1,from:180,to:180,t:1,dur:1.25}:{active:!0,from:68,to:180,t:0,dur:1.25},D=null,le={x:0,y:0};ie&&ie!=="papercraft"&&(W.setThemeProgress(1,ie),U(W.state.constellationProgress,W.state.candylandProgress,W.state.inkwinterProgress,W.state.auroraProgress));let ne=K.applyHour(ye,W,W.state.steampunkProgress,W.state.constellationProgress,W.state.candylandProgress,W.state.inkwinterProgress,W.state.auroraProgress);ie&&ie!=="papercraft"&&(o.toneMappingExposure=1.06);let $=S.updateOpenAngle(J);W.state.openAngleDeg=J,W.setSteampunkPrewarmVisible(!0),o.compile(r,w),W.setSteampunkPrewarmVisible(!1),e.syncTimeUI(ye),e.syncOrbitUI(b.autoRotate,y),e.syncAudioUI(re.state.enabled),e.syncThemeUI(W.state.themeProgress,W.state.themeId,!1),q.setBloomForNight(ne);function me(oe,Oe,Ge=.95){D={fromPos:w.position.clone(),toPos:new z(...oe),fromTarget:b.target.clone(),toTarget:new z(...Oe),t:0,dur:Ge}}function we(){me(d0.toArray(),f0.toArray(),.95),Vn.info("\u590D\u4F4D\u81F3\u9ED8\u8BA4\u5168\u666F\u89C6\u89D2")}function Ie(){let oe=W.state.skyWeights;U(oe.constellation,oe.candyland,oe.inkwinter,oe.aurora),ne=K.applyHour(ye,W,oe.steampunk,oe.constellation,oe.candyland,oe.inkwinter,oe.aurora),o.toneMappingExposure=Ae(.96,1.06,Math.max(oe.steampunk,oe.constellation,oe.candyland,oe.inkwinter,oe.aurora)),q.setBloomForNight(ne)}function I(oe){ye=Ve(oe,6,24),Ie(),e.syncTimeUI(ye)}function B(oe){let Oe={steampunk:W.steampunkAvailable,constellation:W.constellationAvailable,candyland:W.candylandAvailable,inkwinter:W.inkwinterAvailable,aurora:W.auroraAvailable};if(oe!=="papercraft"&&!Oe[oe]){e.showToast("\u8BE5\u4E3B\u9898\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF0C\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00");return}W.setTheme(oe),e.syncThemeUI(W.state.themeProgress,oe,!0),oe==="constellation"?re.playCelestialMorph(!0):oe==="steampunk"?re.playClockworkMorph(!0):oe==="candyland"?re.playCandyMorph(!0):oe==="inkwinter"?re.playInkWinterMorph(!0):oe==="aurora"?re.playAuroraMorph(!0):re.playCelestialMorph(!1),Vn.info("\u89E6\u53D1\u573A\u666F\u98CE\u683C\u8FC7\u6E21",{themeId:oe})}function pe(){let oe=Oo.map(Ge=>Ge.id).filter(Ge=>Ge==="papercraft"||Ge==="steampunk"&&W.steampunkAvailable||Ge==="constellation"&&W.constellationAvailable||Ge==="candyland"&&W.candylandAvailable||Ge==="inkwinter"&&W.inkwinterAvailable||Ge==="aurora"&&W.auroraAvailable),Oe=oe.indexOf(W.state.themeId);B(oe[(Oe+1)%oe.length])}function _e(oe){let Oe=Wi.find(Ge=>Ge.id===oe);Oe&&(W.triggerAction(Oe.actionKind),e.pulseBeacon(oe),Oe.actionKind==="train-whistle"?re.playTrainWhistle():Oe.actionKind==="tree-music"?re.playMusicChord():Oe.actionKind==="market-cheer"||Oe.actionKind==="pond-twirl"?re.playBellBurst():re.playPaperRustle(),Vn.info("\u76F4\u89E6\u64AD\u653E\u5730\u6807\u52A8\u753B",{landmarkId:oe,action:Oe.actionKind}))}t.themeButtons.forEach(oe=>{oe.addEventListener("click",()=>B(oe.dataset.themeBtn))}),t.sliderTime.addEventListener("input",oe=>I(Number(oe.target.value))),t.timeTicks.forEach(oe=>{oe.addEventListener("click",()=>I(Number(oe.dataset.hour)))}),t.btnAutoOrbit.addEventListener("click",()=>{b.autoRotate=!b.autoRotate,e.syncOrbitUI(b.autoRotate,y)}),t.sliderOrbitSpeed.addEventListener("input",oe=>{y=Ve(Number(oe.target.value),.2,2.5),b.autoRotateSpeed=y*.9,b.autoRotate||(b.autoRotate=!0),e.syncOrbitUI(b.autoRotate,y)}),t.btnToggleAudio.addEventListener("click",async()=>{let oe=await re.toggle();e.syncAudioUI(oe)}),t.beaconItems.forEach(({landmark:oe,el:Oe})=>{Oe.addEventListener("click",Ge=>{Ge.stopPropagation(),_e(oe.id)})});let Se=new rl,ae=new Be,be=(oe,Oe)=>{let Ge=t.canvas.getBoundingClientRect();ae.x=(oe-Ge.left)/Ge.width*2-1,ae.y=-((Oe-Ge.top)/Ge.height)*2+1,Se.setFromCamera(ae,w);let lt=Se.intersectObjects(W.interactiveMeshes,!1);return lt.length>0&&lt[0].object.userData.landmarkId||null};t.canvas.addEventListener("pointerdown",oe=>{le={x:oe.clientX,y:oe.clientY},D=null}),t.canvas.addEventListener("pointerup",oe=>{if(Math.hypot(oe.clientX-le.x,oe.clientY-le.y)>6)return;let Ge=be(oe.clientX,oe.clientY);Ge&&_e(Ge)});let de=0;t.canvas.addEventListener("pointermove",oe=>{if(oe.buttons!==0||W.state.themeAnimActive||fe.active)return;let Oe=performance.now();if(Oe-de<60)return;de=Oe;let Ge=be(oe.clientX,oe.clientY);t.canvas.style.cursor=Ge?"pointer":"grab"}),t.canvas.addEventListener("dblclick",oe=>{let Oe=be(oe.clientX,oe.clientY);Oe?_e(Oe):we()}),window.addEventListener("keydown",oe=>{if(!(oe.target&&["INPUT","TEXTAREA"].includes(oe.target.tagName))){if(oe.key==="t"||oe.key==="T")pe();else if(oe.key==="o"||oe.key==="O")t.btnAutoOrbit.click();else if(oe.key==="m"||oe.key==="M")t.btnToggleAudio.click();else if(oe.key==="r"||oe.key==="R")we();else if(oe.key>="1"&&oe.key<="6"){let Oe=Wi[Number(oe.key)-1];Oe&&_e(Oe.id)}}}),new URLSearchParams(window.location.search).get("clipping")==="1"&&window.setTimeout(()=>{let oe=ge(!0);Vn.info("\u7A7F\u6A21\u8C03\u8BD5\u6A21\u5F0F\u626B\u63CF\u5B8C\u6210",{visible:oe.visible,total:oe.total})},1800);let Q=1280,xe=720;function ue(){let oe=t.viewport.getBoundingClientRect(),Oe=Math.max(1,Math.floor(oe.width)),Ge=Math.max(1,Math.floor(oe.height)),lt=Math.min(window.devicePixelRatio||1,i),ot=Oe/Ge;Q=Oe,xe=Ge,w.aspect=ot,w.fov=ot<.75?50:ot<1?44:36,w.updateProjectionMatrix(),o.setPixelRatio(lt),o.setSize(Oe,Ge,!1),q.resize(Oe,Ge,lt)}new ResizeObserver(ue).observe(t.viewport),window.addEventListener("resize",ue),ue();let Ce=new z,Ue=new Po,Ne=0;function ke(){let oe=J>160;for(let Oe of t.beaconItems){if(!oe){Oe.el.hidden=!0;continue}if(Oe.landmark.id==="train"){let Ge=W.getTrainPosition();Ce.set(Ge.x,1.35,Ge.z)}else{let Ge=Oe.landmark.hotspotPos;Ce.set(Ge[0],Ge[1],Ge[2])}if(Ce.project(w),Ce.z>-1&&Ce.z<1){let Ge=(Ce.x*.5+.5)*Q,lt=(-Ce.y*.5+.5)*xe,ot=Ge>24&&Ge<Q-24&&lt>74&&lt<xe-92;Oe.el.hidden=!ot,ot&&(Oe.el.style.transform=`translate(${Ge.toFixed(1)}px, ${lt.toFixed(1)}px) translate(-50%, -50%)`)}else Oe.el.hidden=!0}}let Me=null,se=document.hidden,G=0,ce=!1;b.addEventListener("start",()=>{ce=!0}),b.addEventListener("end",()=>{ce=!1});function he(){se||Me!==null||(Me=requestAnimationFrame(He))}document.addEventListener("visibilitychange",()=>{se=document.hidden,se?Me!==null&&(cancelAnimationFrame(Me),Me=null):(Ue.getDelta(),he())});let Ee=0;function He(oe=0){if(Me=null,se||(he(),!(W.state.playing||ce||fe.active||!!D||b.autoRotate||W.state.themeAnimActive)&&oe-G<31))return;G=oe;let Ge=Math.min(Ue.getDelta(),.06),lt=Ue.elapsedTime;if(fe.active){fe.t+=Ge/fe.dur;let Gt=su(Math.min(1,fe.t));J=Ae(fe.from,fe.to,Gt),$=S.updateOpenAngle(J),W.state.openAngleDeg=J,fe.t>=1&&(fe.active=!1,J=fe.to,$=S.updateOpenAngle(J))}if(D){D.t+=Ge/D.dur;let Gt=su(Math.min(1,D.t));w.position.lerpVectors(D.fromPos,D.toPos,Gt),b.target.lerpVectors(D.fromTarget,D.toTarget,Gt),D.t>=1&&(D=null)}b.update();let ot=W.state.steampunkProgress,ht=W.state.constellationProgress,Vt=W.state.candylandProgress,ln=W.state.inkwinterProgress,Kt=W.state.auroraProgress,pt=W.state.skyWeights.papercraft+W.state.skyWeights.steampunk*2+W.state.skyWeights.constellation*3+W.state.skyWeights.candyland*4+W.state.skyWeights.inkwinter*5+W.state.skyWeights.aurora*6;K.update(lt),W.update(Ge,lt,ne,$),S.updateDeskAtmosphere(lt,ne,W.state.skyWeights);let ut=W.state.skyWeights.papercraft+W.state.skyWeights.steampunk*2+W.state.skyWeights.constellation*3+W.state.skyWeights.candyland*4+W.state.skyWeights.inkwinter*5+W.state.skyWeights.aurora*6;if((Math.abs(W.state.steampunkProgress-ot)>1e-5||Math.abs(W.state.constellationProgress-ht)>1e-5||Math.abs(W.state.candylandProgress-Vt)>1e-5||Math.abs(W.state.inkwinterProgress-ln)>1e-5||Math.abs(W.state.auroraProgress-Kt)>1e-5||Math.abs(ut-pt)>1e-5)&&(Ie(),(!W.state.themeAnimActive||oe-Ne>65)&&(Ne=oe,e.syncThemeUI(W.state.themeProgress,W.state.themeId,W.state.themeAnimActive))),Ee++,Ee>=(n?2:1)&&(Ee=0,o.shadowMap.needsUpdate=!0),q.render(),ke(),re.state.enabled){let Gt=w.position.distanceTo(b.target);re.updateSpatial(Gt)}}Vn.info("\u5168\u5C4F\u6C89\u6D78\u6781\u7B80 UI \u4E0E\u4E91\u6D77\u5706\u684C\u573A\u666F\u521D\u59CB\u5316\u5B8C\u6210",{landmarks:Wi.length,themes:Oo.length,maxDist:u0,glbLoaded:!!R}),he()}Nx();})();
