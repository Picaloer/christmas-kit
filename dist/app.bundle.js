(()=>{var Ih="170",Hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},c0=0,Xu=1,h0=2;var il=1,Lh=2,Di=3,Mi=0,kt=1,ut=2,Ei=0,lo=1,_t=2,Yu=3,$u=4,u0=5,Ss=100,d0=101,f0=102,p0=103,m0=104,g0=200,y0=201,v0=202,x0=203,fc=204,pc=205,_0=206,E0=207,M0=208,b0=209,w0=210,T0=211,S0=212,R0=213,A0=214,mc=0,gc=1,yc=2,po=3,vc=4,xc=5,_c=6,Ec=7,xf=0,C0=1,P0=2,ns=0,Dh=1,Hh=2,Nh=3,Bh=4,I0=5,Mr=6,kh=7,qu="attached",L0="detached",_f=300,mo=301,go=302,ar=303,Mc=304,sl=306,bi=1e3,ui=1001,lr=1002,Sn=1003,Oh=1004;var oo=1005;var jt=1006,tr=1007;var di=1008;var Oi=1009,Ef=1010,Mf=1011,cr=1012,Uh=1013,As=1014,In=1015,vn=1016,Fh=1017,zh=1018,yo=1020,bf=35902,wf=1021,Tf=1022,jn=1023,Sf=1024,Rf=1025,co=1026,vo=1027,Gh=1028,Vh=1029,Af=1030,Wh=1031;var Xh=1033,xa=33776,_a=33777,Ea=33778,Ma=33779,bc=35840,wc=35841,Tc=35842,Sc=35843,Rc=36196,Ac=37492,Cc=37496,Pc=37808,Ic=37809,Lc=37810,Dc=37811,Hc=37812,Nc=37813,Bc=37814,kc=37815,Oc=37816,Uc=37817,Fc=37818,zc=37819,Gc=37820,Vc=37821,ba=36492,Wc=36494,Xc=36495,Cf=36283,Yc=36284,$c=36285,qc=36286;var xo=2300,_o=2301,Pl=2302,ju=2400,Ku=2401,Zu=2402,D0=2500;var Pf=0,ol=1,br=2,H0=3200,N0=3201;var If=0,B0=1,es="",xt="srgb",xn="srgb-linear",rl="linear",Nt="srgb";var Fs=7680;var Ju=519,k0=512,O0=513,U0=514,Lf=515,F0=516,z0=517,G0=518,V0=519,jc=35044;var Qu="300 es",Bi=2e3,wa=2001,Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,ho=Math.PI/180,Eo=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function Yh(i,e){return(i%e+e)%e}function W0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function X0(i,e,t){return i!==e?(t-i)/(e-i):0}function nr(i,e,t){return(1-t)*i+t*e}function Y0(i,e,t,n){return nr(i,e,1-Math.exp(-t*n))}function $0(i,e=1){return e-Math.abs(Yh(i,e*2)-e)}function q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function j0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function K0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Z0(i,e){return i+Math.random()*(e-i)}function J0(i){return i*(.5-Math.random())}function Q0(i){i!==void 0&&(ed=i);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function em(i){return i*ho}function tm(i){return i*Eo}function nm(i){return(i&i-1)===0&&i!==0}function im(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function om(i,e,t,n,s){let o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),u=o((e-n)/2),d=r((e-n)/2),f=o((n-e)/2),m=r((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bs={DEG2RAD:ho,RAD2DEG:Eo,generateUUID:Kn,clamp:nn,euclideanModulo:Yh,mapLinear:W0,inverseLerp:X0,lerp:nr,damp:Y0,pingpong:$0,smoothstep:q0,smootherstep:j0,randInt:K0,randFloat:Z0,randFloatSpread:J0,seededRandom:Q0,degToRad:em,radToDeg:tm,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:sm,setQuaternionFromProperEuler:om,normalize:Bt,denormalize:hi},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class i{constructor(e,t,n,s,o,r,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c)}set(e,t,n,s,o,r,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],M=s[1],E=s[4],y=s[7],b=s[2],w=s[5],T=s[8];return o[0]=r*v+a*M+l*b,o[3]=r*g+a*E+l*w,o[6]=r*p+a*y+l*T,o[1]=c*v+h*M+u*b,o[4]=c*g+h*E+u*w,o[7]=c*p+h*y+u*T,o[2]=d*v+f*M+m*b,o[5]=d*g+f*E+m*w,o[8]=d*p+f*y+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*r)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*o-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*o)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Il.makeScale(e,t)),this}rotate(e){return this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new vt;function Df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rm(){let i=hr("canvas");return i.style.display="block",i}var td={};function Qo(i){i in td||(td[i]=!0,console.warn(i))}function am(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function lm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var wt={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Nt&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Nt&&(i.r=uo(i.r),i.g=uo(i.g),i.b=uo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?rl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nd=[.64,.33,.3,.6,.15,.06],id=[.2126,.7152,.0722],sd=[.3127,.329],od=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);wt.define({[xn]:{primaries:nd,whitePoint:sd,transfer:rl,toXYZ:od,fromXYZ:rd,luminanceCoefficients:id,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:nd,whitePoint:sd,transfer:Nt,toXYZ:od,fromXYZ:rd,luminanceCoefficients:id,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}});var zs,Kc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=hr("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ki(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hm=0,Ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ll(s[r].image)):o.push(Ll(s[r]))}else o=Ll(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var um=0,mn=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,o=jt,r=di,a=jn,l=Oi,c=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Kn(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=_f;mn.DEFAULT_ANISOTROPY=1;var Lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(f+1)/2,b=(p+1)/2,w=(h+d)/4,T=(u+v)/4,S=(m+g)/4;return E>y&&E>b?E<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(E),s=w/n,o=T/n):y>b?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=w/s,o=S/s):b<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(b),n=T/o,s=S/o),this.set(n,s,o,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends Ui{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ta(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sa=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jc=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=o[r+0],f=o[r+1],m=o[r+2],v=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*v,M=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let b=Math.sqrt(E),w=Math.atan2(b,p*M);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b}let y=a*M;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+v*y,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],m=o[r+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),d=l(n/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*n),h=2*(a*t-o*s),u=2*(o*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new z,ad=new sn,Ln=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ri):ri.fromBufferAttribute(o,r),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),Or.subVectors(this.max,Go),Gs.subVectors(e.a,Go),Vs.subVectors(e.b,Go),Ws.subVectors(e.c,Go),qi.subVectors(Vs,Gs),ji.subVectors(Ws,Vs),xs.subVectors(Gs,Ws);let t=[0,-qi.z,qi.y,0,-ji.z,ji.y,0,-xs.z,xs.y,qi.z,0,-qi.x,ji.z,0,-ji.x,xs.z,0,-xs.x,-qi.y,qi.x,0,-ji.y,ji.x,0,-xs.y,xs.x,0];return!Hl(t,Gs,Vs,Ws,Or)||(t=[1,0,0,0,1,0,0,0,1],!Hl(t,Gs,Vs,Ws,Or))?!1:(Ur.crossVectors(qi,ji),t=[Ur.x,Ur.y,Ur.z],Hl(t,Gs,Vs,Ws,Or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ri=[new z,new z,new z,new z,new z,new z,new z,new z],ri=new z,kr=new Ln,Gs=new z,Vs=new z,Ws=new z,qi=new z,ji=new z,xs=new z,Go=new z,Or=new z,Ur=new z,_s=new z;function Hl(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){_s.fromArray(i,o);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dm=new Ln,Vo=new z,Nl=new z,Vn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dm.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);let t=Vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Nl)),this.expandByPoint(Vo.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new z,Bl=new z,Fr=new z,Ki=new z,kl=new z,zr=new z,Ol=new z,Fi=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bl.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Bl);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Fr),a=Ki.dot(this.direction),l=-Ki.dot(Fr),c=Ki.lengthSq(),h=Math.abs(1-r*r),u,d,f,m;if(h>0)if(u=r*l-a,d=r*a-l,m=o*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bl).addScaledVector(Fr,d),f}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,o){kl.subVectors(t,e),zr.subVectors(n,e),Ol.crossVectors(kl,zr);let r=this.direction.dot(Ol),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ki.subVectors(this.origin,e);let l=a*this.direction.dot(zr.crossVectors(Ki,zr));if(l<0)return null;let c=a*this.direction.dot(kl.cross(Ki));if(c<0||l+c>r)return null;let h=-a*Ki.dot(Ol);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,o,r,a,l,c,h,u,d,f,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c,h,u,d,f,m,v,g)}set(e,t,n,s,o,r,a,l,c,h,u,d,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),o=1/Xs.setFromMatrixColumn(e,1).length(),r=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let d=r*h,f=r*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*a,t[4]=m*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=r*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*a,t[4]=-r*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*h,t[9]=v-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let d=r*h,f=r*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=r*l,f=r*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=r*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fm,e,pm)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Zi.crossVectors(n,zn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Zi.crossVectors(n,zn)),Zi.normalize(),Gr.crossVectors(zn,Zi),s[0]=Zi.x,s[4]=Gr.x,s[8]=zn.x,s[1]=Zi.y,s[5]=Gr.y,s[9]=zn.y,s[2]=Zi.z,s[6]=Gr.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],M=n[3],E=n[7],y=n[11],b=n[15],w=s[0],T=s[4],S=s[8],_=s[12],x=s[1],P=s[5],k=s[9],U=s[13],R=s[2],F=s[6],V=s[10],$=s[14],H=s[3],X=s[7],te=s[11],q=s[15];return o[0]=r*w+a*x+l*R+c*H,o[4]=r*T+a*P+l*F+c*X,o[8]=r*S+a*k+l*V+c*te,o[12]=r*_+a*U+l*$+c*q,o[1]=h*w+u*x+d*R+f*H,o[5]=h*T+u*P+d*F+f*X,o[9]=h*S+u*k+d*V+f*te,o[13]=h*_+u*U+d*$+f*q,o[2]=m*w+v*x+g*R+p*H,o[6]=m*T+v*P+g*F+p*X,o[10]=m*S+v*k+g*V+p*te,o[14]=m*_+v*U+g*$+p*q,o[3]=M*w+E*x+y*R+b*H,o[7]=M*T+E*P+y*F+b*X,o[11]=M*S+E*k+y*V+b*te,o[15]=M*_+E*U+y*$+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+o*l*u-s*c*u-o*a*d+n*c*d+s*a*f-n*l*f)+v*(+t*l*f-t*c*d+o*r*d-s*r*f+s*c*h-o*l*h)+g*(+t*c*u-t*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*r*u-n*r*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],M=u*g*c-v*d*c+v*l*f-a*g*f-u*l*p+a*d*p,E=m*d*c-h*g*c-m*l*f+r*g*f+h*l*p-r*d*p,y=h*v*c-m*u*c+m*a*f-r*v*f-h*a*p+r*u*p,b=m*u*l-h*v*l-m*a*d+r*v*d+h*a*g-r*u*g,w=t*M+n*E+s*y+o*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=M*T,e[1]=(v*d*o-u*g*o-v*s*f+n*g*f+u*s*p-n*d*p)*T,e[2]=(a*g*o-v*l*o+v*s*c-n*g*c-a*s*p+n*l*p)*T,e[3]=(u*l*o-a*d*o-u*s*c+n*d*c+a*s*f-n*l*f)*T,e[4]=E*T,e[5]=(h*g*o-m*d*o+m*s*f-t*g*f-h*s*p+t*d*p)*T,e[6]=(m*l*o-r*g*o-m*s*c+t*g*c+r*s*p-t*l*p)*T,e[7]=(r*d*o-h*l*o+h*s*c-t*d*c-r*s*f+t*l*f)*T,e[8]=y*T,e[9]=(m*u*o-h*v*o-m*n*f+t*v*f+h*n*p-t*u*p)*T,e[10]=(r*v*o-m*a*o+m*n*c-t*v*c-r*n*p+t*a*p)*T,e[11]=(h*a*o-r*u*o-h*n*c+t*u*c+r*n*f-t*a*f)*T,e[12]=b*T,e[13]=(h*v*s-m*u*s+m*n*d-t*v*d-h*n*g+t*u*g)*T,e[14]=(m*a*s-r*v*s-m*n*l+t*v*l+r*n*g-t*a*g)*T,e[15]=(r*u*s-h*a*s+h*n*l-t*u*l-r*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,m=o*u,v=r*h,g=r*u,p=a*u,M=l*c,E=l*h,y=l*u,b=n.x,w=n.y,T=n.z;return s[0]=(1-(v+p))*b,s[1]=(f+y)*b,s[2]=(m-E)*b,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+p))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(m+E)*T,s[9]=(g-M)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=Xs.set(s[0],s[1],s[2]).length(),r=Xs.set(s[4],s[5],s[6]).length(),a=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],ai.copy(this);let c=1/o,h=1/r,u=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Bi){let l=this.elements,c=2*o/(t-e),h=2*o/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,m;if(a===Bi)f=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===wa)f=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Bi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(r-o),d=(t+e)*c,f=(n+s)*h,m,v;if(a===Bi)m=(r+o)*u,v=-2*u;else if(a===wa)m=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xs=new z,ai=new at,fm=new z(0,0,0),pm=new z(1,1,1),Zi=new z,Gr=new z,zn=new z,ld=new at,cd=new sn,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mm=0,hd=new z,Ys=new sn,Ci=new at,Vr=new z,Wo=new z,gm=new z,ym=new sn,ud=new z(1,0,0),dd=new z(0,1,0),fd=new z(0,0,1),pd={type:"added"},vm={type:"removed"},$s={type:"childadded",child:null},Ul={type:"childremoved",child:null},Tt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Rn,n=new sn,s=new z(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new vt}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(fd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Wo,Vr,this.up):Ci.lookAt(Vr,Wo,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vm),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new z(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new z,Pi=new z,Fl=new z,Ii=new z,qs=new z,js=new z,md=new z,zl=new z,Gl=new z,Vl=new z,Wl=new Lt,Xl=new Lt,Yl=new Lt,Hi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){li.subVectors(s,t),Pi.subVectors(n,t),Fl.subVectors(e,t);let r=li.dot(li),a=li.dot(Pi),l=li.dot(Fl),c=Pi.dot(Pi),h=Pi.dot(Fl),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(r*h-a*l)*d;return o.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,o,r,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ii.x),l.addScaledVector(r,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,o,r){return Wl.setScalar(0),Xl.setScalar(0),Yl.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),Yl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Wl,o.x),r.addScaledVector(Xl,o.y),r.addScaledVector(Yl,o.z),r}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Pi.subVectors(e,t),li.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),li.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;qs.subVectors(s,n),js.subVectors(o,n),zl.subVectors(e,n);let l=qs.dot(zl),c=js.dot(zl);if(l<=0&&c<=0)return t.copy(n);Gl.subVectors(e,s);let h=qs.dot(Gl),u=js.dot(Gl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(qs,r);Vl.subVectors(e,o);let f=qs.dot(Vl),m=js.dot(Vl);if(m>=0&&f<=m)return t.copy(o);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(js,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return md.subVectors(o,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(md,a);let p=1/(g+v+d);return r=v*p,a=d*p,t.copy(n).addScaledVector(qs,r).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function $l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Yh(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=$l(r,o,e+1/3),this.g=$l(r,o,e),this.b=$l(r,o,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=xt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return wt.fromWorkingColorSpace(Tn.copy(this),e),Math.round(nn(Tn.r*255,0,255))*65536+Math.round(nn(Tn.g*255,0,255))*256+Math.round(nn(Tn.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,o=Tn.b,r=Math.max(n,s,o),a=Math.min(n,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=xt){wt.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Wr);let n=nr(Ji.h,Wr.h,t),s=nr(Ji.s,Wr.s,t),o=nr(Ji.l,Wr.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ve;ve.NAMES=Hf;var xm=0,Bn=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Kn(),this.name="",this.blending=lo,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ht=class extends Bn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ni=_m();function _m(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,o[l]=c|h}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:o,exponentTable:r,offsetTable:a}}function Em(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=nn(i,-65504,65504),Ni.floatView[0]=i;let e=Ni.uint32View[0],t=e>>23&511;return Ni.baseTable[t]+((e&8388607)>>Ni.shiftTable[t])}function Mm(i){let e=i>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[e]+(i&1023)]+Ni.exponentTable[e],Ni.floatView[0]}var wr={toHalfFloat:Em,fromHalfFloat:Mm},tn=new z,Xr=new De,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),o=Bt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jc&&(e.usage=this.usage),e}};var Ra=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Aa=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},bm=0,qn=new at,ql=new Tt,Ks=new z,Gn=new Ln,Xo=new Ln,pn=new z,Ze=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?Aa:Ra)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new vt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ot(n,3))}else{for(let n=0,s=t.count;n<s;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Gn.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Gn.min,Xo.min),Gn.expandByPoint(pn),pn.addVectors(Gn.max,Xo.max),Gn.expandByPoint(pn)):(Gn.expandByPoint(Xo.min),Gn.expandByPoint(Xo.max))}Gn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)pn.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(e,c),pn.add(Ks)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new z,l[S]=new z;let c=new z,h=new z,u=new z,d=new De,f=new De,m=new De,v=new z,g=new z;function p(S,_,x){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,x),d.fromBufferAttribute(o,S),f.fromBufferAttribute(o,_),m.fromBufferAttribute(o,x),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[S].add(v),a[_].add(v),a[x].add(v),l[S].add(g),l[_].add(g),l[x].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let S=0,_=M.length;S<_;++S){let x=M[S],P=x.start,k=x.count;for(let U=P,R=P+k;U<R;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let E=new z,y=new z,b=new z,w=new z;function T(S){b.fromBufferAttribute(s,S),w.copy(b);let _=a[S];E.copy(_),E.sub(b.multiplyScalar(b.dot(_))).normalize(),y.crossVectors(w,_);let P=y.dot(l[S])<0?-1:1;r.setXYZW(S,E.x,E.y,E.z,P)}for(let S=0,_=M.length;S<_;++S){let x=M[S],P=x.start,k=x.count;for(let U=P,R=P+k;U<R;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,o=new z,r=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new nt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gd=new at,Es=new Fi,Yr=new Vn,yd=new z,$r=new z,qr=new z,jr=new z,jl=new z,Kr=new z,vd=new z,Zr=new z,D=class extends Tt{constructor(e=new Ze,t=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){Kr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],u=o[l];h!==0&&(jl.fromBufferAttribute(u,e),r?Kr.addScaledVector(jl,h):Kr.addScaledVector(jl.sub(t),h))}t.add(Kr)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(o),Es.copy(e.ray).recast(e.near),!(Yr.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Yr,yd)===null||Es.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(gd.copy(o).invert(),Es.copy(e.ray).applyMatrix4(gd),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=r[g.materialIndex],M=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,b=E;y<b;y+=3){let w=a.getX(y),T=a.getX(y+1),S=a.getX(y+2);s=Jr(this,p,e,n,c,h,u,w,T,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let M=a.getX(g),E=a.getX(g+1),y=a.getX(g+2);s=Jr(this,r,e,n,c,h,u,M,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=r[g.materialIndex],M=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,b=E;y<b;y+=3){let w=y,T=y+1,S=y+2;s=Jr(this,p,e,n,c,h,u,w,T,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let M=g,E=g+1,y=g+2;s=Jr(this,r,e,n,c,h,u,M,E,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function wm(i,e,t,n,s,o,r,a){let l;if(e.side===kt?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,e.side===Mi,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:i}}function Jr(i,e,t,n,s,o,r,a,l,c){i.getVertexPosition(a,$r),i.getVertexPosition(l,qr),i.getVertexPosition(c,jr);let h=wm(i,e,t,n,$r,qr,jr,vd);if(h){let u=new z;Hi.getBarycoord(vd,$r,qr,jr,u),s&&(h.uv=Hi.getInterpolatedAttribute(s,a,l,c,u,new De)),o&&(h.uv1=Hi.getInterpolatedAttribute(o,a,l,c,u,new De)),r&&(h.normal=Hi.getInterpolatedAttribute(r,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};Hi.getNormal($r,qr,jr,d.normal),h.face=d,h.barycoord=u}return h}var it=class i extends Ze{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,r,o,0),m("z","y","x",1,-1,n,t,-e,r,o,1),m("x","z","y",1,1,e,n,t,s,r,2),m("x","z","y",1,-1,e,n,-t,s,r,3),m("x","y","z",1,-1,e,t,n,s,o,4),m("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function m(v,g,p,M,E,y,b,w,T,S,_){let x=y/T,P=b/S,k=y/2,U=b/2,R=w/2,F=T+1,V=S+1,$=0,H=0,X=new z;for(let te=0;te<V;te++){let q=te*P-U;for(let K=0;K<F;K++){let he=K*x-k;X[v]=he*M,X[g]=q*E,X[p]=R,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[p]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(K/T),u.push(1-te/S),$+=1}}for(let te=0;te<S;te++)for(let q=0;q<T;q++){let K=d+q+F*te,he=d+q+F*(te+1),J=d+(q+1)+F*(te+1),fe=d+(q+1)+F*te;l.push(K,he,fe),l.push(he,J,fe),H+=6}a.addGroup(f,H,_),f+=H,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=Mo(i[t]);for(let s in n)e[s]=n[s]}return e}function Tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var hs={clone:Mo,merge:Pn},Sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Bn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sm,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mo(e.uniforms),this.uniformsGroups=Tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ca=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new z,xd=new De,_d=new De,cn=class extends Ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,xd,_d),t.subVectors(_d,xd)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ho*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,Js=1,Qc=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Zs,Js,e,t);s.layers=this.layers,this.add(s);let o=new cn(Zs,Js,e,t);o.layers=this.layers,this.add(o);let r=new cn(Zs,Js,e,t);r.layers=this.layers,this.add(r);let a=new cn(Zs,Js,e,t);a.layers=this.layers,this.add(a);let l=new cn(Zs,Js,e,t);l.layers=this.layers,this.add(l);let c=new cn(Zs,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Pa=class extends mn{constructor(e,t,n,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:mo,super(e,t,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eh=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new it(5,5,5),o=new gt({name:"CubemapFromEquirect",uniforms:Mo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Ei});o.uniforms.tEquirect.value=t;let r=new D(s,o),a=t.minFilter;return t.minFilter===di&&(t.minFilter=jt),new Qc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},Kl=new z,Am=new z,Cm=new vt,ci=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kl.subVectors(n,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Kl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cm.getNormalMatrix(e),s=this.coplanarPoint(Kl).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new Vn,Qr=new z,dr=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,o=new ci,r=new ci){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bi){let n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],M=s[13],E=s[14],y=s[15];if(n[0].setComponents(l-o,d-c,g-f,y-p).normalize(),n[1].setComponents(l+o,d+c,g+f,y+p).normalize(),n[2].setComponents(l+r,d+h,g+m,y+M).normalize(),n[3].setComponents(l-r,d-h,g-m,y-M).normalize(),n[4].setComponents(l-a,d-u,g-v,y-E).normalize(),t===Bi)n[5].setComponents(l+a,d+u,g+v,y+E).normalize();else if(t===wa)n[5].setComponents(a,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){return Ms.center.set(0,0,0),Ms.radius=.7071067811865476,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bf(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Pm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var Et=class i extends Ze{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let M=p*d-r;for(let E=0;E<c;E++){let y=E*u-o;m.push(y,-M,0),v.push(0,0,1),g.push(E/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let E=M+c*p,y=M+c*(p+1),b=M+1+c*(p+1),w=M+1+c*p;f.push(E,y,w),f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,tg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Cg=`struct PhysicalMaterial {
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
}`,Pg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,my=`float getShadowMask() {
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
}`,gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,_y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,My=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,by=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iy=`uniform sampler2D t2D;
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`#include <common>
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
}`,ky=`#if DEPTH_PACKING == 3200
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
}`,Oy=`#define DISTANCE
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
}`,Uy=`#define DISTANCE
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,$y=`#define LAMBERT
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
}`,qy=`#define MATCAP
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
}`,jy=`#define MATCAP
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
}`,Ky=`#define NORMAL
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
}`,Zy=`#define NORMAL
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
}`,Jy=`#define PHONG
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
}`,Qy=`#define PHONG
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
}`,e1=`#define STANDARD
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
}`,t1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,i1=`#define TOON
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
}`,s1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 color;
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
}`,l1=`uniform float rotation;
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
}`,c1=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Im,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Hm,alphatest_fragment:Nm,alphatest_pars_fragment:Bm,aomap_fragment:km,aomap_pars_fragment:Om,batching_pars_vertex:Um,batching_vertex:Fm,begin_vertex:zm,beginnormal_vertex:Gm,bsdfs:Vm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:qm,clipping_planes_vertex:jm,color_fragment:Km,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:Qm,common:eg,cube_uv_reflection_fragment:tg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:og,emissivemap_pars_fragment:rg,colorspace_fragment:ag,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:dg,envmap_physical_pars_fragment:bg,envmap_vertex:fg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:yg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:xg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:Eg,lights_pars_begin:Mg,lights_toon_fragment:wg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Sg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Bg,map_fragment:kg,map_pars_fragment:Og,map_particle_fragment:Ug,map_particle_pars_fragment:Fg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Vg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:Yg,morphtarget_vertex:$g,normal_fragment_begin:qg,normal_fragment_maps:jg,normal_pars_fragment:Kg,normal_pars_vertex:Zg,normal_vertex:Jg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ty,clearcoat_pars_fragment:ny,iridescence_pars_fragment:iy,opaque_fragment:sy,packing:oy,premultiplied_alpha_fragment:ry,project_vertex:ay,dithering_fragment:ly,dithering_pars_fragment:cy,roughnessmap_fragment:hy,roughnessmap_pars_fragment:uy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:fy,shadowmap_vertex:py,shadowmask_pars_fragment:my,skinbase_vertex:gy,skinning_pars_vertex:yy,skinning_vertex:vy,skinnormal_vertex:xy,specularmap_fragment:_y,specularmap_pars_fragment:Ey,tonemapping_fragment:My,tonemapping_pars_fragment:by,transmission_fragment:wy,transmission_pars_fragment:Ty,uv_pars_fragment:Sy,uv_pars_vertex:Ry,uv_vertex:Ay,worldpos_vertex:Cy,background_vert:Py,background_frag:Iy,backgroundCube_vert:Ly,backgroundCube_frag:Dy,cube_vert:Hy,cube_frag:Ny,depth_vert:By,depth_frag:ky,distanceRGBA_vert:Oy,distanceRGBA_frag:Uy,equirect_vert:Fy,equirect_frag:zy,linedashed_vert:Gy,linedashed_frag:Vy,meshbasic_vert:Wy,meshbasic_frag:Xy,meshlambert_vert:Yy,meshlambert_frag:$y,meshmatcap_vert:qy,meshmatcap_frag:jy,meshnormal_vert:Ky,meshnormal_frag:Zy,meshphong_vert:Jy,meshphong_frag:Qy,meshphysical_vert:e1,meshphysical_frag:t1,meshtoon_vert:n1,meshtoon_frag:i1,points_vert:s1,points_frag:o1,shadow_vert:r1,shadow_frag:a1,sprite_vert:l1,sprite_frag:c1},Ye={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},_i={basic:{uniforms:Pn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Pn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new ve(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Pn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Pn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Pn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new ve(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Pn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Pn([Ye.points,Ye.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Pn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Pn([Ye.common,Ye.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Pn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Pn([Ye.sprite,Ye.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:Pn([Ye.common,Ye.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:Pn([Ye.lights,Ye.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};_i.physical={uniforms:Pn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var ea={r:0,b:0,g:0},bs=new Rn,h1=new at;function u1(i,e,t,n,s,o,r){let a=new ve(0),l=o===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let E=M.isScene===!0?M.background:null;return E&&E.isTexture&&(E=(M.backgroundBlurriness>0?t:e).get(E)),E}function v(M){let E=!1,y=m(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,E){let y=m(E);y&&(y.isCubeTexture||y.mapping===sl)?(h===void 0&&(h=new D(new it(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Mo(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bs.copy(E.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(bs)),h.material.toneMapped=wt.getTransfer(y.colorSpace)!==Nt,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new D(new Et(2,2),new gt({name:"BackgroundMaterial",uniforms:Mo(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=wt.getTransfer(y.colorSpace)!==Nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,E){M.getRGB(ea,Nf(i)),n.buffers.color.setClear(ea.r,ea.g,ea.b,E,r)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),l=E,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:g}}function d1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),o=s,r=!1;function a(x,P,k,U,R){let F=!1,V=u(U,k,P);o!==V&&(o=V,c(o.object)),F=f(x,U,k,R),F&&m(x,U,k,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,y(x,P,k,U),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,P,k){let U=k.wireframe===!0,R=n[x.id];R===void 0&&(R={},n[x.id]=R);let F=R[P.id];F===void 0&&(F={},R[P.id]=F);let V=F[U];return V===void 0&&(V=d(l()),F[U]=V),V}function d(x){let P=[],k=[],U=[];for(let R=0;R<t;R++)P[R]=0,k[R]=0,U[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:U,object:x,attributes:{},index:null}}function f(x,P,k,U){let R=o.attributes,F=P.attributes,V=0,$=k.getAttributes();for(let H in $)if($[H].location>=0){let te=R[H],q=F[H];if(q===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(q=x.instanceColor)),te===void 0||te.attribute!==q||q&&te.data!==q.data)return!0;V++}return o.attributesNum!==V||o.index!==U}function m(x,P,k,U){let R={},F=P.attributes,V=0,$=k.getAttributes();for(let H in $)if($[H].location>=0){let te=F[H];te===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(te=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(te=x.instanceColor));let q={};q.attribute=te,te&&te.data&&(q.data=te.data),R[H]=q,V++}o.attributes=R,o.attributesNum=V,o.index=U}function v(){let x=o.newAttributes;for(let P=0,k=x.length;P<k;P++)x[P]=0}function g(x){p(x,0)}function p(x,P){let k=o.newAttributes,U=o.enabledAttributes,R=o.attributeDivisors;k[x]=1,U[x]===0&&(i.enableVertexAttribArray(x),U[x]=1),R[x]!==P&&(i.vertexAttribDivisor(x,P),R[x]=P)}function M(){let x=o.newAttributes,P=o.enabledAttributes;for(let k=0,U=P.length;k<U;k++)P[k]!==x[k]&&(i.disableVertexAttribArray(k),P[k]=0)}function E(x,P,k,U,R,F,V){V===!0?i.vertexAttribIPointer(x,P,k,R,F):i.vertexAttribPointer(x,P,k,U,R,F)}function y(x,P,k,U){v();let R=U.attributes,F=k.getAttributes(),V=P.defaultAttributeValues;for(let $ in F){let H=F[$];if(H.location>=0){let X=R[$];if(X===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),X!==void 0){let te=X.normalized,q=X.itemSize,K=e.get(X);if(K===void 0)continue;let he=K.buffer,J=K.type,fe=K.bytesPerElement,A=J===i.INT||J===i.UNSIGNED_INT||X.gpuType===Uh;if(X.isInterleavedBufferAttribute){let C=X.data,O=C.stride,Y=X.offset;if(C.isInstancedInterleavedBuffer){for(let j=0;j<H.locationSize;j++)p(H.location+j,C.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let j=0;j<H.locationSize;j++)g(H.location+j);i.bindBuffer(i.ARRAY_BUFFER,he);for(let j=0;j<H.locationSize;j++)E(H.location+j,q/H.locationSize,J,te,O*fe,(Y+q/H.locationSize*j)*fe,A)}else{if(X.isInstancedBufferAttribute){for(let C=0;C<H.locationSize;C++)p(H.location+C,X.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let C=0;C<H.locationSize;C++)g(H.location+C);i.bindBuffer(i.ARRAY_BUFFER,he);for(let C=0;C<H.locationSize;C++)E(H.location+C,q/H.locationSize,J,te,q*fe,q/H.locationSize*C*fe,A)}}else if(V!==void 0){let te=V[$];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(H.location,te);break;case 3:i.vertexAttrib3fv(H.location,te);break;case 4:i.vertexAttrib4fv(H.location,te);break;default:i.vertexAttrib1fv(H.location,te)}}}}M()}function b(){S();for(let x in n){let P=n[x];for(let k in P){let U=P[k];for(let R in U)h(U[R].object),delete U[R];delete P[k]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;let P=n[x.id];for(let k in P){let U=P[k];for(let R in U)h(U[R].object),delete U[R];delete P[k]}delete n[x.id]}function T(x){for(let P in n){let k=n[P];if(k[x.id]===void 0)continue;let U=k[x.id];for(let R in U)h(U[R].object),delete U[R];delete k[x.id]}}function S(){_(),r=!0,o!==s&&(o=s,c(o.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function f1(i,e,t){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];t.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function p1(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==jn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let S=T===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Oi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==In&&!S)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:b,maxSamples:w}}function m1(i){let e=this,t=null,n=0,s=!1,o=!1,r=new ci,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||o&&!g)o?h(null):c();else{let M=o?0:n,E=M*4,y=p.clippingState||null;l.value=y,y=h(m,d,E,f);for(let b=0;b!==E;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,y=f;E!==v;++E,y+=4)r.copy(u[E]).applyMatrix4(M,a),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function g1(i){let e=new WeakMap;function t(r,a){return a===ar?r.mapping=mo:a===Mc&&(r.mapping=go),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===ar||a===Mc)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new eh(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var is=class extends Ca{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ro=4,Ed=[.125,.215,.35,.446,.526,.582],Rs=20,Zl=new is,Md=new ve,Jl=null,Ql=0,ec=0,tc=!1,Ts=(1+Math.sqrt(5))/2,Qs=1/Ts,bd=[new z(-Ts,Qs,0),new z(Ts,Qs,0),new z(-Qs,0,Ts),new z(Qs,0,Ts),new z(0,Ts,-Qs),new z(0,Ts,Qs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],bo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jl,Ql,ec),this._renderer.xr.enabled=tc,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:vn,format:jn,colorSpace:xn,depthBuffer:!1},s=wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wd(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y1(o)),this._blurMaterial=v1(o,e,t)}return s}_compileMaterial(e){let t=new D(this._lodPlanes[0],e);this._renderer.compile(t,Zl)}_sceneToCubeUV(e,t,n,s){let a=new cn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Md),h.toneMapping=ns,h.autoClear=!1;let f=new ht({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),m=new D(new it,f),v=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(Md),v=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let E=this._cubeSize;ta(s,M*E,p>2?E:0,E,E),h.setRenderTarget(s),v&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===mo||e.mapping===go;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new D(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,Zl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=bd[(s-o-1)%bd.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new D(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Rs-1),v=o/m,g=isFinite(o)?1+Math.floor(h*v):Rs;g>Rs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Rs}`);let p=[],M=0;for(let T=0;T<Rs;++T){let S=T/v,_=Math.exp(-S*S/2);p.push(_),T===0?M+=_:T<g&&(M+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=m,d.mipInt.value=E-n;let y=this._sizeLods[s],b=3*y*(s>E-ro?s-E+ro:0),w=4*(this._cubeSize-y);ta(t,b,w,3*y,2*y),l.setRenderTarget(t),l.render(u,Zl)}};function y1(i){let e=[],t=[],n=[],s=i,o=i-ro+1+Ed.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let l=1/a;r>i-ro?l=Ed[r-i+ro-1]:r===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,M=new Float32Array(v*m*f),E=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,S=w>2?0:-1,_=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];M.set(_,v*m*w),E.set(d,g*m*w);let x=[w,w,w,w,w,w];y.set(x,p*m*w)}let b=new Ze;b.setAttribute("position",new nt(M,v)),b.setAttribute("uv",new nt(E,g)),b.setAttribute("faceIndex",new nt(y,p)),e.push(b),s>ro&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wd(i,e,t){let n=new En(i,e,t);return n.texture.mapping=sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function v1(i,e,t){let n=new Float32Array(Rs),s=new z(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$h(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Td(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Sd(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function $h(){return`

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
	`}function x1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ar||l===Mc,h=l===mo||l===go;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new bo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new bo(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function _1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function E1(i,e,t,n){let s={},o=new WeakMap;function r(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}d.removeEventListener("dispose",r),delete s[d.id];let f=o.get(d);f&&(e.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let v=f[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let E=0,y=M.length;E<y;E+=3){let b=M[E+0],w=M[E+1],T=M[E+2];d.push(b,w,w,T,T,b)}}else if(m!==void 0){let M=m.array;v=m.version;for(let E=0,y=M.length/3-1;E<y;E+=3){let b=E+0,w=E+1,T=E+2;d.push(b,w,w,T,T,b)}}else return;let g=new(Df(d)?Aa:Ra)(d,1);g.version=v;let p=o.get(u);p&&e.remove(p),o.set(u,g)}function h(u){let d=o.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function M1(i,e,t){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,o,d*r),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,o,d*r,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*v[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function b1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function w1(i,e,t){let n=new WeakMap,s=new Lt;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*b*4*u),T=new Sa(w,y,b,u);T.type=In,T.needsUpdate=!0;let S=E*4;for(let x=0;x<u;x++){let P=g[x],k=p[x],U=M[x],R=y*b*4*x;for(let F=0;F<P.count;F++){let V=F*S;f===!0&&(s.fromBufferAttribute(P,F),w[R+V+0]=s.x,w[R+V+1]=s.y,w[R+V+2]=s.z,w[R+V+3]=0),m===!0&&(s.fromBufferAttribute(k,F),w[R+V+4]=s.x,w[R+V+5]=s.y,w[R+V+6]=s.z,w[R+V+7]=0),v===!0&&(s.fromBufferAttribute(U,F),w[R+V+8]=s.x,w[R+V+9]=s.y,w[R+V+10]=s.z,w[R+V+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new De(y,b)},n.set(a,d),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function T1(i,e,t,n){let s=new WeakMap;function o(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}var Ia=class extends mn{constructor(e,t,n,s,o,r,a,l,c,h=co){if(h!==co&&h!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===co&&(n=As),n===void 0&&h===vo&&(n=yo),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kf=new mn,Rd=new Ia(1,1),Of=new Sa,Uf=new Jc,Ff=new Pa,Ad=[],Cd=[],Pd=new Float32Array(16),Id=new Float32Array(9),Ld=new Float32Array(4);function Io(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=Ad[s];if(o===void 0&&(o=new Float32Array(s),Ad[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function al(i,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function S1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function P1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),un(t,n)}}function I1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),un(t,n)}}function L1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),un(t,n)}}function D1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function k1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Rd.compareFunction=Lf,o=Rd):o=kf,t.setTexture2D(e||o,s)}function G1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Uf,s)}function V1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ff,s)}function W1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Of,s)}function X1(i){switch(i){case 5126:return S1;case 35664:return R1;case 35665:return A1;case 35666:return C1;case 35674:return P1;case 35675:return I1;case 35676:return L1;case 5124:case 35670:return D1;case 35667:case 35671:return H1;case 35668:case 35672:return N1;case 35669:case 35673:return B1;case 5125:return k1;case 36294:return O1;case 36295:return U1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return W1}}function Y1(i,e){i.uniform1fv(this.addr,e)}function $1(i,e){let t=Io(e,this.size,2);i.uniform2fv(this.addr,t)}function q1(i,e){let t=Io(e,this.size,3);i.uniform3fv(this.addr,t)}function j1(i,e){let t=Io(e,this.size,4);i.uniform4fv(this.addr,t)}function K1(i,e){let t=Io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z1(i,e){let t=Io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function J1(i,e){let t=Io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q1(i,e){i.uniform1iv(this.addr,e)}function ev(i,e){i.uniform2iv(this.addr,e)}function tv(i,e){i.uniform3iv(this.addr,e)}function nv(i,e){i.uniform4iv(this.addr,e)}function iv(i,e){i.uniform1uiv(this.addr,e)}function sv(i,e){i.uniform2uiv(this.addr,e)}function ov(i,e){i.uniform3uiv(this.addr,e)}function rv(i,e){i.uniform4uiv(this.addr,e)}function av(i,e,t){let n=this.cache,s=e.length,o=al(t,s);hn(n,o)||(i.uniform1iv(this.addr,o),un(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||kf,o[r])}function lv(i,e,t){let n=this.cache,s=e.length,o=al(t,s);hn(n,o)||(i.uniform1iv(this.addr,o),un(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Uf,o[r])}function cv(i,e,t){let n=this.cache,s=e.length,o=al(t,s);hn(n,o)||(i.uniform1iv(this.addr,o),un(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Ff,o[r])}function hv(i,e,t){let n=this.cache,s=e.length,o=al(t,s);hn(n,o)||(i.uniform1iv(this.addr,o),un(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Of,o[r])}function uv(i){switch(i){case 5126:return Y1;case 35664:return $1;case 35665:return q1;case 35666:return j1;case 35674:return K1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return Q1;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return ov;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X1(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function Dd(i,e){i.seq.push(e),i.map[e.id]=e}function dv(i,e,t){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let o=nc.exec(n),r=nc.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Dd(t,c===void 0?new th(a,i,e):new nh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ih(a),Dd(t,u)),t=u}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);dv(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fv=37297,pv=0;function mv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}var Nd=new vt;function gv(i){wt._getMatrix(Nd,wt.workingColorSpace,i);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case rl:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+mv(i.getShaderSource(e),r)}else return s}function yv(i,e){let t=gv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vv(i,e){let t;switch(e){case Dh:t="Linear";break;case Hh:t="Reinhard";break;case Nh:t="Cineon";break;case Bh:t="ACESFilmic";break;case Mr:t="AgX";break;case kh:t="Neutral";break;case I0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var na=new z;function xv(){wt.getLuminanceCoefficients(na);let i=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Ev(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function er(i){return i!==""}function kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(bv,Tv)}var wv=new Map;function Tv(i,e){let t=Mt[e];if(t===void 0){let n=wv.get(e);if(n!==void 0)t=Mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sh(t)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(i){return i.replace(Sv,Rv)}function Rv(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Av(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===il?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function Cv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mo:case go:e="ENVMAP_TYPE_CUBE";break;case sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function Iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xf:e="ENVMAP_BLENDING_MULTIPLY";break;case C0:e="ENVMAP_BLENDING_MIX";break;case P0:e="ENVMAP_BLENDING_ADD";break}return e}function Lv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Dv(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=Av(t),c=Cv(t),h=Pv(t),u=Iv(t),d=Lv(t),f=_v(t),m=Ev(o),v=s.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(er).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(er).join(`
`),p.length>0&&(p+=`
`)):(g=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?Mt.tonemapping_pars_fragment:"",t.toneMapping!==ns?vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,yv("linearToOutputTexel",t.outputColorSpace),xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(er).join(`
`)),r=sh(r),r=kd(r,t),r=Od(r,t),a=sh(a),a=kd(a,t),a=Od(a,t),r=Ud(r),a=Ud(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=M+g+r,y=M+p+a,b=Hd(s,s.VERTEX_SHADER,E),w=Hd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(b).trim(),R=s.getShaderInfoLog(w).trim(),F=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,w);else{let $=Bd(s,b,"vertex"),H=Bd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+$+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(U===""||R==="")&&(V=!1);V&&(P.diagnostics={runnable:F,programLog:k,vertexShader:{log:U,prefix:g},fragmentShader:{log:R,prefix:p}})}s.deleteShader(b),s.deleteShader(w),S=new fo(s,v),_=Mv(s,v)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,fv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}var Hv=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rh(e),t.set(e,n)),n}},rh=class{constructor(e){this.id=Hv++,this.code=e,this.usedTimes=0}};function Nv(i,e,t,n,s,o,r){let a=new ur,l=new oh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,x,P,k,U){let R=k.fog,F=U.geometry,V=_.isMeshStandardMaterial?k.environment:null,$=(_.isMeshStandardMaterial?t:e).get(_.envMap||V),H=$&&$.mapping===sl?$.image.height:null,X=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=te!==void 0?te.length:0,K=0;F.morphAttributes.position!==void 0&&(K=1),F.morphAttributes.normal!==void 0&&(K=2),F.morphAttributes.color!==void 0&&(K=3);let he,J,fe,A;if(X){let ct=_i[X];he=ct.vertexShader,J=ct.fragmentShader}else he=_.vertexShader,J=_.fragmentShader,l.update(_),fe=l.getVertexShaderID(_),A=l.getFragmentShaderID(_);let C=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),Y=U.isInstancedMesh===!0,j=U.isBatchedMesh===!0,ue=!!_.map,ee=!!_.matcap,W=!!$,L=!!_.aoMap,se=!!_.lightMap,Z=!!_.bumpMap,ae=!!_.normalMap,ye=!!_.displacementMap,Ae=!!_.emissiveMap,Ie=!!_.metalnessMap,B=!!_.roughnessMap,I=_.anisotropy>0,ne=_.clearcoat>0,oe=_.dispersion>0,Me=_.iridescence>0,Q=_.sheen>0,Te=_.transmission>0,re=I&&!!_.anisotropyMap,pe=ne&&!!_.clearcoatMap,Se=ne&&!!_.clearcoatNormalMap,Ee=ne&&!!_.clearcoatRoughnessMap,He=Me&&!!_.iridescenceMap,Be=Me&&!!_.iridescenceThicknessMap,ze=Q&&!!_.sheenColorMap,Ue=Q&&!!_.sheenRoughnessMap,ie=!!_.specularMap,_e=!!_.specularColorMap,Fe=!!_.specularIntensityMap,G=Te&&!!_.transmissionMap,me=Te&&!!_.thicknessMap,le=!!_.gradientMap,xe=!!_.alphaMap,Le=_.alphaTest>0,ke=!!_.alphaHash,Ke=!!_.extensions,dt=ns;_.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(dt=i.toneMapping);let ft={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:he,fragmentShader:J,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:A,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:j,batchingColor:j&&U._colorsTexture!==null,instancing:Y,instancingColor:Y&&U.instanceColor!==null,instancingMorph:Y&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:C===null?i.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xn,alphaToCoverage:!!_.alphaToCoverage,map:ue,matcap:ee,envMap:W,envMapMode:W&&$.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:se,bumpMap:Z,normalMap:ae,displacementMap:d&&ye,emissiveMap:Ae,normalMapObjectSpace:ae&&_.normalMapType===B0,normalMapTangentSpace:ae&&_.normalMapType===If,metalnessMap:Ie,roughnessMap:B,anisotropy:I,anisotropyMap:re,clearcoat:ne,clearcoatMap:pe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ee,dispersion:oe,iridescence:Me,iridescenceMap:He,iridescenceThicknessMap:Be,sheen:Q,sheenColorMap:ze,sheenRoughnessMap:Ue,specularMap:ie,specularColorMap:_e,specularIntensityMap:Fe,transmission:Te,transmissionMap:G,thicknessMap:me,gradientMap:le,opaque:_.transparent===!1&&_.blending===lo&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:Le,alphaHash:ke,combine:_.combine,mapUv:ue&&v(_.map.channel),aoMapUv:L&&v(_.aoMap.channel),lightMapUv:se&&v(_.lightMap.channel),bumpMapUv:Z&&v(_.bumpMap.channel),normalMapUv:ae&&v(_.normalMap.channel),displacementMapUv:ye&&v(_.displacementMap.channel),emissiveMapUv:Ae&&v(_.emissiveMap.channel),metalnessMapUv:Ie&&v(_.metalnessMap.channel),roughnessMapUv:B&&v(_.roughnessMap.channel),anisotropyMapUv:re&&v(_.anisotropyMap.channel),clearcoatMapUv:pe&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Se&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(_.sheenRoughnessMap.channel),specularMapUv:ie&&v(_.specularMap.channel),specularColorMapUv:_e&&v(_.specularColorMap.channel),specularIntensityMapUv:Fe&&v(_.specularIntensityMap.channel),transmissionMapUv:G&&v(_.transmissionMap.channel),thicknessMapUv:me&&v(_.thicknessMap.channel),alphaMapUv:xe&&v(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ae||I),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(ue||xe),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:O,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:K,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:ue&&_.map.isVideoTexture===!0&&wt.getTransfer(_.map.colorSpace)===Nt,decodeVideoTextureEmissive:Ae&&_.emissiveMap.isVideoTexture===!0&&wt.getTransfer(_.emissiveMap.colorSpace)===Nt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ut,flipSided:_.side===kt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)x.push(P),x.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(M(x,_),E(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function M(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function E(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let x=m[_.type],P;if(x){let k=_i[x];P=hs.clone(k.uniforms)}else P=_.uniforms;return P}function b(_,x){let P;for(let k=0,U=h.length;k<U;k++){let R=h[k];if(R.cacheKey===x){P=R,++P.usedTimes;break}}return P===void 0&&(P=new Dv(i,x,_,o),h.push(P)),P}function w(_){if(--_.usedTimes===0){let x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function T(_){l.remove(_)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:S}}function Bv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function kv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gd(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(u,d,f,m,v,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,d,f,m,v,g){let p=r(u,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,m,v,g){let p=r(u,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||kv),n.length>1&&n.sort(d||zd),s.length>1&&s.sort(d||zd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function Ov(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new Gd,i.set(n,[r])):s>=o.length?(r=new Gd,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ve};break;case"SpotLight":t={position:new z,direction:new z,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zv=0;function Gv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vv(i){let e=new Uv,t=Fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,o=new at,r=new at;function a(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,M=0,E=0,y=0,b=0,w=0,T=0;c.sort(Gv);for(let _=0,x=c.length;_<x;_++){let P=c[_],k=P.color,U=P.intensity,R=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*U,u+=k.g*U,d+=k.b*U;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],U);T++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,H=t.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=V,f++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(k).multiplyScalar(U),V.distance=R,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[v]=V;let $=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,$.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=$.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=F,y++}v++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(k).multiplyScalar(U),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=V,g++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let $=P.shadow,H=t.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=P.shadow.matrix,E++}n.point[m]=V,m++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(U),V.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==f||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==M||S.numPointShadows!==E||S.numSpotShadows!==y||S.numSpotMaps!==b||S.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,S.directionalLength=f,S.pointLength=m,S.spotLength=v,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=M,S.numPointShadows=E,S.numSpotShadows=y,S.numSpotMaps=b,S.numLightProbes=T,n.version=zv++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let E=c[p];if(E.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(E.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(E.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(g),r.identity(),o.copy(E.matrixWorld),o.premultiply(g),r.extractRotation(o),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(E.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Vd(i){let e=new Vv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Wv(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new Vd(i),e.set(s,[a])):o>=r.length?(a=new Vd(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ah=class extends Bn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lh=class extends Bn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`;function $v(i,e,t){let n=new dr,s=new De,o=new De,r=new Lt,a=new ah({depthPacking:N0}),l=new lh,c={},h=t.maxTextureSize,u={[Mi]:kt,[kt]:Mi,[ut]:ut},d=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Xv,fragmentShader:Yv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new D(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let p=this.type;this.render=function(w,T,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let _=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ei),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=p!==Di&&this.type===Di,R=p===Di&&this.type!==Di;for(let F=0,V=w.length;F<V;F++){let $=w[F],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let X=H.getFrameExtents();if(s.multiply(X),o.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/X.x),s.x=o.x*X.x,H.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/X.y),s.y=o.y*X.y,H.mapSize.y=o.y)),H.map===null||U===!0||R===!0){let q=this.type!==Di?{minFilter:Sn,magFilter:Sn}:{};H.map!==null&&H.map.dispose(),H.map=new En(s.x,s.y,q),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let te=H.getViewportCount();for(let q=0;q<te;q++){let K=H.getViewport(q);r.set(o.x*K.x,o.y*K.y,o.x*K.z,o.y*K.w),k.viewport(r),H.updateMatrices($,q),n=H.getFrustum(),y(T,S,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===Di&&M(H,S),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,x,P)};function M(w,T){let S=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new En(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,S,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,S,f,v,null)}function E(w,T,S,_){let x=null,P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)x=P;else if(x=S.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=x.uuid,U=T.uuid,R=c[k];R===void 0&&(R={},c[k]=R);let F=R[U];F===void 0&&(F=x.clone(),R[U]=F,T.addEventListener("dispose",b)),x=F}if(x.visible=T.visible,x.wireframe=T.wireframe,_===Di?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,S.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let k=i.properties.get(x);k.light=S}return x}function y(w,T,S,_,x){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let U=e.update(w),R=w.material;if(Array.isArray(R)){let F=U.groups;for(let V=0,$=F.length;V<$;V++){let H=F[V],X=R[H.materialIndex];if(X&&X.visible){let te=E(w,X,_,x);w.onBeforeShadow(i,w,T,S,U,te,H),i.renderBufferDirect(S,null,U,te,w,H),w.onAfterShadow(i,w,T,S,U,te,H)}}}else if(R.visible){let F=E(w,R,_,x);w.onBeforeShadow(i,w,T,S,U,F,null),i.renderBufferDirect(S,null,U,F,w,null),w.onAfterShadow(i,w,T,S,U,F,null)}}let k=w.children;for(let U=0,R=k.length;U<R;U++)y(k[U],T,S,_,x)}function b(w){w.target.removeEventListener("dispose",b);for(let S in c){let _=c[S],x=w.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}var qv={[mc]:gc,[yc]:_c,[vc]:Ec,[po]:xc,[gc]:mc,[_c]:yc,[Ec]:vc,[xc]:po};function jv(i,e){function t(){let G=!1,me=new Lt,le=null,xe=new Lt(0,0,0,0);return{setMask:function(Le){le!==Le&&!G&&(i.colorMask(Le,Le,Le,Le),le=Le)},setLocked:function(Le){G=Le},setClear:function(Le,ke,Ke,dt,ft){ft===!0&&(Le*=dt,ke*=dt,Ke*=dt),me.set(Le,ke,Ke,dt),xe.equals(me)===!1&&(i.clearColor(Le,ke,Ke,dt),xe.copy(me))},reset:function(){G=!1,le=null,xe.set(-1,0,0,0)}}}function n(){let G=!1,me=!1,le=null,xe=null,Le=null;return{setReversed:function(ke){if(me!==ke){let Ke=e.get("EXT_clip_control");me?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let dt=Le;Le=null,this.setClear(dt)}me=ke},getReversed:function(){return me},setTest:function(ke){ke?C(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(ke){le!==ke&&!G&&(i.depthMask(ke),le=ke)},setFunc:function(ke){if(me&&(ke=qv[ke]),xe!==ke){switch(ke){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case po:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case xc:i.depthFunc(i.GEQUAL);break;case _c:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=ke}},setLocked:function(ke){G=ke},setClear:function(ke){Le!==ke&&(me&&(ke=1-ke),i.clearDepth(ke),Le=ke)},reset:function(){G=!1,le=null,xe=null,Le=null,me=!1}}}function s(){let G=!1,me=null,le=null,xe=null,Le=null,ke=null,Ke=null,dt=null,ft=null;return{setTest:function(ct){G||(ct?C(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(ct){me!==ct&&!G&&(i.stencilMask(ct),me=ct)},setFunc:function(ct,lt,$t){(le!==ct||xe!==lt||Le!==$t)&&(i.stencilFunc(ct,lt,$t),le=ct,xe=lt,Le=$t)},setOp:function(ct,lt,$t){(ke!==ct||Ke!==lt||dt!==$t)&&(i.stencilOp(ct,lt,$t),ke=ct,Ke=lt,dt=$t)},setLocked:function(ct){G=ct},setClear:function(ct){ft!==ct&&(i.clearStencil(ct),ft=ct)},reset:function(){G=!1,me=null,le=null,xe=null,Le=null,ke=null,Ke=null,dt=null,ft=null}}}let o=new t,r=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,E=null,y=null,b=null,w=null,T=new ve(0,0,0),S=0,_=!1,x=null,P=null,k=null,U=null,R=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=$>=2);let X=null,te={},q=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),he=new Lt().fromArray(q),J=new Lt().fromArray(K);function fe(G,me,le,xe){let Le=new Uint8Array(4),ke=i.createTexture();i.bindTexture(G,ke),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<le;Ke++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(me+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return ke}let A={};A[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),A[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),A[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),C(i.DEPTH_TEST),r.setFunc(po),Z(!1),ae(Xu),C(i.CULL_FACE),L(Ei);function C(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function O(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Y(G,me){return u[G]!==me?(i.bindFramebuffer(G,me),u[G]=me,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function j(G,me){let le=f,xe=!1;if(G){le=d.get(me),le===void 0&&(le=[],d.set(me,le));let Le=G.textures;if(le.length!==Le.length||le[0]!==i.COLOR_ATTACHMENT0){for(let ke=0,Ke=Le.length;ke<Ke;ke++)le[ke]=i.COLOR_ATTACHMENT0+ke;le.length=Le.length,xe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,xe=!0);xe&&i.drawBuffers(le)}function ue(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let ee={[Ss]:i.FUNC_ADD,[d0]:i.FUNC_SUBTRACT,[f0]:i.FUNC_REVERSE_SUBTRACT};ee[p0]=i.MIN,ee[m0]=i.MAX;let W={[g0]:i.ZERO,[y0]:i.ONE,[v0]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[w0]:i.SRC_ALPHA_SATURATE,[M0]:i.DST_COLOR,[_0]:i.DST_ALPHA,[x0]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[b0]:i.ONE_MINUS_DST_COLOR,[E0]:i.ONE_MINUS_DST_ALPHA,[T0]:i.CONSTANT_COLOR,[S0]:i.ONE_MINUS_CONSTANT_COLOR,[R0]:i.CONSTANT_ALPHA,[A0]:i.ONE_MINUS_CONSTANT_ALPHA};function L(G,me,le,xe,Le,ke,Ke,dt,ft,ct){if(G===Ei){v===!0&&(O(i.BLEND),v=!1);return}if(v===!1&&(C(i.BLEND),v=!0),G!==u0){if(G!==g||ct!==_){if((p!==Ss||y!==Ss)&&(i.blendEquation(i.FUNC_ADD),p=Ss,y=Ss),ct)switch(G){case lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _t:i.blendFunc(i.ONE,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _t:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,E=null,b=null,w=null,T.set(0,0,0),S=0,g=G,_=ct}return}Le=Le||me,ke=ke||le,Ke=Ke||xe,(me!==p||Le!==y)&&(i.blendEquationSeparate(ee[me],ee[Le]),p=me,y=Le),(le!==M||xe!==E||ke!==b||Ke!==w)&&(i.blendFuncSeparate(W[le],W[xe],W[ke],W[Ke]),M=le,E=xe,b=ke,w=Ke),(dt.equals(T)===!1||ft!==S)&&(i.blendColor(dt.r,dt.g,dt.b,ft),T.copy(dt),S=ft),g=G,_=!1}function se(G,me){G.side===ut?O(i.CULL_FACE):C(i.CULL_FACE);let le=G.side===kt;me&&(le=!le),Z(le),G.blending===lo&&G.transparent===!1?L(Ei):L(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),o.setMask(G.colorWrite);let xe=G.stencilWrite;a.setTest(xe),xe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ae(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(G){x!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),x=G)}function ae(G){G!==c0?(C(i.CULL_FACE),G!==P&&(G===Xu?i.cullFace(i.BACK):G===h0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),P=G}function ye(G){G!==k&&(V&&i.lineWidth(G),k=G)}function Ae(G,me,le){G?(C(i.POLYGON_OFFSET_FILL),(U!==me||R!==le)&&(i.polygonOffset(me,le),U=me,R=le)):O(i.POLYGON_OFFSET_FILL)}function Ie(G){G?C(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function B(G){G===void 0&&(G=i.TEXTURE0+F-1),X!==G&&(i.activeTexture(G),X=G)}function I(G,me,le){le===void 0&&(X===null?le=i.TEXTURE0+F-1:le=X);let xe=te[le];xe===void 0&&(xe={type:void 0,texture:void 0},te[le]=xe),(xe.type!==G||xe.texture!==me)&&(X!==le&&(i.activeTexture(le),X=le),i.bindTexture(G,me||A[G]),xe.type=G,xe.texture=me)}function ne(){let G=te[X];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function oe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function He(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(G){he.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),he.copy(G))}function Ue(G){J.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function ie(G,me){let le=c.get(me);le===void 0&&(le=new WeakMap,c.set(me,le));let xe=le.get(G);xe===void 0&&(xe=i.getUniformBlockIndex(me,G.name),le.set(G,xe))}function _e(G,me){let xe=c.get(me).get(G);l.get(me)!==xe&&(i.uniformBlockBinding(me,xe,G.__bindingPointIndex),l.set(me,xe))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,te={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,M=null,E=null,y=null,b=null,w=null,T=new ve(0,0,0),S=0,_=!1,x=null,P=null,k=null,U=null,R=null,he.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:C,disable:O,bindFramebuffer:Y,drawBuffers:j,useProgram:ue,setBlending:L,setMaterial:se,setFlipSided:Z,setCullFace:ae,setLineWidth:ye,setPolygonOffset:Ae,setScissorTest:Ie,activeTexture:B,bindTexture:I,unbindTexture:ne,compressedTexImage2D:oe,compressedTexImage3D:Me,texImage2D:He,texImage3D:Be,updateUBOMapping:ie,uniformBlockBinding:_e,texStorage2D:Se,texStorage3D:Ee,texSubImage2D:Q,texSubImage3D:Te,compressedTexSubImage2D:re,compressedTexSubImage3D:pe,scissor:ze,viewport:Ue,reset:Fe}}function Wd(i,e,t,n){let s=Kv(n);switch(t){case wf:return i*e;case Sf:return i*e;case Rf:return i*e*2;case Gh:return i*e/s.components*s.byteLength;case Vh:return i*e/s.components*s.byteLength;case Af:return i*e*2/s.components*s.byteLength;case Wh:return i*e*2/s.components*s.byteLength;case Tf:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case Xh:return i*e*4/s.components*s.byteLength;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:case Sc:return Math.max(i,16)*Math.max(e,8)/4;case bc:case Tc:return Math.max(i,8)*Math.max(e,8)/2;case Rc:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ba:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cf:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $c:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kv(i){switch(i){case Oi:case Ef:return{byteLength:1,components:1};case cr:case Mf:case vn:return{byteLength:2,components:1};case Fh:case zh:return{byteLength:2,components:4};case As:case Uh:case In:return{byteLength:4,components:1};case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zv(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,I){return f?new OffscreenCanvas(B,I):hr("canvas")}function v(B,I,ne){let oe=1,Me=Ie(B);if((Me.width>ne||Me.height>ne)&&(oe=ne/Math.max(Me.width,Me.height)),oe<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Q=Math.floor(oe*Me.width),Te=Math.floor(oe*Me.height);u===void 0&&(u=m(Q,Te));let re=I?m(Q,Te):u;return re.width=Q,re.height=Te,re.getContext("2d").drawImage(B,0,0,Q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+Q+"x"+Te+")."),re}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),B;return B}function g(B){return B.generateMipmaps}function p(B){i.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(B,I,ne,oe,Me=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Q=I;if(I===i.RED&&(ne===i.FLOAT&&(Q=i.R32F),ne===i.HALF_FLOAT&&(Q=i.R16F),ne===i.UNSIGNED_BYTE&&(Q=i.R8)),I===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(Q=i.R8UI),ne===i.UNSIGNED_SHORT&&(Q=i.R16UI),ne===i.UNSIGNED_INT&&(Q=i.R32UI),ne===i.BYTE&&(Q=i.R8I),ne===i.SHORT&&(Q=i.R16I),ne===i.INT&&(Q=i.R32I)),I===i.RG&&(ne===i.FLOAT&&(Q=i.RG32F),ne===i.HALF_FLOAT&&(Q=i.RG16F),ne===i.UNSIGNED_BYTE&&(Q=i.RG8)),I===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(Q=i.RG8UI),ne===i.UNSIGNED_SHORT&&(Q=i.RG16UI),ne===i.UNSIGNED_INT&&(Q=i.RG32UI),ne===i.BYTE&&(Q=i.RG8I),ne===i.SHORT&&(Q=i.RG16I),ne===i.INT&&(Q=i.RG32I)),I===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),ne===i.UNSIGNED_INT&&(Q=i.RGB32UI),ne===i.BYTE&&(Q=i.RGB8I),ne===i.SHORT&&(Q=i.RGB16I),ne===i.INT&&(Q=i.RGB32I)),I===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),ne===i.UNSIGNED_INT&&(Q=i.RGBA32UI),ne===i.BYTE&&(Q=i.RGBA8I),ne===i.SHORT&&(Q=i.RGBA16I),ne===i.INT&&(Q=i.RGBA32I)),I===i.RGB&&ne===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),I===i.RGBA){let Te=Me?rl:wt.getTransfer(oe);ne===i.FLOAT&&(Q=i.RGBA32F),ne===i.HALF_FLOAT&&(Q=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(Q=Te===Nt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(B,I){let ne;return B?I===null||I===As||I===yo?ne=i.DEPTH24_STENCIL8:I===In?ne=i.DEPTH32F_STENCIL8:I===cr&&(ne=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===As||I===yo?ne=i.DEPTH_COMPONENT24:I===In?ne=i.DEPTH_COMPONENT32F:I===cr&&(ne=i.DEPTH_COMPONENT16),ne}function b(B,I){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Sn&&B.minFilter!==jt?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function w(B){let I=B.target;I.removeEventListener("dispose",w),S(I),I.isVideoTexture&&h.delete(I)}function T(B){let I=B.target;I.removeEventListener("dispose",T),x(I)}function S(B){let I=n.get(B);if(I.__webglInit===void 0)return;let ne=B.source,oe=d.get(ne);if(oe){let Me=oe[I.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&_(B),Object.keys(oe).length===0&&d.delete(ne)}n.remove(B)}function _(B){let I=n.get(B);i.deleteTexture(I.__webglTexture);let ne=B.source,oe=d.get(ne);delete oe[I.__cacheKey],r.memory.textures--}function x(B){let I=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(I.__webglFramebuffer[oe]))for(let Me=0;Me<I.__webglFramebuffer[oe].length;Me++)i.deleteFramebuffer(I.__webglFramebuffer[oe][Me]);else i.deleteFramebuffer(I.__webglFramebuffer[oe]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[oe])}else{if(Array.isArray(I.__webglFramebuffer))for(let oe=0;oe<I.__webglFramebuffer.length;oe++)i.deleteFramebuffer(I.__webglFramebuffer[oe]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let oe=0;oe<I.__webglColorRenderbuffer.length;oe++)I.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[oe]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ne=B.textures;for(let oe=0,Me=ne.length;oe<Me;oe++){let Q=n.get(ne[oe]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(ne[oe])}n.remove(B)}let P=0;function k(){P=0}function U(){let B=P;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),P+=1,B}function R(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function F(B,I){let ne=n.get(B);if(B.isVideoTexture&&ye(B),B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){let oe=B.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(ne,B,I);return}}t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+I)}function V(B,I){let ne=n.get(B);if(B.version>0&&ne.__version!==B.version){J(ne,B,I);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+I)}function $(B,I){let ne=n.get(B);if(B.version>0&&ne.__version!==B.version){J(ne,B,I);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+I)}function H(B,I){let ne=n.get(B);if(B.version>0&&ne.__version!==B.version){fe(ne,B,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+I)}let X={[bi]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[lr]:i.MIRRORED_REPEAT},te={[Sn]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[tr]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},q={[k0]:i.NEVER,[V0]:i.ALWAYS,[O0]:i.LESS,[Lf]:i.LEQUAL,[U0]:i.EQUAL,[G0]:i.GEQUAL,[F0]:i.GREATER,[z0]:i.NOTEQUAL};function K(B,I){if(I.type===In&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===jt||I.magFilter===tr||I.magFilter===oo||I.magFilter===di||I.minFilter===jt||I.minFilter===tr||I.minFilter===oo||I.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,X[I.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,X[I.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,X[I.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,te[I.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,te[I.minFilter]),I.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,q[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Sn||I.minFilter!==oo&&I.minFilter!==di||I.type===In&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function he(B,I){let ne=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",w));let oe=I.source,Me=d.get(oe);Me===void 0&&(Me={},d.set(oe,Me));let Q=R(I);if(Q!==B.__cacheKey){Me[Q]===void 0&&(Me[Q]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,ne=!0),Me[Q].usedTimes++;let Te=Me[B.__cacheKey];Te!==void 0&&(Me[B.__cacheKey].usedTimes--,Te.usedTimes===0&&_(I)),B.__cacheKey=Q,B.__webglTexture=Me[Q].texture}return ne}function J(B,I,ne){let oe=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(oe=i.TEXTURE_3D);let Me=he(B,I),Q=I.source;t.bindTexture(oe,B.__webglTexture,i.TEXTURE0+ne);let Te=n.get(Q);if(Q.version!==Te.__version||Me===!0){t.activeTexture(i.TEXTURE0+ne);let re=wt.getPrimaries(wt.workingColorSpace),pe=I.colorSpace===es?null:wt.getPrimaries(I.colorSpace),Se=I.colorSpace===es||re===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ee=v(I.image,!1,s.maxTextureSize);Ee=Ae(I,Ee);let He=o.convert(I.format,I.colorSpace),Be=o.convert(I.type),ze=E(I.internalFormat,He,Be,I.colorSpace,I.isVideoTexture);K(oe,I);let Ue,ie=I.mipmaps,_e=I.isVideoTexture!==!0,Fe=Te.__version===void 0||Me===!0,G=Q.dataReady,me=b(I,Ee);if(I.isDepthTexture)ze=y(I.format===vo,I.type),Fe&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ze,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,ze,Ee.width,Ee.height,0,He,Be,null));else if(I.isDataTexture)if(ie.length>0){_e&&Fe&&t.texStorage2D(i.TEXTURE_2D,me,ze,ie[0].width,ie[0].height);for(let le=0,xe=ie.length;le<xe;le++)Ue=ie[le],_e?G&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ue.width,Ue.height,He,Be,Ue.data):t.texImage2D(i.TEXTURE_2D,le,ze,Ue.width,Ue.height,0,He,Be,Ue.data);I.generateMipmaps=!1}else _e?(Fe&&t.texStorage2D(i.TEXTURE_2D,me,ze,Ee.width,Ee.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee.width,Ee.height,He,Be,Ee.data)):t.texImage2D(i.TEXTURE_2D,0,ze,Ee.width,Ee.height,0,He,Be,Ee.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){_e&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,ie[0].width,ie[0].height,Ee.depth);for(let le=0,xe=ie.length;le<xe;le++)if(Ue=ie[le],I.format!==jn)if(He!==null)if(_e){if(G)if(I.layerUpdates.size>0){let Le=Wd(Ue.width,Ue.height,I.format,I.type);for(let ke of I.layerUpdates){let Ke=Ue.data.subarray(ke*Le/Ue.data.BYTES_PER_ELEMENT,(ke+1)*Le/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ke,Ue.width,Ue.height,1,He,Ke)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ue.width,Ue.height,Ee.depth,He,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,ze,Ue.width,Ue.height,Ee.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ue.width,Ue.height,Ee.depth,He,Be,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,ze,Ue.width,Ue.height,Ee.depth,0,He,Be,Ue.data)}else{_e&&Fe&&t.texStorage2D(i.TEXTURE_2D,me,ze,ie[0].width,ie[0].height);for(let le=0,xe=ie.length;le<xe;le++)Ue=ie[le],I.format!==jn?He!==null?_e?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Ue.width,Ue.height,He,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,le,ze,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?G&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ue.width,Ue.height,He,Be,Ue.data):t.texImage2D(i.TEXTURE_2D,le,ze,Ue.width,Ue.height,0,He,Be,Ue.data)}else if(I.isDataArrayTexture)if(_e){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,Ee.width,Ee.height,Ee.depth),G)if(I.layerUpdates.size>0){let le=Wd(Ee.width,Ee.height,I.format,I.type);for(let xe of I.layerUpdates){let Le=Ee.data.subarray(xe*le/Ee.data.BYTES_PER_ELEMENT,(xe+1)*le/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Ee.width,Ee.height,1,He,Be,Le)}I.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,He,Be,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,Ee.width,Ee.height,Ee.depth,0,He,Be,Ee.data);else if(I.isData3DTexture)_e?(Fe&&t.texStorage3D(i.TEXTURE_3D,me,ze,Ee.width,Ee.height,Ee.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,He,Be,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,ze,Ee.width,Ee.height,Ee.depth,0,He,Be,Ee.data);else if(I.isFramebufferTexture){if(Fe)if(_e)t.texStorage2D(i.TEXTURE_2D,me,ze,Ee.width,Ee.height);else{let le=Ee.width,xe=Ee.height;for(let Le=0;Le<me;Le++)t.texImage2D(i.TEXTURE_2D,Le,ze,le,xe,0,He,Be,null),le>>=1,xe>>=1}}else if(ie.length>0){if(_e&&Fe){let le=Ie(ie[0]);t.texStorage2D(i.TEXTURE_2D,me,ze,le.width,le.height)}for(let le=0,xe=ie.length;le<xe;le++)Ue=ie[le],_e?G&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,He,Be,Ue):t.texImage2D(i.TEXTURE_2D,le,ze,He,Be,Ue);I.generateMipmaps=!1}else if(_e){if(Fe){let le=Ie(Ee);t.texStorage2D(i.TEXTURE_2D,me,ze,le.width,le.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,Be,Ee)}else t.texImage2D(i.TEXTURE_2D,0,ze,He,Be,Ee);g(I)&&p(oe),Te.__version=Q.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function fe(B,I,ne){if(I.image.length!==6)return;let oe=he(B,I),Me=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+ne);let Q=n.get(Me);if(Me.version!==Q.__version||oe===!0){t.activeTexture(i.TEXTURE0+ne);let Te=wt.getPrimaries(wt.workingColorSpace),re=I.colorSpace===es?null:wt.getPrimaries(I.colorSpace),pe=I.colorSpace===es||Te===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Se=I.isCompressedTexture||I.image[0].isCompressedTexture,Ee=I.image[0]&&I.image[0].isDataTexture,He=[];for(let xe=0;xe<6;xe++)!Se&&!Ee?He[xe]=v(I.image[xe],!0,s.maxCubemapSize):He[xe]=Ee?I.image[xe].image:I.image[xe],He[xe]=Ae(I,He[xe]);let Be=He[0],ze=o.convert(I.format,I.colorSpace),Ue=o.convert(I.type),ie=E(I.internalFormat,ze,Ue,I.colorSpace),_e=I.isVideoTexture!==!0,Fe=Q.__version===void 0||oe===!0,G=Me.dataReady,me=b(I,Be);K(i.TEXTURE_CUBE_MAP,I);let le;if(Se){_e&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ie,Be.width,Be.height);for(let xe=0;xe<6;xe++){le=He[xe].mipmaps;for(let Le=0;Le<le.length;Le++){let ke=le[Le];I.format!==jn?ze!==null?_e?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,0,0,ke.width,ke.height,ze,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,ie,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,0,0,ke.width,ke.height,ze,Ue,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le,ie,ke.width,ke.height,0,ze,Ue,ke.data)}}}else{if(le=I.mipmaps,_e&&Fe){le.length>0&&me++;let xe=Ie(He[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ie,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ee){_e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,He[xe].width,He[xe].height,ze,Ue,He[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ie,He[xe].width,He[xe].height,0,ze,Ue,He[xe].data);for(let Le=0;Le<le.length;Le++){let Ke=le[Le].image[xe].image;_e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,0,0,Ke.width,Ke.height,ze,Ue,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,ie,Ke.width,Ke.height,0,ze,Ue,Ke.data)}}else{_e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ze,Ue,He[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ie,ze,Ue,He[xe]);for(let Le=0;Le<le.length;Le++){let ke=le[Le];_e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,0,0,ze,Ue,ke.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le+1,ie,ze,Ue,ke.image[xe])}}}g(I)&&p(i.TEXTURE_CUBE_MAP),Q.__version=Me.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function A(B,I,ne,oe,Me,Q){let Te=o.convert(ne.format,ne.colorSpace),re=o.convert(ne.type),pe=E(ne.internalFormat,Te,re,ne.colorSpace),Se=n.get(I),Ee=n.get(ne);if(Ee.__renderTarget=I,!Se.__hasExternalTextures){let He=Math.max(1,I.width>>Q),Be=Math.max(1,I.height>>Q);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,Q,pe,He,Be,I.depth,0,Te,re,null):t.texImage2D(Me,Q,pe,He,Be,0,Te,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),ae(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Me,Ee.__webglTexture,0,Z(I)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,Me,Ee.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function C(B,I,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,B),I.depthBuffer){let oe=I.depthTexture,Me=oe&&oe.isDepthTexture?oe.type:null,Q=y(I.stencilBuffer,Me),Te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=Z(I);ae(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Q,I.width,I.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Q,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Q,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,B)}else{let oe=I.textures;for(let Me=0;Me<oe.length;Me++){let Q=oe[Me],Te=o.convert(Q.format,Q.colorSpace),re=o.convert(Q.type),pe=E(Q.internalFormat,Te,re,Q.colorSpace),Se=Z(I);ne&&ae(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,pe,I.width,I.height):ae(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,pe,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,pe,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function O(B,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(I.depthTexture);oe.__renderTarget=I,(!oe.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),F(I.depthTexture,0);let Me=oe.__webglTexture,Q=Z(I);if(I.depthTexture.format===co)ae(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Me,0);else if(I.depthTexture.format===vo)ae(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Y(B){let I=n.get(B),ne=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let oe=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),oe){let Me=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,oe.removeEventListener("dispose",Me)};oe.addEventListener("dispose",Me),I.__depthDisposeCallback=Me}I.__boundDepthTexture=oe}if(B.depthTexture&&!I.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");O(I.__webglFramebuffer,B)}else if(ne){I.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[oe]),I.__webglDepthbuffer[oe]===void 0)I.__webglDepthbuffer[oe]=i.createRenderbuffer(),C(I.__webglDepthbuffer[oe],B,!1);else{let Me=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=I.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),C(I.__webglDepthbuffer,B,!1);else{let oe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(B,I,ne){let oe=n.get(B);I!==void 0&&A(oe.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Y(B)}function ue(B){let I=B.texture,ne=n.get(B),oe=n.get(I);B.addEventListener("dispose",T);let Me=B.textures,Q=B.isWebGLCubeRenderTarget===!0,Te=Me.length>1;if(Te||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=I.version,r.memory.textures++),Q){ne.__webglFramebuffer=[];for(let re=0;re<6;re++)if(I.mipmaps&&I.mipmaps.length>0){ne.__webglFramebuffer[re]=[];for(let pe=0;pe<I.mipmaps.length;pe++)ne.__webglFramebuffer[re][pe]=i.createFramebuffer()}else ne.__webglFramebuffer[re]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){ne.__webglFramebuffer=[];for(let re=0;re<I.mipmaps.length;re++)ne.__webglFramebuffer[re]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Te)for(let re=0,pe=Me.length;re<pe;re++){let Se=n.get(Me[re]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),r.memory.textures++)}if(B.samples>0&&ae(B)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let re=0;re<Me.length;re++){let pe=Me[re];ne.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[re]);let Se=o.convert(pe.format,pe.colorSpace),Ee=o.convert(pe.type),He=E(pe.internalFormat,Se,Ee,pe.colorSpace,B.isXRRenderTarget===!0),Be=Z(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,He,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,ne.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),C(ne.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),K(i.TEXTURE_CUBE_MAP,I);for(let re=0;re<6;re++)if(I.mipmaps&&I.mipmaps.length>0)for(let pe=0;pe<I.mipmaps.length;pe++)A(ne.__webglFramebuffer[re][pe],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,pe);else A(ne.__webglFramebuffer[re],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(I)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let re=0,pe=Me.length;re<pe;re++){let Se=Me[re],Ee=n.get(Se);t.bindTexture(i.TEXTURE_2D,Ee.__webglTexture),K(i.TEXTURE_2D,Se),A(ne.__webglFramebuffer,B,Se,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),g(Se)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(re=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,oe.__webglTexture),K(re,I),I.mipmaps&&I.mipmaps.length>0)for(let pe=0;pe<I.mipmaps.length;pe++)A(ne.__webglFramebuffer[pe],B,I,i.COLOR_ATTACHMENT0,re,pe);else A(ne.__webglFramebuffer,B,I,i.COLOR_ATTACHMENT0,re,0);g(I)&&p(re),t.unbindTexture()}B.depthBuffer&&Y(B)}function ee(B){let I=B.textures;for(let ne=0,oe=I.length;ne<oe;ne++){let Me=I[ne];if(g(Me)){let Q=M(B),Te=n.get(Me).__webglTexture;t.bindTexture(Q,Te),p(Q),t.unbindTexture()}}}let W=[],L=[];function se(B){if(B.samples>0){if(ae(B)===!1){let I=B.textures,ne=B.width,oe=B.height,Me=i.COLOR_BUFFER_BIT,Q=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(B),re=I.length>1;if(re)for(let pe=0;pe<I.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let pe=0;pe<I.length;pe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[pe]);let Se=n.get(I[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,ne,oe,0,0,ne,oe,Me,i.NEAREST),l===!0&&(W.length=0,L.length=0,W.push(i.COLOR_ATTACHMENT0+pe),B.depthBuffer&&B.resolveDepthBuffer===!1&&(W.push(Q),L.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let pe=0;pe<I.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Te.__webglColorRenderbuffer[pe]);let Se=n.get(I[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let I=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function Z(B){return Math.min(s.maxSamples,B.samples)}function ae(B){let I=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ye(B){let I=r.render.frame;h.get(B)!==I&&(h.set(B,I),B.update())}function Ae(B,I){let ne=B.colorSpace,oe=B.format,Me=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ne!==xn&&ne!==es&&(wt.getTransfer(ne)===Nt?(oe!==jn||Me!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),I}function Ie(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=F,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=j,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=A,this.useMultisampledRTT=ae}function Jv(i,e){function t(n,s=es){let o,r=wt.getTransfer(s);if(n===Oi)return i.UNSIGNED_BYTE;if(n===Fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ef)return i.BYTE;if(n===Mf)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Uh)return i.INT;if(n===As)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===wf)return i.ALPHA;if(n===Tf)return i.RGB;if(n===jn)return i.RGBA;if(n===Sf)return i.LUMINANCE;if(n===Rf)return i.LUMINANCE_ALPHA;if(n===co)return i.DEPTH_COMPONENT;if(n===vo)return i.DEPTH_STENCIL;if(n===Gh)return i.RED;if(n===Vh)return i.RED_INTEGER;if(n===Af)return i.RG;if(n===Wh)return i.RG_INTEGER;if(n===Xh)return i.RGBA_INTEGER;if(n===xa||n===_a||n===Ea||n===Ma)if(r===Nt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===xa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===xa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===wc||n===Tc||n===Sc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===bc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Ac||n===Cc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Rc||n===Ac)return r===Nt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Cc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc||n===Hc||n===Nc||n===Bc||n===kc||n===Oc||n===Uc||n===Fc||n===zc||n===Gc||n===Vc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Pc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return r===Nt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Wc||n===Xc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===ba)return r===Nt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cf||n===Yc||n===$c||n===qc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===ba)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$c)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ch=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ce=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qv={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new mn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:ex,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new D(new Et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends Ui{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=new hh,g=t.getContextAttributes(),p=null,M=null,E=[],y=[],b=new De,w=null,T=new cn;T.viewport=new Lt;let S=new cn;S.viewport=new Lt;let _=[T,S],x=new ch,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=E[J];return fe===void 0&&(fe=new ir,E[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=E[J];return fe===void 0&&(fe=new ir,E[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=E[J];return fe===void 0&&(fe=new ir,E[J]=fe),fe.getHandSpace()};function U(J){let fe=y.indexOf(J.inputSource);if(fe===-1)return;let A=E[fe];A!==void 0&&(A.update(J.inputSource,J.frame,c||r),A.dispatchEvent({type:J.type,data:J.inputSource}))}function R(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",F);for(let J=0;J<E.length;J++){let fe=y[J];fe!==null&&(y[J]=null,E[J].disconnect(fe))}P=null,k=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",R),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0){let fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new En(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let fe=null,A=null,C=null;g.depth&&(C=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=g.stencil?vo:co,A=g.stencil?yo:As);let O={colorFormat:t.RGBA8,depthFormat:C,scaleFactor:o};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(O),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new En(d.textureWidth,d.textureHeight,{format:jn,type:Oi,depthTexture:new Ia(d.textureWidth,d.textureHeight,A,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(J){for(let fe=0;fe<J.removed.length;fe++){let A=J.removed[fe],C=y.indexOf(A);C>=0&&(y[C]=null,E[C].disconnect(A))}for(let fe=0;fe<J.added.length;fe++){let A=J.added[fe],C=y.indexOf(A);if(C===-1){for(let Y=0;Y<E.length;Y++)if(Y>=y.length){y.push(A),C=Y;break}else if(y[Y]===null){y[Y]=A,C=Y;break}if(C===-1)break}let O=E[C];O&&O.connect(A)}}let V=new z,$=new z;function H(J,fe,A){V.setFromMatrixPosition(fe.matrixWorld),$.setFromMatrixPosition(A.matrixWorld);let C=V.distanceTo($),O=fe.projectionMatrix.elements,Y=A.projectionMatrix.elements,j=O[14]/(O[10]-1),ue=O[14]/(O[10]+1),ee=(O[9]+1)/O[5],W=(O[9]-1)/O[5],L=(O[8]-1)/O[0],se=(Y[8]+1)/Y[0],Z=j*L,ae=j*se,ye=C/(-L+se),Ae=ye*-L;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ae),J.translateZ(ye),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),O[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let Ie=j+ye,B=ue+ye,I=Z-Ae,ne=ae+(C-Ae),oe=ee*ue/B*Ie,Me=W*ue/B*Ie;J.projectionMatrix.makePerspective(I,ne,oe,Me,Ie,B),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function X(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let fe=J.near,A=J.far;v.texture!==null&&(v.depthNear>0&&(fe=v.depthNear),v.depthFar>0&&(A=v.depthFar)),x.near=S.near=T.near=fe,x.far=S.far=T.far=A,(P!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,k=x.far),T.layers.mask=J.layers.mask|2,S.layers.mask=J.layers.mask|4,x.layers.mask=T.layers.mask|S.layers.mask;let C=J.parent,O=x.cameras;X(x,C);for(let Y=0;Y<O.length;Y++)X(O[Y],C);O.length===2?H(x,T,S):x.projectionMatrix.copy(T.projectionMatrix),te(J,x,C)};function te(J,fe,A){A===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(A.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Eo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let q=null;function K(J,fe){if(h=fe.getViewerPose(c||r),m=fe,h!==null){let A=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let C=!1;A.length!==x.cameras.length&&(x.cameras.length=0,C=!0);for(let Y=0;Y<A.length;Y++){let j=A[Y],ue=null;if(f!==null)ue=f.getViewport(j);else{let W=u.getViewSubImage(d,j);ue=W.viewport,Y===0&&(e.setRenderTargetTextures(M,W.colorTexture,d.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(M))}let ee=_[Y];ee===void 0&&(ee=new cn,ee.layers.enable(Y),ee.viewport=new Lt,_[Y]=ee),ee.matrix.fromArray(j.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(j.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ue.x,ue.y,ue.width,ue.height),Y===0&&(x.matrix.copy(ee.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),C===!0&&x.cameras.push(ee)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")){let Y=u.getDepthInformation(A[0]);Y&&Y.isValid&&Y.texture&&v.init(e,Y,s.renderState)}}for(let A=0;A<E.length;A++){let C=y[A],O=E[A];C!==null&&O!==void 0&&O.update(C,fe,c||r)}q&&q(J,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),m=null}let he=new Bf;he.setAnimationLoop(K),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}},ws=new Rn,nx=new at;function ix(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Nf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),u(g,p)):p.isMeshPhongMaterial?(o(g,p),h(g,p)):p.isMeshStandardMaterial?(o(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),v(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),E=M.envMap,y=M.envMapRotation;E&&(g.envMap.value=E,ws.copy(y),ws.x*=-1,ws.y*=-1,ws.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),g.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(ws)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sx(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,E){let y=E.program;n.uniformBlockBinding(M,y)}function c(M,E){let y=s[M.id];y===void 0&&(m(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",g));let b=E.program;n.updateUBOMapping(M,b);let w=e.render.frame;o[M.id]!==w&&(d(M),o[M.id]=w)}function h(M){let E=u();M.__bindingPointIndex=E;let y=i.createBuffer(),b=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function u(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let E=s[M.id],y=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,T=y.length;w<T;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let _=0,x=S.length;_<x;_++){let P=S[_];if(f(P,w,_,b)===!0){let k=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],R=0;for(let F=0;F<U.length;F++){let V=U[F],$=v(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+R,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,R),R+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,E,y,b){let w=M.value,T=E+"_"+y;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{let S=b[T];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return b[T]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function m(M){let E=M.uniforms,y=0,b=16;for(let T=0,S=E.length;T<S;T++){let _=Array.isArray(E[T])?E[T]:[E[T]];for(let x=0,P=_.length;x<P;x++){let k=_[x],U=Array.isArray(k.value)?k.value:[k.value];for(let R=0,F=U.length;R<F;R++){let V=U[R],$=v(V),H=y%b,X=H%$.boundary,te=H+X;y+=X,te!==0&&b-te<$.storage&&(y+=b-te),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=$.storage}}}let w=y%b;return w>0&&(y+=b-w),M.__size=y,M.__cache={},this}function v(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function g(M){let E=M.target;E.removeEventListener("dispose",g);let y=r.indexOf(E.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete o[E.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}var La=class{constructor(e={}){let{canvas:t=rm(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,M=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this.toneMapping=ns,this.toneMappingExposure=1;let y=this,b=!1,w=0,T=0,S=null,_=-1,x=null,P=new Lt,k=new Lt,U=null,R=new ve(0),F=0,V=t.width,$=t.height,H=1,X=null,te=null,q=new Lt(0,0,V,$),K=new Lt(0,0,V,$),he=!1,J=new dr,fe=!1,A=!1,C=new at,O=new at,Y=new z,j=new Lt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function W(){return S===null?H:1}let L=n;function se(N,ce){return t.getContext(N,ce)}try{let N={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ih}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ke,!1),L===null){let ce="webgl2";if(L=se(ce,N),L===null)throw se(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Z,ae,ye,Ae,Ie,B,I,ne,oe,Me,Q,Te,re,pe,Se,Ee,He,Be,ze,Ue,ie,_e,Fe,G;function me(){Z=new _1(L),Z.init(),_e=new Jv(L,Z),ae=new p1(L,Z,e,_e),ye=new jv(L,Z),ae.reverseDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),Ae=new b1(L),Ie=new Bv,B=new Zv(L,Z,ye,Ie,ae,_e,Ae),I=new g1(y),ne=new x1(y),oe=new Pm(L),Fe=new d1(L,oe),Me=new E1(L,oe,Ae,Fe),Q=new T1(L,Me,oe,Ae),ze=new w1(L,ae,B),Ee=new m1(Ie),Te=new Nv(y,I,ne,Z,ae,Fe,Ee),re=new ix(y,Ie),pe=new Ov,Se=new Wv(Z),Be=new u1(y,I,ne,ye,Q,f,l),He=new $v(y,Q,ae),G=new sx(L,Ae,ae,ye),Ue=new f1(L,Z,Ae),ie=new M1(L,Z,Ae),Ae.programs=Te.programs,y.capabilities=ae,y.extensions=Z,y.properties=Ie,y.renderLists=pe,y.shadowMap=He,y.state=ye,y.info=Ae}me();let le=new uh(y,L);this.xr=le,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let N=Z.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Z.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(N){N!==void 0&&(H=N,this.setSize(V,$,!1))},this.getSize=function(N){return N.set(V,$)},this.setSize=function(N,ce,be=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=N,$=ce,t.width=Math.floor(N*H),t.height=Math.floor(ce*H),be===!0&&(t.style.width=N+"px",t.style.height=ce+"px"),this.setViewport(0,0,N,ce)},this.getDrawingBufferSize=function(N){return N.set(V*H,$*H).floor()},this.setDrawingBufferSize=function(N,ce,be){V=N,$=ce,H=be,t.width=Math.floor(N*be),t.height=Math.floor(ce*be),this.setViewport(0,0,N,ce)},this.getCurrentViewport=function(N){return N.copy(P)},this.getViewport=function(N){return N.copy(q)},this.setViewport=function(N,ce,be,we){N.isVector4?q.set(N.x,N.y,N.z,N.w):q.set(N,ce,be,we),ye.viewport(P.copy(q).multiplyScalar(H).round())},this.getScissor=function(N){return N.copy(K)},this.setScissor=function(N,ce,be,we){N.isVector4?K.set(N.x,N.y,N.z,N.w):K.set(N,ce,be,we),ye.scissor(k.copy(K).multiplyScalar(H).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(N){ye.setScissorTest(he=N)},this.setOpaqueSort=function(N){X=N},this.setTransparentSort=function(N){te=N},this.getClearColor=function(N){return N.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(N=!0,ce=!0,be=!0){let we=0;if(N){let de=!1;if(S!==null){let Ge=S.texture.format;de=Ge===Xh||Ge===Wh||Ge===Vh}if(de){let Ge=S.texture.type,je=Ge===Oi||Ge===As||Ge===cr||Ge===yo||Ge===Fh||Ge===zh,Qe=Be.getClearColor(),et=Be.getClearAlpha(),mt=Qe.r,yt=Qe.g,tt=Qe.b;je?(m[0]=mt,m[1]=yt,m[2]=tt,m[3]=et,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=mt,v[1]=yt,v[2]=tt,v[3]=et,L.clearBufferiv(L.COLOR,0,v))}else we|=L.COLOR_BUFFER_BIT}ce&&(we|=L.DEPTH_BUFFER_BIT),be&&(we|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(we)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),pe.dispose(),Se.dispose(),Ie.dispose(),I.dispose(),ne.dispose(),Q.dispose(),Fe.dispose(),G.dispose(),Te.dispose(),le.dispose(),le.removeEventListener("sessionstart",en),le.removeEventListener("sessionend",_n),Zt.stop()};function xe(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let N=Ae.autoReset,ce=He.enabled,be=He.autoUpdate,we=He.needsUpdate,de=He.type;me(),Ae.autoReset=N,He.enabled=ce,He.autoUpdate=be,He.needsUpdate=we,He.type=de}function ke(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ke(N){let ce=N.target;ce.removeEventListener("dispose",Ke),dt(ce)}function dt(N){ft(N),Ie.remove(N)}function ft(N){let ce=Ie.get(N).programs;ce!==void 0&&(ce.forEach(function(be){Te.releaseProgram(be)}),N.isShaderMaterial&&Te.releaseShaderCache(N))}this.renderBufferDirect=function(N,ce,be,we,de,Ge){ce===null&&(ce=ue);let je=de.isMesh&&de.matrixWorld.determinant()<0,Qe=$e(N,ce,be,we,de);ye.setMaterial(we,je);let et=be.index,mt=1;if(we.wireframe===!0){if(et=Me.getWireframeAttribute(be),et===void 0)return;mt=2}let yt=be.drawRange,tt=be.attributes.position,Pt=yt.start*mt,Gt=(yt.start+yt.count)*mt;Ge!==null&&(Pt=Math.max(Pt,Ge.start*mt),Gt=Math.min(Gt,(Ge.start+Ge.count)*mt)),et!==null?(Pt=Math.max(Pt,0),Gt=Math.min(Gt,et.count)):tt!=null&&(Pt=Math.max(Pt,0),Gt=Math.min(Gt,tt.count));let Xt=Gt-Pt;if(Xt<0||Xt===1/0)return;Fe.setup(de,we,Qe,be,et);let Nn,Dt=Ue;if(et!==null&&(Nn=oe.get(et),Dt=ie,Dt.setIndex(Nn)),de.isMesh)we.wireframe===!0?(ye.setLineWidth(we.wireframeLinewidth*W()),Dt.setMode(L.LINES)):Dt.setMode(L.TRIANGLES);else if(de.isLine){let st=we.linewidth;st===void 0&&(st=1),ye.setLineWidth(st*W()),de.isLineSegments?Dt.setMode(L.LINES):de.isLineLoop?Dt.setMode(L.LINE_LOOP):Dt.setMode(L.LINE_STRIP)}else de.isPoints?Dt.setMode(L.POINTS):de.isSprite&&Dt.setMode(L.TRIANGLES);if(de.isBatchedMesh)if(de._multiDrawInstances!==null)Dt.renderMultiDrawInstances(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount,de._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Dt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let st=de._multiDrawStarts,Si=de._multiDrawCounts,Ht=de._multiDrawCount,oi=et?oe.get(et).bytesPerElement:1,Us=Ie.get(we).currentProgram.getUniforms();for(let Fn=0;Fn<Ht;Fn++)Us.setValue(L,"_gl_DrawID",Fn),Dt.render(st[Fn]/oi,Si[Fn])}else if(de.isInstancedMesh)Dt.renderInstances(Pt,Xt,de.count);else if(be.isInstancedBufferGeometry){let st=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,Si=Math.min(be.instanceCount,st);Dt.renderInstances(Pt,Xt,Si)}else Dt.render(Pt,Xt)};function ct(N,ce,be){N.transparent===!0&&N.side===ut&&N.forceSinglePass===!1?(N.side=kt,N.needsUpdate=!0,Jt(N,ce,be),N.side=Mi,N.needsUpdate=!0,Jt(N,ce,be),N.side=ut):Jt(N,ce,be)}this.compile=function(N,ce,be=null){be===null&&(be=N),p=Se.get(be),p.init(ce),E.push(p),be.traverseVisible(function(de){de.isLight&&de.layers.test(ce.layers)&&(p.pushLight(de),de.castShadow&&p.pushShadow(de))}),N!==be&&N.traverseVisible(function(de){de.isLight&&de.layers.test(ce.layers)&&(p.pushLight(de),de.castShadow&&p.pushShadow(de))}),p.setupLights();let we=new Set;return N.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Ge=de.material;if(Ge)if(Array.isArray(Ge))for(let je=0;je<Ge.length;je++){let Qe=Ge[je];ct(Qe,be,de),we.add(Qe)}else ct(Ge,be,de),we.add(Ge)}),E.pop(),p=null,we},this.compileAsync=function(N,ce,be=null){let we=this.compile(N,ce,be);return new Promise(de=>{function Ge(){if(we.forEach(function(je){Ie.get(je).currentProgram.isReady()&&we.delete(je)}),we.size===0){de(N);return}setTimeout(Ge,10)}Z.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let lt=null;function $t(N){lt&&lt(N)}function en(){Zt.stop()}function _n(){Zt.start()}let Zt=new Bf;Zt.setAnimationLoop($t),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(N){lt=N,le.setAnimationLoop(N),N===null?Zt.stop():Zt.start()},le.addEventListener("sessionstart",en),le.addEventListener("sessionend",_n),this.render=function(N,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(ce),ce=le.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,ce,S),p=Se.get(N,E.length),p.init(ce),E.push(p),O.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),J.setFromProjectionMatrix(O),A=this.localClippingEnabled,fe=Ee.init(this.clippingPlanes,A),g=pe.get(N,M.length),g.init(),M.push(g),le.enabled===!0&&le.isPresenting===!0){let Ge=y.xr.getDepthSensingMesh();Ge!==null&&ln(Ge,ce,-1/0,y.sortObjects)}ln(N,ce,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(X,te),ee=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ee&&Be.addToRenderList(g,N),this.info.render.frame++,fe===!0&&Ee.beginShadows();let be=p.state.shadowsArray;He.render(be,N,ce),fe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let we=g.opaque,de=g.transmissive;if(p.setupLights(),ce.isArrayCamera){let Ge=ce.cameras;if(de.length>0)for(let je=0,Qe=Ge.length;je<Qe;je++){let et=Ge[je];Hn(we,de,N,et)}ee&&Be.render(N);for(let je=0,Qe=Ge.length;je<Qe;je++){let et=Ge[je];vi(g,N,et,et.viewport)}}else de.length>0&&Hn(we,de,N,ce),ee&&Be.render(N),vi(g,N,ce);S!==null&&(B.updateMultisampleRenderTarget(S),B.updateRenderTargetMipmap(S)),N.isScene===!0&&N.onAfterRender(y,N,ce),Fe.resetDefaultState(),_=-1,x=null,E.pop(),E.length>0?(p=E[E.length-1],fe===!0&&Ee.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ln(N,ce,be,we){if(N.visible===!1)return;if(N.layers.test(ce.layers)){if(N.isGroup)be=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ce);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||J.intersectsSprite(N)){we&&j.setFromMatrixPosition(N.matrixWorld).applyMatrix4(O);let je=Q.update(N),Qe=N.material;Qe.visible&&g.push(N,je,Qe,be,j.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||J.intersectsObject(N))){let je=Q.update(N),Qe=N.material;if(we&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),j.copy(N.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),j.copy(je.boundingSphere.center)),j.applyMatrix4(N.matrixWorld).applyMatrix4(O)),Array.isArray(Qe)){let et=je.groups;for(let mt=0,yt=et.length;mt<yt;mt++){let tt=et[mt],Pt=Qe[tt.materialIndex];Pt&&Pt.visible&&g.push(N,je,Pt,be,j.z,tt)}}else Qe.visible&&g.push(N,je,Qe,be,j.z,null)}}let Ge=N.children;for(let je=0,Qe=Ge.length;je<Qe;je++)ln(Ge[je],ce,be,we)}function vi(N,ce,be,we){let de=N.opaque,Ge=N.transmissive,je=N.transparent;p.setupLightsView(be),fe===!0&&Ee.setGlobalState(y.clippingPlanes,be),we&&ye.viewport(P.copy(we)),de.length>0&&At(de,ce,be),Ge.length>0&&At(Ge,ce,be),je.length>0&&At(je,ce,be),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Hn(N,ce,be,we){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[we.id]===void 0&&(p.state.transmissionRenderTarget[we.id]=new En(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?vn:Oi,minFilter:di,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let Ge=p.state.transmissionRenderTarget[we.id],je=we.viewport||P;Ge.setSize(je.z,je.w);let Qe=y.getRenderTarget();y.setRenderTarget(Ge),y.getClearColor(R),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),ee&&Be.render(be);let et=y.toneMapping;y.toneMapping=ns;let mt=we.viewport;if(we.viewport!==void 0&&(we.viewport=void 0),p.setupLightsView(we),fe===!0&&Ee.setGlobalState(y.clippingPlanes,we),At(N,be,we),B.updateMultisampleRenderTarget(Ge),B.updateRenderTargetMipmap(Ge),Z.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let tt=0,Pt=ce.length;tt<Pt;tt++){let Gt=ce[tt],Xt=Gt.object,Nn=Gt.geometry,Dt=Gt.material,st=Gt.group;if(Dt.side===ut&&Xt.layers.test(we.layers)){let Si=Dt.side;Dt.side=kt,Dt.needsUpdate=!0,zt(Xt,be,we,Nn,Dt,st),Dt.side=Si,Dt.needsUpdate=!0,yt=!0}}yt===!0&&(B.updateMultisampleRenderTarget(Ge),B.updateRenderTargetMipmap(Ge))}y.setRenderTarget(Qe),y.setClearColor(R,F),mt!==void 0&&(we.viewport=mt),y.toneMapping=et}function At(N,ce,be){let we=ce.isScene===!0?ce.overrideMaterial:null;for(let de=0,Ge=N.length;de<Ge;de++){let je=N[de],Qe=je.object,et=je.geometry,mt=we===null?je.material:we,yt=je.group;Qe.layers.test(be.layers)&&zt(Qe,ce,be,et,mt,yt)}}function zt(N,ce,be,we,de,Ge){N.onBeforeRender(y,ce,be,we,de,Ge),N.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),de.onBeforeRender(y,ce,be,we,N,Ge),de.transparent===!0&&de.side===ut&&de.forceSinglePass===!1?(de.side=kt,de.needsUpdate=!0,y.renderBufferDirect(be,ce,we,de,N,Ge),de.side=Mi,de.needsUpdate=!0,y.renderBufferDirect(be,ce,we,de,N,Ge),de.side=ut):y.renderBufferDirect(be,ce,we,de,N,Ge),N.onAfterRender(y,ce,be,we,de,Ge)}function Jt(N,ce,be){ce.isScene!==!0&&(ce=ue);let we=Ie.get(N),de=p.state.lights,Ge=p.state.shadowsArray,je=de.state.version,Qe=Te.getParameters(N,de.state,Ge,ce,be),et=Te.getProgramCacheKey(Qe),mt=we.programs;we.environment=N.isMeshStandardMaterial?ce.environment:null,we.fog=ce.fog,we.envMap=(N.isMeshStandardMaterial?ne:I).get(N.envMap||we.environment),we.envMapRotation=we.environment!==null&&N.envMap===null?ce.environmentRotation:N.envMapRotation,mt===void 0&&(N.addEventListener("dispose",Ke),mt=new Map,we.programs=mt);let yt=mt.get(et);if(yt!==void 0){if(we.currentProgram===yt&&we.lightsStateVersion===je)return Oe(N,Qe),yt}else Qe.uniforms=Te.getUniforms(N),N.onBeforeCompile(Qe,y),yt=Te.acquireProgram(Qe,et),mt.set(et,yt),we.uniforms=Qe.uniforms;let tt=we.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(tt.clippingPlanes=Ee.uniform),Oe(N,Qe),we.needsLights=pt(N),we.lightsStateVersion=je,we.needsLights&&(tt.ambientLightColor.value=de.state.ambient,tt.lightProbe.value=de.state.probe,tt.directionalLights.value=de.state.directional,tt.directionalLightShadows.value=de.state.directionalShadow,tt.spotLights.value=de.state.spot,tt.spotLightShadows.value=de.state.spotShadow,tt.rectAreaLights.value=de.state.rectArea,tt.ltc_1.value=de.state.rectAreaLTC1,tt.ltc_2.value=de.state.rectAreaLTC2,tt.pointLights.value=de.state.point,tt.pointLightShadows.value=de.state.pointShadow,tt.hemisphereLights.value=de.state.hemi,tt.directionalShadowMap.value=de.state.directionalShadowMap,tt.directionalShadowMatrix.value=de.state.directionalShadowMatrix,tt.spotShadowMap.value=de.state.spotShadowMap,tt.spotLightMatrix.value=de.state.spotLightMatrix,tt.spotLightMap.value=de.state.spotLightMap,tt.pointShadowMap.value=de.state.pointShadowMap,tt.pointShadowMatrix.value=de.state.pointShadowMatrix),we.currentProgram=yt,we.uniformsList=null,yt}function ge(N){if(N.uniformsList===null){let ce=N.currentProgram.getUniforms();N.uniformsList=fo.seqWithValue(ce.seq,N.uniforms)}return N.uniformsList}function Oe(N,ce){let be=Ie.get(N);be.outputColorSpace=ce.outputColorSpace,be.batching=ce.batching,be.batchingColor=ce.batchingColor,be.instancing=ce.instancing,be.instancingColor=ce.instancingColor,be.instancingMorph=ce.instancingMorph,be.skinning=ce.skinning,be.morphTargets=ce.morphTargets,be.morphNormals=ce.morphNormals,be.morphColors=ce.morphColors,be.morphTargetsCount=ce.morphTargetsCount,be.numClippingPlanes=ce.numClippingPlanes,be.numIntersection=ce.numClipIntersection,be.vertexAlphas=ce.vertexAlphas,be.vertexTangents=ce.vertexTangents,be.toneMapping=ce.toneMapping}function $e(N,ce,be,we,de){ce.isScene!==!0&&(ce=ue),B.resetTextureUnits();let Ge=ce.fog,je=we.isMeshStandardMaterial?ce.environment:null,Qe=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:xn,et=(we.isMeshStandardMaterial?ne:I).get(we.envMap||je),mt=we.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,yt=!!be.attributes.tangent&&(!!we.normalMap||we.anisotropy>0),tt=!!be.morphAttributes.position,Pt=!!be.morphAttributes.normal,Gt=!!be.morphAttributes.color,Xt=ns;we.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Xt=y.toneMapping);let Nn=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,Dt=Nn!==void 0?Nn.length:0,st=Ie.get(we),Si=p.state.lights;if(fe===!0&&(A===!0||N!==x)){let $n=N===x&&we.id===_;Ee.setState(we,N,$n)}let Ht=!1;we.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Si.state.version||st.outputColorSpace!==Qe||de.isBatchedMesh&&st.batching===!1||!de.isBatchedMesh&&st.batching===!0||de.isBatchedMesh&&st.batchingColor===!0&&de.colorTexture===null||de.isBatchedMesh&&st.batchingColor===!1&&de.colorTexture!==null||de.isInstancedMesh&&st.instancing===!1||!de.isInstancedMesh&&st.instancing===!0||de.isSkinnedMesh&&st.skinning===!1||!de.isSkinnedMesh&&st.skinning===!0||de.isInstancedMesh&&st.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&st.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&st.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&st.instancingMorph===!1&&de.morphTexture!==null||st.envMap!==et||we.fog===!0&&st.fog!==Ge||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Ee.numPlanes||st.numIntersection!==Ee.numIntersection)||st.vertexAlphas!==mt||st.vertexTangents!==yt||st.morphTargets!==tt||st.morphNormals!==Pt||st.morphColors!==Gt||st.toneMapping!==Xt||st.morphTargetsCount!==Dt)&&(Ht=!0):(Ht=!0,st.__version=we.version);let oi=st.currentProgram;Ht===!0&&(oi=Jt(we,ce,de));let Us=!1,Fn=!1,Fo=!1,Yt=oi.getUniforms(),xi=st.uniforms;if(ye.useProgram(oi.program)&&(Us=!0,Fn=!0,Fo=!0),we.id!==_&&(_=we.id,Fn=!0),Us||x!==N){ye.buffers.depth.getReversed()?(C.copy(N.projectionMatrix),lm(C),cm(C),Yt.setValue(L,"projectionMatrix",C)):Yt.setValue(L,"projectionMatrix",N.projectionMatrix),Yt.setValue(L,"viewMatrix",N.matrixWorldInverse);let Yi=Yt.map.cameraPosition;Yi!==void 0&&Yi.setValue(L,Y.setFromMatrixPosition(N.matrixWorld)),ae.logarithmicDepthBuffer&&Yt.setValue(L,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(we.isMeshPhongMaterial||we.isMeshToonMaterial||we.isMeshLambertMaterial||we.isMeshBasicMaterial||we.isMeshStandardMaterial||we.isShaderMaterial)&&Yt.setValue(L,"isOrthographic",N.isOrthographicCamera===!0),x!==N&&(x=N,Fn=!0,Fo=!0)}if(de.isSkinnedMesh){Yt.setOptional(L,de,"bindMatrix"),Yt.setOptional(L,de,"bindMatrixInverse");let $n=de.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),Yt.setValue(L,"boneTexture",$n.boneTexture,B))}de.isBatchedMesh&&(Yt.setOptional(L,de,"batchingTexture"),Yt.setValue(L,"batchingTexture",de._matricesTexture,B),Yt.setOptional(L,de,"batchingIdTexture"),Yt.setValue(L,"batchingIdTexture",de._indirectTexture,B),Yt.setOptional(L,de,"batchingColorTexture"),de._colorsTexture!==null&&Yt.setValue(L,"batchingColorTexture",de._colorsTexture,B));let zo=be.morphAttributes;if((zo.position!==void 0||zo.normal!==void 0||zo.color!==void 0)&&ze.update(de,be,oi),(Fn||st.receiveShadow!==de.receiveShadow)&&(st.receiveShadow=de.receiveShadow,Yt.setValue(L,"receiveShadow",de.receiveShadow)),we.isMeshGouraudMaterial&&we.envMap!==null&&(xi.envMap.value=et,xi.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),we.isMeshStandardMaterial&&we.envMap===null&&ce.environment!==null&&(xi.envMapIntensity.value=ce.environmentIntensity),Fn&&(Yt.setValue(L,"toneMappingExposure",y.toneMappingExposure),st.needsLights&&Re(xi,Fo),Ge&&we.fog===!0&&re.refreshFogUniforms(xi,Ge),re.refreshMaterialUniforms(xi,we,H,$,p.state.transmissionRenderTarget[N.id]),fo.upload(L,ge(st),xi,B)),we.isShaderMaterial&&we.uniformsNeedUpdate===!0&&(fo.upload(L,ge(st),xi,B),we.uniformsNeedUpdate=!1),we.isSpriteMaterial&&Yt.setValue(L,"center",de.center),Yt.setValue(L,"modelViewMatrix",de.modelViewMatrix),Yt.setValue(L,"normalMatrix",de.normalMatrix),Yt.setValue(L,"modelMatrix",de.matrixWorld),we.isShaderMaterial||we.isRawShaderMaterial){let $n=we.uniformsGroups;for(let Yi=0,$i=$n.length;Yi<$i;Yi++){let Wu=$n[Yi];G.update(Wu,oi),G.bind(Wu,oi)}}return oi}function Re(N,ce){N.ambientLightColor.needsUpdate=ce,N.lightProbe.needsUpdate=ce,N.directionalLights.needsUpdate=ce,N.directionalLightShadows.needsUpdate=ce,N.pointLights.needsUpdate=ce,N.pointLightShadows.needsUpdate=ce,N.spotLights.needsUpdate=ce,N.spotLightShadows.needsUpdate=ce,N.rectAreaLights.needsUpdate=ce,N.hemisphereLights.needsUpdate=ce}function pt(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(N,ce,be){Ie.get(N.texture).__webglTexture=ce,Ie.get(N.depthTexture).__webglTexture=be;let we=Ie.get(N);we.__hasExternalTextures=!0,we.__autoAllocateDepthBuffer=be===void 0,we.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),we.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,ce){let be=Ie.get(N);be.__webglFramebuffer=ce,be.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(N,ce=0,be=0){S=N,w=ce,T=be;let we=!0,de=null,Ge=!1,je=!1;if(N){let et=Ie.get(N);if(et.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(L.FRAMEBUFFER,null),we=!1;else if(et.__webglFramebuffer===void 0)B.setupRenderTarget(N);else if(et.__hasExternalTextures)B.rebindTextures(N,Ie.get(N.texture).__webglTexture,Ie.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let tt=N.depthTexture;if(et.__boundDepthTexture!==tt){if(tt!==null&&Ie.has(tt)&&(N.width!==tt.image.width||N.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(N)}}let mt=N.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(je=!0);let yt=Ie.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(yt[ce])?de=yt[ce][be]:de=yt[ce],Ge=!0):N.samples>0&&B.useMultisampledRTT(N)===!1?de=Ie.get(N).__webglMultisampledFramebuffer:Array.isArray(yt)?de=yt[be]:de=yt,P.copy(N.viewport),k.copy(N.scissor),U=N.scissorTest}else P.copy(q).multiplyScalar(H).floor(),k.copy(K).multiplyScalar(H).floor(),U=he;if(ye.bindFramebuffer(L.FRAMEBUFFER,de)&&we&&ye.drawBuffers(N,de),ye.viewport(P),ye.scissor(k),ye.setScissorTest(U),Ge){let et=Ie.get(N.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+ce,et.__webglTexture,be)}else if(je){let et=Ie.get(N.texture),mt=ce||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,et.__webglTexture,be||0,mt)}_=-1},this.readRenderTargetPixels=function(N,ce,be,we,de,Ge,je){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Ie.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&je!==void 0&&(Qe=Qe[je]),Qe){ye.bindFramebuffer(L.FRAMEBUFFER,Qe);try{let et=N.texture,mt=et.format,yt=et.type;if(!ae.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=N.width-we&&be>=0&&be<=N.height-de&&L.readPixels(ce,be,we,de,_e.convert(mt),_e.convert(yt),Ge)}finally{let et=S!==null?Ie.get(S).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(N,ce,be,we,de,Ge,je){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Ie.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&je!==void 0&&(Qe=Qe[je]),Qe){let et=N.texture,mt=et.format,yt=et.type;if(!ae.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ce>=0&&ce<=N.width-we&&be>=0&&be<=N.height-de){ye.bindFramebuffer(L.FRAMEBUFFER,Qe);let tt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,tt),L.bufferData(L.PIXEL_PACK_BUFFER,Ge.byteLength,L.STREAM_READ),L.readPixels(ce,be,we,de,_e.convert(mt),_e.convert(yt),0);let Pt=S!==null?Ie.get(S).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,Pt);let Gt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await am(L,Gt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,tt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ge),L.deleteBuffer(tt),L.deleteSync(Gt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,ce=null,be=0){N.isTexture!==!0&&(Qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ce=arguments[0]||null,N=arguments[1]);let we=Math.pow(2,-be),de=Math.floor(N.image.width*we),Ge=Math.floor(N.image.height*we),je=ce!==null?ce.x:0,Qe=ce!==null?ce.y:0;B.setTexture2D(N,0),L.copyTexSubImage2D(L.TEXTURE_2D,be,0,0,je,Qe,de,Ge),ye.unbindTexture()},this.copyTextureToTexture=function(N,ce,be=null,we=null,de=0){N.isTexture!==!0&&(Qo("WebGLRenderer: copyTextureToTexture function signature has changed."),we=arguments[0]||null,N=arguments[1],ce=arguments[2],de=arguments[3]||0,be=null);let Ge,je,Qe,et,mt,yt,tt,Pt,Gt,Xt=N.isCompressedTexture?N.mipmaps[de]:N.image;be!==null?(Ge=be.max.x-be.min.x,je=be.max.y-be.min.y,Qe=be.isBox3?be.max.z-be.min.z:1,et=be.min.x,mt=be.min.y,yt=be.isBox3?be.min.z:0):(Ge=Xt.width,je=Xt.height,Qe=Xt.depth||1,et=0,mt=0,yt=0),we!==null?(tt=we.x,Pt=we.y,Gt=we.z):(tt=0,Pt=0,Gt=0);let Nn=_e.convert(ce.format),Dt=_e.convert(ce.type),st;ce.isData3DTexture?(B.setTexture3D(ce,0),st=L.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(B.setTexture2DArray(ce,0),st=L.TEXTURE_2D_ARRAY):(B.setTexture2D(ce,0),st=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ce.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ce.unpackAlignment);let Si=L.getParameter(L.UNPACK_ROW_LENGTH),Ht=L.getParameter(L.UNPACK_IMAGE_HEIGHT),oi=L.getParameter(L.UNPACK_SKIP_PIXELS),Us=L.getParameter(L.UNPACK_SKIP_ROWS),Fn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,et),L.pixelStorei(L.UNPACK_SKIP_ROWS,mt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,yt);let Fo=N.isDataArrayTexture||N.isData3DTexture,Yt=ce.isDataArrayTexture||ce.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let xi=Ie.get(N),zo=Ie.get(ce),$n=Ie.get(xi.__renderTarget),Yi=Ie.get(zo.__renderTarget);ye.bindFramebuffer(L.READ_FRAMEBUFFER,$n.__webglFramebuffer),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let $i=0;$i<Qe;$i++)Fo&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,de,yt+$i),N.isDepthTexture?(Yt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.get(ce).__webglTexture,de,Gt+$i),L.blitFramebuffer(et,mt,Ge,je,tt,Pt,Ge,je,L.DEPTH_BUFFER_BIT,L.NEAREST)):Yt?L.copyTexSubImage3D(st,de,tt,Pt,Gt+$i,et,mt,Ge,je):L.copyTexSubImage2D(st,de,tt,Pt,Gt+$i,et,mt,Ge,je);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Yt?N.isDataTexture||N.isData3DTexture?L.texSubImage3D(st,de,tt,Pt,Gt,Ge,je,Qe,Nn,Dt,Xt.data):ce.isCompressedArrayTexture?L.compressedTexSubImage3D(st,de,tt,Pt,Gt,Ge,je,Qe,Nn,Xt.data):L.texSubImage3D(st,de,tt,Pt,Gt,Ge,je,Qe,Nn,Dt,Xt):N.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,de,tt,Pt,Ge,je,Nn,Dt,Xt.data):N.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,de,tt,Pt,Xt.width,Xt.height,Nn,Xt.data):L.texSubImage2D(L.TEXTURE_2D,de,tt,Pt,Ge,je,Nn,Dt,Xt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Si),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht),L.pixelStorei(L.UNPACK_SKIP_PIXELS,oi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Us),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Fn),de===0&&ce.generateMipmaps&&L.generateMipmap(st),ye.unbindTexture()},this.copyTextureToTexture3D=function(N,ce,be=null,we=null,de=0){return N.isTexture!==!0&&(Qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),be=arguments[0]||null,we=arguments[1]||null,N=arguments[2],ce=arguments[3],de=arguments[4]||0),Qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,ce,be,we,de)},this.initRenderTarget=function(N){Ie.get(N).__webglFramebuffer===void 0&&B.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?B.setTextureCube(N,0):N.isData3DTexture?B.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?B.setTexture2DArray(N,0):B.setTexture2D(N,0),ye.unbindTexture()},this.resetState=function(){w=0,T=0,S=null,ye.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}},Da=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cs=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new z,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),o=Bt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gn=class extends Bn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eo,Yo=new z,to=new z,no=new z,io=new De,$o=new De,zf=new at,ia=new z,qo=new z,sa=new z,Xd=new De,ic=new De,Yd=new De,Mn=class extends Tt{constructor(e=new gn){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new Ze;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wo(t,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Ps(n,3,0,!1)),eo.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=eo,this.material=e,this.center=new De(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-no.z);let n=this.material.rotation,s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));let r=this.center;oa(ia.set(-.5,-.5,0),no,r,to,s,o),oa(qo.set(.5,-.5,0),no,r,to,s,o),oa(sa.set(.5,.5,0),no,r,to,s,o),Xd.set(0,0),ic.set(1,0),Yd.set(1,1);let a=e.ray.intersectTriangle(ia,qo,sa,!1,Yo);if(a===null&&(oa(qo.set(-.5,.5,0),no,r,to,s,o),ic.set(0,1),a=e.ray.intersectTriangle(ia,sa,qo,!1,Yo),a===null))return;let l=e.ray.origin.distanceTo(Yo);l<e.near||l>e.far||t.push({distance:l,point:Yo.clone(),uv:Hi.getInterpolation(Yo,ia,qo,sa,Xd,ic,Yd,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function oa(i,e,t,n,s,o){io.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($o.x=o*io.x-s*io.y,$o.y=s*io.x+o*io.y):$o.copy(io),i.copy(e),i.x+=$o.x,i.y+=$o.y,i.applyMatrix4(zf)}var $d=new z,qd=new Lt,jd=new Lt,ox=new z,Kd=new at,ra=new z,sc=new Vn,Zd=new at,oc=new Fi,Ha=class extends D{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qu,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ra),this.boundingBox.expandByPoint(ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ra),this.boundingSphere.expandByPoint(ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(s),e.ray.intersectsSphere(sc)!==!1&&(Zd.copy(s).invert(),oc.copy(e.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===L0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;qd.fromBufferAttribute(s.attributes.skinIndex,e),jd.fromBufferAttribute(s.attributes.skinWeight,e),$d.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let r=jd.getComponent(o);if(r!==0){let a=qd.getComponent(o);Kd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ox.copy($d).applyMatrix4(Kd),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},fr=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pr=class extends mn{constructor(e=null,t=1,n=1,s,o,r,a,l,c=Sn,h=Sn,u,d){super(null,r,a,l,c,h,s,o,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jd=new at,rx=new at,Na=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let a=e[o]?e[o].matrixWorld:rx;Jd.multiplyMatrices(a,t[o]),Jd.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pr(t,e,e,jn,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let o=e.bones[n],r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new fr),this.bones.push(r),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,o=t.length;s<o;s++){let r=t[s];e.bones.push(r.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Is=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new at,Qd=new at,aa=[],ef=new Ln,ax=new at,jo=new D,Ko=new Vn,kn=class extends D{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ax)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),ef.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),Ko.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,so),Qd.multiplyMatrices(n,so),jo.matrixWorld=Qd,jo.raycast(e,aa);for(let r=0,a=aa.length;r<a;r++){let l=aa[r];l.instanceId=o,l.object=this,t.push(l)}aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,Gh,In));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ct=class extends Bn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ba=new z,ka=new z,tf=new at,Zo=new Fi,la=new Vn,rc=new z,nf=new z,Wn=class extends Tt{constructor(e=new Ze,t=new Ct){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Ba.fromBufferAttribute(t,s-1),ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ba.distanceTo(ka);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=o,e.ray.intersectsSphere(la)===!1)return;tf.copy(s).invert(),Zo.copy(e.ray).applyMatrix4(tf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=c){let p=h.getX(v),M=h.getX(v+1),E=ca(this,e,Zo,l,p,M);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(f),p=ca(this,e,Zo,l,v,g);p&&t.push(p)}}else{let f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=c){let p=ca(this,e,Zo,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=ca(this,e,Zo,l,m-1,f);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function ca(i,e,t,n,s,o){let r=i.geometry.attributes.position;if(Ba.fromBufferAttribute(r,s),ka.fromBufferAttribute(r,o),t.distanceSqToSegment(Ba,ka,rc,nf)>n)return;rc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rc);if(!(l<e.near||l>e.far))return{distance:l,point:nf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var sf=new z,of=new z,Ot=class extends Wn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)sf.fromBufferAttribute(t,s),of.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sf.distanceTo(of);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oa=class extends Wn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wt=class extends Bn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rf=new at,dh=new Fi,ha=new Vn,ua=new z,Ut=class extends Tt{constructor(e=new Ze,t=new Wt){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=o,e.ray.intersectsSphere(ha)===!1)return;rf.copy(s).invert(),dh.copy(e.ray).applyMatrix4(rf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=d,v=f;m<v;m++){let g=c.getX(m);ua.fromBufferAttribute(u,g),af(ua,g,l,s,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let m=d,v=f;m<v;m++)ua.fromBufferAttribute(u,m),af(ua,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function af(i,e,t,n,s,o,r){let a=dh.distanceSqToPoint(i);if(a<t){let l=new z;dh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Kt=class extends mn{constructor(e,t,n,s,o,r,a,l,c){super(e,t,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);let h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new De:new z);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new z,s=[],o=[],r=[],a=new z,l=new at;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new z)}o[0]=new z,r[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(nn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(s[f],o[f])}if(t===!0){let f=Math.acos(nn(o[0].dot(o[e]),-1,1));f/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let m=1;m<=e;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mr=class extends Zn{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new De){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fh=class extends mr{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let i=0,e=0,t=0,n=0;function s(o,r,a,l){i=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,s(r,a,d,f)},calc:function(o){let r=o*o,a=r*o;return i+e*o+t*r+n*a}}}var da=new z,ac=new qh,lc=new qh,cc=new qh,On=class extends Zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(da.subVectors(s[0],s[1]).add(s[0]),c=da);let u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(da.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=da),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ac.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),lc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),cc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),lc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),cc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ac.calc(l),lc.calc(l),cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(i,e,t,n,s){let o=(n-e)*.5,r=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*i+t}function lx(i,e){let t=1-i;return t*t*e}function cx(i,e){return 2*(1-i)*i*e}function hx(i,e){return i*i*e}function sr(i,e,t,n){return lx(i,e)+cx(i,t)+hx(i,n)}function ux(i,e){let t=1-i;return t*t*t*e}function dx(i,e){let t=1-i;return 3*t*t*i*e}function fx(i,e){return 3*(1-i)*i*i*e}function px(i,e){return i*i*i*e}function or(i,e,t,n,s){return ux(i,e)+dx(i,t)+fx(i,n)+px(i,s)}var Ua=class extends Zn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(or(e,s.x,o.x,r.x,a.x),or(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ph=class extends Zn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(or(e,s.x,o.x,r.x,a.x),or(e,s.y,o.y,r.y,a.y),or(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends Zn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mh=class extends Zn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Zn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(sr(e,s.x,o.x,r.x),sr(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Zn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(sr(e,s.x,o.x,r.x),sr(e,s.y,o.y,r.y),sr(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(lf(a,l.x,c.x,h.x,u.x),lf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:fh,CatmullRomCurve3:On,CubicBezierCurve:Ua,CubicBezierCurve3:ph,EllipseCurve:mr,LineCurve:Fa,LineCurve3:mh,QuadraticBezierCurve:za,QuadraticBezierCurve3:Ga,SplineCurve:Va}),gh=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wa[s.type]().fromJSON(s))}return this}},Xa=class extends gh{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fa(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new za(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){let a=new Ua(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,o,r,a,l),this}absellipse(e,t,n,s,o,r,a,l){let c=new mr(e,t,n,s,o,r,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ve=class i extends Ze{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],u=[],d=[],f=[],m=0,v=[],g=n/2,p=0;M(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function M(){let y=new z,b=new z,w=0,T=(t-e)/n;for(let S=0;S<=o;S++){let _=[],x=S/o,P=x*(t-e)+e;for(let k=0;k<=s;k++){let U=k/s,R=U*l+a,F=Math.sin(R),V=Math.cos(R);b.x=P*F,b.y=-x*n+g,b.z=P*V,u.push(b.x,b.y,b.z),y.set(F,T,V).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-x),_.push(m++)}v.push(_)}for(let S=0;S<s;S++)for(let _=0;_<o;_++){let x=v[_][S],P=v[_+1][S],k=v[_+1][S+1],U=v[_][S+1];(e>0||_!==0)&&(h.push(x,P,U),w+=3),(t>0||_!==o-1)&&(h.push(P,k,U),w+=3)}c.addGroup(p,w,0),p+=w}function E(y){let b=m,w=new De,T=new z,S=0,_=y===!0?e:t,x=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*x,0),d.push(0,x,0),f.push(.5,.5),m++;let P=m;for(let k=0;k<=s;k++){let R=k/s*l+a,F=Math.cos(R),V=Math.sin(R);T.x=_*V,T.y=g*x,T.z=_*F,u.push(T.x,T.y,T.z),d.push(0,x,0),w.x=F*.5+.5,w.y=V*.5*x+.5,f.push(w.x,w.y),m++}for(let k=0;k<s;k++){let U=b+k,R=P+k;y===!0?h.push(R,R+1,U):h.push(R+1,R,U),S+=3}c.addGroup(p,S,y===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},St=class i extends Ve{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gr=class i extends Ze{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(o.slice(),3)),this.setAttribute("uv",new ot(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new z,y=new z,b=new z;for(let w=0;w<t.length;w+=3)f(t[w+0],E),f(t[w+1],y),f(t[w+2],b),l(E,y,b,M)}function l(M,E,y,b){let w=b+1,T=[];for(let S=0;S<=w;S++){T[S]=[];let _=M.clone().lerp(y,S/w),x=E.clone().lerp(y,S/w),P=w-S;for(let k=0;k<=P;k++)k===0&&S===w?T[S][k]=_:T[S][k]=_.clone().lerp(x,k/P)}for(let S=0;S<w;S++)for(let _=0;_<2*(w-S)-1;_++){let x=Math.floor(_/2);_%2===0?(d(T[S][x+1]),d(T[S+1][x]),d(T[S][x])):(d(T[S][x+1]),d(T[S+1][x+1]),d(T[S+1][x]))}}function c(M){let E=new z;for(let y=0;y<o.length;y+=3)E.x=o[y+0],E.y=o[y+1],E.z=o[y+2],E.normalize().multiplyScalar(M),o[y+0]=E.x,o[y+1]=E.y,o[y+2]=E.z}function h(){let M=new z;for(let E=0;E<o.length;E+=3){M.x=o[E+0],M.y=o[E+1],M.z=o[E+2];let y=g(M)/2/Math.PI+.5,b=p(M)/Math.PI+.5;r.push(y,1-b)}m(),u()}function u(){for(let M=0;M<r.length;M+=6){let E=r[M+0],y=r[M+2],b=r[M+4],w=Math.max(E,y,b),T=Math.min(E,y,b);w>.9&&T<.1&&(E<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),b<.2&&(r[M+4]+=1))}}function d(M){o.push(M.x,M.y,M.z)}function f(M,E){let y=M*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function m(){let M=new z,E=new z,y=new z,b=new z,w=new De,T=new De,S=new De;for(let _=0,x=0;_<o.length;_+=9,x+=6){M.set(o[_+0],o[_+1],o[_+2]),E.set(o[_+3],o[_+4],o[_+5]),y.set(o[_+6],o[_+7],o[_+8]),w.set(r[x+0],r[x+1]),T.set(r[x+2],r[x+3]),S.set(r[x+4],r[x+5]),b.copy(M).add(E).add(y).divideScalar(3);let P=g(b);v(w,x+0,M,P),v(T,x+2,E,P),v(S,x+4,y,P)}}function v(M,E,y,b){b<0&&M.x===1&&(r[E]=M.x-1),y.x===0&&y.z===0&&(r[E]=b/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ya=class i extends gr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fa=new z,pa=new z,hc=new z,ma=new Hi,on=class extends Ze{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),o=Math.cos(ho*t),r=e.getIndex(),a=e.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:g,c:p}=ma;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),ma.getNormal(hc),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let E=(M+1)%3,y=u[M],b=u[E],w=ma[h[M]],T=ma[h[E]],S=`${y}_${b}`,_=`${b}_${y}`;_ in d&&d[_]?(hc.dot(d[_].normal)<=o&&(f.push(w.x,w.y,w.z),f.push(T.x,T.y,T.z)),d[_]=null):S in d||(d[S]={index0:c[M],index1:c[E],normal:hc.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:g}=d[m];fa.fromBufferAttribute(a,v),pa.fromBufferAttribute(a,g),f.push(fa.x,fa.y,fa.z),f.push(pa.x,pa.y,pa.z)}this.setAttribute("position",new ot(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ss=class extends Xa{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xa().fromJSON(s))}return this}},mx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=Gf(i,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,f;if(n&&(o=_x(i,e,o,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let m=t;m<s;m+=t)u=i[m],d=i[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return yr(o,r,t,a,l,f,0),r}};function Gf(i,e,t,n,s){let o,r;if(s===Ix(i,e,t,n)>0)for(o=e;o<t;o+=n)r=cf(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=cf(o,i[o],i[o+1],r);return r&&ll(r,r.next)&&(xr(r),r=r.next),r}function Ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ll(t,t.next)||qt(t.prev,t,t.next)===0)){if(xr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,s,o,r){if(!i)return;!r&&o&&Tx(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?yx(i,n,s,o):gx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),xr(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=vx(Ls(i),e,t),yr(i,e,t,n,s,o,2)):r===2&&xx(i,e,t,n,s,o):yr(Ls(i),e,t,n,s,o,1);break}}}function gx(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,o=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=s>o?s>r?s:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ao(s,a,o,l,r,c,m.x,m.y)&&qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yx(i,e,t,n){let s=i.prev,o=i,r=i.next;if(qt(s,o,r)>=0)return!1;let a=s.x,l=o.x,c=r.x,h=s.y,u=o.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=yh(f,m,e,t,n),M=yh(v,g,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=p&&y&&y.z<=M;){if(E.x>=f&&E.x<=v&&E.y>=m&&E.y<=g&&E!==s&&E!==r&&ao(a,h,l,u,c,d,E.x,E.y)&&qt(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==r&&ao(a,h,l,u,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=v&&E.y>=m&&E.y<=g&&E!==s&&E!==r&&ao(a,h,l,u,c,d,E.x,E.y)&&qt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==r&&ao(a,h,l,u,c,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vx(i,e,t){let n=i;do{let s=n.prev,o=n.next.next;!ll(s,o)&&Vf(s,n,n.next,o)&&vr(s,o)&&vr(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),xr(n),xr(n.next),n=i=o),n=n.next}while(n!==i);return Ls(n)}function xx(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ax(r,a)){let l=Wf(r,a);r=Ls(r,r.next),l=Ls(l,l.next),yr(r,e,t,n,s,o,0),yr(l,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function _x(i,e,t,n){let s=[],o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*n,l=o<r-1?e[o+1]*n:i.length,c=Gf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Rx(c));for(s.sort(Ex),o=0;o<s.length;o++)t=Mx(s[o],t);return t}function Ex(i,e){return i.x-e.x}function Mx(i,e){let t=bx(i,e);if(!t)return e;let n=Wf(t,i);return Ls(n,n.next),Ls(t,t.next)}function bx(i,e){let t=e,n=-1/0,s,o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=o&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&ao(r<c?o:n,r,l,c,r<c?n:o,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(o-t.x),vr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&wx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function wx(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function Tx(i,e,t,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sx(s)}function Sx(i){let e,t,n,s,o,r,a,l,c=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,c*=2}while(r>1);return i}function yh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ao(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function Ax(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cx(i,e)&&(vr(i,e)&&vr(e,i)&&Px(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||ll(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ll(i,e){return i.x===e.x&&i.y===e.y}function Vf(i,e,t,n){let s=ya(qt(i,e,t)),o=ya(qt(i,e,n)),r=ya(qt(t,n,i)),a=ya(qt(t,n,e));return!!(s!==o&&r!==a||s===0&&ga(i,t,e)||o===0&&ga(i,n,e)||r===0&&ga(t,i,n)||a===0&&ga(t,e,n))}function ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ya(i){return i>0?1:i<0?-1:0}function Cx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vr(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function Px(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wf(i,e){let t=new vh(i.i,i.x,i.y),n=new vh(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function cf(i,e,t,n){let s=new vh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ix(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}var rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];hf(e),uf(n,e);let r=e.length;t.forEach(hf);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,uf(n,t[l]);let a=mx.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function hf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var os=class i extends Ze{constructor(e=new ss([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];r(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(o,2)),this.computeVertexNormals();function r(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Lx,E,y=!1,b,w,T,S;p&&(E=p.getSpacedPoints(h),y=!0,d=!1,b=p.computeFrenetFrames(h,!1),w=new z,T=new z,S=new z),d||(g=0,f=0,m=0,v=0);let _=a.extractPoints(c),x=_.shape,P=_.holes;if(!rr.isClockWise(x)){x=x.reverse();for(let ee=0,W=P.length;ee<W;ee++){let L=P[ee];rr.isClockWise(L)&&(P[ee]=L.reverse())}}let U=rr.triangulateShape(x,P),R=x;for(let ee=0,W=P.length;ee<W;ee++){let L=P[ee];x=x.concat(L)}function F(ee,W,L){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(W,L)}let V=x.length,$=U.length;function H(ee,W,L){let se,Z,ae,ye=ee.x-W.x,Ae=ee.y-W.y,Ie=L.x-ee.x,B=L.y-ee.y,I=ye*ye+Ae*Ae,ne=ye*B-Ae*Ie;if(Math.abs(ne)>Number.EPSILON){let oe=Math.sqrt(I),Me=Math.sqrt(Ie*Ie+B*B),Q=W.x-Ae/oe,Te=W.y+ye/oe,re=L.x-B/Me,pe=L.y+Ie/Me,Se=((re-Q)*B-(pe-Te)*Ie)/(ye*B-Ae*Ie);se=Q+ye*Se-ee.x,Z=Te+Ae*Se-ee.y;let Ee=se*se+Z*Z;if(Ee<=2)return new De(se,Z);ae=Math.sqrt(Ee/2)}else{let oe=!1;ye>Number.EPSILON?Ie>Number.EPSILON&&(oe=!0):ye<-Number.EPSILON?Ie<-Number.EPSILON&&(oe=!0):Math.sign(Ae)===Math.sign(B)&&(oe=!0),oe?(se=-Ae,Z=ye,ae=Math.sqrt(I)):(se=ye,Z=Ae,ae=Math.sqrt(I/2))}return new De(se/ae,Z/ae)}let X=[];for(let ee=0,W=R.length,L=W-1,se=ee+1;ee<W;ee++,L++,se++)L===W&&(L=0),se===W&&(se=0),X[ee]=H(R[ee],R[L],R[se]);let te=[],q,K=X.concat();for(let ee=0,W=P.length;ee<W;ee++){let L=P[ee];q=[];for(let se=0,Z=L.length,ae=Z-1,ye=se+1;se<Z;se++,ae++,ye++)ae===Z&&(ae=0),ye===Z&&(ye=0),q[se]=H(L[se],L[ae],L[ye]);te.push(q),K=K.concat(q)}for(let ee=0;ee<g;ee++){let W=ee/g,L=f*Math.cos(W*Math.PI/2),se=m*Math.sin(W*Math.PI/2)+v;for(let Z=0,ae=R.length;Z<ae;Z++){let ye=F(R[Z],X[Z],se);C(ye.x,ye.y,-L)}for(let Z=0,ae=P.length;Z<ae;Z++){let ye=P[Z];q=te[Z];for(let Ae=0,Ie=ye.length;Ae<Ie;Ae++){let B=F(ye[Ae],q[Ae],se);C(B.x,B.y,-L)}}}let he=m+v;for(let ee=0;ee<V;ee++){let W=d?F(x[ee],K[ee],he):x[ee];y?(T.copy(b.normals[0]).multiplyScalar(W.x),w.copy(b.binormals[0]).multiplyScalar(W.y),S.copy(E[0]).add(T).add(w),C(S.x,S.y,S.z)):C(W.x,W.y,0)}for(let ee=1;ee<=h;ee++)for(let W=0;W<V;W++){let L=d?F(x[W],K[W],he):x[W];y?(T.copy(b.normals[ee]).multiplyScalar(L.x),w.copy(b.binormals[ee]).multiplyScalar(L.y),S.copy(E[ee]).add(T).add(w),C(S.x,S.y,S.z)):C(L.x,L.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let W=ee/g,L=f*Math.cos(W*Math.PI/2),se=m*Math.sin(W*Math.PI/2)+v;for(let Z=0,ae=R.length;Z<ae;Z++){let ye=F(R[Z],X[Z],se);C(ye.x,ye.y,u+L)}for(let Z=0,ae=P.length;Z<ae;Z++){let ye=P[Z];q=te[Z];for(let Ae=0,Ie=ye.length;Ae<Ie;Ae++){let B=F(ye[Ae],q[Ae],se);y?C(B.x,B.y+E[h-1].y,E[h-1].x+L):C(B.x,B.y,u+L)}}}J(),fe();function J(){let ee=s.length/3;if(d){let W=0,L=V*W;for(let se=0;se<$;se++){let Z=U[se];O(Z[2]+L,Z[1]+L,Z[0]+L)}W=h+g*2,L=V*W;for(let se=0;se<$;se++){let Z=U[se];O(Z[0]+L,Z[1]+L,Z[2]+L)}}else{for(let W=0;W<$;W++){let L=U[W];O(L[2],L[1],L[0])}for(let W=0;W<$;W++){let L=U[W];O(L[0]+V*h,L[1]+V*h,L[2]+V*h)}}n.addGroup(ee,s.length/3-ee,0)}function fe(){let ee=s.length/3,W=0;A(R,W),W+=R.length;for(let L=0,se=P.length;L<se;L++){let Z=P[L];A(Z,W),W+=Z.length}n.addGroup(ee,s.length/3-ee,1)}function A(ee,W){let L=ee.length;for(;--L>=0;){let se=L,Z=L-1;Z<0&&(Z=ee.length-1);for(let ae=0,ye=h+g*2;ae<ye;ae++){let Ae=V*ae,Ie=V*(ae+1),B=W+se+Ae,I=W+Z+Ae,ne=W+Z+Ie,oe=W+se+Ie;Y(B,I,ne,oe)}}}function C(ee,W,L){l.push(ee),l.push(W),l.push(L)}function O(ee,W,L){j(ee),j(W),j(L);let se=s.length/3,Z=M.generateTopUV(n,s,se-3,se-2,se-1);ue(Z[0]),ue(Z[1]),ue(Z[2])}function Y(ee,W,L,se){j(ee),j(W),j(se),j(W),j(L),j(se);let Z=s.length/3,ae=M.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);ue(ae[0]),ue(ae[1]),ue(ae[3]),ue(ae[1]),ue(ae[2]),ue(ae[3])}function j(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function ue(ee){o.push(ee.x),o.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dx(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wa[s.type]().fromJSON(s)),new i(n,e.options)}},Lx={generateTopUV:function(i,e,t,n,s){let o=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new De(o,r),new De(a,l),new De(c,h)]},generateSideWallUV:function(i,e,t,n,s,o){let r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[o*3],g=e[o*3+1],p=e[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new De(r,1-l),new De(c,1-u),new De(d,1-m),new De(v,1-p)]:[new De(a,1-l),new De(h,1-u),new De(f,1-m),new De(g,1-p)]}};function Dx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wi=class i extends gr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$a=class i extends gr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},To=class i extends Ze{constructor(e=.5,t=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new z,m=new De;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let p=o+g/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<s;v++){let g=v*(n+1);for(let p=0;p<n;p++){let M=p+g,E=M,y=M+n+1,b=M+n+2,w=M+1;a.push(E,y,w),a.push(y,b,w)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Je=class i extends Ze{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],u=new z,d=new z,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let M=[],E=p/n,y=0;p===0&&r===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let w=b/t;u.x=-e*Math.cos(s+w*o)*Math.sin(r+E*a),u.y=e*Math.cos(r+E*a),u.z=e*Math.sin(s+w*o)*Math.sin(r+E*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(w+y,1-E),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let E=h[p][M+1],y=h[p][M],b=h[p+1][M],w=h[p+1][M+1];(p!==0||r>0)&&f.push(E,y,w),(p!==n-1||l<Math.PI)&&f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qt=class i extends Ze{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);let r=[],a=[],l=[],c=[],h=new z,u=new z,d=new z;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let v=m/s*o,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let v=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;r.push(v,g,M),r.push(g,p,M)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var So=class i extends Ze{constructor(e=new Ga(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new z,l=new z,c=new De,h=new z,u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function v(){for(let E=0;E<t;E++)g(E);g(o===!1?t:0),M(),p()}function g(E){h=e.getPointAt(E/t,h);let y=r.normals[E],b=r.binormals[E];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,S=Math.sin(T),_=-Math.cos(T);l.x=_*y.x+S*b.x,l.y=_*y.y+S*b.y,l.z=_*y.z+S*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){let b=(s+1)*(E-1)+(y-1),w=(s+1)*E+(y-1),T=(s+1)*E+y,S=(s+1)*(E-1)+y;m.push(b,w,S),m.push(w,T,S)}}function M(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var qa=class extends gt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},qe=class extends Bn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends qe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function va(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nx(i){function e(s,o){return i[s]-i[o]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function df(i,e,t){let n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){let a=t[o]*e;for(let l=0;l!==e;++l)s[r++]=i[a+l]}return s}function Xf(i,e,t,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push.apply(t,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=i[s++];while(o!==void 0)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ju,endingEnd:ju}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ku:o=e,a=2*t-n;break;case Zu:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ku:r=e,l=2*n-t;break;case Zu:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,M=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,E=(-1-f)*g+(1.5+f)*v+.5*m,y=f*g-f*v;for(let b=0;b!==a;++b)o[b]=p*r[h+b]+M*r[c+b]+E*r[l+b]+y*r[u+b];return o}},_h=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)o[d]=r[c+d]*u+r[l+d]*h;return o}},Eh=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xo:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&Hx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pl,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=_o;var as=class extends Jn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=xo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Jn{};ja.prototype.ValueTypeName="color";var zi=class extends Jn{};zi.prototype.ValueTypeName="number";var Mh=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)sn.slerpFlat(o,0,r,c-a,r,c,l);return o}},Gi=class extends Jn{InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}};Gi.prototype.ValueTypeName="quaternion";Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Jn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=xo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Jn{};Vi.prototype.ValueTypeName="vector";var Ka=class{constructor(e="",t=-1,n=[],s=D0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(kx(n[r]).scale(s));let o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,r=n.length;o!==r;++o)t.push(Jn.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);let h=Nx(l);l=df(l,1,h),c=df(c,1,h),!s&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(o);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let r=[];for(let a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,v){if(f.length!==0){let g=[],p=[];Xf(f,g,p,m),g.length!==0&&v.push(new u(d,g,p))}},s=[],o=e.name||"default",r=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(let v in f){let g=[],p=[];for(let M=0;M!==d[m].morphTargets.length;++M){let E=d[m];g.push(E.time),p.push(E.morphTarget===v?1:0)}s.push(new zi(".morphTargetInfluence["+v+"]",g,p))}l=f.length*r}else{let f=".bones["+t[u].name+"]";n(Vi,f+".position",d,"pos",s),n(Gi,f+".quaternion",d,"rot",s),n(Vi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(o,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Bx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zi;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return ja;case"quaternion":return Gi;case"bool":case"boolean":return as;case"string":return ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function kx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Bx(i.type);if(i.times===void 0){let t=[],n=[];Xf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},bh=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Ox=new bh,Ti=class{constructor(e){this.manager=e!==void 0?e:Ox,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},wh=class extends Error{constructor(e,t){super(e),this.response=t}},Ro=class extends Ti{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=ts.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Li[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,v=0,g=new ReadableStream({start(p){M();function M(){u.read().then(({done:E,value:y})=>{if(E)p.close();else{v+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let w=0,T=h.length;w<T;w++){let S=h[w];S.onProgress&&S.onProgress(b)}p.enqueue(y),M()}},E=>{p.error(E)})}}});return new Response(g)}else throw new wh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{ts.add(e,c);let h=Li[e];delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Th=class extends Ti{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=ts.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;let a=hr("img");function l(){h(),ts.add(e,this),t&&t(this),o.manager.itemEnd(e)}function c(u){h(),s&&s(u),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}};var Za=class extends Ti{constructor(e){super(e)}load(e,t,n,s){let o=this,r=new pr,a=new Ro(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(o.withCredentials),a.load(e,function(l){let c;try{c=o.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?r.image=c.image:c.data!==void 0&&(r.image.width=c.width,r.image.height=c.height,r.image.data=c.data),r.wrapS=c.wrapS!==void 0?c.wrapS:ui,r.wrapT=c.wrapT!==void 0?c.wrapT:ui,r.magFilter=c.magFilter!==void 0?c.magFilter:jt,r.minFilter=c.minFilter!==void 0?c.minFilter:jt,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(r.colorSpace=c.colorSpace),c.flipY!==void 0&&(r.flipY=c.flipY),c.format!==void 0&&(r.format=c.format),c.type!==void 0&&(r.type=c.type),c.mipmaps!==void 0&&(r.mipmaps=c.mipmaps,r.minFilter=di),c.mipmapCount===1&&(r.minFilter=jt),c.generateMipmaps!==void 0&&(r.generateMipmaps=c.generateMipmaps),r.needsUpdate=!0,t&&t(r,c)},n,s),r}},Ja=class extends Ti{constructor(e){super(e)}load(e,t,n,s){let o=new mn,r=new Th(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}},Ao=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qa=class extends Ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},uc=new at,ff=new z,pf=new z,_r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=class extends _r{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Eo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Co=class extends Ao{constructor(e,t,n=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},mf=new at,Jo=new z,dc=new z,Rh=class extends _r{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Jo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jo),dc.copy(n.position),dc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(dc),n.updateMatrixWorld(),s.makeTranslation(-Jo.x,-Jo.y,-Jo.z),mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf)}},yn=class extends Ao{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ah=class extends _r{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var el=class extends Ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=ts.get(e);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),o.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return ts.add(e,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ts.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});ts.add(e,l),o.manager.itemStart(e)}};var Po=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=gf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function gf(){return performance.now()}var jh="\\[\\]\\.:\\/",Ux=new RegExp("["+jh+"]","g"),Kh="[^"+jh+"]",Fx="[^"+jh.replace("\\.","")+"]",zx=/((?:WC+[\/:])*)/.source.replace("WC",Kh),Gx=/(WCOD+)?/.source.replace("WCOD",Fx),Vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),Wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),Xx=new RegExp("^"+zx+Gx+Vx+Wx+"$"),Yx=["material","materials","bones","map"],Ch=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(e){let t=Xx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);Yx.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Ch;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bE=new Float32Array(1);var yf=new at,tl=class{constructor(e,t,n=0,s=1/0){this.ray=new Fi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(e,t=!0,n=[]){return Ph(e,this,n,t),n.sort(vf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)Ph(e[s],this,n,t);return n.sort(vf),n}};function vf(i,e){return i.distance-e.distance}function Ph(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let o=i.children;for(let r=0,a=o.length;r<a;r++)Ph(o[r],e,t,!0)}}var Er=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nl=class extends Ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);var Yf={type:"change"},Jh={type:"start"},qf={type:"end"},cl=new Fi,$f=new ci,$x=Math.cos(70*Bs.DEG2RAD),dn=new z,Un=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zh=1e-6,hl=class extends nl{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:Ns.ROTATE,TWO:Ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new sn,this._lastTargetPosition=new z,this._quat=new sn().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Er,this._sphericalDelta=new Er,this._scale=1,this._panOffset=new z,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new z,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jx.bind(this),this._onPointerDown=qx.bind(this),this._onPointerUp=Kx.bind(this),this._onContextMenu=i_.bind(this),this._onMouseWheel=Qx.bind(this),this._onKeyDown=e_.bind(this),this._onTouchStart=t_.bind(this),this._onTouchMove=n_.bind(this),this._onMouseDown=Zx.bind(this),this._onMouseMove=Jx.bind(this),this._interceptControlDown=s_.bind(this),this._interceptControlUp=o_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yf),this.update(),this.state=Ft.NONE}update(e=null){let t=this.object.position;dn.copy(t).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),t.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=dn.length();r=this._clampDistance(a*this._scale);let l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(cl.origin.copy(this.object.position),cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cl.direction))<$x?this.object.lookAt(this.target):($f.setFromNormalAndCoplanarPoint(this.object.up,this.target),cl.intersectPlane($f,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zh||this._lastTargetPosition.distanceToSquared(this.target)>Zh?(this.dispatchEvent(Yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Un/60*this.autoRotateSpeed*e:Un/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){dn.setFromMatrixColumn(t,0),dn.multiplyScalar(-e),this._panOffset.add(dn)}_panUp(e,t){this.screenSpacePanning===!0?dn.setFromMatrixColumn(t,1):(dn.setFromMatrixColumn(t,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(e),this._panOffset.add(dn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;dn.copy(s).sub(this.target);let o=dn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function qx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function jx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Kx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qf),this.state=Ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Zx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ft.DOLLY;break;case Hs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ft.ROTATE}break;case Hs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(Jh)}function Jx(i){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Qx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(i.preventDefault(),this.dispatchEvent(Jh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qf))}function e_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function t_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ft.TOUCH_ROTATE;break;case Ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case Ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ft.TOUCH_DOLLY_PAN;break;case Ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(Jh)}function n_(i){switch(this._trackPointer(i),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ft.NONE}}function i_(i){this.enabled!==!1&&i.preventDefault()}function s_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ul=class extends Cs{constructor(){super();let e=new it;e.deleteAttribute("uv");let t=new qe({side:kt}),n=new qe,s=new yn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new D(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new D(e,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let a=new D(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new D(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new D(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new D(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new D(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new D(e,Lo(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new D(e,Lo(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new D(e,Lo(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new D(e,Lo(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new D(e,Lo(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new D(e,Lo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Lo(i){let e=new ht;return e.color.setScalar(i),e}var dl=class extends Za{constructor(e){super(e),this.type=vn}parse(e){let r=function(S,_){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(_||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(_||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(_||""))}},h=`
`,u=function(S,_,x){_=_||1024;let k=S.pos,U=-1,R=0,F="",V=String.fromCharCode.apply(null,new Uint16Array(S.subarray(k,k+128)));for(;0>(U=V.indexOf(h))&&R<_&&k<S.byteLength;)F+=V,R+=V.length,k+=128,V+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(k,k+128)));return-1<U?(x!==!1&&(S.pos+=R+U+1),F+V.slice(0,U)):!1},d=function(S){let _=/^#\?(\S+)/,x=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,R={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},F,V;for((S.pos>=S.byteLength||!(F=u(S)))&&r(1,"no header found"),(V=F.match(_))||r(3,"bad initial token"),R.valid|=1,R.programtype=V[1],R.string+=F+`
`;F=u(S),F!==!1;){if(R.string+=F+`
`,F.charAt(0)==="#"){R.comments+=F+`
`;continue}if((V=F.match(x))&&(R.gamma=parseFloat(V[1])),(V=F.match(P))&&(R.exposure=parseFloat(V[1])),(V=F.match(k))&&(R.valid|=2,R.format=V[1]),(V=F.match(U))&&(R.valid|=4,R.height=parseInt(V[1],10),R.width=parseInt(V[2],10)),R.valid&2&&R.valid&4)break}return R.valid&2||r(3,"missing format specifier"),R.valid&4||r(3,"missing image size specifier"),R},f=function(S,_,x){let P=_;if(P<8||P>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);P!==(S[2]<<8|S[3])&&r(3,"wrong scanline width");let k=new Uint8Array(4*_*x);k.length||r(4,"unable to allocate buffer space");let U=0,R=0,F=4*P,V=new Uint8Array(4),$=new Uint8Array(F),H=x;for(;H>0&&R<S.byteLength;){R+4>S.byteLength&&r(1),V[0]=S[R++],V[1]=S[R++],V[2]=S[R++],V[3]=S[R++],(V[0]!=2||V[1]!=2||(V[2]<<8|V[3])!=P)&&r(3,"bad rgbe scanline format");let X=0,te;for(;X<F&&R<S.byteLength;){te=S[R++];let K=te>128;if(K&&(te-=128),(te===0||X+te>F)&&r(3,"bad scanline data"),K){let he=S[R++];for(let J=0;J<te;J++)$[X++]=he}else $.set(S.subarray(R,R+te),X),X+=te,R+=te}let q=P;for(let K=0;K<q;K++){let he=0;k[U]=$[K+he],he+=P,k[U+1]=$[K+he],he+=P,k[U+2]=$[K+he],he+=P,k[U+3]=$[K+he],U+=4}H--}return k},m=function(S,_,x,P){let k=S[_+3],U=Math.pow(2,k-128)/255;x[P+0]=S[_+0]*U,x[P+1]=S[_+1]*U,x[P+2]=S[_+2]*U,x[P+3]=1},v=function(S,_,x,P){let k=S[_+3],U=Math.pow(2,k-128)/255;x[P+0]=wr.toHalfFloat(Math.min(S[_+0]*U,65504)),x[P+1]=wr.toHalfFloat(Math.min(S[_+1]*U,65504)),x[P+2]=wr.toHalfFloat(Math.min(S[_+2]*U,65504)),x[P+3]=wr.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),M=p.width,E=p.height,y=f(g.subarray(g.pos),M,E),b,w,T;switch(this.type){case In:T=y.length/4;let S=new Float32Array(T*4);for(let x=0;x<T;x++)m(y,x*4,S,x*4);b=S,w=In;break;case vn:T=y.length/4;let _=new Uint16Array(T*4);for(let x=0;x<T;x++)v(y,x*4,_,x*4);b=_,w=vn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:M,height:E,data:b,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,s){function o(r,a){switch(r.type){case In:case vn:r.colorSpace=xn,r.minFilter=jt,r.magFilter=jt,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,a)}return super.load(e,o,n,s)}};function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Ne(i,e,t){return i+(e-i)*t}function r_(i,e,t){return e===i?0:Xe((t-i)/(e-i),0,1)}function rt(i,e,t){let n=r_(i,e,t);return n*n*(3-2*n)}function Qh(i){let e=Xe(i,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function a_(i){return i*Math.PI/180}function eu(i){return i*180/Math.PI}function jf(i){return i<18?{key:"closed",label:"0\xB0 \u5408\u62E2",description:"\u7CBE\u88C5\u4E66\u5408\u62E2\u6536\u7EB3"}:i<50?{key:"opening",label:"30\xB0 \u521D\u542F",description:"\u4E66\u9875\u6380\u5F00\u6298\u75D5\u62C9\u4F38"}:i<85?{key:"terrain",label:"60\xB0 \u5730\u5F62\u5347\u8D77",description:"\u96EA\u4E18\u4E0E\u51B0\u6E56\u5F39\u51FA"}:i<155?{key:"elevate",label:"90\xB0 \u5EFA\u7B51\u7ACB\u8D77",description:"\u6728\u5C4B\u4E0E\u5723\u8BDE\u6811\u8212\u5C55"}:{key:"open",label:"180\xB0 \u5B8C\u5168\u5C55\u5F00",description:"\u7ACB\u4F53\u7EB8\u827A\u5FAE\u7F29\u4E16\u754C\u5C31\u7EEA"}}function Kf(i){let e=Xe(i,6,24),t=Math.round(e*60),n=Math.floor(t/60),s=t%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function tu(i){return i<10.5?{key:"morning",label:"\u6E05\u6668",colorTempK:3900}:i<15.8?{key:"day",label:"\u5348\u540E",colorTempK:6200}:i<18.8?{key:"twilight",label:"\u9EC4\u660F",colorTempK:2800}:{key:"night",label:"\u96EA\u591C",colorTempK:9200}}function fl(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Do(i,e,t){let n=1+.14*Math.sin(i*2),s=.28*Math.cos(i*2),o=-.56*Math.sin(i*2),r=Math.cos(i),a=Math.sin(i),l=a*e*n,c=r*t*n,h=e*(r*n+a*s),u=t*(-a*n+r*s),d=Math.atan2(h,u),f=e*(-a*n+2*r*s+a*o),m=t*(-r*n-2*a*s+r*o),v=h*m-u*f,g=h*h+u*u+1e-4,p=Xe(v/Math.pow(g,1.5)*.16,-.26,.26);return{x:l,z:c,heading:d,roll:p}}function Zf(i){let e=Xe(i,0,180),t=a_(180-e),n=-t,s=-t*.5,o=Ne(-3.8,0,rt(0,175,e)),r=Ne(.02,1,rt(22,128,e)),a=Ne(.02,1,rt(24,152,e)),l=Ne(.76,1,rt(24,145,e)),c=e>16;return{leftHingeRotZ:n,spineCenterRotZ:s,bookShiftX:o,pageScaleY:r,treeScaleX:a,treeScaleY:l,itemsVisible:c,cavityHeight:.32}}function It(i,e,t=42,n=1,s=1,o=!0){let r=document.createElement("canvas");r.width=i,r.height=i;let a=r.getContext("2d");e(a,i,fl(t));let l=new Kt(r);return l.wrapS=bi,l.wrapT=bi,l.repeat.set(n,s),o&&(l.colorSpace=xt),l.needsUpdate=!0,l}function Jf(){let i=[],e=A=>(i.push(A),A),t=e(It(256,(A,C,O)=>{A.fillStyle="#E8D5B5",A.fillRect(0,0,C,C);for(let Y=0;Y<4200;Y++){let j=O()*C,ue=O()*C,ee=.04+O()*.08;A.fillStyle=O()>.45?`rgba(148,112,72,${ee})`:`rgba(255,248,232,${ee})`,A.fillRect(j,ue,1+O()*2,1+O()*1.5)}A.strokeStyle="rgba(130,96,60,0.08)",A.lineWidth=.7;for(let Y=0;Y<240;Y++){let j=O()*C,ue=O()*C,ee=4+O()*10,W=O()*Math.PI*2;A.beginPath(),A.moveTo(j,ue),A.lineTo(j+Math.cos(W)*ee,ue+Math.sin(W)*ee),A.stroke()}},101,2,2,!0)),n=e(It(256,(A,C,O)=>{A.fillStyle="#808080",A.fillRect(0,0,C,C);for(let Y=0;Y<5e3;Y++){let j=Math.floor(100+O()*56);A.fillStyle=`rgb(${j},${j},${j})`,A.fillRect(O()*C,O()*C,2,2)}},102,2,2,!1)),s=e(It(256,(A,C,O)=>{A.fillStyle="#808080",A.fillRect(0,0,C,C);for(let Y=0;Y<2600;Y++){let j=Math.floor(86+O()*88);A.strokeStyle=`rgba(${j},${j},${j},0.45)`,A.lineWidth=.9;let ue=O()*C,ee=O()*C,W=O()*Math.PI*2;A.beginPath(),A.moveTo(ue,ee),A.lineTo(ue+Math.cos(W)*6,ee+Math.sin(W)*6),A.stroke()}},201,2,2,!1)),o=e(It(256,(A,C)=>{let O=A.createLinearGradient(0,0,16,0);for(let Y=0;Y<C;Y+=16){let j=A.createLinearGradient(Y,0,Y+16,0);j.addColorStop(0,"#303030"),j.addColorStop(.5,"#efefef"),j.addColorStop(1,"#303030"),A.fillStyle=j,A.fillRect(Y,0,16,C)}},301,3,2,!1)),r=e(It(256,(A,C,O)=>{A.fillStyle="#808080",A.fillRect(0,0,C,C);for(let Y=0;Y<1200;Y++){let j=Math.floor(90+O()*78);A.fillStyle=`rgba(${j},${j},${j},0.28)`;let ue=O()*C,ee=O()*C;A.beginPath(),A.arc(ue,ee,2+O()*5,0,Math.PI*2),A.fill()}},401,1,1,!1)),a=e(It(256,(A,C,O)=>{A.fillStyle="#DED3C0",A.fillRect(0,0,C,C);for(let Y=0;Y<C;Y+=4)A.fillStyle=Y%8===0?"rgba(130,115,95,0.12)":"rgba(255,250,240,0.16)",A.fillRect(0,Y,C,2),A.fillRect(Y,0,2,C);for(let Y=0;Y<800;Y++)A.fillStyle=`rgba(110,95,75,${.04+O()*.05})`,A.fillRect(O()*C,O()*C,2,2)},501,3,3,!0)),l=e(It(512,(A,C,O)=>{A.fillStyle="#6A452A",A.fillRect(0,0,C,C);for(let Y=0;Y<22;Y++){let j=O()*C,ue=20+O()*54;A.fillStyle=O()>.48?"rgba(146,98,60,0.12)":"rgba(46,27,15,0.16)",A.fillRect(0,j,C,ue)}for(let Y=0;Y<C;Y+=2){let j=Math.sin(Y*.032+O()*.18)*8+Math.cos(Y*.11)*4,ue=Math.floor(Xn(102+j+(O()-.5)*14));A.fillStyle=`rgba(${ue},${Math.floor(ue*.67)},${Math.floor(ue*.42)},0.40)`,A.fillRect(0,Y,C,2)}A.fillStyle="rgba(34,19,10,0.18)",A.fillRect(0,Math.floor(C*.34),C,2),A.fillRect(0,Math.floor(C*.68),C,2)},601,2,2,!0)),c=e(It(256,(A,C)=>{let O=A.createRadialGradient(C/2,C/2,C*.14,C/2,C/2,C*.46);O.addColorStop(0,"#ffffff"),O.addColorStop(.54,"#ffffff"),O.addColorStop(.76,"#6e6e6e"),O.addColorStop(1,"#000000"),A.fillStyle=O,A.fillRect(0,0,C,C)},602,1,1,!1)),h=e(It(512,(A,C,O)=>{let Y=A.createRadialGradient(C/2,C/2,20,C/2,C/2,C*.52);Y.addColorStop(0,"#DDF0F8"),Y.addColorStop(.68,"#B8D8E8"),Y.addColorStop(1,"#98BED2"),A.fillStyle=Y,A.fillRect(0,0,C,C),A.strokeStyle="rgba(255,255,255,0.48)";for(let j=0;j<42;j++){A.lineWidth=.7+O()*1.1,A.beginPath();let ue=C*(.25+O()*.5),ee=C*(.25+O()*.5),W=24+O()*75,L=O()*Math.PI*2;A.arc(ue,ee,W,L,L+.6+O()*1.4),A.stroke()}},701,1,1,!0)),u=e(It(128,(A,C,O)=>{A.fillStyle="#EFE6D5",A.fillRect(0,0,C,C);for(let Y=0;Y<C;Y+=3){let j=Math.floor(205+(O()-.5)*32);A.fillStyle=`rgb(${j},${j-10},${j-26})`,A.fillRect(0,Y,C,1.5)}},801,2,1,!0)),d=A=>e(It(256,(C,O)=>{let Y=O/8;for(let j=0;j<8;j++)C.fillStyle=j%2===0?A:"#F5EFEB",C.fillRect(j*Y,0,Y,O)},901,1,1,!0)),f=e(It(128,(A,C)=>{let O=A.createRadialGradient(C/2,C/2,6,C/2,C/2,C*.65);O.addColorStop(0,"#FFF1BD"),O.addColorStop(.6,"#F2BE5C"),O.addColorStop(1,"#B8722B"),A.fillStyle=O,A.fillRect(0,0,C,C),A.strokeStyle="#6A4428",A.lineWidth=10,A.strokeRect(5,5,C-10,C-10),A.lineWidth=6,A.beginPath(),A.moveTo(C/2,0),A.lineTo(C/2,C),A.moveTo(0,C/2),A.lineTo(C,C/2),A.stroke()},1001,1,1,!0)),m=e(It(64,(A,C)=>{let O=A.createRadialGradient(C/2,C/2,1,C/2,C/2,C*.48);O.addColorStop(0,"rgba(255,255,255,1)"),O.addColorStop(.45,"rgba(255,255,255,0.88)"),O.addColorStop(.8,"rgba(245,250,255,0.28)"),O.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=O,A.fillRect(0,0,C,C)},1101,1,1,!0)),v=A=>e(It(512,(C,O,Y)=>{let j=C.createRadialGradient(O*(A==="left"?.62:.38),O*.52,O*.08,O*.5,O*.5,O*.72);j.addColorStop(0,"#F6F1E8"),j.addColorStop(.65,"#ECE5DA"),j.addColorStop(1,"#DFD7CC"),C.fillStyle=j,C.fillRect(0,0,O,O);for(let ee=0;ee<28;ee++){let W=Y()*O,L=Y()*O,se=38+Y()*90,Z=C.createRadialGradient(W,L,2,W,L,se);Z.addColorStop(0,Y()>.45?"rgba(176,192,208,0.11)":"rgba(255,253,248,0.18)"),Z.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=Z,C.fillRect(W-se,L-se,se*2,se*2)}for(let ee=0;ee<4200;ee++){let W=.025+Y()*.045;C.fillStyle=Y()>.5?`rgba(128,112,92,${W})`:`rgba(255,253,249,${W})`,C.fillRect(Y()*O,Y()*O,2.2,1.6)}let ue=A==="left"?C.createLinearGradient(O,0,O-110,0):C.createLinearGradient(0,0,110,0);ue.addColorStop(0,"rgba(84,64,44,0.32)"),ue.addColorStop(.28,"rgba(104,82,60,0.13)"),ue.addColorStop(1,"rgba(243,236,224,0)"),C.fillStyle=ue,C.fillRect(0,0,O,O),C.strokeStyle="rgba(156,132,104,0.28)",C.lineWidth=4,C.strokeRect(12,12,O-24,O-24)},A==="left"?1201:1202,1,1,!0)),g=e(It(512,(A,C,O)=>{A.fillStyle="#7D7266",A.fillRect(0,0,C,C);let Y=16,j=C/Y;for(let ee=0;ee<Y;ee++){let W=-(ee%2)*20;for(;W<C;){let L=34+Math.floor(O()*18),se=Math.floor((O()-.5)*30),Z=Math.floor((O()-.5)*10);A.fillStyle=`rgb(${Xn(184+se+Z)},${Xn(173+se)},${Xn(158+se-Z)})`,A.fillRect(W+2,ee*j+2,L-4,j-4),A.fillStyle="rgba(255,250,242,0.16)",A.fillRect(W+3,ee*j+2,L-6,2),W+=L}}let ue=A.createRadialGradient(C*.5,C*.5,C*.31,C*.5,C*.5,C*.52);ue.addColorStop(0,"rgba(244,238,230,0)"),ue.addColorStop(.76,"rgba(244,238,230,0.06)"),ue.addColorStop(1,"rgba(244,238,230,0.82)"),A.fillStyle=ue,A.fillRect(0,0,C,C)},1210,1,1,!0)),p=e(It(256,(A,C)=>{let O=A.createRadialGradient(C*.5,C*.5,C*.26,C*.5,C*.5,C*.49);O.addColorStop(0,"#ffffff"),O.addColorStop(.76,"#ffffff"),O.addColorStop(.92,"#777777"),O.addColorStop(1,"#000000"),A.fillStyle=O,A.fillRect(0,0,C,C)},1211,1,1,!1)),M=e(It(256,(A,C)=>{A.fillStyle="#E6D6BC",A.fillRect(0,0,C,C);let O=C/2,Y=C/2;A.strokeStyle="rgba(130,104,76,0.32)",A.lineWidth=2;for(let j of[34,62,92,118])A.beginPath(),A.arc(O,Y,j,0,Math.PI*2),A.stroke();for(let j=0;j<16;j++){let ue=j/16*Math.PI*2;A.beginPath(),A.moveTo(O+Math.cos(ue)*34,Y+Math.sin(ue)*34),A.lineTo(O+Math.cos(ue)*124,Y+Math.sin(ue)*124),A.stroke()}},1301,1,1,!0)),E=e(It(128,(A,C,O)=>{A.fillStyle="#E5DAC8",A.fillRect(0,0,C,C);let Y=8,j=C/Y,ue=C/4;for(let ee=0;ee<Y;ee++){let W=ee%2*(ue*.5);for(let L=-1;L<5;L++){let se=Math.floor(O()*24-12);A.fillStyle=`rgb(${156+se},${76+Math.floor(se*.5)},${59+Math.floor(se*.4)})`,A.fillRect(L*ue+W+2,ee*j+2,ue-4,j-4)}}},1401,1,1,!0)),y=e(It(128,(A,C)=>{let O=A.createRadialGradient(C/2,C/2,4,C/2,C/2,C*.48);O.addColorStop(0,"rgba(26,18,14,0.68)"),O.addColorStop(.52,"rgba(34,25,19,0.32)"),O.addColorStop(1,"rgba(34,25,19,0)"),A.fillStyle=O,A.fillRect(0,0,C,C)},1501,1,1,!0)),b=e(It(64,(A,C)=>{let O=A.createRadialGradient(C/2,C/2,1,C/2,C/2,C*.5);O.addColorStop(0,"rgba(255,244,204,0.92)"),O.addColorStop(.32,"rgba(255,196,102,0.45)"),O.addColorStop(.7,"rgba(255,160,72,0.12)"),O.addColorStop(1,"rgba(255,160,72,0)"),A.fillStyle=O,A.fillRect(0,0,C,C)},1601,1,1,!0)),w=e(It(128,(A,C)=>{A.fillStyle="#E8D5B5",A.fillRect(0,0,C,C),A.strokeStyle="#6C4830",A.lineWidth=8,A.strokeRect(6,6,C-12,C-12),A.fillStyle="#9E4A3B",A.beginPath(),A.arc(C/2,C/2,24,0,Math.PI*2),A.fill(),A.fillStyle="#FAF6F0",A.beginPath(),A.arc(C/2,C/2-2,10,0,Math.PI*2),A.fill()},1701,1,1,!0)),T=e(It(256,(A,C,O)=>{A.fillStyle="#5D3E28",A.fillRect(0,0,C,C);let Y=8,j=8,ue=C/Y,ee=C/j;for(let W=0;W<Y;W++){let L=W%2*(ee*.5);for(let se=-1;se<=j;se++){let Z=se*ee+L,ae=W*ue,ye=Math.floor((O()-.5)*26),Ae=Xn(116+ye),Ie=Xn(78+Math.floor(ye*.72)),B=Xn(50+Math.floor(ye*.55));A.fillStyle=`rgb(${Ae},${Ie},${B})`,A.beginPath(),A.moveTo(Z+1,ae),A.lineTo(Z+ee-1,ae),A.lineTo(Z+ee-1,ae+ue*.74),A.quadraticCurveTo(Z+ee*.5,ae+ue*1.1,Z+1,ae+ue*.74),A.closePath(),A.fill(),A.strokeStyle="rgba(42,24,14,0.48)",A.lineWidth=1.6,A.stroke()}}},1801,2.2,2,!0)),S=e(It(256,(A,C)=>{A.fillStyle="#484848",A.fillRect(0,0,C,C);let O=8,Y=8,j=C/O,ue=C/Y;for(let ee=0;ee<O;ee++){let W=ee%2*(ue*.5);for(let L=-1;L<=Y;L++){let se=L*ue+W,Z=ee*j,ae=A.createLinearGradient(0,Z,0,Z+j);ae.addColorStop(0,"#606060"),ae.addColorStop(.8,"#e6e6e6"),ae.addColorStop(1,"#252525"),A.fillStyle=ae,A.fillRect(se+1,Z,ue-2,j-1)}}},1802,2.2,2,!1)),_=e(It(256,(A,C,O)=>{A.fillStyle="#EDE0C8",A.fillRect(0,0,C,C);for(let j=0;j<2400;j++){let ue=.03+O()*.05;A.fillStyle=O()>.5?`rgba(148,120,88,${ue})`:`rgba(255,250,240,${ue})`,A.fillRect(O()*C,O()*C,2,2)}let Y=Math.floor(C*.76);A.fillStyle="#A87B51",A.fillRect(0,Y,C,C-Y),A.strokeStyle="rgba(72,46,24,0.36)",A.lineWidth=2;for(let j=0;j<C;j+=24)A.beginPath(),A.moveTo(j,Y),A.lineTo(j,C),A.stroke();A.fillStyle="#6A4428",A.fillRect(0,Y-4,C,8)},1901,1,1,!0)),x=e(It(256,(A,C,O)=>{A.fillStyle="#C9BFB0",A.fillRect(0,0,C,C);let Y=5,j=C/Y;for(let ue=0;ue<Y;ue++){let ee=ue%2*-18;for(;ee<C;){let W=34+O()*34,L=Math.floor((O()-.5)*32);A.fillStyle=`rgb(${138+L},${128+Math.floor(L*.9)},${116+Math.floor(L*.8)})`,A.fillRect(ee+2,ue*j+2,W-4,j-4),ee+=W}}},2001,2,1,!0)),P=e(It(256,(A,C,O)=>{A.fillStyle="#383838",A.fillRect(0,0,C,C);let Y=5,j=C/Y;for(let ue=0;ue<Y;ue++){let ee=ue%2*-18;for(;ee<C;){let W=34+O()*34,L=Math.floor(175+O()*55);A.fillStyle=`rgb(${L},${L},${L})`,A.fillRect(ee+3,ue*j+3,W-6,j-6),ee+=W}}},2002,2,1,!1)),k=e(It(256,(A,C,O)=>{A.fillStyle="#B8895B",A.fillRect(0,0,C,C);let Y=10,j=C/Y;for(let ue=0;ue<Y;ue++){let ee=Math.floor((O()-.5)*20),W=ue*j,L=A.createLinearGradient(0,W,0,W+j);L.addColorStop(0,`rgb(${Xn(192+ee)},${Xn(148+ee)},${Xn(102+ee)})`),L.addColorStop(.86,`rgb(${Xn(168+ee)},${Xn(126+ee)},${Xn(82+ee)})`),L.addColorStop(1,"rgb(98,66,40)"),A.fillStyle=L,A.fillRect(0,W,C,j);let se=(ue*73+31)%(C-32)+16;A.fillStyle="rgba(72,46,24,0.34)",A.fillRect(se,W,2,j)}},2101,1.5,1.5,!0)),U=e(It(256,(A,C)=>{let Y=C/10;for(let j=0;j<10;j++){let ue=j*Y,ee=A.createLinearGradient(0,ue,0,ue+Y);ee.addColorStop(0,"#9a9a9a"),ee.addColorStop(.85,"#efefef"),ee.addColorStop(1,"#303030"),A.fillStyle=ee,A.fillRect(0,ue,C,Y)}},2102,1.5,1.5,!1)),R=e(It(256,(A,C,O)=>{A.fillStyle="#E6DDD0",A.fillRect(0,0,C,C);let Y=C/2,j=C/2,ue=[28,52,76,100,124];for(let ee=0;ee<ue.length-1;ee++){let W=ue[ee],L=ue[ee+1],se=12+ee*4;for(let Z=0;Z<se;Z++){let ae=Z/se*Math.PI*2+ee%2*.14,ye=(Z+1)/se*Math.PI*2+ee%2*.14,Ae=Math.floor((O()-.5)*26);A.fillStyle=`rgb(${212+Ae},${198+Math.floor(Ae*.9)},${178+Math.floor(Ae*.8)})`,A.beginPath(),A.arc(Y,j,L-1.5,ae+.015,ye-.015),A.arc(Y,j,W+1.5,ye-.015,ae+.015,!0),A.closePath(),A.fill()}}A.fillStyle="#C9BBA4",A.beginPath(),A.arc(Y,j,26,0,Math.PI*2),A.fill()},2201,1,1,!0)),F=e(It(512,(A,C)=>{A.fillStyle="#C99640",A.fillRect(0,0,C,C);let O=8,Y=C/O;for(let j=0;j<O;j++){let ue=j*Y;A.fillStyle="#E8B85B",A.fillRect(ue+2,12,Y-4,C-24),A.fillStyle="#F5EFEB",A.fillRect(ue+8,28,Y-16,C-56),A.strokeStyle=j%2===0?"#9E4A3B":"#3D6A53",A.lineWidth=4,A.strokeRect(ue+12,34,Y-24,C-68),A.fillStyle="#D9A04B",A.beginPath(),A.moveTo(ue+Y*.5,C*.34),A.lineTo(ue+Y*.62,C*.5),A.lineTo(ue+Y*.5,C*.66),A.lineTo(ue+Y*.38,C*.5),A.closePath(),A.fill()}},2301,1,1,!0)),V=(A,C)=>e(It(256,(O,Y)=>{O.fillStyle=A,O.fillRect(0,0,Y,Y),O.strokeStyle="rgba(20,10,8,0.18)",O.lineWidth=2;for(let j=0;j<Y;j+=12)O.beginPath(),O.moveTo(j,0),O.lineTo(j,Y),O.stroke();O.strokeStyle=C,O.lineWidth=8,O.strokeRect(10,12,Y-20,Y-24),O.lineWidth=3,O.strokeRect(20,22,Y-40,Y-44)},2401,1,1,!0)),$=V("#9E3F32","#E3AC52"),H=V("#2E5943","#E3AC52"),X=v("left"),te=v("right"),q=d("#9E4A3B"),K=d("#3D6A53"),he=e(It(256,(A,C)=>{let O=["#9E4A3B","#F5EFEB","#3D6A53","#F5EFEB"],Y=C/12;for(let j=0;j<12;j++)A.fillStyle=O[j%O.length],A.fillRect(j*Y,0,Y,C)},902,1,1,!0)),J={woodDesk:new qe({map:l,alphaMap:c,transparent:!0,roughness:.86,metalness:.02,bumpMap:n,bumpScale:.012}),bookCover:new qe({color:3891791,map:s,bumpMap:s,bumpScale:.025,roughness:.9,metalness:.02}),bookSpineGold:new qe({color:14262347,bumpMap:r,bumpScale:.02,roughness:.3,metalness:.82}),pageEdge:new qe({map:u,roughness:.92,metalness:0}),paperSnow:new qe({color:16117739,bumpMap:n,bumpScale:.018,roughness:.93,metalness:0}),pageLinen:new qe({map:a,bumpMap:n,bumpScale:.016,roughness:.95,metalness:0}),pageTopLeft:new qe({map:X,bumpMap:n,bumpScale:.015,roughness:.94}),pageTopRight:new qe({map:te,bumpMap:n,bumpScale:.015,roughness:.94}),plazaStone:new qe({map:M,bumpMap:n,bumpScale:.022,roughness:.9}),brick:new qe({map:E,bumpMap:n,bumpScale:.032,roughness:.88}),scissorBlue:new qe({color:3894927,roughness:.42,metalness:.08}),stoneBase:new qe({color:9339767,bumpMap:n,bumpScale:.03,roughness:.92}),coal:new qe({color:2500910,roughness:.88,metalness:.12}),kraft:new qe({map:t,bumpMap:n,bumpScale:.02,roughness:.88,metalness:0}),corrugatedBrown:new qe({color:11633494,bumpMap:o,bumpScale:.045,roughness:.86,metalness:.02}),cottageWood:new qe({color:12751716,bumpMap:o,bumpScale:.024,roughness:.85,metalness:.02}),feltGreen:new qe({color:4024915,bumpMap:s,bumpScale:.032,roughness:.92,metalness:0}),feltGreenLight:new qe({color:5210984,bumpMap:s,bumpScale:.028,roughness:.9,metalness:0}),crimson:new qe({color:10373691,bumpMap:s,bumpScale:.026,roughness:.86,metalness:.02}),twilightBlue:new qe({color:2307142,bumpMap:s,bumpScale:.02,roughness:.72,metalness:.14}),goldFoil:new qe({color:14920786,bumpMap:r,bumpScale:.022,roughness:.28,metalness:.8,emissive:7029512,emissiveIntensity:.2}),cotton:new qe({color:16513267,bumpMap:s,bumpScale:.036,roughness:.98,metalness:0}),ice:new qe({map:h,roughness:.18,metalness:.16,emissive:2247266,emissiveIntensity:.08}),awningRed:new qe({map:q,bumpMap:s,bumpScale:.018,roughness:.88,side:ut}),awningGreen:new qe({map:K,bumpMap:s,bumpScale:.018,roughness:.88,side:ut}),awningTri:new qe({map:he,bumpMap:s,bumpScale:.018,roughness:.88,side:ut}),windowGlow:new qe({map:f,roughness:.45,emissive:16758860,emissiveMap:f,emissiveIntensity:.5}),lanternBulb:new qe({color:16770208,emissive:16758850,emissiveIntensity:.8,roughness:.25}),barkDark:new qe({color:7096368,bumpMap:n,bumpScale:.025,roughness:.9}),metalDark:new qe({color:3883335,roughness:.42,metalness:.68}),brass:new qe({color:13211200,roughness:.32,metalness:.78}),contactShadow:new ht({map:y,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,opacity:.86}),marketSign:new qe({map:w,roughness:.86}),headlampBeam:new ht({color:16769180,transparent:!0,opacity:0,side:ut,depthWrite:!1,blending:_t}),shingleRoof:new qe({map:T,bumpMap:S,bumpScale:.055,roughness:.88,metalness:.02}),tudorWall:new qe({map:_,bumpMap:n,bumpScale:.024,roughness:.9,metalness:0}),stonePlinth:new qe({map:x,bumpMap:P,bumpScale:.048,roughness:.92,metalness:.02}),woodClapboard:new qe({map:k,bumpMap:U,bumpScale:.036,roughness:.86,metalness:.02}),plazaTile:new qe({map:R,bumpMap:n,bumpScale:.026,roughness:.9,metalness:0}),marketCourtyard:new qe({map:g,alphaMap:p,bumpMap:n,bumpScale:.02,transparent:!0,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),carouselFrieze:new qe({map:F,bumpMap:r,bumpScale:.018,roughness:.45,metalness:.42}),coachSideRed:new qe({map:$,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14}),coachSideGreen:new qe({map:H,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14})},fe=new Ct({color:10373691,transparent:!0,opacity:.78});return{materials:J,softDotMap:m,glowHaloMap:b,foldLineMaterial:fe,attachFoldLines(A,C){if(!A||!A.geometry)return;let O=new on(A.geometry,24),Y=new Ot(O,fe);Y.visible=!1,Y.renderOrder=4,A.add(Y),C.push(Y)},dispose(){i.forEach(A=>A.dispose()),Object.values(J).forEach(A=>A.dispose()),fe.dispose()}}}function Xn(i){return Math.max(0,Math.min(255,i))}var Tr=new z;function Qn(i,e,t,n,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Tr.copy(e),Tr[n]=0,Tr.normalize();let c=.5*r/(r+a),h=1-Tr.angleTo(i)/l;return Math.sign(Tr[t])===1?h*c:a/(r+a)+c+c*(1-h)}var pl=class extends it{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new z,l=new z,c=new z(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new z,v=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*o,h[g+1]=c.y*Math.sign(a.y)+l.y*o,h[g+2]=c.z*Math.sign(a.z)+l.z*o,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=Qn(m,l,"z","y",o,n),d[p+1]=1-Qn(m,l,"y","z",o,t);break;case 1:m.set(-1,0,0),d[p+0]=1-Qn(m,l,"z","y",o,n),d[p+1]=1-Qn(m,l,"y","z",o,t);break;case 2:m.set(0,1,0),d[p+0]=1-Qn(m,l,"x","z",o,e),d[p+1]=Qn(m,l,"z","x",o,n);break;case 3:m.set(0,-1,0),d[p+0]=1-Qn(m,l,"x","z",o,e),d[p+1]=1-Qn(m,l,"z","x",o,n);break;case 4:m.set(0,0,1),d[p+0]=1-Qn(m,l,"x","y",o,e),d[p+1]=1-Qn(m,l,"y","x",o,t);break;case 5:m.set(0,0,-1),d[p+0]=Qn(m,l,"x","y",o,e),d[p+1]=1-Qn(m,l,"y","x",o,t);break}}};function Pe(i,e,t,n=.04,s=2){let o=Math.min(i,e,t)*.42,r=Math.max(.002,Math.min(n,o));return new pl(i,e,t,s,r)}var Ho=7.6,fi=10.2,ei=.28,ti=.14,Wi=.16;function ep(i,e){let t=i.materials,n=new Ce;n.name="craft-desk";let s=new D(Pe(46,.56,20.4,.12,2),t.woodDesk);s.position.set(0,-.7,1.45),s.receiveShadow=!0,n.add(s),l_(n,t,-8.95,-.4,2.55,.56),nu(n,t,-8.75,-.27,-1.65,14262347,.38),nu(n,t,-9.05,-.27,-2.55,4024915,.18),nu(n,t,-8.65,-.27,-.85,10373691,.52),c_(n,t,-8.85,-.39,.55,.42),h_(n,t,8.85,-.31,2.75,-.58),u_(n,t,8.95,.36,-2.15),d_(n,t);let o=new Ce;o.name="layer-book-casing";let r=Qf(t,"right",e);o.add(r);let a=new Ce;a.name="right-page-surface",a.position.set(0,0,0),o.add(a);let l=new Ce;l.name="left-page-hinge",l.position.set(0,Wi,0);let c=new Ce;c.position.set(0,-Wi,0);let h=Qf(t,"left",e);c.add(h),l.add(c);let u=new Ce;u.name="left-page-surface",u.position.set(0,-Wi,0),l.add(u),o.add(l);let d=new Ce,f=new D(new it(.52,.14,fi+.62),t.bookCover);f.position.set(0,-ei-ti*.5,0),f.receiveShadow=!0,f.castShadow=!0,d.add(f);for(let E of[-3.4,-1.1,1.1,3.4]){let y=new D(new it(.54,.15,.15),t.bookSpineGold);y.position.set(0,-ei-ti*.5,E),d.add(y)}let m=new D(new it(ti,Wi*2+ei*2+ti,fi+.62),t.bookCover);m.position.set(-.08,Wi,0),m.visible=!1,d.add(m),o.add(d);let v=new Ce;v.name="spine-vfold-center",v.position.set(0,Wi,0),o.add(v);let g=new D(new Et(.18,fi-.12),t.kraft);g.rotation.x=-Math.PI/2,g.position.set(0,.002,0),g.receiveShadow=!0,o.add(g);let p=new D(new it(.24,.016,1.38),t.crimson);p.position.set(.02,-.26,fi*.5+.56),p.rotation.x=.16,p.castShadow=!0,o.add(p);function M(E){let y=Zf(E);return l.rotation.z=y.leftHingeRotZ,v.rotation.z=y.spineCenterRotZ,o.position.x=y.bookShiftX,m.visible=E<75,m.position.x=E<15?0:-.14,y}return{deskGroup:n,bookRoot:o,rightPageSurface:a,leftPageSurface:u,spineCenterGroup:v,leftHinge:l,updateOpenAngle:M}}function Qf(i,e,t){let n=new Ce,s=e==="right"?1:-1,o=Ho+.36,r=fi+.6,a=s*(o*.5+.04),l=new D(Pe(o,ti,r,.055,2),i.bookCover);l.position.set(a,-ei-ti*.5,0),l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=new D(Pe(o+.03,.032,r+.03,.014,2),i.bookSpineGold);if(c.position.set(a,-ei-.014,0),n.add(c),e==="left"){let v=new D(new it(o-1.15,.024,r-1.35),i.bookSpineGold);v.position.set(a,-ei-ti-.008,0),n.add(v);let g=new D(new it(o-1.38,.03,r-1.58),i.bookCover);g.position.set(a,-ei-ti-.01,0),n.add(g);let p=new D(new Ve(1.05,1.05,.036,28),i.bookSpineGold);p.position.set(a,-ei-ti-.014,-.35),n.add(p);let M=new D(new Ve(.84,.84,.04,24),i.crimson);M.position.set(a,-ei-ti-.015,-.35),n.add(M)}for(let v of[-1,1]){let g=new D(Pe(.68,ti+.025,.68,.04,2),i.bookSpineGold);g.position.set(s*(o-.24),-ei-ti*.5,v*(r*.5-.26)),n.add(g)}let h=e==="left"?i.pageTopLeft:i.pageTopRight,u=[i.pageEdge,i.pageEdge,h,i.pageLinen,i.pageEdge,i.pageEdge],d=Ho-.08,f=new D(new it(d,ei,fi),u);f.position.set(s*(d*.5+.08),-ei*.5,0),f.castShadow=!0,f.receiveShadow=!0,n.add(f);for(let v of[.05,.11]){let g=new D(new it(d-v*.9,.028,fi-v*.5),i.paperSnow);g.position.set(s*(d*.5+.08),-v*1.4,0),g.receiveShadow=!0,n.add(g)}let m=new Ot(new on(f.geometry,30),new Ct({color:10373691,transparent:!0,opacity:.55}));return m.visible=!1,f.add(m),t.push(m),n}function l_(i,e,t,n,s,o){let r=new Ce;r.position.set(t,n,s),r.rotation.y=o;let a=new it(.16,.04,2.45),l=new D(a,e.metalDark);l.position.set(.08,.02,.65),l.rotation.y=-.13,l.castShadow=!0;let c=new D(a,e.metalDark);c.position.set(-.08,.055,.65),c.rotation.y=.13,c.castShadow=!0;let h=new Qt(.38,.095,10,22),u=new D(h,e.scissorBlue);u.rotation.x=Math.PI/2,u.scale.set(1,1.18,1),u.position.set(-.36,.075,-.82),u.castShadow=!0;let d=new D(h,e.scissorBlue);d.rotation.x=Math.PI/2,d.scale.set(1,1.18,1),d.position.set(.36,.075,-.82),d.castShadow=!0;let f=new D(new Ve(.085,.085,.11,12),e.brass);f.position.set(0,.05,.12),r.add(l,c,u,d,f),i.add(r)}function c_(i,e,t,n,s,o){let r=new Ce;r.position.set(t,n,s),r.rotation.y=o;for(let l=0;l<3;l++){let c=new D(new it(1.05,.024,.11),e.paperSnow);c.rotation.y=l*Math.PI/3,c.castShadow=!0,c.receiveShadow=!0,r.add(c)}let a=new D(new Ve(.18,.18,.026,6),e.paperSnow);r.add(a),i.add(r)}function nu(i,e,t,n,s,o,r){let a=new Ce;a.position.set(t,n,s),a.rotation.set(0,r,Math.PI/2);let l=new qe({color:o,roughness:.72}),c=new D(new Ve(.15,.15,2.05,12),l);c.castShadow=!0;let h=new D(new St(.15,.38,12),l);h.position.y=1.21;let u=new D(new Ve(.158,.158,1.25,12),e.kraft);a.add(c,h,u),i.add(a)}function h_(i,e,t,n,s,o){let r=new Ce;r.position.set(t,n,s),r.rotation.set(0,o,Math.PI/2);let a=new D(new Ve(.12,.12,3,6),e.kraft);a.castShadow=!0;let l=new D(new St(.12,.38,8),e.cottageWood);l.position.y=1.69;let c=new D(new St(.04,.14,8),e.metalDark);c.position.y=1.82;let h=new D(new Ve(.125,.125,.22,10),e.brass);h.position.y=-1.52;let u=new D(new Ve(.12,.12,.22,10),e.crimson);u.position.y=-1.72,r.add(a,l,c,h,u),i.add(r)}function u_(i,e,t,n,s){let o=new Ce;o.position.set(t,n,s);let r=new D(new Je(.76,18,14),e.cotton);r.castShadow=!0,r.receiveShadow=!0,o.add(r);let a=new Qt(.77,.048,8,28);for(let h=0;h<6;h++){let u=new D(a,h%2===0?e.paperSnow:e.cotton);u.rotation.set(h*.72,h*.58,.35+h*.18),o.add(u)}let l=new On([new z(.4,-.5,.45),new z(.95,-.68,.85),new z(1.3,-.72,1.28),new z(1.05,-.72,1.82)]),c=new D(new So(l,18,.036,6,!1),e.paperSnow);o.add(c),i.add(o)}function d_(i,e){let t=[{x:9,z:.4,w:2.15,d:1.65,r:.25,mat:e.kraft},{x:9.6,z:1.45,w:1.45,d:1.08,r:-.38,mat:e.paperSnow},{x:-9.1,z:1.35,w:1.65,d:1.2,r:-.26,mat:e.kraft},{x:-9.4,z:-.35,w:1.15,d:.85,r:.48,mat:e.paperSnow},{x:2.1,z:6.1,w:1.45,d:.88,r:.18,mat:e.kraft}];for(let n of t){let s=new D(new it(n.w,.032,n.d),n.mat);s.position.set(n.x,-.4,n.z),s.rotation.y=n.r,s.receiveShadow=!0,s.castShadow=!0,i.add(s)}}function tp(i){let e='<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="\u7EB8\u827A\u63D2\u753B">',t="</svg>";switch(i){case"tree":return`${e}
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
      ${t}`}}var An=[{id:"tree",code:"01",name:"\u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811",shortName:"\u5723\u8BDE\u6811",category:"\u4E2D\u5FC3\u5730\u6807 \xB7 \u97F3\u4E50\u76D2",hotspotPos:[0,5.2,-.3],target:[0,2.2,-.3],cameraPos:[4.8,4.9,7.6],story:"\u8DE8\u5750\u4E8E\u7CBE\u88C5\u7ACB\u4F53\u4E66\u4E2D\u592E\u4E66\u810A\u4E0A\uFF0C\u7531 7 \u5C42\u624B\u98CE\u7434\u5361\u7EB8\u5C42\u53E0\u6491\u8D77\u3002\u7FFB\u5F00\u4E66\u9875\u65F6\u8936\u76B1\u5982\u7434\u98CE\u7BB1\u822C\u8212\u5C55\uFF0C\u9876\u7AEF\u70EB\u91D1\u4E94\u89D2\u661F\u968F\u516B\u97F3\u76D2\u65CB\u5F8B\u8F7B\u8F7B\u65CB\u8F6C\uFF0C\u6811\u4E0B\u6446\u6EE1\u624B\u5DE5\u624E\u5E26\u7684\u7EB8\u793C\u76D2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u653E\u5C04\u624B\u98CE\u7434\u94F0\u94FE \xB7 \u70EB\u91D1\u661F\u9970 \xB7 \u547C\u5438\u706F\u4E32",actionLabel:"\u594F\u54CD\u516B\u97F3\u76D2\u5E76\u65CB\u8F6C",actionKind:"tree-music",audioPos:[0,2,-.3],audioHint:"\u516B\u97F3\u76D2\u5723\u8BDE\u65CB\u5F8B \xB7 \u53D1\u6761\u8F7B\u54CD"},{id:"train",code:"02",name:"\u84B8\u6C7D\u7EB8\u677F\u5C0F\u706B\u8F66",shortName:"\u5C0F\u706B\u8F66",category:"\u52A8\u6001\u673A\u68B0 \xB7 \u8F68\u9053",hotspotPos:[-2,1.35,3.95],target:[-.8,.75,2.8],cameraPos:[-6.8,3.8,8.6],story:"\u91C7\u7528\u7EA2\u7EFF\u53CC\u8272\u74E6\u695E\u5361\u7EB8\u62FC\u642D\u800C\u6210\uFF0C\u914D\u5907\u8F66\u5934\u6696\u5149\u63A2\u7167\u706F\u3001\u5F80\u590D\u8054\u52A8\u9A71\u52A8\u8FDE\u6746\u4E0E\u4E24\u8282\u4EAE\u7A97\u5BA2\u8F66\u53A2\u3002\u6CBF\u7740\u4E66\u9875\u4E0A\u7684\u6298\u75D5\u6728\u8F68\u7F13\u7F13\u7A7F\u884C\uFF0C\u70DF\u56F1\u5410\u51FA\u84EC\u677E\u7684\u68C9\u82B1\u7EB8\u70DF\u56E2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u95ED\u5408\u6837\u6761\u6298\u75D5\u8F68\u9053 \xB7 \u8FDE\u6746\u8F66\u8F6E \xB7 \u68C9\u82B1\u84B8\u6C7D",actionLabel:"\u62C9\u54CD\u84B8\u6C7D\u6C7D\u7B1B",actionKind:"train-whistle",audioPos:[-2,.8,3.8],audioHint:"\u84B8\u6C7D\u8282\u594F \xB7 \u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B"},{id:"cottage",code:"03",name:"\u7EB8\u96D5\u6696\u5FC3\u5C0F\u5C4B",shortName:"\u6696\u5FC3\u5C0F\u5C4B",category:"\u5EFA\u7B51\u4EA4\u4E92 \xB7 \u7FFB\u9876",hotspotPos:[4.48,2.25,-3.85],target:[4.2,.72,-3.85],cameraPos:[6.4,7.6,1.9],story:"\u56DB\u680B\u8986\u7740\u8C61\u7259\u96EA\u6BE1\u7684\u6696\u6728\u8272\u5C0F\u5C4B\u73AF\u62B1\u5723\u8BDE\u5E7F\u573A\u300203 \u53F7\u4E3B\u5C4B\u91C7\u7528\u53CC\u9762\u94F0\u94FE\u5C4B\u9876\u8BBE\u8BA1\u2014\u2014\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5373\u53EF\u6380\u5F00\u539A\u96EA\u5C4B\u9876\uFF0C\u7AA5\u89C1\u5C4B\u5185\u6E29\u6696\u8DF3\u52A8\u7684\u5FAE\u7F29\u58C1\u7089\u3001\u6276\u624B\u6905\u4E0E\u5723\u8BDE\u889C\u3002",craftNote:"\u5DE5\u827A\uFF1A\u53CC\u6298\u75D5\u7FFB\u76D6\u5C4B\u9876 \xB7 \u900F\u5149\u7A97\u819C \xB7 \u5FAE\u7F29\u58C1\u7089",actionLabel:"\u7FFB\u5F00/\u5408\u4E0A\u5C0F\u5C4B\u5C4B\u9876",actionKind:"cottage-roof",audioPos:[4.6,1.1,-1.75],audioHint:"\u6696\u7089\u67F4\u706B\u8F7B\u7206 \xB7 \u5BA4\u5185\u4F4E\u8BED"},{id:"market",code:"04",name:"\u7F8A\u6BDB\u6BE1\u51AC\u65E5\u5E02\u96C6",shortName:"\u51AC\u65E5\u5E02\u96C6",category:"\u7FA4\u843D\u7EC6\u8282 \xB7 \u644A\u4F4D",hotspotPos:[3.25,2.1,2.25],target:[3.25,.85,2.25],cameraPos:[7.4,4.2,7.6],story:"\u56DB\u5EA7\u7EA2\u767D\u4E0E\u68EE\u6797\u7EFF\u6761\u7EB9\u906E\u9633\u7BF7\u644A\u4F4D\u9519\u843D\u6392\u5F00\uFF0C\u7BF7\u9876\u8986\u96EA\u5E76\u914D\u5706\u5F27\u6CE2\u6D6A\u5782\u8FB9\u4E0E\u5F69\u8272\u4E09\u89D2\u7EB8\u65D7\u4E32\u3002\u67DC\u53F0\u4E0A\u6446\u7740\u70ED\u53EF\u53EF\u676F\u4E0E\u8774\u8776\u7ED3\u793C\u76D2\uFF0C\u6234\u7740\u7ED2\u7403\u6BDB\u7EBF\u5E3D\u7684\u7F8A\u6BDB\u6BE1\u6751\u6C11\u6B63\u51D1\u5728\u706F\u5F71\u4E0B\u4E92\u9053\u8282\u65E5\u795D\u798F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u538B\u5236\u7F8A\u6BDB\u6BE1\u6CE2\u6D6A\u7BF7\u5E03 \xB7 \u5F69\u65D7\u4E32 \xB7 \u67DC\u53F0\u5FAE\u7F29\u9053\u5177",actionLabel:"\u70B9\u4EAE\u5E02\u96C6\u4E32\u706F\u4E0E\u94C3\u58F0",actionKind:"market-cheer",audioPos:[3.05,.9,2.05],audioHint:"\u5E02\u96C6\u94DC\u94C3 \xB7 \u6E29\u6696\u8282\u65E5\u55A7\u56A3"},{id:"pond",code:"05",name:"\u51B0\u5C01\u6E9C\u51B0\u573A",shortName:"\u6E9C\u51B0\u573A",category:"\u666F\u89C2\u5207\u9762 \xB7 \u8F68\u8FF9",hotspotPos:[-3.05,1.4,2.05],target:[-3.05,.45,2.05],cameraPos:[-7.2,4.8,7.8],story:"\u4ECE\u5DE6\u4E66\u9875\u526A\u88C1\u51FA\u7684\u6709\u673A\u80BE\u5F62\u53CC\u5C42\u53E0\u7EB8\u51B0\u6E56\uFF0C\u56DB\u5468\u73AF\u7ED5\u6728\u6805\u680F\u3001\u957F\u6905\u4E0E\u590D\u53E4\u6696\u5149\u8DEF\u706F\u3002\u4E09\u4F4D\u6BDB\u6BE1\u6ED1\u51B0\u5C0F\u4EBA\u4EA4\u66FF\u8E6C\u51B0\u3001\u8212\u5C55\u53CC\u81C2\uFF0C\u6CBF\u76F8\u4F4D\u9519\u5F00\u7684\u82B1\u6837\u8F68\u8FF9\u8F7B\u76C8\u6ED1\u884C\u4E14\u6C38\u4E0D\u76F8\u649E\u3002",craftNote:"\u5DE5\u827A\uFF1A\u80BE\u5F62\u53CC\u5C42\u96EA\u5CB8 \xB7 \u53C2\u6570\u5316\u65E0\u78B0\u649E\u8F68\u8FF9 \xB7 \u590D\u53E4\u8DEF\u706F",actionLabel:"\u82B1\u6837\u6ED1\u51B0\u65CB\u8F6C\u52A0\u901F",actionKind:"pond-twirl",audioPos:[-3.05,.5,2.05],audioHint:"\u51B0\u5200\u5212\u51B0 \xB7 \u8F7B\u76C8\u98CE\u94C3\u58F0"},{id:"carousel",code:"06",name:"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66",shortName:"\u6728\u9A6C\u98CE\u8F66",category:"\u52A8\u529B\u5B66 \xB7 \u53CC\u673A\u5173",hotspotPos:[-4.15,2.1,-4.08],target:[-4.15,.9,-4.08],cameraPos:[-8.2,4.6,2.8],story:"\u5E7F\u573A\u897F\u4FA7\u77D7\u7ACB\u7740\u516B\u89D2\u6761\u7EB9\u9876\u68DA\u7684\u7EB8\u827A\u65CB\u8F6C\u6728\u9A6C\uFF0C\u516D\u5339\u5C0F\u9A6C\u968F\u4E50\u5F8B\u4E0A\u4E0B\u8D77\u4F0F\uFF1B\u4E1C\u540E\u65B9\u96EA\u4E18\u4E0A\u7684\u56DB\u53F6\u6728\u683C\u98CE\u8F66\u501F\u7740\u51AC\u65E5\u5FAE\u98CE\u7F13\u7F13\u8F6C\u52A8\uFF0C\u5171\u540C\u6784\u6210\u7ACB\u4F53\u4E66\u7684\u7AE5\u8BDD\u673A\u68B0\u5FC3\u810F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u5206\u5C42\u5706\u9525\u4F1E\u9876 \xB7 \u66F2\u67C4\u4E0A\u4E0B\u8D77\u4F0F \xB7 \u56DB\u53F6\u98CE\u8F6E",actionLabel:"\u5F00\u542F\u6728\u9A6C\u534E\u5C14\u5179\u52A0\u901F",actionKind:"carousel-boost",audioPos:[-3.9,1.2,-1.65],audioHint:"\u6E38\u56ED\u98CE\u7434 \xB7 \u9F7F\u8F6E\u8F7B\u8F6C\u58F0"}],an=[{id:"book",name:"01 \xB7 \u7CBE\u88C5\u4E66\u58F3\u4E0E\u4E66\u810A",offsetY:0,labelPos:[3.2,.2,3.8]},{id:"terrain",name:"02 \xB7 \u6298\u75D5\u5730\u5F62\u4E0E\u51B0\u6E56\u5207\u5C42",offsetY:.95,labelPos:[-3.8,1.2,2]},{id:"arch",name:"03 \xB7 \u5C0F\u5C4B\u3001\u5E02\u96C6\u4E0E\u56F4\u680F\u7FA4",offsetY:2.1,labelPos:[3.8,2.5,-.8]},{id:"tree",name:"04 \xB7 \u4E2D\u5FC3\u624B\u98CE\u7434\u5723\u8BDE\u6811",offsetY:3.4,labelPos:[0,5.2,-.3]},{id:"kinetic",name:"05 \xB7 \u5C0F\u706B\u8F66\u4E0E\u6ED1\u51B0\u4EBA",offsetY:4.5,labelPos:[-3.4,4.8,2.4]},{id:"fx",name:"06 \xB7 \u98D8\u96EA\u7C92\u5B50\u4E0E\u5149\u6655\u5C42",offsetY:5.6,labelPos:[2.4,5.9,0]}];function ni(i,e,t,n,s=.008,o){let r=new D(new Et(t,n),e.contactShadow);r.rotation.x=-Math.PI*.5,r.position.y=s,r.renderOrder=1,o&&o(r),i.add(r)}function Sr(i){let e=new Ce;for(let t of[-.06,.06]){let n=new D(Pe(.68,.042,.095,.015,2),i.woodClapboard);n.position.set(0,.16,t),n.castShadow=!0,e.add(n)}for(let t of[.25,.34]){let n=new D(Pe(.68,.055,.036,.014,2),i.woodClapboard);n.position.set(0,t,-.1),n.rotation.x=-.14,e.add(n)}for(let t of[-.28,.28]){let n=new D(Pe(.052,.18,.22,.016,2),i.barkDark);n.position.set(t,.09,0);let s=new D(Pe(.048,.038,.22,.014,2),i.barkDark);s.position.set(t,.24,0);let o=new D(Pe(.044,.24,.044,.014,2),i.barkDark);o.position.set(t,.26,-.1),o.rotation.x=-.14,e.add(n,s,o)}return e}function ml(i,e,t){let n=new Ce,s=new D(new Ve(.072,.105,.14,6),i.metalDark);s.position.y=.07;let o=new D(new Ve(.052,.068,.08,6),i.metalDark);o.position.y=.17;let r=new D(new Ve(.028,.04,.88,6),i.metalDark);r.position.y=.62,r.castShadow=!0;let a=new D(new Ve(.115,.06,.05,6),i.metalDark);a.position.y=1.05;let l=i.lanternBulb.clone();e.push({mat:l,day:.22,night:2.6});let c=new D(new Ve(.1,.078,.18,6),l);c.position.y=1.16;for(let d=0;d<6;d++){let f=d/6*Math.PI*2,m=new D(new it(.012,.2,.012),i.metalDark);m.position.set(Math.cos(f)*.095,1.16,Math.sin(f)*.095),n.add(m)}let h=new D(new St(.155,.12,6),i.metalDark);h.position.y=1.3;let u=new D(new Je(.024,6,6),i.brass);return u.position.y=1.38,n.add(s,o,r,a,c,h,u),n}function iu(i,e,t){let n=new Ce,s=new qe({color:e,roughness:.92}),o=new D(Pe(.052,.16,.058,.016,1),i.twilightBlue);o.position.set(-.045,.08,0);let r=new D(Pe(.052,.16,.058,.016,1),i.twilightBlue);if(r.position.set(.045,.08,0),t){let g=new it(.016,.024,.16),p=new D(g,i.paperSnow);p.position.set(0,-.08,.025);let M=p.clone();o.add(p),r.add(M)}let a=new D(new St(.125,.34,10),s);a.position.y=.28,a.castShadow=!0;let l=new D(Pe(.048,.2,.048,.016,1),s);l.position.set(-.13,.32,0),l.rotation.z=t?.65:.3;let c=new D(Pe(.048,.2,.048,.016,1),s);c.position.set(.13,.32,0),c.rotation.z=t?-.65:-.3;let h=new D(new Je(.09,10,10),i.kraft);h.position.y=.51,h.castShadow=!0;let u=new D(new St(.1,.15,10),s);u.position.y=.62;let d=new D(new Qt(.092,.018,6,10),i.cotton);d.rotation.x=Math.PI*.5,d.position.y=.56;let f=new D(new Je(.036,6,6),i.cotton);f.position.y=.7;let m=new D(new Qt(.082,.024,6,12),i.cotton);m.rotation.x=Math.PI*.5,m.position.y=.44;let v=new D(Pe(.04,.16,.022,.008,1),i.cotton);return v.position.set(.06,.37,-.08),v.rotation.x=.25,n.add(o,r,a,l,c,h,u,d,f,m,v),{root:n,legL:o,legR:r,armL:l,armR:c}}function us(i,e,t,n){let s=t*2,o=[],r=[0,e*.5,0],a=-e*.5,l=[];for(let h=0;h<s;h++){let u=h/s*Math.PI*2,d=h%2===0?i:i*n,f=a+(h%2===0?-.055:.075);l.push([Math.cos(u)*d,f,Math.sin(u)*d])}for(let h=0;h<s;h++){let u=l[h],d=l[(h+1)%s];o.push(...r,...d,...u),o.push(0,a+.05,0,...u,...d)}let c=new Ze;return c.setAttribute("position",new ot(o,3)),c.computeVertexNormals(),c}function np(i,e,t){let n=new ss;for(let o=0;o<10;o++){let r=o*Math.PI/5+Math.PI/2,a=o%2===0?i:e,l=Math.cos(r)*a,c=Math.sin(r)*a;o===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();let s=new os(n,{depth:t,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});return s.center(),s}function ip(i,e,t,n,s,o,r,a,l,c){let h=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],u=null,d=null,f=null,m=null;return h.forEach((v,g)=>{let p=new Ce;p.position.set(v.x,.16,v.z),p.rotation.y=v.rot,p.scale.setScalar(v.scale),l(p,v.interactive?"cottage-03":`cottage-${g}`,"cottage",["terrain"],.06),ni(p,t,2.35,1.98,.01,c);let M=1.72,E=1.06,y=1.36,b=.18,w=new D(Pe(M+.16,.2,y+.16,.045,2),t.stonePlinth);w.position.y=.1,w.castShadow=!0,w.receiveShadow=!0,p.add(w);let T=new D(Pe(.56,.075,.22,.02,2),t.stonePlinth);T.position.set(0,.038,y*.5+.13);let S=new D(Pe(.5,.09,.16,.022,2),t.stonePlinth);if(S.position.set(0,.11,y*.5+.08),p.add(T,S),v.interactive){let pe=new D(Pe(M,E,.11,.03,2),t.tudorWall);pe.position.set(0,b+E*.5,y*.5-.11*.5);let Se=new D(Pe(M,E,.11,.03,2),t.tudorWall);Se.position.set(0,b+E*.5,-y*.5+.11*.5);let Ee=new D(Pe(.11,E,y-.11*2,.03,2),t.tudorWall);Ee.position.set(-M*.5+.11*.5,b+E*.5,0);let He=new D(Pe(.11,E,y-.11*2,.03,2),t.tudorWall);He.position.set(M*.5-.11*.5,b+E*.5,0);let Be=new D(Pe(M-.1,.055,y-.1,.018,2),t.woodClapboard);Be.position.set(0,b+.028,0),[pe,Se,Ee,He,Be].forEach(At=>{At.castShadow=!0,At.receiveShadow=!0,p.add(At)});let ze=new D(new it(M-.24,.28,.02),t.woodClapboard);ze.position.set(0,b+.18,-y*.5+.115),p.add(ze);let Ue=new D(new Ve(.46,.46,.02,20),t.crimson);Ue.position.set(.06,b+.065,.12);let ie=new D(new Ve(.36,.36,.024,20),t.kraft);ie.position.set(.06,b+.067,.12);let _e=new D(new Ve(.24,.24,.028,20),t.feltGreen);_e.position.set(.06,b+.069,.12),p.add(Ue,ie,_e);let Fe=new D(Pe(.56,.62,.26,.036,2),t.brick);Fe.position.set(-.22,b+.33,-y*.5+.23);let G=new D(Pe(.68,.075,.32,.024,2),t.barkDark);G.position.set(-.22,b+.66,-y*.5+.24);for(let At of[-.18,0,.18]){let zt=new D(Pe(.068,.13,.044,.018,2),t.crimson);zt.position.set(-.22+At,b+.55,-y*.5+.38);let Jt=new D(Pe(.082,.036,.052,.012,2),t.cotton);Jt.position.set(-.22+At,b+.61,-y*.5+.38),p.add(zt,Jt)}for(let At of[-.24,.24]){let zt=new D(new Ve(.024,.024,.11,8),t.paperSnow);zt.position.set(-.22+At,b+.74,-y*.5+.24);let Jt=new D(new Je(.02,6,6),t.lanternBulb);Jt.position.set(-.22+At,b+.81,-y*.5+.24),p.add(zt,Jt)}let me=new D(Pe(.3,.24,.08,.025,2),new ht({color:3086350}));me.position.set(-.22,b+.18,-y*.5+.34);let le=new D(new Ve(.036,.036,.22,6),t.barkDark);le.rotation.z=Math.PI*.5,le.position.set(-.22,b+.12,-y*.5+.37),f=new D(new St(.11,.26,6),new ht({color:16747563})),f.position.set(-.22,b+.22,-y*.5+.37),m=new D(new St(.065,.18,6),new ht({color:16770168})),m.position.set(-.22,b+.2,-y*.5+.38),d=new yn(16751421,.8,4,1.5),d.position.set(-.1,b+.56,0),p.add(Fe,G,me,le,f,m,d);let xe=(At,zt,Jt,ge,Oe,$e,Re)=>{let pt=new Ce;pt.position.set(At,zt,Jt),pt.rotation.y=ge;let N=new D(Pe(Oe,$e,.03,.008,1),t.goldFoil),ce=new D(new Et(Oe-.06,$e-.06),Re);ce.position.z=.017,pt.add(N,ce),p.add(pt)};xe(-.22,b+.87,-y*.5+.125,0,.32,.22,t.ice),xe(M*.5-.125,b+.72,-.26,-Math.PI*.5,.22,.18,t.kraft),xe(M*.5-.125,b+.74,.04,-Math.PI*.5,.2,.22,t.feltGreenLight),xe(M*.5-.125,b+.54,.28,-Math.PI*.5,.22,.16,t.crimson);let Le=new Ce;Le.position.set(.5,b+.06,-.34);let ke=new D(new Ve(.035,.045,.12,6),t.barkDark);ke.position.y=.06;let Ke=new D(new St(.18,.26,7),t.feltGreen);Ke.position.y=.22;let dt=new D(new St(.13,.24,7),t.feltGreenLight);dt.position.y=.38;let ft=new D(new $a(.04,0),t.goldFoil);ft.position.y=.53,Le.add(ke,Ke,dt,ft);for(let At=0;At<4;At++){let zt=At/4*Math.PI*2,Jt=new D(new Je(.022,6,6),At%2===0?t.lanternBulb:t.crimson);Jt.position.set(Math.cos(zt)*.11,.26+At%2*.08,Math.sin(zt)*.11),Le.add(Jt)}p.add(Le);let ct=new Ce,lt=new D(Pe(.32,.16,.28,.05,2),t.crimson);lt.position.y=.08;let $t=new D(Pe(.32,.3,.09,.042,2),t.crimson);$t.position.set(0,.24,-.09);let en=new D(Pe(.16,.12,.055,.025,2),t.kraft);en.position.set(0,.2,-.02),en.rotation.x=-.25;for(let At of[-.155,.155]){let zt=new D(Pe(.068,.19,.26,.028,2),t.crimson);zt.position.set(At,.15,0),ct.add(zt)}ct.add(lt,$t,en),ct.position.set(.46,b+.06,.16),ct.rotation.y=-.85,p.add(ct);let _n=new D(new Ve(.18,.15,.2,12),t.barkDark);_n.position.set(.04,b+.16,.14);let Zt=new D(new Ve(.075,.065,.02,10),t.paperSnow);Zt.position.set(.02,b+.27,.12);let ln=new D(new Ve(.036,.03,.065,8),t.crimson);ln.position.set(.12,b+.29,.17);let vi=new D(new Ve(.036,.03,.065,8),t.paperSnow);vi.position.set(-.04,b+.29,.21),p.add(_n,Zt,ln,vi);for(let At=-3;At<=3;At++){let zt=new D(new Je(.026,6,6),t.lanternBulb);zt.position.set(At*.21,b+.96-Math.cos(At*.45)*.04,-y*.5+.14),p.add(zt)}let Hn=new Ot(new on(new it(M,E,y),24),new Ct({color:10373691,transparent:!0,opacity:.72}));Hn.position.y=b+E*.5,Hn.visible=!1,p.add(Hn),n.push(Hn)}else{let re=new D(Pe(M,E,y,.055,2),t.tudorWall);re.position.y=b+E*.5,re.castShadow=!0,re.receiveShadow=!0,p.add(re);let pe=new Ot(new on(new it(M,E,y),24),new Ct({color:10373691,transparent:!0,opacity:.58}));pe.position.y=b+E*.5,pe.visible=!1,p.add(pe),n.push(pe)}for(let re of[-M*.5,M*.5])for(let pe of[-y*.5,y*.5]){let Se=new D(Pe(.105,E+.04,.105,.024,2),t.barkDark);Se.position.set(re,b+E*.5,pe),p.add(Se)}let _=new D(Pe(M+.06,.072,.08,.02,2),t.barkDark);_.position.set(0,b+E-.04,y*.5+.01);let x=_.clone();x.position.z=-y*.5-.01;let P=new D(Pe(M+.07,.055,y+.07,.018,2),t.barkDark);P.position.set(0,b+.028,0),p.add(_,x,P);for(let re of[-1,1]){let pe=new D(Pe(.05,E,.06,.014,1),t.barkDark);pe.position.set(re*(M*.5+.015),b+E*.5,0),p.add(pe);for(let Se of[-.46,.46]){let Ee=new D(Pe(.048,.86,.048,.014,1),t.barkDark);Ee.position.set(re*(M*.5+.015),b+E*.54,Se>0?.34:-.34),Ee.rotation.x=Se,p.add(Ee)}}let k=new D(Pe(.46,.64,.065,.028,2),t.barkDark);k.position.set(0,b+.32,y*.5+.02);let U=new D(Pe(.36,.56,.062,.022,2),t.woodClapboard);U.position.set(0,b+.29,y*.5+.036);let R=new D(new Je(.026,8,8),t.goldFoil);R.position.set(.11,b+.28,y*.5+.075);let F=new D(Pe(.56,.055,.22,.018,2),t.shingleRoof);F.position.set(0,b+.66,y*.5+.1),F.rotation.x=.22;let V=new D(Pe(.54,.068,.18,.03,2),t.paperSnow);V.position.set(0,b+.71,y*.5+.09),V.rotation.x=.22;for(let re of[-.22,.22]){let pe=new D(Pe(.04,.16,.04,.01,1),t.barkDark);pe.position.set(re,b+.59,y*.5+.08),pe.rotation.x=-.6,p.add(pe)}let $=new D(new Qt(.095,.03,8,14),t.feltGreen);$.position.set(0,b+.44,y*.5+.076);let H=new D(Pe(.085,.05,.03,.012,1),t.crimson);H.position.set(0,b+.525,y*.5+.084);let X=t.lanternBulb.clone();s.push({mat:X,day:.25,night:2.5});let te=new D(new Je(.044,8,8),X);te.position.set(.28,b+.56,y*.5+.086),p.add(k,U,R,F,V,$,H,te);let q=t.windowGlow.clone();s.push({mat:q,day:.32,night:2.5});let K=(re,pe,Se,Ee,He=1)=>{let Be=new Ce;Be.position.set(re,pe,Se),Be.rotation.y=Ee,Be.scale.setScalar(He);let ze=new D(Pe(.4,.4,.038,.018,2),t.paperSnow),Ue=new D(new Et(.3,.3),q);Ue.position.z=.021;let ie=new D(Pe(.32,.026,.026,.008,1),t.barkDark);ie.position.z=.026;let _e=new D(Pe(.026,.32,.026,.008,1),t.barkDark);_e.position.z=.026;let Fe=new D(Pe(.46,.07,.11,.028,2),t.paperSnow);Fe.position.set(0,-.2,.035);for(let G of[-.23,.23]){let me=new D(Pe(.09,.35,.034,.014,2),t.feltGreen);me.position.set(G,0,.018),Be.add(me)}Be.add(ze,Ue,ie,_e,Fe),p.add(Be)};K(-.54,b+.56,y*.5+.022,0),K(.54,b+.56,y*.5+.022,0),K(M*.5+.022,b+.56,0,Math.PI*.5),K(-M*.5-.022,b+.56,0,-Math.PI*.5);for(let re=0;re<3;re++){let pe=new D(new Ve(.048,.048,.28,6),t.barkDark);pe.rotation.x=Math.PI*.5,pe.position.set(-M*.5-.07,b+.055+(re===2?.07:0),.32+(re===1?.1:re===2?.05:0)),p.add(pe)}let he=new Ce;he.position.set(0,b+E,v.interactive?-y*.5:0);let J=new Ce;J.position.set(0,0,v.interactive?y*.5:0);let fe=new ss;fe.moveTo(-y*.5,0),fe.lineTo(0,.72),fe.lineTo(y*.5,0),fe.closePath();let A=new os(fe,{depth:.08,bevelEnabled:!1});A.rotateY(Math.PI*.5);for(let re of[-1,1]){let pe=new D(A,t.tudorWall);pe.position.set(re*(M*.5-.04)-.04,0,0),J.add(pe);let Se=new D(Pe(.05,.64,.05,.012,1),t.barkDark);Se.position.set(re*(M*.5+.012),.32,0),J.add(Se);let Ee=new D(new Et(.18,.2),q);Ee.position.set(re*(M*.5+.025),.3,0),Ee.rotation.y=re>0?Math.PI*.5:-Math.PI*.5,J.add(Ee)}if(v.interactive)for(let re=-2;re<=2;re++){let pe=new D(Pe(.06,.06,1,.012,1),t.barkDark);pe.position.set(re*.38,.38,-.34),pe.rotation.x=-.68;let Se=pe.clone();Se.position.z=.34,Se.rotation.x=.68,J.add(pe,Se)}let C=1.18,O=.7,Y=M+.36,j=new D(Pe(Y,.075,C,.022,2),t.shingleRoof);j.position.set(0,.38,-.44),j.rotation.x=-O,j.castShadow=!0,j.receiveShadow=!0;let ue=new D(Pe(Y,.075,C,.022,2),t.shingleRoof);ue.position.set(0,.38,.44),ue.rotation.x=O,ue.castShadow=!0,ue.receiveShadow=!0,J.add(j,ue);let ee=new D(Pe(Y+.04,.09,.09,.02,2),t.barkDark);ee.position.y=.76,J.add(ee);let W=new D(Pe(Y+.03,.088,.84,.04,2),t.paperSnow);W.position.set(0,.53,-.37),W.rotation.x=-O,W.castShadow=!0,W.receiveShadow=!0;let L=new D(Pe(Y+.03,.088,.84,.04,2),t.paperSnow);L.position.set(0,.53,.37),L.rotation.x=O,L.castShadow=!0,L.receiveShadow=!0;let se=new D(new Ve(.085,.085,Y+.08,12),t.paperSnow);se.rotation.z=Math.PI*.5,se.position.y=.83,J.add(W,L,se);for(let re=-3;re<=3;re++)for(let pe of[-1,1]){let Se=new D(new Je(.095,8,6),t.paperSnow);Se.scale.set(1.3,.58,.85),Se.position.set(re*.28,.28+Math.abs(re)%2*.04,pe*.61),J.add(Se)}let Z=new Ce;Z.position.set(0,.44,y*.28);let ae=new D(Pe(.44,.36,.44,.032,2),t.tudorWall),ye=new D(new Et(.22,.22),q);ye.position.set(0,0,.226);let Ae=new D(new it(.23,.02,.02),t.barkDark);Ae.position.set(0,0,.232);let Ie=new D(new it(.02,.23,.02),t.barkDark);Ie.position.set(0,0,.232);let B=new D(new St(.36,.24,4),t.shingleRoof);B.position.set(0,.28,.02),B.rotation.y=Math.PI*.25;let I=new D(new St(.32,.21,4),t.paperSnow);I.position.set(0,.33,.04),I.rotation.y=Math.PI*.25,Z.add(ae,ye,Ae,Ie,B,I),J.add(Z);let ne=new D(Pe(.32,.38,.32,.03,2),t.brick);ne.position.set(.52,.56,-.22),ne.castShadow=!0;let oe=new D(Pe(.26,.36,.26,.028,2),t.brick);oe.position.set(.52,.88,-.22),oe.castShadow=!0;let Me=new D(Pe(.34,.075,.34,.024,2),t.stonePlinth);Me.position.set(.52,1.08,-.22);for(let re of[-.06,.06]){let pe=new D(new Ve(.04,.048,.12,8),t.crimson);pe.position.set(.52+re,1.15,-.22),J.add(pe)}let Q=new D(Pe(.3,.045,.18,.02,2),t.paperSnow);Q.position.set(.52,1.12,-.16),J.add(ne,oe,Me,Q);let Te=new Tt;if(Te.position.set(.52,1.22,-.22),J.add(Te),r.push(Te),he.add(J),p.add(he),v.interactive){u=he;let re=new yn(16758100,.15,4.6,1.8);re.position.set(0,b+.72,1.18),p.add(re),o.push({light:re,day:0,night:1.8}),a(p,"cottage")}v.parent.add(p)}),{update(v,g,p){if(u&&(u.rotation.x=-v*.98),f&&m&&d){let M=.85+Math.sin(g*14)*.14+Math.cos(g*21)*.08;f.scale.set(1,M,1),m.scale.set(1,.8+M*.25,1),d.intensity=(.9+p*2.1+v*2.4)*M}}}}function sp(i,e,t,n,s,o,r,a){let l=new Ce;l.position.set(3.25,.06,2.25);let c=[{x:-.82,z:-.55,rot:.16,red:!0},{x:.72,z:-.62,rot:-.16,red:!1},{x:-.78,z:.65,rot:2.9,red:!1},{x:.8,z:.58,rot:-2.75,red:!0}],h=[];c.forEach((g,p)=>{let M=new Ce;M.position.set(g.x,0,g.z),M.rotation.y=g.rot,r(M,`market-stall-${p}`,"market",["terrain"],.05),ni(M,e,1.56,1,.008,a);let E=new D(Pe(1.18,.44,.58,.036,2),e.woodClapboard);E.position.y=.22,E.castShadow=!0,E.receiveShadow=!0;let y=new D(Pe(1.26,.065,.66,.025,2),e.kraft);y.position.y=.46;let b=new D(Pe(1.1,.52,.05,.014,1),e.woodClapboard);b.position.set(0,.72,-.25),M.add(E,y,b);for(let te of[.64,.84]){let q=new D(Pe(1.04,.038,.14,.012,1),e.barkDark);q.position.set(0,te,-.18),M.add(q);for(let K=-1;K<=1;K++){let he=te>.7?new D(new Ve(.044,.044,.1,8),K===0?e.goldFoil:K<0?e.crimson:e.feltGreen):new D(Pe(.11,.1,.1,.018,1),K===0?e.crimson:K<0?e.kraft:e.feltGreen);he.position.set(K*.28,te+.07,-.18),M.add(he)}}let w=Pe(.065,.98,.065,.018,2);for(let[te,q]of[[-.53,-.24],[.53,-.24],[-.53,.24],[.53,.24]]){let K=new D(w,e.barkDark);K.position.set(te,.49,q),M.add(K)}for(let te of[-.53,.53]){let q=new D(Pe(.05,.05,.54,.012,1),e.barkDark);q.position.set(te,.96,0),M.add(q)}let T=g.red?e.awningTri:e.awningGreen,S=new D(Pe(1.36,.08,.58,.032,2),T);S.position.set(0,1.07,.22),S.rotation.x=.42,S.castShadow=!0;let _=new D(Pe(1.36,.08,.54,.032,2),T);_.position.set(0,1.07,-.2),_.rotation.x=-.42,_.castShadow=!0;let x=new D(Pe(1.38,.068,.085,.024,2),e.paperSnow);x.position.set(0,1.19,.01);let P=new D(Pe(.56,.062,.28,.028,2),e.paperSnow);P.position.set(-.34,1.13,-.14),P.rotation.x=-.42,M.add(S,_,x,P);for(let te=-3;te<=3;te++){let q=new D(new Ve(.09,.09,.038,10),te%2===0?g.red?e.crimson:e.feltGreen:e.paperSnow);q.rotation.x=Math.PI*.5,q.position.set(te*.18,.91,.46),M.add(q)}for(let te of[-.14,.14]){let q=new D(new it(.028,.14,.028),e.barkDark);q.position.set(te,1.22,.04),M.add(q)}let k=new D(Pe(.42,.17,.038,.014,2),e.marketSign);k.position.set(0,1.3,.04),M.add(k);let U=new D(Pe(.16,.15,.15,.022,1),e.crimson);U.position.set(-.34,.565,.02);let R=new D(Pe(.175,.165,.032,.008,1),e.goldFoil);U.add(R);let F=new D(Pe(.15,.13,.15,.02,1),e.goldFoil);F.position.set(-.08,.555,.05);let V=new D(new Ve(.052,.042,.1,8),e.paperSnow);V.position.set(.22,.54,.02);let $=new D(new Ve(.052,.042,.1,8),e.crimson);$.position.set(.38,.54,-.02),M.add(U,F,V,$);let H=new D(Pe(1.16,.095,.085,.038,2),e.feltGreen);H.position.set(0,.34,.31);for(let te of[-.38,-.18,0,.18,.38]){let q=new D(new Je(.03,6,6),Math.abs(te)===.18?e.lanternBulb:e.crimson);q.position.set(te,.34,.355),M.add(q)}M.add(H);for(let te=-2;te<=2;te++){let q=new qe({color:16770208,emissive:16757575,emissiveIntensity:.7,roughness:.3});h.push(q),n.push({mat:q,day:.22,night:2.3});let K=new D(new Je(.04,6,6),q);K.position.set(te*.24,.87,.44),M.add(K)}let X=new Ot(new on(E.geometry,24),new Ct({color:10373691,transparent:!0,opacity:.65}));X.visible=!1,E.add(X),t.push(X),l.add(M)});let u=[10373691,14262347,4024915,16117739],d=(g,p,M)=>{let E=new On([g,p,M]);l.add(new Wn(new Ze().setFromPoints(E.getPoints(16)),new Ct({color:7096368})));for(let y=1;y<=5;y++){let b=E.getPoint(y/6),w=new D(new St(.068,.14,3),new qe({color:u[y%u.length],roughness:.85}));w.position.set(b.x,b.y-.06,b.z),w.rotation.z=Math.PI,l.add(w)}};d(new z(-1.18,1,-.45),new z(-.26,.78,-.3),new z(.58,1,-.7)),d(new z(-.7,1,.82),new z(.24,.78,.56),new z(1.16,1,.54));let f=[];[[-.12,.08,10373691],[.28,.24,4024915],[-1.45,.35,14262347],[.92,-.05,2307142],[.06,-.52,10373691],[-.22,.62,4024915]].forEach(([g,p,M],E)=>{let y=iu(e,M,!1);y.root.position.set(g,0,p),y.root.rotation.y=E*1.05,l.add(y.root),f.push(y)});let v=new yn(16758876,0,5.2,1.7);return v.position.set(0,1.32,0),l.add(v),s.push({light:v,day:0,night:2.3}),o(l,"market"),i.add(l),{woodPoles:[],update(g,p,M){f.forEach((E,y)=>{let b=M?.16:.04,w=M?9.5:2.1;E.root.rotation.z=Math.sin(g*w+y*1.4)*b,E.root.position.y=M?Math.abs(Math.sin(g*8+y))*.09:0}),M?h.forEach((E,y)=>{E.emissiveIntensity=1.6+Math.sin(g*16+y*.8)*1.1}):h.forEach(E=>{E.emissiveIntensity=Ne(.25,2.3,p)})}}}function op(i,e,t,n,s,o){let r=new Ce;r.position.set(-4.15,.12,-4.08),r.scale.setScalar(.65),s(r,"carousel","carousel",["terrain"],.08),ni(r,e,3,3,.008,o);let a=new D(new Ve(1.26,1.34,.18,8),e.woodClapboard);a.position.y=.09,a.castShadow=!0,a.receiveShadow=!0;let l=new D(new Ve(1.16,1.2,.12,8),e.goldFoil);l.position.y=.22,r.add(a,l);let c=new Ce;c.position.y=.28,r.add(c);let h=new D(new Ve(.14,.18,1.56,8),e.goldFoil);h.position.y=.78,c.add(h);let u=new D(new Ve(1.27,1.27,.28,8,1,!0),e.carouselFrieze);u.position.y=1.46,c.add(u);let d=new D(new Qt(1.29,.042,8,8),e.goldFoil);d.rotation.x=Math.PI*.5,d.rotation.z=Math.PI/8,d.position.y=1.6;let f=d.clone();f.position.y=1.32,c.add(d,f);let m=new D(new St(1.36,.82,8),e.awningTri);m.position.y=2.02,m.castShadow=!0,c.add(m);let v=new D(new Je(.13,10,10),e.goldFoil);v.position.y=2.48;let g=new D(new St(.055,.18,8),e.goldFoil);g.position.y=2.62,c.add(v,g);let p=new Ot(new on(m.geometry,20),new Ct({color:10373691,transparent:!0,opacity:.65}));p.visible=!1,m.add(p),t.push(p);let M=[];for(let y=0;y<16;y++){let b=y/16*Math.PI*2,w=new qe({color:16773058,emissive:16758860,emissiveIntensity:.85});M.push(w);let T=new D(new Je(.048,6,6),w);T.position.set(Math.cos(b)*1.29,1.32,Math.sin(b)*1.29);let S=new D(new Je(.04,6,6),w);S.position.set(Math.cos(b)*1.2,.01,Math.sin(b)*1.2),c.add(T,S)}let E=[];for(let y=0;y<6;y++){let b=y/6*Math.PI*2,w=.82,T=new D(new Ve(.022,.022,1.36,6),e.brass);T.position.set(Math.cos(b)*w,.68,Math.sin(b)*w),c.add(T);let S=new Ce,_=y%2===0?e.paperSnow:e.kraft,x=new D(Pe(.15,.17,.38,.06,2),_),P=new D(Pe(.12,.22,.13,.045,2),_);P.position.set(0,.14,.14),P.rotation.x=.35;let k=new D(Pe(.11,.12,.19,.045,2),_);k.position.set(0,.23,.23),k.rotation.x=.2;let U=new D(Pe(.05,.16,.06,.02,2),e.goldFoil);U.position.set(0,.19,.09);let R=new D(Pe(.05,.14,.05,.02,2),e.goldFoil);R.position.set(0,.02,-.2),R.rotation.x=.4;let F=new D(Pe(.175,.072,.175,.03,2),y%2===0?e.crimson:e.feltGreen);F.position.y=.1;let V=Pe(.045,.18,.048,.018,2);for(let[$,H,X]of[[-.04,.12,-.45],[.04,.12,-.25],[-.04,-.12,.45],[.04,-.12,.25]]){let te=new D(V,_);te.position.set($,-.12,H),te.rotation.x=X,S.add(te)}S.add(x,P,k,U,R,F),S.position.set(Math.cos(b)*w,.44,Math.sin(b)*w),S.rotation.y=-b,c.add(S),E.push({group:S,phase:y*1.05})}return n(r,"carousel"),i.add(r),{update(y,b,w,T){c.rotation.y=y,E.forEach(S=>{S.group.position.y=.44+Math.sin(y*2.5+S.phase)*.16}),M.forEach((S,_)=>{let x=T?(Math.sin(b*18+_*.9)*.5+.5)*2.2:0;S.emissiveIntensity=Ne(.32,2.2,w)+x})}}}function rp(i,e,t,n,s,o){let r=new Ce;r.position.set(6.55,.02,-3.95),r.rotation.y=-.65,r.scale.setScalar(.76),s(r,"windmill","windmill",["terrain"],.08),ni(r,e,1.85,1.85,.008,o);let a=new D(new Ve(.62,.72,.24,8),e.stonePlinth);a.position.y=.12;let l=new D(new Ve(.36,.58,1.85,8),e.woodClapboard);l.position.y=1.12,l.castShadow=!0,l.receiveShadow=!0;for(let b=0;b<8;b++){let w=b/8*Math.PI*2+Math.PI/8,T=new D(new it(.045,1.86,.045),e.barkDark);T.position.set(Math.cos(w)*.47,1.12,Math.sin(w)*.47),T.rotation.y=-w,T.rotation.z=Math.cos(w)*.115,T.rotation.x=-Math.sin(w)*.115,r.add(T)}let c=new D(new St(.46,.62,8),e.shingleRoof);c.position.y=2.34,c.castShadow=!0;let h=new D(new Je(.06,8,8),e.brass);h.position.y=2.66;let u=new D(new Et(.24,.28),e.windowGlow);u.position.set(0,1.48,.43);let d=new D(Pe(.28,.32,.03,.01,1),e.barkDark);d.position.set(0,1.48,.41);let f=new D(Pe(.32,.5,.055,.024,2),e.barkDark);f.position.set(0,.46,.55);let m=new D(Pe(.24,.42,.06,.02,2),e.woodClapboard);m.position.set(0,.43,.56);let v=new D(new Je(.024,6,6),e.goldFoil);v.position.set(.07,.41,.6),r.add(a,l,c,h,d,u,f,m,v);let g=new D(new Ve(.62,.6,.055,8),e.barkDark);g.position.y=1.04;let p=new D(new Qt(.58,.022,6,8),e.barkDark);p.rotation.x=Math.PI*.5,p.rotation.z=Math.PI/8,p.position.y=1.24,r.add(g,p);for(let b=0;b<8;b++){let w=b/8*Math.PI*2+Math.PI/8,T=new D(new Ve(.018,.018,.22,6),e.barkDark);T.position.set(Math.cos(w)*.57,1.14,Math.sin(w)*.57);let S=new D(Pe(.04,.14,.12,.01,1),e.barkDark);S.position.set(Math.cos(w)*.5,.96,Math.sin(w)*.5),S.rotation.y=-w+Math.PI*.5,S.rotation.x=.45,r.add(T,S)}let M=new Ot(new on(l.geometry,24),new Ct({color:10373691,transparent:!0,opacity:.6}));M.visible=!1,l.add(M),t.push(M);let E=new Ce;E.position.set(0,1.84,.44);let y=new D(new Ve(.105,.105,.2,10),e.barkDark);y.rotation.x=Math.PI*.5,E.add(y);for(let b=0;b<4;b++){let w=new Ce;w.rotation.z=b*Math.PI/2;let T=new D(new it(.055,1.04,.036),e.barkDark);T.position.y=.55;let S=new D(new it(.022,.78,.024),e.barkDark);S.position.set(.27,.62,.015);let _=new D(new it(.016,.78,.02),e.woodClapboard);_.position.set(.14,.62,.015),w.add(T,S,_);for(let P=0;P<6;P++){let k=new D(new it(.26,.018,.024),e.barkDark);k.position.set(.145,.25+P*.145,.018),w.add(k)}let x=new D(new Et(.24,.76),new qe({color:16117739,roughness:.9,side:ut,transparent:!0,opacity:.42}));x.position.set(.145,.62,.008),w.add(x),E.add(w)}return r.add(E),n(r,"carousel"),i.add(r),{root:r,update(b){E.rotation.z=-b}}}function ap(i,e,t,n,s,o,r,a,l,c,h,u){let d=new Ce;d.position.set(0,0,-.35),h(d,"plaza-left","plaza",["terrain","tree-center"],.06);let f=new Ce;f.position.set(0,0,-.35),h(f,"plaza-right","plaza",["terrain","tree-center"],.06);let m=new D(new Ve(1.7,1.8,.12,18,1,!1,Math.PI,Math.PI),n.plazaTile);m.position.y=.06,m.receiveShadow=!0;let v=new D(new Ve(1.16,1.24,.15,18,1,!1,Math.PI,Math.PI),n.paperSnow);v.position.y=.075,v.receiveShadow=!0,d.add(m,v);let g=new D(new Ve(1.7,1.8,.12,18,1,!1,0,Math.PI),n.plazaTile);g.position.y=.06,g.receiveShadow=!0;let p=new D(new Ve(1.16,1.24,.15,18,1,!1,0,Math.PI),n.paperSnow);p.position.y=.075,p.receiveShadow=!0,f.add(g,p);for(let Q of[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75]){let Te=Math.cos(Q)*1.76,re=Math.sin(Q)*1.76,pe=new D(Pe(.46,.065,.16,.016,1),n.stonePlinth);pe.position.set(Te,.035,re),pe.rotation.y=-Q+Math.PI*.5,(Te<0?d:f).add(pe)}for(let Q of[-1,1]){let Te=Q<0?d:f,re=Sr(n);re.position.set(Q*1.42,.12,.42),re.rotation.y=Q>0?-Math.PI*.6:Math.PI*.6,Te.add(re);let pe=ml(n,r,l);pe.position.set(Q*1.38,.12,-.78),Te.add(pe)}let M=[n.crimson,n.goldFoil,n.feltGreen,n.kraft,n.twilightBlue];for(let Q=0;Q<12;Q++){let Te=Q/12*Math.PI*2+.18,re=Math.cos(Te)*(.78+Q%2*.18),pe=Math.sin(Te)*(.78+Q%2*.18),Se=Math.abs(re)<.22?re>=0?.26:-.26:re,Ee=.22+Q%3*.05,He=.18+(Q+1)%3*.07,Be=new D(Pe(Ee,He,Ee,.028,2),M[Q%M.length]);Be.position.set(Se,He*.5+.14,pe),Be.rotation.y=Te*.65,Be.castShadow=!0;let ze=new D(Pe(Ee+.02,He+.02,.04,.01,1),n.goldFoil),Ue=new D(Pe(.04,He+.02,Ee+.02,.01,1),n.goldFoil),ie=new D(new Qt(.04,.014,6,10),n.goldFoil);ie.position.set(-.036,He*.5+.028,0);let _e=ie.clone();_e.position.x=.036,Be.add(ze,Ue,ie,_e),(Se<0?d:f).add(Be)}e.add(d),t.add(f);let E=new Ce;E.position.set(0,.16,-.35),h(E,"tree-center","tree",["plaza","terrain"],.1);let y=new Ce;E.add(y);let b=new D(new Ve(.24,.36,.68,10),n.barkDark);b.position.y=.34,b.castShadow=!0,y.add(b);let w=n.feltGreen.clone(),T=n.feltGreenLight.clone(),S=w.color.clone(),_=T.color.clone(),x=[{r:1.48,h:.96,y:1.02,mat:w},{r:1.3,h:.9,y:1.54,mat:T},{r:1.12,h:.85,y:2.04,mat:w},{r:.94,h:.8,y:2.52,mat:T},{r:.76,h:.74,y:2.98,mat:w},{r:.58,h:.68,y:3.4,mat:T},{r:.39,h:.6,y:3.78,mat:w}],P=[],k=n.paperSnow.clone();x.forEach((Q,Te)=>{let re=us(Q.r,Q.h,14,.74),pe=new D(re,Q.mat);pe.position.y=Q.y,pe.rotation.y=Te*.22,pe.castShadow=!0,pe.receiveShadow=!0,y.add(pe);let Se=new D(us(Q.r+.032,.155,14,.77),k);Se.position.y=Q.y-Q.h*.45,Se.rotation.y=Te*.22,y.add(Se),(Te===1||Te===2)&&P.push(pe,Se);let Ee=new Ot(new on(re,16),new Ct({color:10373691,transparent:!0,opacity:.7}));Ee.visible=!1,pe.add(Ee),o.push(Ee)});let U=.96,R=2.08,F=[],V=220,$=new Je(.033,7,7),H=new kn($,n.goldFoil,V),X=new Tt;for(let Q=0;Q<V;Q++){let Te=Q/(V-1),re=Te*Math.PI*13,pe=.68+Te*3.16+Math.sin(re*3.2)*.05,Se=Ne(1.48,.28,Te)+.048,Ee=Math.cos(re)*Se,He=Math.sin(re)*Se,Be=Ne(1.12,.72,Te);X.position.set(Ee,pe,He),X.scale.setScalar(Be),X.updateMatrix(),H.setMatrixAt(Q,X.matrix),pe>=U&&pe<=R&&F.push({inst:H,index:Q,x:Ee,y:pe,z:He,baseScale:Be})}H.instanceMatrix.needsUpdate=!0,y.add(H);let te=[16766574,16774088,16760402,16743778],q=te.map((Q,Te)=>{let re=new qe({color:Q,emissive:Q,emissiveIntensity:1.05,roughness:.18});return a.push({mat:re,phase:Te*1.4}),re}),K=new Je(.048,7,6),he=[[],[],[],[]],J=[];for(let Q=0;Q<108;Q++){let Te=Q/107,re=Q%2===0?0:Math.PI,pe=Te*Math.PI*13.5+re+.35,Se=.66+Te*3.22+Math.sin(Te*Math.PI*14)*.04,Ee=Ne(1.48,.25,Te)+.036,He=Q%te.length,Be=Math.cos(pe)*Ee,ze=Math.sin(pe)*Ee;if(he[He].push([Be,Se,ze]),Q%5===0){let Ue=new gn({map:s,color:te[He],transparent:!0,opacity:.26,blending:_t,depthWrite:!1}),ie=new Mn(Ue);ie.scale.set(.38,.38,1),ie.position.set(Be,Se,ze),u(ie),y.add(ie),J.push({mat:Ue,phase:Q*.48,inWaist:Se>=U&&Se<=R})}}he.forEach((Q,Te)=>{let re=new kn(K,q[Te],Q.length);Q.forEach(([pe,Se,Ee],He)=>{X.position.set(pe,Se,Ee),X.scale.setScalar(1),X.updateMatrix(),re.setMatrixAt(He,X.matrix),Se>=U&&Se<=R&&F.push({inst:re,index:He,x:pe,y:Se,z:Ee,baseScale:1})}),re.instanceMatrix.needsUpdate=!0,y.add(re)});let fe=new Je(.092,9,8),A=new Ve(.03,.03,.036,6),C=new qe({color:15135487,roughness:.22,metalness:.35}),O=new kn(fe,n.crimson,12),Y=new kn(fe,n.goldFoil,12),j=new kn(fe,C,6),ue=new kn(A,n.brass,30),ee=0,W=0,L=0;for(let Q=0;Q<30;Q++){let Te=(Q+.35)/30,re=Q*2.39996,pe=.78+Te*2.86,Se=Ne(1.42,.38,Te),Ee=Math.cos(re)*Se,He=Math.sin(re)*Se,Be=Q%5,ze,Ue;Be===0||Be===2?(ze=O,Ue=ee++):Be===1||Be===3?(ze=Y,Ue=W++):(ze=j,Ue=L++);let ie=Ne(1.06,.78,Te);X.position.set(Ee,pe,He),X.scale.setScalar(ie),X.updateMatrix(),ze.setMatrixAt(Ue,X.matrix),X.position.set(Ee,pe+.095*ie,He),X.updateMatrix(),ue.setMatrixAt(Q,X.matrix),pe>=U&&pe<=R&&(F.push({inst:ze,index:Ue,x:Ee,y:pe,z:He,baseScale:ie}),F.push({inst:ue,index:Q,x:Ee,y:pe+.095*ie,z:He,baseScale:ie}))}O.instanceMatrix.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0,ue.instanceMatrix.needsUpdate=!0,y.add(O,Y,j,ue);let se=new D(new St(.26,.28,10),n.paperSnow);se.position.y=4.02;let Z=new D(np(.42,.18,.13),n.goldFoil),ae=new D(np(.28,.11,.18),n.goldFoil);ae.rotation.z=Math.PI/5;let ye=new Ce;ye.position.y=4.38,ye.add(Z,ae),y.add(se,ye);let Ae=new yn(16764782,.25,9,1.45);Ae.position.set(0,4.3,0),E.add(Ae),l.push({light:Ae,day:.25,night:3.4,zodMult:.56});let Ie=new yn(16758876,.15,7.6,1.5);Ie.position.set(0,2.2,1.4),E.add(Ie),l.push({light:Ie,day:.08,night:2.5,zodMult:.26}),c(E,"tree"),c(d,"tree"),c(f,"tree"),i.add(E);let B=0,I=1,ne=-1,oe=new Set;return{treeWrap:E,treeSpinGroup:y,starGroup:ye,topSnowCap:se,waistTier:P,treeTrimMat:k,treeGreenDarkMat:w,treeGreenLightMat:T,baseGreenDarkColor:S,baseGreenLightColor:_,leftPlazaGroup:d,rightPlazaGroup:f,setWaistClearance:Q=>{let Te=Math.max(0,Math.min(1,Q));if(!(Math.abs(Te-ne)<.002)){ne=Te,I=Math.max(0,Math.min(1,1-Te*1.25)),oe.clear();for(let re of F)X.position.set(re.x,re.y,re.z),X.scale.setScalar(re.baseScale*I),X.updateMatrix(),re.inst.setMatrixAt(re.index,X.matrix),oe.add(re.inst);oe.forEach(re=>{re.instanceMatrix.needsUpdate=!0})}},update(Q,Te,re,pe,Se){B+=Q*(.04+pe*.85),y.rotation.y=Se?B:Math.sin(Te*.3)*.04,ye.rotation.y=Te*(Se?2.8:.72),a.forEach(({mat:Ee,phase:He})=>{let Be=Math.sin(Te*(Se?9:3.2)+He)*.5+.5;Ee.emissiveIntensity=Ne(.35,2.3,re)+Be*(Se?1.8:.65)}),J.forEach(({mat:Ee,phase:He,inWaist:Be})=>{let ze=Math.sin(Te*(Se?9:3.2)+He)*.5+.5,Ue=Ne(.06,.55,re)*(.65+.45*ze)+(Se?.25:0);Ee.opacity=Be?Ue*I:Ue})}}}function lp(i,e,t,n,s,o,r,a,l,c,h){let u=new Ce;u.scale.setScalar(1.22),l(u,"train-engine","train",["terrain","plaza","pond-base"],.04);let d=new D(Pe(.48,.13,1.12,.032,2),n.metalDark);d.position.y=.2,d.castShadow=!0;for(let C of[-.26,.26]){let O=new D(new Ve(.075,.075,.26,10),n.brass);O.rotation.x=Math.PI*.5,O.position.set(C,.18,.36),u.add(O)}u.add(d);let f=new D(new Ve(.21,.21,.66,16),n.crimson);f.rotation.x=Math.PI*.5,f.position.set(0,.44,.2),f.castShadow=!0;let m=new D(new Ve(.215,.215,.18,16),n.feltGreen);m.rotation.x=Math.PI*.5,m.position.set(0,.44,.49);let v=new D(new Qt(.068,.014,6,12),n.brass);v.position.set(0,.44,.585);let g=new D(new Ve(.032,.032,.03,8),n.goldFoil);g.rotation.x=Math.PI*.5,g.position.set(0,.44,.59),u.add(f,m,v,g);for(let C of[-.06,.1,.28,.44]){let O=new D(new Qt(.215,.016,6,16),n.brass);O.position.set(0,.44,C),u.add(O)}for(let C of[-.23,.23]){let O=new D(new Ve(.012,.012,.58,6),n.brass);O.rotation.x=Math.PI*.5,O.position.set(C,.5,.2),u.add(O)}let p=new D(new Je(.098,10,10),n.goldFoil);p.scale.set(1,1.15,1),p.position.set(0,.65,.06);let M=new D(new Je(.082,10,10),n.brass);M.position.set(0,.63,.26);let E=new D(new Ve(.018,.018,.12,6),n.goldFoil);E.position.set(.08,.68,-.02),u.add(p,M,E);let y=new D(Pe(.5,.54,.42,.05,2),n.coachSideRed);y.position.set(0,.54,-.3),y.castShadow=!0;let b=new D(Pe(.58,.075,.52,.032,2),n.goldFoil);b.position.set(0,.83,-.3);for(let C of[-.255,.255]){let O=new D(new Et(.22,.2),n.windowGlow);O.position.set(C,.58,-.3),O.rotation.y=C>0?Math.PI*.5:-Math.PI*.5,u.add(O)}u.add(y,b);let w=new D(new Ve(.115,.06,.36,12),n.feltGreen);w.position.set(0,.74,.43);let T=new D(new Qt(.115,.02,6,12),n.brass);T.rotation.x=Math.PI*.5,T.position.set(0,.91,.43),u.add(w,T);let S=new Tt;S.position.set(0,.96,.43),u.add(S);let _=new D(Pe(.08,.08,.1,.015,1),n.brass);_.position.set(0,.62,.58);let x=new D(Pe(.12,.12,.11,.025,2),n.goldFoil);x.position.set(0,.66,.58);let P=new D(new Je(.058,10,10),n.lanternBulb);P.position.set(0,.66,.635);let k=new yn(16765562,.2,4.2,1.8);k.position.set(0,.56,1);let U=new D(new St(.55,1.85,16,1,!0),n.headlampBeam);U.rotation.x=-Math.PI*.5,U.position.set(0,.46,1.48),c(U),u.add(_,x,P,k,U),r.push({light:k,day:0,night:2.5});let R=new D(Pe(.46,.04,.05,.01,1),n.crimson);R.position.set(0,.18,.57),u.add(R);for(let C=-3;C<=3;C++){let O=new D(new it(.026,.22,.028),n.crimson);O.position.set(C*.064,.11,.64-Math.abs(C)*.018),O.rotation.x=-.52,O.rotation.y=C*.12,u.add(O)}let F=[],V=[],$=(C,O)=>{let Y=new Ce,j=new D(new Qt(C,.022,6,16),n.goldFoil);j.rotation.y=Math.PI*.5;let ue=new D(new Ve(C*.34,C*.34,O,10),n.crimson);ue.rotation.z=Math.PI*.5,Y.add(j,ue);for(let ee=0;ee<6;ee++){let W=new D(new it(O*.65,C*1.85,.016),n.goldFoil);W.rotation.x=ee/6*Math.PI,Y.add(W)}return Y};for(let C of[-.27,.27]){for(let Y of[-.32,.04,.36]){let j=$(.122,.048);j.position.set(C,.14,Y),u.add(j),F.push(j)}let O=new D(Pe(.028,.038,.72,.008,1),n.paperSnow);O.position.set(C+(C>0?.035:-.035),.14,.02),u.add(O),V.push(O)}let H=new Ot(new on(y.geometry,24),new Ct({color:10373691,transparent:!0,opacity:.7}));H.visible=!1,y.add(H),s.push(H),a(u,"train");let X=new Ce;X.scale.setScalar(1.22),l(X,"train-tender","train",["terrain","plaza","pond-base"],.04);let te=new D(Pe(.46,.12,.66,.032,2),n.metalDark);te.position.y=.18;let q=new D(Pe(.48,.34,.62,.048,2),n.coachSideGreen);q.position.y=.38,q.castShadow=!0;let K=new D(Pe(.51,.038,.65,.014,1),n.goldFoil);K.position.y=.55;for(let C=0;C<8;C++){let O=new D(new wi(.082,0),n.coal);O.scale.set(1.12,.68,1.08),O.position.set((C%4-1.5)*.08,.54+C%2*.028,(Math.floor(C/4)-.5)*.18),X.add(O)}for(let C of[-.18,.18])for(let O of[-.25,.25]){let Y=$(.095,.04);Y.position.set(O,.12,C),X.add(Y)}X.add(te,q,K),a(X,"train");let he=[0,1].map(C=>{let O=new Ce;O.scale.setScalar(1.22),l(O,`train-car-${C}`,"train",["terrain","plaza","pond-base"],.04);let Y=new D(Pe(.46,.12,.96,.032,2),n.metalDark);Y.position.y=.18;let j=new D(Pe(.48,.44,.92,.048,2),C===0?n.coachSideRed:n.coachSideGreen);j.position.y=.46,j.castShadow=!0;let ue=new D(Pe(.54,.072,.98,.032,2),n.paperSnow);ue.position.y=.7;let ee=new D(Pe(.28,.1,.74,.036,2),n.goldFoil);ee.position.y=.76;for(let W of[-.22,.22]){let L=new D(new Ve(.038,.038,.06,8),n.brass);L.position.set(0,.83,W),O.add(L)}for(let W of[-.47,.47]){let L=new D(new it(.38,.022,.022),n.brass);L.position.set(0,.34,W),O.add(L);for(let se of[-.18,.18]){let Z=new D(new it(.02,.14,.02),n.brass);Z.position.set(se,.28,W),O.add(Z)}}for(let W of[-.3,-.1,.1,.3])for(let L of[-.244,.244]){let se=new D(Pe(.018,.22,.165,.008,1),n.goldFoil);se.position.set(L,.48,W);let Z=new D(new Et(.135,.175),n.windowGlow);Z.position.set(L+(L>0?.011:-.011),.48,W),Z.rotation.y=L>0?Math.PI*.5:-Math.PI*.5,O.add(se,Z)}for(let W of[-.28,.28])for(let L of[-.25,.25]){let se=$(.095,.04);se.position.set(L,.12,W),O.add(se)}return O.add(Y,j,ue,ee),a(O,"train"),O}),J=[{obj:u,offset:0},{obj:X,offset:.96},{obj:he[0],offset:2.02},{obj:he[1],offset:3.3}];J.forEach(C=>t.add(C.obj));let fe=new z,A=o.getLength();return{chimneyAnchor:S,currentPos:fe,update(C,O,Y,j,ue,ee,W=0){n.headlampBeam.opacity=j?Ne(0,.2,W):0,J.forEach((se,Z)=>{let ae=((C-se.offset/A)%1+1)%1,ye=o.getPointAt(ae),Ae=o.getTangentAt(ae),Ie=j?ee>.05?ye.x<0?e:t:i:ye.x<0?e:t;se.obj.parent!==Ie&&Ie.add(se.obj);let B=!j&&Math.abs(ye.x)<.98;se.obj.visible=ue>35&&!B;let I=Ie===i?ye.y+.02+ee*h[4].offsetY:ye.y+.02;se.obj.position.set(ye.x,I,ye.z),se.obj.rotation.set(0,Math.atan2(Ae.x,Ae.z),0),Z===0&&fe.set(ye.x,I,ye.z)});let L=O*5.2*Y;F.forEach(se=>se.rotation.x=L),V.forEach(se=>{se.position.y=.14+Math.sin(L)*.045,se.position.z=.02+Math.cos(L)*.05})}}}function bn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,l=new Ze,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in o){let u=cp(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);let m=cp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function cp(i){let e,t,n,s=-1,o=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new nt(r,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let v=h.getComponent(d,m);a.setComponent(d+u,m,v)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function su(i,e){if(e===Pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===br||e===ol){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===br)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=i.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var fs=class extends Ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)})}load(e,t,n,s){let o=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=cs.extractUrlBase(e);r=cs.resolveURL(c,this.path)}else r=cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new Ro(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let o,r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===pp){try{r[Rt.KHR_BINARY_GLTF]=new Su(e)}catch(u){s&&s(u);return}o=JSON.parse(r[Rt.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Du(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){let u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case Rt.KHR_MATERIALS_UNLIT:r[u]=new cu;break;case Rt.KHR_DRACO_MESH_COMPRESSION:r[u]=new Ru(o,this.dracoLoader);break;case Rt.KHR_TEXTURE_TRANSFORM:r[u]=new Au;break;case Rt.KHR_MESH_QUANTIZATION:r[u]=new Cu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,o){n.parse(e,t,s,o)})}};function f_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lu=class{constructor(e){this.parser=e,this.name=Rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],c,h=new ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ds(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yn(h),c.distance=u;break;case"spot":c=new Co(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},cu=class{constructor(){this.name=Rt.KHR_MATERIALS_UNLIT}getMaterialType(){return ht}extendParams(e,t,n){let s=[];e.color=new ve(1,1,1),e.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],xn),e.opacity=r[3]}o.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",o.baseColorTexture,xt))}return Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(a,a)}return Promise.all(o)}},du=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}},fu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}},pu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[];t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){let a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,xt)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}},mu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(o)}},gu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(a[0],a[1],a[2],xn),Promise.all(o)}},yu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=s.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},vu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));let a=r.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(a[0],a[1],a[2],xn),r.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,xt)),Promise.all(o)}},xu=class{constructor(e){this.parser=e,this.name=Rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(o)}},_u=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let o=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}},Eu=class{constructor(e){this.parser=e,this.name=Rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let o=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}},Mu=class{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=s.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},bu=class{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=s.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wu=class{constructor(e){this.name=Rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Tu=class{constructor(e){this.name=Rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ii.TRIANGLES&&c.mode!==ii.TRIANGLE_STRIP&&c.mode!==ii.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],l={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let v=new at,g=new z,p=new sn,M=new z(1,1,1),E=new kn(m.geometry,m.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&M.fromBufferAttribute(l.SCALE,y),E.setMatrixAt(y,v.compose(g,p,M));for(let y in l)if(y==="_COLOR_0"){let b=l[y];E.instanceColor=new Is(b.array,b.itemSize,b.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,l[y]);Tt.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),f.push(E)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},pp="glTF",Rr=12,hp={JSON:1313821514,BIN:5130562},Su=class{constructor(e){this.name=Rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Rr,o=new DataView(e,Rr),r=0;for(;r<s;){let a=o.getUint32(r,!0);r+=4;let l=o.getUint32(r,!0);if(r+=4,l===hp.JSON){let c=new Uint8Array(e,Rr+r,a);this.content=n.decode(c)}else if(l===hp.BIN){let c=Rr+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ru=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(let h in r){let u=Iu[h]||h.toLowerCase();a[u]=r[h]}for(let h in e.attributes){let u=Iu[h]||h.toLowerCase();if(r[h]!==void 0){let d=n.accessors[e.attributes[h]],f=No[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let v=f.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}u(f)},a,c,xn,d)})})}},Au=class{constructor(){this.name=Rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Cu=class{constructor(){this.name=Rt.KHR_MESH_QUANTIZATION}},gl=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,v=m-c,g=-2*f+3*d,p=f-d,M=1-g,E=p-d+u;for(let y=0;y!==a;y++){let b=r[v+y+a],w=r[v+y+l]*h,T=r[m+y+a],S=r[m+y]*h;o[y]=M*b+E*w+g*T+p*S}return o}},p_=new sn,Pu=class extends gl{interpolate_(e,t,n,s){let o=super.interpolate_(e,t,n,s);return p_.fromArray(o).normalize().toArray(o),o}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},No={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},up={9728:Sn,9729:jt,9984:Oh,9985:tr,9986:oo,9987:di},dp={33071:ui,33648:lr,10497:bi},ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Iu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m_={CUBICSPLINE:void 0,LINEAR:_o,STEP:xo},ru={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function ks(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function y_(i,e,t){let n=!1,s=!1,o=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(o=!0),n&&s&&o)break}if(!n&&!s&&!o)return Promise.resolve(i);let r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;r.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(o){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),o&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function v_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function x_(i){let e,t=i.extensions&&i.extensions[Rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+au(t.attributes):e=i.indices+":"+au(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+au(i.targets[n]);return e}function au(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Lu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function __(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var E_=new at,Du=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,o=!1,r=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||o&&r<98?this.textureLoader=new Ja(this.options.manager):this.textureLoader=new el(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ro(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return ks(o,a,s),Xi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,o=t.length;s<o;s++){let r=t[s].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let s=0,o=e.length;s<o;s++){let r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),o=(r,a)=>{let l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(let[c,h]of r.children.entries())o(h,a.children[c])};return o(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let o=e(t[s]);o&&n.push(o)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(o,r){n.load(cs.resolveURL(t.uri,s.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let r=ou[s.type],a=No[s.componentType],l=s.normalized===!0,c=new a(s.count*r);return Promise.resolve(new nt(c,r,l))}let o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(r){let a=r[0],l=ou[s.type],c=No[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,g;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,E=t.cache.get(M);E||(v=new c(a,p*f,s.count*f/h),E=new wo(v,f/h),t.cache.add(M,E)),g=new Ps(E,l,d%f/h,m)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),g=new nt(v,l,m);if(s.sparse!==void 0){let p=ou.SCALAR,M=No[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,b=new M(r[1],E,s.sparse.count*p),w=new c(r[2],y,s.sparse.count*l);a!==null&&(g=new nt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,S=b.length;T<S;T++){let _=b[T];if(g.setX(_,w[T*l]),l>=2&&g.setY(_,w[T*l+1]),l>=3&&g.setZ(_,w[T*l+2]),l>=4&&g.setW(_,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o],a=this.textureLoader;if(r.uri){let l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){let s=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(o.samplers||{})[r.sampler]||{};return h.magFilter=up[d.magFilter]||jt,h.minFilter=up[d.minFilter]||di,h.wrapS=dp[d.wrapS]||bi,h.wrapT=dp[d.wrapT]||bi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Sn&&h.minFilter!==jt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let r=s.images[e],a=self.URL||self.webkitURL,l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(v){let g=new mn(v);g.needsUpdate=!0,d(g)}),t.load(cs.resolveURL(u,o.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Xi(u,r),u.userData.mimeType=r.mimeType||__(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=o.associations.get(r);r=o.extensions[Rt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wt,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ct,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||o||r){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qe}loadMaterial(e){let t=this,n=this.json,s=this.extensions,o=n.materials[e],r,a={},l=o.extensions||{},c=[];if(l[Rt.KHR_MATERIALS_UNLIT]){let u=s[Rt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,o,t))}else{let u=o.pbrMetallicRoughness||{};if(a.color=new ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],xn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=ut);let h=o.alphaMode||ru.OPAQUE;if(h===ru.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ru.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==ht&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new De(1,1),o.normalTexture.scale!==void 0)){let u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==ht&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==ht){let u=o.emissiveFactor;a.emissive=new ve().setRGB(u[0],u[1],u[2],xn)}return o.emissiveTexture!==void 0&&r!==ht&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,xt)),Promise.all(c).then(function(){let u=new r(a);return o.name&&(u.name=o.name),Xi(u,o),t.associations.set(u,{materials:e}),o.extensions&&ks(s,u,o),u})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function o(a){return n[Rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return fp(l,a,t)})}let r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=x_(c),u=s[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Rt.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=fp(new Ze,c,t),s[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,s=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){let h=r[l].material===void 0?g_(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let v=h[f],g=r[f],p,M=c[f];if(g.mode===ii.TRIANGLES||g.mode===ii.TRIANGLE_STRIP||g.mode===ii.TRIANGLE_FAN||g.mode===void 0)p=o.isSkinnedMesh===!0?new Ha(v,M):new D(v,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ii.TRIANGLE_STRIP?p.geometry=su(p.geometry,ol):g.mode===ii.TRIANGLE_FAN&&(p.geometry=su(p.geometry,br));else if(g.mode===ii.LINES)p=new Ot(v,M);else if(g.mode===ii.LINE_STRIP)p=new Wn(v,M);else if(g.mode===ii.LINE_LOOP)p=new Oa(v,M);else if(g.mode===ii.POINTS)p=new Ut(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&v_(p,o),p.name=t.createUniqueName(o.name||"mesh_"+e),Xi(p,o),g.extensions&&ks(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return o.extensions&&ks(s,u[0],o),u[0];let d=new Ce;o.extensions&&ks(s,d,o),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(Bs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new is(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,o=t.joints.length;s<o;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let o=s.pop(),r=s,a=[],l=[];for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u){a.push(u);let d=new at;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Na(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],o=s.name?s.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],v=f.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(r.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(m),h.push(v))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let M=0,E=d.length;M<E;M++){let y=d[M],b=f[M],w=m[M],T=v[M],S=g[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let _=n._createAnimationTracks(y,b,w,T,S);if(_)for(let x=0;x<_.length;x++)p.push(_[x])}return new Ka(o,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(o){let r=n._getNodeRef(n.meshCache,s.mesh,o);return s.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,E_)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=t.nodes[e],r=o.name?s.createUniqueName(o.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(s.getDependency("camera",o.camera).then(function(c){return s._getNodeRef(s.cameraCache,o.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new fr:c.length>1?h=new Ce:c.length===1?h=c[0]:h=new Tt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Xi(h,o),o.extensions&&ks(n,h,o),o.matrix!==void 0){let u=new at;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,o=new Ce;n.name&&(o.name=s.createUniqueName(n.name)),Xi(o,n),n.extensions&&ks(t,o,n);let r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(s.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)o.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Bn||d instanceof mn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(o),o})}_createAnimationTracks(e,t,n,s,o){let r=[],a=e.name?e.name:e.uuid,l=[];ds[o.path]===ds.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ds[o.path]){case ds.weights:c=zi;break;case ds.rotation:c=Gi;break;case ds.position:case ds.scale:c=Vi;break;default:switch(n.itemSize){case 1:c=zi;break;case 2:case 3:default:c=Vi;break}break}let h=s.interpolation!==void 0?m_[s.interpolation]:_o,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+ds[o.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Lu(t.constructor),s=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)s[o]=t[o]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Gi?Pu:gl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function M_(i,e,t){let n=e.attributes,s=new Ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let h=Lu(No[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let a=new z,l=new z;for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let v=Lu(No[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let r=new Vn;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function fp(i,e,t){let n=e.attributes,s=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){i.setAttribute(a,l)})}for(let r in n){let a=Iu[r]||r.toLowerCase();a in i.attributes||s.push(o(n[r],a))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(r)}return wt.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Xi(i,e),M_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?y_(i,e.targets,t):i})}var b_={tree:"hero_tree.glb",props:"hero_props.glb",cottage:"hero_cottage.glb",train:"hero_train.glb",market:"hero_market.glb",pond:"hero_pond.glb",carouselWindmill:"hero_carousel_windmill.glb"},w_={treeClockwork:"sp_tree_clockwork.glb",train:"sp_train.glb",bridgeGears:"sp_bridge_gears.glb",cottageKit:"sp_cottage_kit.glb",carouselWindmill:"sp_carousel_windmill.glb",aerialFleet:"sp_aerial_fleet.glb"},T_={treeCelestial:"zod_tree_celestial.glb",train:"zod_train.glb",cottageKit:"zod_cottage_kit.glb",carouselWindmill:"zod_carousel_windmill.glb"},S_={treeCandy:"cnd_tree_candy.glb",train:"cnd_train.glb",cottageKit:"cnd_cottage_kit.glb",carouselWindmill:"cnd_carousel_windmill.glb"},R_={treeInkwinter:"ink_tree_inkwinter.glb",train:"ink_train.glb",cottageKit:"ink_cottage_kit.glb",carouselWindmill:"ink_carousel_windmill.glb"},A_=[/^Cottage_(Root|RoofPivot|RoofLocal|Interior|Flame)$/,/^Train_(Engine|Tender|Rod_L|Rod_R|Coach_(Red|Green)|Wheel_\d+)$/,/^Carousel_(Root|Deck|Horse_\d+)$/,/^Windmill_(Root|Rotor)$/,/^Market_(Stall_(Cocoa|Bakery|Gifts|Florist)|Villager_\d+)$/,/^Pond_Base$/,/^Skater_\d+$/,/^Prop_(Lamp|Bench|Gift_\d+)$/,/^Tree_(Root|SpinGroup|Star|FairyBulb_\d+)$/,/^SP_TreePlaza_(Left|Right)$/,/^SP_TreeCollar_Root$/,/^SP_Collar_(Gear|SatGear)_\d+$/,/^SP_Orrery_(Root|Ring_\d+|SideGear_0)$/,/^SP_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^SP_PondBridge_Root$/,/^SP_GroundGear_[MS]$/,/^SP_Market_(GearPole|PoleGear)$/,/^SP_Cottage_(Wall|Roof)_[ABC]$/,/^SP_Cottage_(HandM|Gear_\d+)$/,/^SP_Carousel_(GearKit|RingGear)$/,/^SP_Windmill_(Root|Rotor)$/,/^SP_Airship_(Root|Prop(Rear|L|R))$/,/^SP_Balloon_(Red|Teal|Purple)$/,/^SP_MechBird_Root$/,/^SP_Bird_(Wing[LR]|BackGear)$/,/^ZOD_TreePlaza_(Left|Right)$/,/^ZOD_TreeSpiral_Root$/,/^ZOD_TreeGarlands_Root$/,/^ZOD_Garlands_(Outer|Waist)$/,/^ZOD_OrbitRing_(0|1|Top0|Top1|CotB)$/,/^ZOD_StarTopper_Root$/,/^ZOD_Top_Star$/,/^ZOD_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^ZOD_Cottage_(Wall|Roof)_[ABC]$/,/^ZOD_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^ZOD_Windmill_(Root|Rotor)$/,/^ZOD_Market_StarPole$/,/^ZOD_Pegasus_Root$/,/^ZOD_Peg_Wing[LR]$/,/^CND_TreePlaza_(Left|Right)$/,/^CND_TreeSpiral_Root$/,/^CND_CandyTopper_Root$/,/^CND_Top_Lollipop$/,/^CND_CandyOrbit_[01]$/,/^CND_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^CND_Cottage_(Wall|Roof)_[ABC]$/,/^CND_CotB_Pinwheel$/,/^CND_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^CND_Windmill_(Root|Rotor)$/,/^CND_Market_CandyPole$/,/^CND_Gingerbread_Root$/,/^CND_Gingy_Arm[LR]$/,/^CND_Balloon_(Pink|Mint|Lemon)$/,/^INK_TreePlaza_(Left|Right)$/,/^INK_TreeSpiral_Root$/,/^INK_LanternTopper_Root$/,/^INK_Top_Lantern$/,/^INK_CloudOrbit_[01]$/,/^INK_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^INK_Cottage_(Wall|Roof)_[ABC]$/,/^INK_CotB_CloudVane$/,/^INK_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^INK_Windmill_(Root|Rotor)$/,/^INK_Market_LanternPole$/,/^INK_Crane_Root$/,/^INK_Crane_Wing[LR]$/,/^INK_SkyLantern_\d+$/];function Hu(i){if(!i)return!1;for(let e of A_)if(e.test(i))return!0;return!1}function mp(i,e,t=!1){let n=i.index?i.toNonIndexed():i.clone();if(n.applyMatrix4(e),!n.attributes.position)return n.dispose(),null;n.attributes.normal||n.computeVertexNormals();let s=n.attributes.position.count;for(let o of Object.keys(n.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&!(t&&o==="uv1")&&n.deleteAttribute(o);return n.attributes.uv||n.setAttribute("uv",new nt(new Float32Array(s*2),2)),t&&!n.attributes.uv1&&n.setAttribute("uv1",n.attributes.uv.clone()),n}function ps(i,e=new Set){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=a=>{if(!a||a===i)return!1;if(e.has(a))return!0;let l=typeof a.name=="string"&&a.name.startsWith("pine-");return!!(a.userData?.noBatch||a.userData?.landmarkId||a.userData?.clipEntity&&!l||a.isInstancedMesh||a.isLine||a.isLineSegments||a.isPoints||a.isSprite||a.isLight)},o=a=>{for(let l of[...a.children])if(!s(l))if(l.isMesh&&!Array.isArray(l.material)&&l.material&&l.geometry){if(l.children&&l.children.length>0){o(l);continue}let c=new at().multiplyMatrices(t,l.matrixWorld),h=`${l.material.uuid}|${l.castShadow?1:0}|${l.receiveShadow?1:0}`,u=n.get(h);u||(u={mat:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,items:[]},n.set(h,u)),u.items.push({mesh:l,relMat:c})}else o(l)};o(i);for(let a of n.values()){if(a.items.length<2)continue;let l=a.items.some(d=>!!d.mesh.geometry?.attributes?.uv1),c=[];for(let d of a.items){let f=mp(d.mesh.geometry,d.relMat,l);f&&c.push(f)}if(c.length<2){c.forEach(d=>d.dispose());continue}let h=bn(c,!1);if(c.forEach(d=>d.dispose()),!h)continue;let u=new D(h,a.mat);u.name=`${i.name||"Static"}_Batch`,u.castShadow=a.castShadow,u.receiveShadow=a.receiveShadow,u.userData.clipIgnore=!0,i.add(u);for(let d of a.items)d.mesh.parent&&d.mesh.parent.remove(d.mesh)}let r=a=>{for(let l of[...a.children])s(l)||l.isMesh||(r(l),l.children.length===0&&a.remove(l))};r(i)}function Ar(i){i.updateMatrixWorld(!0);let e=[],t=(n,s)=>{(s||Hu(n.name))&&e.push(n);for(let o of n.children)t(o,!1)};t(i,!0);for(let n=e.length-1;n>=0;n--){let s=e[n],o=s.matrixWorld.clone().invert(),r=new Map,a=c=>{for(let h of[...c.children])if(!Hu(h.name))if(h.isMesh&&!Array.isArray(h.material)&&h.material&&h.geometry){let u=new at().multiplyMatrices(o,h.matrixWorld),d=`${h.material.uuid}|${h.castShadow?1:0}|${h.receiveShadow?1:0}`,f=r.get(d);f||(f={mat:h.material,castShadow:h.castShadow,receiveShadow:h.receiveShadow,items:[]},r.set(d,f)),f.items.push({mesh:h,relMat:u})}else a(h)};a(s);for(let c of r.values()){if(c.items.length<2)continue;let h=c.items.some(m=>!!m.mesh.geometry?.attributes?.uv1),u=[];for(let m of c.items){let v=mp(m.mesh.geometry,m.relMat,h);v&&u.push(v)}if(u.length<2){u.forEach(m=>m.dispose());continue}let d=bn(u,!1);if(u.forEach(m=>m.dispose()),!d)continue;let f=new D(d,c.mat);f.name=`${s.name||"GLB"}_Merged_${c.mat.name||"Mat"}`,f.castShadow=c.castShadow,f.receiveShadow=c.receiveShadow,s.add(f);for(let m of c.items)m.mesh.parent&&m.mesh.parent.remove(m.mesh),m.mesh.geometry&&m.mesh.geometry.dispose()}let l=c=>{for(let h of[...c.children])Hu(h.name)||h.isMesh||(l(h),h.children.length===0&&c.remove(h))};l(s)}}function Cr(i,e=8,t={}){let n=t.defaultCastShadow!==!1,s=!!t.isMobile;i.traverse(o=>{if(!o.isMesh)return;o.castShadow=n,o.receiveShadow=!0;let r=o.material;if(!r)return;let a=r.name||"";for(let l of["map","normalMap","bumpMap","roughnessMap","metalnessMap","emissiveMap","aoMap"]){let c=r[l];c&&c.isTexture&&(c.anisotropy=e,c.needsUpdate=!0)}if(r.aoMap&&(r.aoMapIntensity=a.includes("Mat_SP_")||a.includes("Mat_ZOD_")||a.includes("Mat_CND_")||a.includes("Mat_INK_")?1.18:1.12),a.includes("SailCloth"))r.transparent=!0,r.opacity=.56,r.side=ut,r.depthWrite=!1,o.castShadow=!1;else if(a.includes("LanternGlass")){o.material=new qe({name:r.name,color:16774364,transparent:!0,opacity:.3,roughness:.14,metalness:.08,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("GlassDome")){o.material=new qe({name:r.name,color:16054783,transparent:!0,opacity:.32,roughness:.12,metalness:.05,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("IcePond")){let l=new qe({name:r.name,color:11196656,emissive:new ve(2052718),emissiveIntensity:.14,map:r.map||null,bumpMap:r.bumpMap||null,bumpScale:.005,roughness:.2,metalness:.06,envMapIntensity:.55});o.material=l,o.castShadow=!1;return}if(a.includes("SnowIvory")&&(r.roughness=.94,r.metalness=0),r.normalMap){let l=r.normalMap.name||r.normalMap.source?.data?.name||"";/Bump/i.test(l)||!a.includes("Mat_SP_")&&r.normalMap?(r.bumpMap=r.normalMap,r.normalMap=null,r.bumpScale=.012,r.needsUpdate=!0):a.includes("Mat_SP_")&&r.normalScale&&r.normalScale.set(.28,.28)}if(a.includes("Mat_SP_BrassBright")?(r.metalness=.78,r.roughness=r.roughnessMap?.26:.22,r.envMapIntensity=2.25):a.includes("Mat_SP_Brass")||a.includes("GoldBrass")||a.includes("Brass")?(r.metalness=.74,r.roughness=r.roughnessMap?.32:.28,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Copper")||a.includes("CopperWarm")?(r.metalness=.76,r.roughness=r.roughnessMap?.3:.26,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Bronze")||a.includes("Mat_SP_Iron")?(r.metalness=.62,r.roughness=r.roughnessMap?.42:.36,r.envMapIntensity=1.85):a.includes("Mat_ZOD_Gold")?(r.metalness=.82,r.roughness=r.roughnessMap?.27:.24,r.envMapIntensity=2.65):a.includes("Mat_ZOD_Brass")||a.includes("Mat_ZOD_Copper")||a.includes("Mat_ZOD_CopperBronze")?(r.metalness=.84,r.roughness=r.roughnessMap?.27:.22,r.envMapIntensity=2.55):a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")?(r.metalness=.34,r.roughness=r.roughnessMap?.3:.25,r.envMapIntensity=1.95):a.includes("Mat_ZOD_Bronze")||a.includes("Mat_ZOD_Iron")?(r.metalness=.68,r.roughness=r.roughnessMap?.36:.3,r.envMapIntensity=2):a.includes("Mat_CND_CaramelGold")||a.includes("Mat_INK_Gold")?(r.metalness=.8,r.roughness=r.roughnessMap?.28:.24,r.envMapIntensity=2.35):a.includes("Mat_CND_Peppermint")||a.includes("Mat_CND_BerryRed")||a.includes("Mat_CND_Strawberry")?(r.metalness=.08,r.roughness=.22,r.envMapIntensity=1.65):(a.includes("Mat_INK_Vermilion")||a.includes("Mat_INK_Celadon")||a.includes("Mat_INK_CanopyTile"))&&(r.metalness=.16,r.roughness=.24,r.envMapIntensity=1.85),!s&&(a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")||a.includes("Mat_ZOD_DialRing")||a.includes("Mat_ZOD_Canopy")||a.includes("Mat_ZOD_Valance")||a.includes("Mat_ZOD_TrainPanel")||a.includes("Mat_ZOD_CarouselPlinth"))){let l=new Dn({name:r.name,color:r.color?r.color.clone():new ve(16777215),map:r.map||null,aoMap:r.aoMap||null,aoMapIntensity:r.aoMapIntensity||1.25,emissive:r.emissive?r.emissive.clone():new ve(0),emissiveMap:r.emissiveMap||null,emissiveIntensity:r.emissiveIntensity||0,roughness:a.includes("DialRing")?.34:.28,metalness:a.includes("DialRing")?.24:.34,clearcoat:a.includes("DialRing")?.58:.72,clearcoatRoughness:.14,envMapIntensity:a.includes("DialRing")?1.35:1.95});o.material=l}r.bumpMap&&typeof r.bumpScale=="number"&&r.bumpScale>.03&&(r.bumpScale=.03),a.includes("WindowGlow")?(r.emissiveIntensity=.68,o.castShadow=!1):a.includes("Bulb")?(r.emissiveIntensity=.72,o.castShadow=!1):a.includes("Mat_INK_SkyLanternGlow")?(r.color.setHex(16752706),r.emissive.setHex(16738842),r.emissiveIntensity=1.15,o.castShadow=!1):a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("SugarGlow")||a.includes("LanternGlow")?(r.emissiveIntensity=1.55,o.castShadow=!1):a.includes("RibbonGlow")||a.includes("CND_Ribbon")||a.includes("INK_Ribbon")?(r.metalness=.06,r.roughness=.52,r.envMapIntensity=.52,r.emissiveIntensity=.16,o.castShadow=!1):a.includes("Mat_ZOD_DialRing")?(r.roughness=.34,r.metalness=.24,r.envMapIntensity=1.35):a.includes("Flame")&&(r.emissiveIntensity=1.8,o.castShadow=!1)})}async function gp(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new fs,n=Object.entries(b_);try{let s=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${i}${r}?v=25`);return Cr(a.scene,e,{defaultCastShadow:!0}),Ar(a.scene),[o,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[GLB\u52A0\u8F7D] \u56DE\u9000\u81F3\u7A0B\u5E8F\u5316\u8D44\u4EA7:",s?.message||s),null}}async function yp(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new fs,n=Object.entries(w_);try{let s=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${i}${r}?v=25`),l=o==="train"||o==="carouselWindmill";return Cr(a.scene,e,{defaultCastShadow:l}),Ar(a.scene),[o,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[\u84B8\u6C7D\u670B\u514BGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u673A\u68B0\u98CE\u683C\u5C42:",s?.message||s),null}}async function vp(i="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,s=new fs,o=Object.entries(T_);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await s.loadAsync(`${i}${l}?v=48`),h=n?a==="train"||a==="carouselWindmill":!0;return Cr(c.scene,e,{defaultCastShadow:h,isMobile:n}),Ar(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u661F\u5EA7GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u661F\u7A7A\u661F\u5EA7\u98CE\u683C\u5C42:",r?.message||r),null}}async function xp(i="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,s=new fs,o=Object.entries(S_);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await s.loadAsync(`${i}${l}?v=52`),h=n?a==="train"||a==="carouselWindmill":!0;return Cr(c.scene,e,{defaultCastShadow:h,isMobile:n}),Ar(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u7CD6\u679CGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u7CD6\u679C\u59DC\u997C\u98CE\u683C\u5C42:",r?.message||r),null}}async function _p(i="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,s=new fs,o=Object.entries(R_);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await s.loadAsync(`${i}${l}?v=52`),h=n?a==="train"||a==="carouselWindmill":!0;return Cr(c.scene,e,{defaultCastShadow:h,isMobile:n}),Ar(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u6C34\u58A8GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u6C34\u58A8\u96EA\u97F5\u98CE\u683C\u5C42:",r?.message||r),null}}function We(i,e,t=!1){let n=i?.getObjectByName(e);if(!n)return null;let s=n.clone(!0);if(s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1),t){let o=new Map;s.traverse(r=>{if(!r.isMesh||!r.material)return;let a=r.material.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("Flame")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")||a.includes("SugarGlow")||a.includes("LanternGlow")||a.includes("SkyLanternGlow"))&&(o.has(r.material.uuid)||o.set(r.material.uuid,r.material.clone()),r.material=o.get(r.material.uuid))})}return s}function yl(i,e,t=.32,n=2.4,s=.25,o=2.4){let r=new Set;i.traverse(a=>{if(!a.isMesh||!a.material)return;let l=a.material;if(r.has(l.uuid))return;r.add(l.uuid);let c=l.name||"";c.includes("WindowGlow")?e.push({mat:l,day:t,night:n}):c.includes("Bulb")&&e.push({mat:l,day:s,night:o})})}function Ep(i,e,t){let n=We(i,"Prop_Lamp",!1)||new Ce;return yl(n,e,.45,2.75,.4,2.9),n}function Mp(i,e,t,n,s,o,r,a){let l=new Ce;l.position.set(-3.05,.02,2.05),a(l,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let c=We(t.pond,"Pond_Base");c&&l.add(c);let h=[];for(let v=0;v<=56;v++){let g=Do(v/56*Math.PI*2,1.18,.72);h.push(new z(g.x,.156,g.z))}let u=new Wn(new Ze().setFromPoints(h),new Ct({color:16777215,transparent:!0,opacity:.55}));l.add(u);let d=We(t.props,"Prop_Bench");d&&(d.position.set(-.35,.14,1.48),d.rotation.y=Math.PI,l.add(d));let f=Ep(t.props,s,o);f.position.set(1.92,.12,-.58);let m=Ep(t.props,s,o);m.position.set(-1.95,.12,-.45),l.add(f,m),r(l,"pond"),i.add(l)}function bp(i,e,t,n,s,o,r,a,l,c,h){let u=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],d=null,f=null,m=null,v=[];return u.forEach((g,p)=>{let M=new Ce;M.position.set(g.x,.02,g.z),M.rotation.y=g.rot,M.scale.setScalar(g.scale),c(M,g.interactive?"cottage-03":`cottage-${p}`,"cottage",["terrain"],.06),ni(M,t,2.35,1.98,.01,h);let E=We(n.cottage,"Cottage_Root",g.interactive),y=null;if(E){M.add(E),yl(E,o,.68,2.55,.65,2.6);let w=E.getObjectByName("Cottage_RoofPivot");y=E.getObjectByName("Cottage_RoofLocal")||w||E;let T=y,S=new Tt;if(S.position.set(.52,1.24,-.22),T.add(S),a.push(S),g.interactive){d=w,m=E.getObjectByName("Cottage_Flame"),f=new yn(16751421,.8,4,1.5),f.position.set(-.1,.76,0),M.add(f);let _=new yn(16758100,.15,4.6,1.8);_.position.set(0,.9,1.18),M.add(_),r.push({light:_,day:0,night:1.8}),l(M,"cottage")}else{let _=E.getObjectByName("Cottage_Interior");_&&(_.visible=!1)}}let b=new Ot(new on(new it(1.72,1.06,1.36),24),new Ct({color:10373691,transparent:!0,opacity:g.interactive?.72:.56}));b.position.y=.73,b.visible=!1,M.add(b),s.push(b),v.push({root:M,roofLocal:y,interactive:g.interactive,idx:p}),g.parent.add(M)}),{cottageNodes:v,update(g,p,M){if(d&&(d.rotation.x=-g*1.04),f){let E=.85+Math.sin(p*14)*.14+Math.cos(p*21)*.08;m&&m.scale.set(1,E,1),f.intensity=(.9+M*2.1+g*2.6)*E}}}}function wp(i,e,t,n,s,o,r,a,l){let c=new Ce;c.position.set(3.42,.02,2.24);let h=new D(new Et(3.48,2.7),e.marketCourtyard);h.rotation.x=-Math.PI*.5,h.position.set(0,.006,.04),h.receiveShadow=!0,l(h),c.add(h);let u=[{x:-.82,z:-.78,rot:.16,node:"Market_Stall_Cocoa"},{x:.84,z:-.78,rot:-.16,node:"Market_Stall_Bakery"},{x:-1.04,z:.34,rot:.52,node:"Market_Stall_Gifts"},{x:1.06,z:.34,rot:-.52,node:"Market_Stall_Florist"}],d=[];u.forEach((b,w)=>{let T=new Ce;T.position.set(b.x,0,b.z),T.rotation.y=b.rot,T.scale.setScalar(.65),a(T,`market-stall-${w}`,"market",["terrain"],.05),ni(T,e,1.56,1,.015,l);let S=We(t.market,b.node,!0);S&&(T.add(S),S.traverse(x=>{if(!x.isMesh||!x.material)return;(x.material.name||"").includes("Bulb")&&(d.push(x.material),s.push({mat:x.material,day:.72,night:2.5}))}));let _=new Ot(new on(new it(1.18,.44,.58),24),new Ct({color:10373691,transparent:!0,opacity:.62}));_.position.y=.22,_.visible=!1,T.add(_),n.push(_),c.add(T)});let f=[[-1.56,.56],[-1.3,-1.08],[1.32,-1.08],[1.56,.56]],m=[],v=f.map(([b,w])=>{let T=new D(new Ve(.024,.028,1.05,6),e.barkDark);return T.position.set(b,.525,w),T.castShadow=!0,l(T),c.add(T),m.push(T),new z(b,1.02,w)}),g=[10373691,14262347,4024915,16117739],p=e.lanternBulb.clone();d.push(p),s.push({mat:p,day:.75,night:2.6});for(let b=0;b<v.length-1;b++){let w=v[b],T=v[b+1],S=new z((w.x+T.x)*.5,.84,(w.z+T.z)*.5),_=new On([w,S,T]),x=new Wn(new Ze().setFromPoints(_.getPoints(16)),new Ct({color:7096368}));l(x),c.add(x);for(let P=1;P<=5;P++){let k=_.getPoint(P/6),U=new D(new St(.052,.11,3),new qe({color:g[(P+b)%g.length],roughness:.88}));if(U.position.set(k.x,k.y-.05,k.z),U.rotation.z=Math.PI,l(U),c.add(U),P%2===1){let R=new D(new Je(.026,6,5),p);R.position.set(k.x,k.y-.015,k.z),l(R),c.add(R)}}}let M=[];[{x:-.56,z:-.24,rot:Math.PI+.2},{x:.54,z:-.26,rot:Math.PI-.25},{x:-.58,z:.64,rot:-1.1},{x:.62,z:.6,rot:1.1},{x:.02,z:.26,rot:2.9}].forEach((b,w)=>{let T=We(t.market,`Market_Villager_${w%3}`);T&&(T.position.set(b.x,.01,b.z),T.rotation.y=b.rot,c.add(T),M.push(T))});let y=new yn(16760420,.5,5.4,1.6);return y.position.set(0,1.35,0),c.add(y),o.push({light:y,day:.5,night:2.8}),r(c,"market"),i.add(c),{marketRoot:c,poleCoords:f,woodPoles:m,update(b,w,T){M.forEach((S,_)=>{let x=T?.16:.035,P=T?9.5:2.1;S.rotation.z=Math.sin(b*P+_*1.4)*x,S.position.y=.01+(T?Math.abs(Math.sin(b*8+_))*.09:0)}),T?d.forEach((S,_)=>{S.emissiveIntensity=1.6+Math.sin(b*16+_*.8)*1.1}):d.forEach(S=>{S.emissiveIntensity=Ne(.72,2.5,w)})}}}function Tp(i,e,t,n,s,o,r){let a=new Ce;a.position.set(-4.15,.02,-4.08),a.scale.setScalar(.65),o(a,"carousel","carousel",["terrain"],.08),ni(a,e,3,3,.008,r);let l=We(t.carouselWindmill,"Carousel_Root",!0),c=null,h=[],u=[];if(l){a.add(l),c=l.getObjectByName("Carousel_Deck");for(let f=0;f<6;f++){let m=l.getObjectByName(`Carousel_Horse_${f}`);m&&h.push({group:m,baseY:m.position.y,phase:f*1.05})}let d=new Set;l.traverse(f=>{f.isMesh&&f.material&&(f.material.name||"").includes("Bulb")&&!d.has(f.material.uuid)&&(d.add(f.material.uuid),u.push(f.material))})}return s(a,"carousel"),i.add(a),{root:a,deck:c,update(d,f,m,v){c&&(c.rotation.y=-d),h.forEach(g=>{g.group.position.y=g.baseY+Math.sin(d*2.5+g.phase)*.16}),u.forEach((g,p)=>{let M=v?(Math.sin(f*18+p*.9)*.5+.5)*2.2:0;g.emissiveIntensity=Ne(.35,2.2,m)+M})}}}function Sp(i,e,t,n,s,o,r,a,l,c,h,u,d){let f=new Ce;f.scale.setScalar(1.22),h(f,"train-engine","train",["terrain","plaza","pond-base"],.04);let m=We(s.train,"Train_Engine",!0),v=[],g=[];if(m){f.add(m),yl(m,a,.4,2.3,.35,2.6);for(let R=0;R<6;R++){let F=m.getObjectByName(`Train_Wheel_${R}`);F&&v.push(F)}let k=m.getObjectByName("Train_Rod_L"),U=m.getObjectByName("Train_Rod_R");k&&g.push(k),U&&g.push(U)}let p=new Tt;p.position.set(0,.96,.43),f.add(p);let M=new Co(16767628,.8,10.5,Math.PI*.24,.58,1.35);M.position.set(0,.56,.62);let E=new Tt;E.position.set(0,.02,4.2),f.add(M,E),M.target=E,l.push({light:M,day:.9,night:22});let y=new yn(16765562,.15,2.4,1.8);y.position.set(0,.56,.78),f.add(y),l.push({light:y,day:.15,night:2.2}),c(f,"train");let b=new Ce;b.scale.setScalar(1.22),h(b,"train-tender","train",["terrain","plaza","pond-base"],.04);let w=We(s.train,"Train_Tender");w&&b.add(w),c(b,"train");let T=["Train_Coach_Red","Train_Coach_Green"].map((k,U)=>{let R=new Ce;R.scale.setScalar(1.22),h(R,`train-car-${U}`,"train",["terrain","plaza","pond-base"],.04);let F=We(s.train,k,!0);return F&&(R.add(F),yl(F,a,.4,2.3,.3,2.4)),c(R,"train"),R}),S=[{obj:f,offset:0},{obj:b,offset:.96},{obj:T[0],offset:2.02},{obj:T[1],offset:3.3}];S.forEach(k=>t.add(k.obj));let _=new z,x=r.getLength(),P=1;return{chimneyAnchor:p,currentPos:_,setMorphScale(k){P=k},update(k,U,R,F,V,$,H=0){let X=P>.015,te=!F&&Math.abs(_.x)<.98,q=V>35&&!te&&F;M.intensity=q?Ne(.9,22,H):0,y.intensity=q?Ne(.15,2.2,H):0,m&&(m.visible=X,m.scale.setScalar(Math.max(.01,P))),S.forEach((he,J)=>{let fe=((k-he.offset/x)%1+1)%1,A=r.getPointAt(fe),C=r.getTangentAt(fe),O=F?$>.05?A.x<0?e:t:i:A.x<0?e:t;he.obj.parent!==O&&O.add(he.obj);let Y=!F&&Math.abs(A.x)<.98;J===0?(he.obj.visible=!0,he.obj.scale.setScalar(1.22)):(he.obj.visible=V>35&&!Y&&X,he.obj.scale.setScalar(1.22*Math.max(.01,P)));let j=O===i?A.y+.02+$*d[4].offsetY:A.y+.02;he.obj.position.set(A.x,j,A.z),he.obj.rotation.set(0,Math.atan2(C.x,C.z),0),J===0&&_.set(A.x,j,A.z)});let K=U*5.2*R;v.forEach(he=>he.rotation.x=K),g.forEach(he=>{he.position.y=.14+Math.sin(K)*.04,he.position.z=.02+Math.cos(K)*.045})}}}function Rp(i,e,t,n){let o=[{offset:0,rx:1.18,rz:.74},{offset:Math.PI*2/3,rx:1.12,rz:.7},{offset:Math.PI*4/3,rx:1.06,rz:.66}].map((r,a)=>{let l=We(e.pond,`Skater_${a}`)||new Ce;return n(l,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l,"pond"),i.add(l),{root:l,...r}});return{update(r,a,l,c){for(let h of o){let u=Do(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll+Math.sin(l*4.5+h.offset)*.04}}}}function Ap(i,e=14340290){let t=i.paperSnow.clone();return t.color=new ve(e),t.roughness=.94,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2,t}function vl(i,e,t,n,s,o,r){let a=new On(e.map(([l,c])=>new z(l,.014,c)));for(let l=0;l<n;l++){let c=n===1?.5:l/(n-1),h=a.getPointAt(c),u=a.getTangentAt(c).normalize(),d=new z(-u.z,0,u.x),f=l%2===0?3:2,m=t*.92/(f===3?3:2.15);for(let v=0;v<f;v++){let g=(v-(f-1)*.5)*(m+.025),p=new D(Pe(m,.022,.165,.01,1),(l+v)%2===0?s:o);p.position.set(h.x+d.x*g,.013,h.z+d.z*g),p.rotation.y=Math.atan2(u.x,u.z)+((l*7+v*3)%5-2)*.02,p.receiveShadow=!0,r(p),i.add(p)}}}function Cp(i,e){let t=new Ce,n=new D(new Je(.18,12,10),i.paperSnow);n.position.y=.14,n.scale.set(1.06,.88,1.06),n.castShadow=!0,n.receiveShadow=!0;let s=new D(new Je(.125,12,10),i.paperSnow);s.position.y=.35,s.castShadow=!0;let o=new D(new Qt(.105,.028,7,14),i.crimson);o.rotation.x=Math.PI*.5,o.position.y=.268;let r=new D(Pe(.046,.145,.024,.008,1),i.crimson);r.position.set(.068,.195,.088),r.rotation.set(-.26,.18,-.22);let a=new D(new Je(.116,12,8),e);a.scale.set(1.02,.86,1.02),a.position.set(0,.43,-.01),a.rotation.x=-.18;let l=new D(new Qt(.108,.024,7,14),i.paperSnow);l.rotation.x=Math.PI*.5,l.position.set(0,.41,-.008),l.rotation.x=Math.PI*.5-.16;let c=new D(new Je(.036,8,6),i.paperSnow);c.position.set(0,.525,-.032);let h=new D(new St(.022,.11,7),new qe({color:14250806,roughness:.85}));h.rotation.x=Math.PI*.5,h.position.set(0,.345,.142);for(let u of[-.044,.044]){let d=new D(new Je(.016,6,5),i.coal);d.position.set(u,.378,.114),t.add(d)}for(let u=-2;u<=2;u++){let d=new D(new Je(.0085,5,4),i.coal);d.position.set(u*.024,.305+Math.abs(u)*.006,.12-Math.abs(u)*.008),t.add(d)}for(let u of[.185,.12]){let d=new D(new Je(.018,6,5),i.coal);d.position.set(0,u,.178),t.add(d)}for(let u of[-1,1]){let d=new D(new Ve(.01,.015,.22,5),i.barkDark);d.position.set(u*.195,.225,.01),d.rotation.z=u*-.95;let f=new D(new Ve(.006,.009,.075,4),i.barkDark);f.position.set(u*.26,.275,.01),f.rotation.z=u*-.35,t.add(d,f)}return t.add(n,s,o,r,a,l,c,h),t}function Pp(i){let e=new Ce;for(let o of[-.145,.145]){let r=new D(Pe(.024,.024,.56,.008,1),i.metalDark);r.position.set(o,.025,0);let a=new D(new Qt(.06,.012,6,12,Math.PI*1.05),i.metalDark);a.rotation.y=Math.PI*.5,a.position.set(o,.078,.26);for(let l of[-.17,.11]){let c=new D(new it(.022,.09,.022),i.barkDark);c.position.set(o,.07,l),e.add(c)}e.add(r,a)}let t=new D(new Ve(.011,.011,.3,6),i.barkDark);t.rotation.z=Math.PI*.5,t.position.set(0,.115,.28),e.add(t);for(let o=-1;o<=1;o++){let r=new D(Pe(.092,.024,.46,.008,1),i.woodClapboard);r.position.set(o*.104,.12,-.02),r.castShadow=!0,e.add(r)}let n=[{x:-.04,y:.185,z:-.08,s:[.15,.12,.15],r:.16,mat:i.crimson},{x:.08,y:.175,z:.06,s:[.12,.1,.12],r:-.28,mat:i.feltGreen},{x:-.02,y:.285,z:-.06,s:[.1,.095,.1],r:.45,mat:i.crimson}];for(let o of n){let r=new D(Pe(o.s[0],o.s[1],o.s[2],.012,1),o.mat);r.position.set(o.x,o.y,o.z),r.rotation.y=o.r,r.castShadow=!0;let a=new D(new it(o.s[0]+.012,o.s[1]+.008,.022),i.goldFoil);a.position.copy(r.position),a.rotation.y=o.r,e.add(r,a)}let s=new D(new St(.05,.16,6),i.feltGreenLight);return s.rotation.set(.9,.4,.25),s.position.set(.09,.16,-.14),e.add(s),e}function Ip(i,e=1){let t=new Ce;[[0,.16,0,.21],[-.16,.12,.07,.15],[.16,.12,-.06,.16]].forEach(([s,o,r,a],l)=>{let c=new D(new wi(a,1),l===0?i.feltGreen:i.feltGreenLight);c.scale.set(1.12,.94,1.06),c.position.set(s,o,r),c.castShadow=!0,c.receiveShadow=!0,t.add(c);for(let u=0;u<5;u++){let d=u/5*Math.PI*2+l*.5,f=new D(new St(a*.44,a*.92,4),i.feltGreen);f.position.set(s+Math.cos(d)*a*.72,o+.01,r+Math.sin(d)*a*.72),f.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),t.add(f)}let h=new D(new Je(a*.78,10,8),i.paperSnow);h.scale.set(1.08,.42,.96),h.position.set(s,o+a*.68,r),t.add(h)});for(let[s,o,r]of[[-.08,.22,.17],[-.03,.25,.18],[.1,.19,.16],[.02,.27,-.13]]){let a=new D(new Je(.03,6,5),i.crimson);a.position.set(s,o,r),t.add(a)}return t.scale.setScalar(e*1.18),t}function Lp(i,e){let t=new Ce,n=new D(new Ve(.065,.085,.07,8),i.stoneBase);n.position.y=.035;let s=new D(new Ve(.022,.026,.78,6),i.metalDark);s.position.y=.42,s.castShadow=!0;for(let a of[.74,-.74]){let l=new D(Pe(.36,.056,.026,.008,1),i.paperSnow);l.position.set(0,.72,.02),l.rotation.z=a,t.add(l);for(let c of[-.12,.12]){let h=new D(new it(.075,.059,.028),i.crimson);h.position.set(Math.cos(a)*c,.72+Math.sin(a)*c,.02),h.rotation.z=a,t.add(h)}}let o=new D(new it(.28,.026,.026),i.metalDark);o.position.set(0,.5,.02),t.add(o);let r=i.lanternBulb.clone();r.color=new ve(15224127),r.emissive=new ve(15088686),e.push({mat:r,day:.35,night:2.2});for(let a of[-.11,.11]){let l=new D(new Ve(.052,.052,.04,10),i.metalDark);l.rotation.x=Math.PI*.5,l.position.set(a,.49,.026);let c=new D(new Je(.036,8,6),r);c.position.set(a,.49,.048),t.add(l,c)}return t.add(n,s),t}function C_(i){let e=new Ce,t=new D(Pe(.24,.35,.026,.008,1),i.barkDark);t.position.set(0,.175,.048),t.rotation.x=-.18,t.castShadow=!0;let n=new D(Pe(.24,.35,.026,.008,1),i.barkDark);n.position.set(0,.175,-.048),n.rotation.x=.18,n.castShadow=!0,e.add(t,n);let s=new D(new Et(.18,.24),i.twilightBlue);s.position.set(0,.015,.016),t.add(s);for(let[o,r]of[[.065,.11],[.02,.13],[-.025,.095],[-.065,.12]]){let a=new D(new Et(r,.012),i.paperSnow);a.position.set(0,o,.002),s.add(a)}return e}function Dp(i,e="gifts"){let t=new Ce,n=new D(Pe(.32,.14,.24,.012,1),i.woodClapboard);n.position.y=.07,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new D(Pe(.34,.028,.26,.008,1),i.barkDark);if(s.position.y=.138,t.add(s),e==="gifts")for(let[o,r,a,l,c]of[[-.07,.2,.01,[.11,.11,.11],i.crimson],[.07,.19,-.02,[.1,.1,.1],i.feltGreen],[0,.26,.01,[.09,.09,.09],i.crimson]]){let h=new D(Pe(l[0],l[1],l[2],.01,1),c);h.position.set(o,r,a),h.castShadow=!0;let u=new D(new it(l[0]+.01,l[1]+.008,.018),i.goldFoil);u.position.copy(h.position),t.add(h,u)}else for(let[o,r]of[[-.08,-.04],[.02,-.04],[-.05,.05],[.06,.04]]){let a=new D(new Ve(.032,.028,.072,8),i.crimson);a.position.set(o,.17,r);let l=new D(new Ve(.026,.026,.012,8),i.paperSnow);l.position.set(o,.208,r),t.add(a,l)}return t}function Hp(i){let e=new Ce;for(let o of[-.17,.17])for(let r of[-.07,.07]){let a=new D(Pe(.032,.34,.032,.008,1),i.barkDark);a.position.set(o,.17,r),a.castShadow=!0,e.add(a)}let t=new D(Pe(.37,.026,.17,.006,1),i.barkDark);t.position.y=.026,e.add(t);for(let o=0;o<3;o++){let r=o===2?3:4;for(let a=0;a<r;a++){let l=new D(new Ve(.034,.034,.16,7),(a+o)%2===0?i.cottageWood:i.woodClapboard);l.rotation.x=Math.PI*.5,l.position.set(-((r-1)*.074)*.5+a*.074,.072+o*.068,0),e.add(l)}}let n=new Ce;n.position.set(.32,.135,.01);let s=new D(new Ve(.088,.088,.26,12),i.woodClapboard);s.scale.set(1.06,1,1.06),s.castShadow=!0,n.add(s);for(let o of[-.075,.075]){let r=new D(new Qt(.095,.011,6,14),i.metalDark);r.rotation.x=Math.PI*.5,r.position.y=o,n.add(r)}return e.add(n),e}function P_(i,e=1){let t=new Ce,n=[[0,.08,0,.16,1.25,.72,.98],[.18,.055,.08,.105,1.18,.65,1],[-.14,.045,.11,.085,1.12,.62,.95]];for(let[s,o,r,a,l,c,h]of n){let u=new D(new Ya(a,0),i.stoneBase);u.scale.set(l,c,h),u.position.set(s,o,r),u.castShadow=!0,u.receiveShadow=!0;let d=new D(new Je(a*.82,8,6),i.paperSnow);d.scale.set(l*.94,.3,h*.9),d.position.set(s,o+a*c*.85,r),t.add(u,d)}return t.scale.setScalar(e),t}function I_(i,e=.65){let t=new Ce,n=new D(new Ve(.05,.08,.3,6),i.barkDark);n.position.y=.15,t.add(n);for(let o=0;o<3;o++){let r=new D(us(.46-o*.1,.56-o*.06,8,.76),o%2===0?i.feltGreen:i.feltGreenLight);r.position.y=.48+o*.3,r.castShadow=!0,r.receiveShadow=!0;let a=new D(us(.47-o*.1,.1,8,.8),i.paperSnow);a.position.y=.25+o*.3,t.add(r,a)}let s=new D(new St(.12,.18,8),i.paperSnow);return s.position.y=1.38,t.add(s),t.scale.setScalar(e),t}function Np(i,e,t,n,s,o,r){let a=Ap(s,12628382),l=Ap(s,11180678);vl(i,[[-.2,1.56],[-.2,2.58],[-.2,3.62]],.42,11,a,l,r),vl(e,[[.2,1.56],[.2,2.58],[.2,3.62]],.42,11,l,a,r),vl(i,[[-1.92,-.18],[-2.35,-.12],[-2.8,.22],[-3.04,.82]],.38,10,a,l,r),vl(e,[[1.92,-.18],[2.46,.02],[2.98,.36],[3.38,.86],[3.43,1.44]],.38,13,l,a,r);let c=Cp(s,s.crimson);c.position.set(-2.08,.02,.44),c.rotation.y=.65,r(c),t.add(c);let h=Cp(s,s.feltGreen);h.position.set(2.14,.02,.76),h.rotation.y=-.35,r(h),n.add(h);let u=Pp(s);u.position.set(1.26,.02,1.98),u.rotation.y=.62,r(u),n.add(u);let d=Pp(s);d.position.set(4.18,.02,-.02),d.rotation.y=-.45,r(d),n.add(d);let f=Hp(s);f.position.set(5.48,.02,-2.62),f.rotation.y=-.32,r(f),n.add(f);let m=Hp(s);m.position.set(-2.22,.02,-2.96),m.rotation.y=.16,r(m),t.add(m);let v=[[-6.62,.02,.18,.85],[-6.38,.02,-.78,.76]];for(let[_,x,P,k]of v){let U=Ip(s,k);U.position.set(_,x,P),r(U),t.add(U)}let g=[[6.62,.02,.22,.85],[6.35,.02,-2.62,.82],[1.32,.02,3.42,.74]];for(let[_,x,P,k]of g){let U=Ip(s,k);U.position.set(_,x,P),r(U),n.add(U)}let p=Lp(s,o);p.position.set(5.16,.02,4.84),p.rotation.y=-.3,p.scale.setScalar(1.2),r(p),n.add(p);let M=Lp(s,o);M.position.set(-6.42,.02,2.32),M.rotation.y=.45,M.scale.setScalar(1.12),r(M),t.add(M);let E=C_(s);E.position.set(3.44,.02,3.46),E.rotation.y=-.18,r(E),n.add(E);let y=Dp(s,"gifts");y.position.set(2.46,.02,3.44),y.rotation.y=.35,r(y),n.add(y);let b=Dp(s,"cocoa");b.position.set(4.38,.02,3.44),b.rotation.y=-.32,r(b),n.add(b);let w=Sr(s);w.position.set(4.12,.02,-2.35),w.rotation.y=-.22,r(w),n.add(w);let T=[[t,-5.65,.02,4.74,.92],[t,-2.5,.02,4.82,.8],[n,2.75,.02,4.82,.88],[n,5.62,.02,4.78,.86]];for(let[_,x,P,k,U]of T){let R=P_(s,U);R.position.set(x,P,k),r(R),_.add(R)}let S=[[t,-6.96,.02,-.92,.56],[t,-5.85,.02,-4.42,.6],[n,6.96,.02,-.92,.56]];for(let[_,x,P,k,U]of S){let R=I_(s,U);R.position.set(x,P,k),ni(R,s,.9,.9,.008,r),r(R),_.add(R)}}var Nu=[{id:"papercraft",name:"\u7AE5\u8BDD\u7EB8\u827A\u5723\u8BDE",shortName:"\u7AE5\u8BDD\u7EB8\u827A",subtitle:"\u624B\u4F5C\u5361\u7EB8 \xB7 \u7F8A\u6BDB\u6BE1\u5FAE\u7F29",accent:"#9e4a3b"},{id:"steampunk",name:"\u84B8\u6C7D\u670B\u514B\u673A\u68B0\u5947\u5883",shortName:"\u84B8\u6C7D\u670B\u514B",subtitle:"\u9EC4\u94DC\u9F7F\u8F6E \xB7 \u5929\u4F53\u4EEA\u4E0E\u98DE\u8247",accent:"#c8923c"},{id:"constellation",name:"\u661F\u7A7A\u661F\u5EA7\u5947\u5883",shortName:"\u661F\u7A7A\u661F\u5EA7",subtitle:"\u661F\u8F68\u5929\u76D8 \xB7 \u5929\u6587\u5C0F\u5C4B\u4E0E\u94F6\u6CB3\u5217\u8F66",accent:"#5a78c8"},{id:"candyland",name:"\u7CD6\u679C\u59DC\u997C\u4ED9\u5883",shortName:"\u7CD6\u679C\u59DC\u997C",subtitle:"\u7126\u7CD6\u59DC\u997C \xB7 \u62D0\u6756\u7CD6\u4E0E\u9A6C\u5361\u9F99\u6C14\u7403",accent:"#c85076"},{id:"inkwinter",name:"\u6C34\u58A8\u96EA\u97F5\u51AC\u666F",shortName:"\u6C34\u58A8\u96EA\u97F5",subtitle:"\u5BA3\u7EB8\u9752\u7EFF \xB7 \u6731\u7802\u98DE\u6A90\u4E0E\u5B54\u660E\u706F",accent:"#b4322a"}],ms=["steampunk","constellation","candyland","inkwinter"];function xl(i){let e=Xe(i,0,1);return{atmosphere:rt(0,.45,e),core:rt(.02,.36,e),treeStarOut:1-rt(.1,.3,e),orrery:rt(.22,.56,e),bridge:rt(.16,.56,e),ground:rt(.2,.58,e),buildings:rt(.26,.7,e),market:rt(.28,.64,e),trainPaper:1-rt(.42,.62,e),trainSteam:rt(.46,.74,e),aerial:rt(.55,1,e),sky:rt(.24,.86,e)}}function Pr(i){let e=Xe(i,0,1);return{atmosphere:rt(0,.45,e),core:rt(.04,.38,e),treeStarOut:1-rt(.12,.32,e),topper:rt(.22,.56,e),pond:rt(.16,.54,e),buildings:rt(.26,.7,e),market:rt(.28,.64,e),trainPaper:1-rt(.42,.62,e),trainZodiac:rt(.46,.74,e),sky:rt(.4,.96,e)}}function Ir(i){let e=Xe(i,0,1);return{atmosphere:rt(0,.45,e),core:rt(.04,.38,e),treeStarOut:1-rt(.12,.32,e),topper:rt(.22,.56,e),pond:rt(.16,.54,e),buildings:rt(.26,.7,e),market:rt(.28,.64,e),trainPaper:1-rt(.42,.62,e),trainCandy:rt(.46,.74,e),aerial:rt(.52,.98,e),sky:rt(.28,.9,e)}}function Lr(i){let e=Xe(i,0,1);return{atmosphere:rt(0,.45,e),core:rt(.04,.38,e),treeStarOut:1-rt(.12,.32,e),topper:rt(.22,.56,e),pond:rt(.16,.54,e),buildings:rt(.26,.7,e),market:rt(.28,.64,e),trainPaper:1-rt(.42,.62,e),trainInk:rt(.46,.74,e),aerial:rt(.52,.98,e),sky:rt(.28,.9,e)}}function _l(i,e="steampunk"){let t=Xe(i,0,1);return t<.04?"\u7AE5\u8BDD\u7EB8\u827A":e==="constellation"?t<.22?"\u661F\u76D8\u521D\u542F":t<.42?"\u661F\u8F68\u7F20\u7ED5":t<.62?"\u5929\u6587\u843D\u6210":t<.8?"\u661F\u8FB0\u63A5\u8F68":t<.96?"\u94F6\u6CB3\u964D\u4E34":"\u661F\u7A7A\u661F\u5EA7":e==="candyland"?t<.22?"\u7CD6\u971C\u521D\u51DD":t<.42?"\u5F69\u7CD6\u7F20\u6811":t<.62?"\u59DC\u997C\u843D\u6210":t<.8?"\u751C\u70B9\u53D1\u8F66":t<.96?"\u6C14\u7403\u5347\u7A7A":"\u7CD6\u679C\u59DC\u997C":e==="inkwinter"?t<.22?"\u94FA\u7EB8\u7814\u58A8":t<.42?"\u7965\u4E91\u7ED5\u677E":t<.62?"\u98DE\u6A90\u4EAD\u8D77":t<.8?"\u6731\u7802\u745E\u8F66":t<.96?"\u660E\u706F\u5165\u753B":"\u6C34\u58A8\u96EA\u97F5":t<.22?"\u53D1\u6761\u89C9\u9192":t<.42?"\u9F7F\u8F6E\u5EF6\u5C55":t<.62?"\u673A\u68B0\u91CD\u6784":t<.8?"\u84B8\u6C7D\u63A5\u8F68":t<.96?"\u98DE\u8247\u5347\u7A7A":"\u84B8\u6C7D\u670B\u514B"}function Bu(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function L_(i,e){let t=i.index?i.toNonIndexed():i.clone();t.applyMatrix4(e),t.attributes.normal||t.computeVertexNormals();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);return t}function D_(){if(typeof document>"u")return null;let i=128,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n,s,0,n,s,n*.65);o.addColorStop(0,"rgba(255,250,235,0.95)"),o.addColorStop(.22,"rgba(255,232,188,0.40)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=n*.88,a=n*.82,l=n*.11;t.beginPath(),t.moveTo(n,s-r),t.quadraticCurveTo(n+l,s-l,n+a,s),t.quadraticCurveTo(n+l,s+l,n,s+r),t.quadraticCurveTo(n-l,s+l,n-a,s),t.quadraticCurveTo(n-l,s-l,n,s-r),t.closePath(),t.fillStyle="rgba(255,252,240,0.96)",t.fill();let c=new Kt(e);return c.colorSpace=xt,c}function Bp(i,e,t,n,s,o,r){let a=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];i.strokeStyle=o,i.lineWidth=Math.max(2.5,n*.014),i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(1.4,n*.006),i.beginPath(),i.arc(e,t,n*.965,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(2.2,n*.011),i.beginPath(),i.arc(e,t,s,0,Math.PI*2),i.stroke(),i.lineWidth=Math.max(1.2,n*.005),i.beginPath(),i.arc(e,t,s*.96,0,Math.PI*2),i.stroke();for(let h=0;h<60;h++){let u=h/60*Math.PI*2-Math.PI*.5,d=h%5===0,f=d?n*.925:n*.942,m=n*.965;i.lineWidth=d?Math.max(2,n*.009):Math.max(1,n*.004),i.beginPath(),i.moveTo(e+Math.cos(u)*f,t+Math.sin(u)*f),i.lineTo(e+Math.cos(u)*m,t+Math.sin(u)*m),i.stroke()}let l=(n*.93+s)*.5,c=Math.round((n-s)*.62);i.fillStyle=r,i.font=`600 ${c}px Georgia, "Times New Roman", serif`,i.textAlign="center",i.textBaseline="middle";for(let h=0;h<12;h++){let u=h/12*Math.PI*2-Math.PI*.5;i.save(),i.translate(e+Math.cos(u)*l,t+Math.sin(u)*l),i.rotate(u+Math.PI*.5),i.fillText(a[h],0,0),i.restore()}}function H_(){if(typeof document>"u")return null;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5;Bp(t,n,s,488,382,"rgba(242,208,142,0.92)","rgba(248,220,162,0.95)"),t.strokeStyle="rgba(232,192,122,0.55)",t.lineWidth=3;for(let a=0;a<72;a++){let l=a/72*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*490,s+Math.sin(l)*490),t.lineTo(n+Math.cos(l)*504,s+Math.sin(l)*504),t.stroke()}t.strokeStyle="rgba(238,200,132,0.52)",t.lineWidth=2.2;for(let a of[318,246,168,92])t.beginPath(),t.arc(n,s,a,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(232,194,126,0.34)",t.lineWidth=1.6;for(let a=0;a<12;a++){let l=a/12*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*52,s+Math.sin(l)*52),t.lineTo(n+Math.cos(l)*380,s+Math.sin(l)*380),t.stroke()}let o=[{rx:354,ry:174,rot:-.34,beads:[.35,2.38,4.72]},{rx:326,ry:196,rot:.42,beads:[.95,3.65]},{rx:274,ry:230,rot:-.18,beads:[1.72,5.25]}];for(let a of o){t.save(),t.translate(n,s),t.rotate(a.rot),t.strokeStyle="rgba(246,216,154,0.72)",t.lineWidth=2.6,t.beginPath(),t.ellipse(0,0,a.rx,a.ry,0,0,Math.PI*2),t.stroke();for(let l of a.beads){let c=Math.cos(l)*a.rx,h=Math.sin(l)*a.ry,u=t.createRadialGradient(c,h,0,c,h,16);u.addColorStop(0,"rgba(255,246,214,0.98)"),u.addColorStop(.45,"rgba(242,202,130,0.78)"),u.addColorStop(1,"rgba(242,202,130,0.0)"),t.fillStyle=u,t.beginPath(),t.arc(c,h,16,0,Math.PI*2),t.fill()}t.restore()}t.fillStyle="rgba(248,220,162,0.85)",t.beginPath();for(let a=0;a<16;a++){let l=a/16*Math.PI*2,c=a%2===0?52:18,h=n+Math.cos(l)*c,u=s+Math.sin(l)*c;a===0?t.moveTo(h,u):t.lineTo(h,u)}t.closePath(),t.fill();let r=new Kt(e);return r.colorSpace=xt,r.anisotropy=4,r}function N_(){if(typeof document>"u")return null;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5;Bp(t,n,s,474,344,"rgba(236,196,128,0.92)","rgba(246,214,154,0.95)");let o=36;t.strokeStyle="rgba(232,190,122,0.78)",t.lineWidth=4,t.beginPath();for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=(a+.25)/o*Math.PI*2,h=(a+.55)/o*Math.PI*2,u=(a+.8)/o*Math.PI*2,d=286,f=318;a===0?t.moveTo(n+Math.cos(l)*d,s+Math.sin(l)*d):t.lineTo(n+Math.cos(l)*d,s+Math.sin(l)*d),t.lineTo(n+Math.cos(c)*f,s+Math.sin(c)*f),t.lineTo(n+Math.cos(h)*f,s+Math.sin(h)*f),t.lineTo(n+Math.cos(u)*d,s+Math.sin(u)*d)}t.closePath(),t.stroke(),t.strokeStyle="rgba(238,198,132,0.74)",t.lineWidth=7.5;for(let a=0;a<8;a++){let l=a/8*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*84,s+Math.sin(l)*84),t.lineTo(n+Math.cos(l)*284,s+Math.sin(l)*284),t.stroke()}t.lineWidth=6,t.beginPath(),t.arc(n,s,242,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,88,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(248,220,164,0.88)",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(-.9)*235,s+Math.sin(-.9)*235),t.stroke(),t.lineWidth=7,t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(-2.45)*320,s+Math.sin(-2.45)*320),t.stroke();let r=new Kt(e);return r.colorSpace=xt,r.anisotropy=4,r}function B_(){if(typeof document>"u")return null;let i=1024,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=24,r=418,a=486,l=336,c=114;t.fillStyle="rgba(222,174,104,0.90)",t.beginPath();for(let m=0;m<o;m++){let v=m/o*Math.PI*2,g=(m+.16)/o*Math.PI*2,p=(m+.52)/o*Math.PI*2,M=(m+.68)/o*Math.PI*2;m===0?t.moveTo(n+Math.cos(v)*r,s+Math.sin(v)*r):t.lineTo(n+Math.cos(v)*r,s+Math.sin(v)*r),t.lineTo(n+Math.cos(g)*a,s+Math.sin(g)*a),t.lineTo(n+Math.cos(p)*a,s+Math.sin(p)*a),t.lineTo(n+Math.cos(M)*r,s+Math.sin(M)*r)}t.closePath(),t.fill(),t.save(),t.globalCompositeOperation="destination-out";let h=6,u=.13;for(let m=0;m<h;m++){let v=m/h*Math.PI*2+u,g=(m+1)/h*Math.PI*2-u;t.beginPath(),t.arc(n,s,l,v,g,!1),t.arc(n,s,c,g,v,!0),t.closePath(),t.fill()}t.beginPath(),t.arc(n,s,48,0,Math.PI*2),t.fill(),t.restore(),t.strokeStyle="rgba(255,228,168,0.92)",t.lineWidth=4.5,t.beginPath(),t.arc(n,s,r-12,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,l+8,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,s,c-8,0,Math.PI*2),t.stroke(),t.fillStyle="rgba(255,236,184,0.85)";let d=(r+l)*.5;for(let m=0;m<12;m++){let v=m/12*Math.PI*2;t.beginPath(),t.arc(n+Math.cos(v)*d,s+Math.sin(v)*d,8,0,Math.PI*2),t.fill()}let f=new Kt(e);return f.colorSpace=xt,f.anisotropy=4,f}function k_(i,e){let t=Bu(188907),n=[],s=[],o=[],r=[],a=new at,l=new sn,c=new z,h=new z(1,1,1),u=new z(0,1,0),d=new it(1,1,1),f=new Ve(1,1,1,12),m=new St(1,1,4),v=new Je(1,14,10,0,Math.PI*2,0,Math.PI*.5),g=new Ve(1,1,.12,16),p=(K,he,J,fe,A,C,O,Y,j,ue,ee=0,W=0)=>{let L=Math.sin(J),se=Math.cos(J),Z=L*fe+se*A-L*O,ae=-se*fe+L*A+se*O;c.set(Z,C,ae);let ye=new Rn(W,-J+ee,0,"YXZ");l.setFromEuler(ye),h.set(Y,j,ue),a.compose(c,l,h),K.push(L_(he,a))},M=-12.4,E=(K,he,J,fe,A=1.05)=>{let C=fe-1.65,O=C-M;p(K,d,he,J,0,M+O*.5,0,A,O,A),p(K,d,he,J,0,C-.36,0,A*1.18,.78,A*1.18),p(K,d,he,J,0,C+.06,0,A*1.28,.12,A*1.28),p(K,m,he,J,0,C+.78,0,A*.78,1.45,A*.78,Math.PI*.25),p(K,f,he,J,0,C+1.65,0,.036,.52,.036),p(o,g,he,J,0,C-.36,A*.62,A*.34,1,A*.34,0,Math.PI*.5);for(let Y=0;Y<4;Y++){let j=C-1.15-Y*.52;for(let ue of[-.2,.2])p(o,d,he,J,ue,j,A*.52,.09,.22,.06)}},y=(K,he,J,fe,A=3.2)=>{let C=fe-1.05,O=C-M;p(K,d,he,J,0,M+O*.5,0,A,O,1.5),p(r,v,he,J,0,C,0,A*.32,1.12,.95),p(r,d,he,J,-A*.33,C+.32,0,A*.28,.64,.98),p(r,d,he,J,A*.33,C+.32,0,A*.28,.64,.98);for(let Y=-5;Y<=5;Y++)p(K,d,he,J,Y/5*A*.46,C+.36,.52,.055,.74,.09);p(K,d,he,J,0,C+.68,.52,A*.94,.055,.1),p(K,f,he,J,0,C+1.25,0,.04,.34,.04);for(let Y=-4;Y<=4;Y++)p(o,d,he,J,Y*(A*.1),C-.34,.78,.16,.28,.06)},b=(K,he,J,fe,A=1.02)=>{let C=fe-A*.88,O=C-M;p(K,f,he,J,0,M+O*.5,0,A*1.04,O,A*1.04),p(K,v,he,J,0,C,0,A,A*.98,A),p(K,f,he,J,0,C+A*1.06,0,.045,.32,.045);for(let Y of[-.36,0,.36])p(o,d,he,J,Y,C-.42,A*1.02,.11,.22,.06)},w=(K,he,J,fe,A,C,O,Y)=>{let j=fe-.62,ue=j-M;if(p(K,d,he,J,0,M+ue*.5,0,A,ue,1.35),p(K,m,he,J,0,j+.42,0,A*.66,.86,1.05,Math.PI*.25),C&&p(K,m,he,J,-A*.24,j+.96,0,.26,1.18,.26,Math.PI*.25),O&&(p(K,f,he,J,A*.28,j+.82,-.18,.095,1.48,.095),p(K,f,he,J,A*.28,j+1.56,-.18,.14,.1,.14)),Y){let ee=Math.max(2,Math.floor(A/.56));for(let W=0;W<ee;W++){let L=((W+.5)/ee-.5)*(A*.7);for(let se=0;se<4;se++){if(t()>.48)continue;let Z=j-.38-se*.46;p(o,d,he,J,L,Z,.7,.11,.19,.06)}}}},T=27.6,S=K=>K*Math.PI/180,_=[{kind:"clock",a:S(-14.5),topY:-1.75,w:1.02},{kind:"conservatory",a:S(-32),topY:-4.45,w:3.1},{kind:"observatory",a:S(-45),topY:-4.15,w:.96},{kind:"observatory",a:S(28.5),topY:-4.05,w:1.04},{kind:"conservatory",a:S(38.5),topY:-4.4,w:3.3},{kind:"clock",a:S(76),topY:-1.95,w:1},{kind:"conservatory",a:S(112),topY:-4.45,w:3.2},{kind:"observatory",a:S(138),topY:-4.1,w:1},{kind:"clock",a:S(168),topY:-1.85,w:1.02},{kind:"conservatory",a:S(-156),topY:-4.42,w:3.1},{kind:"observatory",a:S(-124),topY:-4.12,w:.98},{kind:"clock",a:S(-96),topY:-1.9,w:1},{kind:"conservatory",a:S(-68),topY:-4.5,w:3.1}];for(let K of _)K.kind==="clock"?E(n,K.a,T,K.topY,K.w):K.kind==="conservatory"?y(n,K.a,T,K.topY,K.w):b(n,K.a,T,K.topY,K.w);let x=86;for(let K=0;K<x;K++){let he=K/x*Math.PI*2,J=Math.atan2(Math.sin(he),Math.cos(he)),fe=Math.abs(J-S(3))<S(14),A=fe?-6.15+t()*.72:-5.65+t()*1.05,C=1.35+t()*.95,O=!fe&&t()>.76,Y=t()>.58;w(n,he,T+(t()-.5)*.75,A,C,O,Y,!0)}let P=30.8,k=68;for(let K=0;K<k;K++){let he=(K+.5)/k*Math.PI*2,J=Math.atan2(Math.sin(he),Math.cos(he)),A=Math.abs(J-S(3))<S(15)?-5.65+t()*.65:-5.05+t()*1.15,C=1.85+t()*1.15;w(s,he,P+(t()-.5)*.85,A,C,t()>.78,t()>.66,!1)}d.dispose(),f.dispose(),m.dispose(),v.dispose(),g.dispose();let U=(K,he,J,fe)=>({mat:new gt({uniforms:{uOpacity:{value:0},uDarkCol:{value:new ve(K)},uMistCol:{value:new ve(he)},uMistAmt:{value:J}},transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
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
      `}),renderOrder:fe}),R=U(2300964,9265990,.76,-4),F=U(3813176,10646610,.86,-5),V=new D(bn(n,!1),R.mat);V.name="steampunk-skyline-near",V.renderOrder=R.renderOrder,n.forEach(K=>K.dispose());let $=new D(bn(s,!1),F.mat);$.name="steampunk-skyline-far",$.renderOrder=F.renderOrder,s.forEach(K=>K.dispose());let H=new ht({color:16765562,transparent:!0,opacity:0,fog:!1,toneMapped:!1}),X=new D(bn(o,!1),H);X.name="steampunk-skyline-windows",X.renderOrder=-3,o.forEach(K=>K.dispose());let te=new ht({color:14261851,transparent:!0,opacity:0,fog:!1,depthWrite:!1,blending:_t}),q=new D(bn(r,!1),te);return q.name="steampunk-skyline-glass",q.renderOrder=-3,r.forEach(K=>K.dispose()),e(V),e($),e(X),e(q),i.add($,V,q,X),{nearMat:R.mat,farMat:F.mat,winMat:H,glassMat:te}}function kp(i,e,t){let n=new Ce;n.name="steampunk-sky-360",n.visible=!1,t(n),i.add(n);let s={uOpacity:{value:0},uTime:{value:0}},o=new gt({uniforms:s,side:kt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new D(new Je(42,48,32),o);r.name="steampunk-sky-dome",r.renderOrder=-10,n.add(r);let a=D_(),l=780,c=new Float32Array(l*3),h=new Float32Array(l),u=new Float32Array(l),d=Bu(189212);for(let H=0;H<l;H++){let X=d()*Math.PI*2,te=-.14+Math.pow(d(),.78)*1.1,q=Math.sqrt(Math.max(1e-4,1-te*te)),K=39.2;c[H*3]=Math.sin(X)*q*K,c[H*3+1]=te*K,c[H*3+2]=-Math.cos(X)*q*K;let he=d()>.9;h[H]=he?.55+d()*.42:.16+d()*.24,u[H]=d()*Math.PI*2}let f=new Ze;f.setAttribute("position",new nt(c,3)),f.setAttribute("aSize",new nt(h,1)),f.setAttribute("aPhase",new nt(u,1));let m={uOpacity:{value:0},uTime:{value:0},uMap:{value:a},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1}},v=new gt({uniforms:m,transparent:!0,depthWrite:!1,fog:!1,blending:_t,vertexShader:`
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
    `}),g=new Ut(f,v);g.name="steampunk-sky-stars",g.renderOrder=-9,n.add(g);let p={astrolabe:H_(),roman:N_(),gear:B_()},M=(H,X,te=15911293)=>new gt({uniforms:{uMap:{value:H},uOpacity:{value:0},uBaseOp:{value:X},uTint:{value:new ve(te)}},transparent:!0,depthWrite:!1,side:ut,fog:!1,blending:_t,vertexShader:`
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
      `}),E=H=>H*Math.PI/180,y=[{kind:"astrolabe",a:E(0),r:35.4,y:-1.85,size:17.8,speed:.015,op:.38,tint:16043908},{kind:"roman",a:E(-26.5),r:34.4,y:-1.35,size:11.8,speed:-.024,op:.32,tint:15251824},{kind:"gear",a:E(-45),r:35.8,y:1.55,size:8.6,speed:.036,op:.24,tint:14262614},{kind:"gear",a:E(21.5),r:34.8,y:2.35,size:9.2,speed:-.032,op:.29,tint:14855778},{kind:"gear",a:E(27.5),r:33.8,y:-3.25,size:7,speed:.044,op:.26,tint:14459992},{kind:"roman",a:E(41.5),r:34.3,y:-.45,size:12.6,speed:-.02,op:.32,tint:15449460},{kind:"gear",a:E(65),r:35.5,y:1.95,size:8.4,speed:.035,op:.25,tint:14657628},{kind:"astrolabe",a:E(90),r:35.2,y:-1.65,size:15.8,speed:.016,op:.34,tint:15911552},{kind:"roman",a:E(118),r:34.5,y:-.95,size:11.4,speed:-.024,op:.3,tint:15251566},{kind:"gear",a:E(144),r:35.6,y:1.85,size:8.8,speed:.034,op:.26,tint:14460250},{kind:"astrolabe",a:E(178),r:35.4,y:-1.75,size:16.8,speed:-.016,op:.36,tint:16043908},{kind:"roman",a:E(-152),r:34.4,y:-1.05,size:11.8,speed:.022,op:.3,tint:15382896},{kind:"gear",a:E(-128),r:35.2,y:1.95,size:8.6,speed:-.035,op:.25,tint:14591580},{kind:"astrolabe",a:E(-92),r:35.2,y:-1.55,size:15.6,speed:.017,op:.34,tint:15911552},{kind:"roman",a:E(-67),r:34.5,y:-1.15,size:10.8,speed:-.026,op:.29,tint:15119980},{kind:"gear",a:E(-14),r:36.2,y:2.95,size:6.4,speed:.042,op:.21,tint:14459992}],b=new Et(1,1),w=[];for(let H of y){let X=p[H.kind];if(!X)continue;let te=new Ce,q=Math.sin(H.a)*H.r,K=-Math.cos(H.a)*H.r;te.position.set(q,H.y,K),te.lookAt(0,H.y,0);let he=M(X,H.op,H.tint),J=new D(b,he);J.scale.set(H.size,H.size,1),J.renderOrder=-7,te.add(J),n.add(te),w.push({mesh:J,mat:he,speed:H.speed,basePhase:H.a*1.7})}let T=k_(n,t),S={uOpacity:{value:0},uTime:{value:0}},_=new gt({uniforms:S,side:kt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),x=new D(new Ve(26.8,26.8,7.6,64,1,!0),_);x.name="steampunk-horizon-mist",x.position.y=-7,x.renderOrder=-3,n.add(x);let P=220,k=new Float32Array(P*3),U=[],R=Bu(189911);for(let H=0;H<P;H++){let X=R()*Math.PI*2,te=17.5+R()*8.5,q=-5.5+R()*14;k[H*3]=Math.sin(X)*te,k[H*3+1]=q,k[H*3+2]=-Math.cos(X)*te,U.push({a:X,r:te,y0:q,vy:.28+R()*.46,sway:.35+R()*.65,phase:R()*Math.PI*2})}let F=new Ze;F.setAttribute("position",new nt(k,3));let V=new Wt({color:16765304,map:e||a,size:.28,transparent:!0,opacity:0,blending:_t,depthWrite:!1,fog:!1}),$=new Ut(F,V);return $.name="steampunk-embers",$.renderOrder=-2,n.add($),{skyRoot:n,update(H,X,te,q=1){let K=H&&X>.01;if(n.visible=K,!K)return;let he=Math.max(0,Math.min(1,X)),J=.35+Math.max(0,q)*.65;s.uOpacity.value=he,s.uTime.value=te,m.uOpacity.value=he,m.uTime.value=te;for(let fe=0;fe<w.length;fe++){let A=w[fe];A.mat.uniforms.uOpacity.value=he,A.mesh.rotation.z=A.basePhase+te*A.speed*J}T.nearMat.uniforms.uOpacity.value=he,T.farMat.uniforms.uOpacity.value=he*.9,T.winMat.opacity=he*(.78+Math.sin(te*1.6)*.06),T.glassMat.opacity=he*.16,S.uOpacity.value=he,S.uTime.value=te,V.opacity=he*.62;for(let fe=0;fe<P;fe++){let A=U[fe],C=(A.y0+5.5+te*A.vy)%14-5.5,O=A.a+Math.sin(te*.45+A.phase)*.018*A.sway;k[fe*3]=Math.sin(O)*A.r,k[fe*3+1]=C,k[fe*3+2]=-Math.cos(O)*A.r}F.attributes.position.needsUpdate=!0}}}function gs(i,e,t=.65,n=2.6){let s=new Set;i.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(s.has(r.uuid))return;let a=r.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow"))&&(s.add(r.uuid),e.push({mat:r,day:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?1.45:t,night:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?3.2:n}))})}function ys(i){let e=Xe(i,0,1),t=.85;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}function Op(i){let{spAssets:e,leftTerrain:t,rightTerrain:n,leftArch:s,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,paperTrainResult:m,trackCurve:v,EXPLODED_LAYERS:g,emissiveWindows:p,localLights:M,glowHaloMap:E,markEntity:y,markIgnore:b}=i;if(!e)return{available:!1,update(){},getTrainChimneyAnchor:()=>null,getMorphSmokeBurst:()=>{}};let w=[],T=[],S=[],_=We(e.treeClockwork,"SP_TreePlaza_Left"),x=We(e.treeClockwork,"SP_TreePlaza_Right");_&&(_.position.set(0,0,-.35),_.visible=!1,b(_),t.add(_)),x&&(x.position.set(0,0,-.35),x.visible=!1,b(x),n.add(x));let P=c?.treeSpinGroup||c?.treeWrap,k=We(e.treeClockwork,"SP_TreeCollar_Root",!1),U=[],R=[],F=new ve(16118506),V=new ve(14198856),$=new ve,H=(G,me,le,xe,Le,ke,Ke)=>{if(!E||!G)return;let dt=new gn({map:E,color:ke,transparent:!0,opacity:0,blending:_t,depthWrite:!1}),ft=new Mn(dt);ft.position.set(me,le,xe),ft.scale.set(Le,Le,1),b(ft),G.add(ft),Ke.push({mat:dt,baseScale:Le})};if(k&&P){k.position.set(0,0,0),k.visible=!1,b(k),gs(k,w,1.55,3.4);let G=[.44,-.58,.72];for(let me=0;me<3;me++){let le=k.getObjectByName(`SP_Collar_Gear_${me}`);le&&T.push({obj:le,axis:"y",speed:G[me]})}for(let me=0;me<4;me++){let le=k.getObjectByName(`SP_Collar_SatGear_${me}`);le&&T.push({obj:le,axis:"y",speed:me%2===0?-1.25:1.25})}for(let me=0;me<4;me++){let le=me/4*Math.PI*2+Math.PI*.25;H(k,Math.cos(le)*1.1,1.58,-Math.sin(le)*1.1,.82,16762467,U)}P.add(k)}let X=We(e.treeClockwork,"SP_Orrery_Root",!1),te=[];if(X&&P){X.position.set(0,3.98,0),X.visible=!1,b(X),gs(X,w,1.65,3.6);for(let le=0;le<3;le++){let xe=X.getObjectByName(`SP_Orrery_Ring_${le}`);xe&&te.push({obj:xe,speed:le===0?.72:le===1?-.48:.3})}let G=X.getObjectByName("SP_Orrery_SideGear_0");G&&T.push({obj:G,axis:"x",speed:1.4}),H(X,0,.76,0,1.18,16769686,R);let me=X.getObjectByName("SP_Orrery_Sun");me&&H(me,0,0,0,.92,16759362,R),P.add(X)}let q=We(e.bridgeGears,"SP_PondBridge_Root"),K=[];if(q){q.position.set(-4.08,.04,.88),q.rotation.y=.52,q.scale.setScalar(.92),q.visible=!1;let G=new Map;q.traverse(me=>{if(me.isMesh&&(me.castShadow=!0,me.material)){if(!G.has(me.material.uuid)){let le=me.material.clone();le.emissive=new ve(13211200),le.emissiveIntensity=0,G.set(me.material.uuid,le),K.push(le)}me.material=G.get(me.material.uuid)}}),b(q),t.add(q)}let he=[];[{x:-1.42,z:.96,node:"SP_GroundGear_M",s:.72,speed:.42},{x:-1.08,z:1.18,node:"SP_GroundGear_S",s:.7,speed:-.66},{x:1.46,z:1.12,node:"SP_GroundGear_M",s:.72,speed:-.44},{x:1.8,z:.86,node:"SP_GroundGear_S",s:.68,speed:.68}].forEach((G,me)=>{let le=We(e.bridgeGears,G.node);le&&(le.position.set(G.x,.014,G.z),le.scale.setScalar(G.s),le.visible=!1,b(le),(G.x<0?t:n).add(le),T.push({obj:le,axis:"y",speed:G.speed}),he.push({obj:le,baseScale:G.s,baseY:.014,delay:me*.08}))});let fe=[],A=h?.cottageNodes||[],C=["A","B","C","A"];A.forEach((G,me)=>{let le=C[me%C.length],xe=We(e.cottageKit,`SP_Cottage_Wall_${le}`);if(xe){xe.visible=!1,b(xe);let Le=xe.getObjectByName("SP_Cottage_HandM");Le&&T.push({obj:Le,axis:"z",speed:-.22});for(let ke of["SP_Cottage_Gear_0","SP_Cottage_Gear_1","SP_Cottage_Gear_2"]){let Ke=xe.getObjectByName(ke);Ke&&T.push({obj:Ke,axis:"z",speed:ke.endsWith("1")?-.78:.56})}G.root.add(xe),fe.push({obj:xe,baseScale:1,baseY:0,delay:me*.06,mode:"scale"})}if(G.roofLocal){let Le=We(e.cottageKit,`SP_Cottage_Roof_${le}`);Le&&(Le.visible=!1,b(Le),G.roofLocal.add(Le),fe.push({obj:Le,baseScale:1,baseY:0,delay:.05+me*.06,mode:"scale"}))}});let O=We(e.carouselWindmill,"SP_Carousel_GearKit");if(O&&d?.root){O.visible=!1,b(O);let G=O.getObjectByName("SP_Carousel_RingGear");G&&T.push({obj:G,axis:"y",speed:.36}),d.root.add(O),fe.push({obj:O,baseScale:1,baseY:0,delay:.08,mode:"scaleY"})}let Y=We(e.carouselWindmill,"SP_Windmill_Root",!1),j=null;Y&&(Y.position.set(6.55,.02,-3.95),Y.rotation.y=-.65,Y.scale.setScalar(.76),Y.visible=!1,b(Y),gs(Y,w,.72,2.5),j=Y.getObjectByName("SP_Windmill_Rotor"),o.add(Y));let ue=[],ee=u?.woodPoles||[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([G,me],le)=>{let xe=We(e.bridgeGears,"SP_Market_GearPole",!1);if(!xe)return;xe.position.set(G,0,me),xe.rotation.y=G<0?.25:-.25,xe.visible=!1,b(xe);let Le=xe.getObjectByName("SP_Market_PoleGear");Le&&T.push({obj:Le,axis:"z",speed:le%2===0?.85:-.85}),u.marketRoot.add(xe),ue.push({obj:xe,delay:le*.06})});let W=new Ce;W.visible=!1;let L=We(e.train,"SP_Train_Engine",!1),se=[],Z=[];if(L){W.add(L),gs(L,w,.65,2.5);for(let le=0;le<6;le++){let xe=L.getObjectByName(`SP_Train_Wheel_${le}`);xe&&se.push(xe)}let G=L.getObjectByName("SP_Train_Rod_L"),me=L.getObjectByName("SP_Train_Rod_R");G&&Z.push(G),me&&Z.push(me)}let ae=new Tt;ae.position.set(0,.96,.43),W.add(ae);let ye=new Ce;ye.visible=!1;let Ae=We(e.train,"SP_Train_Tender");Ae&&ye.add(Ae);let Ie=["SP_Train_Coach_0","SP_Train_Coach_1"].map(G=>{let me=new Ce;me.visible=!1;let le=We(e.train,G,!1);return le&&(me.add(le),gs(le,w,.7,2.4)),me}),B=[{obj:W,offset:0},{obj:ye,offset:.96},{obj:Ie[0],offset:2.02},{obj:Ie[1],offset:3.3}];B.forEach(G=>{b(G.obj),a.add(G.obj)});let I=v.getLength(),ne=new Ce;ne.name="steampunk-aerial-fleet",ne.visible=!1,b(ne),l.add(ne);let oe=We(e.aerialFleet,"SP_Airship_Root",!1),Me=[];if(oe){oe.scale.setScalar(1.06),oe.position.set(3.2,6.25,-3.55),oe.rotation.y=-.58,gs(oe,w,.85,2.6);for(let G of["SP_Airship_PropRear","SP_Airship_PropL","SP_Airship_PropR"]){let me=oe.getObjectByName(G);me&&Me.push(me)}ne.add(oe),S.push({obj:oe,basePos:oe.position.clone(),baseScale:1.06,ampY:.22,freq:.65,phase:.4,rotAmp:.032})}[{node:"SP_Balloon_Teal",pos:[-7.35,4.75,-4.35],s:.96,phase:0},{node:"SP_Balloon_Red",pos:[-5.35,5.85,-4.65],s:1.22,phase:1.9},{node:"SP_Balloon_Purple",pos:[7.15,5,-3.45],s:1.1,phase:3.4}].forEach(G=>{let me=We(e.aerialFleet,G.node,!1);me&&(me.position.set(...G.pos),me.scale.setScalar(G.s),gs(me,w,1.35,3.2),ne.add(me),S.push({obj:me,basePos:me.position.clone(),baseScale:G.s,ampY:.25,freq:.58,phase:G.phase,rotAmp:.038}))});let Te=[];[{pos:[-2.85,6.05,-2.55],rotY:.68,s:1.02,phase:.2},{pos:[5.45,5.85,-3.2],rotY:-.78,s:.86,phase:2.4}].forEach(G=>{let me=We(e.aerialFleet,"SP_MechBird_Root",!1);if(!me)return;me.position.set(...G.pos),me.rotation.y=G.rotY,me.scale.setScalar(G.s),gs(me,w,1.1,2.8);let le=me.getObjectByName("SP_Bird_WingL"),xe=me.getObjectByName("SP_Bird_WingR"),Le=me.getObjectByName("SP_Bird_BackGear");Le&&T.push({obj:Le,axis:"y",speed:2}),ne.add(me),Te.push({obj:me,wingL:le,wingR:xe,basePos:me.position.clone(),baseScale:G.s,phase:G.phase,baseRotY:G.rotY})});let pe=72,Se=new Float32Array(pe*3),Ee=new Float32Array(pe*3),He=new Ze;He.setAttribute("position",new nt(Se,3));let Be=new Wt({color:16043388,size:.19,transparent:!0,opacity:0,blending:_t,depthWrite:!1}),ze=new Ut(He,Be);b(ze),l.add(ze);let Ue=0,ie=0,_e=()=>{ie=1.05;for(let G=0;G<pe;G++){let me=Math.random()*Math.PI*2,le=.6+Math.random()*5;Se[G*3]=Math.cos(me)*le,Se[G*3+1]=.3+Math.random()*2.5,Se[G*3+2]=Math.sin(me)*le*.72,Ee[G*3]=(Math.random()-.5)*.45,Ee[G*3+1]=.9+Math.random()*1.8,Ee[G*3+2]=(Math.random()-.5)*.45}He.attributes.position.needsUpdate=!0},Fe=kp(l,E,b);return{available:!0,getTrainChimneyAnchor:()=>ae,triggerMorphBurst:_e,setPrewarmVisible(G){_&&(_.visible=G),x&&(x.visible=G),k&&(k.visible=G),X&&(X.visible=G),q&&(q.visible=G),he.forEach(me=>me.obj.visible=G),fe.forEach(me=>me.obj.visible=G),ue.forEach(me=>me.obj.visible=G),Y&&(Y.visible=G),B.forEach(me=>me.obj.visible=G),ne.visible=G,Fe.skyRoot.visible=G},update(G){let{progress:me,dt:le,elapsed:xe,nightFactor:Le,speedFactor:ke,openAngleDeg:Ke,explodedAmt:dt,trainProgress:ft,windmillAngle:ct}=G,lt=xl(me),$t=Ke>=166,en=Ke>20;Math.abs(me-Ue)>.002&&ie<.25&&_e(),Ue=me;let _n=ys(lt.core),Zt=en&&lt.core>.01;if(_&&(_.visible=Zt,_.scale.set(Ne(.9,1,_n),Math.max(.01,_n),Ne(.9,1,_n))),x&&(x.visible=Zt,x.scale.set(Ne(.9,1,_n),Math.max(.01,_n),Ne(.9,1,_n))),c?.waistTier?.length){let Re=Xe(1-lt.core*1.15,0,1),pt=Ne(.38,1,Re);c.waistTier.forEach(N=>{N.visible=lt.core<.85,N.scale.set(pt,Ne(.6,1,Re),pt)})}if(c?.setWaistClearance&&c.setWaistClearance(lt.core),k&&(k.visible=Zt,k.scale.set(Ne(.35,1,_n),Ne(.42,1,_n),Ne(.35,1,_n))),U.forEach((Re,pt)=>{let N=.86+Math.sin(xe*5.2+pt*1.7)*.14;Re.mat.opacity=lt.core*.68*N}),X){let Re=ys(lt.orrery);X.visible=en&&lt.orrery>.01,X.scale.setScalar(Math.max(.01,Re*1.12)),X.position.y=Ne(3.58,3.98,Xe(Re,0,1.08))}R.forEach((Re,pt)=>{let N=.9+Math.sin(xe*2.8+pt*2.1)*.1;Re.mat.opacity=lt.orrery*.72*N}),te.forEach(Re=>{Re.obj.rotation.y+=le*Re.speed*(.25+ke*.75)});let ln=lt.bridge??lt.ground;if(q){let Re=ys(ln);if(q.visible=en&&ln>.01,q.visible){q.scale.set(.92*Math.max(.01,Re),.92*Math.max(.01,Xe(ln*1.15,0,1)),.92*Math.max(.01,Re)),q.position.y=.04-(1-Xe(ln,0,1))*.12;let pt=ln>.1&&ln<.9?Math.sin(ln*Math.PI)*.55:0;K.forEach(N=>N.emissiveIntensity=pt)}}he.forEach(Re=>{let pt=Xe((lt.ground-Re.delay)/Math.max(.08,1-Re.delay),0,1),N=ys(pt);Re.obj.visible=en&&pt>.01,Re.obj.visible&&(Re.obj.scale.setScalar(Math.max(.005,Re.baseScale*N)),Re.obj.position.y=Re.baseY-(1-Xe(pt,0,1))*.06)}),fe.forEach(Re=>{let pt=Xe((lt.buildings-Re.delay)/Math.max(.08,1-Re.delay),0,1),N=ys(pt);Re.obj.visible=en&&pt>.01,Re.obj.visible&&(Re.mode==="scaleY"?Re.obj.scale.set(Re.baseScale,Math.max(.01,Re.baseScale*N),Re.baseScale):Re.obj.scale.setScalar(Math.max(.01,Re.baseScale*N)))});let vi=lt.market??lt.buildings;if(ue.forEach(Re=>{let pt=Xe((vi-Re.delay)/Math.max(.1,1-Re.delay),0,1),N=ys(pt);Re.obj.visible=en&&pt>.02,Re.obj.visible&&Re.obj.scale.set(1,Math.max(.01,N),1)}),Y){let Re=Xe((lt.buildings-.12)/.88,0,1);Y.visible=en&&Re>.02,Y.scale.setScalar(.76*Math.max(.01,ys(Re))),j&&(j.rotation.z=-ct)}let Hn=lt.trainSteam,At=Hn>.015;B.forEach(Re=>{let pt=((ft-Re.offset/I)%1+1)%1,N=v.getPointAt(pt),ce=v.getTangentAt(pt),be=$t?dt>.05?N.x<0?r:a:l:N.x<0?r:a;Re.obj.parent!==be&&be.add(Re.obj);let we=!$t&&Math.abs(N.x)<.98;Re.obj.visible=Ke>35&&!we&&At,Re.obj.scale.setScalar(1.22*Math.max(.01,Hn));let de=be===l?N.y+.02+dt*g[4].offsetY:N.y+.02;Re.obj.position.set(N.x,de,N.z),Re.obj.rotation.set(0,Math.atan2(ce.x,ce.z),0)});let zt=xe*5.2*ke;se.forEach(Re=>Re.rotation.x=zt),Z.forEach(Re=>{Re.position.y=.14+Math.sin(zt)*.04,Re.position.z=.02+Math.cos(zt)*.045});let Jt=Math.max(.15,ke);T.forEach(Re=>{Re.obj.rotation[Re.axis]+=le*Re.speed*Jt});let ge=Ke>140&&lt.aerial>.01;if(ne.visible=ge,ge){let Re=Xe(lt.aerial,0,1),pt=ys(Re);S.forEach((N,ce)=>{let be=Math.sin(xe*N.freq+N.phase);N.obj.scale.setScalar(Math.max(.01,N.baseScale*pt)),N.obj.position.y=Ne(N.basePos.y+.9,N.basePos.y,Re)+be*N.ampY,N.obj.position.x=N.basePos.x+Math.sin(xe*.35+ce*1.7)*.22,N.obj.rotation.z=Math.sin(xe*.55+N.phase)*N.rotAmp}),Me.forEach((N,ce)=>{N.rotation.z+=le*(ce===0?9.5:13)*Jt}),Te.forEach(N=>{let ce=Math.sin(xe*5.8+N.phase)*.52;N.wingL&&(N.wingL.rotation.z=ce),N.wingR&&(N.wingR.rotation.z=-ce),N.obj.scale.setScalar(Math.max(.01,N.baseScale*pt)),N.obj.position.y=Ne(N.basePos.y+.8,N.basePos.y,Re)+Math.sin(xe*1.4+N.phase)*.2,N.obj.position.x=N.basePos.x+Math.cos(xe*.45+N.phase)*.36,N.obj.rotation.y=N.baseRotY+Math.sin(xe*.45+N.phase)*.14})}let Oe=me>.002&&Ke>90&&(lt.sky??lt.atmosphere)>.01;Fe.update(Oe,lt.sky??lt.atmosphere,xe,Jt);let $e=Xe(me*1.25,0,1);if(w.forEach(Re=>{Re.mat.emissiveIntensity=Ne(Re.day,Re.night,Le)*Math.max(.2,$e)}),ie>0){ie=Math.max(0,ie-le),ze.visible=!0,Be.opacity=Math.min(.85,ie*1);for(let Re=0;Re<pe;Re++)Se[Re*3]+=Ee[Re*3]*le,Se[Re*3+1]+=Ee[Re*3+1]*le,Se[Re*3+2]+=Ee[Re*3+2]*le;He.attributes.position.needsUpdate=!0}else ze.visible=!1}}}var El=new z(.6614,-.7466,.0719).normalize(),O_=[{glyph:"\u264C",glyphPos:[-.56,.66],glyphColor:"#f7d282",x:-5.75,y:3.1,z:-14,s:1.24,hero:!0,lineColor:16107636,starColor:16775396,pts:[[-1.62,-.74,1.28],[-.98,.04,1.06],[-.66,-.46,.9],[-.78,-.92,.74],[-.46,-1.32,.78],[.24,.42,1.18],[.68,.24,.8],[.88,-.2,1.34],[.14,.82,.84],[.58,1.26,1.04],[1.36,1.56,.76],[1.32,1.12,.68],[.94,1.02,.72]],edges:[[0,1],[1,5],[5,6],[6,7],[7,2],[2,0],[2,3],[3,4],[5,8],[8,9],[9,10],[10,11],[11,12],[12,9]]},{glyph:"\u264E",glyphPos:[-.08,-.02],glyphColor:"#f5c28e",x:6.15,y:2.95,z:-14,s:1.22,hero:!0,lineColor:15906950,starColor:16774888,pts:[[.02,1.2,1.34],[1.06,.48,1.18],[-.54,.46,.84],[-1.12,.16,1.06],[-1.4,.48,.72],[.72,-.48,1.14],[-.22,-.84,.92],[-.32,-1.2,.74]],edges:[[0,1],[0,2],[2,3],[3,4],[0,5],[1,5],[5,6],[6,7]]},{x:-11.4,y:3.95,z:-13,s:.82,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-1.35,.25,.92],[-.45,.05,1.18],[.42,.35,.96],[1.15,-.25,.84],[-.85,-.58,.88]],edges:[[0,1],[1,2],[2,3],[1,4]]},{x:-10.8,y:1.35,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.95,.45,.96],[-.25,.75,1.08],[.55,.38,.92],[.15,-.42,1.02],[-.68,-.52,.86],[.95,-.25,.82]],edges:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,5]]},{x:11.4,y:4,z:-13,s:.8,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-.85,.55,.92],[-.08,.12,1.2],[.82,.62,1.06],[.18,-.68,.92],[.95,-.45,.84]],edges:[[0,1],[1,2],[1,3],[3,4]]},{x:10.9,y:1.45,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.92,-.42,.88],[-.28,.12,.96],[.26,-.06,1.16],[.76,.52,.94],[1.15,.22,.82],[.55,-.68,.86]],edges:[[0,1],[1,2],[2,3],[3,4],[2,5]]},{x:-16,y:2.85,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.05,-.38,.96],[-.15,.22,1.24],[.88,.62,1.05],[.35,-.42,.94],[-.22,-.88,.85]],edges:[[0,1],[1,2],[1,3],[3,4],[0,3]]},{x:16,y:2.95,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.08,.32,1.02],[-.28,.58,1.2],[.42,.12,.98],[1.05,-.35,.9],[.22,-.72,.92]],edges:[[0,1],[1,2],[2,3],[2,4]]},{x:-6.2,y:3.15,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-1.02,.28,.98],[-.22,.65,1.22],[.48,.16,1.04],[1.08,-.28,.88],[.12,-.58,.92]],edges:[[0,1],[1,2],[2,3],[1,4],[4,2]]},{x:6.4,y:3.05,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-.92,-.28,.94],[-.18,.56,1.24],[.62,.42,1.06],[.92,-.36,.92],[-.08,-.74,.88]],edges:[[0,1],[1,2],[2,3],[3,0],[0,4]]}];function U_(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n,s,0,n,s,n*.72);o.addColorStop(0,"rgba(255,255,252,0.88)"),o.addColorStop(.14,"rgba(255,244,218,0.44)"),o.addColorStop(.38,"rgba(204,224,255,0.11)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=n*.95,a=n*.86,l=n*.095;t.beginPath(),t.moveTo(n,s-r),t.quadraticCurveTo(n+l,s-l,n+a,s),t.quadraticCurveTo(n+l,s+l,n,s+r),t.quadraticCurveTo(n-l,s+l,n-a,s),t.quadraticCurveTo(n-l,s-l,n,s-r),t.closePath();let c=t.createRadialGradient(n,s,0,n,s,r);c.addColorStop(0,"rgba(255,255,255,1.0)"),c.addColorStop(.24,"rgba(255,252,244,0.98)"),c.addColorStop(.68,"rgba(255,238,205,0.72)"),c.addColorStop(1,"rgba(255,230,192,0.0)"),t.fillStyle=c,t.fill();let h=t.createRadialGradient(n,s,0,n,s,n*.16);h.addColorStop(0,"rgba(255,255,255,1.0)"),h.addColorStop(.55,"rgba(255,254,248,0.92)"),h.addColorStop(1,"rgba(255,250,235,0.0)"),t.fillStyle=h,t.beginPath(),t.arc(n,s,n*.16,0,Math.PI*2),t.fill();let u=new Kt(e);return u.colorSpace=xt,u}function F_(i,e="#f8dc9e"){if(typeof document>"u")return null;let t=256,n=document.createElement("canvas");n.width=n.height=t;let s=n.getContext("2d");s.clearRect(0,0,t,t),s.textAlign="center",s.textBaseline="middle";let o=`${i}\uFE0E`;s.font='300 132px "Segoe UI Symbol", "Apple Symbols", "Cambria Math", Georgia, serif',s.shadowColor=e,s.shadowBlur=22,s.fillStyle=e,s.globalAlpha=.88,s.fillText(o,t*.5,t*.52),s.shadowBlur=6,s.fillStyle="#fff9ee",s.globalAlpha=.96,s.fillText(o,t*.5,t*.52);let r=new Kt(n);return r.colorSpace=xt,r}function z_(){let i=new Je(42,64,48),e={uTime:{value:0},uOpacity:{value:0},uMwNormal:{value:El.clone()}},t=new gt({uniforms:e,side:kt,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `});return{mesh:new D(i,t),uniforms:e}}function G_(i,e,t=.092,n=1.56){let s=[],o=[],r=[],a=0;for(let[u,d]of e){let f=d[0]-u[0],m=d[1]-u[1],v=Math.hypot(f,m)+1e-6,g=-m/v*t,p=f/v*t;s.push(u[0]-g,u[1]-p,0,u[0]+g,u[1]+p,0,d[0]+g,d[1]+p,0,d[0]-g,d[1]-p,0),o.push(0,0,0,1,1,1,1,0),r.push(a,a+1,a+2,a,a+2,a+3),a+=4}let l=new Ze;l.setAttribute("position",new ot(s,3)),l.setAttribute("uv",new ot(o,2)),l.setIndex(r);let c={uColor:{value:new ve(i)},uOpacity:{value:0},uBoost:{value:n}},h=new gt({uniforms:c,transparent:!0,depthWrite:!1,blending:_t,toneMapped:!1,side:ut,vertexShader:`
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
    `});return{mesh:new D(l,h),uniforms:c}}function V_(i,e,t){let n=new Et(e,t);n.translate(e*.5,0,0);let s={uColor:{value:new ve(i)},uOpacity:{value:0}},o=new gt({uniforms:s,transparent:!0,depthWrite:!1,blending:_t,toneMapped:!1,side:ut,vertexShader:`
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
    `}),r=new D(n,o);return r.visible=!1,{mesh:r,uniforms:s}}function Up(i,e,t){let n=new Ce;n.name="zodiac-celestial-sky",n.visible=!1,t(n),i.add(n);let s=U_()||e,o=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,r=z_();r.mesh.renderOrder=-10,n.add(r.mesh);let a=1500,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a),u=new Float32Array(a),d=20261223,f=()=>(d=d*1664525+1013904223>>>0,d/4294967296),m=[new ve(16775920),new ve(14085887),new ve(16572590),new ve(15325439)],v=[new ve(16776694),new ve(10941183),new ve(16770744),new ve(16176383)],g=new z(0,0,1).cross(El).normalize(),p=new z().crossVectors(El,g).normalize(),M=new z;for(let R=0;R<a;R++){let F=R<Math.floor(a*.45),V=R<16||R>=675&&R<697;if(F){let te=0;do{let q=f()*Math.PI*2,K=(f()+f()+f()-1.5)*.16;M.copy(g).multiplyScalar(Math.cos(q)).addScaledVector(p,Math.sin(q)).addScaledVector(El,K).normalize(),te++}while(M.y<-.34&&te<8)}else{let te=f()*Math.PI*2,q=-.34+f()*1.32,K=Math.sqrt(Math.max(0,1-q*q));M.set(K*Math.cos(te),q,K*Math.sin(te))}let $=32+f()*7;l[R*3]=M.x*$,l[R*3+1]=M.y*$,l[R*3+2]=M.z*$;let H=F?v:m,X=V&&F?R%2===0?v[1]:v[2]:H[Math.floor(f()*H.length)];c[R*3]=X.r,c[R*3+1]=X.g,c[R*3+2]=X.b,V?h[R]=1.05+f()*.65:F?h[R]=.14+Math.pow(f(),2.6)*.34:h[R]=.16+Math.pow(f(),2.4)*.38,u[R]=f()*Math.PI*2}[{x:-1.4,y:1.5,z:-26,col:10810623,size:1.75},{x:.4,y:3.1,z:-26.5,col:16775132,size:1.85},{x:2.1,y:4.9,z:-25.8,col:10416383,size:1.95},{x:1.5,y:2,z:-26.2,col:16770222,size:1.55},{x:-3.2,y:-.2,z:-26.4,col:16771258,size:1.6},{x:3.8,y:6.4,z:-25.5,col:11990271,size:1.65},{x:-.6,y:5.3,z:-26.8,col:16775654,size:1.45}].forEach((R,F)=>{let V=a-1-F;l[V*3]=R.x,l[V*3+1]=R.y,l[V*3+2]=R.z;let $=new ve(R.col);c[V*3]=$.r,c[V*3+1]=$.g,c[V*3+2]=$.b,h[V]=R.size,u[V]=F*1.15});let y=new Ze;y.setAttribute("position",new nt(l,3)),y.setAttribute("aColor",new nt(c,3)),y.setAttribute("aSize",new nt(h,1)),y.setAttribute("aPhase",new nt(u,1));let b={uTime:{value:0},uOpacity:{value:0},uMap:{value:s},uPixelRatio:{value:o}},w=new gt({uniforms:b,transparent:!0,depthWrite:!1,blending:_t,toneMapped:!1,vertexShader:`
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
    `}),T=new Ut(y,w);T.renderOrder=-5,n.add(T);let S=[],_=[],x=[];O_.forEach(R=>{let F=new Ce;F.position.set(R.x,R.y,R.z),F.lookAt(0,R.y*.45,0);let V=R.edges.map(([A,C])=>[[R.pts[A][0]*R.s,R.pts[A][1]*R.s],[R.pts[C][0]*R.s,R.pts[C][1]*R.s]]),$=G_(R.lineColor,V,R.hero?.078:.052,R.hero?1.42:1.05);$.mesh.renderOrder=-2,F.add($.mesh),S.push({u:$.uniforms,hero:!!R.hero});let H=R.pts.length,X=new Float32Array(H*3),te=new Float32Array(H),q=new Float32Array(H);R.pts.forEach(([A,C,O=1],Y)=>{X[Y*3]=A*R.s,X[Y*3+1]=C*R.s,X[Y*3+2]=.03,te[Y]=(R.hero?1.14:.68)*O,q[Y]=Y*1.53+R.x*.3});let K=new Ze;K.setAttribute("position",new nt(X,3)),K.setAttribute("aSize",new nt(te,1)),K.setAttribute("aPhase",new nt(q,1));let he={uTime:{value:0},uOpacity:{value:0},uColor:{value:new ve(R.starColor)},uMap:{value:s},uPixelRatio:{value:o},uBoost:{value:R.hero?1.52:1.08}},J=new gt({uniforms:he,transparent:!0,depthWrite:!1,blending:_t,toneMapped:!1,vertexShader:`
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
      `}),fe=new Ut(K,J);if(fe.renderOrder=-1,F.add(fe),_.push({u:he,hero:!!R.hero}),R.glyph){let A=F_(R.glyph,R.glyphColor);if(A){let C=new gn({map:A,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1}),O=new Mn(C);O.position.set(R.glyphPos[0]*R.s,R.glyphPos[1]*R.s,.06),O.scale.set(1.36,1.36,1),O.renderOrder=0,F.add(O),x.push({mat:C,hero:!!R.hero})}}n.add(F)});let k=[{startX:-7.8,startY:3.15,vx:-3.2,vy:-1.55,z:-13.8,col:9368319,len:3.5,w:.3,dur:3,period:4.4,phase:.9},{startX:2.6,startY:4.45,vx:-3.4,vy:-1.6,z:-13.8,col:16769180,len:3.6,w:.29,dur:3.1,period:4.6,phase:2.1},{startX:11,startY:3.05,vx:-3.1,vy:-1.45,z:-13.6,col:16768162,len:3.3,w:.28,dur:3,period:4.5,phase:1.7},{startX:-14.8,startY:3.65,vx:.6,vy:-1.45,vz:3.1,z:-1.2,col:10154239,len:3.4,w:.29,dur:3,period:4.6,phase:1.5,side:!0},{startX:7.4,startY:3.75,vx:3.2,vy:-1.48,z:13.8,col:16769704,len:3.4,w:.29,dur:3,period:4.7,phase:2.7}].map(R=>{let F=V_(R.col,R.len,R.w);return R.side?(F.mesh.rotation.y=Math.PI*.5,F.mesh.rotation.z=Math.atan2(-R.vy,Math.hypot(R.vx,R.vz||0))):(F.mesh.rotation.z=Math.atan2(-R.vy,-R.vx),R.z>0&&(F.mesh.rotation.y=Math.PI)),F.mesh.renderOrder=1,n.add(F.mesh),{...R,...F}}),U={opacity:0};return{skyRoot:n,flareTex:s,update(R,F,V){n.visible=R,R&&(r.uniforms.uTime.value=V,r.uniforms.uOpacity.value=F,b.uTime.value=V,b.uOpacity.value=F*.96,S.forEach(($,H)=>{let X=.9+Math.sin(V*1.45+H*1.2)*.1;$.u.uOpacity.value=F*($.hero?.95:.54)*X}),_.forEach($=>{$.u.uTime.value=V,$.u.uOpacity.value=F*($.hero?1:.64)}),x.forEach(($,H)=>{$.mat.opacity=F*($.hero?.96:.62)*(.92+Math.sin(V*1.3+H)*.08)}),k.forEach($=>{let H=(V+$.phase)%$.period;if(H<$.dur){let X=H/$.dur,te=$.vz||0;$.mesh.position.set($.startX+$.vx*X,$.startY+$.vy*X,$.z+te*X);let q=Math.sin(Math.pow(X,.85)*Math.PI);$.uniforms.uOpacity.value=F*q*.96,$.mesh.visible=!0}else $.mesh.visible=!1}))},haloRing:{rotation:{z:0}},haloRingMat:U,hsMat:U,lineMats:[],starMats:[],nebulaMats:[],meteors:[]}}function pi(i,e,t=.72,n=2.8){let s=new Set;i.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(s.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")){s.add(r.uuid);let l=a.includes("StarGlow")||a.includes("CyanGlow"),c=a.includes("RibbonGlow");e.push({mat:r,day:l?1.65:c?.16:t,night:l?3.6:c?.34:n})}})}function Dr(i){let e=Xe(i,0,1);return 1-Math.pow(1-e,3)}function W_(i,e,t){let n=new Ce;n.name="zodiac-pond-constellation",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let s=[[-.78,-.22],[-.42,.08],[-.14,-.18],[.18,.14],[.58,-.05],[.84,.24],[-.52,.38],[.02,.42],[.46,.36]],o=[[0,1],[1,2],[2,3],[3,4],[4,5],[1,6],[6,7],[7,3],[7,8],[8,4]],r=[];for(let[d,f]of o)r.push(s[d][0],0,s[d][1],s[f][0],0,s[f][1]);let a=new Ze;a.setAttribute("position",new ot(r,3));let l=new Ct({color:14676735,transparent:!0,opacity:0,blending:_t,depthWrite:!1});n.add(new Ot(a,l));let c=[];for(let[d,f]of s)c.push(d,.004,f);let h=new Ze;h.setAttribute("position",new ot(c,3));let u=new Wt({color:16773822,map:e,size:.44,transparent:!0,opacity:0,blending:_t,depthWrite:!1});return n.add(new Ut(h,u)),i.add(n),{grp:n,lineMat:l,ptMat:u}}function Fp(i){let{zodAssets:e,leftTerrain:t,rightTerrain:n,rightArch:s,leftArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,trackCurve:m,EXPLODED_LAYERS:v,glowHaloMap:g,bookCoverMat:p,markIgnore:M}=i;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Pr(0)};let E=[],y=[],b=[],w=(Z,ae,ye,Ae,Ie,B,I=.65)=>{if(!g||!Z)return;let ne=new gn({map:g,color:B,transparent:!0,opacity:0,blending:_t,depthWrite:!1}),oe=new Mn(ne);oe.position.set(ae,ye,Ae),oe.scale.set(Ie,Ie,1),M(oe),Z.add(oe),b.push({mat:ne,baseOp:I})},T=We(e.treeCelestial,"ZOD_TreePlaza_Left"),S=We(e.treeCelestial,"ZOD_TreePlaza_Right");T&&(T.position.set(0,0,-.35),T.visible=!1,M(T),t.add(T)),S&&(S.position.set(0,0,-.35),S.visible=!1,M(S),n.add(S));let _=c?.treeSpinGroup||c?.treeWrap,x=We(e.treeCelestial,"ZOD_TreeSpiral_Root",!1);if(x&&_){x.visible=!1,M(x),pi(x,E,1.15,2.8);let Z=x.getObjectByName("ZOD_OrbitRing_0"),ae=x.getObjectByName("ZOD_OrbitRing_1");Z&&y.push({obj:Z,axis:"y",speed:.42}),ae&&y.push({obj:ae,axis:"y",speed:-.58}),_.add(x)}let P=We(e.treeCelestial,"ZOD_StarTopper_Root",!1);if(P&&_){P.position.set(0,4.02,0),P.visible=!1,M(P),pi(P,E,1.55,3.6);let Z=P.getObjectByName("ZOD_Top_Star"),ae=P.getObjectByName("ZOD_OrbitRing_Top0"),ye=P.getObjectByName("ZOD_OrbitRing_Top1");Z&&y.push({obj:Z,axis:"y",speed:.68}),ae&&y.push({obj:ae,axis:"y",speed:-.82}),ye&&y.push({obj:ye,axis:"y",speed:.52}),w(P,0,.54,0,1.15,16770202,.22),_.add(P)}let k=W_(t,g,M),U=[],R=h?.cottageNodes||[],F=["A","B","C","A"];R.forEach((Z,ae)=>{let ye=F[ae%F.length],Ae=We(e.cottageKit,`ZOD_Cottage_Wall_${ye}`);if(Ae&&(Ae.visible=!1,M(Ae),pi(Ae,E,.9,2.8),Z.root.add(Ae),U.push({obj:Ae,baseScale:1,delay:ae*.06,mode:"scale"})),Z.roofLocal){let Ie=We(e.cottageKit,`ZOD_Cottage_Roof_${ye}`);if(Ie){Ie.visible=!1,M(Ie),pi(Ie,E,.9,2.8);let B=Ie.getObjectByName("ZOD_OrbitRing_CotB");B&&y.push({obj:B,axis:"y",speed:.75}),Z.roofLocal.add(Ie),U.push({obj:Ie,baseScale:1,delay:.05+ae*.06,mode:"scale"})}}});let V=We(e.carouselWindmill,"ZOD_Carousel_Kit");if(V&&d?.root){V.visible=!1,M(V);let Z=V.getObjectByName("ZOD_Carousel_RingGear");Z&&y.push({obj:Z,axis:"y",speed:.25}),d.root.add(V),U.push({obj:V,baseScale:1,delay:.06,mode:"scaleY"})}let $=We(e.carouselWindmill,"ZOD_Carousel_Canopy",!1);if($&&(d?.deck||d?.root)){$.visible=!1,M($),pi($,E,1,2.8);let Z=$.getObjectByName("ZOD_Carousel_Crown");Z&&y.push({obj:Z,axis:"y",speed:.7}),(d.deck||d.root).add($),U.push({obj:$,baseScale:1,delay:.1,mode:"scaleY"})}let H=We(e.carouselWindmill,"ZOD_Pegasus_Root",!1),X=null,te=null;H&&(H.position.set(-4.8,.02,-2.3),H.rotation.y=.72,H.scale.setScalar(1.32),H.visible=!1,M(H),pi(H,E,1.2,3),X=H.getObjectByName("ZOD_Peg_WingL"),te=H.getObjectByName("ZOD_Peg_WingR"),w(H,0,.45,0,.92,9287423,.42),o.add(H),U.push({obj:H,baseScale:1.32,delay:.14,mode:"scale"}));let q=We(e.carouselWindmill,"ZOD_Windmill_Root",!1),K=null;q&&(q.position.set(6.55,.02,-3.95),q.rotation.y=-.65,q.scale.setScalar(.76),q.visible=!1,M(q),pi(q,E,.85,2.7),K=q.getObjectByName("ZOD_Windmill_Rotor"),s.add(q));let he=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([Z,ae],ye)=>{let Ae=We(e.carouselWindmill,"ZOD_Market_StarPole",!1);if(!Ae)return;Ae.position.set(Z,0,ae),Ae.rotation.y=Z<0?.25:-.25,Ae.visible=!1,M(Ae),pi(Ae,E,1.3,3.2);let Ie=Ae.getObjectByName("ZOD_PoleStar");Ie&&y.push({obj:Ie,axis:"y",speed:ye%2===0?.95:-.95}),u.marketRoot.add(Ae),he.push({obj:Ae,delay:ye*.06})});let J=new Ce;J.visible=!1;let fe=We(e.train,"ZOD_Train_Engine",!1),A=[],C=[];if(fe){J.add(fe),pi(fe,E,.85,2.8);for(let ye=0;ye<6;ye++){let Ae=fe.getObjectByName(`ZOD_Train_Wheel_${ye}`);Ae&&A.push(Ae)}let Z=fe.getObjectByName("ZOD_Train_Rod_L"),ae=fe.getObjectByName("ZOD_Train_Rod_R");Z&&C.push(Z),ae&&C.push(ae)}let O=new Ce;O.visible=!1;let Y=We(e.train,"ZOD_Train_Tender",!1);Y&&(O.add(Y),pi(Y,E,1.25,3.2));let j=["ZOD_Train_Coach_0","ZOD_Train_Coach_1"].map(Z=>{let ae=new Ce;ae.visible=!1;let ye=We(e.train,Z,!1);return ye&&(ae.add(ye),pi(ye,E,.85,2.7)),ae}),ue=[{obj:J,offset:0},{obj:O,offset:.96},{obj:j[0],offset:2.02},{obj:j[1],offset:3.3}];ue.forEach(Z=>{M(Z.obj),a.add(Z.obj)});let ee=m.getLength(),W=Up(l,g,M),L=p?p.color.clone():null,se=new ve(991044);return{available:!0,setPrewarmVisible(Z){T&&(T.visible=Z),S&&(S.visible=Z),x&&(x.visible=Z),P&&(P.visible=Z),k.grp.visible=Z,U.forEach(ae=>ae.obj.visible=Z),he.forEach(ae=>ae.obj.visible=Z),q&&(q.visible=Z),ue.forEach(ae=>ae.obj.visible=Z),W.skyRoot.visible=Z},update(Z){let{progress:ae,dt:ye,elapsed:Ae,nightFactor:Ie,speedFactor:B,openAngleDeg:I,explodedAmt:ne,trainProgress:oe,windmillAngle:Me}=Z,Q=Pr(ae),Te=I>=166,re=I>20,pe=ae>.002;p&&L&&p.color.copy(L).lerp(se,Q.atmosphere);let Se=Dr(Q.core),Ee=pe&&re&&Q.core>.01;if(T&&(T.visible=Ee,T.scale.set(Ne(.92,1,Se),Math.max(.01,Se),Ne(.92,1,Se))),S&&(S.visible=Ee,S.scale.set(Ne(.92,1,Se),Math.max(.01,Se),Ne(.92,1,Se))),x&&(x.visible=Ee,x.scale.set(Ne(.86,1,Se),Math.max(.01,Se),Ne(.86,1,Se))),P){let _e=Dr(Q.topper);P.visible=pe&&re&&Q.topper>.01,P.scale.setScalar(Math.max(.01,_e*1.08)),P.position.y=Ne(3.75,4.02,_e)}if(k.grp.visible=pe&&re&&Q.pond>.01,k.grp.visible){let _e=.86+Math.sin(Ae*2.2)*.14;k.lineMat.opacity=Q.pond*.94*_e,k.ptMat.opacity=Q.pond*1*_e}if(U.forEach(_e=>{let Fe=Xe((Q.buildings-_e.delay)/Math.max(.08,1-_e.delay),0,1),G=Dr(Fe);_e.obj.visible=pe&&re&&Fe>.01,_e.obj.visible&&(_e.mode==="scaleY"?_e.obj.scale.set(_e.baseScale,Math.max(.01,_e.baseScale*G),_e.baseScale):_e.obj.scale.setScalar(Math.max(.01,_e.baseScale*G)))}),H?.visible){let _e=Math.sin(Ae*2.4)*.16;X&&(X.rotation.z=_e),te&&(te.rotation.z=-_e)}if(he.forEach(_e=>{let Fe=Xe((Q.market-_e.delay)/Math.max(.1,1-_e.delay),0,1),G=Dr(Fe);_e.obj.visible=pe&&re&&Fe>.02,_e.obj.visible&&_e.obj.scale.set(1,Math.max(.01,G),1)}),q){let _e=Xe((Q.buildings-.12)/.88,0,1);q.visible=pe&&re&&_e>.02,q.scale.setScalar(.76*Math.max(.01,Dr(_e))),K&&(K.rotation.z=-Me)}let He=pe&&Q.trainZodiac>.015;ue.forEach(_e=>{let Fe=((oe-_e.offset/ee)%1+1)%1,G=m.getPointAt(Fe),me=m.getTangentAt(Fe),le=Te?ne>.05?G.x<0?r:a:l:G.x<0?r:a;_e.obj.parent!==le&&le.add(_e.obj);let xe=!Te&&Math.abs(G.x)<.98;_e.obj.visible=I>35&&!xe&&He,_e.obj.scale.setScalar(1.22*Math.max(.01,Q.trainZodiac));let Le=le===l?G.y+.02+ne*v[4].offsetY:G.y+.02;_e.obj.position.set(G.x,Le,G.z),_e.obj.rotation.set(0,Math.atan2(me.x,me.z),0)});let Be=Ae*5.2*B;A.forEach(_e=>_e.rotation.x=Be),C.forEach(_e=>{_e.position.y=.14+Math.sin(Be)*.04,_e.position.z=.02+Math.cos(Be)*.045});let ze=Math.max(.2,B);y.forEach(_e=>{_e.obj.rotation[_e.axis]+=ye*_e.speed*ze}),b.forEach((_e,Fe)=>{let G=.85+Math.sin(Ae*3.1+Fe*1.9)*.15;_e.mat.opacity=Q.topper*_e.baseOp*G});let Ue=pe&&I>90&&Q.sky>.01;W.update(Ue,Q.sky,Ae);let ie=Xe(ae*1.2,0,1);E.forEach(_e=>{_e.mat.emissiveIntensity=Ne(_e.day,_e.night,Ie)*Math.max(.2,ie)})}}}function Gp(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ml(i,e,t,n){let s=new Ze;return s.setAttribute("position",new ot([i[0],i[1],i[2],e[0],e[1],e[2],t[0],t[1],t[2]],3)),s.computeVertexNormals(),s.setAttribute("color",new ot([n[0],n[1],n[2],n[0],n[1],n[2],n[0],n[1],n[2]],3)),s}function X_(i,e,t){let n=i.index?i.toNonIndexed():i.clone();n.applyMatrix4(e),n.attributes.normal||n.computeVertexNormals();let s=n.attributes.position.count,o=new Float32Array(s*3);for(let r=0;r<s;r++)o[r*3]=t[0],o[r*3+1]=t[1],o[r*3+2]=t[2];for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);return n.setAttribute("color",new nt(o,3)),n}function zp(i=0){if(typeof document>"u")return null;let e=512,t=256,n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d"),o=s.createLinearGradient(0,48,0,t-24);i===0?(o.addColorStop(0,"rgba(255, 224, 218, 0.92)"),o.addColorStop(.55,"rgba(232, 168, 178, 0.85)"),o.addColorStop(1,"rgba(176, 118, 148, 0.50)")):(o.addColorStop(0,"rgba(255, 232, 212, 0.90)"),o.addColorStop(.55,"rgba(236, 178, 172, 0.82)"),o.addColorStop(1,"rgba(182, 124, 146, 0.48)")),s.fillStyle=o;let r=i===0?[[132,160,48],[202,128,66],[284,122,70],[356,150,52],[244,162,60]]:[[150,156,44],[220,128,60],[304,134,62],[368,160,44],[258,164,54]];s.beginPath();for(let[l,c,h]of r)s.moveTo(l+h,c),s.arc(l,c,h,0,Math.PI*2);s.fill();let a=new Kt(n);return a.colorSpace=xt,a}function Y_(i,e){let t=Gp(4042026),n=[],s=[],o=new Ve(1,1,1,10),r=new St(1,1,10),a=new it(1,1,1),l=new at,c=new z,h=new sn,u=new z,d=new Rn,f=(x,P,k,U,R,F=n)=>{c.set(P[0],P[1],P[2]),d.set(0,k,0),h.setFromEuler(d),u.set(U[0],U[1],U[2]),l.compose(c,h,u),F.push(X_(x,l,R))},m=(x,P,k,U,R,F,V,$)=>{let H=x-U,X=x+U,te=P-.85,q=[Math.sin(x)*te,k+R,-Math.cos(x)*te],K=[Math.sin(x)*(te-.35),k,-Math.cos(x)*(te-.35)],he=[Math.sin(H)*P,k,-Math.cos(H)*P],J=[Math.sin(X)*P,k,-Math.cos(X)*P];n.push(Ml(he,q,K,F),Ml(K,q,J,V));let fe=.38,A=(ue,ee,W)=>[ue[0]+(ee[0]-ue[0])*W,ue[1]+(ee[1]-ue[1])*W,ue[2]+(ee[2]-ue[2])*W],C=A(q,he,fe),O=A(q,K,fe*1.15),Y=A(q,J,fe),j=ue=>[ue[0]*.996,ue[1],ue[2]*.996];n.push(Ml(j(C),j(q),j(O),$),Ml(j(O),j(q),j(Y),[$[0]*.9,$[1]*.89,$[2]*.94]))},v=-3.8;for(let x=0;x<14;x++){let P=x/14*Math.PI*2+.14,k=4.6+x%3*1.1+t()*.8;m(P,33.8,v,.24,k,[.58,.4,.38],[.42,.28,.32],[.97,.92,.91])}for(let x=0;x<16;x++){let P=x/16*Math.PI*2-.08,k=2.9+x%4*.65;m(P,31,v,.19,k,[.68,.44,.36],[.5,.32,.3],[.99,.95,.93])}let g=new Ve(28.5,29.8,2.2,72,1,!0);f(g,[0,-3.55,0],0,[1,1,1],[.94,.88,.88]),g.dispose();let p=[21,112,205,292].map(x=>x*Math.PI/180);for(let x of p){let k=Math.sin(x)*30,U=-Math.cos(x)*30,R=-2.55;f(a,[k,R+1,U],-x,[1.8,2,1.1],[.76,.48,.36]),f(o,[k,R+2.4,U],x,[.46,2.4,.46],[.82,.54,.4]),f(r,[k,R+4.35,U],x,[.64,1.55,.64],[.92,.56,.66]);for(let $ of[-1,1]){let H=x+$*.036,X=Math.sin(H)*(30-.15),te=-Math.cos(H)*(30-.15);f(o,[X,R+1.65,te],H,[.34,1.9,.34],[.74,.46,.36]),f(r,[X,R+3.1,te],H,[.48,1.15,.48],[.96,.72,.76]);let q=Math.sin(H)*(30-.52),K=-Math.cos(H)*(30-.52);f(a,[q,R+1.85,K],-H,[.18,.28,.06],[1,.9,.58],s)}let F=Math.sin(x)*(30-.62),V=-Math.cos(x)*(30-.62);f(a,[F,R+1.15,V],-x,[.28,.42,.06],[1,.9,.58],s),f(a,[F,R+2.55,V],-x,[.2,.32,.06],[1,.9,.58],s)}let M=[-22,65,148,240,322].map(x=>x*Math.PI/180);for(let x of M){let k=Math.sin(x)*29.4,U=-Math.cos(x)*29.4,R=-2.55;f(a,[k,R+.55,U],-x,[1.35,1.1,.95],[.68,.42,.3]),f(r,[k,R+1.52,U],x+Math.PI*.25,[1.15,1,1.15],[.98,.95,.93]);let F=Math.sin(x)*(29.4-.52),V=-Math.cos(x)*(29.4-.52);f(a,[F,R+.56,V],-x,[.22,.28,.05],[1,.88,.52],s)}for(let x=0;x<44;x++){let P=x/44*Math.PI*2+(t()-.5)*.05,k=28.6+x%3*.55,U=Math.sin(P)*k,R=-Math.cos(P)*k,F=.65+t()*.45,V=x%3===0?[.56,.78,.72]:x%3===1?[.88,.74,.78]:[.96,.93,.92];f(r,[U,-2.55+.72*F,R],P,[.52*F,1.45*F,.52*F],V),f(r,[U,-2.55+1.18*F,R],P,[.34*F,.85*F,.34*F],[.99,.96,.95])}let E=bn(n,!1);n.forEach(x=>x.dispose());let y=bn(s,!1);s.forEach(x=>x.dispose()),o.dispose(),r.dispose(),a.dispose();let b={uOpacity:{value:0},uNight:{value:.5}},w=new gt({uniforms:b,side:ut,transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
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
    `}),T=new D(E,w);T.name="candyland-horizon-360",T.renderOrder=-6,e(T),i.add(T);let S=new ht({vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),_=new D(y,S);return _.name="candyland-castle-windows",_.renderOrder=-5,e(_),i.add(_),{horizonUniforms:b,winMat:S}}function Vp(i,e,t){let n=new Ce;n.name="candyland-sky-360",n.visible=!1,t(n),i.add(n);let s={uOpacity:{value:0},uNight:{value:.5},uTime:{value:0}},o=new gt({uniforms:s,side:kt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new D(new Je(42,44,28),o);r.name="candyland-sky-dome",r.renderOrder=-10,n.add(r);let a=zp(0),l=zp(1),c=new Et(1,1),h=[];for(let y=0;y<12;y++){let b=y/12*Math.PI*2+.24,w=35.6+y%3*.5,T=3.2+y%3*1.1,S=y%2===0?a:l;if(!S)continue;let _=new ht({map:S,transparent:!0,opacity:0,depthWrite:!1,side:ut,fog:!1}),x=new D(c,_);x.position.set(Math.sin(b)*w,T,-Math.cos(b)*w),x.lookAt(0,T,0),x.scale.set(5.4,2.7,1),x.renderOrder=-8,n.add(x),h.push({mesh:x,mat:_,a0:b,r:w,y:T,drift:(y%2===0?1:-1)*.002,bob:.1,phase:y*1.2})}let u=340,d=new Float32Array(u*3),f=new Float32Array(u*3),m=Gp(404999),v=[[1,.96,.84],[1,.86,.9],[.92,.96,1],[1,.9,.66]];for(let y=0;y<u;y++){let b=m()*Math.PI*2,w=36.5,T=-.02+Math.pow(m(),.72)*.85,S=Math.sqrt(Math.max(.001,1-T*T));d[y*3]=Math.sin(b)*S*w,d[y*3+1]=T*w,d[y*3+2]=-Math.cos(b)*S*w;let _=v[y%v.length];f[y*3]=_[0],f[y*3+1]=_[1],f[y*3+2]=_[2]}let g=new Ze;g.setAttribute("position",new nt(d,3)),g.setAttribute("color",new nt(f,3));let p=new Wt({vertexColors:!0,map:e||null,size:.36,transparent:!0,opacity:0,blending:_t,depthWrite:!1,fog:!1}),M=new Ut(g,p);M.name="candyland-sugar-sparkles",M.renderOrder=-9,n.add(M);let E=Y_(n,t);return{skyRoot:n,update(y,b,w,T=.5){let S=y&&b>.01;if(n.visible=S,!S)return;let _=Math.max(0,Math.min(1,b)),x=Math.max(0,Math.min(1,T));s.uOpacity.value=_,s.uNight.value=x,s.uTime.value=w,E.horizonUniforms.uOpacity.value=_,E.horizonUniforms.uNight.value=x,E.winMat.opacity=_*(.55+.45*x)*(.93+Math.sin(w*2.1)*.07),p.opacity=_*(.45+.5*x),M.rotation.y=w*.008;for(let P=0;P<h.length;P++){let k=h[P];k.mat.opacity=_*(.82-.14*x);let U=k.a0+Math.sin(w*.12+k.phase)*k.drift*8,R=k.y+Math.sin(w*.42+k.phase)*k.bob;k.mesh.position.set(Math.sin(U)*k.r,R,-Math.cos(U)*k.r),k.mesh.lookAt(0,R,0)}}}}function mi(i,e,t=.75,n=2.6){let s=new Set;i.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(s.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("SugarGlow")||a.includes("CND_Ribbon")){s.add(r.uuid);let l=a.includes("CND_Ribbon"),c=a.includes("SugarGlow");e.push({mat:r,day:l?.14:c?1.35:t,night:l?.3:c?2.85:n})}})}function Bo(i){let e=Xe(i,0,1);return 1-Math.pow(1-e,3)}function $_(i,e,t){let n=new Ce;n.name="candyland-pond-swirl",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let s=[],o=(v,g,p)=>{for(let M=0;M<6;M++){let E=M/6*Math.PI*2,y=Math.cos(E),b=Math.sin(E);s.push(v,0,g,v+y*p,0,g+b*p);let w=v+y*p*.62,T=g+b*p*.62;for(let S of[-1,1]){let _=E+S*.58;s.push(w,0,T,w+Math.cos(_)*p*.34,0,T+Math.sin(_)*p*.34)}}};o(.28,.24,.26),o(-.56,-.14,.22),o(-.12,-.44,.18);let r=[];for(let v=0;v<32;v++){let g=v/32,p=(v+1)/32,M=g*Math.PI*2.4,E=p*Math.PI*2.4,y=.14+g*.72,b=.14+p*.72;r.push(Math.cos(M)*y,0,Math.sin(M)*y*.6,Math.cos(E)*b,0,Math.sin(E)*b*.6)}let a=new Ze;a.setAttribute("position",new ot(s,3));let l=new Ct({color:16775406,transparent:!0,opacity:0,blending:_t,depthWrite:!1}),c=new Ze;c.setAttribute("position",new ot(r,3));let h=new Ct({color:16766694,transparent:!0,opacity:0,blending:_t,depthWrite:!1});n.add(new Ot(a,l),new Ot(c,h));let u=[[.28,.24],[-.56,-.14],[-.12,-.44],[.58,-.1],[-.42,.34],[.04,.08]],d=[];for(let[v,g]of u)d.push(v,.004,g);let f=new Ze;f.setAttribute("position",new ot(d,3));let m=new Wt({color:16774358,map:e,size:.38,transparent:!0,opacity:0,blending:_t,depthWrite:!1});return n.add(new Ut(f,m)),i.add(n),{grp:n,matA:l,matB:h,pMat:m}}function Wp(i){let{cndAssets:e,leftTerrain:t,rightTerrain:n,leftArch:s,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,trackCurve:f,EXPLODED_LAYERS:m,glowHaloMap:v,markIgnore:g}=i;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Ir(0)};let p=[],M=[],E=[],y=(L,se,Z,ae,ye,Ae,Ie=.34)=>{if(!v||!L)return;let B=new gn({map:v,color:Ae,transparent:!0,opacity:0,blending:_t,depthWrite:!1}),I=new Mn(B);I.position.set(se,Z,ae),I.scale.set(ye,ye,1),g(I),L.add(I),E.push({mat:B,baseOp:Ie})},b=We(e.treeCandy,"CND_TreePlaza_Left"),w=We(e.treeCandy,"CND_TreePlaza_Right");b&&(b.position.set(0,0,-.35),b.visible=!1,g(b),t.add(b)),w&&(w.position.set(0,0,-.35),w.visible=!1,g(w),n.add(w));let T=c?.treeSpinGroup||c?.treeWrap,S=We(e.treeCandy,"CND_TreeSpiral_Root",!1);S&&T&&(S.visible=!1,g(S),mi(S,p,1,2.5),T.add(S));let _=We(e.treeCandy,"CND_CandyTopper_Root",!1);if(_&&T){_.position.set(0,4.02,0),_.visible=!1,g(_),mi(_,p,1.35,3);let L=_.getObjectByName("CND_Top_Lollipop"),se=_.getObjectByName("CND_CandyOrbit_0"),Z=_.getObjectByName("CND_CandyOrbit_1");L&&M.push({obj:L,axis:"y",speed:.72}),se&&M.push({obj:se,axis:"y",speed:-.84}),Z&&M.push({obj:Z,axis:"y",speed:.54}),y(_,0,.56,0,1.12,16767206,.26),T.add(_)}let x=$_(t,v,g),P=[],k=h?.cottageNodes||[],U=["A","B","C","A"];k.forEach((L,se)=>{let Z=U[se%U.length],ae=We(e.cottageKit,`CND_Cottage_Wall_${Z}`);if(ae&&(ae.visible=!1,g(ae),mi(ae,p,.9,2.6),L.root.add(ae),P.push({obj:ae,baseScale:1,delay:se*.06,mode:"scale"})),L.roofLocal){let ye=We(e.cottageKit,`CND_Cottage_Roof_${Z}`);if(ye){ye.visible=!1,g(ye),mi(ye,p,.9,2.6);let Ae=ye.getObjectByName("CND_CotB_Pinwheel");Ae&&M.push({obj:Ae,axis:"z",speed:1.6}),L.roofLocal.add(ye),P.push({obj:ye,baseScale:1,delay:.05+se*.06,mode:"scale"})}}});let R=We(e.carouselWindmill,"CND_Carousel_Kit");if(R&&d?.root){R.visible=!1,g(R);let L=R.getObjectByName("CND_Carousel_RingGear");L&&M.push({obj:L,axis:"y",speed:.28}),d.root.add(R),P.push({obj:R,baseScale:1,delay:.06,mode:"scaleY"})}let F=We(e.carouselWindmill,"CND_Carousel_Canopy",!1);if(F&&(d?.deck||d?.root)){F.visible=!1,g(F),mi(F,p,1,2.6);let L=F.getObjectByName("CND_Carousel_Crown");L&&M.push({obj:L,axis:"y",speed:.8}),(d.deck||d.root).add(F),P.push({obj:F,baseScale:1,delay:.1,mode:"scaleY"})}let V=We(e.carouselWindmill,"CND_Gingerbread_Root",!1),$=null,H=null;V&&(V.position.set(-4.8,.02,-2.3),V.rotation.y=.68,V.scale.setScalar(1.36),V.visible=!1,g(V),$=V.getObjectByName("CND_Gingy_ArmL"),H=V.getObjectByName("CND_Gingy_ArmR"),s.add(V),P.push({obj:V,baseScale:1.36,delay:.14,mode:"scale"}));let X=We(e.carouselWindmill,"CND_Windmill_Root",!1),te=null;X&&(X.position.set(6.55,.02,-3.95),X.rotation.y=-.65,X.scale.setScalar(.76),X.visible=!1,g(X),mi(X,p,.85,2.6),te=X.getObjectByName("CND_Windmill_Rotor"),o.add(X));let q=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([L,se],Z)=>{let ae=We(e.carouselWindmill,"CND_Market_CandyPole",!1);ae&&(ae.position.set(L,0,se),ae.rotation.y=L<0?.35:Math.PI-.35,ae.visible=!1,g(ae),mi(ae,p,1.25,3),u.marketRoot.add(ae),q.push({obj:ae,delay:Z*.06}))});let K=new Ce;K.visible=!1;let he=We(e.train,"CND_Train_Engine",!1),J=[],fe=[];if(he){K.add(he),mi(he,p,.9,2.7);for(let Z=0;Z<6;Z++){let ae=he.getObjectByName(`CND_Train_Wheel_${Z}`);ae&&J.push(ae)}let L=he.getObjectByName("CND_Train_Rod_L"),se=he.getObjectByName("CND_Train_Rod_R");L&&fe.push(L),se&&fe.push(se)}let A=new Ce;A.visible=!1;let C=We(e.train,"CND_Train_Tender",!1);C&&(A.add(C),mi(C,p,1.15,2.8));let O=["CND_Train_Coach_0","CND_Train_Coach_1"].map(L=>{let se=new Ce;se.visible=!1;let Z=We(e.train,L,!1);return Z&&(se.add(Z),mi(Z,p,.9,2.6)),se}),Y=[{obj:K,offset:0},{obj:A,offset:.96},{obj:O[0],offset:2.02},{obj:O[1],offset:3.3}];Y.forEach(L=>{g(L.obj),a.add(L.obj)});let j=f.getLength(),ue=[{name:"CND_Balloon_Pink",pos:[-3.8,5.4,-3.5],scale:.84,delay:0,amp:.2,freq:1,phase:.4},{name:"CND_Balloon_Mint",pos:[-5.6,5.9,-4.4],scale:.68,delay:.14,amp:.18,freq:.92,phase:2.1},{name:"CND_Balloon_Lemon",pos:[4.2,5.6,-3.2],scale:.86,delay:.24,amp:.22,freq:1.08,phase:3.8}],ee=[];ue.forEach(L=>{let se=We(e.carouselWindmill,L.name,!1);se&&(se.position.set(L.pos[0],L.pos[1],L.pos[2]),se.scale.setScalar(L.scale),se.visible=!1,g(se),mi(se,p,1.2,2.8),l.add(se),ee.push({obj:se,...L}))});let W=Vp(l,v,g);return{available:!0,setPrewarmVisible(L){b&&(b.visible=L),w&&(w.visible=L),S&&(S.visible=L),_&&(_.visible=L),x.grp.visible=L,P.forEach(se=>se.obj.visible=L),q.forEach(se=>se.obj.visible=L),X&&(X.visible=L),Y.forEach(se=>se.obj.visible=L),ee.forEach(se=>se.obj.visible=L),W.skyRoot.visible=L},update(L){let{progress:se,dt:Z,elapsed:ae,nightFactor:ye,speedFactor:Ae,openAngleDeg:Ie,explodedAmt:B,trainProgress:I,windmillAngle:ne}=L,oe=Ir(se),Me=Ie>=166,Q=Ie>20,Te=se>.002,re=Bo(oe.core),pe=Te&&Q&&oe.core>.01;if(b&&(b.visible=pe,b.scale.set(Ne(.92,1,re),Math.max(.01,re),Ne(.92,1,re))),w&&(w.visible=pe,w.scale.set(Ne(.92,1,re),Math.max(.01,re),Ne(.92,1,re))),S&&(S.visible=pe,S.scale.set(Ne(.86,1,re),Math.max(.01,re),Ne(.86,1,re))),_){let ie=Bo(oe.topper);_.visible=Te&&Q&&oe.topper>.01,_.scale.setScalar(Math.max(.01,ie*1.06)),_.position.y=Ne(3.75,4.02,ie)}if(x.grp.visible=Te&&Q&&oe.pond>.01,x.grp.visible){x.grp.rotation.y=ae*.14;let ie=.85+Math.sin(ae*2)*.15;x.matA.opacity=oe.pond*.82*ie,x.matB.opacity=oe.pond*.78*ie,x.pMat.opacity=oe.pond*.92*ie}if(P.forEach(ie=>{let _e=Xe((oe.buildings-ie.delay)/Math.max(.08,1-ie.delay),0,1),Fe=Bo(_e);ie.obj.visible=Te&&Q&&_e>.01,ie.obj.visible&&(ie.mode==="scaleY"?ie.obj.scale.set(ie.baseScale,Math.max(.01,ie.baseScale*Fe),ie.baseScale):ie.obj.scale.setScalar(Math.max(.01,ie.baseScale*Fe)))}),V?.visible){let ie=Math.sin(ae*3)*.22;$&&($.rotation.z=ie),H&&(H.rotation.z=-ie*.85)}if(q.forEach(ie=>{let _e=Xe((oe.market-ie.delay)/Math.max(.1,1-ie.delay),0,1),Fe=Bo(_e);ie.obj.visible=Te&&Q&&_e>.02,ie.obj.visible&&ie.obj.scale.set(1,Math.max(.01,Fe),1)}),X){let ie=Xe((oe.buildings-.12)/.88,0,1);X.visible=Te&&Q&&ie>.02,X.scale.setScalar(.76*Math.max(.01,Bo(ie))),te&&(te.rotation.z=-ne)}let Se=Te&&oe.trainCandy>.015;Y.forEach(ie=>{let _e=((I-ie.offset/j)%1+1)%1,Fe=f.getPointAt(_e),G=f.getTangentAt(_e),me=Me?B>.05?Fe.x<0?r:a:l:Fe.x<0?r:a;ie.obj.parent!==me&&me.add(ie.obj);let le=!Me&&Math.abs(Fe.x)<.98;ie.obj.visible=Ie>35&&!le&&Se,ie.obj.scale.setScalar(1.22*Math.max(.01,oe.trainCandy));let xe=me===l?Fe.y+.02+B*m[4].offsetY:Fe.y+.02;ie.obj.position.set(Fe.x,xe,Fe.z),ie.obj.rotation.set(0,Math.atan2(G.x,G.z),0)});let Ee=ae*5.2*Ae;J.forEach(ie=>ie.rotation.x=Ee),fe.forEach(ie=>{ie.position.y=.14+Math.sin(Ee)*.04,ie.position.z=.02+Math.cos(Ee)*.045});let He=Te&&Ie>90&&oe.aerial>.01;ee.forEach(ie=>{let _e=Xe((oe.aerial-ie.delay)/Math.max(.15,1-ie.delay),0,1),Fe=Bo(_e);ie.obj.visible=He&&_e>.02,ie.obj.visible&&(ie.obj.scale.setScalar(Math.max(.01,ie.scale*Fe)),ie.obj.position.set(ie.pos[0]+Math.sin(ae*.45+ie.phase)*.35,Ne(ie.pos[1]-1.4,ie.pos[1],Fe)+Math.sin(ae*ie.freq+ie.phase)*ie.amp+B*1.4,ie.pos[2]+Math.cos(ae*.38+ie.phase)*.25),ie.obj.rotation.y=ae*.18+ie.phase)});let Be=Math.max(.2,Ae);M.forEach(ie=>{ie.obj.rotation[ie.axis]+=Z*ie.speed*Be}),E.forEach((ie,_e)=>{ie.mat.opacity=oe.topper*ie.baseOp*(.85+Math.sin(ae*2.8+_e)*.15)});let ze=Te&&Ie>90&&oe.sky>.01;W.update(ze,oe.sky,ae,ye);let Ue=Xe(se*1.2,0,1);p.forEach(ie=>{ie.mat.emissiveIntensity=Ne(ie.day,ie.night,ye)*Math.max(.2,Ue)})}}}function Xp(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ku({radius:i,segs:e,baseY:t,heightFn:n,mistRgb:s,midRgb:o,peakRgb:r}){let a=[],l=[],h=[];for(let m=0;m<=e;m++){let v=m/e*Math.PI*2,g=n(v),p=Math.sin(v),M=-Math.cos(v),E=[];for(let y=0;y<=6;y++){let b=y/6,w=t+g*b,T=i+(1-b)*.5;E.push([p*T,w,M*T,b])}h.push(E)}let u=(m,v,g,p,M,E)=>{a.push(m[0],m[1],m[2],v[0],v[1],v[2],g[0],g[1],g[2]),l.push(p[0],p[1],p[2],M[0],M[1],M[2],E[0],E[1],E[2])},d=m=>{if(m<.5){let p=m/.5,M=p*p*(3-2*p);return[s[0]*(1-M)+o[0]*M,s[1]*(1-M)+o[1]*M,s[2]*(1-M)+o[2]*M]}let v=(m-.5)/.5,g=v*v*(3-2*v);return[o[0]*(1-g)+r[0]*g,o[1]*(1-g)+r[1]*g,o[2]*(1-g)+r[2]*g]};for(let m=0;m<e;m++)for(let v=0;v<6;v++){let g=h[m][v],p=h[m+1][v],M=h[m][v+1],E=h[m+1][v+1],y=d(g[3]),b=d(M[3]);u(g,E,M,y,b,b),u(g,p,E,y,y,b)}let f=new Ze;return f.setAttribute("position",new ot(a,3)),f.setAttribute("color",new ot(l,3)),f.computeVertexNormals(),f}function q_(){if(typeof document>"u")return null;let i=512,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n,s,45,n,s,240);o.addColorStop(0,"rgba(255, 232, 178, 0.55)"),o.addColorStop(.45,"rgba(246, 198, 128, 0.20)"),o.addColorStop(1,"rgba(240, 180, 110, 0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=t.createRadialGradient(n-20,s-16,12,n,s,108);r.addColorStop(0,"#fff9e6"),r.addColorStop(.7,"#fae0a8"),r.addColorStop(1,"#e6b872"),t.fillStyle=r,t.beginPath(),t.arc(n,s,105,0,Math.PI*2),t.fill();let a=new Kt(e);return a.colorSpace=xt,a}function j_(){if(typeof document>"u")return null;let i=512,e=160,t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d"),s=n.createLinearGradient(0,0,i,0);s.addColorStop(0,"rgba(220, 230, 224, 0.0)"),s.addColorStop(.28,"rgba(218, 228, 224, 0.45)"),s.addColorStop(.55,"rgba(232, 238, 234, 0.62)"),s.addColorStop(.82,"rgba(212, 224, 220, 0.36)"),s.addColorStop(1,"rgba(220, 230, 224, 0.0)"),n.fillStyle=s,n.beginPath(),n.ellipse(256,86,225,32,0,0,Math.PI*2),n.ellipse(185,70,125,24,-.05,0,Math.PI*2),n.ellipse(328,74,130,22,.05,0,Math.PI*2),n.fill();let o=new Kt(t);return o.colorSpace=xt,o}function K_(i,e){let t=u=>1-Math.abs(Math.sin(u)),n=u=>{let d=.68+.32*Math.min(1,Math.abs(Math.sin(u*1.5))*1.4);return(2.8+3.4*Math.pow(t(u*3+.65),1.6)+1.8*Math.pow(t(u*7-.9),1.8)+.85*Math.sin(u*13))*d},s=u=>2.1+2.2*Math.pow(t(u*4+1.8),1.7)+1.25*Math.pow(t(u*9+.3),1.9)+.45*Math.cos(u*15),o=u=>1.15+1.35*Math.pow(t(u*5-.5),1.8)+.65*Math.pow(t(u*11+1.2),1.9),r=[ku({radius:34.6,segs:180,baseY:-3.6,heightFn:n,mistRgb:[.68,.76,.74],midRgb:[.24,.37,.4],peakRgb:[.16,.27,.31]}),ku({radius:31.4,segs:168,baseY:-3.6,heightFn:s,mistRgb:[.6,.7,.67],midRgb:[.16,.3,.31],peakRgb:[.09,.19,.21]}),ku({radius:28.6,segs:144,baseY:-3.6,heightFn:o,mistRgb:[.54,.64,.61],midRgb:[.12,.23,.24],peakRgb:[.06,.13,.15]})],a=bn(r,!1);r.forEach(u=>u.dispose());let l={uOpacity:{value:0},uNight:{value:.65}},c=new gt({uniforms:l,side:ut,transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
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
    `}),h=new D(a,c);return h.name="inkwinter-shanshui-360",h.renderOrder=-6,e(h),i.add(h),{mtUniforms:l}}function Yp(i,e,t){let n=new Ce;n.name="inkwinter-sky-360",n.visible=!1,t(n),i.add(n);let s={uOpacity:{value:0},uNight:{value:.65},uTime:{value:0}},o=new gt({uniforms:s,side:kt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new D(new Je(42,44,28),o);r.name="inkwinter-sky-dome",r.renderOrder=-10,n.add(r);let a=260,l=new Float32Array(a*3),c=Xp(505111);for(let $=0;$<a;$++){let H=c()*Math.PI*2,X=.04+Math.pow(c(),.72)*.85,te=Math.sqrt(Math.max(.001,1-X*X)),q=38;l[$*3]=Math.sin(H)*te*q,l[$*3+1]=X*q,l[$*3+2]=-Math.cos(H)*te*q}let h=new Ze;h.setAttribute("position",new nt(l,3));let u=new Wt({color:16054527,map:e||null,size:.28,transparent:!0,opacity:0,blending:_t,depthWrite:!1,fog:!1}),d=new Ut(h,u);d.name="inkwinter-stars",d.renderOrder=-9,n.add(d);let f=q_(),m=j_(),v=new Et(1,1),g=null;if(f){g=new ht({map:f,transparent:!0,opacity:0,depthWrite:!1,side:ut,fog:!1});let $=new D(v,g),H=11.5*Math.PI/180;$.position.set(Math.sin(H)*35.8,4.35,-Math.cos(H)*35.8),$.lookAt(0,4.35,0),$.scale.set(4.8,4.8,1),$.renderOrder=-8,n.add($)}let p=[];if(m)for(let $=0;$<12;$++){let H=$/12*Math.PI*2,X=30.2+$%2*1.4,te=-1.65+$%3*.45,q=new ht({map:m,transparent:!0,opacity:0,depthWrite:!1,side:ut,fog:!1}),K=new D(v,q);K.position.set(Math.sin(H)*X,te,-Math.cos(H)*X),K.lookAt(0,te,0),K.scale.set(12.5,2.6,1),K.renderOrder=-5,n.add(K),p.push({mesh:K,mat:q,a0:H,r:X,y:te,speed:($%2===0?1:-1)*.006,phase:$*1.3})}let M=84,E=new Float32Array(M*3),y=new Float32Array(M),b=new Float32Array(M),w=Xp(505888);for(let $=0;$<M;$++){let H=w()*Math.PI*2,X=20+w()*16;E[$*3]=Math.sin(H)*X,y[$]=-1+w()*13,E[$*3+1]=y[$],E[$*3+2]=-Math.cos(H)*X,b[$]=.14+w()*.2}let T=new Ze;T.setAttribute("position",new nt(E,3));let S=new Wt({color:16754760,map:e||null,size:.65,transparent:!0,opacity:0,blending:_t,depthWrite:!1,fog:!1}),_=new Ut(T,S);_.name="inkwinter-distant-lanterns",_.renderOrder=-4,n.add(_);let x=72,P=new Float32Array(x*3),k=new Float32Array(x);for(let $=0;$<x;$++){let H=w()*Math.PI*2,X=10+w()*15;P[$*3]=Math.sin(H)*X,P[$*3+1]=w()*10,P[$*3+2]=-Math.cos(H)*X,k[$]=.22+w()*.28}let U=new Ze;U.setAttribute("position",new nt(P,3));let R=new Wt({color:14235708,map:e||null,size:.26,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),F=new Ut(U,R);F.name="inkwinter-plum-petals",F.renderOrder=-4,n.add(F);let V=K_(n,t);return{skyRoot:n,update($,H,X,te=.65){let q=$&&H>.01;if(n.visible=q,!q)return;let K=Math.max(0,Math.min(1,H)),he=Math.max(0,Math.min(1,te));s.uOpacity.value=K,s.uNight.value=he,s.uTime.value=X,V.mtUniforms.uOpacity.value=K,V.mtUniforms.uNight.value=he,u.opacity=K*(.28+.65*he),g&&(g.opacity=K*(.78+.22*he));for(let A=0;A<p.length;A++){let C=p[A];C.mat.opacity=K*(.4-.1*he);let O=C.a0+Math.sin(X*.1+C.phase)*.06+X*C.speed*.14;C.mesh.position.set(Math.sin(O)*C.r,C.y,-Math.cos(O)*C.r),C.mesh.lookAt(0,C.y,0)}let J=T.attributes.position;for(let A=0;A<M;A++){let C=(y[A]+X*b[A]+1)%13-1;J.setY(A,C)}J.needsUpdate=!0,S.opacity=K*(.48+.48*he);let fe=U.attributes.position;for(let A=0;A<x;A++){let C=10-(X*k[A]+A*.37)%10.5;fe.setY(A,C)}fe.needsUpdate=!0,F.rotation.y=X*.028,R.opacity=K*.72}}}function gi(i,e,t=.78,n=2.8){let s=new Set;i.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(s.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("LanternGlow")||a.includes("SkyLanternGlow")||a.includes("INK_Ribbon")){s.add(r.uuid);let l=a.includes("INK_Ribbon"),c=a.includes("LanternGlow")||a.includes("SkyLanternGlow");e.push({mat:r,day:l?.16:c?1.45:t,night:l?.34:c?3.2:n})}})}function ko(i){let e=Xe(i,0,1);return 1-Math.pow(1-e,3)}function Z_(i,e,t){let n=new Ce;n.name="inkwinter-pond-ripple",n.position.set(-3.05,.162,2.05),n.visible=!1,t(n);let s=[];for(let u of[.28,.5,.74,.94])for(let f=0;f<40;f++){let m=f/40*Math.PI*2,v=(f+1)/40*Math.PI*2;s.push(Math.cos(m)*u,0,Math.sin(m)*u*.62,Math.cos(v)*u,0,Math.sin(v)*u*.62)}let o=new Ze;o.setAttribute("position",new ot(s,3));let r=new Ct({color:13694188,transparent:!0,opacity:0,blending:_t,depthWrite:!1});n.add(new Ot(o,r));let a=new ht({color:16743994,transparent:!0,opacity:0,depthWrite:!1}),l=new ht({color:16765562,transparent:!0,opacity:0,depthWrite:!1}),c=[],h=[{rx:.72,rz:.44,speed:.48,phase:0,scale:1.05},{rx:.58,rz:.34,speed:-.42,phase:2.2,scale:.92},{rx:.8,rz:.48,speed:.36,phase:4.1,scale:.88}];for(let u of h){let d=new Ce,f=new D(new Je(.055,8,6),a);f.scale.set(.62,.12,2.2);let m=new D(new St(.052,.13,4),l);m.rotation.x=Math.PI*.5,m.scale.set(1,1,.15),m.position.z=-.14,d.add(f,m),d.scale.setScalar(u.scale),n.add(d),c.push({fish:d,tail:m,...u})}return i.add(n),{grp:n,ringMat:r,koiBodyMat:a,koiFinMat:l,koiList:c}}function $p(i){let{inkAssets:e,leftTerrain:t,rightTerrain:n,leftArch:s,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,trackCurve:f,EXPLODED_LAYERS:m,glowHaloMap:v,markIgnore:g}=i;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Lr(0)};let p=[],M=[],E=[],y=(L,se,Z,ae,ye,Ae,Ie=.36)=>{if(!v||!L)return;let B=new gn({map:v,color:Ae,transparent:!0,opacity:0,blending:_t,depthWrite:!1}),I=new Mn(B);I.position.set(se,Z,ae),I.scale.set(ye,ye,1),g(I),L.add(I),E.push({mat:B,baseOp:Ie})},b=We(e.treeInkwinter,"INK_TreePlaza_Left"),w=We(e.treeInkwinter,"INK_TreePlaza_Right");b&&(b.position.set(0,0,-.35),b.visible=!1,g(b),t.add(b)),w&&(w.position.set(0,0,-.35),w.visible=!1,g(w),n.add(w));let T=c?.treeSpinGroup||c?.treeWrap,S=We(e.treeInkwinter,"INK_TreeSpiral_Root",!1);S&&T&&(S.visible=!1,g(S),gi(S,p,1.15,2.8),T.add(S));let _=We(e.treeInkwinter,"INK_LanternTopper_Root",!1);if(_&&T){_.position.set(0,4.02,0),_.visible=!1,g(_),gi(_,p,1.45,3.3);let L=_.getObjectByName("INK_Top_Lantern"),se=_.getObjectByName("INK_CloudOrbit_0"),Z=_.getObjectByName("INK_CloudOrbit_1");L&&M.push({obj:L,axis:"y",speed:.45}),se&&M.push({obj:se,axis:"y",speed:-.68}),Z&&M.push({obj:Z,axis:"y",speed:.46}),y(_,0,.56,0,1.25,16755302,.3),T.add(_)}let x=Z_(t,v,g),P=[],k=h?.cottageNodes||[],U=["A","B","C","A"];k.forEach((L,se)=>{let Z=U[se%U.length],ae=We(e.cottageKit,`INK_Cottage_Wall_${Z}`);if(ae&&(ae.visible=!1,g(ae),gi(ae,p,1,2.9),L.root.add(ae),P.push({obj:ae,baseScale:1,delay:se*.06,mode:"scale"})),L.roofLocal){let ye=We(e.cottageKit,`INK_Cottage_Roof_${Z}`);if(ye){ye.visible=!1,g(ye),gi(ye,p,1,2.9);let Ae=ye.getObjectByName("INK_CotB_CloudVane");Ae&&M.push({obj:Ae,axis:"y",speed:.72}),L.roofLocal.add(ye),P.push({obj:ye,baseScale:1,delay:.05+se*.06,mode:"scale"})}}});let R=We(e.carouselWindmill,"INK_Carousel_Kit");if(R&&d?.root){R.visible=!1,g(R);let L=R.getObjectByName("INK_Carousel_RingGear");L&&M.push({obj:L,axis:"y",speed:.24}),d.root.add(R),P.push({obj:R,baseScale:1,delay:.06,mode:"scaleY"})}let F=We(e.carouselWindmill,"INK_Carousel_Canopy",!1);if(F&&(d?.deck||d?.root)){F.visible=!1,g(F),gi(F,p,1.15,3);let L=F.getObjectByName("INK_Carousel_Crown");L&&M.push({obj:L,axis:"y",speed:.55}),(d.deck||d.root).add(F),P.push({obj:F,baseScale:1,delay:.1,mode:"scaleY"})}let V=We(e.carouselWindmill,"INK_Crane_Root",!1),$=null,H=null;V&&(V.position.set(-4.8,.02,-2.3),V.rotation.y=.72,V.scale.setScalar(1.36),V.visible=!1,g(V),$=V.getObjectByName("INK_Crane_WingL"),H=V.getObjectByName("INK_Crane_WingR"),s.add(V),P.push({obj:V,baseScale:1.36,delay:.14,mode:"scale"}));let X=We(e.carouselWindmill,"INK_Windmill_Root",!1),te=null;X&&(X.position.set(6.55,.02,-3.95),X.rotation.y=-.65,X.scale.setScalar(.76),X.visible=!1,g(X),gi(X,p,.9,2.7),te=X.getObjectByName("INK_Windmill_Rotor"),o.add(X));let q=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([L,se],Z)=>{let ae=We(e.carouselWindmill,"INK_Market_LanternPole",!1);ae&&(ae.position.set(L,0,se),ae.rotation.y=L<0?.32:Math.PI-.32,ae.visible=!1,g(ae),gi(ae,p,1.35,3.2),u.marketRoot.add(ae),q.push({obj:ae,delay:Z*.06}))});let K=new Ce;K.visible=!1;let he=We(e.train,"INK_Train_Engine",!1),J=[],fe=[];if(he){K.add(he),gi(he,p,.9,2.8);for(let Z=0;Z<6;Z++){let ae=he.getObjectByName(`INK_Train_Wheel_${Z}`);ae&&J.push(ae)}let L=he.getObjectByName("INK_Train_Rod_L"),se=he.getObjectByName("INK_Train_Rod_R");L&&fe.push(L),se&&fe.push(se)}let A=new Ce;A.visible=!1;let C=We(e.train,"INK_Train_Tender",!1);C&&(A.add(C),gi(C,p,1.3,3.1));let O=["INK_Train_Coach_0","INK_Train_Coach_1"].map(L=>{let se=new Ce;se.visible=!1;let Z=We(e.train,L,!1);return Z&&(se.add(Z),gi(Z,p,.9,2.7)),se}),Y=[{obj:K,offset:0},{obj:A,offset:.96},{obj:O[0],offset:2.02},{obj:O[1],offset:3.3}];Y.forEach(L=>{g(L.obj),a.add(L.obj)});let j=f.getLength(),ue=[{name:"INK_SkyLantern_0",pos:[-4.9,5.2,-3.6],scale:.72,delay:0,amp:.24,freq:.82,phase:.6},{name:"INK_SkyLantern_1",pos:[-2.6,5.9,-4.1],scale:.8,delay:.14,amp:.22,freq:.9,phase:2.4},{name:"INK_SkyLantern_2",pos:[4,5.8,-3.4],scale:.68,delay:.24,amp:.2,freq:.78,phase:4.1}],ee=[];ue.forEach(L=>{let se=We(e.carouselWindmill,L.name,!1);se&&(se.position.set(L.pos[0],L.pos[1],L.pos[2]),se.scale.setScalar(L.scale),se.visible=!1,g(se),gi(se,p,1.45,3.2),y(se,0,.28,0,1.35,16755285,.34),l.add(se),ee.push({obj:se,...L}))});let W=Yp(l,v,g);return{available:!0,setPrewarmVisible(L){b&&(b.visible=L),w&&(w.visible=L),S&&(S.visible=L),_&&(_.visible=L),x.grp.visible=L,P.forEach(se=>se.obj.visible=L),q.forEach(se=>se.obj.visible=L),X&&(X.visible=L),Y.forEach(se=>se.obj.visible=L),ee.forEach(se=>se.obj.visible=L),W.skyRoot.visible=L},update(L){let{progress:se,dt:Z,elapsed:ae,nightFactor:ye,speedFactor:Ae,openAngleDeg:Ie,explodedAmt:B,trainProgress:I,windmillAngle:ne}=L,oe=Lr(se),Me=Ie>=166,Q=Ie>20,Te=se>.002,re=ko(oe.core),pe=Te&&Q&&oe.core>.01;if(b&&(b.visible=pe,b.scale.set(Ne(.92,1,re),Math.max(.01,re),Ne(.92,1,re))),w&&(w.visible=pe,w.scale.set(Ne(.92,1,re),Math.max(.01,re),Ne(.92,1,re))),S&&(S.visible=pe,S.scale.set(Ne(.86,1,re),Math.max(.01,re),Ne(.86,1,re))),_){let ie=ko(oe.topper);_.visible=Te&&Q&&oe.topper>.01,_.scale.setScalar(Math.max(.01,ie*1.06)),_.position.y=Ne(3.75,4.02,ie)}if(x.grp.visible=Te&&Q&&oe.pond>.01,x.grp.visible){let ie=.84+Math.sin(ae*1.8)*.16;x.ringMat.opacity=oe.pond*.72*ie,x.koiBodyMat.opacity=oe.pond*.88,x.koiFinMat.opacity=oe.pond*.82;for(let _e of x.koiList){let Fe=ae*_e.speed+_e.phase,G=Math.cos(Fe)*_e.rx,me=Math.sin(Fe)*_e.rz,le=-Math.sin(Fe)*_e.rx*_e.speed,xe=Math.cos(Fe)*_e.rz*_e.speed;_e.fish.position.set(G,.004,me),_e.fish.rotation.y=Math.atan2(le,xe),_e.tail.rotation.y=Math.sin(ae*6.5+_e.phase)*.28}}if(P.forEach(ie=>{let _e=Xe((oe.buildings-ie.delay)/Math.max(.08,1-ie.delay),0,1),Fe=ko(_e);ie.obj.visible=Te&&Q&&_e>.01,ie.obj.visible&&(ie.mode==="scaleY"?ie.obj.scale.set(ie.baseScale,Math.max(.01,ie.baseScale*Fe),ie.baseScale):ie.obj.scale.setScalar(Math.max(.01,ie.baseScale*Fe)))}),V?.visible){let ie=Math.sin(ae*1.9)*.14;$&&($.rotation.z=ie),H&&(H.rotation.z=-ie)}if(q.forEach(ie=>{let _e=Xe((oe.market-ie.delay)/Math.max(.1,1-ie.delay),0,1),Fe=ko(_e);ie.obj.visible=Te&&Q&&_e>.02,ie.obj.visible&&ie.obj.scale.set(1,Math.max(.01,Fe),1)}),X){let ie=Xe((oe.buildings-.12)/.88,0,1);X.visible=Te&&Q&&ie>.02,X.scale.setScalar(.76*Math.max(.01,ko(ie))),te&&(te.rotation.z=-ne)}let Se=Te&&oe.trainInk>.015;Y.forEach(ie=>{let _e=((I-ie.offset/j)%1+1)%1,Fe=f.getPointAt(_e),G=f.getTangentAt(_e),me=Me?B>.05?Fe.x<0?r:a:l:Fe.x<0?r:a;ie.obj.parent!==me&&me.add(ie.obj);let le=!Me&&Math.abs(Fe.x)<.98;ie.obj.visible=Ie>35&&!le&&Se,ie.obj.scale.setScalar(1.22*Math.max(.01,oe.trainInk));let xe=me===l?Fe.y+.02+B*m[4].offsetY:Fe.y+.02;ie.obj.position.set(Fe.x,xe,Fe.z),ie.obj.rotation.set(0,Math.atan2(G.x,G.z),0)});let Ee=ae*5.2*Ae;J.forEach(ie=>ie.rotation.x=Ee),fe.forEach(ie=>{ie.position.y=.14+Math.sin(Ee)*.04,ie.position.z=.02+Math.cos(Ee)*.045});let He=Te&&Ie>90&&oe.aerial>.01;ee.forEach(ie=>{let _e=Xe((oe.aerial-ie.delay)/Math.max(.15,1-ie.delay),0,1),Fe=ko(_e);ie.obj.visible=He&&_e>.02,ie.obj.visible&&(ie.obj.scale.setScalar(Math.max(.01,ie.scale*Fe)),ie.obj.position.set(ie.pos[0]+Math.sin(ae*.4+ie.phase)*.32,Ne(ie.pos[1]-1.5,ie.pos[1],Fe)+Math.sin(ae*ie.freq+ie.phase)*ie.amp+B*1.4,ie.pos[2]+Math.cos(ae*.35+ie.phase)*.24),ie.obj.rotation.y=ae*.14+ie.phase)});let Be=Math.max(.2,Ae);M.forEach(ie=>{ie.obj.rotation[ie.axis]+=Z*ie.speed*Be}),E.forEach((ie,_e)=>{ie.mat.opacity=oe.topper*ie.baseOp*(.84+Math.sin(ae*2.5+_e*1.4)*.16)});let ze=Te&&Ie>90&&oe.sky>.01;W.update(ze,oe.sky,ae,ye);let Ue=Xe(se*1.2,0,1);p.forEach(ie=>{ie.mat.emissiveIntensity=Ne(ie.day,ie.night,ye)*Math.max(.2,Ue)})}}}function wl(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function J_(i,e,t){let n=i.index?i.toNonIndexed():i.clone();n.applyMatrix4(e),n.attributes.normal||n.computeVertexNormals();let s=n.attributes.position.count,o=new Float32Array(s*3);for(let r=0;r<s;r++)o[r*3]=t[0],o[r*3+1]=t[1],o[r*3+2]=t[2];for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);return n.setAttribute("color",new nt(o,3)),n}function yi(i,e,t,n){let s=new Ze,o=new Float32Array([i[0],i[1],i[2],e[0],e[1],e[2],t[0],t[1],t[2]]);s.setAttribute("position",new nt(o,3)),s.computeVertexNormals();let r=new Float32Array([n[0],n[1],n[2],n[0],n[1],n[2],n[0],n[1],n[2]]);return s.setAttribute("color",new nt(r,3)),s}function bl(i,e,t,n,s){let o=new Ze,r=new Float32Array([i[0],i[1],i[2],e[0],e[1],e[2],t[0],t[1],t[2],i[0],i[1],i[2],t[0],t[1],t[2],n[0],n[1],n[2]]);o.setAttribute("position",new nt(r,3)),o.computeVertexNormals();let a=new Float32Array(18);for(let l=0;l<6;l++)a[l*3]=s[0],a[l*3+1]=s[1],a[l*3+2]=s[2];return o.setAttribute("color",new nt(a,3)),o}function Q_(){if(typeof document>"u")return null;let i=512,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n-10,s,35,n,s,245);o.addColorStop(0,"rgba(255,244,200,0.48)"),o.addColorStop(.45,"rgba(255,228,162,0.16)"),o.addColorStop(1,"rgba(255,220,150,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=document.createElement("canvas");r.width=r.height=i;let a=r.getContext("2d"),l=a.createLinearGradient(n-120,s-120,n+110,s+120);l.addColorStop(0,"#fff9e2"),l.addColorStop(.55,"#fce4a6"),l.addColorStop(1,"#edd086"),a.fillStyle=l,a.beginPath(),a.arc(n,s,134,0,Math.PI*2),a.fill(),a.globalCompositeOperation="destination-out",a.beginPath(),a.arc(n+58,s-34,118,0,Math.PI*2),a.fill(),t.save(),t.shadowColor="rgba(18, 28, 48, 0.42)",t.shadowBlur=14,t.shadowOffsetX=6,t.shadowOffsetY=9,t.drawImage(r,0,0),t.restore();let c=new Kt(e);return c.colorSpace=xt,c.anisotropy=4,c}function qp(i=0){if(typeof document>"u")return null;let e=512,t=256,n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d"),o=(l,c,h)=>{s.beginPath();let u=c+52*h,d=i===0?[[-145,24,46],[-82,-2,62],[6,-24,78],[92,2,58],[150,26,42]]:[[-130,26,44],[-54,-14,68],[38,-8,64],[118,22,46]];s.moveTo(l+d[0][0]-d[0][2]*.78,u);for(let[m,v,g]of d)s.arc(l+m*h,c+v*h,g*h,Math.PI,0,!1);let f=d[d.length-1];s.lineTo(l+f[0]*h+f[2]*h*.85,u),s.closePath()};s.save(),s.shadowColor="rgba(10, 20, 38, 0.40)",s.shadowBlur=16,s.shadowOffsetX=4,s.shadowOffsetY=12,o(e*.5+14,t*.54-6,.96),s.fillStyle="#c8d2de",s.fill(),s.restore(),s.save(),s.shadowColor="rgba(14, 24, 42, 0.32)",s.shadowBlur=10,s.shadowOffsetX=2,s.shadowOffsetY=8,o(e*.5-6,t*.56,.92);let r=s.createLinearGradient(0,t*.25,0,t*.82);r.addColorStop(0,"#f5f6f7"),r.addColorStop(.7,"#ebe7de"),r.addColorStop(1,"#dfcfb8"),s.fillStyle=r,s.fill(),s.restore();let a=new Kt(n);return a.colorSpace=xt,a.anisotropy=4,a}function eE(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5;t.save(),t.translate(n,s),t.strokeStyle="#f5f7fb",t.fillStyle="#f5f7fb",t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(10, 20, 40, 0.45)",t.shadowBlur=8,t.shadowOffsetX=3,t.shadowOffsetY=5,t.lineWidth=6.5,t.beginPath();for(let r=0;r<6;r++){let a=r/6*Math.PI*2,l=Math.cos(a)*24,c=Math.sin(a)*24;r===0?t.moveTo(l,c):t.lineTo(l,c)}t.closePath(),t.stroke();for(let r=0;r<6;r++){t.save(),t.rotate(r/6*Math.PI*2),t.lineWidth=7.5,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-104),t.stroke(),t.lineWidth=6;for(let[a,l]of[[-46,26],[-74,22]])t.beginPath(),t.moveTo(-l*.72,a-l*.68),t.lineTo(0,a),t.lineTo(l*.72,a-l*.68),t.stroke();t.beginPath(),t.moveTo(0,-114),t.lineTo(7,-102),t.lineTo(0,-90),t.lineTo(-7,-102),t.closePath(),t.fill(),t.restore()}t.restore();let o=new Kt(e);return o.colorSpace=xt,o.anisotropy=4,o}function tE(){if(typeof document>"u")return null;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=i*.5,o=t.createRadialGradient(n,s,8,n,s,118);o.addColorStop(0,"rgba(255,228,150,0.42)"),o.addColorStop(1,"rgba(255,210,120,0.0)"),t.fillStyle=o,t.fillRect(0,0,i,i);let r=92,a=38,l=[];for(let h=0;h<10;h++){let u=h*Math.PI/5-Math.PI*.5,d=h%2===0?r:a;l.push([n+Math.cos(u)*d,s+Math.sin(u)*d])}for(let h=0;h<10;h++){let u=l[h],d=l[(h+1)%10];t.beginPath(),t.moveTo(n,s),t.lineTo(u[0],u[1]),t.lineTo(d[0],d[1]),t.closePath(),t.fillStyle=h%2===0?"#fde39b":"#d2a24c",t.fill()}let c=new Kt(e);return c.colorSpace=xt,c}function nE(){if(typeof document>"u")return null;let i=64,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i*.5,s=t.createRadialGradient(n,n,0,n,n,n*.85);s.addColorStop(0,"rgba(255,254,248,1.0)"),s.addColorStop(.45,"rgba(248,250,255,0.88)"),s.addColorStop(.75,"rgba(230,238,250,0.20)"),s.addColorStop(1,"rgba(230,238,250,0.0)"),t.fillStyle=s,t.fillRect(0,0,i,i);let o=new Kt(e);return o.colorSpace=xt,o}function iE(i,e){let t=wl(20261225),n=[],s=[],o=[],r=-12.4,a=_=>_*Math.PI/180,l=(_,x,P,k,U=0)=>{let R=Math.sin(_),F=Math.cos(_);return[R*(x-U)+F*P,k,-F*(x-U)+R*P]},c=(_,x,P,k,U=.44,R=1.15)=>{let F=r,V=l(_,x,0,P,R),$=l(_,x,-k,F,0),H=l(_,x,k,F,0),X=l(_,x,0,F,R*.45),te=[.64,.75,.85],q=[.46,.59,.72];n.push(yi($,X,V,te)),n.push(yi(X,H,V,q));let K=P-(P- -6.8)*U,he=(P-K)/(P-F),J=k*he,fe=l(_,x,0,P+.03,R+.16),A=l(_,x,-J,K,.14),C=l(_,x,J,K,.14),O=l(_,x,0,K-.72,R*.78+.18),Y=l(_,x,-J*.46,K+.42,R*.44+.17),j=l(_,x,J*.46,K+.38,R*.44+.17),ue=[.95,.96,.98],ee=[.83,.88,.93];n.push(yi(A,Y,fe,ue)),n.push(yi(Y,O,fe,ue)),n.push(yi(O,j,fe,ee)),n.push(yi(j,C,fe,ee))},h=(_,x,P,k,U,R=!1)=>{let F=R?[.93,.95,.97]:[.27,.47,.45],V=R?[.79,.85,.9]:[.16,.32,.34],$=[.95,.96,.98],H=[.84,.89,.93],X=[{y0:0,y1:.44,w:U},{y0:.28,y1:.74,w:U*.76},{y0:.56,y1:1,w:U*.52}];for(let te of X){let q=P+te.y0*k,K=P+te.y1*k,he=te.w*.28,J=l(_,x,0,K,he),fe=l(_,x,-te.w,q,0),A=l(_,x,te.w,q,0),C=l(_,x,0,q-.08,he);if(n.push(yi(fe,C,J,F)),n.push(yi(C,A,J,V)),!R){let O=K-(K-q)*.38,Y=te.w*.38,j=l(_,x,0,K+.02,he+.08),ue=l(_,x,-Y,O,.06),ee=l(_,x,Y,O,.06),W=l(_,x,0,O-.06,he+.09);n.push(yi(ue,W,j,$)),n.push(yi(W,ee,j,H))}}},u=(_,x,P,k=1)=>{let U=1.85*k,R=1.25*k,F=1.05*k,V=new it(1,1,1),$=new at,H=new sn,X=new z,te=new z,q=(Y,j,ue,ee,W,L,se,Z,ae,ye=0)=>{let Ae=l(_,x,ue,ee,W);X.set(Ae[0],Ae[1],Ae[2]),H.setFromEuler(new Rn(0,-_,ye,"YXZ")),te.set(L,se,Z),$.compose(X,H,te),Y.push(J_(j,$,ae))};q(n,V,0,P+R*.5,.25,U,R,F,[.46,.31,.22]);let K=.85*k,he=l(_,x,0,P+R+K,.25+F*.55),J=l(_,x,-U*.64,P+R-.06,.25+F*.55),fe=l(_,x,U*.64,P+R-.06,.25+F*.55);n.push(yi(J,fe,he,[.44,.29,.2]));let A=l(_,x,0,P+R+K+.22*k,.25+F*.62),C=l(_,x,-U*.68,P+R+.14*k,.25+F*.62),O=l(_,x,U*.68,P+R+.14*k,.25+F*.62);n.push(bl(J,he,A,C,[.95,.96,.98])),n.push(bl(he,fe,O,A,[.85,.89,.94])),q(n,V,-U*.28,P+R+K*.72,.22,.22*k,.62*k,.22*k,[.56,.43,.36]);for(let Y of[-.52*k,0,.52*k])q(s,V,Y,P+R*.46,.25+F*.52,.26*k,.32*k,.08,[1,.84,.52]);q(s,V,0,P+R+K*.34,.25+F*.56,.22*k,.24*k,.08,[1,.87,.58]),V.dispose()},d=(_,x,P,k,U)=>{for(let V=0;V<144;V++){let $=V/144*Math.PI*2,H=(V+1)/144*Math.PI*2,X=x+P($),te=x+P(H),q=l($,_,0,X,0),K=l(H,_,0,te,0),he=l($,_,0,X-1.35,0),J=l(H,_,0,te-1.35,0),fe=l($,_,0,-24,0),A=l(H,_,0,-24,0);o.push(bl(he,J,K,q,k)),o.push(bl(fe,A,J,he,U))}},f=[{a:a(-36),y:2.05,w:12.2,sf:.46},{a:a(-22),y:.05,w:10.4,sf:.4},{a:a(-9),y:-1.65,w:9.8,sf:.34},{a:a(6),y:-1.75,w:10.2,sf:.34},{a:a(21),y:0,w:10.4,sf:.4},{a:a(35),y:2,w:12.2,sf:.46},{a:a(56),y:1.05,w:11.4,sf:.42},{a:a(76),y:2.1,w:12,sf:.46},{a:a(96),y:.05,w:10.6,sf:.38},{a:a(118),y:1.75,w:11.8,sf:.44},{a:a(140),y:-.15,w:10.4,sf:.38},{a:a(162),y:1.95,w:12,sf:.46},{a:a(182),y:-.25,w:10.6,sf:.36},{a:a(-156),y:1.85,w:11.8,sf:.45},{a:a(-134),y:-.05,w:10.6,sf:.38},{a:a(-110),y:2.05,w:12,sf:.46},{a:a(-88),y:.05,w:10.6,sf:.38},{a:a(-66),y:1.65,w:11.6,sf:.44},{a:a(-50),y:.15,w:10,sf:.4}];for(let _=0;_<f.length;_++){let x=f[_];c(x.a,33.2+_%2*.55,x.y,x.w,x.sf,1.45)}let m=_=>Math.sin(_*4+.5)*.52+Math.cos(_*7-.8)*.28;d(30.2,-4.65,m,[.85,.9,.95],[.68,.76,.84]);let v=[{a:a(-31.5),s:.96},{a:a(28.5),s:.86},{a:a(33.5),s:1},{a:a(72),s:.94},{a:a(108),s:.9},{a:a(148),s:.96},{a:a(-164),s:.92},{a:a(-126),s:.96},{a:a(-82),s:.92}];for(let _ of v){let x=-4.65+m(_.a)-.15;u(_.a,29.85,x,_.s)}let g=78;for(let _=0;_<g;_++){let x=_/g*Math.PI*2+(t()-.5)*.04,P=!1;for(let $ of v)if(Math.abs(Math.atan2(Math.sin(x-$.a),Math.cos(x-$.a)))<a(3.6)){P=!0;break}if(P)continue;let k=-4.65+m(x)-.28,U=Math.atan2(Math.sin(x),Math.cos(x)),F=Math.abs(U)<a(14)?1.85+t()*.85:2.25+t()*1.45,V=F*(.36+t()*.08);h(x,29.6+(t()-.5)*.5,k,F,V,t()>.72)}let p=_=>Math.cos(_*5-.4)*.46+Math.sin(_*9+1.1)*.22;d(27.6,-6.15,p,[.91,.93,.96],[.76,.81,.87]);let M=[{a:a(-43.5),h:3.6,white:!1},{a:a(-40.5),h:3.1,white:!1},{a:a(-37.8),h:2.5,white:!0},{a:a(-35.2),h:2.9,white:!1},{a:a(36.2),h:2.8,white:!1},{a:a(39),h:3.3,white:!1},{a:a(41.8),h:2.7,white:!0},{a:a(44.6),h:3.5,white:!1}];for(let _=56;_<312;_+=12){let x=a(_);t()>.68||M.push({a:x,h:2.4+t()*1.35,white:t()>.72})}for(let _ of M){let x=-6.15+p(_.a)-.25;h(_.a,27.35,x,_.h,_.h*.37,_.white)}let E={uOpacity:{value:1},uNight:{value:1}},y=new gt({uniforms:E,transparent:!0,depthWrite:!0,fog:!1,vertexColors:!0,vertexShader:`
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
    `}),b=new D(bn(n,!1),y);b.name="papercraft-alps-and-pines",b.renderOrder=-6,n.forEach(_=>_.dispose());let w=new D(bn(o,!1),y);w.name="papercraft-snow-ribbons",w.renderOrder=-5,o.forEach(_=>_.dispose());let T=new ht({color:16767358,transparent:!0,opacity:1,fog:!1,toneMapped:!1}),S=new D(bn(s,!1),T);return S.name="papercraft-chalet-windows",S.renderOrder=-4,s.forEach(_=>_.dispose()),e(b),e(w),e(S),i.add(b,w,S),{paperUniforms:E,winMat:T}}function jp(i,e,t){let n=new Ce;n.name="papercraft-sky-360",n.visible=!0,t(n),i.add(n);let s={uOpacity:{value:1},uNight:{value:1},uTime:{value:0}},o=new gt({uniforms:s,side:kt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new D(new Je(42,48,32),o);r.name="papercraft-sky-dome",r.renderOrder=-10,n.add(r);let a=nE(),l=520,c=new Float32Array(l*3),h=wl(202601);for(let R=0;R<l;R++){let F=h()*Math.PI*2,V=-.06+Math.pow(h(),.75)*1.02,$=Math.sqrt(Math.max(1e-4,1-V*V)),H=39;c[R*3]=Math.sin(F)*$*H,c[R*3+1]=V*H,c[R*3+2]=-Math.cos(F)*$*H}let u=new Ze;u.setAttribute("position",new nt(c,3));let d=new Wt({color:16251391,map:a,size:.26,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}),f=new Ut(u,d);f.name="papercraft-sky-dots",f.renderOrder=-9,n.add(f);let m=R=>R*Math.PI/180,v=Q_(),g=qp(0),p=qp(1),M=eE(),E=tE(),y=new Et(1,1),b=[],w=(R,F,V,$,H,X,te,q={})=>{if(!R)return null;let K=new ht({map:R,transparent:!0,opacity:te,depthWrite:!1,side:ut,fog:!1}),he=new D(y,K);he.position.set(Math.sin(F)*V,$,-Math.cos(F)*V),he.lookAt(0,$,0),he.scale.set(H,X,1),he.renderOrder=q.renderOrder??-8,n.add(he);let J={mesh:he,mat:K,baseOp:te,a0:F,r:V,y:$,isMoon:!!q.isMoon,isStar:!!q.isStar,spin:q.spin||0,drift:q.drift||0,bobAmp:q.bobAmp||0,phase:q.phase||F*2.1};return b.push(J),J};w(v,m(-11.5),35.8,1.95,5.2,5.2,.98,{isMoon:!0,renderOrder:-8});let T=null;if(e){T=new gn({map:e,color:16772288,transparent:!0,opacity:.26,blending:_t,depthWrite:!1,fog:!1});let R=new Mn(T);R.position.set(Math.sin(m(-11.5))*36.2,1.95,-Math.cos(m(-11.5))*36.2),R.scale.set(7.2,7.2,1),R.renderOrder=-9,n.add(R)}let S=[{a:m(-22.5),y:2.35,w:6.4,h:3.2,v:0},{a:m(12.5),y:1.05,w:5.2,h:2.6,v:1},{a:m(24.5),y:2.45,w:6.8,h:3.4,v:0},{a:m(50),y:1.65,w:5.8,h:2.9,v:1},{a:m(76),y:2.55,w:6.6,h:3.3,v:0},{a:m(104),y:1.25,w:5.4,h:2.7,v:1},{a:m(132),y:2.35,w:6.4,h:3.2,v:0},{a:m(160),y:1.45,w:5.6,h:2.8,v:1},{a:m(-172),y:2.45,w:6.6,h:3.3,v:0},{a:m(-144),y:1.35,w:5.4,h:2.7,v:1},{a:m(-116),y:2.5,w:6.4,h:3.2,v:0},{a:m(-88),y:1.4,w:5.6,h:2.8,v:1},{a:m(-60),y:2.3,w:6.2,h:3.1,v:0},{a:m(-40),y:1.15,w:4.8,h:2.4,v:1}];for(let R=0;R<S.length;R++){let F=S[R];w(F.v===0?g:p,F.a,35+R%3*.45,F.y,F.w,F.h,.96,{drift:.0022*(R%2===0?1:-1),bobAmp:.09,phase:R*1.3,renderOrder:-8})}let _=[{a:m(-29.5),y:3.1,s:1.55},{a:m(-19.5),y:.75,s:1.1},{a:m(7),y:2.75,s:1.85},{a:m(21.5),y:.78,s:1.05},{a:m(38),y:2.7,s:1.5}],x=wl(202699);for(let R=52;R<322;R+=14)_.push({a:m(R+(x()-.5)*6),y:.65+x()*2.85,s:1.05+x()*.85});for(let R=0;R<_.length;R++){let F=_[R];w(M,F.a,34.6,F.y,F.s,F.s,.92,{spin:(R%2===0?1:-1)*.06,bobAmp:.08,phase:R*.9,renderOrder:-7})}let P=[{a:m(-38),y:1.9,s:.86},{a:m(-17.5),y:2.4,s:.82},{a:m(-7.5),y:2.18,s:.88},{a:m(16.5),y:2.42,s:.84},{a:m(32.5),y:1.85,s:.78}],k=wl(202677);for(let R=48;R<320;R+=13)P.push({a:m(R+(k()-.5)*5),y:1.15+k()*2.35,s:.68+k()*.34});for(let R=0;R<P.length;R++){let F=P[R];w(E,F.a,35.4,F.y,F.s,F.s,.94,{isStar:!0,bobAmp:.06,phase:R*1.7,renderOrder:-7})}let U=iE(n,t);return{skyRoot:n,update(R,F,V,$=1){let H=R&&F>.01;if(n.visible=H,!H)return;let X=Math.max(0,Math.min(1,F)),te=Math.max(0,Math.min(1,$));s.uOpacity.value=X,s.uNight.value=te,s.uTime.value=V,U.paperUniforms.uOpacity.value=X,U.paperUniforms.uNight.value=te,U.winMat.opacity=X*(.35+.65*te)*(.94+Math.sin(V*1.8)*.06),d.opacity=X*Math.max(0,(te-.25)/.75)*.82,T&&(T.opacity=X*(.08+.22*te));for(let q=0;q<b.length;q++){let K=b[q],he=K.baseOp*X;(K.isMoon||K.isStar)&&(he*=.28+.72*te),K.mat.opacity=he;let J=K.a0+Math.sin(V*.16+K.phase)*K.drift*8,fe=K.y+Math.sin(V*.45+K.phase)*K.bobAmp;K.mesh.position.set(Math.sin(J)*K.r,fe,-Math.cos(J)*K.r),K.mesh.lookAt(0,fe,0),K.spin!==0&&(K.mesh.rotation.z+=V*K.spin)}}}}var KM=Ho-.34,ZM=fi*.5-.34;function Kp(i,e,t,n=null,s=null,o=null,r=null,a=null){let l=i.materials,c=fl(20261225),h=new Ce;h.name="left-page-content";let u=new Ce;u.name="right-page-content";let d=new Ce;d.name="spine-vfold-content",d.position.set(0,-Wi,0),t.leftPageSurface.add(h),t.rightPageSurface.add(u),t.spineCenterGroup.add(d);let f=new Ce,m=new Ce,v=new Ce;h.add(f,m,v);let g=new Ce,p=new Ce,M=new Ce;u.add(g,p,M);let E=new Ce;d.add(E);let y=new Ce;y.name="layer-fx";let b=(B,I,ne="solid",oe=[],Me=.05)=>(B.name=I,B.userData.clipEntity=I,B.userData.clipCategory=ne,B.userData.clipAllowWith=oe,B.userData.clipShrink=Me,B),w=B=>(B.userData.clipIgnore=!0,B),T=[],S=(B,I)=>{B.traverse(ne=>{ne.isMesh&&(ne.userData.landmarkId=I,T.push(ne))})},_=[],x=[],P=[],k=[],U=new On([new z(-5.85,.08,1.9),new z(-5.15,.08,4.08),new z(-2.5,.08,4.28),new z(0,.08,4.28),new z(2.5,.08,4.28),new z(5.15,.08,4.08),new z(5.85,.08,1.9),new z(5.75,.08,.25),new z(4.25,.08,-.95),new z(2.72,.08,-2.25),new z(0,.08,-2.75),new z(-2.72,.08,-2.25),new z(-4.25,.08,-.95),new z(-5.75,.08,.25)],!0,"catmullrom",.45);sE(f,g,l,U),oE(f,g,l,c),n&&n.pond&&n.props?Mp(f,l,n,e,_,P,S,b):rE(f,l,e,_,P,S,b);let R=n&&n.cottage?bp(m,p,l,n,e,_,P,k,S,b,w):ip(m,p,l,e,_,P,k,S,b,w),F=n&&n.market?wp(p,l,n,e,_,P,S,b,w):sp(p,l,e,_,P,S,b,w),V=n&&n.carouselWindmill?Tp(m,l,n,e,S,b,w):op(m,l,e,S,b,w),$=rp(p,l,e,S,b,w);aE(m,p,l,e,c,b,w),Np(f,g,m,p,l,_,w);let H=ap(E,f,g,l,i.glowHaloMap,e,_,x,P,S,b,w),X=We(o?.treeCelestial,"ZOD_TreeGarlands_Root",!0),te=X?.getObjectByName("ZOD_Garlands_Waist")||null;if(X&&H?.treeSpinGroup){w(X);let B=new Set;X.traverse(I=>{if(!I.isMesh||!I.material)return;(I.material.name||"").includes("Bulb")&&!B.has(I.material.uuid)&&(B.add(I.material.uuid),x.push({mat:I.material,phase:.7}))}),H.treeSpinGroup.add(X)}let q=n&&n.train?Sp(y,v,M,l,n,e,U,_,P,S,b,w,an):lp(y,v,M,l,e,U,P,S,b,w,an),K=n&&n.pond?Rp(v,n,S,b):lE(v,l,S,b),he=cE(y,l,k,q.chimneyAnchor,w),J=hE(y,l,w),fe=uE(y,c,i.softDotMap,w);ps(f),ps(g),ps(m),ps(p),$?.root&&ps($.root,new Set($.root.children.filter(B=>B.type==="Group")));let A=Op({spAssets:s,leftTerrain:f,rightTerrain:g,leftArch:m,rightArch:p,leftKinetic:v,rightKinetic:M,fxRoot:y,treeResult:H,cottagesResult:R,marketResult:F,carouselResult:V,windmillResult:$,paperTrainResult:q,trackCurve:U,EXPLODED_LAYERS:an,emissiveWindows:_,localLights:P,glowHaloMap:i.glowHaloMap,markEntity:b,markIgnore:w}),C=Fp({zodAssets:o,leftTerrain:f,rightTerrain:g,leftArch:m,rightArch:p,leftKinetic:v,rightKinetic:M,fxRoot:y,treeResult:H,cottagesResult:R,marketResult:F,carouselResult:V,windmillResult:$,trackCurve:U,EXPLODED_LAYERS:an,glowHaloMap:i.glowHaloMap,bookCoverMat:null,markIgnore:w}),O=Wp({cndAssets:r,leftTerrain:f,rightTerrain:g,leftArch:m,rightArch:p,leftKinetic:v,rightKinetic:M,fxRoot:y,treeResult:H,cottagesResult:R,marketResult:F,carouselResult:V,trackCurve:U,EXPLODED_LAYERS:an,glowHaloMap:i.glowHaloMap,markIgnore:w}),Y=$p({inkAssets:a,leftTerrain:f,rightTerrain:g,leftArch:m,rightArch:p,leftKinetic:v,rightKinetic:M,fxRoot:y,treeResult:H,cottagesResult:R,marketResult:F,carouselResult:V,trackCurve:U,EXPLODED_LAYERS:an,glowHaloMap:i.glowHaloMap,markIgnore:w}),j=l.bookCover?l.bookCover.color.clone():null,ue={constellation:new ve(991044),candyland:new ve(7022652),inkwinter:new ve(1780276)},ee=jp(y,i.glowHaloMap,w),W={openAngleDeg:180,explodedAmount:0,targetExplodedAmount:0,themeId:"papercraft",activeStyleId:"steampunk",themeProgress:0,targetThemeProgress:0,steampunkProgress:0,constellationProgress:0,candylandProgress:0,inkwinterProgress:0,themeAnimActive:!1,themeTransitionDur:3.4,rpm:28,playing:!0,trainProgress:.14,trainBoost:0,treeSpinBoost:0,treeMusicTime:0,roofOpen:!1,roofProgress:0,marketCheerTime:0,pondTwirlTime:0,carouselBoostTime:0,carouselAngle:0,windmillAngle:0,skaterPhase:0,selectedLandmarkId:null,showAudioNodes:!1,snowEnabled:!0,confettiMode:!1,snowDensity:.65,windSpeed:.35},L={steampunk:"steampunkProgress",constellation:"constellationProgress",candyland:"candylandProgress",inkwinter:"inkwinterProgress"};function se(B){ms.includes(B)?(W.themeId=B,W.activeStyleId=B,W.targetThemeProgress=1,W.themeAnimActive=!0,B==="steampunk"&&A.triggerMorphBurst&&A.triggerMorphBurst()):(W.themeId="papercraft",W.targetThemeProgress=0,W.themeAnimActive=!0,A.triggerMorphBurst&&W.steampunkProgress>.1&&A.triggerMorphBurst())}function Z(B,I=W.activeStyleId){let ne=Xe(B,0,1),oe=ms.includes(I)?I:"steampunk";W.activeStyleId=oe,W.themeProgress=ne,W.targetThemeProgress=ne,W.themeAnimActive=!1,W.themeId=ne>=.5?oe:"papercraft";for(let Me of ms)W[L[Me]]=Me===oe?ne:0}function ae(B){for(let I of e)I.visible=B}function ye(B,I){let ne=W.openAngleDeg,oe=rt(160,178,ne);W.explodedAmount=Ne(W.explodedAmount,W.targetExplodedAmount*oe,Math.min(1,B*6.5));let Me=W.explodedAmount;f.position.y=Me*an[1].offsetY,g.position.y=Me*an[1].offsetY,m.position.y=Me*an[2].offsetY,p.position.y=Me*an[2].offsetY,E.position.y=Me*an[3].offsetY,v.position.y=Me*an[4].offsetY,M.position.y=Me*an[4].offsetY,h.visible=I.itemsVisible,u.visible=I.itemsVisible,d.visible=I.itemsVisible,h.scale.set(1,I.pageScaleY,1),u.scale.set(1,I.pageScaleY,1);let Q=Ne(.02,1,rt(38,165,ne));H.treeWrap.scale.set(Q,I.treeScaleY,Ne(.18,1,rt(32,158,ne))),d.position.y=Ne(.12,-Wi,rt(20,165,ne)),y.visible=ne>65}function Ae(B){switch(B){case"tree-music":return W.treeSpinBoost=2.6,W.treeMusicTime=4.2,"\u5DF2\u5C55\u5F00\u5723\u8BDE\u6811\u516B\u97F3\u76D2\uFF0C\u5F69\u706F\u5F8B\u52A8\u4E2D";case"train-whistle":return W.trainBoost=2.2,he.burstTrainSteam(),"\u84B8\u6C7D\u5C0F\u706B\u8F66\u62C9\u54CD\u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B\u5E76\u52A0\u901F\u51FA\u53D1";case"cottage-roof":return W.roofOpen=!W.roofOpen,W.roofOpen?"03 \u53F7\u5C0F\u5C4B\u539A\u96EA\u5C4B\u9876\u5DF2\u6380\u5F00\uFF0C\u7AA5\u89C1\u6696\u5FC3\u58C1\u7089\u4E0E\u6276\u624B\u6905":"03 \u53F7\u5C0F\u5C4B\u5C4B\u9876\u5DF2\u8F7B\u8F7B\u5408\u4E0A";case"market-cheer":return W.marketCheerTime=4,"\u51AC\u65E5\u5E02\u96C6\u4E32\u706F\u70B9\u4EAE\uFF0C\u6BDB\u6BE1\u6751\u6C11\u6B22\u547C\u6447\u94C3";case"pond-twirl":return W.pondTwirlTime=4.2,"\u51B0\u9762\u6ED1\u51B0\u5C0F\u4EBA\u5F00\u542F\u82B1\u6837\u65CB\u8F6C\u8868\u6F14";case"carousel-boost":return W.carouselBoostTime=4.5,"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66\u5F00\u542F\u534E\u5C14\u5179\u52A0\u901F";default:return"\u673A\u5173\u5DF2\u89E6\u53D1"}}function Ie(B,I,ne,oe){ye(B,oe);let Me=W.playing?W.rpm/28:0;W.trainBoost=Math.max(0,W.trainBoost-B*.72),W.treeSpinBoost=Math.max(0,W.treeSpinBoost-B*.85),W.treeMusicTime=Math.max(0,W.treeMusicTime-B),W.marketCheerTime=Math.max(0,W.marketCheerTime-B),W.pondTwirlTime=Math.max(0,W.pondTwirlTime-B),W.carouselBoostTime=Math.max(0,W.carouselBoostTime-B);let Q=W.openAngleDeg>=166,Te=Q?.044*Me+.085*W.trainBoost:0;W.trainProgress=(W.trainProgress+B*Te)%1,q.update(W.trainProgress,I,Me+W.trainBoost,Q,W.openAngleDeg,W.explodedAmount,ne);let re=.74*Me+(W.pondTwirlTime>0?1.55:0);W.skaterPhase+=B*re,K.update(W.skaterPhase,W.pondTwirlTime>0,I,B);let pe=.86*Me+(W.carouselBoostTime>0?2.2:0);W.carouselAngle+=B*pe,W.windmillAngle+=B*(.9*Me+(W.carouselBoostTime>0?1.8:0)),V.update(W.carouselAngle,I,ne,W.carouselBoostTime>0),$.update(W.windmillAngle),H.update(B,I,ne,W.treeSpinBoost,W.treeMusicTime>0);let Se=W.roofOpen?1:0;if(W.roofProgress=Ne(W.roofProgress,Se,Math.min(1,B*6)),R.update(W.roofProgress,I,ne),F.update(I,ne,W.marketCheerTime>0),W.themeAnimActive){let Le=B/Math.max(.5,W.themeTransitionDur),ke=ms.includes(W.themeId)?W.themeId:null,Ke=0;for(let ft of ms)ft!==ke&&(Ke=Math.max(Ke,W[L[ft]]));let dt=!0;for(let ft of ms){let ct=L[ft],lt=ft===ke?1:0,$t=W[ct];lt===0&&$t>0?W[ct]=Math.max(0,$t-Le*(ke?2.6:1)):lt===1&&Ke<.12&&(W[ct]=Math.min(1,$t+Le)),Math.abs(W[ct]-lt)>1e-4&&(dt=!1)}if(W.themeProgress=W[L[W.activeStyleId]]??0,dt){for(let ft of ms)W[L[ft]]=ft===ke?1:0;W.themeProgress=ke?1:0,W.themeAnimActive=!1}}he.update(B,Q,Me+W.trainBoost),fe.update(B,I,W.snowEnabled&&W.openAngleDeg>90,W.confettiMode,W.snowDensity,W.windSpeed),J.update(I,W.selectedLandmarkId,W.showAudioNodes,q.currentPos,W.explodedAmount);let Ee=W.steampunkProgress,He=W.constellationProgress,Be=W.candylandProgress,ze=W.inkwinterProgress,Ue={dt:B,elapsed:I,nightFactor:ne,speedFactor:Me+W.trainBoost,openAngleDeg:W.openAngleDeg,explodedAmt:W.explodedAmount,trainProgress:W.trainProgress,windmillAngle:W.windmillAngle};A.update({progress:Ee,...Ue}),C.update({progress:He,...Ue}),O.update({progress:Be,...Ue}),Y.update({progress:ze,...Ue});let ie=xl(Ee),_e=Pr(He),Fe=Ir(Be),G=Lr(ze),me=W.openAngleDeg>20,le=Math.max(ie.sky??ie.atmosphere,_e.sky,Fe.sky,G.sky),xe=Xe(1-le*1.25,0,1);if(ee.update(W.openAngleDeg>90,xe,I,ne),l.bookCover&&j&&l.bookCover.color.copy(j).lerp(ue.constellation,_e.atmosphere).lerp(ue.candyland,Fe.atmosphere).lerp(ue.inkwinter,G.atmosphere),H?.starGroup){let Le=Math.min(ie.treeStarOut,_e.treeStarOut,Fe.treeStarOut,G.treeStarOut);H.starGroup.visible=Le>.02,H.starGroup.scale.setScalar(Math.max(.01,Le))}if(H?.topSnowCap){let Le=Math.min(ie.treeStarOut,_e.treeStarOut,Fe.treeStarOut,G.treeStarOut);H.topSnowCap.scale.setScalar(Ne(.65,1,Le))}if(X&&(X.visible=me),te){let Le=Xe(1-ie.core*1.15,0,1),ke=Ne(.38,1,Le);te.visible=ie.core<.85,te.scale.set(ke,Ne(.6,1,Le),ke)}if(q?.setMorphScale&&q.setMorphScale(Math.min(ie.trainPaper,_e.trainPaper,Fe.trainPaper,G.trainPaper)),$?.root){let Le=Xe(1-Math.max(ie.buildings,_e.buildings,Fe.buildings,G.buildings)*1.25,0,1);$.root.visible=me&&Le>.02,$.root.scale.setScalar(.76*Math.max(.01,Le))}if(F?.woodPoles?.length){let Le=Math.max(ie.market,_e.market,Fe.market,G.market);F.woodPoles.forEach((ke,Ke)=>{let dt=Ke*.06,ft=Xe((Le-dt)/Math.max(.1,1-dt),0,1),ct=Xe(1-ft*1.35,0,1);ke.visible=ct>.02,ke.scale.set(1,Math.max(.01,ct),1)})}if(H?.treeTrimMat){let Le=new ve(16118506),ke=new ve(14198856),Ke=new ve(14334058),dt=new ve(16773364),ft=new ve(14726228);H.treeTrimMat.color.copy(Le).lerp(ke,ie.core).lerp(Ke,_e.core).lerp(dt,Fe.core).lerp(ft,G.core);let ct=Xe(Math.max(ie.core,_e.core,G.core),0,1);H.treeTrimMat.metalness=Ne(0,.72,ct),H.treeTrimMat.roughness=Ne(.92,.28,Math.max(ct,Fe.core*.55))}if(H?.treeGreenDarkMat&&H?.treeGreenLightMat){let Le=new ve(737330),ke=new ve(1334857),Ke=new ve(2652258),dt=new ve(4958349),ft=new ve(1456180),ct=new ve(2973270);H.treeGreenDarkMat.color.copy(H.baseGreenDarkColor).lerp(Le,_e.core).lerp(Ke,Fe.core).lerp(ft,G.core),H.treeGreenLightMat.color.copy(H.baseGreenLightColor).lerp(ke,_e.core).lerp(dt,Fe.core).lerp(ct,G.core);let lt=Math.max(_e.core,Fe.core,G.core);H.treeGreenDarkMat.roughness=Ne(.92,.78,lt),H.treeGreenLightMat.roughness=Ne(.92,.78,lt)}}return{worldRoot:y,interactiveMeshes:T,emissiveWindows:_,treeFairyMats:x,localLights:P,state:W,steampunkAvailable:A.available,constellationAvailable:C.available,candylandAvailable:O.available,inkwinterAvailable:Y.available,setTheme:se,setThemeProgress:Z,setSteampunkPrewarmVisible:B=>{A.setPrewarmVisible&&A.setPrewarmVisible(B),C.setPrewarmVisible&&C.setPrewarmVisible(B),O.setPrewarmVisible&&O.setPrewarmVisible(B),Y.setPrewarmVisible&&Y.setPrewarmVisible(B)},getThemeProgress:()=>W.themeProgress,getTrainPosition:()=>q.currentPos.clone(),getExplodedOffset:B=>{let I=an.findIndex(ne=>ne.id===B);return I>=0?an[I].offsetY*W.explodedAmount:0},setFoldBlueprintVisible:ae,triggerAction:Ae,update:Ie}}function sE(i,e,t,n){let o=new it(.62,.055,.11),r=new it(.76,.025,.24),a=new z(0,1,0),l=[],c=[],h=180;for(let M=0;M<=h;M++){let E=M/h,y=n.getPointAt(E),b=n.getTangentAt(E).normalize(),w=new z().crossVectors(b,a).normalize(),T={l:y.clone().addScaledVector(w,-.19).add(new z(0,.05,0)),r:y.clone().addScaledVector(w,.19).add(new z(0,.05,0)),x:y.x};y.x<=-.06?l.push(T):y.x>=.06&&c.push(T)}let u=[],d=[],f=[],m=[],v=new Tt;for(let M=0;M<86;M++){let E=M/86,y=n.getPointAt(E),b=n.getTangentAt(E).normalize(),w=y.x<-.02;v.position.set(y.x,.015,y.z),v.lookAt(y.x+b.x,.015,y.z+b.z),v.updateMatrix(),(w?u:d).push(v.matrix.clone()),v.position.set(y.x,.036,y.z),v.lookAt(y.x+b.x,.036,y.z+b.z),v.updateMatrix(),(w?f:m).push(v.matrix.clone())}let g=(M,E,y,b,w)=>{if(b.length===0)return;let T=new kn(E,y,b.length);for(let S=0;S<b.length;S++)T.setMatrixAt(S,b[S]);T.instanceMatrix.needsUpdate=!0,T.castShadow=w,T.receiveShadow=!0,T.userData.clipIgnore=!0,M.add(T)};g(i,r,t.kraft,u,!1),g(e,r,t.kraft,d,!1),g(i,o,t.barkDark,f,!1),g(e,o,t.barkDark,m,!1);let p=(M,E)=>{let y=[],b=[];for(let w=0;w<M.length;w++){let T=M[w];b.length>0&&b[b.length-1].l.distanceTo(T.l)>.85&&(b.length>=2&&y.push(b),b=[]),b.push(T)}b.length>=2&&y.push(b);for(let w of y)for(let T of["l","r"]){let S=new On(w.map(x=>x[T]),!1),_=new D(new So(S,Math.max(16,w.length*2),.026,6,!1),t.metalDark);_.castShadow=!0,E.add(_)}};p(l,i),p(c,e)}function oE(i,e,t,n){let s=[[-6.95,.9],[-6.85,2.7],[-6.6,4.35],[-4.55,4.82],[-1.35,4.8]],o=[[6.95,.9],[6.85,2.7],[6.6,4.35],[4.55,4.82],[1.35,4.8]],r=(a,l,c)=>{let h=new Ce;h.position.set(l,0,c);let u=2+Math.floor(n()*3);for(let d=0;d<u;d++){let f=.16+n()*.1,m=new D(new wi(f,1),t.cotton),v=.48;m.scale.set(1.12,v,.96),m.position.set((n()-.5)*.34,f*v+.01,(n()-.5)*.2),m.receiveShadow=!0,h.add(m)}a.add(h)};s.forEach(([a,l])=>r(i,a,l)),o.forEach(([a,l])=>r(e,a,l))}function rE(i,e,t,n,s,o,r){let a=new Ce;a.position.set(-3.05,.02,2.05),r(a,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let l=(y=1)=>{let b=new ss,w=[[-1.95,.15],[-1.65,1.05],[-.55,1.25],[.35,.85],[1.25,1.12],[1.95,.4],[1.75,-.68],[.75,-1.18],[-.45,-.95],[-1.55,-.88]].map(([T,S])=>new De(T*y,S*y));return b.moveTo(w[0].x,w[0].y),b.splineThru([...w.slice(1),w[0]]),b},c=new os(l(1.06),{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.04,bevelSegments:2});c.rotateX(-Math.PI*.5);let h=new D(c,e.paperSnow);h.position.y=.02,h.receiveShadow=!0,h.castShadow=!0,a.add(h);let u=new os(l(.95),{depth:.145,bevelEnabled:!1});u.rotateX(-Math.PI*.5);let d=new D(u,e.ice);d.receiveShadow=!0,a.add(d);let f=[];for(let y=0;y<=56;y++){let b=Do(y/56*Math.PI*2,1.18,.72);f.push(new z(b.x,.155,b.z))}let m=new Wn(new Ze().setFromPoints(f),new Ct({color:16777215,transparent:!0,opacity:.58}));a.add(m);for(let y=0;y<8;y++){let b=-.3+y/7*(Math.PI*1.15),w=Math.cos(b)*2.08,T=Math.sin(b)*1.32,S=new D(Pe(.085,.36,.085,.025,2),e.barkDark);S.position.set(w,.24,T),S.castShadow=!0;let _=new D(new Je(.048,8,6),e.paperSnow);if(_.scale.set(1.05,.65,1.05),_.position.set(w,.43,T),a.add(S,_),y<7){let x=-.3+(y+1)/7*(Math.PI*1.15),P=Math.cos(x)*2.08,k=Math.sin(x)*1.32,U=Math.hypot(P-w,k-T);for(let R of[.22,.34]){let F=new D(Pe(U,.048,.044,.016,2),e.corrugatedBrown);F.position.set((w+P)/2,R,(T+k)/2),F.rotation.y=-Math.atan2(k-T,P-w),a.add(F)}}}let v=Sr(e);v.position.set(-.35,.14,1.48),v.rotation.y=Math.PI,a.add(v);let g=ml(e,n,s);g.position.set(1.92,.12,-.58);let p=ml(e,n,s);p.position.set(-1.95,.12,-.45),a.add(g,p);let M=[[-1.45,1.05,.34,.42],[1.48,.92,.3,.38],[1.25,-1.08,.28,.36]];for(let[y,b,w,T]of M){let S=new D(new wi(w,2),e.cotton);S.scale.set(1.45,T,.95),S.position.set(y,w*T+.08,b),S.receiveShadow=!0,a.add(S)}let E=new Ot(new on(c,28),new Ct({color:10373691,transparent:!0,opacity:.65}));E.visible=!1,h.add(E),t.push(E),o(a,"pond"),i.add(a)}function aE(i,e,t,n,s,o,r){[[-6.95,-4.4],[-6.9,1.55],[-6.8,3.65],[-6.7,4.45],[-.48,-4.45],[6.95,-1.75],[6.85,1.55],[6.8,3.65],[6.7,4.45],[.48,-4.45]].forEach(([l,c],h)=>{let u=new Ce;u.position.set(l,.08,c),o(u,`pine-${h}`,"pine",["terrain"],.12),ni(u,t,1.25,1.25,.008,r);let d=.62+s()*.28,f=new D(new Ve(.06,.095,.36,6),t.barkDark);f.position.y=.18,u.add(f);let m=h%2===0?t.feltGreen:t.feltGreenLight;for(let g=0;g<3;g++){let p=us(.54-g*.12,.66-g*.06,8,.76),M=new D(p,m);M.position.y=.58+g*.36,M.castShadow=!0,M.receiveShadow=!0,u.add(M);let E=new D(us(.55-g*.12,.12,8,.8),t.paperSnow);if(E.position.y=.3+g*.36,u.add(E),g===0&&h%3===0){let y=new Ot(new on(p,18),new Ct({color:10373691,transparent:!0,opacity:.55}));y.visible=!1,M.add(y),n.push(y)}}let v=new D(new St(.15,.2,8),t.paperSnow);v.position.y=1.62,u.add(v),u.scale.setScalar(d),(l<0?i:e).add(u)})}function lE(i,e,t,n){let o=[{offset:0,color:10373691,rx:1.18,rz:.74},{offset:Math.PI*2/3,color:4024915,rx:1.12,rz:.7},{offset:Math.PI*4/3,color:14262347,rx:1.06,rz:.66}].map((r,a)=>{let l=iu(e,r.color,!0);return n(l.root,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l.root,"pond"),i.add(l.root),{...l,...r}});return{update(r,a,l,c){for(let h of o){let u=Do(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll;let d=Math.sin(l*5.2+h.offset)*.42;h.legL.rotation.x=d,h.legR.rotation.x=-d,h.armL.rotation.x=-d*.6,h.armR.rotation.x=d*.6}}}}function cE(i,e,t,n,s){let o=[],r=new wi(.15,1),a=d=>{let f=new qe({color:16513267,roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),m=new D(r,f);return s(m),m.visible=!1,i.add(m),{mesh:m,mat:f,isTrain:d,age:0,life:1.6+Math.random()*.7,vel:new z,active:!1,driftSeed:Math.random()*Math.PI*2}};for(let d=0;d<16;d++)o.push(a(!1));for(let d=0;d<16;d++)o.push(a(!0));let l=new z,c=0,h=0,u=(d,f,m=.55)=>{let v=o.find(g=>g.isTrain===f&&!g.active);!v||!d||(d.getWorldPosition(l),v.active=!0,v.age=0,v.life=f?1.55+Math.random()*.5:2.4+Math.random()*.85,v.mesh.position.copy(l),v.mesh.scale.setScalar(m),v.mat.opacity=f?.74:.62,v.mesh.visible=!0,v.vel.set((Math.random()-.5)*.16,f?.82:.44,(Math.random()-.5)*.16))};return{burstTrainSteam(){for(let d=0;d<6;d++)u(n,!0,.78+d*.08)},update(d,f,m){f&&(c+=d,c>.42&&t.length>0&&(c=0,u(t[Math.floor(Math.random()*t.length)],!1,.46)),h+=d*Math.max(.4,m),h>.19&&(h=0,u(n,!0,.5)));for(let v of o){if(!v.active)continue;v.age+=d;let g=v.age/v.life;if(g>=1){v.active=!1,v.mesh.visible=!1,v.mat.opacity=0;continue}v.mesh.position.addScaledVector(v.vel,d),v.mesh.position.x+=Math.sin(v.age*3.2+v.driftSeed)*d*.2,v.mesh.position.z+=Math.cos(v.age*2.4+v.driftSeed)*d*.1;let p=(v.isTrain?.38:.32)+Math.pow(g,.72)*(v.isTrain?.92:.76);v.mesh.scale.setScalar(p);let M=Math.min(1,g/.14),E=Math.pow(Math.max(0,1-g),1.55);v.mat.opacity=(v.isTrain?.62:.46)*M*E}}}}function hE(i,e,t){let n=new Ce;t(n);let s=new D(new To(.95,1.08,32),new ht({color:14262347,side:ut,transparent:!0,opacity:.9})),o=new D(new To(1.26,1.33,32),new ht({color:10373691,side:ut,transparent:!0,opacity:.72}));s.rotation.x=-Math.PI*.5,o.rotation.x=-Math.PI*.5,n.add(s,o),n.visible=!1,i.add(n);let r=An.map(a=>{let l=new D(new To(.8,.92,32),new ht({color:4024915,side:ut,transparent:!0,opacity:.55}));return t(l),l.rotation.x=-Math.PI*.5,l.position.set(a.audioPos[0],.22,a.audioPos[2]),l.visible=!1,i.add(l),{id:a.id,mesh:l,phase:Math.random()*6}});return{update(a,l,c,h,u){if(l&&u<.2){let d=An.find(f=>f.id===l);if(d){n.visible=!0;let f=l==="train"?[h.x,.24,h.z]:[d.target[0],.24,d.target[2]];n.position.set(f[0],f[1],f[2]),n.scale.setScalar(1+Math.sin(a*4.5)*.08),o.rotation.z=a*.6}}else n.visible=!1;for(let d of r){if(d.mesh.visible=c,!c)continue;d.id==="train"&&d.mesh.position.set(h.x,.24,h.z);let f=(a*.65+d.phase)%1;d.mesh.scale.setScalar(.65+f*1.9),d.mesh.material.opacity=(1-f)*.65}}}}function uE(i,e,t,n){let r=new Float32Array(2040),a=new Float32Array(680),l=new Float32Array(680);for(let b=0;b<680;b++)r[b*3]=(e()-.5)*20,r[b*3+1]=.2+e()*11.5,r[b*3+2]=(e()-.5)*16,a[b]=.65+e()*1.1,l[b]=e()*Math.PI*2;let c=new Ze;c.setAttribute("position",new nt(r.subarray(0,460*3),3));let h=new Wt({color:16054524,map:t,size:.12,transparent:!0,opacity:.72,alphaTest:.03,depthWrite:!1}),u=new Ut(c,h);n(u),i.add(u);let d=new Ze;d.setAttribute("position",new nt(r.subarray(460*3),3));let f=new Wt({color:16777215,map:t,size:.2,transparent:!0,opacity:.54,alphaTest:.03,depthWrite:!1}),m=new Ut(d,f);n(m),i.add(m);let v=new Et(.14,.1),g=new ht({side:ut}),p=260,M=new kn(v,g,p);n(M);let E=[new ve(10373691),new ve(14262347),new ve(4024915),new ve(16117739)];for(let b=0;b<p;b++)M.setColorAt(b,E[b%E.length]);M.instanceColor.needsUpdate=!0,M.visible=!1,i.add(M);let y=new Tt;return{update(b,w,T,S,_,x){let P=T&&!S;if(u.visible=P,m.visible=P,M.visible=T&&S,!T)return;let k=Xe(_,0,1),U=S?Math.max(10,Math.floor(p*k)):Math.max(10,Math.floor(680*k));for(let R=0;R<U;R++){let F=R*3;r[F+1]-=b*a[R]*.88,r[F]+=Math.sin(w*.8+l[R])*b*.32+b*x*1.35,r[F+1]<.1&&(r[F+1]=11.2,r[F]=(e()-.5)*20,r[F+2]=(e()-.5)*16),r[F]>10.5&&(r[F]=-10.5)}if(S){M.count=U;for(let R=0;R<U;R++){let F=R*3;y.position.set(r[F],r[F+1],r[F+2]),y.rotation.set(w*2.1+l[R],w*1.5+R*.3,w*1.1+l[R]),y.updateMatrix(),M.setMatrixAt(R,y.matrix)}M.instanceMatrix.needsUpdate=!0}else{let R=Math.min(460,Math.max(6,Math.floor(460*k))),F=Math.min(220,Math.max(4,Math.floor(220*k)));c.setDrawRange(0,R),d.setDrawRange(0,F),c.attributes.position.needsUpdate=!0,d.attributes.position.needsUpdate=!0}}}}var si=[{hour:6,skyTop:new ve(5390152),skyBottom:new ve(10384472),fog:new ve(8215110),keyColor:new ve(16765074),keyIntensity:1.92,keyPos:new z(-12,9.2,8.5),hemiSky:new ve(15259074),hemiGround:new ve(5651499),hemiIntensity:.58,fillIntensity:.28,fogDensity:.009,nightFactor:.22},{hour:13,skyTop:new ve(3285272),skyBottom:new ve(5979434),fog:new ve(4796706),keyColor:new ve(16769461),keyIntensity:2.05,keyPos:new z(12.5,11.6,9.5),hemiSky:new ve(12769518),hemiGround:new ve(4862240),hemiIntensity:.42,fillIntensity:.22,fogDensity:.0072,nightFactor:.08},{hour:17.5,skyTop:new ve(2629176),skyBottom:new ve(11689782),fog:new ve(5058616),keyColor:new ve(16749124),keyIntensity:1.55,keyPos:new z(14,6.8,6.5),hemiSky:new ve(7229282),hemiGround:new ve(3153944),hemiIntensity:.36,fillIntensity:.18,fogDensity:.011,nightFactor:.72},{hour:22,skyTop:new ve(462878),skyBottom:new ve(1254459),fog:new ve(924719),keyColor:new ve(8696557),keyIntensity:.66,keyPos:new z(-8.5,12.5,9),hemiSky:new ve(2441830),hemiGround:new ve(1314572),hemiIntensity:.22,fillIntensity:.13,fogDensity:.014,nightFactor:1}];function Zp(i,e,t={}){let n=!!t.isMobile,s=new Ds(16774628,2);s.position.set(10,16,11),s.castShadow=!0;let o=n?1024:2048;s.shadow.mapSize.set(o,o),n||(s.shadow.radius=2.4),s.shadow.camera.near=2,s.shadow.camera.far=36;let r=9.8;s.shadow.camera.left=-r,s.shadow.camera.right=r,s.shadow.camera.top=r,s.shadow.camera.bottom=-r,s.shadow.bias=-.0012,s.shadow.normalBias=.05,i.add(s);let a=new Qa(16513008,9401436,1.2);i.add(a);let l=new Ds(11982062,.55);l.position.set(-11,7,-9),i.add(l);let c=new Da(15591130,.021);i.fog=c;let h={uTopColor:{value:new ve(11980509)},uBottomColor:{value:new ve(15920096)}},u=new Je(56,28,18),d=new gt({uniforms:h,side:kt,depthWrite:!1,vertexShader:`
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
    `}),f=new D(u,d);i.add(f);let m=240,v=new Float32Array(m*3);for(let Z=0;Z<m;Z++){let ae=Math.random()*Math.PI*2,ye=Math.acos(.25+Math.random()*.75),Ae=42;v[Z*3]=Ae*Math.sin(ye)*Math.cos(ae),v[Z*3+1]=Ae*Math.cos(ye),v[Z*3+2]=Ae*Math.sin(ye)*Math.sin(ae)}let g=new Ze;g.setAttribute("position",new nt(v,3));let p=new Wt({color:16774088,map:e,size:.42,transparent:!0,opacity:0,alphaTest:.04,depthWrite:!1}),M=new Ut(g,p);i.add(M);let E=0,y=new ve,b=new ve,w=new ve(463652),T=new ve(3810844),S=new ve(1447714),_=new ve(16757852),x=new ve(4088472),P=new ve(7028250),k=new ve(11982062),U=new ve(6196937),R=new ve(198420),F=new ve(727096),V=new ve(396580),$=new ve(13623551),H=new ve(4942020),X=new ve(1972284),te=new ve(9349887),q=new ve(3809342),K=new ve(12873346),he=new ve(5385794),J=new ve(16769232),fe=new ve(16170448),A=new ve(7619124),C=new ve(10938580),O=new ve(1319464),Y=new ve(5794664),j=new ve(2635834),ue=new ve(16772304),ee=new ve(10141880),W=new ve(3812388),L=new ve(7909544);function se(Z,ae,ye=0,Ae=0,Ie=0,B=0){let I=Xe(Z,6,24),ne=Xe(ye,0,1),oe=Xe(Ae,0,1),Me=Xe(Ie,0,1),Q=Xe(B,0,1),Te=Math.max(ne,oe,Me,Q),re=si[0],pe=si[si.length-1],Se=0;if(I>=si[si.length-1].hour)re=pe=si[si.length-1],Se=0;else for(let ze=0;ze<si.length-1;ze++)if(I>=si[ze].hour&&I<=si[ze+1].hour){re=si[ze],pe=si[ze+1],Se=(I-re.hour)/(pe.hour-re.hour);break}y.copy(re.skyTop).lerp(pe.skyTop,Se),b.copy(re.skyBottom).lerp(pe.skyBottom,Se),y.lerp(w,ne*.92).lerp(R,oe*.96).lerp(q,Me*.85).lerp(O,Q*.82),b.lerp(T,ne*.92).lerp(F,oe*.94).lerp(K,Me*.85).lerp(Y,Q*.82),h.uTopColor.value.copy(y),h.uBottomColor.value.copy(b),c.color.copy(re.fog).lerp(pe.fog,Se).lerp(S,ne*.85).lerp(V,oe*.92).lerp(he,Me*.72).lerp(j,Q*.72),c.density=Ne(re.fogDensity??.012,pe.fogDensity??.012,Se)*Ne(1,.56,oe)*Ne(1,.62,ne)*Ne(1,.66,Me)*Ne(1,.7,Q),i.background&&i.background.isColor?i.background.copy(c.color):i.background=c.color.clone(),s.color.copy(re.keyColor).lerp(pe.keyColor,Se).lerp(_,ne*.72).lerp($,oe*.65).lerp(J,Me*.68).lerp(ue,Q*.55);let Ee=Ne(re.keyIntensity,pe.keyIntensity,Se),He=Math.max(ne,oe);s.intensity=Ne(Ee,Math.min(Ee,1.38),He*.76)*Ne(1,1.06,Me)*Ne(1,.96,Q),s.position.copy(re.keyPos).lerp(pe.keyPos,Se),s.position.y=Ne(s.position.y,Math.min(s.position.y,9.2),Te*.45),a.color.copy(re.hemiSky).lerp(pe.hemiSky,Se).lerp(x,ne*.72).lerp(H,oe*.8).lerp(fe,Me*.72).lerp(ee,Q*.74),a.groundColor.copy(re.hemiGround).lerp(pe.hemiGround,Se).lerp(P,ne*.72).lerp(X,oe*.82).lerp(A,Me*.68).lerp(W,Q*.7),a.intensity=Ne(Ne(re.hemiIntensity,pe.hemiIntensity,Se),.34,oe*.88)*Ne(1,.82,ne)*Ne(1,1.18,Me)*Ne(1,1.05,Q),l.color.copy(k).lerp(U,ne*.65).lerp(te,oe*.85).lerp(C,Me*.72).lerp(L,Q*.75),l.intensity=Ne(Ne(re.fillIntensity,pe.fillIntensity,Se),.54,oe*.86)+ne*.08+Me*.14+Q*.12,E=Ne(re.nightFactor,pe.nightFactor,Se);let Be=Xe(Math.max(E,ne*.78,oe*.88,Me*.48,Q*.62),0,1);if(i.environmentIntensity=Ne(.24,.14,E)+ne*Ne(.22,.16,E)+oe*Ne(.42,.34,E)+Me*Ne(.24,.18,E)+Q*Ne(.28,.22,E),p.opacity=0,ae){for(let ze of ae.emissiveWindows)ze.mat.emissiveIntensity=Ne(ze.day,ze.night,Be);for(let ze of ae.localLights)ze.light.intensity=Ne(ze.day,ze.night,Be)*Ne(1,ze.zodMult??1,oe)}return Be}return{applyHour:se,getNightFactor:()=>E,update(Z){p.opacity>.05&&(M.rotation.y=Z*.008)}}}var Tl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dE=new is(-1,1,1,-1,0,1),Ou=class extends Ze{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},fE=new Ou,vs=class{constructor(e){this._mesh=new D(fE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Oo=class extends Yn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=hs.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Hr=class extends Yn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},Sl=class extends Yn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Rl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new De);this._width=n.width,this._height=n.height,t=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Oo(Tl),this.copyPass.material.blending=Ei,this.clock=new Po}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hr!==void 0&&(r instanceof Hr?n=!0:r instanceof Sl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Al=class extends Yn{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var Jp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Uo=class i extends Yn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new En(o,r,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new En(o,r,{type:vn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new En(o,r,{type:vn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}let a=Jp;this.highPassUniforms=hs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new De(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Tl;this.copyUniforms=hs.clone(h.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:_t,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ve,this.oldClearAlpha=1,this.basic=new ht,this.fsQuad=new vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new De(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Uo.BlurDirectionX=new De(1,0);Uo.BlurDirectionY=new De(0,1);var Qp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Cl=class extends Yn{constructor(){super();let e=Qp;this.uniforms=hs.clone(e.uniforms),this.material=new qa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new vs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},wt.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var pE={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uFocusY:{value:.5},uBandWidth:{value:.25},uVignette:{value:.16},uResolution:{value:new De(1280,720)}},vertexShader:`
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
  `};function mE(i){if(typeof window>"u"||typeof navigator>"u")return!1;let e=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(e),n=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);if(t||n)return!1;let s=i.getContext();return s?i.capabilities&&i.capabilities.isWebGL2?!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")):!!(s.getExtension("EXT_color_buffer_half_float")&&s.getExtension("OES_texture_half_float_linear")):!1}function e0(i,e,t){let n=mE(i),s=null,o=null,r=null,a=0,l=0,c=1280,h=720,u=1,d=!1;function f(){if(!n)return!1;if(s)return!0;try{let m=i.getContext(),v=new En(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(h*u)),{type:vn,minFilter:jt,magFilter:jt});s=new Rl(i,v);let g=new Al(e,t);o=new Uo(new De(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),.06+l*.24,.38,1.18),r=new Oo(pE),r.uniforms.uStrength.value=a,r.uniforms.uVignette.value=.14+l*.14,r.uniforms.uResolution.value.set(c*u,h*u);let p=new Cl;if(s.addPass(g),s.addPass(o),s.addPass(r),s.addPass(p),s.setPixelRatio(u),s.setSize(c,h),!d&&m){d=!0,i.setRenderTarget(v);let M=m.checkFramebufferStatus(m.FRAMEBUFFER);if(i.setRenderTarget(null),M!==m.FRAMEBUFFER_COMPLETE)throw new Error(`HalfFloat FBO incomplete: 0x${M.toString(16)}`)}return!0}catch(m){return console.warn("[\u540E\u5904\u7406] \u56DE\u9000\u81F3\u539F\u751F\u76F4\u51FA\u6E32\u67D3:",m?.message||m),s&&(s.dispose(),s=null),n=!1,!1}}return{isSupported:()=>n,setTiltShift(m){a=Math.max(0,Math.min(1,m)),r&&(r.uniforms.uStrength.value=a)},setBloomForNight(m){l=Math.max(0,Math.min(1,m)),o&&(o.strength=.06+l*.24),r&&(r.uniforms.uVignette.value=.14+l*.14)},resize(m,v,g){c=Math.max(1,m),h=Math.max(1,v),u=g,s&&(s.setPixelRatio(g),s.setSize(c,h),o.setSize(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),r.uniforms.uResolution.value.set(c*g,h*g))},render(){if(!n||a<=.005&&l<.22){i.render(e,t);return}f()?s.render():i.render(e,t)},dispose(){s&&s.dispose()}}}function Uu(i,e,t={}){let n=[`[\u7EB8\u827A\u666F\u89C2] ${e}`];for(let[o,r]of Object.entries(t))r!==void 0&&(typeof r=="number"&&!Number.isInteger(r)?n.push(`${o}=${r.toFixed(2)}`):n.push(`${o}=${String(r)}`));let s=n.join(" ");i==="error"?console.error(s):i==="warn"?console.warn(s):console.log(s)}var fn={info:(i,e)=>Uu("info",i,e),warn:(i,e)=>Uu("warn",i,e),error:(i,e)=>Uu("error",i,e)};var t0=[[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[783.99,.5],[523.25,.75],[587.33,.25],[659.25,1.5],[0,.5],[698.46,.5],[698.46,.5],[698.46,.75],[698.46,.25],[698.46,.5],[659.25,.5],[659.25,.5],[659.25,.25],[659.25,.25],[659.25,.5],[587.33,.5],[587.33,.5],[659.25,.5],[587.33,1],[783.99,1]];function n0(){let i=null,e=null,t=null,n=null,s=null,o=null,r=null,a=null,l=0,c={unlocked:!1,enabled:!1,masterVol:.72,musicVol:.65,ambientVol:.55,sfxVol:.8};function h(){if(i)return!0;let y=window.AudioContext||window.webkitAudioContext;if(!y)return fn.warn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Audio API"),!1;i=new y,e=i.createGain(),t=i.createGain(),n=i.createGain(),s=i.createGain(),o=i.createAnalyser(),o.fftSize=256,e.gain.value=0,t.gain.value=c.musicVol,n.gain.value=c.ambientVol,s.gain.value=c.sfxVol,t.connect(e),n.connect(e),s.connect(e),e.connect(o),o.connect(i.destination);let b=i.sampleRate*2;r=i.createBuffer(1,b,i.sampleRate);let w=r.getChannelData(0);for(let T=0;T<b;T++)w[T]=Math.random()*2-1;return u(),f(),c.unlocked=!0,fn.info("\u7A7A\u95F4\u97F3\u666F\u5F15\u64CE\u5DF2\u521D\u59CB\u5316",{sampleRate:i.sampleRate}),!0}function u(){let y=i.createBufferSource();y.buffer=r,y.loop=!0;let b=i.createBiquadFilter();b.type="bandpass",b.frequency.value=340,b.Q.value=.85;let w=i.createOscillator(),T=i.createGain();w.frequency.value=.14,T.gain.value=180,w.connect(T),T.connect(b.frequency);let S=i.createGain();S.gain.value=.14,y.connect(b),b.connect(S),S.connect(n),y.start(),w.start()}function d(y,b=.8,w=0,T=.22){if(!i||!c.enabled||y<=0)return;let S=i.currentTime,_=i.createOscillator(),x=i.createOscillator(),P=i.createGain(),k=i.createStereoPanner();_.type="sine",_.frequency.setValueAtTime(y,S),x.type="triangle",x.frequency.setValueAtTime(y*2,S);let U=i.createGain();U.gain.value=.22,P.gain.setValueAtTime(1e-4,S),P.gain.exponentialRampToValueAtTime(T,S+.015),P.gain.exponentialRampToValueAtTime(1e-4,S+b),k.pan.value=Xe(w,-.85,.85),_.connect(P),x.connect(U),U.connect(P),P.connect(k),k.connect(t),_.start(S),x.start(S),_.stop(S+b+.05),x.stop(S+b+.05)}function f(){let y=()=>{if(!i)return;let[b,w]=t0[l%t0.length];l++,c.enabled&&b>0&&d(b,w*.82,0,.16),a=window.setTimeout(y,w*380)};y()}function m(){if(!h()||!c.enabled)return;let y=i.currentTime,b=i.createBufferSource();b.buffer=r;let w=i.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(1600,y),w.frequency.exponentialRampToValueAtTime(750,y+.24),w.Q.value=1.6;let T=i.createGain();T.gain.setValueAtTime(.001,y),T.gain.linearRampToValueAtTime(.22,y+.05),T.gain.exponentialRampToValueAtTime(.001,y+.28),b.connect(w),w.connect(T),T.connect(s),b.start(y),b.stop(y+.3)}function v(){if(!h()||!c.enabled)return;let y=i.currentTime;for(let b of[0,.36])for(let w of[392,493.88,587.33]){let T=i.createOscillator(),S=i.createGain();T.type="triangle",T.frequency.setValueAtTime(w,y+b),S.gain.setValueAtTime(.001,y+b),S.gain.linearRampToValueAtTime(.085,y+b+.04),S.gain.exponentialRampToValueAtTime(.001,y+b+.32),T.connect(S),S.connect(s),T.start(y+b),T.stop(y+b+.35)}}function g(){!h()||!c.enabled||[1046.5,1318.5,1567.98].forEach((y,b)=>{window.setTimeout(()=>d(y,.6,(b-1)*.35,.14),b*95)})}function p(){if(!i)return;let y=i.currentTime,b=c.enabled?c.masterVol:0;e.gain.cancelScheduledValues(y),e.gain.setTargetAtTime(b,y,.08),t.gain.setTargetAtTime(c.musicVol,y,.06),n.gain.setTargetAtTime(c.ambientVol,y,.06),s.gain.setTargetAtTime(c.sfxVol,y,.06)}function M(y){if(!i||!c.enabled)return;let b=Xe(1.15-(y-5)/26,.45,1);t.gain.setTargetAtTime(c.musicVol*b,i.currentTime,.12)}function E(y,b){if(!y)return;let w=y.getContext("2d"),T=y.width,S=y.height;w.clearRect(0,0,T,S),w.strokeStyle="rgba(130, 108, 82, 0.25)",w.lineWidth=1,w.beginPath(),w.moveTo(0,S/2),w.lineTo(T,S/2),w.stroke();let _=(P,k,U,R)=>{w.strokeStyle=P,w.lineWidth=1.6,w.beginPath();let F=48;for(let V=0;V<=F;V++){let $=V/F,H=$*T,X=Math.sin($*Math.PI),te=Math.sin($*Math.PI*R+b*3.2+U)*X*k;if(o&&c.enabled){let K=new Uint8Array(o.frequencyBinCount);o.getByteTimeDomainData(K);let he=Math.floor($*(K.length-1)),J=(K[he]-128)/128;te=te*.4+J*S*.42*X}let q=S/2+te;V===0?w.moveTo(H,q):w.lineTo(H,q)}w.stroke()},x=c.enabled?S*.28*c.masterVol:S*.04;_("#D9A04B",x,0,5.2),_("#3D6A53",x*.65,1.4,7.6)}return{state:c,async toggle(y){let b=y!==void 0?y:!c.enabled;if(c.enabled=b,b&&h()){if(i.state==="suspended")try{await i.resume()}catch{}d(783.99,.55,0,.14)}return p(),fn.info("\u5207\u6362\u7A7A\u95F4\u97F3\u6548\u5F00\u5173",{enabled:c.enabled}),c.enabled},setVolumes({master:y,music:b,ambient:w,sfx:T}){y!==void 0&&(c.masterVol=Xe(y,0,1)),b!==void 0&&(c.musicVol=Xe(b,0,1)),w!==void 0&&(c.ambientVol=Xe(w,0,1)),T!==void 0&&(c.sfxVol=Xe(T,0,1)),p()},playPaperRustle:m,playTrainWhistle:v,playBellBurst:g,playClockworkMorph(y=!0){if(!h()||!c.enabled)return;let b=i.currentTime;for(let x=0;x<8;x++){let P=i.createOscillator(),k=i.createGain(),U=b+x*.085,R=y?420+x*55:860-x*55;P.type="triangle",P.frequency.setValueAtTime(R,U),P.frequency.exponentialRampToValueAtTime(R*.55,U+.045),k.gain.setValueAtTime(.001,U),k.gain.linearRampToValueAtTime(.11,U+.006),k.gain.exponentialRampToValueAtTime(.001,U+.055),P.connect(k),k.connect(s),P.start(U),P.stop(U+.065)}let w=i.createBufferSource();w.buffer=r;let T=i.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(y?1100:1800,b+.15),T.frequency.exponentialRampToValueAtTime(y?2400:750,b+1.15),T.Q.value=1.6;let S=i.createGain();S.gain.setValueAtTime(.001,b+.12),S.gain.linearRampToValueAtTime(.16,b+.36),S.gain.exponentialRampToValueAtTime(.001,b+1.35),w.connect(T),T.connect(S),S.connect(s),w.start(b+.12),w.stop(b+1.4),(y?[392,493.88,587.33,783.99]:[523.25,659.25,783.99]).forEach((x,P)=>{window.setTimeout(()=>d(x,1.15,(P-1.5)*.22,.13),520+P*90)})},playMusicChord(){!h()||!c.enabled||[523.25,659.25,783.99,1046.5].forEach((y,b)=>{window.setTimeout(()=>d(y,1.1,(b-1.5)*.25,.15),b*110)})},playCelestialMorph(y=!0){if(!h()||!c.enabled)return;(y?[523.25,659.25,783.99,987.77,1318.5,1567.98]:[1318.5,987.77,783.99,659.25,523.25]).forEach((w,T)=>{window.setTimeout(()=>d(w,1.35,(T-2.5)*.2,.12),T*95)})},playCandyMorph(y=!0){if(!h()||!c.enabled)return;(y?[659.25,783.99,1046.5,1318.5,1567.98,2093]:[1567.98,1318.5,1046.5,783.99,659.25]).forEach((w,T)=>{window.setTimeout(()=>d(w,.95,(T-2.5)*.18,.11),T*78)})},playInkWinterMorph(y=!0){if(!h()||!c.enabled)return;(y?[523.25,587.33,659.25,783.99,880,1046.5]:[1046.5,880,783.99,659.25,587.33,523.25]).forEach((w,T)=>{window.setTimeout(()=>d(w,1.55,(T-2.5)*.22,.12),T*115)})},updateSpatial:M,drawWaveform:E,dispose(){a&&clearTimeout(a),i&&i.close().catch(()=>{})}}}function Nr(i){let e=i;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}function Br(i){let e=i;for(;e;){if(e.userData&&e.userData.clipIgnore)return!0;e=e.parent}return!1}function i0(i,e=64,t=[]){let n=i.geometry;if(!n||!n.attributes||!n.attributes.position)return t;let s=n.attributes.position,o=s.count;if(o===0)return t;let r=Math.max(1,Math.floor(o/e)),a=new z;for(let l=0;l<o;l+=r)a.fromBufferAttribute(s,l).applyMatrix4(i.matrixWorld),t.push(a.clone());return t}function gE(i,e=.04){let t=new Ln,n=new Ln,s=!1;return i.traverse(o=>{!o.isMesh||!Nr(o)||Br(o)||o.material&&o.material.transparent&&o.material.opacity<.35||o.geometry&&(o.geometry.boundingBox||o.geometry.computeBoundingBox(),n.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld),n.isEmpty()||(t.union(n),s=!0))}),!s||t.isEmpty()||e>0&&(t.expandByVector(new z(-e,-e*.5,-e)),t.min.x>=t.max.x||t.min.y>=t.max.y||t.min.z>=t.max.z)?null:t}function yE(i,e){let t=Math.min(i.max.x,e.max.x)-Math.max(i.min.x,e.min.x),n=Math.min(i.max.y,e.max.y)-Math.max(i.min.y,e.min.y),s=Math.min(i.max.z,e.max.z)-Math.max(i.min.z,e.min.z);if(t<=0||n<=0||s<=0)return null;let o=Math.min(t,n,s),r=new z((Math.max(i.min.x,e.min.x)+Math.min(i.max.x,e.max.x))*.5,(Math.max(i.min.y,e.min.y)+Math.min(i.max.y,e.max.y))*.5,(Math.max(i.min.z,e.min.z)+Math.min(i.max.z,e.max.z))*.5);return{depth:o,overlap:[t,n,s],center:r}}function Os(i,e){if(!e)return{visibleInCamera:!0,ndc:null};let t=i.clone().project(e);return{visibleInCamera:t.z>=-1&&t.z<=1&&Math.abs(t.x)<=1.02&&Math.abs(t.y)<=1.02,ndc:[Number(t.x.toFixed(3)),Number(t.y.toFixed(3)),Number(t.z.toFixed(3))]}}function o0(i){let{bookRoot:e,leftPageSurface:t,rightPageSurface:n,spineCenterGroup:s,fxRoot:o,bookAngleDeg:r,bookHalfW:a,bookDepth:l,camera:c=null,label:h=`angle=${r}`,backTol:u=.05,overflowTol:d=.08,overlapTol:f=.14,checkSolidOverlap:m=!0}=i;e.updateMatrixWorld(!0),o&&o.updateMatrixWorld(!0);let v=t.matrixWorld.clone().invert(),g=n.matrixWorld.clone().invert(),p=[],M=(w,T,S)=>{let _=w.get(T);(!_||S.depth>_.depth)&&w.set(T,S)},E=new Map,y=new Map;if(r<=5){let w=[{tag:"left-content",node:t},{tag:"right-content",node:n},{tag:"spine-content",node:s}];for(let T of w)T.node&&T.node.traverse(S=>{if(!(!S.isMesh||Br(S))&&Nr(S)){let _=new z;S.getWorldPosition(_),p.push({kind:"closed-leak",label:h,subject:S.name||T.tag,target:"closed-cover",depth:1,worldPos:[_.x,_.y,_.z],...Os(_,c),message:`0\xB0 \u5408\u62E2\u6001\u4E0B\u4ECD\u5B58\u5728\u53EF\u89C1\u5185\u90E8\u7F51\u683C ${S.name||T.tag}`})}});return p}let b=(w,T)=>{let S=T==="left"?v:g;w.traverse(_=>{if(!_.isMesh||!Nr(_)||Br(_))return;let x=s0(_)||`${T}-mesh`,P=i0(_,48);for(let k of P){let U=k.clone().applyMatrix4(S);if(U.y<-u){let R=-U.y,F=Os(k,c);M(E,`${T}:${x}`,{kind:"book-back",label:h,subject:x,target:`${T}-book-back`,depth:R,worldPos:[k.x,k.y,k.z],...F,message:`${x} \u7A7F\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u80CC\u9762 depth=${R.toFixed(3)}`})}if(r>=165){let R=Math.abs(U.x)-(a+d),F=Math.abs(U.z)-(l*.5+d),V=Math.max(R,F);if(V>0){let $=Os(k,c);M(y,`${T}:${x}`,{kind:"page-overflow",label:h,subject:x,target:`${T}-page-edge`,depth:V,worldPos:[k.x,k.y,k.z],...$,message:`${x} \u6EA2\u51FA${T==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u8FB9\u7F18 over=${V.toFixed(3)}`})}}else{let R=T==="left"?U.x-.18:-.18-U.x;if(R>d){let F=Os(k,c);M(E,`${T}-cross:${x}`,{kind:"vfold-clip",label:h,subject:x,target:`${T==="left"?"right":"left"}-page-plane`,depth:R,worldPos:[k.x,k.y,k.z],...F,message:`${x} \u7FFB\u4E66\u65F6\u8D8A\u8FC7\u4E66\u810A\u4E2D\u7F1D cross=${R.toFixed(3)}`})}}}})};b(t,"left"),b(n,"right"),s&&r>=25&&s.traverse(w=>{if(!w.isMesh||!Nr(w)||Br(w))return;let T=s0(w)||"vfold-tree",S=i0(w,36);for(let _ of S){let x=_.clone().applyMatrix4(v),P=_.clone().applyMatrix4(g);if(x.x<-.12&&x.y<-.14){let k=-x.y;M(E,`vfold-l:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"left-page-back",depth:k,worldPos:[_.x,_.y,_.z],...Os(_,c),message:`${T} \u7A7F\u5165\u5DE6\u4E66\u9875\u80CC\u9762 depth=${k.toFixed(3)}`})}if(P.x>.12&&P.y<-.14){let k=-P.y;M(E,`vfold-r:${T}`,{kind:"vfold-clip",label:h,subject:T,target:"right-page-back",depth:k,worldPos:[_.x,_.y,_.z],...Os(_,c),message:`${T} \u7A7F\u5165\u53F3\u4E66\u9875\u80CC\u9762 depth=${k.toFixed(3)}`})}}});for(let w of E.values())p.push(w);for(let w of y.values())p.push(w);if(m&&r>=165){let w=[],T=new Set,S=_=>{_&&_.traverse(x=>{if(!x.userData||!x.userData.clipEntity||T.has(x)||!Nr(x)||Br(x))return;T.add(x);let P=gE(x,Number(x.userData.clipShrink??.05));P&&w.push({name:x.userData.clipEntity,category:x.userData.clipCategory||"solid",allowWith:x.userData.clipAllowWith||[],box:P})})};S(t),S(n),S(s),S(o);for(let _=0;_<w.length;_++)for(let x=_+1;x<w.length;x++){let P=w[_],k=w[x];if(vE(P,k))continue;let U=yE(P.box,k.box);if(!U||U.depth<f)continue;let R=Os(U.center,c);p.push({kind:"solid-overlap",label:h,subject:P.name,target:k.name,depth:U.depth,overlap:U.overlap.map(F=>Number(F.toFixed(3))),worldPos:[U.center.x,U.center.y,U.center.z],...R,message:`\u5B9E\u4F53\u7A7F\u6A21 ${P.name} <-> ${k.name} depth=${U.depth.toFixed(3)}`})}}return p}function s0(i){let e=i;for(;e;){if(e.userData&&e.userData.clipEntity)return e.userData.clipEntity;e=e.parent}return null}function vE(i,e){return!!(i.name===e.name||i.allowWith.includes(e.name)||e.allowWith.includes(i.name)||i.allowWith.includes(e.category)||e.allowWith.includes(i.category)||i.category==="train"&&e.category==="train"||i.category==="pine"&&e.category==="pine"||i.category==="plaza"&&e.category==="plaza")}function r0(i){let e=new Ce;e.name="clipping-debug-markers",e.userData.clipIgnore=!0,i.add(e);let t=new Je(.22,12,12),n=new ht({color:16722731,transparent:!0,opacity:.82,depthTest:!1});return{show(s){this.clear();for(let o of s){let r=new D(t,n);r.position.set(o.worldPos[0],o.worldPos[1],o.worldPos[2]),r.renderOrder=999,e.add(r)}},clear(){for(;e.children.length>0;)e.remove(e.children[0])}}}var a0={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',sliders:'<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>',orbit:'<path d="M4.5 12a7.5 3.6 0 1 0 15 0a7.5 3.6 0 1 0 -15 0"/><path d="M12 4.5a7.5 7.5 0 0 1 6.7 4.2"/><path d="M16.2 8.7h2.7V6"/>',map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',soundOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 5.2L12 7.2l2.5-2M9.5 18.8L12 16.8l2.5 2"/>',book:'<path d="M12 6.5c-2.2-1.6-5.2-2-8-1.5v12.5c2.8-.5 5.8-.1 8 1.5 2.2-1.6 5.2-2 8-1.5V5c-2.8-.5-5.8-.1-8 1.5z"/><path d="M12 6.5V19"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',moon:'<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a5.8 5.8 0 0 0 10 10z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 4.2 1.8c-.9.7-1.8 1.2-1.8 2.4"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',scissors:'<circle cx="6.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="16.5" r="2.5"/><path d="M8.6 9L19 16.5M8.6 15L19 7.5"/>',play:'<path d="M7.5 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.8" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/>',prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',layers:'<path d="M12 4l8 4.2-8 4.3-8-4.3z"/><path d="M4 12.2l8 4.2 8-4.2"/><path d="M4 16.2l8 4.2 8-4.2"/>',pin:'<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',spark:'<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8z"/>',whistle:'<path d="M4 14.5a5 5 0 1 1 8.5 3.6H4z"/><path d="M12.5 12H20l-2-3h-5.5"/><path d="M16 5.5v2M19.5 6.5l-1.3 1.3"/>',compass:'<circle cx="12" cy="12" r="9"/><polygon points="12,6 14.4,12 12,18 9.6,12" fill="currentColor" stroke="none" opacity="0.22"/><path d="M12 6l2.4 6L12 18l-2.4-6z"/>'};function bt(i){return`<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${a0[i]||a0.spark}</svg></span>`}function l0(i){i.innerHTML=`
    <div class="app-shell">
      <!-- \u9876\u90E8\u5BFC\u822A\u680F (56px) -->
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn mobile-only" id="btn-left-drawer" aria-label="\u6253\u5F00\u624B\u4F5C\u5BFC\u89C8">
            ${bt("menu")}
          </button>
          <div class="brand">
            <span class="brand-mark" aria-hidden="true">${bt("book")}</span>
            <span class="brand-title">\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2</span>
          </div>
          <span class="status-pill" id="mode-badge">\u81EA\u7531\u73AF\u7ED5</span>
        </div>

        <div class="topbar-right">
          <button type="button" class="pill-btn" id="btn-toggle-theme" title="\u5E73\u6ED1\u8F6C\u6362\u573A\u666F\u98CE\u683C\uFF08\u5FEB\u6377\u952E T\uFF09">
            ${bt("spark")}
            <span class="pill-label">\u84B8\u6C7D\u670B\u514B</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-book" title="\u7FFB\u5F00\u6216\u5408\u4E0A\u7ACB\u4F53\u4E66">
            ${bt("book")}
            <span class="pill-label">\u5408\u4E0A\u7ACB\u4F53\u4E66</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-daynight" title="\u4E00\u952E\u5207\u6362\u663C\u591C\u6C1B\u56F4">
            ${bt("moon")}
            <span class="pill-label">\u96EA\u591C\u6A21\u5F0F</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-audio" title="\u5F00\u542F\u6216\u5173\u95ED\u7A7A\u95F4\u97F3\u6548">
            ${bt("soundOff")}
            <span class="pill-label">\u97F3\u6548\u5173\u95ED</span>
          </button>
          <button type="button" class="icon-btn" id="btn-help" title="\u64CD\u4F5C\u6307\u5357" aria-label="\u64CD\u4F5C\u6307\u5357">
            ${bt("help")}
          </button>
          <button type="button" class="icon-btn mobile-only" id="btn-right-drawer" aria-label="\u6253\u5F00\u63A7\u5236\u9762\u677F">
            ${bt("sliders")}
          </button>
        </div>
      </header>

      <div class="workspace">
        <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>

        <!-- \u5DE6\u4FA7\u624B\u4F5C\u5BFC\u89C8\u680F (248px) -->
        <aside class="sidebar-left" id="sidebar-left" aria-label="\u624B\u4F5C\u5BFC\u89C8">
          <div class="drawer-head mobile-only">
            <span class="panel-heading">\u624B\u4F5C\u5BFC\u89C8</span>
            <button type="button" class="icon-btn" id="btn-close-left" aria-label="\u5173\u95ED\u5BFC\u89C8">${bt("close")}</button>
          </div>

          <section class="nav-section">
            <h2 class="section-label">\u6838\u5FC3\u6A21\u5F0F</h2>
            <nav class="mode-list" aria-label="\u4E3B\u5BFC\u822A\u6A21\u5F0F">
              <button type="button" class="mode-item is-active" data-nav="overview">
                ${bt("orbit")}
                <span>\u7FFB\u5F00\u5168\u666F</span>
              </button>
              <button type="button" class="mode-item" data-nav="tour">
                ${bt("map")}
                <span>\u7EB8\u827A\u6F2B\u6E38</span>
              </button>
              <button type="button" class="mode-item" data-nav="sounds">
                ${bt("sound")}
                <span>\u624B\u5DE5\u4F5C\u574A\u58F0\u6548</span>
              </button>
              <button type="button" class="mode-item" data-nav="weather">
                ${bt("snow")}
                <span>\u526A\u7EB8\u5929\u6C14</span>
              </button>
            </nav>
          </section>

          <section class="nav-section">
            <h2 class="section-label">\u5730\u6807\u901F\u89C8</h2>
            <ul class="landmark-list" id="landmark-list">
              ${An.map(o=>`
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
              <button type="button" class="mini-btn" id="btn-tour-prev" aria-label="\u4E0A\u4E00\u7AD9">${bt("prev")}</button>
              <button type="button" class="mini-btn" id="btn-tour-play" aria-label="\u81EA\u52A8\u64AD\u653E/\u6682\u505C">${bt("pause")}</button>
              <span class="tour-status" id="tour-status">01 / 06 \xB7 \u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811</span>
              <button type="button" class="mini-btn" id="btn-tour-next" aria-label="\u4E0B\u4E00\u7AD9">${bt("next")}</button>
              <button type="button" class="mini-btn" id="btn-tour-exit" aria-label="\u9000\u51FA\u6F2B\u6E38">${bt("close")}</button>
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
              <button type="button" class="hud-btn" id="btn-zoom-in" title="\u653E\u5927\u89C6\u89D2" aria-label="\u653E\u5927">${bt("plus")}</button>
              <span class="hud-zoom-val" id="hud-zoom">1.8x</span>
              <button type="button" class="hud-btn" id="btn-zoom-out" title="\u7F29\u5C0F\u89C6\u89D2" aria-label="\u7F29\u5C0F">${bt("minus")}</button>
              <button type="button" class="hud-btn" id="btn-reset-view" title="\u590D\u4F4D\u5168\u666F\u89C6\u89D2" aria-label="\u590D\u4F4D\u89C6\u89D2">${bt("reset")}</button>
            </div>

            <!-- \u6298\u7EB8\u5C55\u5F00\u5F0F\u4FE1\u606F\u5361\uFF08Sheet [07/10]\uFF0C\u5DE6\u53F3\u81EA\u52A8\u53CD\u5411\u505C\u9760\u907F\u514D\u906E\u6321\u76EE\u6807\uFF09 -->
            <article class="story-card" id="story-card" hidden aria-live="polite">
              <span class="card-tape" aria-hidden="true"></span>
              <button type="button" class="card-close" id="btn-card-close" aria-label="\u5173\u95ED\u6545\u4E8B\u5361">${bt("close")}</button>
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
                  ${bt("spark")}
                  <span id="card-action-label">\u594F\u54CD\u516B\u97F3\u76D2</span>
                </button>
                <button type="button" class="secondary-btn" id="btn-card-sound" title="\u8BD5\u542C\u5730\u6807\u7A7A\u95F4\u97F3\u6548">
                  ${bt("sound")}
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
                ${bt("orbit")}
                <span>\u73AF\u7ED5</span>
              </button>
              <button type="button" class="dock-btn" id="btn-replay-open" title="\u4ECE 0\xB0 \u91CD\u64AD\u7ACB\u4F53\u4E66\u5F39\u51FA\u52A8\u753B">
                ${bt("book")}
                <span>\u91CD\u64AD\u7FFB\u4E66</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-home" title="\u56DE\u5230\u5168\u666F\u4E3B\u9875">
                ${bt("home")}
                <span>\u5168\u666F</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-blueprint" title="\u6298\u75D5\u88C1\u5207\u84DD\u56FE" aria-pressed="false">
                ${bt("scissors")}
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
            <button type="button" class="icon-btn" id="btn-close-right" aria-label="\u5173\u95ED\u63A7\u5236\u9762\u677F">${bt("close")}</button>
          </div>

          <div class="control-scroll" id="control-scroll">
            <!-- \u5206\u533A 0\uFF1A\u573A\u666F\u98CE\u683C\u53D8\u6362\uFF08\u53EF\u6269\u5C55\u591A\u98CE\u683C\u4E3B\u9898\uFF09 -->
            <section class="ctrl-section" id="section-theme">
              <div class="ctrl-head">
                <h2 class="section-label">\u573A\u666F\u98CE\u683C\u53D8\u6362</h2>
                <span class="phase-tag" id="theme-phase-tag">\u7AE5\u8BDD\u7EB8\u827A</span>
              </div>

              <div class="btn-themes">
                <button type="button" class="secondary-btn is-full is-active" data-theme-btn="papercraft">
                  <span>\u7AE5\u8BDD\u7EB8\u827A</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="steampunk">
                  <span>\u84B8\u6C7D\u670B\u514B</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="constellation">
                  <span>\u661F\u7A7A\u661F\u5EA7</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="candyland">
                  <span>\u7CD6\u679C\u59DC\u997C</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="inkwinter">
                  <span>\u6C34\u58A8\u96EA\u97F5</span>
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
                  ${bt("pause")}
                  <span>\u6682\u505C\u673A\u5173</span>
                </button>
                <button type="button" class="crimson-btn is-full" id="btn-train-whistle">
                  ${bt("whistle")}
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
          <button type="button" class="icon-btn" id="btn-help-close" aria-label="\u5173\u95ED\u6307\u5357">${bt("close")}</button>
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
  `;let e=i.querySelector("#exploded-label-layer"),t=an.map(o=>{let r=document.createElement("span");return r.className="layer-tag",r.textContent=o.name,r.hidden=!0,e.appendChild(r),{layer:o,el:r}}),n=o=>i.querySelector(o),s=null;return{el:{viewport:n("#viewport-frame"),canvas:n("#scene-canvas"),waveform:n("#waveform-canvas"),modeBadge:n("#mode-badge"),sidebarLeft:n("#sidebar-left"),sidebarRight:n("#sidebar-right"),drawerBackdrop:n("#drawer-backdrop"),btnLeftDrawer:n("#btn-left-drawer"),btnRightDrawer:n("#btn-right-drawer"),btnCloseLeft:n("#btn-close-left"),btnCloseRight:n("#btn-close-right"),btnToggleBook:n("#btn-toggle-book"),btnToggleTheme:n("#btn-toggle-theme"),btnToggleDayNight:n("#btn-toggle-daynight"),themeButtons:Array.from(i.querySelectorAll("[data-theme-btn]")),themePhaseTag:n("#theme-phase-tag"),sliderThemeMorph:n("#slider-theme-morph"),valThemeMorph:n("#val-theme-morph"),btnToggleAudio:n("#btn-toggle-audio"),btnHelp:n("#btn-help"),btnHelpClose:n("#btn-help-close"),helpModal:n("#help-modal"),navButtons:Array.from(i.querySelectorAll("[data-nav]")),landmarkButtons:Array.from(i.querySelectorAll(".landmark-item")),tourBar:n("#tour-bar"),tourStatus:n("#tour-status"),btnTourPrev:n("#btn-tour-prev"),btnTourPlay:n("#btn-tour-play"),btnTourNext:n("#btn-tour-next"),btnTourExit:n("#btn-tour-exit"),btnCompass:n("#btn-compass"),compassNeedle:n("#compass-needle"),hudPitch:n("#hud-pitch"),hudZoom:n("#hud-zoom"),btnZoomIn:n("#btn-zoom-in"),btnZoomOut:n("#btn-zoom-out"),btnResetView:n("#btn-reset-view"),storyCard:n("#story-card"),cardCode:n("#card-code"),cardCategory:n("#card-category"),cardTitle:n("#card-title"),cardIllustration:n("#card-illustration"),cardStory:n("#card-story"),cardCraft:n("#card-craft"),btnCardClose:n("#btn-card-close"),btnCardAction:n("#btn-card-action"),cardActionLabel:n("#card-action-label"),btnCardSound:n("#btn-card-sound"),btnAutoOrbit:n("#btn-auto-orbit"),btnReplayOpen:n("#btn-replay-open"),btnDockHome:n("#btn-dock-home"),btnDockBlueprint:n("#btn-dock-blueprint"),sliderTime:n("#slider-time"),timeReadout:n("#time-readout"),timeMarks:Array.from(i.querySelectorAll(".time-mark")),bookPhaseTag:n("#book-phase-tag"),sliderBookAngle:n("#slider-book-angle"),valBookAngle:n("#val-book-angle"),chkExploded:n("#chk-exploded"),sliderExploded:n("#slider-exploded"),valExploded:n("#val-exploded"),chkBlueprint:n("#chk-blueprint"),sliderZoom:n("#slider-zoom"),valZoom:n("#val-zoom"),sliderDof:n("#slider-dof"),valDof:n("#val-dof"),sliderRpm:n("#slider-rpm"),valRpm:n("#val-rpm"),btnKineticsPlay:n("#btn-kinetics-play"),btnTrainWhistle:n("#btn-train-whistle"),chkSnow:n("#chk-snow"),chkConfetti:n("#chk-confetti"),sliderSnowDensity:n("#slider-snow-density"),valSnowDensity:n("#val-snow-density"),sliderWind:n("#slider-wind"),valWind:n("#val-wind"),chkAudioNodes:n("#chk-audio-nodes"),sliderVolMaster:n("#slider-vol-master"),valVolMaster:n("#val-vol-master"),sliderVolMusic:n("#slider-vol-music"),valVolMusic:n("#val-vol-music"),sliderVolAmbient:n("#slider-vol-ambient"),valVolAmbient:n("#val-vol-ambient"),sliderVolSfx:n("#slider-vol-sfx"),valVolSfx:n("#val-vol-sfx"),sectionWeather:n("#section-weather"),sectionAudio:n("#section-audio"),explodedLabelEls:t,toast:n("#toast")},showToast(o){let r=n("#toast");r.textContent=o,r.hidden=!1,r.classList.add("is-visible"),clearTimeout(s),s=window.setTimeout(()=>{r.classList.remove("is-visible"),window.setTimeout(()=>{r.hidden=!0},220)},2400)},syncTimeUI(o){let r=tu(o);n("#slider-time").value=String(o),n("#time-readout").textContent=`${Kf(o)} \xB7 ${r.label}`,i.querySelectorAll(".time-mark").forEach(h=>{let u=Number(h.dataset.hour);h.classList.toggle("is-active",tu(u).key===r.key)});let a=r.key==="night",l=n(".app-shell");l&&(l.dataset.theme=a?"night":"day");let c=n("#btn-toggle-daynight");c.innerHTML=`${bt(a?"sun":"moon")}<span class="pill-label">${a?"\u56DE\u5230\u5348\u540E":"\u96EA\u591C\u6A21\u5F0F"}</span>`},syncBookUI(o){let r=Math.round(o),a=jf(r);n("#slider-book-angle").value=String(r),n("#val-book-angle").textContent=`${r}\xB0`,n("#book-phase-tag").textContent=a.label;let l=n("#btn-toggle-book"),c=r<30;l.innerHTML=`${bt("book")}<span class="pill-label">${c?"\u7FFB\u5F00\u7ACB\u4F53\u4E66":"\u5408\u4E0A\u7ACB\u4F53\u4E66"}</span>`},syncAudioUI(o){let r=n("#btn-toggle-audio");r.classList.toggle("is-active",o),r.innerHTML=`${bt(o?"sound":"soundOff")}<span class="pill-label">${o?"\u97F3\u6548\u5F00\u542F":"\u97F3\u6548\u5173\u95ED"}</span>`},syncThemeUI(o,r,a="papercraft"){let l=Math.round(Math.max(0,Math.min(1,o))*100),c=a!=="papercraft"&&o>=.5,h=c?a:"papercraft",u={papercraft:"\u7AE5\u8BDD\u7EB8\u827A",steampunk:"\u84B8\u6C7D\u670B\u514B",constellation:"\u661F\u7A7A\u661F\u5EA7",candyland:"\u7CD6\u679C\u59DC\u997C",inkwinter:"\u6C34\u58A8\u96EA\u97F5"},d={papercraft:"\u84B8\u6C7D\u670B\u514B",steampunk:"\u661F\u7A7A\u661F\u5EA7",constellation:"\u7CD6\u679C\u59DC\u997C",candyland:"\u6C34\u58A8\u96EA\u97F5",inkwinter:"\u8FD8\u539F\u7EB8\u827A"},f=n(".app-shell");f&&(f.dataset.style=h),n("#slider-theme-morph").value=String(l),n("#val-theme-morph").textContent=`${l}%`,n("#theme-phase-tag").textContent=r||u[h]||"\u7AE5\u8BDD\u7EB8\u827A",i.querySelectorAll("[data-theme-btn]").forEach(v=>{v.classList.toggle("is-active",v.dataset.themeBtn===h)});let m=n("#btn-toggle-theme");if(m){m.classList.toggle("is-active",c);let v=d[h]||"\u5207\u6362\u4E3B\u9898";m.innerHTML=`${bt("spark")}<span class="pill-label">${v}</span>`}},openStoryCard(o,r){if(!o){n("#story-card").hidden=!0;return}n("#card-code").textContent=o.code,n("#card-category").textContent=o.category,n("#card-title").textContent=o.name,n("#card-illustration").innerHTML=tp(o.id),n("#card-story").textContent=o.story,n("#card-craft").textContent=o.craftNote,n("#card-action-label").textContent=o.actionLabel;let a=n("#story-card");a.classList.toggle("dock-left",r>=.5),a.classList.toggle("dock-right",r<.5),a.hidden=!1,a.classList.remove("is-unfolding"),a.offsetWidth,a.classList.add("is-unfolding")},syncCameraHud(o,r,a){let l=eu(o);n("#compass-needle").style.transform=`rotate(${l.toFixed(1)}deg)`;let c=Math.round(90-eu(r));n("#hud-pitch").textContent=`\u4EF0\u89D2 ${c}\xB0`;let h=`${a.toFixed(1)}x`;n("#hud-zoom").textContent=h,n("#val-zoom").textContent=h,n("#slider-zoom").value=a.toFixed(1)},setDrawer(o,r){let a=n("#sidebar-left"),l=n("#sidebar-right"),c=n("#drawer-backdrop");o==="left"?(a.classList.toggle("is-open",r),r&&l.classList.remove("is-open")):o==="right"?(l.classList.toggle("is-open",r),r&&a.classList.remove("is-open")):(a.classList.remove("is-open"),l.classList.remove("is-open")),c.hidden=!(a.classList.contains("is-open")||l.classList.contains("is-open"))}}}var xE=34,Fu=4.6,zu=24,Gu=new z(.4,11.4,21.8),Vu=new z(0,1.35,.25),_E=new z(2.8,15.2,26.8),EE=new z(0,2.9,0);async function ME(){let i=document.getElementById("app");if(!i)return;let e=l0(i),{el:t}=e,n=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent||"")||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),s=n?1:1.75,o=new La({canvas:t.canvas,antialias:!0,powerPreference:"default"});o.setPixelRatio(Math.min(window.devicePixelRatio||1,s)),o.shadowMap.enabled=!0,o.shadowMap.type=n?il:Lh,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,o.toneMapping=Mr,o.toneMappingExposure=.94,o.outputColorSpace=xt;let r=new Cs,a=new bo(o),l=new ul,c=new D(new Et(18,18),new ht({color:16767382,side:ut}));c.position.set(0,12,6),c.lookAt(0,0,0);let h=new D(new Et(14,10),new ht({color:16759132,side:ut}));h.position.set(12,5,4),h.lookAt(0,0,0);let u=new D(new Et(14,12),new ht({color:3429762,side:ut}));u.position.set(-12,6,-6),u.lookAt(0,0,0),l.add(c,h,u);let d=a.fromScene(l,.04),f=new Cs;f.background=new ve(791590);let m=new D(new Et(18,14),new ht({color:16775922,side:ut}));m.position.set(10,11,10),m.lookAt(0,0,0);let v=new D(new Et(20,20),new ht({color:10665983,side:ut}));v.position.set(0,14,0),v.lookAt(0,0,0);let g=new D(new Et(16,12),new ht({color:8033023,side:ut}));g.position.set(-12,7,-8),g.lookAt(0,0,0);let p=new D(new Et(12,10),new ht({color:16770238,side:ut}));p.position.set(12,3,-4),p.lookAt(0,0,0),f.add(m,v,g,p);let M=a.fromScene(f,.035);r.environment=d.texture,r.environmentIntensity=.26;let E=new cn(36,16/9,.5,85);E.position.copy(Gu);let y=new hl(E,t.canvas);y.target.copy(Vu),y.enableDamping=!0,y.dampingFactor=.065,y.minDistance=Fu,y.maxDistance=xE,y.minPolarAngle=Bs.degToRad(15),y.maxPolarAngle=Bs.degToRad(70),y.autoRotateSpeed=.85,y.update();let b=[],w=Jf(),T=ep(w,b),S=n?2:Math.min(8,o.capabilities.getMaxAnisotropy()||4),_=async()=>{if(window.location.protocol==="file:")return null;try{let ge=await new dl().loadAsync("./assets/env/victorian_studio.hdr?v=23");ge.mapping=ar;let Oe=a.fromEquirectangular(ge);return ge.dispose(),Oe}catch(ge){return fn.warn("\u68DA\u62CD HDRI \u52A0\u8F7D\u5931\u8D25\uFF0C\u7EE7\u7EED\u4F7F\u7528\u7A0B\u5E8F\u5316\u73AF\u5883\u53CD\u5C04",{error:ge?.message||String(ge)}),null}},[x,P,k,U,R,F]=await Promise.all([gp("./assets/models/",S),yp("./assets/models/",S),vp("./assets/models/",S,{isMobile:n}),xp("./assets/models/",S,{isMobile:n}),_p("./assets/models/",S,{isMobile:n}),_()]),V=F?F.texture:d.texture;F&&(r.environment=F.texture,d.dispose()),a.dispose();let $=(ge,Oe=0,$e=0)=>{let pt=Math.max(ge,Oe,$e)>=.35?M.texture:V;r.environment!==pt&&(r.environment=pt)},H=Kp(w,b,{leftPageSurface:T.leftPageSurface,rightPageSurface:T.rightPageSurface,spineCenterGroup:T.spineCenterGroup},x,P,k,U,R),X=Zp(r,w.softDotMap,{isMobile:n}),te=e0(o,r,E),q=n0();r.add(T.deskGroup),r.add(T.bookRoot),r.add(H.worldRoot),ps(T.deskGroup),te.setTiltShift(0);let K=r0(r),he=(ge=!0)=>{let Oe=o0({bookRoot:T.bookRoot,leftPageSurface:T.leftPageSurface,rightPageSurface:T.rightPageSurface,spineCenterGroup:T.spineCenterGroup,fxRoot:H.worldRoot,bookAngleDeg:j,bookHalfW:Ho,bookDepth:fi,camera:E,label:`live angle=${j.toFixed(1)}`}),$e=Oe.filter(Re=>Re.visibleInCamera);return ge&&K.show($e),{total:Oe.length,visible:$e.length,findings:$e}};window.__clippingKit={run:()=>he(!1),highlight:()=>he(!0),clear:()=>K.clear()};let J=!1;t.canvas.addEventListener("webglcontextlost",ge=>{ge.preventDefault(),J=!0,fn.warn("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u7B49\u5F85\u6D4F\u89C8\u5668\u6062\u590D"),e.showToast("\u56FE\u5F62\u6E32\u67D3\u4E0A\u4E0B\u6587\u6682\u65F6\u4E22\u5931\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u2026")}),t.canvas.addEventListener("webglcontextrestored",()=>{J=!1,fn.info("WebGL \u4E0A\u4E0B\u6587\u5DF2\u6062\u590D\uFF0C\u91CD\u65B0\u7F16\u8BD1\u7740\u8272\u5668"),o.compile(r,E),e.showToast("\u753B\u9762\u5DF2\u6062\u590D")}),window.__perfStats=()=>({calls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?o.info.programs.length:0,geometries:o.info.memory.geometries,textures:o.info.memory.textures,contextLost:J});let fe=new URLSearchParams(window.location.search),A=Number(fe.get("hour")),C=(fe.get("theme")||"").trim().toLowerCase(),O=Nu.some(ge=>ge.id===C)?C:"",Y=Number.isFinite(A)&&A>=6&&A<=24?A:14.2,j=O?180:52,ue=O?{active:!1,from:180,to:180,t:1,dur:1.45}:{active:!0,from:52,to:180,t:0,dur:1.45},ee=null,W=null,L=!1,se=!1,Z=!0,ae=0,ye=0,Ae={x:0,y:0};O&&O!=="papercraft"&&(H.setThemeProgress(1,O),$(H.state.constellationProgress,H.state.candylandProgress,H.state.inkwinterProgress));let Ie=X.applyHour(Y,H,H.state.steampunkProgress,H.state.constellationProgress,H.state.candylandProgress,H.state.inkwinterProgress);O&&O!=="papercraft"&&(o.toneMappingExposure=1.06);let B=T.updateOpenAngle(j);H.state.openAngleDeg=j,H.setSteampunkPrewarmVisible(!0),o.compile(r,E),H.setSteampunkPrewarmVisible(!1),e.syncTimeUI(Y),e.syncBookUI(180),e.syncThemeUI(H.state.themeProgress,_l(H.state.themeProgress,H.state.activeStyleId),H.state.themeId);function I(){let ge=E.position.distanceTo(y.target);return 1+Xe((zu-ge)/(zu-Fu),0,1)*9}function ne(ge){let $e=(Xe(ge,1,10)-1)/9,Re=Ne(zu,Fu,$e),pt=new z().subVectors(E.position,y.target).normalize();E.position.copy(y.target).addScaledVector(pt,Re),y.update()}function oe(ge,Oe,$e=1.05){ee={fromPos:E.position.clone(),toPos:new z(...ge),fromTarget:y.target.clone(),toTarget:new z(...Oe),t:0,dur:$e}}function Me(ge,Oe=1.65){ue={active:!0,from:j,to:Xe(ge,0,180),t:0,dur:Oe},q.playPaperRustle(),fn.info("\u64AD\u653E\u7ACB\u4F53\u4E66\u6298\u53E0\u52A8\u753B",{fromDeg:j,toDeg:ge})}function Q(ge,Oe={}){let $e=An.find(ce=>ce.id===ge);if(!$e)return;j<150&&Me(180,1.35),W=ge,H.state.selectedLandmarkId=ge;let Re=ge==="train"?[H.getTrainPosition().x,.75,H.getTrainPosition().z]:[$e.target[0],$e.target[1]+H.getExplodedOffset(ge==="tree"?"tree":ge==="pond"?"terrain":"arch"),$e.target[2]];if(!Oe.skipFly){let ce=ge==="train"?[Re[0]-4.2,3.8,Re[2]+5.2]:$e.cameraPos;oe(ce,Re,1)}let N=(new z(...$e.hotspotPos).project(E).x+1)*.5;e.openStoryCard($e,N),q.playPaperRustle(),t.landmarkButtons.forEach(ce=>ce.classList.toggle("is-active",ce.dataset.landmark===ge)),t.modeBadge.textContent=`\u805A\u7126 \xB7 ${$e.shortName}`,fn.info("\u9009\u4E2D\u5730\u6807\u5E76\u5C55\u5F00\u6545\u4E8B\u5361",{landmarkId:ge})}function Te(){W=null,H.state.selectedLandmarkId=null,e.openStoryCard(null,0),t.landmarkButtons.forEach(ge=>ge.classList.remove("is-active")),se||(t.modeBadge.textContent=H.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5")}function re(){Te(),Se(),oe(Gu.toArray(),Vu.toArray(),1.05),j<170&&Me(180,1.5),e.setDrawer("none",!1),fn.info("\u590D\u4F4D\u81F3\u5168\u666F\u89C6\u89D2")}function pe(){se=!0,Z=!0,ye=0,t.tourBar.hidden=!1,t.btnTourPlay.innerHTML=bt("pause"),t.modeBadge.textContent="\u7EB8\u827A\u6F2B\u6E38\u4E2D",Ee(0),e.setDrawer("none",!1)}function Se(){se=!1,t.tourBar.hidden=!0,t.modeBadge.textContent=H.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"}function Ee(ge){ae=(ge%An.length+An.length)%An.length,ye=0;let Oe=An[ae];t.tourStatus.textContent=`${Oe.code} / 0${An.length} \xB7 ${Oe.name}`,Q(Oe.id)}function He(){let ge=H.state.steampunkProgress,Oe=H.state.constellationProgress,$e=H.state.candylandProgress,Re=H.state.inkwinterProgress;$(Oe,$e,Re),Ie=X.applyHour(Y,H,ge,Oe,$e,Re),o.toneMappingExposure=Ne(.94,1.06,Math.max(ge,Oe,$e,Re)),te.setBloomForNight(Ie)}function Be(ge){Y=Xe(ge,6,24),He(),e.syncTimeUI(Y)}te.setBloomForNight(Ie);function ze(ge){let Oe={steampunk:H.steampunkAvailable,constellation:H.constellationAvailable,candyland:H.candylandAvailable,inkwinter:H.inkwinterAvailable};if(ge!=="papercraft"&&!Oe[ge]){e.showToast("\u8BE5\u4E3B\u9898\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}j<150&&Me(180,1.35),H.setTheme(ge),ge==="constellation"?(q.playCelestialMorph(!0),e.showToast("\u6B63\u5728\u70B9\u4EAE\u5341\u4E8C\u5BAB\u661F\u76D8\u4E0E\u94F6\u6CB3\uFF0C\u8FC7\u6E21\u81F3\u661F\u7A7A\u661F\u5EA7\u5947\u5883\u2026")):ge==="steampunk"?(q.playClockworkMorph(!0),e.showToast("\u6B63\u5728\u542F\u52A8\u53D1\u6761\u673A\u68B0\uFF0C\u8FC7\u6E21\u81F3\u84B8\u6C7D\u670B\u514B\u573A\u666F\u2026")):ge==="candyland"?(q.playCandyMorph(!0),e.showToast("\u6B63\u5728\u51DD\u7ED3\u5976\u6CB9\u7CD6\u971C\u4E0E\u68D2\u68D2\u7CD6\uFF0C\u8FC7\u6E21\u81F3\u7CD6\u679C\u59DC\u997C\u4ED9\u5883\u2026")):ge==="inkwinter"?(q.playInkWinterMorph(!0),e.showToast("\u6B63\u5728\u94FA\u5C55\u5BA3\u7EB8\u5C71\u6C34\u4E0E\u7EA2\u706F\u7B3C\uFF0C\u8FC7\u6E21\u81F3\u6C34\u58A8\u96EA\u97F5\u51AC\u666F\u2026")):(q.playCelestialMorph(!1),e.showToast("\u6B63\u5728\u6536\u8D77\u4E3B\u9898\u673A\u5173\uFF0C\u8FD8\u539F\u7AE5\u8BDD\u7EB8\u827A\u5723\u8BDE\u2026")),fn.info("\u89E6\u53D1\u573A\u666F\u98CE\u683C\u8FC7\u6E21",{themeId:ge})}function Ue(){let ge=Nu.map(Re=>Re.id).filter(Re=>Re==="papercraft"||Re==="steampunk"&&H.steampunkAvailable||Re==="constellation"&&H.constellationAvailable||Re==="candyland"&&H.candylandAvailable||Re==="inkwinter"&&H.inkwinterAvailable),Oe=ge.indexOf(H.state.themeId),$e=ge[(Oe+1)%ge.length];ze($e)}function ie(ge){let Oe=An.find(Re=>Re.id===ge);if(!Oe)return;let $e=H.triggerAction(Oe.actionKind);e.showToast($e),Oe.actionKind==="train-whistle"?q.playTrainWhistle():Oe.actionKind==="tree-music"?q.playMusicChord():Oe.actionKind==="market-cheer"||Oe.actionKind==="pond-twirl"?q.playBellBurst():q.playPaperRustle(),fn.info("\u89E6\u53D1\u5730\u6807\u4E92\u52A8\u673A\u5173",{landmarkId:ge,action:Oe.actionKind})}t.btnLeftDrawer.addEventListener("click",()=>e.setDrawer("left",!0)),t.btnRightDrawer.addEventListener("click",()=>e.setDrawer("right",!0)),t.btnCloseLeft.addEventListener("click",()=>e.setDrawer("left",!1)),t.btnCloseRight.addEventListener("click",()=>e.setDrawer("right",!1)),t.drawerBackdrop.addEventListener("click",()=>e.setDrawer("none",!1)),t.btnToggleTheme.addEventListener("click",Ue),t.themeButtons.forEach(ge=>{ge.addEventListener("click",()=>ze(ge.dataset.themeBtn))}),t.sliderThemeMorph.addEventListener("input",ge=>{let Oe=Number(ge.target.value)/100,$e=H.state.activeStyleId||"steampunk";!{steampunk:H.steampunkAvailable,constellation:H.constellationAvailable,candyland:H.candylandAvailable,inkwinter:H.inkwinterAvailable}[$e]&&Oe>0||(H.setThemeProgress(Oe,$e),He(),e.syncThemeUI(Oe,_l(Oe,$e),H.state.themeId))}),t.btnToggleBook.addEventListener("click",()=>{let ge=j<90?180:0;Me(ge,1.55),ge===0&&Te()}),t.btnToggleDayNight.addEventListener("click",()=>{let ge=Y>=19?13.5:22;Be(ge),fn.info("\u4E00\u952E\u5207\u6362\u663C\u591C",{hour:ge})}),t.btnToggleAudio.addEventListener("click",async()=>{let ge=await q.toggle();e.syncAudioUI(ge),e.showToast(ge?"\u5DF2\u5F00\u542F\u7A7A\u95F4\u516B\u97F3\u76D2\u4E0E\u51AC\u65E5\u97F3\u666F":"\u5DF2\u9759\u97F3\u7A7A\u95F4\u97F3\u666F")}),t.btnHelp.addEventListener("click",()=>{t.helpModal.hidden=!1}),t.btnHelpClose.addEventListener("click",()=>{t.helpModal.hidden=!0}),t.helpModal.addEventListener("click",ge=>{ge.target===t.helpModal&&(t.helpModal.hidden=!0)}),t.navButtons.forEach(ge=>{ge.addEventListener("click",()=>{t.navButtons.forEach($e=>$e.classList.remove("is-active")),ge.classList.add("is-active");let Oe=ge.dataset.nav;Oe==="overview"?re():Oe==="tour"?pe():Oe==="sounds"?(H.state.showAudioNodes=!0,t.chkAudioNodes.checked=!0,q.toggle(!0).then($e=>e.syncAudioUI($e)),t.sectionAudio.scrollIntoView({behavior:"smooth",block:"center"}),e.setDrawer("right",!0),e.showToast("\u5DF2\u6FC0\u6D3B 3D \u7A7A\u95F4\u97F3\u6E90\u8109\u51B2\u5149\u5708")):Oe==="weather"&&(H.state.snowEnabled=!0,H.state.confettiMode=!H.state.confettiMode,t.chkSnow.checked=!0,t.chkConfetti.checked=H.state.confettiMode,t.sectionWeather.scrollIntoView({behavior:"smooth",block:"center"}),e.showToast(H.state.confettiMode?"\u5DF2\u5207\u6362\u4E3A\u526A\u7EB8\u5F69\u5C51\u6C1B\u56F4":"\u5DF2\u5207\u6362\u4E3A\u51AC\u65E5\u7ED2\u96EA\u6C1B\u56F4"))})}),t.landmarkButtons.forEach(ge=>{ge.addEventListener("click",()=>{Q(ge.dataset.landmark),e.setDrawer("none",!1)})}),t.btnTourPrev.addEventListener("click",()=>Ee(ae-1)),t.btnTourNext.addEventListener("click",()=>Ee(ae+1)),t.btnTourExit.addEventListener("click",()=>{Se(),Te()}),t.btnTourPlay.addEventListener("click",()=>{Z=!Z,t.btnTourPlay.innerHTML=bt(Z?"pause":"play")}),t.btnCardClose.addEventListener("click",Te),t.btnCardAction.addEventListener("click",()=>{W&&ie(W)}),t.btnCardSound.addEventListener("click",async()=>{if(!q.state.enabled){let ge=await q.toggle(!0);e.syncAudioUI(ge)}W==="train"?q.playTrainWhistle():W==="tree"?q.playMusicChord():q.playBellBurst()}),t.btnCompass.addEventListener("click",()=>{let ge=E.position.distanceTo(y.target),Oe=y.getPolarAngle(),$e=y.target.clone(),Re=[$e.x,$e.y+Math.cos(Oe)*ge,$e.z+Math.sin(Oe)*ge];oe(Re,$e.toArray(),.75)}),t.btnZoomIn.addEventListener("click",()=>ne(I()+1)),t.btnZoomOut.addEventListener("click",()=>ne(I()-1)),t.btnResetView.addEventListener("click",re),t.btnAutoOrbit.addEventListener("click",()=>{y.autoRotate=!y.autoRotate,t.btnAutoOrbit.setAttribute("aria-pressed",String(y.autoRotate)),t.btnAutoOrbit.classList.toggle("is-active",y.autoRotate)}),t.btnReplayOpen.addEventListener("click",()=>{Te(),j=0,T.updateOpenAngle(0),H.state.openAngleDeg=0,Me(180,2)}),t.btnDockHome.addEventListener("click",re);let _e=ge=>{L=ge!==void 0?ge:!L,H.setFoldBlueprintVisible(L),t.chkBlueprint.checked=L,t.btnDockBlueprint.setAttribute("aria-pressed",String(L)),t.btnDockBlueprint.classList.toggle("is-active",L),fn.info("\u5207\u6362\u6298\u75D5\u88C1\u5207\u84DD\u56FE",{visible:L})};t.btnDockBlueprint.addEventListener("click",()=>_e()),t.chkBlueprint.addEventListener("change",ge=>_e(ge.target.checked)),t.sliderTime.addEventListener("input",ge=>Be(Number(ge.target.value))),t.timeMarks.forEach(ge=>{ge.addEventListener("click",()=>{Be(Number(ge.dataset.hour)),fn.info("\u5207\u6362\u663C\u591C\u5173\u952E\u5E27",{label:ge.textContent,hour:Number(ge.dataset.hour)})})}),t.sliderBookAngle.addEventListener("input",ge=>{ue.active=!1,j=Number(ge.target.value),B=T.updateOpenAngle(j),H.state.openAngleDeg=j,e.syncBookUI(j)});let Fe=ge=>{let Oe=Xe(ge,0,100),$e=H.state.targetExplodedAmount<=.05;Oe>5&&j<176&&Me(180,.9),H.state.targetExplodedAmount=Oe/100,t.sliderExploded.value=String(Oe),t.valExploded.textContent=`${Oe}%`,t.chkExploded.checked=Oe>2,!W&&!se&&(t.modeBadge.textContent=Oe>5?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"),$e&&Oe>=50?(Te(),oe(_E.toArray(),EE.toArray(),.9)):!$e&&Oe===0&&!W&&oe(Gu.toArray(),Vu.toArray(),.85)};t.chkExploded.addEventListener("change",ge=>Fe(ge.target.checked?100:0)),t.sliderExploded.addEventListener("input",ge=>Fe(Number(ge.target.value))),t.sliderZoom.addEventListener("input",ge=>ne(Number(ge.target.value))),t.sliderDof.addEventListener("input",ge=>{let Oe=Number(ge.target.value);t.valDof.textContent=`${Oe}%`,te.setTiltShift(Oe/100)}),t.sliderRpm.addEventListener("input",ge=>{let Oe=Number(ge.target.value);H.state.rpm=Oe,t.valRpm.textContent=`${Oe} RPM`}),t.btnKineticsPlay.addEventListener("click",()=>{H.state.playing=!H.state.playing,t.btnKineticsPlay.innerHTML=`${bt(H.state.playing?"pause":"play")}<span>${H.state.playing?"\u6682\u505C\u673A\u5173":"\u542F\u52A8\u673A\u5173"}</span>`,fn.info("\u5207\u6362\u673A\u5173\u542F\u505C",{playing:H.state.playing})}),t.btnTrainWhistle.addEventListener("click",()=>ie("train")),t.chkSnow.addEventListener("change",ge=>{H.state.snowEnabled=ge.target.checked}),t.chkConfetti.addEventListener("change",ge=>{H.state.confettiMode=ge.target.checked}),t.sliderSnowDensity.addEventListener("input",ge=>{let Oe=Number(ge.target.value);H.state.snowDensity=Oe/100,t.valSnowDensity.textContent=`${Oe}%`}),t.sliderWind.addEventListener("input",ge=>{let Oe=Number(ge.target.value);H.state.windSpeed=Oe/100,t.valWind.textContent=`${Oe}%`}),t.chkAudioNodes.addEventListener("change",ge=>{H.state.showAudioNodes=ge.target.checked});let G=(ge,Oe,$e)=>{ge.addEventListener("input",Re=>{let pt=Number(Re.target.value);Oe.textContent=`${pt}%`,q.setVolumes({[$e]:pt/100})})};G(t.sliderVolMaster,t.valVolMaster,"master"),G(t.sliderVolMusic,t.valVolMusic,"music"),G(t.sliderVolAmbient,t.valVolAmbient,"ambient"),G(t.sliderVolSfx,t.valVolSfx,"sfx");let me=new tl,le=new De,xe=(ge,Oe)=>{let $e=t.canvas.getBoundingClientRect();le.x=(ge-$e.left)/$e.width*2-1,le.y=-((Oe-$e.top)/$e.height)*2+1,me.setFromCamera(le,E);let Re=me.intersectObjects(H.interactiveMeshes,!1);return Re.length>0&&Re[0].object.userData.landmarkId||null};t.canvas.addEventListener("pointerdown",ge=>{Ae={x:ge.clientX,y:ge.clientY},ee=null}),t.canvas.addEventListener("pointerup",ge=>{if(Math.hypot(ge.clientX-Ae.x,ge.clientY-Ae.y)>6)return;let $e=xe(ge.clientX,ge.clientY);$e&&Q($e)});let Le=0;t.canvas.addEventListener("pointermove",ge=>{if(ge.buttons!==0||H.state.themeAnimActive||ue.active)return;let Oe=performance.now();if(Oe-Le<60)return;Le=Oe;let $e=xe(ge.clientX,ge.clientY);t.canvas.style.cursor=$e?"pointer":"grab"}),t.canvas.addEventListener("dblclick",ge=>{let Oe=xe(ge.clientX,ge.clientY);Oe?Q(Oe):re()}),window.addEventListener("keydown",ge=>{if(!(ge.target&&["INPUT","TEXTAREA"].includes(ge.target.tagName)))if(ge.key==="Escape")t.helpModal.hidden?W&&Te():t.helpModal.hidden=!0;else if(ge.code==="Space")ge.preventDefault(),t.btnKineticsPlay.click();else if(ge.key==="t"||ge.key==="T")Ue();else if(ge.key>="1"&&ge.key<="6"){let Oe=Number(ge.key)-1;An[Oe]&&Q(An[Oe].id)}else se&&ge.key==="ArrowRight"?Ee(ae+1):se&&ge.key==="ArrowLeft"&&Ee(ae-1)}),new URLSearchParams(window.location.search).get("clipping")==="1"&&window.setTimeout(()=>{let ge=he(!0);fn.info("\u7A7F\u6A21\u8C03\u8BD5\u6A21\u5F0F\u626B\u63CF\u5B8C\u6210",{visible:ge.visible,total:ge.total})},1800);let ke=window.innerWidth<=1120,Ke=1280,dt=720;function ft(){let ge=window.innerWidth<=1120;ge&&!ke&&e.setDrawer("none",!1),ke=ge;let Oe=t.viewport.getBoundingClientRect(),$e=Math.max(1,Math.floor(Oe.width)),Re=Math.max(1,Math.floor(Oe.height)),pt=Math.min(window.devicePixelRatio||1,s),N=$e/Re;Ke=$e,dt=Re,E.aspect=N,E.fov=N<.75?56:N<1?48:36,E.updateProjectionMatrix(),o.setPixelRatio(pt),o.setSize($e,Re,!1),te.resize($e,Re,pt)}new ResizeObserver(ft).observe(t.viewport),window.addEventListener("resize",ft),ft();let lt=new z,$t=new Po,en=0;function _n(){let ge=H.state.explodedAmount>.25;for(let Oe of t.explodedLabelEls)if(Oe.el.hidden=!ge,!!ge)if(lt.set(Oe.layer.labelPos[0],Oe.layer.offsetY*H.state.explodedAmount+.5,Oe.layer.labelPos[2]),lt.project(E),lt.z>-1&&lt.z<1){let $e=Xe((lt.x*.5+.5)*Ke,86,Ke-86),Re=Xe((-lt.y*.5+.5)*dt,26,dt-26);Oe.el.style.transform=`translate(${$e.toFixed(1)}px, ${Re.toFixed(1)}px) translate(-50%, -50%)`}else Oe.el.hidden=!0}let Zt=null,ln=document.hidden,vi=0,Hn=!1;y.addEventListener("start",()=>{Hn=!0}),y.addEventListener("end",()=>{Hn=!1});function At(){ln||Zt!==null||(Zt=requestAnimationFrame(Jt))}document.addEventListener("visibilitychange",()=>{ln=document.hidden,ln?Zt!==null&&(cancelAnimationFrame(Zt),Zt=null):($t.getDelta(),At())});let zt=0;function Jt(ge=0){if(Zt=null,ln||(At(),!(Hn||ue.active||!!ee||y.autoRotate||H.state.themeAnimActive)&&ge-vi<31))return;vi=ge;let $e=Math.min($t.getDelta(),.06),Re=$t.elapsedTime;if(ue.active){ue.t+=$e/ue.dur;let de=Qh(Math.min(1,ue.t));j=Ne(ue.from,ue.to,de),B=T.updateOpenAngle(j),H.state.openAngleDeg=j,ue.t>=1?(ue.active=!1,j=ue.to,B=T.updateOpenAngle(j),e.syncBookUI(j)):Re-en>.08&&e.syncBookUI(j)}if(ee){ee.t+=$e/ee.dur;let de=Qh(Math.min(1,ee.t));E.position.lerpVectors(ee.fromPos,ee.toPos,de),y.target.lerpVectors(ee.fromTarget,ee.toTarget,de),ee.t>=1&&(ee=null)}y.target.x=Xe(y.target.x,-7,7),y.target.z=Xe(y.target.z,-6,6),y.target.y=Xe(y.target.y,.2,4.5),y.update(),se&&Z&&(ye+=$e,ye>6.5&&Ee(ae+1));let pt=H.state.steampunkProgress,N=H.state.constellationProgress,ce=H.state.candylandProgress,be=H.state.inkwinterProgress;if(X.update(Re),H.update($e,Re,Ie,B),Math.abs(H.state.steampunkProgress-pt)>1e-5||Math.abs(H.state.constellationProgress-N)>1e-5||Math.abs(H.state.candylandProgress-ce)>1e-5||Math.abs(H.state.inkwinterProgress-be)>1e-5){let de=H.state.themeProgress,Ge=H.state.activeStyleId;He(),(!H.state.themeAnimActive||ge-en>65)&&(en=ge,e.syncThemeUI(de,_l(de,Ge),H.state.themeId))}zt++;let we=ue.active||H.state.themeAnimActive?3:6;if(zt>=we&&(zt=0,o.shadowMap.needsUpdate=!0),te.render(),_n(),q.state.enabled){let de=E.position.distanceTo(y.target);q.updateSpatial(de),q.drawWaveform(t.waveform,Re)}Re-en>.08&&(en=Re,e.syncCameraHud(y.getAzimuthalAngle(),y.getPolarAngle(),I()))}fn.info("\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2\u521D\u59CB\u5316\u5B8C\u6210",{landmarks:An.length,layers:an.length,glbLoaded:!!x}),At()}ME();})();
