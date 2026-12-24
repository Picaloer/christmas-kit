(()=>{var Nh="170",Ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},f0=0,Xu=1,p0=2;var al=1,m0=2,Di=3,Zn=0,Dt=1,ct=2,Mi=0,ho=1,ut=2,Yu=3,ju=4,g0=5,Rs=100,y0=101,_0=102,v0=103,x0=104,E0=200,M0=201,w0=202,b0=203,yc=204,_c=205,T0=206,S0=207,R0=208,A0=209,C0=210,P0=211,I0=212,D0=213,L0=214,vc=0,xc=1,Ec=2,go=3,Mc=4,wc=5,bc=6,Tc=7,vf=0,H0=1,N0=2,rs=0,Bh=1,kh=2,Oh=3,Uh=4,B0=5,Ar=6,Fh=7,qu="attached",k0="detached",xf=300,yo=301,_o=302,dr=303,Sc=304,ll=306,Fn=1e3,fi=1001,fr=1002,wn=1003,zh=1004;var ao=1005;var jt=1006,rr=1007;var pi=1008;var ki=1009,Ef=1010,Mf=1011,pr=1012,Gh=1013,Cs=1014,Cn=1015,gn=1016,Vh=1017,Wh=1018,vo=1020,wf=35902,bf=1021,Tf=1022,$n=1023,Sf=1024,Rf=1025,uo=1026,xo=1027,Xh=1028,Yh=1029,Af=1030,jh=1031;var qh=1033,wa=33776,ba=33777,Ta=33778,Sa=33779,Rc=35840,Ac=35841,Cc=35842,Pc=35843,Ic=36196,Dc=37492,Lc=37496,Hc=37808,Nc=37809,Bc=37810,kc=37811,Oc=37812,Uc=37813,Fc=37814,zc=37815,Gc=37816,Vc=37817,Wc=37818,Xc=37819,Yc=37820,jc=37821,Ra=36492,qc=36494,$c=36495,Cf=36283,Kc=36284,Zc=36285,Jc=36286;var Eo=2300,Mo=2301,Hl=2302,$u=2400,Ku=2401,Zu=2402,O0=2500;var Pf=0,cl=1,Cr=2,U0=3200,F0=3201;var If=0,z0=1,ss="",vt="srgb",yn="srgb-linear",hl="linear",Bt="srgb";var Gs=7680;var Ju=519,G0=512,V0=513,W0=514,Df=515,X0=516,Y0=517,j0=518,q0=519,Qc=35044;var Qu="300 es",Ni=2e3,Aa=2001,Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let o=i.indexOf(t);o!==-1&&i.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,fo=Math.PI/180,wo=180/Math.PI;function Kn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function tn(s,e,t){return Math.max(e,Math.min(t,s))}function $h(s,e){return(s%e+e)%e}function $0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function K0(s,e,t){return s!==e?(t-s)/(e-s):0}function ar(s,e,t){return(1-t)*s+t*e}function Z0(s,e,t,n){return ar(s,e,1-Math.exp(-t*n))}function J0(s,e=1){return e-Math.abs($h(s,e*2)-e)}function Q0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function em(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function tm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function nm(s,e){return s+Math.random()*(e-s)}function im(s){return s*(.5-Math.random())}function sm(s){s!==void 0&&(ed=s);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function om(s){return s*fo}function rm(s){return s*wo}function am(s){return(s&s-1)===0&&s!==0}function lm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function cm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hm(s,e,t,n,i){let o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),u=o((e-n)/2),d=r((e-n)/2),f=o((n-e)/2),g=r((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function di(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ot(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ks={DEG2RAD:fo,RAD2DEG:wo,generateUUID:Kn,clamp:tn,euclideanModulo:$h,mapLinear:$0,inverseLerp:K0,lerp:ar,damp:Z0,pingpong:J0,smoothstep:Q0,smootherstep:em,randInt:tm,randFloat:nm,randFloatSpread:im,seededRandom:sm,degToRad:om,radToDeg:rm,isPowerOfTwo:am,ceilPowerOfTwo:lm,floorPowerOfTwo:cm,setQuaternionFromProperEuler:hm,normalize:Ot,denormalize:di},He=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*i+e.x,this.y=o*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class s{constructor(e,t,n,i,o,r,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c)}set(e,t,n,i,o,r,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],E=i[1],M=i[4],y=i[7],T=i[2],w=i[5],b=i[8];return o[0]=r*_+a*E+l*T,o[3]=r*m+a*M+l*w,o[6]=r*p+a*y+l*b,o[1]=c*_+h*E+u*T,o[4]=c*m+h*M+u*w,o[7]=c*p+h*y+u*b,o[2]=d*_+f*E+g*T,o[5]=d*m+f*M+g*w,o[8]=d*p+f*y+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*r)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*o-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-i*c,i*l,-i*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new _t;function Lf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function um(){let s=mr("canvas");return s.style.display="block",s}var td={};function sr(s){s in td||(td[s]=!0,console.warn(s))}function dm(s,e,t){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function fm(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Et={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Bt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Bt&&(s.r=po(s.r),s.g=po(s.g),s.b=po(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?hl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function po(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var nd=[.64,.33,.3,.6,.15,.06],id=[.2126,.7152,.0722],sd=[.3127,.329],od=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[yn]:{primaries:nd,whitePoint:sd,transfer:hl,toXYZ:od,fromXYZ:rd,luminanceCoefficients:id,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:nd,whitePoint:sd,transfer:Bt,toXYZ:od,fromXYZ:rd,luminanceCoefficients:id,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}});var Vs,eh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=mr("canvas")),Vs.width=e.width,Vs.height=e.height;let n=Vs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Bi(o[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,Ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Bl(i[r].image)):o.push(Bl(i[r]))}else o=Bl(i);n.url=o}return t||(e.images[this.uuid]=n),n}};function Bl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?eh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gm=0,pn=class s extends Oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fi,i=fi,o=jt,r=pi,a=$n,l=ki,c=s.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Kn(),this.name="",this.source=new Ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=xf;pn.DEFAULT_ANISOTROPY=1;var It=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,o,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,T=(p+1)/2,w=(h+d)/4,b=(u+_)/4,R=(g+m)/4;return M>y&&M>T?M<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(M),i=w/n,o=b/n):y>T?y<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(y),n=w/i,o=R/i):T<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(T),n=b/o,i=R/o),this.set(n,i,o,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends Oi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new pn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pa=class extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nh=class extends pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=o[r+0],f=o[r+1],g=o[r+2],_=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,E=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),w=Math.atan2(T,p*E);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let y=a*E;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,o,r){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),f=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*i,this.y=o[1]*t+o[4]*n+o[7]*i,this.z=o[2]*t+o[5]*n+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*i-a*n),h=2*(a*t-o*i),u=2*(o*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i,this.y=o[1]*t+o[5]*n+o[9]*i,this.z=o[2]*t+o[6]*n+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new G,ad=new nn,Pn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,li):li.fromBufferAttribute(o,r),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let i=e.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),Gr.subVectors(this.max,jo),Ws.subVectors(e.a,jo),Xs.subVectors(e.b,jo),Ys.subVectors(e.c,jo),Ji.subVectors(Xs,Ws),Qi.subVectors(Ys,Xs),xs.subVectors(Ws,Ys);let t=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-xs.z,xs.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,xs.z,0,-xs.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-xs.y,xs.x,0];return!Ol(t,Ws,Xs,Ys,Gr)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,Ws,Xs,Ys,Gr))?!1:(Vr.crossVectors(Ji,Qi),t=[Vr.x,Vr.y,Vr.z],Ol(t,Ws,Xs,Ys,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Si=[new G,new G,new G,new G,new G,new G,new G,new G],li=new G,zr=new Pn,Ws=new G,Xs=new G,Ys=new G,Ji=new G,Qi=new G,xs=new G,jo=new G,Gr=new G,Vr=new G,Es=new G;function Ol(s,e,t,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Es.fromArray(s,o);let a=i.x*Math.abs(Es.x)+i.y*Math.abs(Es.y)+i.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ym=new Pn,qo=new G,Ul=new G,zn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ym.setFromPoints(e).getCenter(n);let i=0;for(let o=0,r=e.length;o<r;o++)i=Math.max(i,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(qo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(Ul)),this.expandByPoint(qo.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new G,Fl=new G,Wr=new G,es=new G,zl=new G,Xr=new G,Gl=new G,Ui=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Fl.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),es.copy(this.origin).sub(Fl);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Wr),a=es.dot(this.direction),l=-es.dot(Wr),c=es.lengthSq(),h=Math.abs(1-r*r),u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Fl).addScaledVector(Wr,d),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),i=Ri.dot(Ri)-n*n,o=e.radius*e.radius;if(i>o)return null;let r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,i,o){zl.subVectors(t,e),Xr.subVectors(n,e),Gl.crossVectors(zl,Xr);let r=this.direction.dot(Gl),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;es.subVectors(this.origin,e);let l=a*this.direction.dot(Xr.crossVectors(es,Xr));if(l<0)return null;let c=a*this.direction.dot(zl.cross(es));if(c<0||l+c>r)return null;let h=-a*es.dot(Gl);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class s{constructor(e,t,n,i,o,r,a,l,c,h,u,d,f,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c,h,u,d,f,g,_,m)}set(e,t,n,i,o,r,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/js.setFromMatrixColumn(e,0).length(),o=1/js.setFromMatrixColumn(e,1).length(),r=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let d=r*h,f=r*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=r*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-r*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=r*h,t[9]=_-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){let d=r*h,f=r*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*l,f=r*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_m,e,vm)}lookAt(e,t,n){let i=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ts.crossVectors(n,On),ts.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ts.crossVectors(n,On)),ts.normalize(),Yr.crossVectors(On,ts),i[0]=ts.x,i[4]=Yr.x,i[8]=On.x,i[1]=ts.y,i[5]=Yr.y,i[9]=On.y,i[2]=ts.z,i[6]=Yr.z,i[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],E=n[3],M=n[7],y=n[11],T=n[15],w=i[0],b=i[4],R=i[8],x=i[12],v=i[1],S=i[5],I=i[9],N=i[13],A=i[2],k=i[6],U=i[10],j=i[14],W=i[3],V=i[7],ee=i[11],ie=i[15];return o[0]=r*w+a*v+l*A+c*W,o[4]=r*b+a*S+l*k+c*V,o[8]=r*R+a*I+l*U+c*ee,o[12]=r*x+a*N+l*j+c*ie,o[1]=h*w+u*v+d*A+f*W,o[5]=h*b+u*S+d*k+f*V,o[9]=h*R+u*I+d*U+f*ee,o[13]=h*x+u*N+d*j+f*ie,o[2]=g*w+_*v+m*A+p*W,o[6]=g*b+_*S+m*k+p*V,o[10]=g*R+_*I+m*U+p*ee,o[14]=g*x+_*N+m*j+p*ie,o[3]=E*w+M*v+y*A+T*W,o[7]=E*b+M*S+y*k+T*V,o[11]=E*R+M*I+y*U+T*ee,o[15]=E*x+M*N+y*j+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+o*l*u-i*c*u-o*a*d+n*c*d+i*a*f-n*l*f)+_*(+t*l*f-t*c*d+o*r*d-i*r*f+i*c*h-o*l*h)+m*(+t*c*u-t*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*r*u-n*r*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],E=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,y=h*_*c-g*u*c+g*a*f-r*_*f-h*a*p+r*u*p,T=g*u*l-h*_*l-g*a*d+r*_*d+h*a*m-r*u*m,w=t*E+n*M+i*y+o*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=E*b,e[1]=(_*d*o-u*m*o-_*i*f+n*m*f+u*i*p-n*d*p)*b,e[2]=(a*m*o-_*l*o+_*i*c-n*m*c-a*i*p+n*l*p)*b,e[3]=(u*l*o-a*d*o-u*i*c+n*d*c+a*i*f-n*l*f)*b,e[4]=M*b,e[5]=(h*m*o-g*d*o+g*i*f-t*m*f-h*i*p+t*d*p)*b,e[6]=(g*l*o-r*m*o-g*i*c+t*m*c+r*i*p-t*l*p)*b,e[7]=(r*d*o-h*l*o+h*i*c-t*d*c-r*i*f+t*l*f)*b,e[8]=y*b,e[9]=(g*u*o-h*_*o-g*n*f+t*_*f+h*n*p-t*u*p)*b,e[10]=(r*_*o-g*a*o+g*n*c-t*_*c-r*n*p+t*a*p)*b,e[11]=(h*a*o-r*u*o-h*n*c+t*u*c+r*n*f-t*a*f)*b,e[12]=T*b,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*b,e[14]=(g*a*i-r*_*i-g*n*l+t*_*l+r*n*m-t*a*m)*b,e[15]=(r*u*i-h*a*i+h*n*l-t*u*l-r*n*d+t*a*d)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,o=e.z;return t[0]*=n,t[4]*=i,t[8]*=o,t[1]*=n,t[5]*=i,t[9]*=o,t[2]*=n,t[6]*=i,t[10]*=o,t[3]*=n,t[7]*=i,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,o,r){return this.set(1,n,o,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,g=o*u,_=r*h,m=r*u,p=a*u,E=l*c,M=l*h,y=l*u,T=n.x,w=n.y,b=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+y)*T,i[2]=(g-M)*T,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(d+p))*w,i[6]=(m+E)*w,i[7]=0,i[8]=(g+M)*b,i[9]=(m-E)*b,i[10]=(1-(d+_))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,o=js.set(i[0],i[1],i[2]).length(),r=js.set(i[4],i[5],i[6]).length(),a=js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),e.x=i[12],e.y=i[13],e.z=i[14],ci.copy(this);let c=1/o,h=1/r,u=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,i,o,r,a=Ni){let l=this.elements,c=2*o/(t-e),h=2*o/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===Ni)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Aa)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,o,r,a=Ni){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(r-o),d=(t+e)*c,f=(n+i)*h,g,_;if(a===Ni)g=(r+o)*u,_=-2*u;else if(a===Aa)g=o*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new G,ci=new rt,_m=new G(0,0,0),vm=new G(1,1,1),ts=new G,Yr=new G,On=new G,ld=new rt,cd=new nn,bn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xm=0,hd=new G,qs=new nn,Ai=new rt,jr=new G,$o=new G,Em=new G,Mm=new nn,ud=new G(1,0,0),dd=new G(0,1,0),fd=new G(0,0,1),pd={type:"added"},wm={type:"removed"},$s={type:"childadded",child:null},Vl={type:"childremoved",child:null},wt=class s extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new G,t=new bn,n=new nn,i=new G(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new _t}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(fd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jr.copy(e):jr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt($o,jr,this.up):Ai.lookAt(jr,$o,this.up),this.quaternion.setFromRotationMatrix(Ai),i&&(Ai.extractRotation(i.matrixWorld),qs.setFromRotationMatrix(Ai),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));i.material=a}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(o(e.animations,l))}}if(t){let a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};wt.DEFAULT_UP=new G(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new G,Ci=new G,Wl=new G,Pi=new G,Ks=new G,Zs=new G,md=new G,Xl=new G,Yl=new G,jl=new G,ql=new It,$l=new It,Kl=new It,Li=class s{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hi.subVectors(e,t),i.cross(hi);let o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,t,n,i,o){hi.subVectors(i,t),Ci.subVectors(n,t),Wl.subVectors(e,t);let r=hi.dot(hi),a=hi.dot(Ci),l=hi.dot(Wl),c=Ci.dot(Ci),h=Ci.dot(Wl),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return o.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,i,o,r,a,l){return this.getBarycoord(e,t,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Pi.x),l.addScaledVector(r,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,n,i,o,r){return ql.setScalar(0),$l.setScalar(0),Kl.setScalar(0),ql.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,n),Kl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ql,o.x),r.addScaledVector($l,o.y),r.addScaledVector(Kl,o.z),r}static isFrontFacing(e,t,n,i){return hi.subVectors(n,t),Ci.subVectors(e,t),hi.cross(Ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),hi.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,o){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,o)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,o=this.c,r,a;Ks.subVectors(i,n),Zs.subVectors(o,n),Xl.subVectors(e,n);let l=Ks.dot(Xl),c=Zs.dot(Xl);if(l<=0&&c<=0)return t.copy(n);Yl.subVectors(e,i);let h=Ks.dot(Yl),u=Zs.dot(Yl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Ks,r);jl.subVectors(e,o);let f=Ks.dot(jl),g=Zs.dot(jl);if(g>=0&&f<=g)return t.copy(o);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Zs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return md.subVectors(o,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(md,a);let p=1/(m+_+d);return r=_*p,a=d*p,t.copy(n).addScaledVector(Ks,r).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},qr={h:0,s:0,l:0};function Zl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Et.workingColorSpace){if(e=$h(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Zl(r,o,e+1/3),this.g=Zl(r,o,e),this.b=Zl(r,o,e-1/3)}return Et.toWorkingColorSpace(this,i),this}setStyle(e,t=vt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Et.fromWorkingColorSpace(Mn.copy(this),e),Math.round(tn(Mn.r*255,0,255))*65536+Math.round(tn(Mn.g*255,0,255))*256+Math.round(tn(Mn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(Mn.copy(this),t);let n=Mn.r,i=Mn.g,o=Mn.b,r=Math.max(n,i,o),a=Math.min(n,i,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=vt){Et.fromWorkingColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,i=Mn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(qr);let n=ar(ns.h,qr.h,t),i=ar(ns.s,qr.s,t),o=ar(ns.l,qr.l,t);return this.setHSL(n,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*i,this.g=o[1]*t+o[4]*n+o[7]*i,this.b=o[2]*t+o[5]*n+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ce;ce.NAMES=Hf;var bm=0,Ln=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Kn(),this.name="",this.blending=ho,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=_c,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(t){let o=i(e.textures),r=i(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},at=class extends Ln{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hi=Tm();function Tm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,o[l]=c|h}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:o,exponentTable:r,offsetTable:a}}function Sm(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=tn(s,-65504,65504),Hi.floatView[0]=s;let e=Hi.uint32View[0],t=e>>23&511;return Hi.baseTable[t]+((e&8388607)>>Hi.shiftTable[t])}function Rm(s){let e=s>>10;return Hi.uint32View[0]=Hi.mantissaTable[Hi.offsetTable[e]+(s&1023)]+Hi.exponentTable[e],Hi.floatView[0]}var Pr={toHalfFloat:Sm,fromHalfFloat:Rm},en=new G,$r=new He,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),o=Ot(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}};var Ia=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Da=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Am=0,qn=new rt,Jl=new wt,Js=new G,Un=new Pn,Ko=new Pn,fn=new G,$e=class s extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lf(e)?Da:Ia)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new _t().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,o=e.length;i<o;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ze(n,3))}else{for(let n=0,i=t.count;n<i;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let o=t[n];Un.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Un.min,Ko.min),Un.expandByPoint(fn),fn.addVectors(Un.max,Ko.max),Un.expandByPoint(fn)):(Un.expandByPoint(Ko.min),Un.expandByPoint(Ko.max))}Un.getCenter(n);let i=0;for(let o=0,r=e.count;o<r;o++)fn.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(fn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(e,c),fn.add(Js)),i=Math.max(i,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new G,l[R]=new G;let c=new G,h=new G,u=new G,d=new He,f=new He,g=new He,_=new G,m=new G;function p(R,x,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),d.fromBufferAttribute(o,R),f.fromBufferAttribute(o,x),g.fromBufferAttribute(o,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(S),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(S),a[R].add(_),a[x].add(_),a[v].add(_),l[R].add(m),l[x].add(m),l[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,x=E.length;R<x;++R){let v=E[R],S=v.start,I=v.count;for(let N=S,A=S+I;N<A;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new G,y=new G,T=new G,w=new G;function b(R){T.fromBufferAttribute(i,R),w.copy(T);let x=a[R];M.copy(x),M.sub(T.multiplyScalar(T.dot(x))).normalize(),y.crossVectors(w,x);let S=y.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,S)}for(let R=0,x=E.length;R<x;++R){let v=E[R],S=v.start,I=v.count;for(let N=S,A=S+I;N<A;N+=3)b(e.getX(N+0)),b(e.getX(N+1)),b(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new G,o=new G,r=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gd=new rt,Ms=new Ui,Kr=new zn,yd=new G,Zr=new G,Jr=new G,Qr=new G,Ql=new G,ea=new G,_d=new G,ta=new G,D=class extends wt{constructor(e=new $e,t=new at){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(o&&a){ea.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],u=o[l];h!==0&&(Ql.fromBufferAttribute(u,e),r?ea.addScaledVector(Ql,h):ea.addScaledVector(Ql.sub(t),h))}t.add(ea)}return t}raycast(e,t){let n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(o),Ms.copy(e.ray).recast(e.near),!(Kr.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Kr,yd)===null||Ms.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(gd.copy(o).invert(),Ms.copy(e.ray).applyMatrix4(gd),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let i,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=r[m.materialIndex],E=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,T=M;y<T;y+=3){let w=a.getX(y),b=a.getX(y+1),R=a.getX(y+2);i=na(this,p,e,n,c,h,u,w,b,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=na(this,r,e,n,c,h,u,E,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=r[m.materialIndex],E=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=E,T=M;y<T;y+=3){let w=y,b=y+1,R=y+2;i=na(this,p,e,n,c,h,u,w,b,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=m,M=m+1,y=m+2;i=na(this,r,e,n,c,h,u,E,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Cm(s,e,t,n,i,o,r,a){let l;if(e.side===Dt?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,e.side===Zn,a),l===null)return null;ta.copy(a),ta.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ta);return c<t.near||c>t.far?null:{distance:c,point:ta.clone(),object:s}}function na(s,e,t,n,i,o,r,a,l,c){s.getVertexPosition(a,Zr),s.getVertexPosition(l,Jr),s.getVertexPosition(c,Qr);let h=Cm(s,e,t,n,Zr,Jr,Qr,_d);if(h){let u=new G;Li.getBarycoord(_d,Zr,Jr,Qr,u),i&&(h.uv=Li.getInterpolatedAttribute(i,a,l,c,u,new He)),o&&(h.uv1=Li.getInterpolatedAttribute(o,a,l,c,u,new He)),r&&(h.normal=Li.getInterpolatedAttribute(r,a,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};Li.getNormal(Zr,Jr,Qr,d.normal),h.face=d,h.barycoord=u}return h}var it=class s extends $e{constructor(e=1,t=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};let a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,o,0),g("z","y","x",1,-1,n,t,-e,r,o,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,o,4),g("x","y","z",-1,-1,e,t,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function g(_,m,p,E,M,y,T,w,b,R,x){let v=y/b,S=T/R,I=y/2,N=T/2,A=w/2,k=b+1,U=R+1,j=0,W=0,V=new G;for(let ee=0;ee<U;ee++){let ie=ee*S-N;for(let X=0;X<k;X++){let he=X*v-I;V[_]=he*E,V[m]=ie*M,V[p]=A,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[p]=w>0?1:-1,h.push(V.x,V.y,V.z),u.push(X/b),u.push(1-ee/R),j+=1}}for(let ee=0;ee<R;ee++)for(let ie=0;ie<b;ie++){let X=d+ie+k*ee,he=d+ie+k*(ee+1),te=d+(ie+1)+k*(ee+1),ue=d+(ie+1)+k*ee;l.push(X,he,ue),l.push(he,te,ue),W+=6}a.addGroup(f,W,x),f+=W,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bo(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function An(s){let e={};for(let t=0;t<s.length;t++){let n=bo(s[t]);for(let i in n)e[i]=n[i]}return e}function Pm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Nf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var ps={clone:bo,merge:An},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Ln{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},La=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new G,vd=new He,xd=new He,ln=class extends La{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,vd,xd),t.subVectors(xd,vd)}setViewOffset(e,t,n,i,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,o=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,eo=1,ih=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(Qs,eo,e,t);i.layers=this.layers,this.add(i);let o=new ln(Qs,eo,e,t);o.layers=this.layers,this.add(o);let r=new ln(Qs,eo,e,t);r.layers=this.layers,this.add(r);let a=new ln(Qs,eo,e,t);a.layers=this.layers,this.add(a);let l=new ln(Qs,eo,e,t);l.layers=this.layers,this.add(l);let c=new ln(Qs,eo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,o,r,a,l]=t;for(let c of t)this.remove(c);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,o),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ha=class extends pn{constructor(e,t,n,i,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:yo,super(e,t,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sh=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ha(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new it(5,5,5),o=new dt({name:"CubemapFromEquirect",uniforms:bo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Mi});o.uniforms.tEquirect.value=t;let r=new D(i,o),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=jt),new ih(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(o)}},ec=new G,Lm=new G,Hm=new _t,ui=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ec.subVectors(n,t).cross(Lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ec),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),i=this.coplanarPoint(ec).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new zn,ia=new G,yr=class{constructor(e=new ui,t=new ui,n=new ui,i=new ui,o=new ui,r=new ui){this.planes=[e,t,n,i,o,r]}set(e,t,n,i,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni){let n=this.planes,i=e.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],E=i[13],M=i[14],y=i[15];if(n[0].setComponents(l-o,d-c,m-f,y-p).normalize(),n[1].setComponents(l+o,d+c,m+f,y+p).normalize(),n[2].setComponents(l+r,d+h,m+g,y+E).normalize(),n[3].setComponents(l-r,d-h,m-g,y-E).normalize(),n[4].setComponents(l-a,d-u,m-_,y-M).normalize(),t===Ni)n[5].setComponents(l+a,d+u,m+_,y+M).normalize();else if(t===Aa)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ia.x=i.normal.x>0?e.max.x:e.min.x,ia.y=i.normal.y>0?e.max.y:e.min.y,ia.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bf(){let s=null,e=!1,t=null,n=null;function i(o,r){t(o,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function Nm(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var gt=class s extends $e{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let E=p*d-r;for(let M=0;M<c;M++){let y=M*u-o;g.push(y,-E,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let M=E+c*p,y=E+c*(p+1),T=E+1+c*(p+1),w=E+1+c*p;f.push(M,y,w),f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Bm=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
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
#endif`,x1=`float getShadowMask() {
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
}`,E1=`#ifdef USE_SKINNING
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
}`,xt={alphahash_fragment:Bm,alphahash_pars_fragment:km,alphamap_fragment:Om,alphamap_pars_fragment:Um,alphatest_fragment:Fm,alphatest_pars_fragment:zm,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:Ym,beginnormal_vertex:jm,bsdfs:qm,iridescence_fragment:$m,bumpmap_pars_fragment:Km,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:eg,color_fragment:tg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:sg,common:og,cube_uv_reflection_fragment:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ag,envmap_vertex:_g,fog_vertex:vg,fog_pars_vertex:xg,fog_fragment:Eg,fog_pars_fragment:Mg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:bg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Sg,lights_pars_begin:Rg,lights_toon_fragment:Cg,lights_toon_pars_fragment:Pg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Dg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Ng,lights_fragment_maps:Bg,lights_fragment_end:kg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:zg,map_fragment:Gg,map_pars_fragment:Vg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:jg,morphinstance_vertex:qg,morphcolor_vertex:$g,morphnormal_vertex:Kg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Qg,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:d1,dithering_fragment:f1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:_1,shadowmap_vertex:v1,shadowmask_pars_fragment:x1,skinbase_vertex:E1,skinning_pars_vertex:M1,skinning_vertex:w1,skinnormal_vertex:b1,specularmap_fragment:T1,specularmap_pars_fragment:S1,tonemapping_fragment:R1,tonemapping_pars_fragment:A1,transmission_fragment:C1,transmission_pars_fragment:P1,uv_pars_fragment:I1,uv_pars_vertex:D1,uv_vertex:L1,worldpos_vertex:H1,background_vert:N1,background_frag:B1,backgroundCube_vert:k1,backgroundCube_frag:O1,cube_vert:U1,cube_frag:F1,depth_vert:z1,depth_frag:G1,distanceRGBA_vert:V1,distanceRGBA_frag:W1,equirect_vert:X1,equirect_frag:Y1,linedashed_vert:j1,linedashed_frag:q1,meshbasic_vert:$1,meshbasic_frag:K1,meshlambert_vert:Z1,meshlambert_frag:J1,meshmatcap_vert:Q1,meshmatcap_frag:ey,meshnormal_vert:ty,meshnormal_frag:ny,meshphong_vert:iy,meshphong_frag:sy,meshphysical_vert:oy,meshphysical_frag:ry,meshtoon_vert:ay,meshtoon_frag:ly,points_vert:cy,points_frag:hy,shadow_vert:uy,shadow_frag:dy,sprite_vert:fy,sprite_frag:py},qe={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Ei={basic:{uniforms:An([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:An([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ce(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:An([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:An([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:An([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new ce(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:An([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:An([qe.points,qe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:An([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:An([qe.common,qe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:An([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:An([qe.sprite,qe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:An([qe.common,qe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:An([qe.lights,qe.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ei.physical={uniforms:An([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var sa={r:0,b:0,g:0},bs=new bn,my=new rt;function gy(s,e,t,n,i,o,r){let a=new ce(0),l=o===!0?0:1,c,h,u=null,d=0,f=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function _(E){let M=!1,y=g(E);y===null?p(a,l):y&&y.isColor&&(p(y,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(E,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===ll)?(h===void 0&&(h=new D(new it(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:bo(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bs.copy(M.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(bs)),h.material.toneMapped=Et.getTransfer(y.colorSpace)!==Bt,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new D(new gt(2,2),new dt({name:"BackgroundMaterial",uniforms:bo(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Et.getTransfer(y.colorSpace)!==Bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,M){E.getRGB(sa,Nf(s)),n.buffers.color.setClear(sa.r,sa.g,sa.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:m}}function yy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),o=i,r=!1;function a(v,S,I,N,A){let k=!1,U=u(N,I,S);o!==U&&(o=U,c(o.object)),k=f(v,N,I,A),k&&g(v,N,I,A),A!==null&&e.update(A,s.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,y(v,S,I,N),A!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,S,I){let N=I.wireframe===!0,A=n[v.id];A===void 0&&(A={},n[v.id]=A);let k=A[S.id];k===void 0&&(k={},A[S.id]=k);let U=k[N];return U===void 0&&(U=d(l()),k[N]=U),U}function d(v){let S=[],I=[],N=[];for(let A=0;A<t;A++)S[A]=0,I[A]=0,N[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:I,attributeDivisors:N,object:v,attributes:{},index:null}}function f(v,S,I,N){let A=o.attributes,k=S.attributes,U=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let ee=A[W],ie=k[W];if(ie===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ee===void 0||ee.attribute!==ie||ie&&ee.data!==ie.data)return!0;U++}return o.attributesNum!==U||o.index!==N}function g(v,S,I,N){let A={},k=S.attributes,U=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let ee=k[W];ee===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor));let ie={};ie.attribute=ee,ee&&ee.data&&(ie.data=ee.data),A[W]=ie,U++}o.attributes=A,o.attributesNum=U,o.index=N}function _(){let v=o.newAttributes;for(let S=0,I=v.length;S<I;S++)v[S]=0}function m(v){p(v,0)}function p(v,S){let I=o.newAttributes,N=o.enabledAttributes,A=o.attributeDivisors;I[v]=1,N[v]===0&&(s.enableVertexAttribArray(v),N[v]=1),A[v]!==S&&(s.vertexAttribDivisor(v,S),A[v]=S)}function E(){let v=o.newAttributes,S=o.enabledAttributes;for(let I=0,N=S.length;I<N;I++)S[I]!==v[I]&&(s.disableVertexAttribArray(I),S[I]=0)}function M(v,S,I,N,A,k,U){U===!0?s.vertexAttribIPointer(v,S,I,A,k):s.vertexAttribPointer(v,S,I,N,A,k)}function y(v,S,I,N){_();let A=N.attributes,k=I.getAttributes(),U=S.defaultAttributeValues;for(let j in k){let W=k[j];if(W.location>=0){let V=A[j];if(V===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(V=v.instanceColor)),V!==void 0){let ee=V.normalized,ie=V.itemSize,X=e.get(V);if(X===void 0)continue;let he=X.buffer,te=X.type,ue=X.bytesPerElement,C=te===s.INT||te===s.UNSIGNED_INT||V.gpuType===Gh;if(V.isInterleavedBufferAttribute){let P=V.data,F=P.stride,q=V.offset;if(P.isInstancedInterleavedBuffer){for(let se=0;se<W.locationSize;se++)p(W.location+se,P.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let se=0;se<W.locationSize;se++)m(W.location+se);s.bindBuffer(s.ARRAY_BUFFER,he);for(let se=0;se<W.locationSize;se++)M(W.location+se,ie/W.locationSize,te,ee,F*ue,(q+ie/W.locationSize*se)*ue,C)}else{if(V.isInstancedBufferAttribute){for(let P=0;P<W.locationSize;P++)p(W.location+P,V.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let P=0;P<W.locationSize;P++)m(W.location+P);s.bindBuffer(s.ARRAY_BUFFER,he);for(let P=0;P<W.locationSize;P++)M(W.location+P,ie/W.locationSize,te,ee,ie*ue,ie/W.locationSize*P*ue,C)}}else if(U!==void 0){let ee=U[j];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(W.location,ee);break;case 3:s.vertexAttrib3fv(W.location,ee);break;case 4:s.vertexAttrib4fv(W.location,ee);break;default:s.vertexAttrib1fv(W.location,ee)}}}}E()}function T(){R();for(let v in n){let S=n[v];for(let I in S){let N=S[I];for(let A in N)h(N[A].object),delete N[A];delete S[I]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let S=n[v.id];for(let I in S){let N=S[I];for(let A in N)h(N[A].object),delete N[A];delete S[I]}delete n[v.id]}function b(v){for(let S in n){let I=n[S];if(I[v.id]===void 0)continue;let N=I[v.id];for(let A in N)h(N[A].object),delete N[A];delete I[v.id]}}function R(){x(),r=!0,o!==i&&(o=i,c(o.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function _y(s,e,t){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vy(s,e,t,n){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(b){return!(b!==$n&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let R=b===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ki&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Cn&&!R)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:T,maxSamples:w}}function xy(s){let e=this,t=null,n=0,i=!1,o=!1,r=new ui,a=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||o&&!m)o?h(null):c();else{let E=o?0:n,M=E*4,y=p.clippingState||null;l.value=y,y=h(g,d,M,f);for(let T=0;T!==M;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==_;++M,y+=4)r.copy(u[M]).applyMatrix4(E,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ey(s){let e=new WeakMap;function t(r,a){return a===dr?r.mapping=yo:a===Sc&&(r.mapping=_o),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===dr||a===Sc)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new sh(l.height);return c.fromEquirectangularTexture(s,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var as=class extends La{constructor(e=-1,t=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,o=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lo=4,Ed=[.125,.215,.35,.446,.526,.582],As=20,tc=new as,Md=new ce,nc=null,ic=0,sc=0,oc=!1,Ss=(1+Math.sqrt(5))/2,to=1/Ss,wd=[new G(-Ss,to,0),new G(Ss,to,0),new G(-to,0,Ss),new G(to,0,Ss),new G(0,Ss,-to),new G(0,Ss,to),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],To=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=oc,e.scissorTest=!1,oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yo||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:gn,format:$n,colorSpace:yn,depthBuffer:!1},i=bd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=My(o)),this._blurMaterial=wy(o,e,t)}return i}_compileMaterial(e){let t=new D(this._lodPlanes[0],e);this._renderer.compile(t,tc)}_sceneToCubeUV(e,t,n,i){let a=new ln(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Md),h.toneMapping=rs,h.autoClear=!1;let f=new at({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new D(new it,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Md),_=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;oa(i,E*M,p>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===yo||e.mapping===_o;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Td());let o=i?this._cubemapMaterial:this._equirectMaterial,r=new D(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;oa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,tc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let o=1;o<i;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=wd[(i-o-1)%wd.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,i,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",o),this._halfBlur(r,e,n,n,i,"longitudinal",o)}_halfBlur(e,t,n,i,o,r,a){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new D(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*As-1),_=o/g,m=isFinite(o)?1+Math.floor(h*_):As;m>As&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);let p=[],E=0;for(let b=0;b<As;++b){let R=b/_,x=Math.exp(-R*R/2);p.push(x),b===0?E+=x:b<m&&(E+=2*x)}for(let b=0;b<p.length;b++)p[b]=p[b]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let y=this._sizeLods[i],T=3*y*(i>M-lo?i-M+lo:0),w=4*(this._cubeSize-y);oa(t,T,w,3*y,2*y),l.setRenderTarget(t),l.render(u,tc)}};function My(s){let e=[],t=[],n=[],i=s,o=s-lo+1+Ed.length;for(let r=0;r<o;r++){let a=Math.pow(2,i);t.push(a);let l=1/a;r>s-lo?l=Ed[r-s+lo-1]:r===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),M=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){let b=w%3*2/3-1,R=w>2?0:-1,x=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];E.set(x,_*g*w),M.set(d,m*g*w);let v=[w,w,w,w,w,w];y.set(v,p*g*w)}let T=new $e;T.setAttribute("position",new et(E,_)),T.setAttribute("uv",new et(M,m)),T.setAttribute("faceIndex",new et(y,p)),e.push(T),i>lo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bd(s,e,t){let n=new _n(s,e,t);return n.texture.mapping=ll,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function wy(s,e,t){let n=new Float32Array(As),i=new G(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Td(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Sd(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Kh(){return`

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
	`}function by(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===dr||l===Sc,h=l===yo||l===_o;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new To(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new To(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Ty(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Sy(s,e,t,n){let i={},o=new WeakMap;function r(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",r),delete i[d.id];let f=o.get(d);f&&(e.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let E=f.array;_=f.version;for(let M=0,y=E.length;M<y;M+=3){let T=E[M+0],w=E[M+1],b=E[M+2];d.push(T,w,w,b,b,T)}}else if(g!==void 0){let E=g.array;_=g.version;for(let M=0,y=E.length/3-1;M<y;M+=3){let T=M+0,w=M+1,b=M+2;d.push(T,w,w,b,b,T)}}else return;let m=new(Lf(d)?Da:Ia)(d,1);m.version=_;let p=o.get(u);p&&e.remove(p),o.set(u,m)}function h(u){let d=o.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ry(s,e,t){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){s.drawElements(n,f,o,d*r),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,d*r,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ay(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=a*(o/3);break;case s.LINES:t.lines+=a*(o/2);break;case s.LINE_STRIP:t.lines+=a*(o-1);break;case s.LINE_LOOP:t.lines+=a*o;break;case s.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Cy(s,e,t){let n=new WeakMap,i=new It;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let x=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*u),b=new Pa(w,y,T,u);b.type=Cn,b.needsUpdate=!0;let R=M*4;for(let v=0;v<u;v++){let S=m[v],I=p[v],N=E[v],A=y*T*4*v;for(let k=0;k<S.count;k++){let U=k*R;f===!0&&(i.fromBufferAttribute(S,k),w[A+U+0]=i.x,w[A+U+1]=i.y,w[A+U+2]=i.z,w[A+U+3]=0),g===!0&&(i.fromBufferAttribute(I,k),w[A+U+4]=i.x,w[A+U+5]=i.y,w[A+U+6]=i.z,w[A+U+7]=0),_===!0&&(i.fromBufferAttribute(N,k),w[A+U+8]=i.x,w[A+U+9]=i.y,w[A+U+10]=i.z,w[A+U+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:b,size:new He(y,T)},n.set(a,d),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function Py(s,e,t,n){let i=new WeakMap;function o(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}var Na=class extends pn{constructor(e,t,n,i,o,r,a,l,c,h=uo){if(h!==uo&&h!==xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===uo&&(n=Cs),n===void 0&&h===xo&&(n=vo),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kf=new pn,Rd=new Na(1,1),Of=new Pa,Uf=new nh,Ff=new Ha,Ad=[],Cd=[],Pd=new Float32Array(16),Id=new Float32Array(9),Dd=new Float32Array(4);function Do(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,o=Ad[i];if(o===void 0&&(o=new Float32Array(i),Ad[i]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,s[r].toArray(o,a)}return o}function cn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ul(s,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Iy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function Ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function Ny(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Dd.set(n),s.uniformMatrix2fv(this.addr,!1,Dd),hn(t,n)}}function By(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Id.set(n),s.uniformMatrix3fv(this.addr,!1,Id),hn(t,n)}}function ky(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Pd.set(n),s.uniformMatrix4fv(this.addr,!1,Pd),hn(t,n)}}function Oy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function Fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function Gy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function Xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function Yy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Rd.compareFunction=Df,o=Rd):o=kf,t.setTexture2D(e||o,i)}function jy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Uf,i)}function qy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ff,i)}function $y(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Of,i)}function Ky(s){switch(s){case 5126:return Iy;case 35664:return Dy;case 35665:return Ly;case 35666:return Hy;case 35674:return Ny;case 35675:return By;case 35676:return ky;case 5124:case 35670:return Oy;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return zy;case 5125:return Gy;case 36294:return Vy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return $y}}function Zy(s,e){s.uniform1fv(this.addr,e)}function Jy(s,e){let t=Do(e,this.size,2);s.uniform2fv(this.addr,t)}function Qy(s,e){let t=Do(e,this.size,3);s.uniform3fv(this.addr,t)}function e_(s,e){let t=Do(e,this.size,4);s.uniform4fv(this.addr,t)}function t_(s,e){let t=Do(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function n_(s,e){let t=Do(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function i_(s,e){let t=Do(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function s_(s,e){s.uniform1iv(this.addr,e)}function o_(s,e){s.uniform2iv(this.addr,e)}function r_(s,e){s.uniform3iv(this.addr,e)}function a_(s,e){s.uniform4iv(this.addr,e)}function l_(s,e){s.uniform1uiv(this.addr,e)}function c_(s,e){s.uniform2uiv(this.addr,e)}function h_(s,e){s.uniform3uiv(this.addr,e)}function u_(s,e){s.uniform4uiv(this.addr,e)}function d_(s,e,t){let n=this.cache,i=e.length,o=ul(t,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||kf,o[r])}function f_(s,e,t){let n=this.cache,i=e.length,o=ul(t,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Uf,o[r])}function p_(s,e,t){let n=this.cache,i=e.length,o=ul(t,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||Ff,o[r])}function m_(s,e,t){let n=this.cache,i=e.length,o=ul(t,i);cn(n,o)||(s.uniform1iv(this.addr,o),hn(n,o));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Of,o[r])}function g_(s){switch(s){case 5126:return Zy;case 35664:return Jy;case 35665:return Qy;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return o_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let o=0,r=i.length;o!==r;++o){let a=i[o];a.setValue(e,t[a.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function Ld(s,e){s.seq.push(e),s.map[e.id]=e}function y_(s,e,t){let n=s.name,i=n.length;for(rc.lastIndex=0;;){let o=rc.exec(n),r=rc.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Ld(t,c===void 0?new oh(a,s,e):new rh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new ah(a),Ld(t,u)),t=u}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let o=e.getActiveUniform(t,i),r=e.getUniformLocation(t,o.name);y_(o,r,this)}}setValue(e,t,n,i){let o=this.map[t];o!==void 0&&o.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let o=0,r=t.length;o!==r;++o){let a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,o=e.length;i!==o;++i){let r=e[i];r.id in t&&n.push(r)}return n}};function Hd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var __=37297,v_=0;function x_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=i;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}var Nd=new _t;function E_(s){Et._getMatrix(Nd,Et.workingColorSpace,s);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(s)){case hl:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let o=/ERROR: 0:(\d+)/.exec(i);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+i+`

`+x_(s.getShaderSource(e),r)}else return i}function M_(s,e){let t=E_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w_(s,e){let t;switch(e){case Bh:t="Linear";break;case kh:t="Reinhard";break;case Oh:t="Cineon";break;case Uh:t="ACESFilmic";break;case Ar:t="AgX";break;case Fh:t="Neutral";break;case B0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ra=new G;function b_(){Et.getLuminanceCoefficients(ra);let s=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function S_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let o=s.getActiveAttrib(e,i),r=o.name,a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:s.getAttribLocation(e,r),locationSize:a}}return t}function or(s){return s!==""}function kd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(s){return s.replace(A_,P_)}var C_=new Map;function P_(s,e){let t=xt[e];if(t===void 0){let n=C_.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return lh(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(s){return s.replace(I_,D_)}function D_(s,e,t,n){let i="";for(let o=parseInt(e);o<parseInt(t);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Fd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function L_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===al?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===m0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function H_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case yo:case _o:e="ENVMAP_TYPE_CUBE";break;case ll:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function B_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case vf:e="ENVMAP_BLENDING_MULTIPLY";break;case H0:e="ENVMAP_BLENDING_MIX";break;case N0:e="ENVMAP_BLENDING_ADD";break}return e}function k_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function O_(s,e,t,n){let i=s.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,l=L_(t),c=H_(t),h=N_(t),u=B_(t),d=k_(t),f=T_(t),g=S_(o),_=i.createProgram(),m,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),p.length>0&&(p+=`
`)):(m=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?xt.tonemapping_pars_fragment:"",t.toneMapping!==rs?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),r=lh(r),r=kd(r,t),r=Od(r,t),a=lh(a),a=kd(a,t),a=Od(a,t),r=Ud(r),a=Ud(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=E+m+r,y=E+p+a,T=Hd(i,i.VERTEX_SHADER,M),w=Hd(i,i.FRAGMENT_SHADER,y);i.attachShader(_,T),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function b(S){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(_).trim(),N=i.getShaderInfoLog(T).trim(),A=i.getShaderInfoLog(w).trim(),k=!0,U=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,w);else{let j=Bd(i,T,"vertex"),W=Bd(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+j+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||A==="")&&(U=!1);U&&(S.diagnostics={runnable:k,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:A,prefix:p}})}i.deleteShader(T),i.deleteShader(w),R=new mo(i,_),x=R_(i,_)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,__)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}var U_=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hh(e),t.set(e,n)),n}},hh=class{constructor(e){this.id=U_++,this.code=e,this.usedTimes=0}};function F_(s,e,t,n,i,o,r){let a=new gr,l=new ch,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,v,S,I,N){let A=I.fog,k=N.geometry,U=x.isMeshStandardMaterial?I.environment:null,j=(x.isMeshStandardMaterial?t:e).get(x.envMap||U),W=j&&j.mapping===ll?j.image.height:null,V=g[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ie=ee!==void 0?ee.length:0,X=0;k.morphAttributes.position!==void 0&&(X=1),k.morphAttributes.normal!==void 0&&(X=2),k.morphAttributes.color!==void 0&&(X=3);let he,te,ue,C;if(V){let ot=Ei[V];he=ot.vertexShader,te=ot.fragmentShader}else he=x.vertexShader,te=x.fragmentShader,l.update(x),ue=l.getVertexShaderID(x),C=l.getFragmentShaderID(x);let P=s.getRenderTarget(),F=s.state.buffers.depth.getReversed(),q=N.isInstancedMesh===!0,se=N.isBatchedMesh===!0,ye=!!x.map,ne=!!x.matcap,de=!!j,L=!!x.aoMap,ae=!!x.lightMap,Q=!!x.bumpMap,Z=!!x.normalMap,pe=!!x.displacementMap,we=!!x.emissiveMap,Ce=!!x.metalnessMap,z=!!x.roughnessMap,B=x.anisotropy>0,me=x.clearcoat>0,ve=x.dispersion>0,Se=x.iridescence>0,le=x.sheen>0,Te=x.transmission>0,fe=B&&!!x.anisotropyMap,xe=me&&!!x.clearcoatMap,De=me&&!!x.clearcoatNormalMap,Y=me&&!!x.clearcoatRoughnessMap,Ie=Se&&!!x.iridescenceMap,Be=Se&&!!x.iridescenceThicknessMap,Fe=le&&!!x.sheenColorMap,ke=le&&!!x.sheenRoughnessMap,Ue=!!x.specularMap,Me=!!x.specularColorMap,oe=!!x.specularIntensityMap,H=Te&&!!x.transmissionMap,$=Te&&!!x.thicknessMap,J=!!x.gradientMap,_e=!!x.alphaMap,Re=x.alphaTest>0,re=!!x.alphaHash,Oe=!!x.extensions,We=rs;x.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(We=s.toneMapping);let lt={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:he,fragmentShader:te,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:C,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:se,batchingColor:se&&N._colorsTexture!==null,instancing:q,instancingColor:q&&N.instanceColor!==null,instancingMorph:q&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:P===null?s.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:yn,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:ne,envMap:de,envMapMode:de&&j.mapping,envMapCubeUVHeight:W,aoMap:L,lightMap:ae,bumpMap:Q,normalMap:Z,displacementMap:d&&pe,emissiveMap:we,normalMapObjectSpace:Z&&x.normalMapType===z0,normalMapTangentSpace:Z&&x.normalMapType===If,metalnessMap:Ce,roughnessMap:z,anisotropy:B,anisotropyMap:fe,clearcoat:me,clearcoatMap:xe,clearcoatNormalMap:De,clearcoatRoughnessMap:Y,dispersion:ve,iridescence:Se,iridescenceMap:Ie,iridescenceThicknessMap:Be,sheen:le,sheenColorMap:Fe,sheenRoughnessMap:ke,specularMap:Ue,specularColorMap:Me,specularIntensityMap:oe,transmission:Te,transmissionMap:H,thicknessMap:$,gradientMap:J,opaque:x.transparent===!1&&x.blending===ho&&x.alphaToCoverage===!1,alphaMap:_e,alphaTest:Re,alphaHash:re,combine:x.combine,mapUv:ye&&_(x.map.channel),aoMapUv:L&&_(x.aoMap.channel),lightMapUv:ae&&_(x.lightMap.channel),bumpMapUv:Q&&_(x.bumpMap.channel),normalMapUv:Z&&_(x.normalMap.channel),displacementMapUv:pe&&_(x.displacementMap.channel),emissiveMapUv:we&&_(x.emissiveMap.channel),metalnessMapUv:Ce&&_(x.metalnessMap.channel),roughnessMapUv:z&&_(x.roughnessMap.channel),anisotropyMapUv:fe&&_(x.anisotropyMap.channel),clearcoatMapUv:xe&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:De&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(x.sheenRoughnessMap.channel),specularMapUv:Ue&&_(x.specularMap.channel),specularColorMapUv:Me&&_(x.specularColorMap.channel),specularIntensityMapUv:oe&&_(x.specularIntensityMap.channel),transmissionMapUv:H&&_(x.transmissionMap.channel),thicknessMapUv:$&&_(x.thicknessMap.channel),alphaMapUv:_e&&_(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Z||B),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(ye||_e),fog:!!A,useFog:x.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:F,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:X,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:We,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Bt,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ct,flipSided:x.side===Dt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Oe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&x.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function p(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let S in x.defines)v.push(S),v.push(x.defines[S]);return x.isRawShaderMaterial===!1&&(E(v,x),M(v,x),v.push(s.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function E(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function M(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){let v=g[x.type],S;if(v){let I=Ei[v];S=ps.clone(I.uniforms)}else S=x.uniforms;return S}function T(x,v){let S;for(let I=0,N=h.length;I<N;I++){let A=h[I];if(A.cacheKey===v){S=A,++S.usedTimes;break}}return S===void 0&&(S=new O_(s,v,x,o),h.push(S)),S}function w(x){if(--x.usedTimes===0){let v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),x.destroy()}}function b(x){l.remove(x)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:R}}function z_(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:o}}function G_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function zd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Gd(){let s=[],e=0,t=[],n=[],i=[];function o(){e=0,t.length=0,n.length=0,i.length=0}function r(u,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=r(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=r(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||G_),n.length>1&&n.sort(d||zd),i.length>1&&i.sort(d||zd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function V_(){let s=new WeakMap;function e(n,i){let o=s.get(n),r;return o===void 0?(r=new Gd,s.set(n,[r])):i>=o.length?(r=new Gd,o.push(r)):r=o[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function W_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new ce};break;case"SpotLight":t={position:new G,direction:new G,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function X_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Y_=0;function j_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function q_(s){let e=new W_,t=X_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let i=new G,o=new rt,r=new rt;function a(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,M=0,y=0,T=0,w=0,b=0;c.sort(j_);for(let x=0,v=c.length;x<v;x++){let S=c[x],I=S.color,N=S.intensity,A=S.distance,k=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=I.r*N,u+=I.g*N,d+=I.b*N;else if(S.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(S.sh.coefficients[U],N);b++}else if(S.isDirectionalLight){let U=e.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let j=S.shadow,W=t.get(S);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=S.shadow.matrix,E++}n.directional[f]=U,f++}else if(S.isSpotLight){let U=e.get(S);U.position.setFromMatrixPosition(S.matrixWorld),U.color.copy(I).multiplyScalar(N),U.distance=A,U.coneCos=Math.cos(S.angle),U.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),U.decay=S.decay,n.spot[_]=U;let j=S.shadow;if(S.map&&(n.spotLightMap[T]=S.map,T++,j.updateMatrices(S),S.castShadow&&w++),n.spotLightMatrix[_]=j.matrix,S.castShadow){let W=t.get(S);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=k,y++}_++}else if(S.isRectAreaLight){let U=e.get(S);U.color.copy(I).multiplyScalar(N),U.halfWidth.set(S.width*.5,0,0),U.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=U,m++}else if(S.isPointLight){let U=e.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity),U.distance=S.distance,U.decay=S.decay,S.castShadow){let j=S.shadow,W=t.get(S);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=S.shadow.matrix,M++}n.point[g]=U,g++}else if(S.isHemisphereLight){let U=e.get(S);U.skyColor.copy(S.color).multiplyScalar(N),U.groundColor.copy(S.groundColor).multiplyScalar(N),n.hemi[p]=U,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=b,n.version=Y_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Vd(s){let e=new q_(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function $_(s){let e=new WeakMap;function t(i,o=0){let r=e.get(i),a;return r===void 0?(a=new Vd(s),e.set(i,[a])):o>=r.length?(a=new Vd(s),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var uh=class extends Ln{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dh=class extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},K_=`void main() {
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
}`;function J_(s,e,t){let n=new yr,i=new He,o=new He,r=new It,a=new uh({depthPacking:F0}),l=new dh,c={},h=t.maxTextureSize,u={[Zn]:Dt,[Dt]:Zn,[ct]:ct},d=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:K_,fragmentShader:Z_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new D(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let p=this.type;this.render=function(w,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let x=s.getRenderTarget(),v=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Mi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==Di&&this.type===Di,A=p===Di&&this.type!==Di;for(let k=0,U=w.length;k<U;k++){let j=w[k],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let V=W.getFrameExtents();if(i.multiply(V),o.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/V.x),i.x=o.x*V.x,W.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/V.y),i.y=o.y*V.y,W.mapSize.y=o.y)),W.map===null||N===!0||A===!0){let ie=this.type!==Di?{minFilter:wn,magFilter:wn}:{};W.map!==null&&W.map.dispose(),W.map=new _n(i.x,i.y,ie),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let ee=W.getViewportCount();for(let ie=0;ie<ee;ie++){let X=W.getViewport(ie);r.set(o.x*X.x,o.y*X.y,o.x*X.z,o.y*X.w),I.viewport(r),W.updateMatrices(j,ie),n=W.getFrustum(),y(b,R,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Di&&E(W,R),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(x,v,S)};function E(w,b){let R=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _n(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,R,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,R,f,_,null)}function M(w,b,R,x){let v=null,S=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)v=S;else if(v=R.isPointLight===!0?l:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let I=v.uuid,N=b.uuid,A=c[I];A===void 0&&(A={},c[I]=A);let k=A[N];k===void 0&&(k=v.clone(),A[N]=k,b.addEventListener("dispose",T)),v=k}if(v.visible=b.visible,v.wireframe=b.wireframe,x===Di?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:u[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=s.properties.get(v);I.light=R}return v}function y(w,b,R,x,v){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let N=e.update(w),A=w.material;if(Array.isArray(A)){let k=N.groups;for(let U=0,j=k.length;U<j;U++){let W=k[U],V=A[W.materialIndex];if(V&&V.visible){let ee=M(w,V,x,v);w.onBeforeShadow(s,w,b,R,N,ee,W),s.renderBufferDirect(R,null,N,ee,w,W),w.onAfterShadow(s,w,b,R,N,ee,W)}}}else if(A.visible){let k=M(w,A,x,v);w.onBeforeShadow(s,w,b,R,N,k,null),s.renderBufferDirect(R,null,N,k,w,null),w.onAfterShadow(s,w,b,R,N,k,null)}}let I=w.children;for(let N=0,A=I.length;N<A;N++)y(I[N],b,R,x,v)}function T(w){w.target.removeEventListener("dispose",T);for(let R in c){let x=c[R],v=w.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}var Q_={[vc]:xc,[Ec]:bc,[Mc]:Tc,[go]:wc,[xc]:vc,[bc]:Ec,[Tc]:Mc,[wc]:go};function ev(s,e){function t(){let H=!1,$=new It,J=null,_e=new It(0,0,0,0);return{setMask:function(Re){J!==Re&&!H&&(s.colorMask(Re,Re,Re,Re),J=Re)},setLocked:function(Re){H=Re},setClear:function(Re,re,Oe,We,lt){lt===!0&&(Re*=We,re*=We,Oe*=We),$.set(Re,re,Oe,We),_e.equals($)===!1&&(s.clearColor(Re,re,Oe,We),_e.copy($))},reset:function(){H=!1,J=null,_e.set(-1,0,0,0)}}}function n(){let H=!1,$=!1,J=null,_e=null,Re=null;return{setReversed:function(re){if($!==re){let Oe=e.get("EXT_clip_control");$?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let We=Re;Re=null,this.setClear(We)}$=re},getReversed:function(){return $},setTest:function(re){re?P(s.DEPTH_TEST):F(s.DEPTH_TEST)},setMask:function(re){J!==re&&!H&&(s.depthMask(re),J=re)},setFunc:function(re){if($&&(re=Q_[re]),_e!==re){switch(re){case vc:s.depthFunc(s.NEVER);break;case xc:s.depthFunc(s.ALWAYS);break;case Ec:s.depthFunc(s.LESS);break;case go:s.depthFunc(s.LEQUAL);break;case Mc:s.depthFunc(s.EQUAL);break;case wc:s.depthFunc(s.GEQUAL);break;case bc:s.depthFunc(s.GREATER);break;case Tc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=re}},setLocked:function(re){H=re},setClear:function(re){Re!==re&&($&&(re=1-re),s.clearDepth(re),Re=re)},reset:function(){H=!1,J=null,_e=null,Re=null,$=!1}}}function i(){let H=!1,$=null,J=null,_e=null,Re=null,re=null,Oe=null,We=null,lt=null;return{setTest:function(ot){H||(ot?P(s.STENCIL_TEST):F(s.STENCIL_TEST))},setMask:function(ot){$!==ot&&!H&&(s.stencilMask(ot),$=ot)},setFunc:function(ot,ht,Jt){(J!==ot||_e!==ht||Re!==Jt)&&(s.stencilFunc(ot,ht,Jt),J=ot,_e=ht,Re=Jt)},setOp:function(ot,ht,Jt){(re!==ot||Oe!==ht||We!==Jt)&&(s.stencilOp(ot,ht,Jt),re=ot,Oe=ht,We=Jt)},setLocked:function(ot){H=ot},setClear:function(ot){lt!==ot&&(s.clearStencil(ot),lt=ot)},reset:function(){H=!1,$=null,J=null,_e=null,Re=null,re=null,Oe=null,We=null,lt=null}}}let o=new t,r=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,M=null,y=null,T=null,w=null,b=new ce(0,0,0),R=0,x=!1,v=null,S=null,I=null,N=null,A=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,j=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=j>=2);let V=null,ee={},ie=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),he=new It().fromArray(ie),te=new It().fromArray(X);function ue(H,$,J,_e){let Re=new Uint8Array(4),re=s.createTexture();s.bindTexture(H,re),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<J;Oe++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,Re):s.texImage2D($+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Re);return re}let C={};C[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),C[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),C[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),P(s.DEPTH_TEST),r.setFunc(go),Q(!1),Z(Xu),P(s.CULL_FACE),L(Mi);function P(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function F(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function q(H,$){return u[H]!==$?(s.bindFramebuffer(H,$),u[H]=$,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=$),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=$),!0):!1}function se(H,$){let J=f,_e=!1;if(H){J=d.get($),J===void 0&&(J=[],d.set($,J));let Re=H.textures;if(J.length!==Re.length||J[0]!==s.COLOR_ATTACHMENT0){for(let re=0,Oe=Re.length;re<Oe;re++)J[re]=s.COLOR_ATTACHMENT0+re;J.length=Re.length,_e=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,_e=!0);_e&&s.drawBuffers(J)}function ye(H){return g!==H?(s.useProgram(H),g=H,!0):!1}let ne={[Rs]:s.FUNC_ADD,[y0]:s.FUNC_SUBTRACT,[_0]:s.FUNC_REVERSE_SUBTRACT};ne[v0]=s.MIN,ne[x0]=s.MAX;let de={[E0]:s.ZERO,[M0]:s.ONE,[w0]:s.SRC_COLOR,[yc]:s.SRC_ALPHA,[C0]:s.SRC_ALPHA_SATURATE,[R0]:s.DST_COLOR,[T0]:s.DST_ALPHA,[b0]:s.ONE_MINUS_SRC_COLOR,[_c]:s.ONE_MINUS_SRC_ALPHA,[A0]:s.ONE_MINUS_DST_COLOR,[S0]:s.ONE_MINUS_DST_ALPHA,[P0]:s.CONSTANT_COLOR,[I0]:s.ONE_MINUS_CONSTANT_COLOR,[D0]:s.CONSTANT_ALPHA,[L0]:s.ONE_MINUS_CONSTANT_ALPHA};function L(H,$,J,_e,Re,re,Oe,We,lt,ot){if(H===Mi){_===!0&&(F(s.BLEND),_=!1);return}if(_===!1&&(P(s.BLEND),_=!0),H!==g0){if(H!==m||ot!==x){if((p!==Rs||y!==Rs)&&(s.blendEquation(s.FUNC_ADD),p=Rs,y=Rs),ot)switch(H){case ho:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ut:s.blendFunc(s.ONE,s.ONE);break;case Yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ju:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ho:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ut:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ju:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,M=null,T=null,w=null,b.set(0,0,0),R=0,m=H,x=ot}return}Re=Re||$,re=re||J,Oe=Oe||_e,($!==p||Re!==y)&&(s.blendEquationSeparate(ne[$],ne[Re]),p=$,y=Re),(J!==E||_e!==M||re!==T||Oe!==w)&&(s.blendFuncSeparate(de[J],de[_e],de[re],de[Oe]),E=J,M=_e,T=re,w=Oe),(We.equals(b)===!1||lt!==R)&&(s.blendColor(We.r,We.g,We.b,lt),b.copy(We),R=lt),m=H,x=!1}function ae(H,$){H.side===ct?F(s.CULL_FACE):P(s.CULL_FACE);let J=H.side===Dt;$&&(J=!J),Q(J),H.blending===ho&&H.transparent===!1?L(Mi):L(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);let _e=H.stencilWrite;a.setTest(_e),_e&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),we(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?P(s.SAMPLE_ALPHA_TO_COVERAGE):F(s.SAMPLE_ALPHA_TO_COVERAGE)}function Q(H){v!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),v=H)}function Z(H){H!==f0?(P(s.CULL_FACE),H!==S&&(H===Xu?s.cullFace(s.BACK):H===p0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):F(s.CULL_FACE),S=H}function pe(H){H!==I&&(U&&s.lineWidth(H),I=H)}function we(H,$,J){H?(P(s.POLYGON_OFFSET_FILL),(N!==$||A!==J)&&(s.polygonOffset($,J),N=$,A=J)):F(s.POLYGON_OFFSET_FILL)}function Ce(H){H?P(s.SCISSOR_TEST):F(s.SCISSOR_TEST)}function z(H){H===void 0&&(H=s.TEXTURE0+k-1),V!==H&&(s.activeTexture(H),V=H)}function B(H,$,J){J===void 0&&(V===null?J=s.TEXTURE0+k-1:J=V);let _e=ee[J];_e===void 0&&(_e={type:void 0,texture:void 0},ee[J]=_e),(_e.type!==H||_e.texture!==$)&&(V!==J&&(s.activeTexture(J),V=J),s.bindTexture(H,$||C[H]),_e.type=H,_e.texture=$)}function me(){let H=ee[V];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ve(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Be(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(H){he.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),he.copy(H))}function ke(H){te.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),te.copy(H))}function Ue(H,$){let J=c.get($);J===void 0&&(J=new WeakMap,c.set($,J));let _e=J.get(H);_e===void 0&&(_e=s.getUniformBlockIndex($,H.name),J.set(H,_e))}function Me(H,$){let _e=c.get($).get(H);l.get($)!==_e&&(s.uniformBlockBinding($,_e,H.__bindingPointIndex),l.set($,_e))}function oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},V=null,ee={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,M=null,y=null,T=null,w=null,b=new ce(0,0,0),R=0,x=!1,v=null,S=null,I=null,N=null,A=null,he.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:P,disable:F,bindFramebuffer:q,drawBuffers:se,useProgram:ye,setBlending:L,setMaterial:ae,setFlipSided:Q,setCullFace:Z,setLineWidth:pe,setPolygonOffset:we,setScissorTest:Ce,activeTexture:z,bindTexture:B,unbindTexture:me,compressedTexImage2D:ve,compressedTexImage3D:Se,texImage2D:Ie,texImage3D:Be,updateUBOMapping:Ue,uniformBlockBinding:Me,texStorage2D:De,texStorage3D:Y,texSubImage2D:le,texSubImage3D:Te,compressedTexSubImage2D:fe,compressedTexSubImage3D:xe,scissor:Fe,viewport:ke,reset:oe}}function Wd(s,e,t,n){let i=tv(n);switch(t){case bf:return s*e;case Sf:return s*e;case Rf:return s*e*2;case Xh:return s*e/i.components*i.byteLength;case Yh:return s*e/i.components*i.byteLength;case Af:return s*e*2/i.components*i.byteLength;case jh:return s*e*2/i.components*i.byteLength;case Tf:return s*e*3/i.components*i.byteLength;case $n:return s*e*4/i.components*i.byteLength;case qh:return s*e*4/i.components*i.byteLength;case wa:case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Pc:return Math.max(s,16)*Math.max(e,8)/4;case Rc:case Cc:return Math.max(s,8)*Math.max(e,8)/2;case Ic:case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ra:case qc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cf:case Kc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Zc:case Jc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tv(s){switch(s){case ki:case Ef:return{byteLength:1,components:1};case pr:case Mf:case gn:return{byteLength:2,components:1};case Vh:case Wh:return{byteLength:2,components:4};case Cs:case Gh:case Cn:return{byteLength:4,components:1};case wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function nv(s,e,t,n,i,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,B){return f?new OffscreenCanvas(z,B):mr("canvas")}function _(z,B,me){let ve=1,Se=Ce(z);if((Se.width>me||Se.height>me)&&(ve=me/Math.max(Se.width,Se.height)),ve<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let le=Math.floor(ve*Se.width),Te=Math.floor(ve*Se.height);u===void 0&&(u=g(le,Te));let fe=B?g(le,Te):u;return fe.width=le,fe.height=Te,fe.getContext("2d").drawImage(z,0,0,le,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+le+"x"+Te+")."),fe}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){s.generateMipmap(z)}function E(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(z,B,me,ve,Se=!1){if(z!==null){if(s[z]!==void 0)return s[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let le=B;if(B===s.RED&&(me===s.FLOAT&&(le=s.R32F),me===s.HALF_FLOAT&&(le=s.R16F),me===s.UNSIGNED_BYTE&&(le=s.R8)),B===s.RED_INTEGER&&(me===s.UNSIGNED_BYTE&&(le=s.R8UI),me===s.UNSIGNED_SHORT&&(le=s.R16UI),me===s.UNSIGNED_INT&&(le=s.R32UI),me===s.BYTE&&(le=s.R8I),me===s.SHORT&&(le=s.R16I),me===s.INT&&(le=s.R32I)),B===s.RG&&(me===s.FLOAT&&(le=s.RG32F),me===s.HALF_FLOAT&&(le=s.RG16F),me===s.UNSIGNED_BYTE&&(le=s.RG8)),B===s.RG_INTEGER&&(me===s.UNSIGNED_BYTE&&(le=s.RG8UI),me===s.UNSIGNED_SHORT&&(le=s.RG16UI),me===s.UNSIGNED_INT&&(le=s.RG32UI),me===s.BYTE&&(le=s.RG8I),me===s.SHORT&&(le=s.RG16I),me===s.INT&&(le=s.RG32I)),B===s.RGB_INTEGER&&(me===s.UNSIGNED_BYTE&&(le=s.RGB8UI),me===s.UNSIGNED_SHORT&&(le=s.RGB16UI),me===s.UNSIGNED_INT&&(le=s.RGB32UI),me===s.BYTE&&(le=s.RGB8I),me===s.SHORT&&(le=s.RGB16I),me===s.INT&&(le=s.RGB32I)),B===s.RGBA_INTEGER&&(me===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),me===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),me===s.UNSIGNED_INT&&(le=s.RGBA32UI),me===s.BYTE&&(le=s.RGBA8I),me===s.SHORT&&(le=s.RGBA16I),me===s.INT&&(le=s.RGBA32I)),B===s.RGB&&me===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),B===s.RGBA){let Te=Se?hl:Et.getTransfer(ve);me===s.FLOAT&&(le=s.RGBA32F),me===s.HALF_FLOAT&&(le=s.RGBA16F),me===s.UNSIGNED_BYTE&&(le=Te===Bt?s.SRGB8_ALPHA8:s.RGBA8),me===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),me===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(z,B){let me;return z?B===null||B===Cs||B===vo?me=s.DEPTH24_STENCIL8:B===Cn?me=s.DEPTH32F_STENCIL8:B===pr&&(me=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Cs||B===vo?me=s.DEPTH_COMPONENT24:B===Cn?me=s.DEPTH_COMPONENT32F:B===pr&&(me=s.DEPTH_COMPONENT16),me}function T(z,B){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==wn&&z.minFilter!==jt?Math.log2(Math.max(B.width,B.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?B.mipmaps.length:1}function w(z){let B=z.target;B.removeEventListener("dispose",w),R(B),B.isVideoTexture&&h.delete(B)}function b(z){let B=z.target;B.removeEventListener("dispose",b),v(B)}function R(z){let B=n.get(z);if(B.__webglInit===void 0)return;let me=z.source,ve=d.get(me);if(ve){let Se=ve[B.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&x(z),Object.keys(ve).length===0&&d.delete(me)}n.remove(z)}function x(z){let B=n.get(z);s.deleteTexture(B.__webglTexture);let me=z.source,ve=d.get(me);delete ve[B.__cacheKey],r.memory.textures--}function v(z){let B=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(B.__webglFramebuffer[ve]))for(let Se=0;Se<B.__webglFramebuffer[ve].length;Se++)s.deleteFramebuffer(B.__webglFramebuffer[ve][Se]);else s.deleteFramebuffer(B.__webglFramebuffer[ve]);B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer[ve])}else{if(Array.isArray(B.__webglFramebuffer))for(let ve=0;ve<B.__webglFramebuffer.length;ve++)s.deleteFramebuffer(B.__webglFramebuffer[ve]);else s.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&s.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let ve=0;ve<B.__webglColorRenderbuffer.length;ve++)B.__webglColorRenderbuffer[ve]&&s.deleteRenderbuffer(B.__webglColorRenderbuffer[ve]);B.__webglDepthRenderbuffer&&s.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let me=z.textures;for(let ve=0,Se=me.length;ve<Se;ve++){let le=n.get(me[ve]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),r.memory.textures--),n.remove(me[ve])}n.remove(z)}let S=0;function I(){S=0}function N(){let z=S;return z>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+i.maxTextures),S+=1,z}function A(z){let B=[];return B.push(z.wrapS),B.push(z.wrapT),B.push(z.wrapR||0),B.push(z.magFilter),B.push(z.minFilter),B.push(z.anisotropy),B.push(z.internalFormat),B.push(z.format),B.push(z.type),B.push(z.generateMipmaps),B.push(z.premultiplyAlpha),B.push(z.flipY),B.push(z.unpackAlignment),B.push(z.colorSpace),B.join()}function k(z,B){let me=n.get(z);if(z.isVideoTexture&&pe(z),z.isRenderTargetTexture===!1&&z.version>0&&me.__version!==z.version){let ve=z.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(me,z,B);return}}t.bindTexture(s.TEXTURE_2D,me.__webglTexture,s.TEXTURE0+B)}function U(z,B){let me=n.get(z);if(z.version>0&&me.__version!==z.version){te(me,z,B);return}t.bindTexture(s.TEXTURE_2D_ARRAY,me.__webglTexture,s.TEXTURE0+B)}function j(z,B){let me=n.get(z);if(z.version>0&&me.__version!==z.version){te(me,z,B);return}t.bindTexture(s.TEXTURE_3D,me.__webglTexture,s.TEXTURE0+B)}function W(z,B){let me=n.get(z);if(z.version>0&&me.__version!==z.version){ue(me,z,B);return}t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture,s.TEXTURE0+B)}let V={[Fn]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[fr]:s.MIRRORED_REPEAT},ee={[wn]:s.NEAREST,[zh]:s.NEAREST_MIPMAP_NEAREST,[ao]:s.NEAREST_MIPMAP_LINEAR,[jt]:s.LINEAR,[rr]:s.LINEAR_MIPMAP_NEAREST,[pi]:s.LINEAR_MIPMAP_LINEAR},ie={[G0]:s.NEVER,[q0]:s.ALWAYS,[V0]:s.LESS,[Df]:s.LEQUAL,[W0]:s.EQUAL,[j0]:s.GEQUAL,[X0]:s.GREATER,[Y0]:s.NOTEQUAL};function X(z,B){if(B.type===Cn&&e.has("OES_texture_float_linear")===!1&&(B.magFilter===jt||B.magFilter===rr||B.magFilter===ao||B.magFilter===pi||B.minFilter===jt||B.minFilter===rr||B.minFilter===ao||B.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(z,s.TEXTURE_WRAP_S,V[B.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,V[B.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,V[B.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,ee[B.magFilter]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,ee[B.minFilter]),B.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,ie[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===wn||B.minFilter!==ao&&B.minFilter!==pi||B.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,i.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function he(z,B){let me=!1;z.__webglInit===void 0&&(z.__webglInit=!0,B.addEventListener("dispose",w));let ve=B.source,Se=d.get(ve);Se===void 0&&(Se={},d.set(ve,Se));let le=A(B);if(le!==z.__cacheKey){Se[le]===void 0&&(Se[le]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,me=!0),Se[le].usedTimes++;let Te=Se[z.__cacheKey];Te!==void 0&&(Se[z.__cacheKey].usedTimes--,Te.usedTimes===0&&x(B)),z.__cacheKey=le,z.__webglTexture=Se[le].texture}return me}function te(z,B,me){let ve=s.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(ve=s.TEXTURE_2D_ARRAY),B.isData3DTexture&&(ve=s.TEXTURE_3D);let Se=he(z,B),le=B.source;t.bindTexture(ve,z.__webglTexture,s.TEXTURE0+me);let Te=n.get(le);if(le.version!==Te.__version||Se===!0){t.activeTexture(s.TEXTURE0+me);let fe=Et.getPrimaries(Et.workingColorSpace),xe=B.colorSpace===ss?null:Et.getPrimaries(B.colorSpace),De=B.colorSpace===ss||fe===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,B.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,B.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Y=_(B.image,!1,i.maxTextureSize);Y=we(B,Y);let Ie=o.convert(B.format,B.colorSpace),Be=o.convert(B.type),Fe=M(B.internalFormat,Ie,Be,B.colorSpace,B.isVideoTexture);X(ve,B);let ke,Ue=B.mipmaps,Me=B.isVideoTexture!==!0,oe=Te.__version===void 0||Se===!0,H=le.dataReady,$=T(B,Y);if(B.isDepthTexture)Fe=y(B.format===xo,B.type),oe&&(Me?t.texStorage2D(s.TEXTURE_2D,1,Fe,Y.width,Y.height):t.texImage2D(s.TEXTURE_2D,0,Fe,Y.width,Y.height,0,Ie,Be,null));else if(B.isDataTexture)if(Ue.length>0){Me&&oe&&t.texStorage2D(s.TEXTURE_2D,$,Fe,Ue[0].width,Ue[0].height);for(let J=0,_e=Ue.length;J<_e;J++)ke=Ue[J],Me?H&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ke.width,ke.height,Ie,Be,ke.data):t.texImage2D(s.TEXTURE_2D,J,Fe,ke.width,ke.height,0,Ie,Be,ke.data);B.generateMipmaps=!1}else Me?(oe&&t.texStorage2D(s.TEXTURE_2D,$,Fe,Y.width,Y.height),H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Y.width,Y.height,Ie,Be,Y.data)):t.texImage2D(s.TEXTURE_2D,0,Fe,Y.width,Y.height,0,Ie,Be,Y.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){Me&&oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$,Fe,Ue[0].width,Ue[0].height,Y.depth);for(let J=0,_e=Ue.length;J<_e;J++)if(ke=Ue[J],B.format!==$n)if(Ie!==null)if(Me){if(H)if(B.layerUpdates.size>0){let Re=Wd(ke.width,ke.height,B.format,B.type);for(let re of B.layerUpdates){let Oe=ke.data.subarray(re*Re/ke.data.BYTES_PER_ELEMENT,(re+1)*Re/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,re,ke.width,ke.height,1,Ie,Oe)}B.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ke.width,ke.height,Y.depth,Ie,ke.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Fe,ke.width,ke.height,Y.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?H&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ke.width,ke.height,Y.depth,Ie,Be,ke.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,Fe,ke.width,ke.height,Y.depth,0,Ie,Be,ke.data)}else{Me&&oe&&t.texStorage2D(s.TEXTURE_2D,$,Fe,Ue[0].width,Ue[0].height);for(let J=0,_e=Ue.length;J<_e;J++)ke=Ue[J],B.format!==$n?Ie!==null?Me?H&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ke.width,ke.height,Ie,ke.data):t.compressedTexImage2D(s.TEXTURE_2D,J,Fe,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?H&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,ke.width,ke.height,Ie,Be,ke.data):t.texImage2D(s.TEXTURE_2D,J,Fe,ke.width,ke.height,0,Ie,Be,ke.data)}else if(B.isDataArrayTexture)if(Me){if(oe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$,Fe,Y.width,Y.height,Y.depth),H)if(B.layerUpdates.size>0){let J=Wd(Y.width,Y.height,B.format,B.type);for(let _e of B.layerUpdates){let Re=Y.data.subarray(_e*J/Y.data.BYTES_PER_ELEMENT,(_e+1)*J/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,Y.width,Y.height,1,Ie,Be,Re)}B.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,Ie,Be,Y.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Fe,Y.width,Y.height,Y.depth,0,Ie,Be,Y.data);else if(B.isData3DTexture)Me?(oe&&t.texStorage3D(s.TEXTURE_3D,$,Fe,Y.width,Y.height,Y.depth),H&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,Ie,Be,Y.data)):t.texImage3D(s.TEXTURE_3D,0,Fe,Y.width,Y.height,Y.depth,0,Ie,Be,Y.data);else if(B.isFramebufferTexture){if(oe)if(Me)t.texStorage2D(s.TEXTURE_2D,$,Fe,Y.width,Y.height);else{let J=Y.width,_e=Y.height;for(let Re=0;Re<$;Re++)t.texImage2D(s.TEXTURE_2D,Re,Fe,J,_e,0,Ie,Be,null),J>>=1,_e>>=1}}else if(Ue.length>0){if(Me&&oe){let J=Ce(Ue[0]);t.texStorage2D(s.TEXTURE_2D,$,Fe,J.width,J.height)}for(let J=0,_e=Ue.length;J<_e;J++)ke=Ue[J],Me?H&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Ie,Be,ke):t.texImage2D(s.TEXTURE_2D,J,Fe,Ie,Be,ke);B.generateMipmaps=!1}else if(Me){if(oe){let J=Ce(Y);t.texStorage2D(s.TEXTURE_2D,$,Fe,J.width,J.height)}H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie,Be,Y)}else t.texImage2D(s.TEXTURE_2D,0,Fe,Ie,Be,Y);m(B)&&p(ve),Te.__version=le.version,B.onUpdate&&B.onUpdate(B)}z.__version=B.version}function ue(z,B,me){if(B.image.length!==6)return;let ve=he(z,B),Se=B.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+me);let le=n.get(Se);if(Se.version!==le.__version||ve===!0){t.activeTexture(s.TEXTURE0+me);let Te=Et.getPrimaries(Et.workingColorSpace),fe=B.colorSpace===ss?null:Et.getPrimaries(B.colorSpace),xe=B.colorSpace===ss||Te===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,B.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,B.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let De=B.isCompressedTexture||B.image[0].isCompressedTexture,Y=B.image[0]&&B.image[0].isDataTexture,Ie=[];for(let _e=0;_e<6;_e++)!De&&!Y?Ie[_e]=_(B.image[_e],!0,i.maxCubemapSize):Ie[_e]=Y?B.image[_e].image:B.image[_e],Ie[_e]=we(B,Ie[_e]);let Be=Ie[0],Fe=o.convert(B.format,B.colorSpace),ke=o.convert(B.type),Ue=M(B.internalFormat,Fe,ke,B.colorSpace),Me=B.isVideoTexture!==!0,oe=le.__version===void 0||ve===!0,H=Se.dataReady,$=T(B,Be);X(s.TEXTURE_CUBE_MAP,B);let J;if(De){Me&&oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,$,Ue,Be.width,Be.height);for(let _e=0;_e<6;_e++){J=Ie[_e].mipmaps;for(let Re=0;Re<J.length;Re++){let re=J[Re];B.format!==$n?Fe!==null?Me?H&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re,0,0,re.width,re.height,Fe,re.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re,Ue,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re,0,0,re.width,re.height,Fe,ke,re.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re,Ue,re.width,re.height,0,Fe,ke,re.data)}}}else{if(J=B.mipmaps,Me&&oe){J.length>0&&$++;let _e=Ce(Ie[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,$,Ue,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Y){Me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ie[_e].width,Ie[_e].height,Fe,ke,Ie[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ue,Ie[_e].width,Ie[_e].height,0,Fe,ke,Ie[_e].data);for(let Re=0;Re<J.length;Re++){let Oe=J[Re].image[_e].image;Me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re+1,0,0,Oe.width,Oe.height,Fe,ke,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re+1,Ue,Oe.width,Oe.height,0,Fe,ke,Oe.data)}}else{Me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Fe,ke,Ie[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ue,Fe,ke,Ie[_e]);for(let Re=0;Re<J.length;Re++){let re=J[Re];Me?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re+1,0,0,Fe,ke,re.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re+1,Ue,Fe,ke,re.image[_e])}}}m(B)&&p(s.TEXTURE_CUBE_MAP),le.__version=Se.version,B.onUpdate&&B.onUpdate(B)}z.__version=B.version}function C(z,B,me,ve,Se,le){let Te=o.convert(me.format,me.colorSpace),fe=o.convert(me.type),xe=M(me.internalFormat,Te,fe,me.colorSpace),De=n.get(B),Y=n.get(me);if(Y.__renderTarget=B,!De.__hasExternalTextures){let Ie=Math.max(1,B.width>>le),Be=Math.max(1,B.height>>le);Se===s.TEXTURE_3D||Se===s.TEXTURE_2D_ARRAY?t.texImage3D(Se,le,xe,Ie,Be,B.depth,0,Te,fe,null):t.texImage2D(Se,le,xe,Ie,Be,0,Te,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),Z(B)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,Se,Y.__webglTexture,0,Q(B)):(Se===s.TEXTURE_2D||Se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ve,Se,Y.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function P(z,B,me){if(s.bindRenderbuffer(s.RENDERBUFFER,z),B.depthBuffer){let ve=B.depthTexture,Se=ve&&ve.isDepthTexture?ve.type:null,le=y(B.stencilBuffer,Se),Te=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=Q(B);Z(B)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe,le,B.width,B.height):me?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,le,B.width,B.height):s.renderbufferStorage(s.RENDERBUFFER,le,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,z)}else{let ve=B.textures;for(let Se=0;Se<ve.length;Se++){let le=ve[Se],Te=o.convert(le.format,le.colorSpace),fe=o.convert(le.type),xe=M(le.internalFormat,Te,fe,le.colorSpace),De=Q(B);me&&Z(B)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,De,xe,B.width,B.height):Z(B)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De,xe,B.width,B.height):s.renderbufferStorage(s.RENDERBUFFER,xe,B.width,B.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function F(z,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ve=n.get(B.depthTexture);ve.__renderTarget=B,(!ve.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)&&(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),k(B.depthTexture,0);let Se=ve.__webglTexture,le=Q(B);if(B.depthTexture.format===uo)Z(B)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0);else if(B.depthTexture.format===xo)Z(B)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function q(z){let B=n.get(z),me=z.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==z.depthTexture){let ve=z.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),ve){let Se=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,ve.removeEventListener("dispose",Se)};ve.addEventListener("dispose",Se),B.__depthDisposeCallback=Se}B.__boundDepthTexture=ve}if(z.depthTexture&&!B.__autoAllocateDepthBuffer){if(me)throw new Error("target.depthTexture not supported in Cube render targets");F(B.__webglFramebuffer,z)}else if(me){B.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer[ve]),B.__webglDepthbuffer[ve]===void 0)B.__webglDepthbuffer[ve]=s.createRenderbuffer(),P(B.__webglDepthbuffer[ve],z,!1);else{let Se=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=B.__webglDepthbuffer[ve];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,le)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=s.createRenderbuffer(),P(B.__webglDepthbuffer,z,!1);else{let ve=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=B.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,Se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(z,B,me){let ve=n.get(z);B!==void 0&&C(ve.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),me!==void 0&&q(z)}function ye(z){let B=z.texture,me=n.get(z),ve=n.get(B);z.addEventListener("dispose",b);let Se=z.textures,le=z.isWebGLCubeRenderTarget===!0,Te=Se.length>1;if(Te||(ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture()),ve.__version=B.version,r.memory.textures++),le){me.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(B.mipmaps&&B.mipmaps.length>0){me.__webglFramebuffer[fe]=[];for(let xe=0;xe<B.mipmaps.length;xe++)me.__webglFramebuffer[fe][xe]=s.createFramebuffer()}else me.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){me.__webglFramebuffer=[];for(let fe=0;fe<B.mipmaps.length;fe++)me.__webglFramebuffer[fe]=s.createFramebuffer()}else me.__webglFramebuffer=s.createFramebuffer();if(Te)for(let fe=0,xe=Se.length;fe<xe;fe++){let De=n.get(Se[fe]);De.__webglTexture===void 0&&(De.__webglTexture=s.createTexture(),r.memory.textures++)}if(z.samples>0&&Z(z)===!1){me.__webglMultisampledFramebuffer=s.createFramebuffer(),me.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer);for(let fe=0;fe<Se.length;fe++){let xe=Se[fe];me.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let De=o.convert(xe.format,xe.colorSpace),Y=o.convert(xe.type),Ie=M(xe.internalFormat,De,Y,xe.colorSpace,z.isXRRenderTarget===!0),Be=Q(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Ie,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,me.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(me.__webglDepthRenderbuffer=s.createRenderbuffer(),P(me.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ve.__webglTexture),X(s.TEXTURE_CUBE_MAP,B);for(let fe=0;fe<6;fe++)if(B.mipmaps&&B.mipmaps.length>0)for(let xe=0;xe<B.mipmaps.length;xe++)C(me.__webglFramebuffer[fe][xe],z,B,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else C(me.__webglFramebuffer[fe],z,B,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(B)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let fe=0,xe=Se.length;fe<xe;fe++){let De=Se[fe],Y=n.get(De);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture),X(s.TEXTURE_2D,De),C(me.__webglFramebuffer,z,De,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,0),m(De)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(fe=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,ve.__webglTexture),X(fe,B),B.mipmaps&&B.mipmaps.length>0)for(let xe=0;xe<B.mipmaps.length;xe++)C(me.__webglFramebuffer[xe],z,B,s.COLOR_ATTACHMENT0,fe,xe);else C(me.__webglFramebuffer,z,B,s.COLOR_ATTACHMENT0,fe,0);m(B)&&p(fe),t.unbindTexture()}z.depthBuffer&&q(z)}function ne(z){let B=z.textures;for(let me=0,ve=B.length;me<ve;me++){let Se=B[me];if(m(Se)){let le=E(z),Te=n.get(Se).__webglTexture;t.bindTexture(le,Te),p(le),t.unbindTexture()}}}let de=[],L=[];function ae(z){if(z.samples>0){if(Z(z)===!1){let B=z.textures,me=z.width,ve=z.height,Se=s.COLOR_BUFFER_BIT,le=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(z),fe=B.length>1;if(fe)for(let xe=0;xe<B.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let xe=0;xe<B.length;xe++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Se|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Se|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);let De=n.get(B[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,me,ve,0,0,me,ve,Se,s.NEAREST),l===!0&&(de.length=0,L.length=0,de.push(s.COLOR_ATTACHMENT0+xe),z.depthBuffer&&z.resolveDepthBuffer===!1&&(de.push(le),L.push(le),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let xe=0;xe<B.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);let De=n.get(B[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let B=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[B])}}}function Q(z){return Math.min(i.maxSamples,z.samples)}function Z(z){let B=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function pe(z){let B=r.render.frame;h.get(z)!==B&&(h.set(z,B),z.update())}function we(z,B){let me=z.colorSpace,ve=z.format,Se=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||me!==yn&&me!==ss&&(Et.getTransfer(me)===Bt?(ve!==$n||Se!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",me)),B}function Ce(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=U,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=se,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=C,this.useMultisampledRTT=Z}function iv(s,e){function t(n,i=ss){let o,r=Et.getTransfer(i);if(n===ki)return s.UNSIGNED_BYTE;if(n===Vh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ef)return s.BYTE;if(n===Mf)return s.SHORT;if(n===pr)return s.UNSIGNED_SHORT;if(n===Gh)return s.INT;if(n===Cs)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===gn)return s.HALF_FLOAT;if(n===bf)return s.ALPHA;if(n===Tf)return s.RGB;if(n===$n)return s.RGBA;if(n===Sf)return s.LUMINANCE;if(n===Rf)return s.LUMINANCE_ALPHA;if(n===uo)return s.DEPTH_COMPONENT;if(n===xo)return s.DEPTH_STENCIL;if(n===Xh)return s.RED;if(n===Yh)return s.RED_INTEGER;if(n===Af)return s.RG;if(n===jh)return s.RG_INTEGER;if(n===qh)return s.RGBA_INTEGER;if(n===wa||n===ba||n===Ta||n===Sa)if(r===Bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Ac||n===Cc||n===Pc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Rc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===Dc||n===Lc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ic||n===Dc)return r===Bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Lc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hc||n===Nc||n===Bc||n===kc||n===Oc||n===Uc||n===Fc||n===zc||n===Gc||n===Vc||n===Wc||n===Xc||n===Yc||n===jc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Hc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return r===Bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===qc||n===$c)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Ra)return r===Bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cf||n===Kc||n===Zc||n===Jc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ra)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var fh=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pe=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ov=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new pn,o=e.properties.get(i);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:ov,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new D(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Oi{constructor(e,t){super();let n=this,i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new ph,m=t.getContextAttributes(),p=null,E=null,M=[],y=[],T=new He,w=null,b=new ln;b.viewport=new It;let R=new ln;R.viewport=new It;let x=[b,R],v=new fh,S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ue=M[te];return ue===void 0&&(ue=new lr,M[te]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(te){let ue=M[te];return ue===void 0&&(ue=new lr,M[te]=ue),ue.getGripSpace()},this.getHand=function(te){let ue=M[te];return ue===void 0&&(ue=new lr,M[te]=ue),ue.getHandSpace()};function N(te){let ue=y.indexOf(te.inputSource);if(ue===-1)return;let C=M[ue];C!==void 0&&(C.update(te.inputSource,te.frame,c||r),C.dispatchEvent({type:te.type,data:te.inputSource}))}function A(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",A),i.removeEventListener("inputsourceschange",k);for(let te=0;te<M.length;te++){let ue=y[te];ue!==null&&(y[te]=null,M[te].disconnect(ue))}S=null,I=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,E=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){o=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",A),i.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new _n(f.framebufferWidth,f.framebufferHeight,{format:$n,type:ki,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,C=null,P=null;m.depth&&(P=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?xo:uo,C=m.stencil?vo:Cs);let F={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:o};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(F),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new _n(d.textureWidth,d.textureHeight,{format:$n,type:ki,depthTexture:new Na(d.textureWidth,d.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(te){for(let ue=0;ue<te.removed.length;ue++){let C=te.removed[ue],P=y.indexOf(C);P>=0&&(y[P]=null,M[P].disconnect(C))}for(let ue=0;ue<te.added.length;ue++){let C=te.added[ue],P=y.indexOf(C);if(P===-1){for(let q=0;q<M.length;q++)if(q>=y.length){y.push(C),P=q;break}else if(y[q]===null){y[q]=C,P=q;break}if(P===-1)break}let F=M[P];F&&F.connect(C)}}let U=new G,j=new G;function W(te,ue,C){U.setFromMatrixPosition(ue.matrixWorld),j.setFromMatrixPosition(C.matrixWorld);let P=U.distanceTo(j),F=ue.projectionMatrix.elements,q=C.projectionMatrix.elements,se=F[14]/(F[10]-1),ye=F[14]/(F[10]+1),ne=(F[9]+1)/F[5],de=(F[9]-1)/F[5],L=(F[8]-1)/F[0],ae=(q[8]+1)/q[0],Q=se*L,Z=se*ae,pe=P/(-L+ae),we=pe*-L;if(ue.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(we),te.translateZ(pe),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),F[10]===-1)te.projectionMatrix.copy(ue.projectionMatrix),te.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Ce=se+pe,z=ye+pe,B=Q-we,me=Z+(P-we),ve=ne*ye/z*Ce,Se=de*ye/z*Ce;te.projectionMatrix.makePerspective(B,me,ve,Se,Ce,z),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function V(te,ue){ue===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ue.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let ue=te.near,C=te.far;_.texture!==null&&(_.depthNear>0&&(ue=_.depthNear),_.depthFar>0&&(C=_.depthFar)),v.near=R.near=b.near=ue,v.far=R.far=b.far=C,(S!==v.near||I!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,I=v.far),b.layers.mask=te.layers.mask|2,R.layers.mask=te.layers.mask|4,v.layers.mask=b.layers.mask|R.layers.mask;let P=te.parent,F=v.cameras;V(v,P);for(let q=0;q<F.length;q++)V(F[q],P);F.length===2?W(v,b,R):v.projectionMatrix.copy(b.projectionMatrix),ee(te,v,P)};function ee(te,ue,C){C===null?te.matrix.copy(ue.matrixWorld):(te.matrix.copy(C.matrixWorld),te.matrix.invert(),te.matrix.multiply(ue.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ue.projectionMatrix),te.projectionMatrixInverse.copy(ue.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=wo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ie=null;function X(te,ue){if(h=ue.getViewerPose(c||r),g=ue,h!==null){let C=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let P=!1;C.length!==v.cameras.length&&(v.cameras.length=0,P=!0);for(let q=0;q<C.length;q++){let se=C[q],ye=null;if(f!==null)ye=f.getViewport(se);else{let de=u.getViewSubImage(d,se);ye=de.viewport,q===0&&(e.setRenderTargetTextures(E,de.colorTexture,d.ignoreDepthValues?void 0:de.depthStencilTexture),e.setRenderTarget(E))}let ne=x[q];ne===void 0&&(ne=new ln,ne.layers.enable(q),ne.viewport=new It,x[q]=ne),ne.matrix.fromArray(se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ye.x,ye.y,ye.width,ye.height),q===0&&(v.matrix.copy(ne.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),P===!0&&v.cameras.push(ne)}let F=i.enabledFeatures;if(F&&F.includes("depth-sensing")){let q=u.getDepthInformation(C[0]);q&&q.isValid&&q.texture&&_.init(e,q,i.renderState)}}for(let C=0;C<M.length;C++){let P=y[C],F=M[C];P!==null&&F!==void 0&&F.update(P,ue,c||r)}ie&&ie(te,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let he=new Bf;he.setAnimationLoop(X),this.setAnimationLoop=function(te){ie=te},this.dispose=function(){}}},Ts=new bn,av=new rt;function lv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nf(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,E,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),_(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),M=E.envMap,y=E.envMapRotation;M&&(m.envMap.value=M,Ts.copy(y),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),m.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Ts)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function cv(s,e,t,n){let i={},o={},r=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){let y=M.program;n.uniformBlockBinding(E,y)}function c(E,M){let y=i[E.id];y===void 0&&(g(E),y=h(E),i[E.id]=y,E.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(E,T);let w=e.render.frame;o[E.id]!==w&&(d(E),o[E.id]=w)}function h(E){let M=u();E.__bindingPointIndex=M;let y=s.createBuffer(),T=E.__size,w=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function u(){for(let E=0;E<a;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let M=i[E.id],y=E.uniforms,T=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,b=y.length;w<b;w++){let R=Array.isArray(y[w])?y[w]:[y[w]];for(let x=0,v=R.length;x<v;x++){let S=R[x];if(f(S,w,x,T)===!0){let I=S.__offset,N=Array.isArray(S.value)?S.value:[S.value],A=0;for(let k=0;k<N.length;k++){let U=N[k],j=_(U);typeof U=="number"||typeof U=="boolean"?(S.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,I+A,S.__data)):U.isMatrix3?(S.__data[0]=U.elements[0],S.__data[1]=U.elements[1],S.__data[2]=U.elements[2],S.__data[3]=0,S.__data[4]=U.elements[3],S.__data[5]=U.elements[4],S.__data[6]=U.elements[5],S.__data[7]=0,S.__data[8]=U.elements[6],S.__data[9]=U.elements[7],S.__data[10]=U.elements[8],S.__data[11]=0):(U.toArray(S.__data,A),A+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,M,y,T){let w=E.value,b=M+"_"+y;if(T[b]===void 0)return typeof w=="number"||typeof w=="boolean"?T[b]=w:T[b]=w.clone(),!0;{let R=T[b];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[b]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(E){let M=E.uniforms,y=0,T=16;for(let b=0,R=M.length;b<R;b++){let x=Array.isArray(M[b])?M[b]:[M[b]];for(let v=0,S=x.length;v<S;v++){let I=x[v],N=Array.isArray(I.value)?I.value:[I.value];for(let A=0,k=N.length;A<k;A++){let U=N[A],j=_(U),W=y%T,V=W%j.boundary,ee=W+V;y+=V,ee!==0&&T-ee<j.storage&&(y+=T-ee),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=j.storage}}}let w=y%T;return w>0&&(y+=T-w),E.__size=y,E.__cache={},this}function _(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){let M=E.target;M.removeEventListener("dispose",m);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete o[M.id]}function p(){for(let E in i)s.deleteBuffer(i[E]);r=[],i={},o={}}return{bind:l,update:c,dispose:p}}var Ba=class{constructor(e={}){let{canvas:t=um(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,E=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=rs,this.toneMappingExposure=1;let y=this,T=!1,w=0,b=0,R=null,x=-1,v=null,S=new It,I=new It,N=null,A=new ce(0),k=0,U=t.width,j=t.height,W=1,V=null,ee=null,ie=new It(0,0,U,j),X=new It(0,0,U,j),he=!1,te=new yr,ue=!1,C=!1,P=new rt,F=new rt,q=new G,se=new It,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function de(){return R===null?W:1}let L=n;function ae(O,K){return t.getContext(O,K)}try{let O={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nh}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",re,!1),L===null){let K="webgl2";if(L=ae(K,O),L===null)throw ae(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let Q,Z,pe,we,Ce,z,B,me,ve,Se,le,Te,fe,xe,De,Y,Ie,Be,Fe,ke,Ue,Me,oe,H;function $(){Q=new Ty(L),Q.init(),Me=new iv(L,Q),Z=new vy(L,Q,e,Me),pe=new ev(L,Q),Z.reverseDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),we=new Ay(L),Ce=new z_,z=new nv(L,Q,pe,Ce,Z,Me,we),B=new Ey(y),me=new by(y),ve=new Nm(L),oe=new yy(L,ve),Se=new Sy(L,ve,we,oe),le=new Py(L,Se,ve,we),Fe=new Cy(L,Z,z),Y=new xy(Ce),Te=new F_(y,B,me,Q,Z,oe,Y),fe=new lv(y,Ce),xe=new V_,De=new $_(Q),Be=new gy(y,B,me,pe,le,f,l),Ie=new J_(y,le,Z),H=new cv(L,we,Z,pe),ke=new _y(L,Q,we),Ue=new Ry(L,Q,we),we.programs=Te.programs,y.capabilities=Z,y.extensions=Q,y.properties=Ce,y.renderLists=xe,y.shadowMap=Ie,y.state=pe,y.info=we}$();let J=new mh(y,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let O=Q.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Q.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(O){O!==void 0&&(W=O,this.setSize(U,j,!1))},this.getSize=function(O){return O.set(U,j)},this.setSize=function(O,K,Ee=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=O,j=K,t.width=Math.floor(O*W),t.height=Math.floor(K*W),Ee===!0&&(t.style.width=O+"px",t.style.height=K+"px"),this.setViewport(0,0,O,K)},this.getDrawingBufferSize=function(O){return O.set(U*W,j*W).floor()},this.setDrawingBufferSize=function(O,K,Ee){U=O,j=K,W=Ee,t.width=Math.floor(O*Ee),t.height=Math.floor(K*Ee),this.setViewport(0,0,O,K)},this.getCurrentViewport=function(O){return O.copy(S)},this.getViewport=function(O){return O.copy(ie)},this.setViewport=function(O,K,Ee,be){O.isVector4?ie.set(O.x,O.y,O.z,O.w):ie.set(O,K,Ee,be),pe.viewport(S.copy(ie).multiplyScalar(W).round())},this.getScissor=function(O){return O.copy(X)},this.setScissor=function(O,K,Ee,be){O.isVector4?X.set(O.x,O.y,O.z,O.w):X.set(O,K,Ee,be),pe.scissor(I.copy(X).multiplyScalar(W).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(O){pe.setScissorTest(he=O)},this.setOpaqueSort=function(O){V=O},this.setTransparentSort=function(O){ee=O},this.getClearColor=function(O){return O.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(O=!0,K=!0,Ee=!0){let be=0;if(O){let ge=!1;if(R!==null){let ze=R.texture.format;ge=ze===qh||ze===jh||ze===Yh}if(ge){let ze=R.texture.type,Ye=ze===ki||ze===Cs||ze===pr||ze===vo||ze===Vh||ze===Wh,Qe=Be.getClearColor(),tt=Be.getClearAlpha(),mt=Qe.r,yt=Qe.g,nt=Qe.b;Ye?(g[0]=mt,g[1]=yt,g[2]=nt,g[3]=tt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=mt,_[1]=yt,_[2]=nt,_[3]=tt,L.clearBufferiv(L.COLOR,0,_))}else be|=L.COLOR_BUFFER_BIT}K&&(be|=L.DEPTH_BUFFER_BIT),Ee&&(be|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",re,!1),xe.dispose(),De.dispose(),Ce.dispose(),B.dispose(),me.dispose(),le.dispose(),oe.dispose(),H.dispose(),Te.dispose(),J.dispose(),J.removeEventListener("sessionstart",on),J.removeEventListener("sessionend",Qt),rn.stop()};function _e(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let O=we.autoReset,K=Ie.enabled,Ee=Ie.autoUpdate,be=Ie.needsUpdate,ge=Ie.type;$(),we.autoReset=O,Ie.enabled=K,Ie.autoUpdate=Ee,Ie.needsUpdate=be,Ie.type=ge}function re(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Oe(O){let K=O.target;K.removeEventListener("dispose",Oe),We(K)}function We(O){lt(O),Ce.remove(O)}function lt(O){let K=Ce.get(O).programs;K!==void 0&&(K.forEach(function(Ee){Te.releaseProgram(Ee)}),O.isShaderMaterial&&Te.releaseShaderCache(O))}this.renderBufferDirect=function(O,K,Ee,be,ge,ze){K===null&&(K=ye);let Ye=ge.isMesh&&ge.matrixWorld.determinant()<0,Qe=Yn(O,K,Ee,be,ge);pe.setMaterial(be,Ye);let tt=Ee.index,mt=1;if(be.wireframe===!0){if(tt=Se.getWireframeAttribute(Ee),tt===void 0)return;mt=2}let yt=Ee.drawRange,nt=Ee.attributes.position,At=yt.start*mt,zt=(yt.start+yt.count)*mt;ze!==null&&(At=Math.max(At,ze.start*mt),zt=Math.min(zt,(ze.start+ze.count)*mt)),tt!==null?(At=Math.max(At,0),zt=Math.min(zt,tt.count)):nt!=null&&(At=Math.max(At,0),zt=Math.min(zt,nt.count));let Vt=zt-At;if(Vt<0||Vt===1/0)return;oe.setup(ge,be,Qe,Ee,tt);let Dn,Ht=ke;if(tt!==null&&(Dn=ve.get(tt),Ht=Ue,Ht.setIndex(Dn)),ge.isMesh)be.wireframe===!0?(pe.setLineWidth(be.wireframeLinewidth*de()),Ht.setMode(L.LINES)):Ht.setMode(L.TRIANGLES);else if(ge.isLine){let st=be.linewidth;st===void 0&&(st=1),pe.setLineWidth(st*de()),ge.isLineSegments?Ht.setMode(L.LINES):ge.isLineLoop?Ht.setMode(L.LINE_LOOP):Ht.setMode(L.LINE_STRIP)}else ge.isPoints?Ht.setMode(L.POINTS):ge.isSprite&&Ht.setMode(L.TRIANGLES);if(ge.isBatchedMesh)if(ge._multiDrawInstances!==null)Ht.renderMultiDrawInstances(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount,ge._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Ht.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{let st=ge._multiDrawStarts,Ti=ge._multiDrawCounts,Nt=ge._multiDrawCount,ai=tt?ve.get(tt).bytesPerElement:1,zs=Ce.get(be).currentProgram.getUniforms();for(let kn=0;kn<Nt;kn++)zs.setValue(L,"_gl_DrawID",kn),Ht.render(st[kn]/ai,Ti[kn])}else if(ge.isInstancedMesh)Ht.renderInstances(At,Vt,ge.count);else if(Ee.isInstancedBufferGeometry){let st=Ee._maxInstanceCount!==void 0?Ee._maxInstanceCount:1/0,Ti=Math.min(Ee.instanceCount,st);Ht.renderInstances(At,Vt,Ti)}else Ht.render(At,Vt)};function ot(O,K,Ee){O.transparent===!0&&O.side===ct&&O.forceSinglePass===!1?(O.side=Dt,O.needsUpdate=!0,Ut(O,K,Ee),O.side=Zn,O.needsUpdate=!0,Ut(O,K,Ee),O.side=ct):Ut(O,K,Ee)}this.compile=function(O,K,Ee=null){Ee===null&&(Ee=O),p=De.get(Ee),p.init(K),M.push(p),Ee.traverseVisible(function(ge){ge.isLight&&ge.layers.test(K.layers)&&(p.pushLight(ge),ge.castShadow&&p.pushShadow(ge))}),O!==Ee&&O.traverseVisible(function(ge){ge.isLight&&ge.layers.test(K.layers)&&(p.pushLight(ge),ge.castShadow&&p.pushShadow(ge))}),p.setupLights();let be=new Set;return O.traverse(function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;let ze=ge.material;if(ze)if(Array.isArray(ze))for(let Ye=0;Ye<ze.length;Ye++){let Qe=ze[Ye];ot(Qe,Ee,ge),be.add(Qe)}else ot(ze,Ee,ge),be.add(ze)}),M.pop(),p=null,be},this.compileAsync=function(O,K,Ee=null){let be=this.compile(O,K,Ee);return new Promise(ge=>{function ze(){if(be.forEach(function(Ye){Ce.get(Ye).currentProgram.isReady()&&be.delete(Ye)}),be.size===0){ge(O);return}setTimeout(ze,10)}Q.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let ht=null;function Jt(O){ht&&ht(O)}function on(){rn.stop()}function Qt(){rn.start()}let rn=new Bf;rn.setAnimationLoop(Jt),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(O){ht=O,J.setAnimationLoop(O),O===null?rn.stop():rn.start()},J.addEventListener("sessionstart",on),J.addEventListener("sessionend",Qt),this.render=function(O,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(K),K=J.getCamera()),O.isScene===!0&&O.onBeforeRender(y,O,K,R),p=De.get(O,M.length),p.init(K),M.push(p),F.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),te.setFromProjectionMatrix(F),C=this.localClippingEnabled,ue=Y.init(this.clippingPlanes,C),m=xe.get(O,E.length),m.init(),E.push(m),J.enabled===!0&&J.isPresenting===!0){let ze=y.xr.getDepthSensingMesh();ze!==null&&pt(ze,K,-1/0,y.sortObjects)}pt(O,K,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(V,ee),ne=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ne&&Be.addToRenderList(m,O),this.info.render.frame++,ue===!0&&Y.beginShadows();let Ee=p.state.shadowsArray;Ie.render(Ee,O,K),ue===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=m.opaque,ge=m.transmissive;if(p.setupLights(),K.isArrayCamera){let ze=K.cameras;if(ge.length>0)for(let Ye=0,Qe=ze.length;Ye<Qe;Ye++){let tt=ze[Ye];an(be,ge,O,tt)}ne&&Be.render(O);for(let Ye=0,Qe=ze.length;Ye<Qe;Ye++){let tt=ze[Ye];Sn(m,O,tt,tt.viewport)}}else ge.length>0&&an(be,ge,O,K),ne&&Be.render(O),Sn(m,O,K);R!==null&&(z.updateMultisampleRenderTarget(R),z.updateRenderTargetMipmap(R)),O.isScene===!0&&O.onAfterRender(y,O,K),oe.resetDefaultState(),x=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],ue===!0&&Y.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function pt(O,K,Ee,be){if(O.visible===!1)return;if(O.layers.test(K.layers)){if(O.isGroup)Ee=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(K);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||te.intersectsSprite(O)){be&&se.setFromMatrixPosition(O.matrixWorld).applyMatrix4(F);let Ye=le.update(O),Qe=O.material;Qe.visible&&m.push(O,Ye,Qe,Ee,se.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||te.intersectsObject(O))){let Ye=le.update(O),Qe=O.material;if(be&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),se.copy(O.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),se.copy(Ye.boundingSphere.center)),se.applyMatrix4(O.matrixWorld).applyMatrix4(F)),Array.isArray(Qe)){let tt=Ye.groups;for(let mt=0,yt=tt.length;mt<yt;mt++){let nt=tt[mt],At=Qe[nt.materialIndex];At&&At.visible&&m.push(O,Ye,At,Ee,se.z,nt)}}else Qe.visible&&m.push(O,Ye,Qe,Ee,se.z,null)}}let ze=O.children;for(let Ye=0,Qe=ze.length;Ye<Qe;Ye++)pt(ze[Ye],K,Ee,be)}function Sn(O,K,Ee,be){let ge=O.opaque,ze=O.transmissive,Ye=O.transparent;p.setupLightsView(Ee),ue===!0&&Y.setGlobalState(y.clippingPlanes,Ee),be&&pe.viewport(S.copy(be)),ge.length>0&&ft(ge,K,Ee),ze.length>0&&ft(ze,K,Ee),Ye.length>0&&ft(Ye,K,Ee),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function an(O,K,Ee,be){if((Ee.isScene===!0?Ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[be.id]===void 0&&(p.state.transmissionRenderTarget[be.id]=new _n(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?gn:ki,minFilter:pi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));let ze=p.state.transmissionRenderTarget[be.id],Ye=be.viewport||S;ze.setSize(Ye.z,Ye.w);let Qe=y.getRenderTarget();y.setRenderTarget(ze),y.getClearColor(A),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),ne&&Be.render(Ee);let tt=y.toneMapping;y.toneMapping=rs;let mt=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),p.setupLightsView(be),ue===!0&&Y.setGlobalState(y.clippingPlanes,be),ft(O,Ee,be),z.updateMultisampleRenderTarget(ze),z.updateRenderTargetMipmap(ze),Q.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let nt=0,At=K.length;nt<At;nt++){let zt=K[nt],Vt=zt.object,Dn=zt.geometry,Ht=zt.material,st=zt.group;if(Ht.side===ct&&Vt.layers.test(be.layers)){let Ti=Ht.side;Ht.side=Dt,Ht.needsUpdate=!0,Pt(Vt,Ee,be,Dn,Ht,st),Ht.side=Ti,Ht.needsUpdate=!0,yt=!0}}yt===!0&&(z.updateMultisampleRenderTarget(ze),z.updateRenderTargetMipmap(ze))}y.setRenderTarget(Qe),y.setClearColor(A,k),mt!==void 0&&(be.viewport=mt),y.toneMapping=tt}function ft(O,K,Ee){let be=K.isScene===!0?K.overrideMaterial:null;for(let ge=0,ze=O.length;ge<ze;ge++){let Ye=O[ge],Qe=Ye.object,tt=Ye.geometry,mt=be===null?Ye.material:be,yt=Ye.group;Qe.layers.test(Ee.layers)&&Pt(Qe,K,Ee,tt,mt,yt)}}function Pt(O,K,Ee,be,ge,ze){O.onBeforeRender(y,K,Ee,be,ge,ze),O.modelViewMatrix.multiplyMatrices(Ee.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ge.onBeforeRender(y,K,Ee,be,O,ze),ge.transparent===!0&&ge.side===ct&&ge.forceSinglePass===!1?(ge.side=Dt,ge.needsUpdate=!0,y.renderBufferDirect(Ee,K,be,ge,O,ze),ge.side=Zn,ge.needsUpdate=!0,y.renderBufferDirect(Ee,K,be,ge,O,ze),ge.side=ct):y.renderBufferDirect(Ee,K,be,ge,O,ze),O.onAfterRender(y,K,Ee,be,ge,ze)}function Ut(O,K,Ee){K.isScene!==!0&&(K=ye);let be=Ce.get(O),ge=p.state.lights,ze=p.state.shadowsArray,Ye=ge.state.version,Qe=Te.getParameters(O,ge.state,ze,K,Ee),tt=Te.getProgramCacheKey(Qe),mt=be.programs;be.environment=O.isMeshStandardMaterial?K.environment:null,be.fog=K.fog,be.envMap=(O.isMeshStandardMaterial?me:B).get(O.envMap||be.environment),be.envMapRotation=be.environment!==null&&O.envMap===null?K.environmentRotation:O.envMapRotation,mt===void 0&&(O.addEventListener("dispose",Oe),mt=new Map,be.programs=mt);let yt=mt.get(tt);if(yt!==void 0){if(be.currentProgram===yt&&be.lightsStateVersion===Ye)return ri(O,Qe),yt}else Qe.uniforms=Te.getUniforms(O),O.onBeforeCompile(Qe,y),yt=Te.acquireProgram(Qe,tt),mt.set(tt,yt),be.uniforms=Qe.uniforms;let nt=be.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(nt.clippingPlanes=Y.uniform),ri(O,Qe),be.needsLights=Ne(O),be.lightsStateVersion=Ye,be.needsLights&&(nt.ambientLightColor.value=ge.state.ambient,nt.lightProbe.value=ge.state.probe,nt.directionalLights.value=ge.state.directional,nt.directionalLightShadows.value=ge.state.directionalShadow,nt.spotLights.value=ge.state.spot,nt.spotLightShadows.value=ge.state.spotShadow,nt.rectAreaLights.value=ge.state.rectArea,nt.ltc_1.value=ge.state.rectAreaLTC1,nt.ltc_2.value=ge.state.rectAreaLTC2,nt.pointLights.value=ge.state.point,nt.pointLightShadows.value=ge.state.pointShadow,nt.hemisphereLights.value=ge.state.hemi,nt.directionalShadowMap.value=ge.state.directionalShadowMap,nt.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,nt.spotShadowMap.value=ge.state.spotShadowMap,nt.spotLightMatrix.value=ge.state.spotLightMatrix,nt.spotLightMap.value=ge.state.spotLightMap,nt.pointShadowMap.value=ge.state.pointShadowMap,nt.pointShadowMatrix.value=ge.state.pointShadowMatrix),be.currentProgram=yt,be.uniformsList=null,yt}function xn(O){if(O.uniformsList===null){let K=O.currentProgram.getUniforms();O.uniformsList=mo.seqWithValue(K.seq,O.uniforms)}return O.uniformsList}function ri(O,K){let Ee=Ce.get(O);Ee.outputColorSpace=K.outputColorSpace,Ee.batching=K.batching,Ee.batchingColor=K.batchingColor,Ee.instancing=K.instancing,Ee.instancingColor=K.instancingColor,Ee.instancingMorph=K.instancingMorph,Ee.skinning=K.skinning,Ee.morphTargets=K.morphTargets,Ee.morphNormals=K.morphNormals,Ee.morphColors=K.morphColors,Ee.morphTargetsCount=K.morphTargetsCount,Ee.numClippingPlanes=K.numClippingPlanes,Ee.numIntersection=K.numClipIntersection,Ee.vertexAlphas=K.vertexAlphas,Ee.vertexTangents=K.vertexTangents,Ee.toneMapping=K.toneMapping}function Yn(O,K,Ee,be,ge){K.isScene!==!0&&(K=ye),z.resetTextureUnits();let ze=K.fog,Ye=be.isMeshStandardMaterial?K.environment:null,Qe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:yn,tt=(be.isMeshStandardMaterial?me:B).get(be.envMap||Ye),mt=be.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,yt=!!Ee.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),nt=!!Ee.morphAttributes.position,At=!!Ee.morphAttributes.normal,zt=!!Ee.morphAttributes.color,Vt=rs;be.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Vt=y.toneMapping);let Dn=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,Ht=Dn!==void 0?Dn.length:0,st=Ce.get(be),Ti=p.state.lights;if(ue===!0&&(C===!0||O!==v)){let jn=O===v&&be.id===x;Y.setState(be,O,jn)}let Nt=!1;be.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Ti.state.version||st.outputColorSpace!==Qe||ge.isBatchedMesh&&st.batching===!1||!ge.isBatchedMesh&&st.batching===!0||ge.isBatchedMesh&&st.batchingColor===!0&&ge.colorTexture===null||ge.isBatchedMesh&&st.batchingColor===!1&&ge.colorTexture!==null||ge.isInstancedMesh&&st.instancing===!1||!ge.isInstancedMesh&&st.instancing===!0||ge.isSkinnedMesh&&st.skinning===!1||!ge.isSkinnedMesh&&st.skinning===!0||ge.isInstancedMesh&&st.instancingColor===!0&&ge.instanceColor===null||ge.isInstancedMesh&&st.instancingColor===!1&&ge.instanceColor!==null||ge.isInstancedMesh&&st.instancingMorph===!0&&ge.morphTexture===null||ge.isInstancedMesh&&st.instancingMorph===!1&&ge.morphTexture!==null||st.envMap!==tt||be.fog===!0&&st.fog!==ze||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Y.numPlanes||st.numIntersection!==Y.numIntersection)||st.vertexAlphas!==mt||st.vertexTangents!==yt||st.morphTargets!==nt||st.morphNormals!==At||st.morphColors!==zt||st.toneMapping!==Vt||st.morphTargetsCount!==Ht)&&(Nt=!0):(Nt=!0,st.__version=be.version);let ai=st.currentProgram;Nt===!0&&(ai=Ut(be,K,ge));let zs=!1,kn=!1,Xo=!1,Wt=ai.getUniforms(),xi=st.uniforms;if(pe.useProgram(ai.program)&&(zs=!0,kn=!0,Xo=!0),be.id!==x&&(x=be.id,kn=!0),zs||v!==O){pe.buffers.depth.getReversed()?(P.copy(O.projectionMatrix),fm(P),pm(P),Wt.setValue(L,"projectionMatrix",P)):Wt.setValue(L,"projectionMatrix",O.projectionMatrix),Wt.setValue(L,"viewMatrix",O.matrixWorldInverse);let Ki=Wt.map.cameraPosition;Ki!==void 0&&Ki.setValue(L,q.setFromMatrixPosition(O.matrixWorld)),Z.logarithmicDepthBuffer&&Wt.setValue(L,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&Wt.setValue(L,"isOrthographic",O.isOrthographicCamera===!0),v!==O&&(v=O,kn=!0,Xo=!0)}if(ge.isSkinnedMesh){Wt.setOptional(L,ge,"bindMatrix"),Wt.setOptional(L,ge,"bindMatrixInverse");let jn=ge.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),Wt.setValue(L,"boneTexture",jn.boneTexture,z))}ge.isBatchedMesh&&(Wt.setOptional(L,ge,"batchingTexture"),Wt.setValue(L,"batchingTexture",ge._matricesTexture,z),Wt.setOptional(L,ge,"batchingIdTexture"),Wt.setValue(L,"batchingIdTexture",ge._indirectTexture,z),Wt.setOptional(L,ge,"batchingColorTexture"),ge._colorsTexture!==null&&Wt.setValue(L,"batchingColorTexture",ge._colorsTexture,z));let Yo=Ee.morphAttributes;if((Yo.position!==void 0||Yo.normal!==void 0||Yo.color!==void 0)&&Fe.update(ge,Ee,ai),(kn||st.receiveShadow!==ge.receiveShadow)&&(st.receiveShadow=ge.receiveShadow,Wt.setValue(L,"receiveShadow",ge.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(xi.envMap.value=tt,xi.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&K.environment!==null&&(xi.envMapIntensity.value=K.environmentIntensity),kn&&(Wt.setValue(L,"toneMappingExposure",y.toneMappingExposure),st.needsLights&&St(xi,Xo),ze&&be.fog===!0&&fe.refreshFogUniforms(xi,ze),fe.refreshMaterialUniforms(xi,be,W,j,p.state.transmissionRenderTarget[O.id]),mo.upload(L,xn(st),xi,z)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(mo.upload(L,xn(st),xi,z),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&Wt.setValue(L,"center",ge.center),Wt.setValue(L,"modelViewMatrix",ge.modelViewMatrix),Wt.setValue(L,"normalMatrix",ge.normalMatrix),Wt.setValue(L,"modelMatrix",ge.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let jn=be.uniformsGroups;for(let Ki=0,Zi=jn.length;Ki<Zi;Ki++){let Wu=jn[Ki];H.update(Wu,ai),H.bind(Wu,ai)}}return ai}function St(O,K){O.ambientLightColor.needsUpdate=K,O.lightProbe.needsUpdate=K,O.directionalLights.needsUpdate=K,O.directionalLightShadows.needsUpdate=K,O.pointLights.needsUpdate=K,O.pointLightShadows.needsUpdate=K,O.spotLights.needsUpdate=K,O.spotLightShadows.needsUpdate=K,O.rectAreaLights.needsUpdate=K,O.hemisphereLights.needsUpdate=K}function Ne(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(O,K,Ee){Ce.get(O.texture).__webglTexture=K,Ce.get(O.depthTexture).__webglTexture=Ee;let be=Ce.get(O);be.__hasExternalTextures=!0,be.__autoAllocateDepthBuffer=Ee===void 0,be.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),be.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,K){let Ee=Ce.get(O);Ee.__webglFramebuffer=K,Ee.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(O,K=0,Ee=0){R=O,w=K,b=Ee;let be=!0,ge=null,ze=!1,Ye=!1;if(O){let tt=Ce.get(O);if(tt.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(L.FRAMEBUFFER,null),be=!1;else if(tt.__webglFramebuffer===void 0)z.setupRenderTarget(O);else if(tt.__hasExternalTextures)z.rebindTextures(O,Ce.get(O.texture).__webglTexture,Ce.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let nt=O.depthTexture;if(tt.__boundDepthTexture!==nt){if(nt!==null&&Ce.has(nt)&&(O.width!==nt.image.width||O.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(O)}}let mt=O.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(Ye=!0);let yt=Ce.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(yt[K])?ge=yt[K][Ee]:ge=yt[K],ze=!0):O.samples>0&&z.useMultisampledRTT(O)===!1?ge=Ce.get(O).__webglMultisampledFramebuffer:Array.isArray(yt)?ge=yt[Ee]:ge=yt,S.copy(O.viewport),I.copy(O.scissor),N=O.scissorTest}else S.copy(ie).multiplyScalar(W).floor(),I.copy(X).multiplyScalar(W).floor(),N=he;if(pe.bindFramebuffer(L.FRAMEBUFFER,ge)&&be&&pe.drawBuffers(O,ge),pe.viewport(S),pe.scissor(I),pe.setScissorTest(N),ze){let tt=Ce.get(O.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+K,tt.__webglTexture,Ee)}else if(Ye){let tt=Ce.get(O.texture),mt=K||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.__webglTexture,Ee||0,mt)}x=-1},this.readRenderTargetPixels=function(O,K,Ee,be,ge,ze,Ye){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Ce.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ye!==void 0&&(Qe=Qe[Ye]),Qe){pe.bindFramebuffer(L.FRAMEBUFFER,Qe);try{let tt=O.texture,mt=tt.format,yt=tt.type;if(!Z.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=O.width-be&&Ee>=0&&Ee<=O.height-ge&&L.readPixels(K,Ee,be,ge,Me.convert(mt),Me.convert(yt),ze)}finally{let tt=R!==null?Ce.get(R).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(O,K,Ee,be,ge,ze,Ye){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=Ce.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ye!==void 0&&(Qe=Qe[Ye]),Qe){let tt=O.texture,mt=tt.format,yt=tt.type;if(!Z.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=O.width-be&&Ee>=0&&Ee<=O.height-ge){pe.bindFramebuffer(L.FRAMEBUFFER,Qe);let nt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,nt),L.bufferData(L.PIXEL_PACK_BUFFER,ze.byteLength,L.STREAM_READ),L.readPixels(K,Ee,be,ge,Me.convert(mt),Me.convert(yt),0);let At=R!==null?Ce.get(R).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,At);let zt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await dm(L,zt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,nt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ze),L.deleteBuffer(nt),L.deleteSync(zt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,K=null,Ee=0){O.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,O=arguments[1]);let be=Math.pow(2,-Ee),ge=Math.floor(O.image.width*be),ze=Math.floor(O.image.height*be),Ye=K!==null?K.x:0,Qe=K!==null?K.y:0;z.setTexture2D(O,0),L.copyTexSubImage2D(L.TEXTURE_2D,Ee,0,0,Ye,Qe,ge,ze),pe.unbindTexture()},this.copyTextureToTexture=function(O,K,Ee=null,be=null,ge=0){O.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),be=arguments[0]||null,O=arguments[1],K=arguments[2],ge=arguments[3]||0,Ee=null);let ze,Ye,Qe,tt,mt,yt,nt,At,zt,Vt=O.isCompressedTexture?O.mipmaps[ge]:O.image;Ee!==null?(ze=Ee.max.x-Ee.min.x,Ye=Ee.max.y-Ee.min.y,Qe=Ee.isBox3?Ee.max.z-Ee.min.z:1,tt=Ee.min.x,mt=Ee.min.y,yt=Ee.isBox3?Ee.min.z:0):(ze=Vt.width,Ye=Vt.height,Qe=Vt.depth||1,tt=0,mt=0,yt=0),be!==null?(nt=be.x,At=be.y,zt=be.z):(nt=0,At=0,zt=0);let Dn=Me.convert(K.format),Ht=Me.convert(K.type),st;K.isData3DTexture?(z.setTexture3D(K,0),st=L.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(z.setTexture2DArray(K,0),st=L.TEXTURE_2D_ARRAY):(z.setTexture2D(K,0),st=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,K.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,K.unpackAlignment);let Ti=L.getParameter(L.UNPACK_ROW_LENGTH),Nt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ai=L.getParameter(L.UNPACK_SKIP_PIXELS),zs=L.getParameter(L.UNPACK_SKIP_ROWS),kn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Vt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Vt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,tt),L.pixelStorei(L.UNPACK_SKIP_ROWS,mt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,yt);let Xo=O.isDataArrayTexture||O.isData3DTexture,Wt=K.isDataArrayTexture||K.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){let xi=Ce.get(O),Yo=Ce.get(K),jn=Ce.get(xi.__renderTarget),Ki=Ce.get(Yo.__renderTarget);pe.bindFramebuffer(L.READ_FRAMEBUFFER,jn.__webglFramebuffer),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let Zi=0;Zi<Qe;Zi++)Xo&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(O).__webglTexture,ge,yt+Zi),O.isDepthTexture?(Wt&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(K).__webglTexture,ge,zt+Zi),L.blitFramebuffer(tt,mt,ze,Ye,nt,At,ze,Ye,L.DEPTH_BUFFER_BIT,L.NEAREST)):Wt?L.copyTexSubImage3D(st,ge,nt,At,zt+Zi,tt,mt,ze,Ye):L.copyTexSubImage2D(st,ge,nt,At,zt+Zi,tt,mt,ze,Ye);pe.bindFramebuffer(L.READ_FRAMEBUFFER,null),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Wt?O.isDataTexture||O.isData3DTexture?L.texSubImage3D(st,ge,nt,At,zt,ze,Ye,Qe,Dn,Ht,Vt.data):K.isCompressedArrayTexture?L.compressedTexSubImage3D(st,ge,nt,At,zt,ze,Ye,Qe,Dn,Vt.data):L.texSubImage3D(st,ge,nt,At,zt,ze,Ye,Qe,Dn,Ht,Vt):O.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ge,nt,At,ze,Ye,Dn,Ht,Vt.data):O.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ge,nt,At,Vt.width,Vt.height,Dn,Vt.data):L.texSubImage2D(L.TEXTURE_2D,ge,nt,At,ze,Ye,Dn,Ht,Vt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ti),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Nt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ai),L.pixelStorei(L.UNPACK_SKIP_ROWS,zs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,kn),ge===0&&K.generateMipmaps&&L.generateMipmap(st),pe.unbindTexture()},this.copyTextureToTexture3D=function(O,K,Ee=null,be=null,ge=0){return O.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Ee=arguments[0]||null,be=arguments[1]||null,O=arguments[2],K=arguments[3],ge=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,K,Ee,be,ge)},this.initRenderTarget=function(O){Ce.get(O).__webglFramebuffer===void 0&&z.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?z.setTextureCube(O,0):O.isData3DTexture?z.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?z.setTexture2DArray(O,0):z.setTexture2D(O,0),pe.unbindTexture()},this.resetState=function(){w=0,b=0,R=null,pe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}},ka=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,o=this.stride;i<o;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new G,Is=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),o=Ot(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$t=class extends Ln{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},no,Zo=new G,io=new G,so=new G,oo=new He,Jo=new He,zf=new rt,aa=new G,Qo=new G,la=new G,Xd=new He,ac=new He,Yd=new He,Zt=class extends wt{constructor(e=new $t){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new So(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new Is(n,3,0,!1)),no.setAttribute("uv",new Is(n,2,3,!1))}this.geometry=no,this.material=e,this.center=new He(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let n=this.material.rotation,i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));let r=this.center;ca(aa.set(-.5,-.5,0),so,r,io,i,o),ca(Qo.set(.5,-.5,0),so,r,io,i,o),ca(la.set(.5,.5,0),so,r,io,i,o),Xd.set(0,0),ac.set(1,0),Yd.set(1,1);let a=e.ray.intersectTriangle(aa,Qo,la,!1,Zo);if(a===null&&(ca(Qo.set(-.5,.5,0),so,r,io,i,o),ac.set(0,1),a=e.ray.intersectTriangle(aa,la,Qo,!1,Zo),a===null))return;let l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||t.push({distance:l,point:Zo.clone(),uv:Li.getInterpolation(Zo,aa,Qo,la,Xd,ac,Yd,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ca(s,e,t,n,i,o){oo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Jo.x=o*oo.x-i*oo.y,Jo.y=i*oo.x+o*oo.y):Jo.copy(oo),s.copy(e),s.x+=Jo.x,s.y+=Jo.y,s.applyMatrix4(zf)}var jd=new G,qd=new It,$d=new It,hv=new G,Kd=new rt,ha=new G,lc=new zn,Zd=new rt,cc=new Ui,Oa=class extends D{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qu,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingBox.expandByPoint(ha)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingSphere.expandByPoint(ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(i),e.ray.intersectsSphere(lc)!==!1&&(Zd.copy(i).invert(),cc.copy(e.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&cc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===k0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;qd.fromBufferAttribute(i.attributes.skinIndex,e),$d.fromBufferAttribute(i.attributes.skinWeight,e),jd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let r=$d.getComponent(o);if(r!==0){let a=qd.getComponent(o);Kd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hv.copy(jd).applyMatrix4(Kd),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},_r=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},vr=class extends pn{constructor(e=null,t=1,n=1,i,o,r,a,l,c=wn,h=wn,u,d){super(null,r,a,l,c,h,i,o,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jd=new rt,uv=new rt,Ua=class s{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let o=0,r=e.length;o<r;o++){let a=e[o]?e[o].matrixWorld:uv;Jd.multiplyMatrices(a,t[o]),Jd.toArray(n,o*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vr(t,e,e,$n,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let o=e.bones[n],r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new _r),this.bones.push(r),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,o=t.length;i<o;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ds=class extends et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ro=new rt,Qd=new rt,ua=[],ef=new Pn,dv=new rt,er=new D,tr=new zn,Hn=class extends D{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),ef.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),tr.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),e.ray.intersectsSphere(tr)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,ro),Qd.multiplyMatrices(n,ro),er.matrixWorld=Qd,er.raycast(e,ua);for(let r=0,a=ua.length;r<a;r++){let l=ua[r];l.instanceId=o,l.object=this,t.push(l)}ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(i*this.count),i,this.count,Xh,Cn));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=i*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Tt=class extends Ln{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fa=new G,za=new G,tf=new rt,nr=new Ui,da=new zn,hc=new G,nf=new G,Gn=class extends wt{constructor(e=new $e,t=new Tt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,o=t.count;i<o;i++)Fa.fromBufferAttribute(t,i-1),za.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fa.distanceTo(za);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(i),da.radius+=o,e.ray.intersectsSphere(da)===!1)return;tf.copy(i).invert(),nr.copy(e.ray).applyMatrix4(tf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),E=h.getX(_+1),M=fa(this,e,nr,l,p,E);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=fa(this,e,nr,l,_,m);p&&t.push(p)}}else{let f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=f,m=g-1;_<m;_+=c){let p=fa(this,e,nr,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=fa(this,e,nr,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function fa(s,e,t,n,i,o){let r=s.geometry.attributes.position;if(Fa.fromBufferAttribute(r,i),za.fromBufferAttribute(r,o),t.distanceSqToSegment(Fa,za,hc,nf)>n)return;hc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(hc);if(!(l<e.near||l>e.far))return{distance:l,point:nf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var sf=new G,of=new G,Lt=class extends Gn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,o=t.count;i<o;i+=2)sf.fromBufferAttribute(t,i),of.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sf.distanceTo(of);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ga=class extends Gn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},kt=class extends Ln{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rf=new rt,gh=new Ui,pa=new zn,ma=new G,Rt=class extends wt{constructor(e=new $e,t=new kt){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(i),pa.radius+=o,e.ray.intersectsSphere(pa)===!1)return;rf.copy(i).invert(),gh.copy(e.ray).applyMatrix4(rf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);ma.fromBufferAttribute(u,m),af(ma,m,l,i,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,_=f;g<_;g++)ma.fromBufferAttribute(u,g),af(ma,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function af(s,e,t,n,i,o,r){let a=gh.distanceSqToPoint(s);if(a<t){let l=new G;gh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Xt=class extends pn{constructor(e,t,n,i,o,r,a,l,c){super(e,t,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(i),t.push(o),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);let h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(e,t){let i=e-1e-4,o=e+1e-4;i<0&&(i=0),o>1&&(o=1);let r=this.getPoint(i),a=this.getPoint(o),l=t||(r.isVector2?new He:new G);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new G,i=[],o=[],r=[],a=new G,l=new rt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new G)}o[0]=new G,r[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tn(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(t===!0){let f=Math.acos(tn(o[0].dot(o[e]),-1,1));f/=e,i[0].dot(a.crossVectors(o[0],o[e]))>0&&(f=-f);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xr=class extends Jn{constructor(e=0,t=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new He){let n=t,i=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yh=class extends xr{constructor(e,t,n,i,o,r){super(e,t,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let s=0,e=0,t=0,n=0;function i(o,r,a,l){s=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){let r=o*o,a=r*o;return s+e*o+t*r+n*a}}}var ga=new G,uc=new Zh,dc=new Zh,fc=new Zh,Tn=class extends Jn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new G){let n=t,i=this.points,o=i.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(ga.subVectors(i[0],i[1]).add(i[0]),c=ga);let u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(ga.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),uc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),dc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),fc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),dc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(uc.calc(l),dc.calc(l),fc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new G().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(s,e,t,n,i){let o=(n-e)*.5,r=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*s+t}function fv(s,e){let t=1-s;return t*t*e}function pv(s,e){return 2*(1-s)*s*e}function mv(s,e){return s*s*e}function cr(s,e,t,n){return fv(s,e)+pv(s,t)+mv(s,n)}function gv(s,e){let t=1-s;return t*t*t*e}function yv(s,e){let t=1-s;return 3*t*t*s*e}function _v(s,e){return 3*(1-s)*s*s*e}function vv(s,e){return s*s*s*e}function hr(s,e,t,n,i){return gv(s,e)+yv(s,t)+_v(s,n)+vv(s,i)}var Va=class extends Jn{constructor(e=new He,t=new He,n=new He,i=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new He){let n=t,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(hr(e,i.x,o.x,r.x,a.x),hr(e,i.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_h=class extends Jn{constructor(e=new G,t=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new G){let n=t,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(hr(e,i.x,o.x,r.x,a.x),hr(e,i.y,o.y,r.y,a.y),hr(e,i.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends Jn{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends Jn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Jn{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){let n=t,i=this.v0,o=this.v1,r=this.v2;return n.set(cr(e,i.x,o.x,r.x),cr(e,i.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Jn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,i=this.v0,o=this.v1,r=this.v2;return n.set(cr(e,i.x,o.x,r.x),cr(e,i.y,o.y,r.y),cr(e,i.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){let n=t,i=this.points,o=(i.length-1)*e,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(lf(a,l.x,c.x,h.x,u.x),lf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new He().fromArray(i))}return this}},qa=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:Tn,CubicBezierCurve:Va,CubicBezierCurve3:_h,EllipseCurve:xr,LineCurve:Wa,LineCurve3:vh,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:Ya,SplineCurve:ja}),xh=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),o=0;for(;o<i.length;){if(i[o]>=n){let r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,o=this.curves;i<o.length;i++){let r=o[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new qa[i.type]().fromJSON(i))}return this}},$a=class extends xh{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wa(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let o=new Xa(this.currentPoint.clone(),new He(e,t),new He(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,o,r){let a=new Va(this.currentPoint.clone(),new He(e,t),new He(n,i),new He(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ja(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,o,r),this}absarc(e,t,n,i,o,r){return this.absellipse(e,t,n,n,i,o,r),this}ellipse(e,t,n,i,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,o,r,a,l),this}absellipse(e,t,n,i,o,r,a,l){let c=new xr(e,t,n,i,o,r,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Er=class s extends $e{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let o=[],r=[],a=[],l=[],c=new G,h=new He;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xe=class s extends $e{constructor(e=1,t=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),o=Math.floor(o);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;E(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function E(){let y=new G,T=new G,w=0,b=(t-e)/n;for(let R=0;R<=o;R++){let x=[],v=R/o,S=v*(t-e)+e;for(let I=0;I<=i;I++){let N=I/i,A=N*l+a,k=Math.sin(A),U=Math.cos(A);T.x=S*k,T.y=-v*n+m,T.z=S*U,u.push(T.x,T.y,T.z),y.set(k,b,U).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-v),x.push(g++)}_.push(x)}for(let R=0;R<i;R++)for(let x=0;x<o;x++){let v=_[x][R],S=_[x+1][R],I=_[x+1][R+1],N=_[x][R+1];(e>0||x!==0)&&(h.push(v,S,N),w+=3),(t>0||x!==o-1)&&(h.push(S,I,N),w+=3)}c.addGroup(p,w,0),p+=w}function M(y){let T=g,w=new He,b=new G,R=0,x=y===!0?e:t,v=y===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let S=g;for(let I=0;I<=i;I++){let A=I/i*l+a,k=Math.cos(A),U=Math.sin(A);b.x=x*U,b.y=m*v,b.z=x*k,u.push(b.x,b.y,b.z),d.push(0,v,0),w.x=k*.5+.5,w.y=U*.5*v+.5,f.push(w.x,w.y),g++}for(let I=0;I<i;I++){let N=T+I,A=S+I;y===!0?h.push(A,A+1,N):h.push(A+1,A,N),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mt=class s extends Xe{constructor(e=1,t=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mr=class s extends $e{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(o.slice(),3)),this.setAttribute("uv",new Ze(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let M=new G,y=new G,T=new G;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],y),f(t[w+2],T),l(M,y,T,E)}function l(E,M,y,T){let w=T+1,b=[];for(let R=0;R<=w;R++){b[R]=[];let x=E.clone().lerp(y,R/w),v=M.clone().lerp(y,R/w),S=w-R;for(let I=0;I<=S;I++)I===0&&R===w?b[R][I]=x:b[R][I]=x.clone().lerp(v,I/S)}for(let R=0;R<w;R++)for(let x=0;x<2*(w-R)-1;x++){let v=Math.floor(x/2);x%2===0?(d(b[R][v+1]),d(b[R+1][v]),d(b[R][v])):(d(b[R][v+1]),d(b[R+1][v+1]),d(b[R+1][v]))}}function c(E){let M=new G;for(let y=0;y<o.length;y+=3)M.x=o[y+0],M.y=o[y+1],M.z=o[y+2],M.normalize().multiplyScalar(E),o[y+0]=M.x,o[y+1]=M.y,o[y+2]=M.z}function h(){let E=new G;for(let M=0;M<o.length;M+=3){E.x=o[M+0],E.y=o[M+1],E.z=o[M+2];let y=m(E)/2/Math.PI+.5,T=p(E)/Math.PI+.5;r.push(y,1-T)}g(),u()}function u(){for(let E=0;E<r.length;E+=6){let M=r[E+0],y=r[E+2],T=r[E+4],w=Math.max(M,y,T),b=Math.min(M,y,T);w>.9&&b<.1&&(M<.2&&(r[E+0]+=1),y<.2&&(r[E+2]+=1),T<.2&&(r[E+4]+=1))}}function d(E){o.push(E.x,E.y,E.z)}function f(E,M){let y=E*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let E=new G,M=new G,y=new G,T=new G,w=new He,b=new He,R=new He;for(let x=0,v=0;x<o.length;x+=9,v+=6){E.set(o[x+0],o[x+1],o[x+2]),M.set(o[x+3],o[x+4],o[x+5]),y.set(o[x+6],o[x+7],o[x+8]),w.set(r[v+0],r[v+1]),b.set(r[v+2],r[v+3]),R.set(r[v+4],r[v+5]),T.copy(E).add(M).add(y).divideScalar(3);let S=m(T);_(w,v+0,E,S),_(b,v+2,M,S),_(R,v+4,y,S)}}function _(E,M,y,T){T<0&&E.x===1&&(r[M]=E.x-1),y.x===0&&y.z===0&&(r[M]=T/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Ka=class s extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ya=new G,_a=new G,pc=new G,va=new Li,sn=class extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),o=Math.cos(fo*t),r=e.getIndex(),a=e.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:p}=va;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),va.getNormal(pc),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let E=0;E<3;E++){let M=(E+1)%3,y=u[E],T=u[M],w=va[h[E]],b=va[h[M]],R=`${y}_${T}`,x=`${T}_${y}`;x in d&&d[x]?(pc.dot(d[x].normal)<=o&&(f.push(w.x,w.y,w.z),f.push(b.x,b.y,b.z)),d[x]=null):R in d||(d[R]={index0:c[E],index1:c[M],normal:pc.clone()})}}for(let g in d)if(d[g]){let{index0:_,index1:m}=d[g];ya.fromBufferAttribute(a,_),_a.fromBufferAttribute(a,m),f.push(ya.x,ya.y,ya.z),f.push(_a.x,_a.y,_a.z)}this.setAttribute("position",new Ze(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ls=class extends $a{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new $a().fromJSON(i))}return this}},xv={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,o=Gf(s,0,i,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,f;if(n&&(o=Tv(s,e,o,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return wr(o,r,t,a,l,f,0),r}};function Gf(s,e,t,n,i){let o,r;if(i===Bv(s,e,t,n)>0)for(o=e;o<t;o+=n)r=cf(o,s[o],s[o+1],r);else for(o=t-n;o>=e;o-=n)r=cf(o,s[o],s[o+1],r);return r&&dl(r,r.next)&&(Tr(r),r=r.next),r}function Ls(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(dl(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wr(s,e,t,n,i,o,r){if(!s)return;!r&&o&&Pv(s,n,i,o);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?Mv(s,n,i,o):Ev(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Tr(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=wv(Ls(s),e,t),wr(s,e,t,n,i,o,2)):r===2&&bv(s,e,t,n,i,o):wr(Ls(s),e,t,n,i,o,1);break}}}function Ev(s){let e=s.prev,t=s,n=s.next;if(Yt(e,t,n)>=0)return!1;let i=e.x,o=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=i<o?i<r?i:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=i>o?i>r?i:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&co(i,a,o,l,r,c,g.x,g.y)&&Yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mv(s,e,t,n){let i=s.prev,o=s,r=s.next;if(Yt(i,o,r)>=0)return!1;let a=i.x,l=o.x,c=r.x,h=i.y,u=o.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Eh(f,g,e,t,n),E=Eh(_,m,e,t,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=p&&y&&y.z<=E;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&co(a,h,l,u,c,d,M.x,M.y)&&Yt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&co(a,h,l,u,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&co(a,h,l,u,c,d,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&co(a,h,l,u,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wv(s,e,t){let n=s;do{let i=n.prev,o=n.next.next;!dl(i,o)&&Vf(i,n,n.next,o)&&br(i,o)&&br(o,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Tr(n),Tr(n.next),n=s=o),n=n.next}while(n!==s);return Ls(n)}function bv(s,e,t,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Lv(r,a)){let l=Wf(r,a);r=Ls(r,r.next),l=Ls(l,l.next),wr(r,e,t,n,i,o,0),wr(l,e,t,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function Tv(s,e,t,n){let i=[],o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*n,l=o<r-1?e[o+1]*n:s.length,c=Gf(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Dv(c));for(i.sort(Sv),o=0;o<i.length;o++)t=Rv(i[o],t);return t}function Sv(s,e){return s.x-e.x}function Rv(s,e){let t=Av(s,e);if(!t)return e;let n=Wf(t,s);return Ls(n,n.next),Ls(t,t.next)}function Av(s,e){let t=e,n=-1/0,i,o=s.x,r=s.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=o&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===o))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;t=i;do o>=t.x&&t.x>=l&&o!==t.x&&co(r<c?o:n,r,l,c,r<c?n:o,r,t.x,t.y)&&(u=Math.abs(r-t.y)/(o-t.x),br(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Cv(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function Cv(s,e){return Yt(s.prev,s,e.prev)<0&&Yt(e.next,s,s.next)<0}function Pv(s,e,t,n){let i=s;do i.z===0&&(i.z=Eh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Iv(i)}function Iv(s){let e,t,n,i,o,r,a,l,c=1;do{for(t=s,s=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;t=n}o.nextZ=null,c*=2}while(r>1);return s}function Eh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Dv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function co(s,e,t,n,i,o,r,a){return(i-r)*(e-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(i-r)*(n-a)}function Lv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Hv(s,e)&&(br(s,e)&&br(e,s)&&Nv(s,e)&&(Yt(s.prev,s,e.prev)||Yt(s,e.prev,e))||dl(s,e)&&Yt(s.prev,s,s.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function dl(s,e){return s.x===e.x&&s.y===e.y}function Vf(s,e,t,n){let i=Ea(Yt(s,e,t)),o=Ea(Yt(s,e,n)),r=Ea(Yt(t,n,s)),a=Ea(Yt(t,n,e));return!!(i!==o&&r!==a||i===0&&xa(s,t,e)||o===0&&xa(s,n,e)||r===0&&xa(t,s,n)||a===0&&xa(t,e,n))}function xa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ea(s){return s>0?1:s<0?-1:0}function Hv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Vf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function br(s,e){return Yt(s.prev,s,s.next)<0?Yt(s,e,s.next)>=0&&Yt(s,s.prev,e)>=0:Yt(s,e,s.prev)<0||Yt(s,s.next,e)<0}function Nv(s,e){let t=s,n=!1,i=(s.x+e.x)/2,o=(s.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&i<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Wf(s,e){let t=new Mh(s.i,s.x,s.y),n=new Mh(e.i,e.x,e.y),i=s.next,o=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function cf(s,e,t,n){let i=new Mh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Tr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bv(s,e,t,n){let i=0;for(let o=e,r=t-n;o<t;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}var ur=class s{static area(e){let t=e.length,n=0;for(let i=t-1,o=0;o<t;i=o++)n+=e[i].x*e[o].y-e[o].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],o=[];hf(e),uf(n,e);let r=e.length;t.forEach(hf);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,uf(n,t[l]);let a=xv.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function hf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function uf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var cs=class s extends $e{constructor(e=new ls([new He(.5,.5),new He(-.5,.5),new He(-.5,-.5),new He(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];r(c)}this.setAttribute("position",new Ze(i,3)),this.setAttribute("uv",new Ze(o,2)),this.computeVertexNormals();function r(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:kv,M,y=!1,T,w,b,R;p&&(M=p.getSpacedPoints(h),y=!0,d=!1,T=p.computeFrenetFrames(h,!1),w=new G,b=new G,R=new G),d||(m=0,f=0,g=0,_=0);let x=a.extractPoints(c),v=x.shape,S=x.holes;if(!ur.isClockWise(v)){v=v.reverse();for(let ne=0,de=S.length;ne<de;ne++){let L=S[ne];ur.isClockWise(L)&&(S[ne]=L.reverse())}}let N=ur.triangulateShape(v,S),A=v;for(let ne=0,de=S.length;ne<de;ne++){let L=S[ne];v=v.concat(L)}function k(ne,de,L){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(de,L)}let U=v.length,j=N.length;function W(ne,de,L){let ae,Q,Z,pe=ne.x-de.x,we=ne.y-de.y,Ce=L.x-ne.x,z=L.y-ne.y,B=pe*pe+we*we,me=pe*z-we*Ce;if(Math.abs(me)>Number.EPSILON){let ve=Math.sqrt(B),Se=Math.sqrt(Ce*Ce+z*z),le=de.x-we/ve,Te=de.y+pe/ve,fe=L.x-z/Se,xe=L.y+Ce/Se,De=((fe-le)*z-(xe-Te)*Ce)/(pe*z-we*Ce);ae=le+pe*De-ne.x,Q=Te+we*De-ne.y;let Y=ae*ae+Q*Q;if(Y<=2)return new He(ae,Q);Z=Math.sqrt(Y/2)}else{let ve=!1;pe>Number.EPSILON?Ce>Number.EPSILON&&(ve=!0):pe<-Number.EPSILON?Ce<-Number.EPSILON&&(ve=!0):Math.sign(we)===Math.sign(z)&&(ve=!0),ve?(ae=-we,Q=pe,Z=Math.sqrt(B)):(ae=pe,Q=we,Z=Math.sqrt(B/2))}return new He(ae/Z,Q/Z)}let V=[];for(let ne=0,de=A.length,L=de-1,ae=ne+1;ne<de;ne++,L++,ae++)L===de&&(L=0),ae===de&&(ae=0),V[ne]=W(A[ne],A[L],A[ae]);let ee=[],ie,X=V.concat();for(let ne=0,de=S.length;ne<de;ne++){let L=S[ne];ie=[];for(let ae=0,Q=L.length,Z=Q-1,pe=ae+1;ae<Q;ae++,Z++,pe++)Z===Q&&(Z=0),pe===Q&&(pe=0),ie[ae]=W(L[ae],L[Z],L[pe]);ee.push(ie),X=X.concat(ie)}for(let ne=0;ne<m;ne++){let de=ne/m,L=f*Math.cos(de*Math.PI/2),ae=g*Math.sin(de*Math.PI/2)+_;for(let Q=0,Z=A.length;Q<Z;Q++){let pe=k(A[Q],V[Q],ae);P(pe.x,pe.y,-L)}for(let Q=0,Z=S.length;Q<Z;Q++){let pe=S[Q];ie=ee[Q];for(let we=0,Ce=pe.length;we<Ce;we++){let z=k(pe[we],ie[we],ae);P(z.x,z.y,-L)}}}let he=g+_;for(let ne=0;ne<U;ne++){let de=d?k(v[ne],X[ne],he):v[ne];y?(b.copy(T.normals[0]).multiplyScalar(de.x),w.copy(T.binormals[0]).multiplyScalar(de.y),R.copy(M[0]).add(b).add(w),P(R.x,R.y,R.z)):P(de.x,de.y,0)}for(let ne=1;ne<=h;ne++)for(let de=0;de<U;de++){let L=d?k(v[de],X[de],he):v[de];y?(b.copy(T.normals[ne]).multiplyScalar(L.x),w.copy(T.binormals[ne]).multiplyScalar(L.y),R.copy(M[ne]).add(b).add(w),P(R.x,R.y,R.z)):P(L.x,L.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let de=ne/m,L=f*Math.cos(de*Math.PI/2),ae=g*Math.sin(de*Math.PI/2)+_;for(let Q=0,Z=A.length;Q<Z;Q++){let pe=k(A[Q],V[Q],ae);P(pe.x,pe.y,u+L)}for(let Q=0,Z=S.length;Q<Z;Q++){let pe=S[Q];ie=ee[Q];for(let we=0,Ce=pe.length;we<Ce;we++){let z=k(pe[we],ie[we],ae);y?P(z.x,z.y+M[h-1].y,M[h-1].x+L):P(z.x,z.y,u+L)}}}te(),ue();function te(){let ne=i.length/3;if(d){let de=0,L=U*de;for(let ae=0;ae<j;ae++){let Q=N[ae];F(Q[2]+L,Q[1]+L,Q[0]+L)}de=h+m*2,L=U*de;for(let ae=0;ae<j;ae++){let Q=N[ae];F(Q[0]+L,Q[1]+L,Q[2]+L)}}else{for(let de=0;de<j;de++){let L=N[de];F(L[2],L[1],L[0])}for(let de=0;de<j;de++){let L=N[de];F(L[0]+U*h,L[1]+U*h,L[2]+U*h)}}n.addGroup(ne,i.length/3-ne,0)}function ue(){let ne=i.length/3,de=0;C(A,de),de+=A.length;for(let L=0,ae=S.length;L<ae;L++){let Q=S[L];C(Q,de),de+=Q.length}n.addGroup(ne,i.length/3-ne,1)}function C(ne,de){let L=ne.length;for(;--L>=0;){let ae=L,Q=L-1;Q<0&&(Q=ne.length-1);for(let Z=0,pe=h+m*2;Z<pe;Z++){let we=U*Z,Ce=U*(Z+1),z=de+ae+we,B=de+Q+we,me=de+Q+Ce,ve=de+ae+Ce;q(z,B,me,ve)}}}function P(ne,de,L){l.push(ne),l.push(de),l.push(L)}function F(ne,de,L){se(ne),se(de),se(L);let ae=i.length/3,Q=E.generateTopUV(n,i,ae-3,ae-2,ae-1);ye(Q[0]),ye(Q[1]),ye(Q[2])}function q(ne,de,L,ae){se(ne),se(de),se(ae),se(de),se(L),se(ae);let Q=i.length/3,Z=E.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);ye(Z[0]),ye(Z[1]),ye(Z[3]),ye(Z[1]),ye(Z[2]),ye(Z[3])}function se(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function ye(ne){o.push(ne.x),o.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ov(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new qa[i.type]().fromJSON(i)),new s(n,e.options)}},kv={generateTopUV:function(s,e,t,n,i){let o=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new He(o,r),new He(a,l),new He(c,h)]},generateSideWallUV:function(s,e,t,n,i,o){let r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[o*3],m=e[o*3+1],p=e[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new He(r,1-l),new He(c,1-u),new He(d,1-g),new He(_,1-p)]:[new He(a,1-l),new He(h,1-u),new He(f,1-g),new He(m,1-p)]}};function Ov(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let o=s[n];t.shapes.push(o.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wi=class s extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Za=class s extends Mr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Fi=class s extends $e{constructor(e=.5,t=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new G,g=new He;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=o+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let E=p+m,M=E,y=E+n+1,T=E+n+2,w=E+1;a.push(M,y,w),a.push(y,T,w)}}this.setIndex(a),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Je=class s extends $e{constructor(e=1,t=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+a,Math.PI),c=0,h=[],u=new G,d=new G,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let E=[],M=p/n,y=0;p===0&&r===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let w=T/t;u.x=-e*Math.cos(i+w*o)*Math.sin(r+M*a),u.y=e*Math.cos(r+M*a),u.z=e*Math.sin(i+w*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+y,1-M),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let M=h[p][E+1],y=h[p][E],T=h[p+1][E],w=h[p+1][E+1];(p!==0||r>0)&&f.push(M,y,w),(p!==n-1||l<Math.PI)&&f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qt=class s extends $e{constructor(e=1,t=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],l=[],c=[],h=new G,u=new G,d=new G;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let _=g/i*o,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,E=(i+1)*f+g;r.push(_,m,E),r.push(m,p,E)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ro=class s extends $e{constructor(e=new Ya(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new G,l=new G,c=new He,h=new G,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function _(){for(let M=0;M<t;M++)m(M);m(o===!1?t:0),E(),p()}function m(M){h=e.getPointAt(M/t,h);let y=r.normals[M],T=r.binormals[M];for(let w=0;w<=i;w++){let b=w/i*Math.PI*2,R=Math.sin(b),x=-Math.cos(b);l.x=x*y.x+R*T.x,l.y=x*y.y+R*T.y,l.z=x*y.z+R*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=i;y++){let T=(i+1)*(M-1)+(y-1),w=(i+1)*M+(y-1),b=(i+1)*M+y,R=(i+1)*(M-1)+y;g.push(T,w,R),g.push(w,b,R)}}function E(){for(let M=0;M<=t;M++)for(let y=0;y<=i;y++)c.x=M/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new qa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ja=class extends dt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},je=class extends Ln{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends je{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ma(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Uv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fv(s){function e(i,o){return s[i]-s[o]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function df(s,e,t){let n=s.length,i=new s.constructor(n);for(let o=0,r=0;r!==n;++o){let a=t[o]*e;for(let l=0;l!==e;++l)i[r++]=s[a+l]}return i}function Xf(s,e,t,n){let i=1,o=s[0];for(;o!==void 0&&o[n]===void 0;)o=s[i++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push.apply(t,r)),o=s[i++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=s[i++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=s[i++];while(o!==void 0)}var hs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i;for(let r=0;r!==i;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends hs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,n){let i=this.parameterPositions,o=e-2,r=e+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ku:o=e,a=2*t-n;break;case Zu:o=i.length-2,a=t+i[o]-i[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ku:r=e,l=2*n-t;break;case Zu:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,E=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let T=0;T!==a;++T)o[T]=p*r[h+T]+E*r[c+T]+M*r[l+T]+y*r[u+T];return o}},bh=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)o[d]=r[c+d]*u+r[l+d]*h;return o}},Th=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case Hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,o=0,r=i-1;for(;o!==i&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0&&Uv(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hl,o=e.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];let u=a*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Mo;var us=class extends Qn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Eo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Qn{};Qa.prototype.ValueTypeName="color";var zi=class extends Qn{};zi.prototype.ValueTypeName="number";var Sh=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(o,0,r,c-a,r,c,l);return o}},Gi=class extends Qn{InterpolantFactoryMethodLinear(e){return new Sh(this.times,this.values,this.getValueSize(),e)}};Gi.prototype.ValueTypeName="quaternion";Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Qn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Eo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Qn{};Vi.prototype.ValueTypeName="vector";var el=class{constructor(e="",t=-1,n=[],i=O0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Gv(n[r]).scale(i));let o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,r=n.length;o!==r;++o)t.push(Qn.toJSON(n[o]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);let h=Fv(l);l=df(l,1,h),c=df(c,1,h),!i&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(o);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];Xf(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],o=e.name||"default",r=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let E=0;E!==d[g].morphTargets.length;++E){let M=d[g];m.push(M.time),p.push(M.morphTarget===_?1:0)}i.push(new zi(".morphTargetInfluence["+_+"]",m,p))}l=f.length*r}else{let f=".bones["+t[u].name+"]";n(Vi,f+".position",d,"pos",i),n(Gi,f+".quaternion",d,"rot",i),n(Vi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(o,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function zv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zi;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return Qa;case"quaternion":return Gi;case"bool":case"boolean":return us;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Gv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zv(s.type);if(s.times===void 0){let t=[],n=[];Xf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var os={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Rh=class{constructor(e,t,n){let i=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Vv=new Rh,bi=class{constructor(e){this.manager=e!==void 0?e:Vv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,o){n.load(e,i,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Ah=class extends Error{constructor(e,t){super(e),this.response=t}},Ao=class extends bi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=os.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:i});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ii[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){E();function E(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{_+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let w=0,b=h.length;w<b;w++){let R=h[w];R.onProgress&&R.onProgress(T)}p.enqueue(y),E()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{os.add(e,c);let h=Ii[e];delete Ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ch=class extends bi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=os.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;let a=mr("img");function l(){h(),os.add(e,this),t&&t(this),o.manager.itemEnd(e)}function c(u){h(),i&&i(u),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}};var tl=class extends bi{constructor(e){super(e)}load(e,t,n,i){let o=this,r=new vr,a=new Ao(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(o.withCredentials),a.load(e,function(l){let c;try{c=o.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?r.image=c.image:c.data!==void 0&&(r.image.width=c.width,r.image.height=c.height,r.image.data=c.data),r.wrapS=c.wrapS!==void 0?c.wrapS:fi,r.wrapT=c.wrapT!==void 0?c.wrapT:fi,r.magFilter=c.magFilter!==void 0?c.magFilter:jt,r.minFilter=c.minFilter!==void 0?c.minFilter:jt,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(r.colorSpace=c.colorSpace),c.flipY!==void 0&&(r.flipY=c.flipY),c.format!==void 0&&(r.format=c.format),c.type!==void 0&&(r.type=c.type),c.mipmaps!==void 0&&(r.mipmaps=c.mipmaps,r.minFilter=pi),c.mipmapCount===1&&(r.minFilter=jt),c.generateMipmaps!==void 0&&(r.generateMipmaps=c.generateMipmaps),r.needsUpdate=!0,t&&t(r,c)},n,i),r}},nl=class extends bi{constructor(e){super(e)}load(e,t,n,i){let o=new pn,r=new Ch(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,i),o}},Co=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},il=class extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},mc=new rt,ff=new G,pf=new G,Sr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ph=class extends Sr{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=wo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||i!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=i,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Po=class extends Co{constructor(e,t,n=0,i=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Ph}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},mf=new rt,ir=new G,gc=new G,Ih=class extends Sr{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(ir),gc.copy(n.position),gc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gc),n.updateMatrixWorld(),i.makeTranslation(-ir.x,-ir.y,-ir.z),mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf)}},mn=class extends Co{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dh=class extends Sr{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var sl=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,r=os.get(e);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),o.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return os.add(e,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){i&&i(c),os.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});os.add(e,l),o.manager.itemStart(e)}};var Io=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=gf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function gf(){return performance.now()}var Jh="\\[\\]\\.:\\/",Wv=new RegExp("["+Jh+"]","g"),Qh="[^"+Jh+"]",Xv="[^"+Jh.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",Qh),jv=/(WCOD+)?/.source.replace("WCOD",Xv),qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),$v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),Kv=new RegExp("^"+Yv+jv+qv+$v+"$"),Zv=["material","materials","bones","map"],Lh=class{constructor(e,t,n){let i=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wv,"")}static parseTrackName(e){let t=Kv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let o=n.nodeName.substring(i+1);Zv.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,o=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Lh;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BE=new Float32Array(1);var yf=new rt,ol=class{constructor(e,t,n=0,i=1/0){this.ray=new Ui(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(e,t=!0,n=[]){return Hh(e,this,n,t),n.sort(_f),n}intersectObjects(e,t=!0,n=[]){for(let i=0,o=e.length;i<o;i++)Hh(e[i],this,n,t);return n.sort(_f),n}};function _f(s,e){return s.distance-e.distance}function Hh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let o=s.children;for(let r=0,a=o.length;r<a;r++)Hh(o[r],e,t,!0)}}var Rr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(tn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var rl=class extends Oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nh);var Yf={type:"change"},tu={type:"start"},qf={type:"end"},fl=new Ui,jf=new ui,Jv=Math.cos(70*ks.DEG2RAD),un=new G,Nn=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eu=1e-6,pl=class extends rl{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ns.ROTATE,MIDDLE:Ns.DOLLY,RIGHT:Ns.PAN},this.touches={ONE:Bs.ROTATE,TWO:Bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new nn,this._lastTargetPosition=new G,this._quat=new nn().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new G,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new G,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ex.bind(this),this._onPointerDown=Qv.bind(this),this._onPointerUp=tx.bind(this),this._onContextMenu=lx.bind(this),this._onMouseWheel=sx.bind(this),this._onKeyDown=ox.bind(this),this._onTouchStart=rx.bind(this),this._onTouchMove=ax.bind(this),this._onMouseDown=nx.bind(this),this._onMouseMove=ix.bind(this),this._interceptControlDown=cx.bind(this),this._interceptControlUp=hx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yf),this.update(),this.state=Ft.NONE}update(e=null){let t=this.object.position;un.copy(t).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),i<-Math.PI?i+=Nn:i>Math.PI&&(i-=Nn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),t.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=un.length();r=this._clampDistance(a*this._scale);let l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let a=new G(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(fl.origin.copy(this.object.position),fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fl.direction))<Jv?this.object.lookAt(this.target):(jf.setFromNormalAndCoplanarPoint(this.object.up,this.target),fl.intersectPlane(jf,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>eu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eu||this._lastTargetPosition.distanceToSquared(this.target)>eu?(this.dispatchEvent(Yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){un.setFromMatrixColumn(t,0),un.multiplyScalar(-e),this._panOffset.add(un)}_panUp(e,t){this.screenSpacePanning===!0?un.setFromMatrixColumn(t,1):(un.setFromMatrixColumn(t,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(e),this._panOffset.add(un)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;un.copy(i).sub(this.target);let o=un.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,o=Math.sqrt(n*n+i*i);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(i,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,o=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new He,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Qv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function ex(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function tx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qf),this.state=Ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function nx(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ft.DOLLY;break;case Ns.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}break;case Ns.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(tu)}function ix(s){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function sx(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(s.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(qf))}function ox(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function rx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ft.TOUCH_ROTATE;break;case Bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case Bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ft.TOUCH_DOLLY_PAN;break;case Bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(tu)}function ax(s){switch(this._trackPointer(s),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ft.NONE}}function lx(s){this.enabled!==!1&&s.preventDefault()}function cx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ml=class extends Ps{constructor(){super();let e=new it;e.deleteAttribute("uv");let t=new je({side:Dt}),n=new je,i=new mn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let o=new D(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new D(e,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let a=new D(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new D(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new D(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new D(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new D(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new D(e,Lo(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new D(e,Lo(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new D(e,Lo(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new D(e,Lo(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new D(e,Lo(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new D(e,Lo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Lo(s){let e=new at;return e.color.setScalar(s),e}var gl=class extends tl{constructor(e){super(e),this.type=gn}parse(e){let r=function(R,x){switch(R){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(x||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(x||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(x||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(x||""))}},h=`
`,u=function(R,x,v){x=x||1024;let I=R.pos,N=-1,A=0,k="",U=String.fromCharCode.apply(null,new Uint16Array(R.subarray(I,I+128)));for(;0>(N=U.indexOf(h))&&A<x&&I<R.byteLength;)k+=U,A+=U.length,I+=128,U+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(I,I+128)));return-1<N?(v!==!1&&(R.pos+=A+N+1),k+U.slice(0,N)):!1},d=function(R){let x=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,A={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},k,U;for((R.pos>=R.byteLength||!(k=u(R)))&&r(1,"no header found"),(U=k.match(x))||r(3,"bad initial token"),A.valid|=1,A.programtype=U[1],A.string+=k+`
`;k=u(R),k!==!1;){if(A.string+=k+`
`,k.charAt(0)==="#"){A.comments+=k+`
`;continue}if((U=k.match(v))&&(A.gamma=parseFloat(U[1])),(U=k.match(S))&&(A.exposure=parseFloat(U[1])),(U=k.match(I))&&(A.valid|=2,A.format=U[1]),(U=k.match(N))&&(A.valid|=4,A.height=parseInt(U[1],10),A.width=parseInt(U[2],10)),A.valid&2&&A.valid&4)break}return A.valid&2||r(3,"missing format specifier"),A.valid&4||r(3,"missing image size specifier"),A},f=function(R,x,v){let S=x;if(S<8||S>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);S!==(R[2]<<8|R[3])&&r(3,"wrong scanline width");let I=new Uint8Array(4*x*v);I.length||r(4,"unable to allocate buffer space");let N=0,A=0,k=4*S,U=new Uint8Array(4),j=new Uint8Array(k),W=v;for(;W>0&&A<R.byteLength;){A+4>R.byteLength&&r(1),U[0]=R[A++],U[1]=R[A++],U[2]=R[A++],U[3]=R[A++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=S)&&r(3,"bad rgbe scanline format");let V=0,ee;for(;V<k&&A<R.byteLength;){ee=R[A++];let X=ee>128;if(X&&(ee-=128),(ee===0||V+ee>k)&&r(3,"bad scanline data"),X){let he=R[A++];for(let te=0;te<ee;te++)j[V++]=he}else j.set(R.subarray(A,A+ee),V),V+=ee,A+=ee}let ie=S;for(let X=0;X<ie;X++){let he=0;I[N]=j[X+he],he+=S,I[N+1]=j[X+he],he+=S,I[N+2]=j[X+he],he+=S,I[N+3]=j[X+he],N+=4}W--}return I},g=function(R,x,v,S){let I=R[x+3],N=Math.pow(2,I-128)/255;v[S+0]=R[x+0]*N,v[S+1]=R[x+1]*N,v[S+2]=R[x+2]*N,v[S+3]=1},_=function(R,x,v,S){let I=R[x+3],N=Math.pow(2,I-128)/255;v[S+0]=Pr.toHalfFloat(Math.min(R[x+0]*N,65504)),v[S+1]=Pr.toHalfFloat(Math.min(R[x+1]*N,65504)),v[S+2]=Pr.toHalfFloat(Math.min(R[x+2]*N,65504)),v[S+3]=Pr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),E=p.width,M=p.height,y=f(m.subarray(m.pos),E,M),T,w,b;switch(this.type){case Cn:b=y.length/4;let R=new Float32Array(b*4);for(let v=0;v<b;v++)g(y,v*4,R,v*4);T=R,w=Cn;break;case gn:b=y.length/4;let x=new Uint16Array(b*4);for(let v=0;v<b;v++)_(y,v*4,x,v*4);T=x,w=gn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:E,height:M,data:T,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,n,i){function o(r,a){switch(r.type){case Cn:case gn:r.colorSpace=yn,r.minFilter=jt,r.magFilter=jt,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,a)}return super.load(e,o,n,i)}};function Ve(s,e,t){return Math.max(e,Math.min(t,s))}function Ae(s,e,t){return s+(e-s)*t}function ux(s,e,t){return e===s?0:Ve((t-s)/(e-s),0,1)}function Ke(s,e,t){let n=ux(s,e,t);return n*n*(3-2*n)}function nu(s){let e=Ve(s,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function dx(s){return s*Math.PI/180}function $f(s){let e=Ve(s,6,24),t=Math.round(e*60),n=Math.floor(t/60),i=t%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function iu(s){return s<10.5?{key:"morning",label:"\u6E05\u6668",colorTempK:3900}:s<15.8?{key:"day",label:"\u5348\u540E",colorTempK:6200}:s<18.8?{key:"twilight",label:"\u9EC4\u660F",colorTempK:2800}:{key:"night",label:"\u96EA\u591C",colorTempK:9200}}function yl(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ho(s,e,t){let n=1+.14*Math.sin(s*2),i=.28*Math.cos(s*2),o=-.56*Math.sin(s*2),r=Math.cos(s),a=Math.sin(s),l=a*e*n,c=r*t*n,h=e*(r*n+a*i),u=t*(-a*n+r*i),d=Math.atan2(h,u),f=e*(-a*n+2*r*i+a*o),g=t*(-r*n-2*a*i+r*o),_=h*g-u*f,m=h*h+u*u+1e-4,p=Ve(_/Math.pow(m,1.5)*.16,-.26,.26);return{x:l,z:c,heading:d,roll:p}}function Kf(s){let e=Ve(s,0,180),t=dx(180-e),n=-t,i=-t*.5,o=Ae(-3.8,0,Ke(0,175,e)),r=Ae(.02,1,Ke(22,128,e)),a=Ae(.02,1,Ke(24,152,e)),l=Ae(.76,1,Ke(24,145,e)),c=e>16;return{leftHingeRotZ:n,spineCenterRotZ:i,bookShiftX:o,pageScaleY:r,treeScaleX:a,treeScaleY:l,itemsVisible:c,cavityHeight:.32}}function Ct(s,e,t=42,n=1,i=1,o=!0){let r=document.createElement("canvas");r.width=s,r.height=s;let a=r.getContext("2d");e(a,s,yl(t));let l=new Xt(r);return l.wrapS=Fn,l.wrapT=Fn,l.repeat.set(n,i),o&&(l.colorSpace=vt),l.needsUpdate=!0,l}function Zf(){let s=[],e=C=>(s.push(C),C),t=e(Ct(256,(C,P,F)=>{C.fillStyle="#E8D5B5",C.fillRect(0,0,P,P);for(let q=0;q<4200;q++){let se=F()*P,ye=F()*P,ne=.04+F()*.08;C.fillStyle=F()>.45?`rgba(148,112,72,${ne})`:`rgba(255,248,232,${ne})`,C.fillRect(se,ye,1+F()*2,1+F()*1.5)}C.strokeStyle="rgba(130,96,60,0.08)",C.lineWidth=.7;for(let q=0;q<240;q++){let se=F()*P,ye=F()*P,ne=4+F()*10,de=F()*Math.PI*2;C.beginPath(),C.moveTo(se,ye),C.lineTo(se+Math.cos(de)*ne,ye+Math.sin(de)*ne),C.stroke()}},101,2,2,!0)),n=e(Ct(256,(C,P,F)=>{C.fillStyle="#808080",C.fillRect(0,0,P,P);for(let q=0;q<5e3;q++){let se=Math.floor(100+F()*56);C.fillStyle=`rgb(${se},${se},${se})`,C.fillRect(F()*P,F()*P,2,2)}},102,2,2,!1)),i=e(Ct(256,(C,P,F)=>{C.fillStyle="#808080",C.fillRect(0,0,P,P);for(let q=0;q<2600;q++){let se=Math.floor(86+F()*88);C.strokeStyle=`rgba(${se},${se},${se},0.45)`,C.lineWidth=.9;let ye=F()*P,ne=F()*P,de=F()*Math.PI*2;C.beginPath(),C.moveTo(ye,ne),C.lineTo(ye+Math.cos(de)*6,ne+Math.sin(de)*6),C.stroke()}},201,2,2,!1)),o=e(Ct(256,(C,P)=>{let F=C.createLinearGradient(0,0,16,0);for(let q=0;q<P;q+=16){let se=C.createLinearGradient(q,0,q+16,0);se.addColorStop(0,"#303030"),se.addColorStop(.5,"#efefef"),se.addColorStop(1,"#303030"),C.fillStyle=se,C.fillRect(q,0,16,P)}},301,3,2,!1)),r=e(Ct(256,(C,P,F)=>{C.fillStyle="#808080",C.fillRect(0,0,P,P);for(let q=0;q<1200;q++){let se=Math.floor(90+F()*78);C.fillStyle=`rgba(${se},${se},${se},0.28)`;let ye=F()*P,ne=F()*P;C.beginPath(),C.arc(ye,ne,2+F()*5,0,Math.PI*2),C.fill()}},401,1,1,!1)),a=e(Ct(256,(C,P,F)=>{C.fillStyle="#DED3C0",C.fillRect(0,0,P,P);for(let q=0;q<P;q+=4)C.fillStyle=q%8===0?"rgba(130,115,95,0.12)":"rgba(255,250,240,0.16)",C.fillRect(0,q,P,2),C.fillRect(q,0,2,P);for(let q=0;q<800;q++)C.fillStyle=`rgba(110,95,75,${.04+F()*.05})`,C.fillRect(F()*P,F()*P,2,2)},501,3,3,!0)),l=e(Ct(512,(C,P,F)=>{C.fillStyle="#6A452A",C.fillRect(0,0,P,P);for(let q=0;q<22;q++){let se=F()*P,ye=20+F()*54;C.fillStyle=F()>.48?"rgba(146,98,60,0.12)":"rgba(46,27,15,0.16)",C.fillRect(0,se,P,ye)}for(let q=0;q<P;q+=2){let se=Math.sin(q*.032+F()*.18)*8+Math.cos(q*.11)*4,ye=Math.floor(Vn(102+se+(F()-.5)*14));C.fillStyle=`rgba(${ye},${Math.floor(ye*.67)},${Math.floor(ye*.42)},0.40)`,C.fillRect(0,q,P,2)}C.fillStyle="rgba(34,19,10,0.18)",C.fillRect(0,Math.floor(P*.34),P,2),C.fillRect(0,Math.floor(P*.68),P,2)},601,2,2,!0)),c=e(Ct(256,(C,P)=>{let F=C.createRadialGradient(P/2,P/2,P*.14,P/2,P/2,P*.46);F.addColorStop(0,"#ffffff"),F.addColorStop(.54,"#ffffff"),F.addColorStop(.76,"#6e6e6e"),F.addColorStop(1,"#000000"),C.fillStyle=F,C.fillRect(0,0,P,P)},602,1,1,!1)),h=e(Ct(512,(C,P,F)=>{let q=C.createRadialGradient(P/2,P/2,20,P/2,P/2,P*.52);q.addColorStop(0,"#DDF0F8"),q.addColorStop(.68,"#B8D8E8"),q.addColorStop(1,"#98BED2"),C.fillStyle=q,C.fillRect(0,0,P,P),C.strokeStyle="rgba(255,255,255,0.48)";for(let se=0;se<42;se++){C.lineWidth=.7+F()*1.1,C.beginPath();let ye=P*(.25+F()*.5),ne=P*(.25+F()*.5),de=24+F()*75,L=F()*Math.PI*2;C.arc(ye,ne,de,L,L+.6+F()*1.4),C.stroke()}},701,1,1,!0)),u=e(Ct(128,(C,P,F)=>{C.fillStyle="#EFE6D5",C.fillRect(0,0,P,P);for(let q=0;q<P;q+=3){let se=Math.floor(205+(F()-.5)*32);C.fillStyle=`rgb(${se},${se-10},${se-26})`,C.fillRect(0,q,P,1.5)}},801,2,1,!0)),d=C=>e(Ct(256,(P,F)=>{let q=F/8;for(let se=0;se<8;se++)P.fillStyle=se%2===0?C:"#F5EFEB",P.fillRect(se*q,0,q,F)},901,1,1,!0)),f=e(Ct(128,(C,P)=>{let F=C.createRadialGradient(P/2,P/2,6,P/2,P/2,P*.65);F.addColorStop(0,"#FFF1BD"),F.addColorStop(.6,"#F2BE5C"),F.addColorStop(1,"#B8722B"),C.fillStyle=F,C.fillRect(0,0,P,P),C.strokeStyle="#6A4428",C.lineWidth=10,C.strokeRect(5,5,P-10,P-10),C.lineWidth=6,C.beginPath(),C.moveTo(P/2,0),C.lineTo(P/2,P),C.moveTo(0,P/2),C.lineTo(P,P/2),C.stroke()},1001,1,1,!0)),g=e(Ct(64,(C,P)=>{let F=C.createRadialGradient(P/2,P/2,1,P/2,P/2,P*.48);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.45,"rgba(255,255,255,0.88)"),F.addColorStop(.8,"rgba(245,250,255,0.28)"),F.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=F,C.fillRect(0,0,P,P)},1101,1,1,!0)),_=C=>e(Ct(512,(P,F,q)=>{let se=P.createRadialGradient(F*(C==="left"?.62:.38),F*.52,F*.08,F*.5,F*.5,F*.72);se.addColorStop(0,"#F6F1E8"),se.addColorStop(.65,"#ECE5DA"),se.addColorStop(1,"#DFD7CC"),P.fillStyle=se,P.fillRect(0,0,F,F);for(let ne=0;ne<28;ne++){let de=q()*F,L=q()*F,ae=38+q()*90,Q=P.createRadialGradient(de,L,2,de,L,ae);Q.addColorStop(0,q()>.45?"rgba(176,192,208,0.11)":"rgba(255,253,248,0.18)"),Q.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=Q,P.fillRect(de-ae,L-ae,ae*2,ae*2)}for(let ne=0;ne<4200;ne++){let de=.025+q()*.045;P.fillStyle=q()>.5?`rgba(128,112,92,${de})`:`rgba(255,253,249,${de})`,P.fillRect(q()*F,q()*F,2.2,1.6)}let ye=C==="left"?P.createLinearGradient(F,0,F-110,0):P.createLinearGradient(0,0,110,0);ye.addColorStop(0,"rgba(84,64,44,0.32)"),ye.addColorStop(.28,"rgba(104,82,60,0.13)"),ye.addColorStop(1,"rgba(243,236,224,0)"),P.fillStyle=ye,P.fillRect(0,0,F,F),P.strokeStyle="rgba(156,132,104,0.28)",P.lineWidth=4,P.strokeRect(12,12,F-24,F-24)},C==="left"?1201:1202,1,1,!0)),m=e(Ct(512,(C,P,F)=>{C.fillStyle="#7D7266",C.fillRect(0,0,P,P);let q=16,se=P/q;for(let ne=0;ne<q;ne++){let de=-(ne%2)*20;for(;de<P;){let L=34+Math.floor(F()*18),ae=Math.floor((F()-.5)*30),Q=Math.floor((F()-.5)*10);C.fillStyle=`rgb(${Vn(184+ae+Q)},${Vn(173+ae)},${Vn(158+ae-Q)})`,C.fillRect(de+2,ne*se+2,L-4,se-4),C.fillStyle="rgba(255,250,242,0.16)",C.fillRect(de+3,ne*se+2,L-6,2),de+=L}}let ye=C.createRadialGradient(P*.5,P*.5,P*.31,P*.5,P*.5,P*.52);ye.addColorStop(0,"rgba(244,238,230,0)"),ye.addColorStop(.76,"rgba(244,238,230,0.06)"),ye.addColorStop(1,"rgba(244,238,230,0.82)"),C.fillStyle=ye,C.fillRect(0,0,P,P)},1210,1,1,!0)),p=e(Ct(256,(C,P)=>{let F=C.createRadialGradient(P*.5,P*.5,P*.26,P*.5,P*.5,P*.49);F.addColorStop(0,"#ffffff"),F.addColorStop(.76,"#ffffff"),F.addColorStop(.92,"#777777"),F.addColorStop(1,"#000000"),C.fillStyle=F,C.fillRect(0,0,P,P)},1211,1,1,!1)),E=e(Ct(256,(C,P)=>{C.fillStyle="#E6D6BC",C.fillRect(0,0,P,P);let F=P/2,q=P/2;C.strokeStyle="rgba(130,104,76,0.32)",C.lineWidth=2;for(let se of[34,62,92,118])C.beginPath(),C.arc(F,q,se,0,Math.PI*2),C.stroke();for(let se=0;se<16;se++){let ye=se/16*Math.PI*2;C.beginPath(),C.moveTo(F+Math.cos(ye)*34,q+Math.sin(ye)*34),C.lineTo(F+Math.cos(ye)*124,q+Math.sin(ye)*124),C.stroke()}},1301,1,1,!0)),M=e(Ct(128,(C,P,F)=>{C.fillStyle="#E5DAC8",C.fillRect(0,0,P,P);let q=8,se=P/q,ye=P/4;for(let ne=0;ne<q;ne++){let de=ne%2*(ye*.5);for(let L=-1;L<5;L++){let ae=Math.floor(F()*24-12);C.fillStyle=`rgb(${156+ae},${76+Math.floor(ae*.5)},${59+Math.floor(ae*.4)})`,C.fillRect(L*ye+de+2,ne*se+2,ye-4,se-4)}}},1401,1,1,!0)),y=e(Ct(128,(C,P)=>{let F=C.createRadialGradient(P/2,P/2,4,P/2,P/2,P*.48);F.addColorStop(0,"rgba(26,18,14,0.68)"),F.addColorStop(.52,"rgba(34,25,19,0.32)"),F.addColorStop(1,"rgba(34,25,19,0)"),C.fillStyle=F,C.fillRect(0,0,P,P)},1501,1,1,!0)),T=e(Ct(64,(C,P)=>{let F=C.createRadialGradient(P/2,P/2,1,P/2,P/2,P*.5);F.addColorStop(0,"rgba(255,244,204,0.92)"),F.addColorStop(.32,"rgba(255,196,102,0.45)"),F.addColorStop(.7,"rgba(255,160,72,0.12)"),F.addColorStop(1,"rgba(255,160,72,0)"),C.fillStyle=F,C.fillRect(0,0,P,P)},1601,1,1,!0)),w=e(Ct(128,(C,P)=>{C.fillStyle="#E8D5B5",C.fillRect(0,0,P,P),C.strokeStyle="#6C4830",C.lineWidth=8,C.strokeRect(6,6,P-12,P-12),C.fillStyle="#9E4A3B",C.beginPath(),C.arc(P/2,P/2,24,0,Math.PI*2),C.fill(),C.fillStyle="#FAF6F0",C.beginPath(),C.arc(P/2,P/2-2,10,0,Math.PI*2),C.fill()},1701,1,1,!0)),b=e(Ct(256,(C,P,F)=>{C.fillStyle="#5D3E28",C.fillRect(0,0,P,P);let q=8,se=8,ye=P/q,ne=P/se;for(let de=0;de<q;de++){let L=de%2*(ne*.5);for(let ae=-1;ae<=se;ae++){let Q=ae*ne+L,Z=de*ye,pe=Math.floor((F()-.5)*26),we=Vn(116+pe),Ce=Vn(78+Math.floor(pe*.72)),z=Vn(50+Math.floor(pe*.55));C.fillStyle=`rgb(${we},${Ce},${z})`,C.beginPath(),C.moveTo(Q+1,Z),C.lineTo(Q+ne-1,Z),C.lineTo(Q+ne-1,Z+ye*.74),C.quadraticCurveTo(Q+ne*.5,Z+ye*1.1,Q+1,Z+ye*.74),C.closePath(),C.fill(),C.strokeStyle="rgba(42,24,14,0.48)",C.lineWidth=1.6,C.stroke()}}},1801,2.2,2,!0)),R=e(Ct(256,(C,P)=>{C.fillStyle="#484848",C.fillRect(0,0,P,P);let F=8,q=8,se=P/F,ye=P/q;for(let ne=0;ne<F;ne++){let de=ne%2*(ye*.5);for(let L=-1;L<=q;L++){let ae=L*ye+de,Q=ne*se,Z=C.createLinearGradient(0,Q,0,Q+se);Z.addColorStop(0,"#606060"),Z.addColorStop(.8,"#e6e6e6"),Z.addColorStop(1,"#252525"),C.fillStyle=Z,C.fillRect(ae+1,Q,ye-2,se-1)}}},1802,2.2,2,!1)),x=e(Ct(256,(C,P,F)=>{C.fillStyle="#EDE0C8",C.fillRect(0,0,P,P);for(let se=0;se<2400;se++){let ye=.03+F()*.05;C.fillStyle=F()>.5?`rgba(148,120,88,${ye})`:`rgba(255,250,240,${ye})`,C.fillRect(F()*P,F()*P,2,2)}let q=Math.floor(P*.76);C.fillStyle="#A87B51",C.fillRect(0,q,P,P-q),C.strokeStyle="rgba(72,46,24,0.36)",C.lineWidth=2;for(let se=0;se<P;se+=24)C.beginPath(),C.moveTo(se,q),C.lineTo(se,P),C.stroke();C.fillStyle="#6A4428",C.fillRect(0,q-4,P,8)},1901,1,1,!0)),v=e(Ct(256,(C,P,F)=>{C.fillStyle="#C9BFB0",C.fillRect(0,0,P,P);let q=5,se=P/q;for(let ye=0;ye<q;ye++){let ne=ye%2*-18;for(;ne<P;){let de=34+F()*34,L=Math.floor((F()-.5)*32);C.fillStyle=`rgb(${138+L},${128+Math.floor(L*.9)},${116+Math.floor(L*.8)})`,C.fillRect(ne+2,ye*se+2,de-4,se-4),ne+=de}}},2001,2,1,!0)),S=e(Ct(256,(C,P,F)=>{C.fillStyle="#383838",C.fillRect(0,0,P,P);let q=5,se=P/q;for(let ye=0;ye<q;ye++){let ne=ye%2*-18;for(;ne<P;){let de=34+F()*34,L=Math.floor(175+F()*55);C.fillStyle=`rgb(${L},${L},${L})`,C.fillRect(ne+3,ye*se+3,de-6,se-6),ne+=de}}},2002,2,1,!1)),I=e(Ct(256,(C,P,F)=>{C.fillStyle="#B8895B",C.fillRect(0,0,P,P);let q=10,se=P/q;for(let ye=0;ye<q;ye++){let ne=Math.floor((F()-.5)*20),de=ye*se,L=C.createLinearGradient(0,de,0,de+se);L.addColorStop(0,`rgb(${Vn(192+ne)},${Vn(148+ne)},${Vn(102+ne)})`),L.addColorStop(.86,`rgb(${Vn(168+ne)},${Vn(126+ne)},${Vn(82+ne)})`),L.addColorStop(1,"rgb(98,66,40)"),C.fillStyle=L,C.fillRect(0,de,P,se);let ae=(ye*73+31)%(P-32)+16;C.fillStyle="rgba(72,46,24,0.34)",C.fillRect(ae,de,2,se)}},2101,1.5,1.5,!0)),N=e(Ct(256,(C,P)=>{let q=P/10;for(let se=0;se<10;se++){let ye=se*q,ne=C.createLinearGradient(0,ye,0,ye+q);ne.addColorStop(0,"#9a9a9a"),ne.addColorStop(.85,"#efefef"),ne.addColorStop(1,"#303030"),C.fillStyle=ne,C.fillRect(0,ye,P,q)}},2102,1.5,1.5,!1)),A=e(Ct(256,(C,P,F)=>{C.fillStyle="#E6DDD0",C.fillRect(0,0,P,P);let q=P/2,se=P/2,ye=[28,52,76,100,124];for(let ne=0;ne<ye.length-1;ne++){let de=ye[ne],L=ye[ne+1],ae=12+ne*4;for(let Q=0;Q<ae;Q++){let Z=Q/ae*Math.PI*2+ne%2*.14,pe=(Q+1)/ae*Math.PI*2+ne%2*.14,we=Math.floor((F()-.5)*26);C.fillStyle=`rgb(${212+we},${198+Math.floor(we*.9)},${178+Math.floor(we*.8)})`,C.beginPath(),C.arc(q,se,L-1.5,Z+.015,pe-.015),C.arc(q,se,de+1.5,pe-.015,Z+.015,!0),C.closePath(),C.fill()}}C.fillStyle="#C9BBA4",C.beginPath(),C.arc(q,se,26,0,Math.PI*2),C.fill()},2201,1,1,!0)),k=e(Ct(512,(C,P)=>{C.fillStyle="#C99640",C.fillRect(0,0,P,P);let F=8,q=P/F;for(let se=0;se<F;se++){let ye=se*q;C.fillStyle="#E8B85B",C.fillRect(ye+2,12,q-4,P-24),C.fillStyle="#F5EFEB",C.fillRect(ye+8,28,q-16,P-56),C.strokeStyle=se%2===0?"#9E4A3B":"#3D6A53",C.lineWidth=4,C.strokeRect(ye+12,34,q-24,P-68),C.fillStyle="#D9A04B",C.beginPath(),C.moveTo(ye+q*.5,P*.34),C.lineTo(ye+q*.62,P*.5),C.lineTo(ye+q*.5,P*.66),C.lineTo(ye+q*.38,P*.5),C.closePath(),C.fill()}},2301,1,1,!0)),U=(C,P)=>e(Ct(256,(F,q)=>{F.fillStyle=C,F.fillRect(0,0,q,q),F.strokeStyle="rgba(20,10,8,0.18)",F.lineWidth=2;for(let se=0;se<q;se+=12)F.beginPath(),F.moveTo(se,0),F.lineTo(se,q),F.stroke();F.strokeStyle=P,F.lineWidth=8,F.strokeRect(10,12,q-20,q-24),F.lineWidth=3,F.strokeRect(20,22,q-40,q-44)},2401,1,1,!0)),j=U("#9E3F32","#E3AC52"),W=U("#2E5943","#E3AC52"),V=_("left"),ee=_("right"),ie=d("#9E4A3B"),X=d("#3D6A53"),he=e(Ct(256,(C,P)=>{let F=["#9E4A3B","#F5EFEB","#3D6A53","#F5EFEB"],q=P/12;for(let se=0;se<12;se++)C.fillStyle=F[se%F.length],C.fillRect(se*q,0,q,P)},902,1,1,!0)),te={woodDesk:new je({map:l,roughness:.64,metalness:.05,envMapIntensity:.85,bumpMap:n,bumpScale:.01}),bookCover:new je({color:3891791,map:i,bumpMap:i,bumpScale:.025,roughness:.9,metalness:.02}),bookSpineGold:new je({color:14262347,bumpMap:r,bumpScale:.02,roughness:.3,metalness:.82}),pageEdge:new je({map:u,roughness:.92,metalness:0}),paperSnow:new je({color:16117739,bumpMap:n,bumpScale:.018,roughness:.93,metalness:0}),pageLinen:new je({map:a,bumpMap:n,bumpScale:.016,roughness:.95,metalness:0}),pageTopLeft:new je({map:V,bumpMap:n,bumpScale:.015,roughness:.94}),pageTopRight:new je({map:ee,bumpMap:n,bumpScale:.015,roughness:.94}),plazaStone:new je({map:E,bumpMap:n,bumpScale:.022,roughness:.9}),brick:new je({map:M,bumpMap:n,bumpScale:.032,roughness:.88}),scissorBlue:new je({color:3894927,roughness:.42,metalness:.08}),stoneBase:new je({color:9339767,bumpMap:n,bumpScale:.03,roughness:.92}),coal:new je({color:2500910,roughness:.88,metalness:.12}),kraft:new je({map:t,bumpMap:n,bumpScale:.02,roughness:.88,metalness:0}),corrugatedBrown:new je({color:11633494,bumpMap:o,bumpScale:.045,roughness:.86,metalness:.02}),cottageWood:new je({color:12751716,bumpMap:o,bumpScale:.024,roughness:.85,metalness:.02}),feltGreen:new je({color:4024915,bumpMap:i,bumpScale:.032,roughness:.92,metalness:0}),feltGreenLight:new je({color:5210984,bumpMap:i,bumpScale:.028,roughness:.9,metalness:0}),crimson:new je({color:10373691,bumpMap:i,bumpScale:.026,roughness:.86,metalness:.02}),twilightBlue:new je({color:2307142,bumpMap:i,bumpScale:.02,roughness:.72,metalness:.14}),goldFoil:new je({color:14920786,bumpMap:r,bumpScale:.022,roughness:.28,metalness:.8,emissive:7029512,emissiveIntensity:.2}),cotton:new je({color:16513267,bumpMap:i,bumpScale:.036,roughness:.98,metalness:0}),ice:new je({map:h,roughness:.18,metalness:.16,emissive:2247266,emissiveIntensity:.08}),awningRed:new je({map:ie,bumpMap:i,bumpScale:.018,roughness:.88,side:ct}),awningGreen:new je({map:X,bumpMap:i,bumpScale:.018,roughness:.88,side:ct}),awningTri:new je({map:he,bumpMap:i,bumpScale:.018,roughness:.88,side:ct}),windowGlow:new je({map:f,roughness:.45,emissive:16758860,emissiveMap:f,emissiveIntensity:.5}),lanternBulb:new je({color:16770208,emissive:16758850,emissiveIntensity:.8,roughness:.25}),barkDark:new je({color:7096368,bumpMap:n,bumpScale:.025,roughness:.9}),metalDark:new je({color:3883335,roughness:.42,metalness:.68}),brass:new je({color:13211200,roughness:.32,metalness:.78}),contactShadow:new at({map:y,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,opacity:.86}),marketSign:new je({map:w,roughness:.86}),headlampBeam:new at({color:16769180,transparent:!0,opacity:0,side:ct,depthWrite:!1,blending:ut}),shingleRoof:new je({map:b,bumpMap:R,bumpScale:.055,roughness:.88,metalness:.02}),tudorWall:new je({map:x,bumpMap:n,bumpScale:.024,roughness:.9,metalness:0}),stonePlinth:new je({map:v,bumpMap:S,bumpScale:.048,roughness:.92,metalness:.02}),woodClapboard:new je({map:I,bumpMap:N,bumpScale:.036,roughness:.86,metalness:.02}),plazaTile:new je({map:A,bumpMap:n,bumpScale:.026,roughness:.9,metalness:0}),marketCourtyard:new je({map:m,alphaMap:p,bumpMap:n,bumpScale:.02,transparent:!0,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),carouselFrieze:new je({map:k,bumpMap:r,bumpScale:.018,roughness:.45,metalness:.42}),coachSideRed:new je({map:j,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14}),coachSideGreen:new je({map:W,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14})},ue=new Tt({color:10373691,transparent:!0,opacity:.78});return{materials:te,softDotMap:g,glowHaloMap:T,foldLineMaterial:ue,attachFoldLines(C,P){if(!C||!C.geometry)return;let F=new sn(C.geometry,24),q=new Lt(F,ue);q.visible=!1,q.renderOrder=4,C.add(q),P.push(q)},dispose(){s.forEach(C=>C.dispose()),Object.values(te).forEach(C=>C.dispose()),ue.dispose()}}}function Vn(s){return Math.max(0,Math.min(255,s))}var Ir=new G;function ei(s,e,t,n,i,o){let r=2*Math.PI*i/4,a=Math.max(o-2*i,0),l=Math.PI/4;Ir.copy(e),Ir[n]=0,Ir.normalize();let c=.5*r/(r+a),h=1-Ir.angleTo(s)/l;return Math.sign(Ir[t])===1?h*c:a/(r+a)+c+c*(1-h)}var _l=class extends it{constructor(e=1,t=1,n=1,i=2,o=.1){if(i=i*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,i,i,i),i===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new G,l=new G,c=new G(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new G,_=.5/i;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*o,h[m+1]=c.y*Math.sign(a.y)+l.y*o,h[m+2]=c.z*Math.sign(a.z)+l.z*o,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=ei(g,l,"z","y",o,n),d[p+1]=1-ei(g,l,"y","z",o,t);break;case 1:g.set(-1,0,0),d[p+0]=1-ei(g,l,"z","y",o,n),d[p+1]=1-ei(g,l,"y","z",o,t);break;case 2:g.set(0,1,0),d[p+0]=1-ei(g,l,"x","z",o,e),d[p+1]=ei(g,l,"z","x",o,n);break;case 3:g.set(0,-1,0),d[p+0]=1-ei(g,l,"x","z",o,e),d[p+1]=1-ei(g,l,"z","x",o,n);break;case 4:g.set(0,0,1),d[p+0]=1-ei(g,l,"x","y",o,e),d[p+1]=1-ei(g,l,"y","x",o,t);break;case 5:g.set(0,0,-1),d[p+0]=ei(g,l,"x","y",o,e),d[p+1]=1-ei(g,l,"y","x",o,t);break}}};function Le(s,e,t,n=.04,i=2){let o=Math.min(s,e,t)*.42,r=Math.max(.002,Math.min(n,o));return new _l(s,e,t,i,r)}var No=7.6,mi=10.2,ti=.28,ni=.14,Wi=.16,ru=13.8;function Qf(s,e){let t=s.materials,n=new Pe;n.name="craft-desk";let i=ru-1.25,o=new D(new Er(i,96),t.woodDesk);o.rotation.x=-Math.PI*.5,o.position.set(0,-.42,0),o.receiveShadow=!0,n.add(o);let r=ru+1.2,a=new Fi(i-.05,r,96,4),l=a.attributes.position,c=a.attributes.uv,h=.5/i;for(let k=0;k<l.count;k++){let U=l.getX(k),j=l.getY(k);c.setXY(k,.5+U*h,.5+j*h)}let u=t.woodDesk.clone();u.transparent=!0,u.depthWrite=!1,u.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vDeskPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDeskPos = position.xy;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vDeskPos;`).replace("#include <opaque_fragment>",`float rDesk = length(vDeskPos);
         float tEdge = clamp((rDesk - ${(i-.02).toFixed(2)}) / ${(r-i+.02).toFixed(2)}, 0.0, 1.0);
         float qFade = 1.0 - tEdge * tEdge * tEdge * (tEdge * (tEdge * 6.0 - 15.0) + 10.0);
         diffuseColor.a *= qFade;
         #include <opaque_fragment>`)};let d=new D(a,u);d.rotation.x=-Math.PI*.5,d.position.set(0,-.421,0),d.receiveShadow=!0,d.userData.noBatch=!0,n.add(d),mx(n,t,-9.65,-.4,2.55,.62),ou(n,t,-9.35,-.27,-1.45,14262347,.34),ou(n,t,-9.65,-.27,-2.25,4024915,.16),ou(n,t,-9.2,-.27,-.68,10373691,.48),su(n,t,-10.15,-.395,.25,.48,.22),su(n,t,-10.65,-.395,1.38,.38,-.45),su(n,t,-9.25,-.395,.92,.32,.85),vx(n,t,-9.05,-.396,1.65,.42),Ex(n,t,9.25,.34,-1.95);let f=gx(n,t,10.12,-.42,.18,s.softDotMap),g=yx(n,t,10.02,-.42,1.92,s.softDotMap);xx(n,t,9.45,-.31,2.68,-.42),_x(n,t,9.3,-.402,3.58,-.54),Mx(n,t);let _=fx(n,s.softDotMap),m=new Pe;m.name="layer-book-casing";let p=Jf(t,"right",e);m.add(p);let E=new Pe;E.name="right-page-surface",E.position.set(0,0,0),m.add(E);let M=new Pe;M.name="left-page-hinge",M.position.set(0,Wi,0);let y=new Pe;y.position.set(0,-Wi,0);let T=Jf(t,"left",e);y.add(T),M.add(y);let w=new Pe;w.name="left-page-surface",w.position.set(0,-Wi,0),M.add(w),m.add(M);let b=new Pe,R=new D(new it(.52,.14,mi+.62),t.bookCover);R.position.set(0,-ti-ni*.5,0),R.receiveShadow=!0,R.castShadow=!0,b.add(R);for(let k of[-3.4,-1.1,1.1,3.4]){let U=new D(new it(.54,.15,.15),t.bookSpineGold);U.position.set(0,-ti-ni*.5,k),b.add(U)}let x=new D(new it(ni,Wi*2+ti*2+ni,mi+.62),t.bookCover);x.position.set(-.08,Wi,0),x.visible=!1,b.add(x),m.add(b);let v=new Pe;v.name="spine-vfold-center",v.position.set(0,Wi,0),m.add(v);let S=new D(new gt(.18,mi-.12),t.kraft);S.rotation.x=-Math.PI/2,S.position.set(0,.002,0),S.receiveShadow=!0,m.add(S);let I=new D(new it(.24,.016,1.38),t.crimson);I.position.set(.02,-.26,mi*.5+.56),I.rotation.x=.16,I.castShadow=!0,m.add(I);function N(k){let U=Kf(k);return M.rotation.z=U.leftHingeRotZ,v.rotation.z=U.spineCenterRotZ,m.position.x=U.bookShiftX,x.visible=k<75,x.position.x=k<15?0:-.14,U}function A(k,U,j,W,V){g.update(k,U),f.update(k),_.update(k,U,j,W,V)}return{deskGroup:n,bookRoot:m,rightPageSurface:E,leftPageSurface:w,spineCenterGroup:v,leftHinge:M,updateOpenAngle:N,updateDeskAtmosphere:A}}function fx(s,e){let t=new Pe;t.name="desk-cloud-sea",t.userData.noBatch=!0,t.userData.clipIgnore=!0;let n=px(),i=11.4,o=30.5,r=12,a=96,l=new Fi(i,o,a,r),c=l.attributes.position;for(let S=0;S<c.count;S++){let I=c.getX(S),N=c.getY(S),A=Math.hypot(I,N),k=Ve((A-i)/(o-i),0,1),U=-.45-k*k*.92;c.setXYZ(S,I,U,-N)}l.computeVertexNormals();let h=new dt({transparent:!0,depthWrite:!1,side:Zn,uniforms:{uTime:{value:0},uMistTex:{value:n},uInnerColor:{value:new ce(13162730)},uOuterColor:{value:new ce(3820902)},uOpacity:{value:.92}},vertexShader:`
      varying vec2 vXZ;
      void main() {
        vXZ = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform sampler2D uMistTex;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;
      uniform float uOpacity;
      varying vec2 vXZ;

      float quintic(float edge0, float edge1, float x) {
        float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
        return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
      }

      void main() {
        float r = length(vXZ);
        // \u4E94\u6B21\u5E73\u6ED1\u5305\u7EDC\uFF1A\u5728\u5B9E\u6728\u5706\u684C\u8FB9\u7F18\u5185\u4FA7\u6E29\u67D4\u6DE1\u5165\uFF0C\u5411\u5916\u94FA\u5C55\u81F3\u8FDC\u666F\u5C71\u811A\u5B8C\u5168\u7FBD\u5316\u4E3A\u96F6\uFF08\u96F6\u4EFB\u4F55\u68F1\u89D2\uFF01\uFF09
        float fadeIn = quintic(11.6, 14.8, r);
        float fadeOut = 1.0 - quintic(20.5, 30.2, r);
        float mask = fadeIn * fadeOut;
        if (mask < 0.002) discard;

        // \u4EC5 2 \u6B21\u4F4E\u6210\u672C\u786C\u4EF6\u53CC\u7EBF\u6027\u7EB9\u7406\u91C7\u6837\u5B9E\u73B0\u7F13\u6162\u5377\u4E91\u6D41\u52A8
        vec2 uvA = vXZ * 0.032 + vec2(uTime * 0.006, -uTime * 0.004);
        vec2 uvB = vXZ * 0.052 + vec2(-uTime * 0.004, uTime * 0.005);
        float mA = texture2D(uMistTex, uvA).r;
        float mB = texture2D(uMistTex, uvB).r;
        float cloud = clamp(0.35 + (mA * 0.6 + mB * 0.4) * 0.65, 0.0, 1.0);

        float radGrad = quintic(12.8, 25.5, r);
        vec3 col = mix(uInnerColor, uOuterColor, radGrad);
        // \u7EC6\u817B\u4E91\u5C42\u660E\u6697\u8D77\u4F0F\uFF0C\u7EDD\u4E0D\u523A\u773C\u53D1\u767D
        col *= 0.88 + 0.16 * cloud;

        gl_FragColor = vec4(col, mask * (0.68 + 0.32 * cloud) * uOpacity);
      }
    `}),u=new D(l,h);t.add(u);let d=32,f=new Float32Array(d*3),g=[];for(let S=0;S<d;S++){let I=S/d*Math.PI*2+S%5*.21,N=ru-.8+S*37%100/100*3.6;f[S*3]=Math.cos(I)*N,f[S*3+1]=-.35,f[S*3+2]=Math.sin(I)*N,g.push({a:I,rad:N,phase:S*.71,speed:.12+S%4*.035})}let _=new $e;_.setAttribute("position",new et(f,3));let m=new kt({size:.28,map:e||null,color:16770228,transparent:!0,opacity:.32,depthWrite:!1,blending:ut});t.add(new Rt(_,m)),s.add(t);let p=new ce,E=new ce,M=new ce,y=new ce,T=new ce,w=new ce(16185596),b=new ce(14477040),R=new ce(12110558),x=new ce(4875914),v=new ce(2176335);return{update(S,I,N,A,k){h.uniforms.uTime.value=S;let U=Ve(I||0,0,1),j=Ve(N?.papercraft??1,0,1);A&&k&&(E.copy(A).lerp(k,.32),p.copy(k).lerp(w,Ae(.28,.14,U)),j>.01&&(M.copy(b).lerp(x,U),y.copy(R).lerp(v,U),p.lerp(M,j),E.lerp(y,j)),N?.aurora>.05?p.lerp(T.setHex(8967400),N.aurora*.28):N?.candyland>.05?(p.lerp(T.setHex(16178152),N.candyland*.34),E.lerp(T.setHex(14465228),N.candyland*.26)):N?.inkwinter>.05&&p.lerp(T.setHex(14477028),N.inkwinter*.24),h.uniforms.uInnerColor.value.copy(p),h.uniforms.uOuterColor.value.copy(E)),m.opacity=Ae(.18,.42,U);let W=_.attributes.position;for(let V=0;V<d;V++){let ee=g[V],ie=(S*ee.speed+ee.phase)%1,X=ee.a+Math.sin(S*.22+ee.phase)*.06;W.setXYZ(V,Math.cos(X)*ee.rad,-.38+ie*1.85,Math.sin(X)*ee.rad)}W.needsUpdate=!0}}}function px(){if(typeof document>"u")return null;let s=512,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d");t.fillStyle="#555555",t.fillRect(0,0,s,s);let n=1337,i=()=>(n=n*16807%2147483647,(n-1)/2147483646);for(let r=0;r<42;r++){let a=i()*s,l=i()*s,c=56+i()*98,h=i()>.35,u=.06+i()*.09,d=h?"255,255,255":"24,24,24";for(let f=-1;f<=1;f++)for(let g=-1;g<=1;g++){let _=a+f*s,m=l+g*s,p=t.createRadialGradient(_,m,c*.05,_,m,c);p.addColorStop(0,`rgba(${d},${u})`),p.addColorStop(1,`rgba(${d},0)`),t.fillStyle=p,t.beginPath(),t.arc(_,m,c,0,Math.PI*2),t.fill()}}let o=new Xt(e);return o.wrapS=Fn,o.wrapT=Fn,o.needsUpdate=!0,o}function Jf(s,e,t){let n=new Pe,i=e==="right"?1:-1,o=No+.36,r=mi+.6,a=i*(o*.5+.04),l=new D(Le(o,ni,r,.055,2),s.bookCover);l.position.set(a,-ti-ni*.5,0),l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=new D(Le(o+.03,.032,r+.03,.014,2),s.bookSpineGold);if(c.position.set(a,-ti-.014,0),n.add(c),e==="left"){let _=new D(new it(o-1.15,.024,r-1.35),s.bookSpineGold);_.position.set(a,-ti-ni-.008,0),n.add(_);let m=new D(new it(o-1.38,.03,r-1.58),s.bookCover);m.position.set(a,-ti-ni-.01,0),n.add(m);let p=new D(new Xe(1.05,1.05,.036,28),s.bookSpineGold);p.position.set(a,-ti-ni-.014,-.35),n.add(p);let E=new D(new Xe(.84,.84,.04,24),s.crimson);E.position.set(a,-ti-ni-.015,-.35),n.add(E)}for(let _ of[-1,1]){let m=new D(Le(.68,ni+.025,.68,.04,2),s.bookSpineGold);m.position.set(i*(o-.24),-ti-ni*.5,_*(r*.5-.26)),n.add(m)}let h=e==="left"?s.pageTopLeft:s.pageTopRight,u=[s.pageEdge,s.pageEdge,h,s.pageLinen,s.pageEdge,s.pageEdge],d=No-.08,f=new D(new it(d,ti,mi),u);f.position.set(i*(d*.5+.08),-ti*.5,0),f.castShadow=!0,f.receiveShadow=!0,n.add(f);for(let _ of[.05,.11]){let m=new D(new it(d-_*.9,.028,mi-_*.5),s.paperSnow);m.position.set(i*(d*.5+.08),-_*1.4,0),m.receiveShadow=!0,n.add(m)}let g=new Lt(new sn(f.geometry,30),new Tt({color:10373691,transparent:!0,opacity:.55}));return g.visible=!1,f.add(g),t.push(g),n}function mx(s,e,t,n,i,o){let r=new Pe;r.position.set(t,n,i),r.rotation.y=o;let a=new it(.15,.036,2.35),l=new D(a,e.metalDark);l.position.set(.075,.02,.62),l.rotation.y=-.13,l.castShadow=!0;let c=new D(a,e.metalDark);c.position.set(-.075,.052,.62),c.rotation.y=.13,c.castShadow=!0;let h=new qt(.36,.075,10,22),u=new D(h,e.brass);u.rotation.x=Math.PI/2,u.scale.set(1,1.18,1),u.position.set(-.34,.072,-.78),u.castShadow=!0;let d=new D(h,e.brass);d.rotation.x=Math.PI/2,d.scale.set(1,1.18,1),d.position.set(.34,.072,-.78),d.castShadow=!0;let f=new D(new Xe(.08,.08,.1,12),e.brass);f.position.set(0,.048,.12),r.add(l,c,u,d,f),s.add(r)}function su(s,e,t,n,i,o,r){let a=new Pe;a.position.set(t,n,i),a.rotation.y=r;for(let c=0;c<5;c++){let h=c/5*Math.PI*2,u=new D(new Mt(o*.34,o,4),e.kraft);u.rotation.z=-Math.PI*.5,u.rotation.y=h,u.position.set(Math.cos(h)*o*.42,.08,-Math.sin(h)*o*.42),u.scale.set(1,1,.42),u.castShadow=!0,a.add(u)}let l=new D(new Xe(o*.2,o*.32,.14,5),e.paperSnow);l.position.y=.08,a.add(l),s.add(a)}function gx(s,e,t,n,i,o){let r=new Pe;r.position.set(t,n,i),r.userData.noBatch=!0;let a=new je({color:14273464,roughness:.58,metalness:.04}),l=new je({color:4926234,roughness:.24,metalness:.08}),c=new D(new Xe(.56,.5,.92,24),a);c.position.y=.46,c.castShadow=!0,c.receiveShadow=!0,r.add(c);let h=new D(new qt(.54,.04,8,24),a);h.rotation.x=Math.PI*.5,h.position.y=.91,r.add(h);let u=new D(new Er(.5,20),l);u.rotation.x=-Math.PI*.5,u.position.y=.85,r.add(u);let d=new D(new qt(.26,.065,8,18,Math.PI*1.15),a);d.rotation.z=-Math.PI*.57,d.position.set(.52,.48,0),d.castShadow=!0,r.add(d);let f=[];for(let g=0;g<3;g++){let _=new $t({map:o||null,color:16774374,transparent:!0,opacity:.16,depthWrite:!1}),m=new Zt(_);m.scale.set(.55,.72,1),r.add(m),f.push({sp:m,mat:_,phase:g/3})}return s.add(r),{update(g){for(let _ of f){let m=(g*.26+_.phase)%1;_.sp.position.set(Math.sin(g*1.4+_.phase*6.28)*.14*m,.95+m*1.15,Math.cos(g*1.1+_.phase*6.28)*.1*m);let p=Ae(.38,.95,m);_.sp.scale.set(p,p*1.25,1),_.mat.opacity=Math.sin(m*Math.PI)*.2}}}}function yx(s,e,t,n,i,o){let r=new Pe;r.position.set(t,n,i),r.userData.noBatch=!0;let a=new je({color:16765592,roughness:.16,metalness:.08,transparent:!0,opacity:.46,depthWrite:!1}),l=new D(new Xe(.36,.31,.56,20),a);l.position.y=.28,r.add(l);let c=new D(new Xe(.3,.28,.36,18),new je({color:16773332,roughness:.82}));c.position.y=.2,r.add(c);let h=new je({color:16774338,emissive:16754232,emissiveIntensity:3.2,roughness:.2}),u=new D(new Je(.095,10,8),h);u.scale.set(.62,1.55,.62),u.position.y=.51,r.add(u);let d=new at({map:o||null,color:16758872,transparent:!0,opacity:.38,blending:ut,depthWrite:!1}),f=new D(new gt(3.2,3.2),d);return f.rotation.x=-Math.PI*.5,f.position.y=.008,r.add(f),s.add(r),{update(g,_){let m=.92+Math.sin(g*11.5)*.06+Math.cos(g*18.3)*.04;u.scale.set(.62,1.55*m,.62),u.position.x=Math.sin(g*9.2)*.008,d.opacity=Ae(.18,.54,Ve(_||0,0,1))*m,h.emissiveIntensity=Ae(2.2,3.8,Ve(_||0,0,1))*m}}}function _x(s,e,t,n,i,o){let r=new Pe;r.position.set(t,n,i),r.rotation.y=o;let a=new D(Le(2.85,.045,.42,.01,1),e.cottageWood);a.castShadow=!0,a.receiveShadow=!0,r.add(a);for(let l=-5;l<=5;l++){let c=new D(new it(.022,.048,l%2===0?.14:.08),e.barkDark);c.position.set(l*.24,.002,-.14),r.add(c)}s.add(r)}function vx(s,e,t,n,i,o){let r=new Pe;r.position.set(t,n,i),r.rotation.y=o;for(let l=0;l<3;l++){let c=new D(new it(.92,.024,.1),e.paperSnow);c.rotation.y=l*Math.PI/3,c.castShadow=!0,c.receiveShadow=!0,r.add(c)}let a=new D(new Xe(.16,.16,.026,6),e.paperSnow);r.add(a),s.add(r)}function ou(s,e,t,n,i,o,r){let a=new Pe;a.position.set(t,n,i),a.rotation.set(0,r,Math.PI/2);let l=new je({color:o,roughness:.72}),c=new D(new Xe(.14,.14,1.98,12),l);c.castShadow=!0;let h=new D(new Mt(.14,.36,12),l);h.position.y=1.17;let u=new D(new Xe(.148,.148,1.2,12),e.kraft);a.add(c,h,u),s.add(a)}function xx(s,e,t,n,i,o){let r=new Pe;r.position.set(t,n,i),r.rotation.set(0,o,Math.PI/2);let a=new D(new Xe(.11,.11,2.85,6),e.kraft);a.castShadow=!0;let l=new D(new Mt(.11,.36,8),e.cottageWood);l.position.y=1.6;let c=new D(new Mt(.036,.13,8),e.metalDark);c.position.y=1.73;let h=new D(new Xe(.115,.115,.2,10),e.brass);h.position.y=-1.44;let u=new D(new Xe(.11,.11,.2,10),e.crimson);u.position.y=-1.62,r.add(a,l,c,h,u),s.add(r)}function Ex(s,e,t,n,i){let o=new Pe;o.position.set(t,n,i);let r=new D(new Je(.74,18,14),e.cotton);r.castShadow=!0,r.receiveShadow=!0,o.add(r);let a=new qt(.75,.046,8,28);for(let h=0;h<6;h++){let u=new D(a,h%2===0?e.paperSnow:e.cotton);u.rotation.set(h*.72,h*.58,.35+h*.18),o.add(u)}let l=new Tn([new G(.4,-.5,.45),new G(.9,-.68,.85),new G(1.22,-.72,1.25),new G(.95,-.72,1.72)]),c=new D(new Ro(l,18,.034,6,!1),e.paperSnow);o.add(c),s.add(o)}function Mx(s,e){let t=[{x:9.25,z:-.55,w:1.85,d:1.45,r:.24,mat:e.kraft},{x:9.35,z:.75,w:1.35,d:1,r:-.34,mat:e.paperSnow},{x:-9.5,z:.95,w:1.55,d:1.15,r:-.26,mat:e.kraft},{x:-9.85,z:-.35,w:1.1,d:.82,r:.48,mat:e.paperSnow},{x:1.85,z:6.25,w:1.38,d:.82,r:.18,mat:e.kraft}];for(let n of t){let i=new D(new it(n.w,.03,n.d),n.mat);i.position.set(n.x,-.402,n.z),i.rotation.y=n.r,i.receiveShadow=!0,i.castShadow=!0,s.add(i)}}var Xi=[{id:"tree",code:"01",name:"\u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811",shortName:"\u5723\u8BDE\u6811",category:"\u4E2D\u5FC3\u5730\u6807 \xB7 \u97F3\u4E50\u76D2",hotspotPos:[0,5.2,-.3],target:[0,2.2,-.3],cameraPos:[4.8,4.9,7.6],story:"\u8DE8\u5750\u4E8E\u7CBE\u88C5\u7ACB\u4F53\u4E66\u4E2D\u592E\u4E66\u810A\u4E0A\uFF0C\u7531 7 \u5C42\u624B\u98CE\u7434\u5361\u7EB8\u5C42\u53E0\u6491\u8D77\u3002\u7FFB\u5F00\u4E66\u9875\u65F6\u8936\u76B1\u5982\u7434\u98CE\u7BB1\u822C\u8212\u5C55\uFF0C\u9876\u7AEF\u70EB\u91D1\u4E94\u89D2\u661F\u968F\u516B\u97F3\u76D2\u65CB\u5F8B\u8F7B\u8F7B\u65CB\u8F6C\uFF0C\u6811\u4E0B\u6446\u6EE1\u624B\u5DE5\u624E\u5E26\u7684\u7EB8\u793C\u76D2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u653E\u5C04\u624B\u98CE\u7434\u94F0\u94FE \xB7 \u70EB\u91D1\u661F\u9970 \xB7 \u547C\u5438\u706F\u4E32",actionLabel:"\u594F\u54CD\u516B\u97F3\u76D2\u5E76\u65CB\u8F6C",actionKind:"tree-music",audioPos:[0,2,-.3],audioHint:"\u516B\u97F3\u76D2\u5723\u8BDE\u65CB\u5F8B \xB7 \u53D1\u6761\u8F7B\u54CD"},{id:"train",code:"02",name:"\u84B8\u6C7D\u7EB8\u677F\u5C0F\u706B\u8F66",shortName:"\u5C0F\u706B\u8F66",category:"\u52A8\u6001\u673A\u68B0 \xB7 \u8F68\u9053",hotspotPos:[-2,1.35,3.95],target:[-.8,.75,2.8],cameraPos:[-6.8,3.8,8.6],story:"\u91C7\u7528\u7EA2\u7EFF\u53CC\u8272\u74E6\u695E\u5361\u7EB8\u62FC\u642D\u800C\u6210\uFF0C\u914D\u5907\u8F66\u5934\u6696\u5149\u63A2\u7167\u706F\u3001\u5F80\u590D\u8054\u52A8\u9A71\u52A8\u8FDE\u6746\u4E0E\u4E24\u8282\u4EAE\u7A97\u5BA2\u8F66\u53A2\u3002\u6CBF\u7740\u4E66\u9875\u4E0A\u7684\u6298\u75D5\u6728\u8F68\u7F13\u7F13\u7A7F\u884C\uFF0C\u70DF\u56F1\u5410\u51FA\u84EC\u677E\u7684\u68C9\u82B1\u7EB8\u70DF\u56E2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u95ED\u5408\u6837\u6761\u6298\u75D5\u8F68\u9053 \xB7 \u8FDE\u6746\u8F66\u8F6E \xB7 \u68C9\u82B1\u84B8\u6C7D",actionLabel:"\u62C9\u54CD\u84B8\u6C7D\u6C7D\u7B1B",actionKind:"train-whistle",audioPos:[-2,.8,3.8],audioHint:"\u84B8\u6C7D\u8282\u594F \xB7 \u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B"},{id:"cottage",code:"03",name:"\u7EB8\u96D5\u6696\u5FC3\u5C0F\u5C4B",shortName:"\u6696\u5FC3\u5C0F\u5C4B",category:"\u5EFA\u7B51\u4EA4\u4E92 \xB7 \u7FFB\u9876",hotspotPos:[4.48,2.25,-3.85],target:[4.2,.72,-3.85],cameraPos:[6.4,7.6,1.9],story:"\u56DB\u680B\u8986\u7740\u8C61\u7259\u96EA\u6BE1\u7684\u6696\u6728\u8272\u5C0F\u5C4B\u73AF\u62B1\u5723\u8BDE\u5E7F\u573A\u300203 \u53F7\u4E3B\u5C4B\u91C7\u7528\u53CC\u9762\u94F0\u94FE\u5C4B\u9876\u8BBE\u8BA1\u2014\u2014\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5373\u53EF\u6380\u5F00\u539A\u96EA\u5C4B\u9876\uFF0C\u7AA5\u89C1\u5C4B\u5185\u6E29\u6696\u8DF3\u52A8\u7684\u5FAE\u7F29\u58C1\u7089\u3001\u6276\u624B\u6905\u4E0E\u5723\u8BDE\u889C\u3002",craftNote:"\u5DE5\u827A\uFF1A\u53CC\u6298\u75D5\u7FFB\u76D6\u5C4B\u9876 \xB7 \u900F\u5149\u7A97\u819C \xB7 \u5FAE\u7F29\u58C1\u7089",actionLabel:"\u7FFB\u5F00/\u5408\u4E0A\u5C0F\u5C4B\u5C4B\u9876",actionKind:"cottage-roof",audioPos:[4.6,1.1,-1.75],audioHint:"\u6696\u7089\u67F4\u706B\u8F7B\u7206 \xB7 \u5BA4\u5185\u4F4E\u8BED"},{id:"market",code:"04",name:"\u7F8A\u6BDB\u6BE1\u51AC\u65E5\u5E02\u96C6",shortName:"\u51AC\u65E5\u5E02\u96C6",category:"\u7FA4\u843D\u7EC6\u8282 \xB7 \u644A\u4F4D",hotspotPos:[3.25,2.1,2.25],target:[3.25,.85,2.25],cameraPos:[7.4,4.2,7.6],story:"\u56DB\u5EA7\u7EA2\u767D\u4E0E\u68EE\u6797\u7EFF\u6761\u7EB9\u906E\u9633\u7BF7\u644A\u4F4D\u9519\u843D\u6392\u5F00\uFF0C\u7BF7\u9876\u8986\u96EA\u5E76\u914D\u5706\u5F27\u6CE2\u6D6A\u5782\u8FB9\u4E0E\u5F69\u8272\u4E09\u89D2\u7EB8\u65D7\u4E32\u3002\u67DC\u53F0\u4E0A\u6446\u7740\u70ED\u53EF\u53EF\u676F\u4E0E\u8774\u8776\u7ED3\u793C\u76D2\uFF0C\u6234\u7740\u7ED2\u7403\u6BDB\u7EBF\u5E3D\u7684\u7F8A\u6BDB\u6BE1\u6751\u6C11\u6B63\u51D1\u5728\u706F\u5F71\u4E0B\u4E92\u9053\u8282\u65E5\u795D\u798F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u538B\u5236\u7F8A\u6BDB\u6BE1\u6CE2\u6D6A\u7BF7\u5E03 \xB7 \u5F69\u65D7\u4E32 \xB7 \u67DC\u53F0\u5FAE\u7F29\u9053\u5177",actionLabel:"\u70B9\u4EAE\u5E02\u96C6\u4E32\u706F\u4E0E\u94C3\u58F0",actionKind:"market-cheer",audioPos:[3.05,.9,2.05],audioHint:"\u5E02\u96C6\u94DC\u94C3 \xB7 \u6E29\u6696\u8282\u65E5\u55A7\u56A3"},{id:"pond",code:"05",name:"\u51B0\u5C01\u6E9C\u51B0\u573A",shortName:"\u6E9C\u51B0\u573A",category:"\u666F\u89C2\u5207\u9762 \xB7 \u8F68\u8FF9",hotspotPos:[-3.05,1.4,2.05],target:[-3.05,.45,2.05],cameraPos:[-7.2,4.8,7.8],story:"\u4ECE\u5DE6\u4E66\u9875\u526A\u88C1\u51FA\u7684\u6709\u673A\u80BE\u5F62\u53CC\u5C42\u53E0\u7EB8\u51B0\u6E56\uFF0C\u56DB\u5468\u73AF\u7ED5\u6728\u6805\u680F\u3001\u957F\u6905\u4E0E\u590D\u53E4\u6696\u5149\u8DEF\u706F\u3002\u4E09\u4F4D\u6BDB\u6BE1\u6ED1\u51B0\u5C0F\u4EBA\u4EA4\u66FF\u8E6C\u51B0\u3001\u8212\u5C55\u53CC\u81C2\uFF0C\u6CBF\u76F8\u4F4D\u9519\u5F00\u7684\u82B1\u6837\u8F68\u8FF9\u8F7B\u76C8\u6ED1\u884C\u4E14\u6C38\u4E0D\u76F8\u649E\u3002",craftNote:"\u5DE5\u827A\uFF1A\u80BE\u5F62\u53CC\u5C42\u96EA\u5CB8 \xB7 \u53C2\u6570\u5316\u65E0\u78B0\u649E\u8F68\u8FF9 \xB7 \u590D\u53E4\u8DEF\u706F",actionLabel:"\u82B1\u6837\u6ED1\u51B0\u65CB\u8F6C\u52A0\u901F",actionKind:"pond-twirl",audioPos:[-3.05,.5,2.05],audioHint:"\u51B0\u5200\u5212\u51B0 \xB7 \u8F7B\u76C8\u98CE\u94C3\u58F0"},{id:"carousel",code:"06",name:"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66",shortName:"\u6728\u9A6C\u98CE\u8F66",category:"\u52A8\u529B\u5B66 \xB7 \u53CC\u673A\u5173",hotspotPos:[-4.15,2.1,-4.08],target:[-4.15,.9,-4.08],cameraPos:[-8.2,4.6,2.8],story:"\u5E7F\u573A\u897F\u4FA7\u77D7\u7ACB\u7740\u516B\u89D2\u6761\u7EB9\u9876\u68DA\u7684\u7EB8\u827A\u65CB\u8F6C\u6728\u9A6C\uFF0C\u516D\u5339\u5C0F\u9A6C\u968F\u4E50\u5F8B\u4E0A\u4E0B\u8D77\u4F0F\uFF1B\u4E1C\u540E\u65B9\u96EA\u4E18\u4E0A\u7684\u56DB\u53F6\u6728\u683C\u98CE\u8F66\u501F\u7740\u51AC\u65E5\u5FAE\u98CE\u7F13\u7F13\u8F6C\u52A8\uFF0C\u5171\u540C\u6784\u6210\u7ACB\u4F53\u4E66\u7684\u7AE5\u8BDD\u673A\u68B0\u5FC3\u810F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u5206\u5C42\u5706\u9525\u4F1E\u9876 \xB7 \u66F2\u67C4\u4E0A\u4E0B\u8D77\u4F0F \xB7 \u56DB\u53F6\u98CE\u8F6E",actionLabel:"\u5F00\u542F\u6728\u9A6C\u534E\u5C14\u5179\u52A0\u901F",actionKind:"carousel-boost",audioPos:[-3.9,1.2,-1.65],audioHint:"\u6E38\u56ED\u98CE\u7434 \xB7 \u9F7F\u8F6E\u8F7B\u8F6C\u58F0"}],vn=[{id:"book",name:"01 \xB7 \u7CBE\u88C5\u4E66\u58F3\u4E0E\u4E66\u810A",offsetY:0,labelPos:[3.2,.2,3.8]},{id:"terrain",name:"02 \xB7 \u6298\u75D5\u5730\u5F62\u4E0E\u51B0\u6E56\u5207\u5C42",offsetY:.95,labelPos:[-3.8,1.2,2]},{id:"arch",name:"03 \xB7 \u5C0F\u5C4B\u3001\u5E02\u96C6\u4E0E\u56F4\u680F\u7FA4",offsetY:2.1,labelPos:[3.8,2.5,-.8]},{id:"tree",name:"04 \xB7 \u4E2D\u5FC3\u624B\u98CE\u7434\u5723\u8BDE\u6811",offsetY:3.4,labelPos:[0,5.2,-.3]},{id:"kinetic",name:"05 \xB7 \u5C0F\u706B\u8F66\u4E0E\u6ED1\u51B0\u4EBA",offsetY:4.5,labelPos:[-3.4,4.8,2.4]},{id:"fx",name:"06 \xB7 \u98D8\u96EA\u7C92\u5B50\u4E0E\u5149\u6655\u5C42",offsetY:5.6,labelPos:[2.4,5.9,0]}];function ii(s,e,t,n,i=.008,o){let r=new D(new gt(t,n),e.contactShadow);r.rotation.x=-Math.PI*.5,r.position.y=i,r.renderOrder=1,o&&o(r),s.add(r)}function Dr(s){let e=new Pe;for(let t of[-.06,.06]){let n=new D(Le(.68,.042,.095,.015,2),s.woodClapboard);n.position.set(0,.16,t),n.castShadow=!0,e.add(n)}for(let t of[.25,.34]){let n=new D(Le(.68,.055,.036,.014,2),s.woodClapboard);n.position.set(0,t,-.1),n.rotation.x=-.14,e.add(n)}for(let t of[-.28,.28]){let n=new D(Le(.052,.18,.22,.016,2),s.barkDark);n.position.set(t,.09,0);let i=new D(Le(.048,.038,.22,.014,2),s.barkDark);i.position.set(t,.24,0);let o=new D(Le(.044,.24,.044,.014,2),s.barkDark);o.position.set(t,.26,-.1),o.rotation.x=-.14,e.add(n,i,o)}return e}function vl(s,e,t){let n=new Pe,i=new D(new Xe(.072,.105,.14,6),s.metalDark);i.position.y=.07;let o=new D(new Xe(.052,.068,.08,6),s.metalDark);o.position.y=.17;let r=new D(new Xe(.028,.04,.88,6),s.metalDark);r.position.y=.62,r.castShadow=!0;let a=new D(new Xe(.115,.06,.05,6),s.metalDark);a.position.y=1.05;let l=s.lanternBulb.clone();e.push({mat:l,day:.22,night:2.6});let c=new D(new Xe(.1,.078,.18,6),l);c.position.y=1.16;for(let d=0;d<6;d++){let f=d/6*Math.PI*2,g=new D(new it(.012,.2,.012),s.metalDark);g.position.set(Math.cos(f)*.095,1.16,Math.sin(f)*.095),n.add(g)}let h=new D(new Mt(.155,.12,6),s.metalDark);h.position.y=1.3;let u=new D(new Je(.024,6,6),s.brass);return u.position.y=1.38,n.add(i,o,r,a,c,h,u),n}function au(s,e,t){let n=new Pe,i=new je({color:e,roughness:.92}),o=new D(Le(.052,.16,.058,.016,1),s.twilightBlue);o.position.set(-.045,.08,0);let r=new D(Le(.052,.16,.058,.016,1),s.twilightBlue);if(r.position.set(.045,.08,0),t){let m=new it(.016,.024,.16),p=new D(m,s.paperSnow);p.position.set(0,-.08,.025);let E=p.clone();o.add(p),r.add(E)}let a=new D(new Mt(.125,.34,10),i);a.position.y=.28,a.castShadow=!0;let l=new D(Le(.048,.2,.048,.016,1),i);l.position.set(-.13,.32,0),l.rotation.z=t?.65:.3;let c=new D(Le(.048,.2,.048,.016,1),i);c.position.set(.13,.32,0),c.rotation.z=t?-.65:-.3;let h=new D(new Je(.09,10,10),s.kraft);h.position.y=.51,h.castShadow=!0;let u=new D(new Mt(.1,.15,10),i);u.position.y=.62;let d=new D(new qt(.092,.018,6,10),s.cotton);d.rotation.x=Math.PI*.5,d.position.y=.56;let f=new D(new Je(.036,6,6),s.cotton);f.position.y=.7;let g=new D(new qt(.082,.024,6,12),s.cotton);g.rotation.x=Math.PI*.5,g.position.y=.44;let _=new D(Le(.04,.16,.022,.008,1),s.cotton);return _.position.set(.06,.37,-.08),_.rotation.x=.25,n.add(o,r,a,l,c,h,u,d,f,g,_),{root:n,legL:o,legR:r,armL:l,armR:c}}function ms(s,e,t,n){let i=t*2,o=[],r=[0,e*.5,0],a=-e*.5,l=[];for(let h=0;h<i;h++){let u=h/i*Math.PI*2,d=h%2===0?s:s*n,f=a+(h%2===0?-.055:.075);l.push([Math.cos(u)*d,f,Math.sin(u)*d])}for(let h=0;h<i;h++){let u=l[h],d=l[(h+1)%i];o.push(...r,...d,...u),o.push(0,a+.05,0,...u,...d)}let c=new $e;return c.setAttribute("position",new Ze(o,3)),c.computeVertexNormals(),c}function ep(s,e,t){let n=new ls;for(let o=0;o<10;o++){let r=o*Math.PI/5+Math.PI/2,a=o%2===0?s:e,l=Math.cos(r)*a,c=Math.sin(r)*a;o===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();let i=new cs(n,{depth:t,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});return i.center(),i}function tp(s,e,t,n,i,o,r,a,l,c){let h=[{parent:s,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:s,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],u=null,d=null,f=null,g=null;return h.forEach((_,m)=>{let p=new Pe;p.position.set(_.x,.16,_.z),p.rotation.y=_.rot,p.scale.setScalar(_.scale),l(p,_.interactive?"cottage-03":`cottage-${m}`,"cottage",["terrain"],.06),ii(p,t,2.35,1.98,.01,c);let E=1.72,M=1.06,y=1.36,T=.18,w=new D(Le(E+.16,.2,y+.16,.045,2),t.stonePlinth);w.position.y=.1,w.castShadow=!0,w.receiveShadow=!0,p.add(w);let b=new D(Le(.56,.075,.22,.02,2),t.stonePlinth);b.position.set(0,.038,y*.5+.13);let R=new D(Le(.5,.09,.16,.022,2),t.stonePlinth);if(R.position.set(0,.11,y*.5+.08),p.add(b,R),_.interactive){let xe=new D(Le(E,M,.11,.03,2),t.tudorWall);xe.position.set(0,T+M*.5,y*.5-.11*.5);let De=new D(Le(E,M,.11,.03,2),t.tudorWall);De.position.set(0,T+M*.5,-y*.5+.11*.5);let Y=new D(Le(.11,M,y-.11*2,.03,2),t.tudorWall);Y.position.set(-E*.5+.11*.5,T+M*.5,0);let Ie=new D(Le(.11,M,y-.11*2,.03,2),t.tudorWall);Ie.position.set(E*.5-.11*.5,T+M*.5,0);let Be=new D(Le(E-.1,.055,y-.1,.018,2),t.woodClapboard);Be.position.set(0,T+.028,0),[xe,De,Y,Ie,Be].forEach(ft=>{ft.castShadow=!0,ft.receiveShadow=!0,p.add(ft)});let Fe=new D(new it(E-.24,.28,.02),t.woodClapboard);Fe.position.set(0,T+.18,-y*.5+.115),p.add(Fe);let ke=new D(new Xe(.46,.46,.02,20),t.crimson);ke.position.set(.06,T+.065,.12);let Ue=new D(new Xe(.36,.36,.024,20),t.kraft);Ue.position.set(.06,T+.067,.12);let Me=new D(new Xe(.24,.24,.028,20),t.feltGreen);Me.position.set(.06,T+.069,.12),p.add(ke,Ue,Me);let oe=new D(Le(.56,.62,.26,.036,2),t.brick);oe.position.set(-.22,T+.33,-y*.5+.23);let H=new D(Le(.68,.075,.32,.024,2),t.barkDark);H.position.set(-.22,T+.66,-y*.5+.24);for(let ft of[-.18,0,.18]){let Pt=new D(Le(.068,.13,.044,.018,2),t.crimson);Pt.position.set(-.22+ft,T+.55,-y*.5+.38);let Ut=new D(Le(.082,.036,.052,.012,2),t.cotton);Ut.position.set(-.22+ft,T+.61,-y*.5+.38),p.add(Pt,Ut)}for(let ft of[-.24,.24]){let Pt=new D(new Xe(.024,.024,.11,8),t.paperSnow);Pt.position.set(-.22+ft,T+.74,-y*.5+.24);let Ut=new D(new Je(.02,6,6),t.lanternBulb);Ut.position.set(-.22+ft,T+.81,-y*.5+.24),p.add(Pt,Ut)}let $=new D(Le(.3,.24,.08,.025,2),new at({color:3086350}));$.position.set(-.22,T+.18,-y*.5+.34);let J=new D(new Xe(.036,.036,.22,6),t.barkDark);J.rotation.z=Math.PI*.5,J.position.set(-.22,T+.12,-y*.5+.37),f=new D(new Mt(.11,.26,6),new at({color:16747563})),f.position.set(-.22,T+.22,-y*.5+.37),g=new D(new Mt(.065,.18,6),new at({color:16770168})),g.position.set(-.22,T+.2,-y*.5+.38),d=new mn(16751421,.8,4,1.5),d.position.set(-.1,T+.56,0),p.add(oe,H,$,J,f,g,d);let _e=(ft,Pt,Ut,xn,ri,Yn,St)=>{let Ne=new Pe;Ne.position.set(ft,Pt,Ut),Ne.rotation.y=xn;let O=new D(Le(ri,Yn,.03,.008,1),t.goldFoil),K=new D(new gt(ri-.06,Yn-.06),St);K.position.z=.017,Ne.add(O,K),p.add(Ne)};_e(-.22,T+.87,-y*.5+.125,0,.32,.22,t.ice),_e(E*.5-.125,T+.72,-.26,-Math.PI*.5,.22,.18,t.kraft),_e(E*.5-.125,T+.74,.04,-Math.PI*.5,.2,.22,t.feltGreenLight),_e(E*.5-.125,T+.54,.28,-Math.PI*.5,.22,.16,t.crimson);let Re=new Pe;Re.position.set(.5,T+.06,-.34);let re=new D(new Xe(.035,.045,.12,6),t.barkDark);re.position.y=.06;let Oe=new D(new Mt(.18,.26,7),t.feltGreen);Oe.position.y=.22;let We=new D(new Mt(.13,.24,7),t.feltGreenLight);We.position.y=.38;let lt=new D(new Za(.04,0),t.goldFoil);lt.position.y=.53,Re.add(re,Oe,We,lt);for(let ft=0;ft<4;ft++){let Pt=ft/4*Math.PI*2,Ut=new D(new Je(.022,6,6),ft%2===0?t.lanternBulb:t.crimson);Ut.position.set(Math.cos(Pt)*.11,.26+ft%2*.08,Math.sin(Pt)*.11),Re.add(Ut)}p.add(Re);let ot=new Pe,ht=new D(Le(.32,.16,.28,.05,2),t.crimson);ht.position.y=.08;let Jt=new D(Le(.32,.3,.09,.042,2),t.crimson);Jt.position.set(0,.24,-.09);let on=new D(Le(.16,.12,.055,.025,2),t.kraft);on.position.set(0,.2,-.02),on.rotation.x=-.25;for(let ft of[-.155,.155]){let Pt=new D(Le(.068,.19,.26,.028,2),t.crimson);Pt.position.set(ft,.15,0),ot.add(Pt)}ot.add(ht,Jt,on),ot.position.set(.46,T+.06,.16),ot.rotation.y=-.85,p.add(ot);let Qt=new D(new Xe(.18,.15,.2,12),t.barkDark);Qt.position.set(.04,T+.16,.14);let rn=new D(new Xe(.075,.065,.02,10),t.paperSnow);rn.position.set(.02,T+.27,.12);let pt=new D(new Xe(.036,.03,.065,8),t.crimson);pt.position.set(.12,T+.29,.17);let Sn=new D(new Xe(.036,.03,.065,8),t.paperSnow);Sn.position.set(-.04,T+.29,.21),p.add(Qt,rn,pt,Sn);for(let ft=-3;ft<=3;ft++){let Pt=new D(new Je(.026,6,6),t.lanternBulb);Pt.position.set(ft*.21,T+.96-Math.cos(ft*.45)*.04,-y*.5+.14),p.add(Pt)}let an=new Lt(new sn(new it(E,M,y),24),new Tt({color:10373691,transparent:!0,opacity:.72}));an.position.y=T+M*.5,an.visible=!1,p.add(an),n.push(an)}else{let fe=new D(Le(E,M,y,.055,2),t.tudorWall);fe.position.y=T+M*.5,fe.castShadow=!0,fe.receiveShadow=!0,p.add(fe);let xe=new Lt(new sn(new it(E,M,y),24),new Tt({color:10373691,transparent:!0,opacity:.58}));xe.position.y=T+M*.5,xe.visible=!1,p.add(xe),n.push(xe)}for(let fe of[-E*.5,E*.5])for(let xe of[-y*.5,y*.5]){let De=new D(Le(.105,M+.04,.105,.024,2),t.barkDark);De.position.set(fe,T+M*.5,xe),p.add(De)}let x=new D(Le(E+.06,.072,.08,.02,2),t.barkDark);x.position.set(0,T+M-.04,y*.5+.01);let v=x.clone();v.position.z=-y*.5-.01;let S=new D(Le(E+.07,.055,y+.07,.018,2),t.barkDark);S.position.set(0,T+.028,0),p.add(x,v,S);for(let fe of[-1,1]){let xe=new D(Le(.05,M,.06,.014,1),t.barkDark);xe.position.set(fe*(E*.5+.015),T+M*.5,0),p.add(xe);for(let De of[-.46,.46]){let Y=new D(Le(.048,.86,.048,.014,1),t.barkDark);Y.position.set(fe*(E*.5+.015),T+M*.54,De>0?.34:-.34),Y.rotation.x=De,p.add(Y)}}let I=new D(Le(.46,.64,.065,.028,2),t.barkDark);I.position.set(0,T+.32,y*.5+.02);let N=new D(Le(.36,.56,.062,.022,2),t.woodClapboard);N.position.set(0,T+.29,y*.5+.036);let A=new D(new Je(.026,8,8),t.goldFoil);A.position.set(.11,T+.28,y*.5+.075);let k=new D(Le(.56,.055,.22,.018,2),t.shingleRoof);k.position.set(0,T+.66,y*.5+.1),k.rotation.x=.22;let U=new D(Le(.54,.068,.18,.03,2),t.paperSnow);U.position.set(0,T+.71,y*.5+.09),U.rotation.x=.22;for(let fe of[-.22,.22]){let xe=new D(Le(.04,.16,.04,.01,1),t.barkDark);xe.position.set(fe,T+.59,y*.5+.08),xe.rotation.x=-.6,p.add(xe)}let j=new D(new qt(.095,.03,8,14),t.feltGreen);j.position.set(0,T+.44,y*.5+.076);let W=new D(Le(.085,.05,.03,.012,1),t.crimson);W.position.set(0,T+.525,y*.5+.084);let V=t.lanternBulb.clone();i.push({mat:V,day:.25,night:2.5});let ee=new D(new Je(.044,8,8),V);ee.position.set(.28,T+.56,y*.5+.086),p.add(I,N,A,k,U,j,W,ee);let ie=t.windowGlow.clone();i.push({mat:ie,day:.32,night:2.5});let X=(fe,xe,De,Y,Ie=1)=>{let Be=new Pe;Be.position.set(fe,xe,De),Be.rotation.y=Y,Be.scale.setScalar(Ie);let Fe=new D(Le(.4,.4,.038,.018,2),t.paperSnow),ke=new D(new gt(.3,.3),ie);ke.position.z=.021;let Ue=new D(Le(.32,.026,.026,.008,1),t.barkDark);Ue.position.z=.026;let Me=new D(Le(.026,.32,.026,.008,1),t.barkDark);Me.position.z=.026;let oe=new D(Le(.46,.07,.11,.028,2),t.paperSnow);oe.position.set(0,-.2,.035);for(let H of[-.23,.23]){let $=new D(Le(.09,.35,.034,.014,2),t.feltGreen);$.position.set(H,0,.018),Be.add($)}Be.add(Fe,ke,Ue,Me,oe),p.add(Be)};X(-.54,T+.56,y*.5+.022,0),X(.54,T+.56,y*.5+.022,0),X(E*.5+.022,T+.56,0,Math.PI*.5),X(-E*.5-.022,T+.56,0,-Math.PI*.5);for(let fe=0;fe<3;fe++){let xe=new D(new Xe(.048,.048,.28,6),t.barkDark);xe.rotation.x=Math.PI*.5,xe.position.set(-E*.5-.07,T+.055+(fe===2?.07:0),.32+(fe===1?.1:fe===2?.05:0)),p.add(xe)}let he=new Pe;he.position.set(0,T+M,_.interactive?-y*.5:0);let te=new Pe;te.position.set(0,0,_.interactive?y*.5:0);let ue=new ls;ue.moveTo(-y*.5,0),ue.lineTo(0,.72),ue.lineTo(y*.5,0),ue.closePath();let C=new cs(ue,{depth:.08,bevelEnabled:!1});C.rotateY(Math.PI*.5);for(let fe of[-1,1]){let xe=new D(C,t.tudorWall);xe.position.set(fe*(E*.5-.04)-.04,0,0),te.add(xe);let De=new D(Le(.05,.64,.05,.012,1),t.barkDark);De.position.set(fe*(E*.5+.012),.32,0),te.add(De);let Y=new D(new gt(.18,.2),ie);Y.position.set(fe*(E*.5+.025),.3,0),Y.rotation.y=fe>0?Math.PI*.5:-Math.PI*.5,te.add(Y)}if(_.interactive)for(let fe=-2;fe<=2;fe++){let xe=new D(Le(.06,.06,1,.012,1),t.barkDark);xe.position.set(fe*.38,.38,-.34),xe.rotation.x=-.68;let De=xe.clone();De.position.z=.34,De.rotation.x=.68,te.add(xe,De)}let P=1.18,F=.7,q=E+.36,se=new D(Le(q,.075,P,.022,2),t.shingleRoof);se.position.set(0,.38,-.44),se.rotation.x=-F,se.castShadow=!0,se.receiveShadow=!0;let ye=new D(Le(q,.075,P,.022,2),t.shingleRoof);ye.position.set(0,.38,.44),ye.rotation.x=F,ye.castShadow=!0,ye.receiveShadow=!0,te.add(se,ye);let ne=new D(Le(q+.04,.09,.09,.02,2),t.barkDark);ne.position.y=.76,te.add(ne);let de=new D(Le(q+.03,.088,.84,.04,2),t.paperSnow);de.position.set(0,.53,-.37),de.rotation.x=-F,de.castShadow=!0,de.receiveShadow=!0;let L=new D(Le(q+.03,.088,.84,.04,2),t.paperSnow);L.position.set(0,.53,.37),L.rotation.x=F,L.castShadow=!0,L.receiveShadow=!0;let ae=new D(new Xe(.085,.085,q+.08,12),t.paperSnow);ae.rotation.z=Math.PI*.5,ae.position.y=.83,te.add(de,L,ae);for(let fe=-3;fe<=3;fe++)for(let xe of[-1,1]){let De=new D(new Je(.095,8,6),t.paperSnow);De.scale.set(1.3,.58,.85),De.position.set(fe*.28,.28+Math.abs(fe)%2*.04,xe*.61),te.add(De)}let Q=new Pe;Q.position.set(0,.44,y*.28);let Z=new D(Le(.44,.36,.44,.032,2),t.tudorWall),pe=new D(new gt(.22,.22),ie);pe.position.set(0,0,.226);let we=new D(new it(.23,.02,.02),t.barkDark);we.position.set(0,0,.232);let Ce=new D(new it(.02,.23,.02),t.barkDark);Ce.position.set(0,0,.232);let z=new D(new Mt(.36,.24,4),t.shingleRoof);z.position.set(0,.28,.02),z.rotation.y=Math.PI*.25;let B=new D(new Mt(.32,.21,4),t.paperSnow);B.position.set(0,.33,.04),B.rotation.y=Math.PI*.25,Q.add(Z,pe,we,Ce,z,B),te.add(Q);let me=new D(Le(.32,.38,.32,.03,2),t.brick);me.position.set(.52,.56,-.22),me.castShadow=!0;let ve=new D(Le(.26,.36,.26,.028,2),t.brick);ve.position.set(.52,.88,-.22),ve.castShadow=!0;let Se=new D(Le(.34,.075,.34,.024,2),t.stonePlinth);Se.position.set(.52,1.08,-.22);for(let fe of[-.06,.06]){let xe=new D(new Xe(.04,.048,.12,8),t.crimson);xe.position.set(.52+fe,1.15,-.22),te.add(xe)}let le=new D(Le(.3,.045,.18,.02,2),t.paperSnow);le.position.set(.52,1.12,-.16),te.add(me,ve,Se,le);let Te=new wt;if(Te.position.set(.52,1.22,-.22),te.add(Te),r.push(Te),he.add(te),p.add(he),_.interactive){u=he;let fe=new mn(16758100,.15,4.6,1.8);fe.position.set(0,T+.72,1.18),p.add(fe),o.push({light:fe,day:0,night:1.8}),a(p,"cottage")}_.parent.add(p)}),{update(_,m,p){if(u&&(u.rotation.x=-_*.98),f&&g&&d){let E=.85+Math.sin(m*14)*.14+Math.cos(m*21)*.08;f.scale.set(1,E,1),g.scale.set(1,.8+E*.25,1),d.intensity=(.9+p*2.1+_*2.4)*E}}}}function np(s,e,t,n,i,o,r,a){let l=new Pe;l.position.set(3.25,.06,2.25);let c=[{x:-.82,z:-.55,rot:.16,red:!0},{x:.72,z:-.62,rot:-.16,red:!1},{x:-.78,z:.65,rot:2.9,red:!1},{x:.8,z:.58,rot:-2.75,red:!0}],h=[];c.forEach((m,p)=>{let E=new Pe;E.position.set(m.x,0,m.z),E.rotation.y=m.rot,r(E,`market-stall-${p}`,"market",["terrain"],.05),ii(E,e,1.56,1,.008,a);let M=new D(Le(1.18,.44,.58,.036,2),e.woodClapboard);M.position.y=.22,M.castShadow=!0,M.receiveShadow=!0;let y=new D(Le(1.26,.065,.66,.025,2),e.kraft);y.position.y=.46;let T=new D(Le(1.1,.52,.05,.014,1),e.woodClapboard);T.position.set(0,.72,-.25),E.add(M,y,T);for(let ee of[.64,.84]){let ie=new D(Le(1.04,.038,.14,.012,1),e.barkDark);ie.position.set(0,ee,-.18),E.add(ie);for(let X=-1;X<=1;X++){let he=ee>.7?new D(new Xe(.044,.044,.1,8),X===0?e.goldFoil:X<0?e.crimson:e.feltGreen):new D(Le(.11,.1,.1,.018,1),X===0?e.crimson:X<0?e.kraft:e.feltGreen);he.position.set(X*.28,ee+.07,-.18),E.add(he)}}let w=Le(.065,.98,.065,.018,2);for(let[ee,ie]of[[-.53,-.24],[.53,-.24],[-.53,.24],[.53,.24]]){let X=new D(w,e.barkDark);X.position.set(ee,.49,ie),E.add(X)}for(let ee of[-.53,.53]){let ie=new D(Le(.05,.05,.54,.012,1),e.barkDark);ie.position.set(ee,.96,0),E.add(ie)}let b=m.red?e.awningTri:e.awningGreen,R=new D(Le(1.36,.08,.58,.032,2),b);R.position.set(0,1.07,.22),R.rotation.x=.42,R.castShadow=!0;let x=new D(Le(1.36,.08,.54,.032,2),b);x.position.set(0,1.07,-.2),x.rotation.x=-.42,x.castShadow=!0;let v=new D(Le(1.38,.068,.085,.024,2),e.paperSnow);v.position.set(0,1.19,.01);let S=new D(Le(.56,.062,.28,.028,2),e.paperSnow);S.position.set(-.34,1.13,-.14),S.rotation.x=-.42,E.add(R,x,v,S);for(let ee=-3;ee<=3;ee++){let ie=new D(new Xe(.09,.09,.038,10),ee%2===0?m.red?e.crimson:e.feltGreen:e.paperSnow);ie.rotation.x=Math.PI*.5,ie.position.set(ee*.18,.91,.46),E.add(ie)}for(let ee of[-.14,.14]){let ie=new D(new it(.028,.14,.028),e.barkDark);ie.position.set(ee,1.22,.04),E.add(ie)}let I=new D(Le(.42,.17,.038,.014,2),e.marketSign);I.position.set(0,1.3,.04),E.add(I);let N=new D(Le(.16,.15,.15,.022,1),e.crimson);N.position.set(-.34,.565,.02);let A=new D(Le(.175,.165,.032,.008,1),e.goldFoil);N.add(A);let k=new D(Le(.15,.13,.15,.02,1),e.goldFoil);k.position.set(-.08,.555,.05);let U=new D(new Xe(.052,.042,.1,8),e.paperSnow);U.position.set(.22,.54,.02);let j=new D(new Xe(.052,.042,.1,8),e.crimson);j.position.set(.38,.54,-.02),E.add(N,k,U,j);let W=new D(Le(1.16,.095,.085,.038,2),e.feltGreen);W.position.set(0,.34,.31);for(let ee of[-.38,-.18,0,.18,.38]){let ie=new D(new Je(.03,6,6),Math.abs(ee)===.18?e.lanternBulb:e.crimson);ie.position.set(ee,.34,.355),E.add(ie)}E.add(W);for(let ee=-2;ee<=2;ee++){let ie=new je({color:16770208,emissive:16757575,emissiveIntensity:.7,roughness:.3});h.push(ie),n.push({mat:ie,day:.22,night:2.3});let X=new D(new Je(.04,6,6),ie);X.position.set(ee*.24,.87,.44),E.add(X)}let V=new Lt(new sn(M.geometry,24),new Tt({color:10373691,transparent:!0,opacity:.65}));V.visible=!1,M.add(V),t.push(V),l.add(E)});let u=[10373691,14262347,4024915,16117739],d=(m,p,E)=>{let M=new Tn([m,p,E]);l.add(new Gn(new $e().setFromPoints(M.getPoints(16)),new Tt({color:7096368})));for(let y=1;y<=5;y++){let T=M.getPoint(y/6),w=new D(new Mt(.068,.14,3),new je({color:u[y%u.length],roughness:.85}));w.position.set(T.x,T.y-.06,T.z),w.rotation.z=Math.PI,l.add(w)}};d(new G(-1.18,1,-.45),new G(-.26,.78,-.3),new G(.58,1,-.7)),d(new G(-.7,1,.82),new G(.24,.78,.56),new G(1.16,1,.54));let f=[];[[-.12,.08,10373691],[.28,.24,4024915],[-1.45,.35,14262347],[.92,-.05,2307142],[.06,-.52,10373691],[-.22,.62,4024915]].forEach(([m,p,E],M)=>{let y=au(e,E,!1);y.root.position.set(m,0,p),y.root.rotation.y=M*1.05,l.add(y.root),f.push(y)});let _=new mn(16758876,0,5.2,1.7);return _.position.set(0,1.32,0),l.add(_),i.push({light:_,day:0,night:2.3}),o(l,"market"),s.add(l),{woodPoles:[],update(m,p,E){f.forEach((M,y)=>{let T=E?.16:.04,w=E?9.5:2.1;M.root.rotation.z=Math.sin(m*w+y*1.4)*T,M.root.position.y=E?Math.abs(Math.sin(m*8+y))*.09:0}),E?h.forEach((M,y)=>{M.emissiveIntensity=1.6+Math.sin(m*16+y*.8)*1.1}):h.forEach(M=>{M.emissiveIntensity=Ae(.25,2.3,p)})}}}function ip(s,e,t,n,i,o){let r=new Pe;r.position.set(-4.15,.12,-4.08),r.scale.setScalar(.65),i(r,"carousel","carousel",["terrain"],.08),ii(r,e,3,3,.008,o);let a=new D(new Xe(1.26,1.34,.18,8),e.woodClapboard);a.position.y=.09,a.castShadow=!0,a.receiveShadow=!0;let l=new D(new Xe(1.16,1.2,.12,8),e.goldFoil);l.position.y=.22,r.add(a,l);let c=new Pe;c.position.y=.28,r.add(c);let h=new D(new Xe(.14,.18,1.56,8),e.goldFoil);h.position.y=.78,c.add(h);let u=new D(new Xe(1.27,1.27,.28,8,1,!0),e.carouselFrieze);u.position.y=1.46,c.add(u);let d=new D(new qt(1.29,.042,8,8),e.goldFoil);d.rotation.x=Math.PI*.5,d.rotation.z=Math.PI/8,d.position.y=1.6;let f=d.clone();f.position.y=1.32,c.add(d,f);let g=new D(new Mt(1.36,.82,8),e.awningTri);g.position.y=2.02,g.castShadow=!0,c.add(g);let _=new D(new Je(.13,10,10),e.goldFoil);_.position.y=2.48;let m=new D(new Mt(.055,.18,8),e.goldFoil);m.position.y=2.62,c.add(_,m);let p=new Lt(new sn(g.geometry,20),new Tt({color:10373691,transparent:!0,opacity:.65}));p.visible=!1,g.add(p),t.push(p);let E=[];for(let y=0;y<16;y++){let T=y/16*Math.PI*2,w=new je({color:16773058,emissive:16758860,emissiveIntensity:.85});E.push(w);let b=new D(new Je(.048,6,6),w);b.position.set(Math.cos(T)*1.29,1.32,Math.sin(T)*1.29);let R=new D(new Je(.04,6,6),w);R.position.set(Math.cos(T)*1.2,.01,Math.sin(T)*1.2),c.add(b,R)}let M=[];for(let y=0;y<6;y++){let T=y/6*Math.PI*2,w=.82,b=new D(new Xe(.022,.022,1.36,6),e.brass);b.position.set(Math.cos(T)*w,.68,Math.sin(T)*w),c.add(b);let R=new Pe,x=y%2===0?e.paperSnow:e.kraft,v=new D(Le(.15,.17,.38,.06,2),x),S=new D(Le(.12,.22,.13,.045,2),x);S.position.set(0,.14,.14),S.rotation.x=.35;let I=new D(Le(.11,.12,.19,.045,2),x);I.position.set(0,.23,.23),I.rotation.x=.2;let N=new D(Le(.05,.16,.06,.02,2),e.goldFoil);N.position.set(0,.19,.09);let A=new D(Le(.05,.14,.05,.02,2),e.goldFoil);A.position.set(0,.02,-.2),A.rotation.x=.4;let k=new D(Le(.175,.072,.175,.03,2),y%2===0?e.crimson:e.feltGreen);k.position.y=.1;let U=Le(.045,.18,.048,.018,2);for(let[j,W,V]of[[-.04,.12,-.45],[.04,.12,-.25],[-.04,-.12,.45],[.04,-.12,.25]]){let ee=new D(U,x);ee.position.set(j,-.12,W),ee.rotation.x=V,R.add(ee)}R.add(v,S,I,N,A,k),R.position.set(Math.cos(T)*w,.44,Math.sin(T)*w),R.rotation.y=-T,c.add(R),M.push({group:R,phase:y*1.05})}return n(r,"carousel"),s.add(r),{update(y,T,w,b){c.rotation.y=y,M.forEach(R=>{R.group.position.y=.44+Math.sin(y*2.5+R.phase)*.16}),E.forEach((R,x)=>{let v=b?(Math.sin(T*18+x*.9)*.5+.5)*2.2:0;R.emissiveIntensity=Ae(.32,2.2,w)+v})}}}function sp(s,e,t,n,i,o){let r=new Pe;r.position.set(6.55,.02,-3.95),r.rotation.y=-.65,r.scale.setScalar(.76),i(r,"windmill","windmill",["terrain"],.08),ii(r,e,1.85,1.85,.008,o);let a=new D(new Xe(.62,.72,.24,8),e.stonePlinth);a.position.y=.12;let l=new D(new Xe(.36,.58,1.85,8),e.woodClapboard);l.position.y=1.12,l.castShadow=!0,l.receiveShadow=!0;for(let T=0;T<8;T++){let w=T/8*Math.PI*2+Math.PI/8,b=new D(new it(.045,1.86,.045),e.barkDark);b.position.set(Math.cos(w)*.47,1.12,Math.sin(w)*.47),b.rotation.y=-w,b.rotation.z=Math.cos(w)*.115,b.rotation.x=-Math.sin(w)*.115,r.add(b)}let c=new D(new Mt(.46,.62,8),e.shingleRoof);c.position.y=2.34,c.castShadow=!0;let h=new D(new Je(.06,8,8),e.brass);h.position.y=2.66;let u=new D(new gt(.24,.28),e.windowGlow);u.position.set(0,1.48,.43);let d=new D(Le(.28,.32,.03,.01,1),e.barkDark);d.position.set(0,1.48,.41);let f=new D(Le(.32,.5,.055,.024,2),e.barkDark);f.position.set(0,.46,.55);let g=new D(Le(.24,.42,.06,.02,2),e.woodClapboard);g.position.set(0,.43,.56);let _=new D(new Je(.024,6,6),e.goldFoil);_.position.set(.07,.41,.6),r.add(a,l,c,h,d,u,f,g,_);let m=new D(new Xe(.62,.6,.055,8),e.barkDark);m.position.y=1.04;let p=new D(new qt(.58,.022,6,8),e.barkDark);p.rotation.x=Math.PI*.5,p.rotation.z=Math.PI/8,p.position.y=1.24,r.add(m,p);for(let T=0;T<8;T++){let w=T/8*Math.PI*2+Math.PI/8,b=new D(new Xe(.018,.018,.22,6),e.barkDark);b.position.set(Math.cos(w)*.57,1.14,Math.sin(w)*.57);let R=new D(Le(.04,.14,.12,.01,1),e.barkDark);R.position.set(Math.cos(w)*.5,.96,Math.sin(w)*.5),R.rotation.y=-w+Math.PI*.5,R.rotation.x=.45,r.add(b,R)}let E=new Lt(new sn(l.geometry,24),new Tt({color:10373691,transparent:!0,opacity:.6}));E.visible=!1,l.add(E),t.push(E);let M=new Pe;M.position.set(0,1.84,.62);let y=new D(new Xe(.088,.088,.36,10),e.barkDark);y.rotation.x=Math.PI*.5,y.position.z=-.11,M.add(y);for(let T=0;T<4;T++){let w=new Pe;w.rotation.z=T*Math.PI/2;let b=new D(new it(.055,1.04,.036),e.barkDark);b.position.y=.55;let R=new D(new it(.022,.78,.024),e.barkDark);R.position.set(.27,.62,.015);let x=new D(new it(.016,.78,.02),e.woodClapboard);x.position.set(.14,.62,.015),w.add(b,R,x);for(let S=0;S<6;S++){let I=new D(new it(.26,.018,.024),e.barkDark);I.position.set(.145,.25+S*.145,.018),w.add(I)}let v=new D(new gt(.24,.76),new je({color:16117739,roughness:.9,side:ct,transparent:!0,opacity:.42}));v.position.set(.145,.62,.008),w.add(v),M.add(w)}return r.add(M),n(r,"carousel"),s.add(r),{root:r,update(T){M.rotation.z=-T}}}function op(s,e,t,n,i,o,r,a,l,c,h,u){let d=new Pe;d.position.set(0,0,-.35),h(d,"plaza-left","plaza",["terrain","tree-center"],.06);let f=new Pe;f.position.set(0,0,-.35),h(f,"plaza-right","plaza",["terrain","tree-center"],.06);let g=new D(new Xe(1.7,1.8,.12,18,1,!1,Math.PI,Math.PI),n.plazaTile);g.position.y=.06,g.receiveShadow=!0;let _=new D(new Xe(1.16,1.24,.15,18,1,!1,Math.PI,Math.PI),n.paperSnow);_.position.y=.075,_.receiveShadow=!0,d.add(g,_);let m=new D(new Xe(1.7,1.8,.12,18,1,!1,0,Math.PI),n.plazaTile);m.position.y=.06,m.receiveShadow=!0;let p=new D(new Xe(1.16,1.24,.15,18,1,!1,0,Math.PI),n.paperSnow);p.position.y=.075,p.receiveShadow=!0,f.add(m,p);for(let le of[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75]){let Te=Math.cos(le)*1.76,fe=Math.sin(le)*1.76,xe=new D(Le(.46,.065,.16,.016,1),n.stonePlinth);xe.position.set(Te,.035,fe),xe.rotation.y=-le+Math.PI*.5,(Te<0?d:f).add(xe)}for(let le of[-1,1]){let Te=le<0?d:f,fe=Dr(n);fe.position.set(le*1.42,.12,.42),fe.rotation.y=le>0?-Math.PI*.6:Math.PI*.6,Te.add(fe);let xe=vl(n,r,l);xe.position.set(le*1.38,.12,-.78),Te.add(xe)}let E=[n.crimson,n.goldFoil,n.feltGreen,n.kraft,n.twilightBlue];for(let le=0;le<12;le++){let Te=le/12*Math.PI*2+.18,fe=Math.cos(Te)*(.78+le%2*.18),xe=Math.sin(Te)*(.78+le%2*.18),De=Math.abs(fe)<.22?fe>=0?.26:-.26:fe,Y=.22+le%3*.05,Ie=.18+(le+1)%3*.07,Be=new D(Le(Y,Ie,Y,.028,2),E[le%E.length]);Be.position.set(De,Ie*.5+.14,xe),Be.rotation.y=Te*.65,Be.castShadow=!0;let Fe=new D(Le(Y+.02,Ie+.02,.04,.01,1),n.goldFoil),ke=new D(Le(.04,Ie+.02,Y+.02,.01,1),n.goldFoil),Ue=new D(new qt(.04,.014,6,10),n.goldFoil);Ue.position.set(-.036,Ie*.5+.028,0);let Me=Ue.clone();Me.position.x=.036,Be.add(Fe,ke,Ue,Me),(De<0?d:f).add(Be)}e.add(d),t.add(f);let M=new Pe;M.position.set(0,.16,-.35),h(M,"tree-center","tree",["plaza","terrain"],.1);let y=new Pe;M.add(y);let T=new D(new Xe(.24,.36,.68,10),n.barkDark);T.position.y=.34,T.castShadow=!0,y.add(T);let w=n.feltGreen.clone(),b=n.feltGreenLight.clone(),R=w.color.clone(),x=b.color.clone(),v=[{r:1.48,h:.96,y:1.02,mat:w},{r:1.3,h:.9,y:1.54,mat:b},{r:1.12,h:.85,y:2.04,mat:w},{r:.94,h:.8,y:2.52,mat:b},{r:.76,h:.74,y:2.98,mat:w},{r:.58,h:.68,y:3.4,mat:b},{r:.39,h:.6,y:3.78,mat:w}],S=[],I=n.paperSnow.clone();v.forEach((le,Te)=>{let fe=ms(le.r,le.h,14,.74),xe=new D(fe,le.mat);xe.position.y=le.y,xe.rotation.y=Te*.22,xe.castShadow=!0,xe.receiveShadow=!0,y.add(xe);let De=new D(ms(le.r+.032,.155,14,.77),I);De.position.y=le.y-le.h*.45,De.rotation.y=Te*.22,y.add(De),(Te===1||Te===2)&&S.push(xe,De);let Y=new Lt(new sn(fe,16),new Tt({color:10373691,transparent:!0,opacity:.7}));Y.visible=!1,xe.add(Y),o.push(Y)});let N=.96,A=2.08,k=[],U=220,j=new Je(.033,7,7),W=new Hn(j,n.goldFoil,U),V=new wt;for(let le=0;le<U;le++){let Te=le/(U-1),fe=Te*Math.PI*13,xe=.68+Te*3.16+Math.sin(fe*3.2)*.05,De=Ae(1.48,.28,Te)+.048,Y=Math.cos(fe)*De,Ie=Math.sin(fe)*De,Be=Ae(1.12,.72,Te);V.position.set(Y,xe,Ie),V.scale.setScalar(Be),V.updateMatrix(),W.setMatrixAt(le,V.matrix),xe>=N&&xe<=A&&k.push({inst:W,index:le,x:Y,y:xe,z:Ie,baseScale:Be})}W.instanceMatrix.needsUpdate=!0,y.add(W);let ee=[16766574,16774088,16760402,16743778],ie=ee.map((le,Te)=>{let fe=new je({color:le,emissive:le,emissiveIntensity:1.05,roughness:.18});return a.push({mat:fe,phase:Te*1.4}),fe}),X=new Je(.048,7,6),he=[[],[],[],[]],te=[];for(let le=0;le<108;le++){let Te=le/107,fe=le%2===0?0:Math.PI,xe=Te*Math.PI*13.5+fe+.35,De=.66+Te*3.22+Math.sin(Te*Math.PI*14)*.04,Y=Ae(1.48,.25,Te)+.036,Ie=le%ee.length,Be=Math.cos(xe)*Y,Fe=Math.sin(xe)*Y;if(he[Ie].push([Be,De,Fe]),le%5===0){let ke=new $t({map:i,color:ee[Ie],transparent:!0,opacity:.26,blending:ut,depthWrite:!1}),Ue=new Zt(ke);Ue.scale.set(.38,.38,1),Ue.position.set(Be,De,Fe),u(Ue),y.add(Ue),te.push({mat:ke,phase:le*.48,inWaist:De>=N&&De<=A})}}he.forEach((le,Te)=>{let fe=new Hn(X,ie[Te],le.length);le.forEach(([xe,De,Y],Ie)=>{V.position.set(xe,De,Y),V.scale.setScalar(1),V.updateMatrix(),fe.setMatrixAt(Ie,V.matrix),De>=N&&De<=A&&k.push({inst:fe,index:Ie,x:xe,y:De,z:Y,baseScale:1})}),fe.instanceMatrix.needsUpdate=!0,y.add(fe)});let ue=new Je(.092,9,8),C=new Xe(.03,.03,.036,6),P=new je({color:15135487,roughness:.22,metalness:.35}),F=new Hn(ue,n.crimson,12),q=new Hn(ue,n.goldFoil,12),se=new Hn(ue,P,6),ye=new Hn(C,n.brass,30),ne=0,de=0,L=0;for(let le=0;le<30;le++){let Te=(le+.35)/30,fe=le*2.39996,xe=.78+Te*2.86,De=Ae(1.42,.38,Te),Y=Math.cos(fe)*De,Ie=Math.sin(fe)*De,Be=le%5,Fe,ke;Be===0||Be===2?(Fe=F,ke=ne++):Be===1||Be===3?(Fe=q,ke=de++):(Fe=se,ke=L++);let Ue=Ae(1.06,.78,Te);V.position.set(Y,xe,Ie),V.scale.setScalar(Ue),V.updateMatrix(),Fe.setMatrixAt(ke,V.matrix),V.position.set(Y,xe+.095*Ue,Ie),V.updateMatrix(),ye.setMatrixAt(le,V.matrix),xe>=N&&xe<=A&&(k.push({inst:Fe,index:ke,x:Y,y:xe,z:Ie,baseScale:Ue}),k.push({inst:ye,index:le,x:Y,y:xe+.095*Ue,z:Ie,baseScale:Ue}))}F.instanceMatrix.needsUpdate=!0,q.instanceMatrix.needsUpdate=!0,se.instanceMatrix.needsUpdate=!0,ye.instanceMatrix.needsUpdate=!0,y.add(F,q,se,ye);let ae=new D(new Mt(.26,.28,10),n.paperSnow);ae.position.y=4.02;let Q=new D(ep(.42,.18,.13),n.goldFoil),Z=new D(ep(.28,.11,.18),n.goldFoil);Z.rotation.z=Math.PI/5;let pe=new Pe;pe.position.y=4.38,pe.add(Q,Z),y.add(ae,pe);let we=new mn(16764782,.25,9,1.45);we.position.set(0,4.3,0),M.add(we),l.push({light:we,day:.25,night:3.4,zodMult:.56});let Ce=new mn(16758876,.15,7.6,1.5);Ce.position.set(0,2.2,1.4),M.add(Ce),l.push({light:Ce,day:.08,night:2.5,zodMult:.26}),c(M,"tree"),c(d,"tree"),c(f,"tree"),s.add(M);let z=0,B=1,me=-1,ve=new Set;return{treeWrap:M,treeSpinGroup:y,starGroup:pe,topSnowCap:ae,waistTier:S,treeTrimMat:I,treeGreenDarkMat:w,treeGreenLightMat:b,baseGreenDarkColor:R,baseGreenLightColor:x,leftPlazaGroup:d,rightPlazaGroup:f,setWaistClearance:le=>{let Te=Math.max(0,Math.min(1,le));if(!(Math.abs(Te-me)<.002)){me=Te,B=Math.max(0,Math.min(1,1-Te*1.25)),ve.clear();for(let fe of k)V.position.set(fe.x,fe.y,fe.z),V.scale.setScalar(fe.baseScale*B),V.updateMatrix(),fe.inst.setMatrixAt(fe.index,V.matrix),ve.add(fe.inst);ve.forEach(fe=>{fe.instanceMatrix.needsUpdate=!0})}},update(le,Te,fe,xe,De){z+=le*(.04+xe*.85),y.rotation.y=De?z:Math.sin(Te*.3)*.04,pe.rotation.y=Te*(De?2.8:.72),a.forEach(({mat:Y,phase:Ie})=>{let Be=Math.sin(Te*(De?9:3.2)+Ie)*.5+.5;Y.emissiveIntensity=Ae(.35,2.3,fe)+Be*(De?1.8:.65)}),te.forEach(({mat:Y,phase:Ie,inWaist:Be})=>{let Fe=Math.sin(Te*(De?9:3.2)+Ie)*.5+.5,ke=Ae(.06,.55,fe)*(.65+.45*Fe)+(De?.25:0);Y.opacity=Be?ke*B:ke})}}}function rp(s,e,t,n,i,o,r,a,l,c,h){let u=new Pe;u.scale.setScalar(1.22),l(u,"train-engine","train",["terrain","plaza","pond-base"],.04);let d=new D(Le(.48,.13,1.12,.032,2),n.metalDark);d.position.y=.2,d.castShadow=!0;for(let P of[-.26,.26]){let F=new D(new Xe(.075,.075,.26,10),n.brass);F.rotation.x=Math.PI*.5,F.position.set(P,.18,.36),u.add(F)}u.add(d);let f=new D(new Xe(.21,.21,.66,16),n.crimson);f.rotation.x=Math.PI*.5,f.position.set(0,.44,.2),f.castShadow=!0;let g=new D(new Xe(.215,.215,.18,16),n.feltGreen);g.rotation.x=Math.PI*.5,g.position.set(0,.44,.49);let _=new D(new qt(.068,.014,6,12),n.brass);_.position.set(0,.44,.585);let m=new D(new Xe(.032,.032,.03,8),n.goldFoil);m.rotation.x=Math.PI*.5,m.position.set(0,.44,.59),u.add(f,g,_,m);for(let P of[-.06,.1,.28,.44]){let F=new D(new qt(.215,.016,6,16),n.brass);F.position.set(0,.44,P),u.add(F)}for(let P of[-.23,.23]){let F=new D(new Xe(.012,.012,.58,6),n.brass);F.rotation.x=Math.PI*.5,F.position.set(P,.5,.2),u.add(F)}let p=new D(new Je(.098,10,10),n.goldFoil);p.scale.set(1,1.15,1),p.position.set(0,.65,.06);let E=new D(new Je(.082,10,10),n.brass);E.position.set(0,.63,.26);let M=new D(new Xe(.018,.018,.12,6),n.goldFoil);M.position.set(.08,.68,-.02),u.add(p,E,M);let y=new D(Le(.5,.54,.42,.05,2),n.coachSideRed);y.position.set(0,.54,-.3),y.castShadow=!0;let T=new D(Le(.58,.075,.52,.032,2),n.goldFoil);T.position.set(0,.83,-.3);for(let P of[-.255,.255]){let F=new D(new gt(.22,.2),n.windowGlow);F.position.set(P,.58,-.3),F.rotation.y=P>0?Math.PI*.5:-Math.PI*.5,u.add(F)}u.add(y,T);let w=new D(new Xe(.115,.06,.36,12),n.feltGreen);w.position.set(0,.74,.43);let b=new D(new qt(.115,.02,6,12),n.brass);b.rotation.x=Math.PI*.5,b.position.set(0,.91,.43),u.add(w,b);let R=new wt;R.position.set(0,.96,.43),u.add(R);let x=new D(Le(.08,.08,.1,.015,1),n.brass);x.position.set(0,.62,.58);let v=new D(Le(.12,.12,.11,.025,2),n.goldFoil);v.position.set(0,.66,.58);let S=new D(new Je(.058,10,10),n.lanternBulb);S.position.set(0,.66,.635);let I=new mn(16765562,.2,4.2,1.8);I.position.set(0,.56,1);let N=new D(new Mt(.55,1.85,16,1,!0),n.headlampBeam);N.rotation.x=-Math.PI*.5,N.position.set(0,.46,1.48),c(N),u.add(x,v,S,I,N),r.push({light:I,day:0,night:2.5});let A=new D(Le(.46,.04,.05,.01,1),n.crimson);A.position.set(0,.18,.57),u.add(A);for(let P=-3;P<=3;P++){let F=new D(new it(.026,.22,.028),n.crimson);F.position.set(P*.064,.11,.64-Math.abs(P)*.018),F.rotation.x=-.52,F.rotation.y=P*.12,u.add(F)}let k=[],U=[],j=(P,F)=>{let q=new Pe,se=new D(new qt(P,.022,6,16),n.goldFoil);se.rotation.y=Math.PI*.5;let ye=new D(new Xe(P*.34,P*.34,F,10),n.crimson);ye.rotation.z=Math.PI*.5,q.add(se,ye);for(let ne=0;ne<6;ne++){let de=new D(new it(F*.65,P*1.85,.016),n.goldFoil);de.rotation.x=ne/6*Math.PI,q.add(de)}return q};for(let P of[-.27,.27]){for(let q of[-.32,.04,.36]){let se=j(.122,.048);se.position.set(P,.14,q),u.add(se),k.push(se)}let F=new D(Le(.028,.038,.72,.008,1),n.paperSnow);F.position.set(P+(P>0?.035:-.035),.14,.02),u.add(F),U.push(F)}let W=new Lt(new sn(y.geometry,24),new Tt({color:10373691,transparent:!0,opacity:.7}));W.visible=!1,y.add(W),i.push(W),a(u,"train");let V=new Pe;V.scale.setScalar(1.22),l(V,"train-tender","train",["terrain","plaza","pond-base"],.04);let ee=new D(Le(.46,.12,.66,.032,2),n.metalDark);ee.position.y=.18;let ie=new D(Le(.48,.34,.62,.048,2),n.coachSideGreen);ie.position.y=.38,ie.castShadow=!0;let X=new D(Le(.51,.038,.65,.014,1),n.goldFoil);X.position.y=.55;for(let P=0;P<8;P++){let F=new D(new wi(.082,0),n.coal);F.scale.set(1.12,.68,1.08),F.position.set((P%4-1.5)*.08,.54+P%2*.028,(Math.floor(P/4)-.5)*.18),V.add(F)}for(let P of[-.18,.18])for(let F of[-.25,.25]){let q=j(.095,.04);q.position.set(F,.12,P),V.add(q)}V.add(ee,ie,X),a(V,"train");let he=[0,1].map(P=>{let F=new Pe;F.scale.setScalar(1.22),l(F,`train-car-${P}`,"train",["terrain","plaza","pond-base"],.04);let q=new D(Le(.46,.12,.96,.032,2),n.metalDark);q.position.y=.18;let se=new D(Le(.48,.44,.92,.048,2),P===0?n.coachSideRed:n.coachSideGreen);se.position.y=.46,se.castShadow=!0;let ye=new D(Le(.54,.072,.98,.032,2),n.paperSnow);ye.position.y=.7;let ne=new D(Le(.28,.1,.74,.036,2),n.goldFoil);ne.position.y=.76;for(let de of[-.22,.22]){let L=new D(new Xe(.038,.038,.06,8),n.brass);L.position.set(0,.83,de),F.add(L)}for(let de of[-.47,.47]){let L=new D(new it(.38,.022,.022),n.brass);L.position.set(0,.34,de),F.add(L);for(let ae of[-.18,.18]){let Q=new D(new it(.02,.14,.02),n.brass);Q.position.set(ae,.28,de),F.add(Q)}}for(let de of[-.3,-.1,.1,.3])for(let L of[-.244,.244]){let ae=new D(Le(.018,.22,.165,.008,1),n.goldFoil);ae.position.set(L,.48,de);let Q=new D(new gt(.135,.175),n.windowGlow);Q.position.set(L+(L>0?.011:-.011),.48,de),Q.rotation.y=L>0?Math.PI*.5:-Math.PI*.5,F.add(ae,Q)}for(let de of[-.28,.28])for(let L of[-.25,.25]){let ae=j(.095,.04);ae.position.set(L,.12,de),F.add(ae)}return F.add(q,se,ye,ne),a(F,"train"),F}),te=[{obj:u,offset:0},{obj:V,offset:.96},{obj:he[0],offset:2.02},{obj:he[1],offset:3.3}];te.forEach(P=>t.add(P.obj));let ue=new G,C=o.getLength();return{chimneyAnchor:R,currentPos:ue,update(P,F,q,se,ye,ne,de=0){n.headlampBeam.opacity=se?Ae(0,.2,de):0,te.forEach((ae,Q)=>{let Z=((P-ae.offset/C)%1+1)%1,pe=o.getPointAt(Z),we=o.getTangentAt(Z),Ce=se?ne>.05?pe.x<0?e:t:s:pe.x<0?e:t;ae.obj.parent!==Ce&&Ce.add(ae.obj);let z=!se&&Math.abs(pe.x)<.98;ae.obj.visible=ye>35&&!z;let B=Ce===s?pe.y+.02+ne*h[4].offsetY:pe.y+.02;ae.obj.position.set(pe.x,B,pe.z),ae.obj.rotation.set(0,Math.atan2(we.x,we.z),0),Q===0&&ue.set(pe.x,B,pe.z)});let L=F*5.2*q;k.forEach(ae=>ae.rotation.x=L),U.forEach(ae=>{ae.position.y=.14+Math.sin(L)*.045,ae.position.z=.02+Math.cos(L)*.05})}}}function dn(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new $e,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in o){let u=ap(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<r[h].length;++_)f.push(r[h][_][d]);let g=ap(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ap(s){let e,t,n,i=-1,o=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new et(r,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else r.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function lu(s,e){if(e===Pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Cr||e===cl){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Cr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=s.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ji=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Cu(t)})}load(e,t,n,i){let o=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=fs.extractUrlBase(e);r=fs.resolveURL(c,this.path)}else r=fs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new Ao(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let o,r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===dp){try{r[bt.KHR_BINARY_GLTF]=new Pu(e)}catch(u){i&&i(u);return}o=JSON.parse(r[bt.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ku(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,r[u.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){let u=o.extensionsUsed[h],d=o.extensionsRequired||[];switch(u){case bt.KHR_MATERIALS_UNLIT:r[u]=new fu;break;case bt.KHR_DRACO_MESH_COMPRESSION:r[u]=new Iu(o,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:r[u]=new Du;break;case bt.KHR_MESH_QUANTIZATION:r[u]=new Lu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,o){n.parse(e,t,i,o)})}};function wx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},du=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],c,h=new ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],yn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new mn(h),c.distance=u;break;case"spot":c=new Po(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},fu=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return at}extendParams(e,t,n){let i=[];e.color=new ce(1,1,1),e.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],yn),e.opacity=r[3]}o.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",o.baseColorTexture,vt))}return Promise.all(i)}},pu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}},mu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(a,a)}return Promise.all(o)}},gu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=i.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}},yu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}},_u=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[];t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){let a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,vt)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}},vu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(o)}},xu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(a[0],a[1],a[2],yn),Promise.all(o)}},Eu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=i.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));let a=r.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(a[0],a[1],a[2],yn),r.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,vt)),Promise.all(o)}},wu=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(o)}},bu=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let o=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}},Tu=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let o=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}},Su=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=i.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ru=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;let r=o.extensions[t],a=i.images[r.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Au=class{constructor(e){this.name=bt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Cu=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==si.TRIANGLES&&c.mode!==si.TRIANGLE_STRIP&&c.mode!==si.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],l={};for(let c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new rt,m=new G,p=new nn,E=new G(1,1,1),M=new Hn(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&E.fromBufferAttribute(l.SCALE,y),M.setMatrixAt(y,_.compose(m,p,E));for(let y in l)if(y==="_COLOR_0"){let T=l[y];M.instanceColor=new Ds(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);wt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},dp="glTF",Lr=12,lp={JSON:1313821514,BIN:5130562},Pu=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==dp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Lr,o=new DataView(e,Lr),r=0;for(;r<i;){let a=o.getUint32(r,!0);r+=4;let l=o.getUint32(r,!0);if(r+=4,l===lp.JSON){let c=new Uint8Array(e,Lr+r,a);this.content=n.decode(c)}else if(l===lp.BIN){let c=Lr+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Iu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(let h in r){let u=Nu[h]||h.toLowerCase();a[u]=r[h]}for(let h in e.attributes){let u=Nu[h]||h.toLowerCase();if(r[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Bo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,yn,d)})})}},Du=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Lu=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},xl=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,E=1-m,M=p-d+u;for(let y=0;y!==a;y++){let T=r[_+y+a],w=r[_+y+l]*h,b=r[g+y+a],R=r[g+y]*h;o[y]=E*T+M*w+m*b+p*R}return o}},bx=new nn,Hu=class extends xl{interpolate_(e,t,n,i){let o=super.interpolate_(e,t,n,i);return bx.fromArray(o).normalize().toArray(o),o}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cp={9728:wn,9729:jt,9984:zh,9985:rr,9986:ao,9987:pi},hp={33071:fi,33648:fr,10497:Fn},cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tx={CUBICSPLINE:void 0,LINEAR:Mo,STEP:Eo},hu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new je({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),s.DefaultMaterial}function Os(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rx(s,e,t){let n=!1,i=!1,o=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(o=!0),n&&i&&o)break}if(!n&&!i&&!o)return Promise.resolve(s);let r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;r.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(o){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),o&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ax(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Cx(s){let e,t=s.extensions&&s.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uu(t.attributes):e=s.indices+":"+uu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+uu(s.targets[n]);return e}function uu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Bu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Px(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ix=new rt,ku=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,o=!1,r=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||o&&r<98?this.textureLoader=new nl(this.options.manager):this.textureLoader=new sl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Os(o,a,i),Yi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,o=t.length;i<o;i++){let r=t[i].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let i=0,o=e.length;i<o;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),o=(r,a)=>{let l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(let[c,h]of r.children.entries())o(h,a.children[c])};return o(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let o=e(t[i]);o&&n.push(o)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(o,r){n.load(fs.resolveURL(t.uri,i.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=cu[i.type],a=Bo[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new et(c,r,l))}let o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(r){let a=r[0],l=cu[i.type],c=Bo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=t.cache.get(E);M||(_=new c(a,p*f,i.count*f/h),M=new So(_,f/h),t.cache.add(E,M)),m=new Is(M,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new et(_,l,g);if(i.sparse!==void 0){let p=cu.SCALAR,E=Bo[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,T=new E(r[1],M,i.sparse.count*p),w=new c(r[2],y,i.sparse.count*l);a!==null&&(m=new et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,R=T.length;b<R;b++){let x=T[b];if(m.setX(x,w[b*l]),l>=2&&m.setY(x,w[b*l+1]),l>=3&&m.setZ(x,w[b*l+2]),l>=4&&m.setW(x,w[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o],a=this.textureLoader;if(r.uri){let l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){let i=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(o.samplers||{})[r.sampler]||{};return h.magFilter=cp[d.magFilter]||jt,h.minFilter=cp[d.minFilter]||pi,h.wrapS=hp[d.wrapS]||Fn,h.wrapT=hp[d.wrapT]||Fn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wn&&h.minFilter!==jt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let r=i.images[e],a=self.URL||self.webkitURL,l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new pn(_);m.needsUpdate=!0,d(m)}),t.load(fs.resolveURL(u,o.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Yi(u,r),u.userData.mimeType=r.mimeType||Px(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[bt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=o.associations.get(r);r=o.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new kt,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Tt,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||o||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return je}loadMaterial(e){let t=this,n=this.json,i=this.extensions,o=n.materials[e],r,a={},l=o.extensions||{},c=[];if(l[bt.KHR_MATERIALS_UNLIT]){let u=i[bt.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(a,o,t))}else{let u=o.pbrMetallicRoughness||{};if(a.color=new ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],yn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=ct);let h=o.alphaMode||hu.OPAQUE;if(h===hu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===hu.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==at&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new He(1,1),o.normalTexture.scale!==void 0)){let u=o.normalTexture.scale;a.normalScale.set(u,u)}if(o.occlusionTexture!==void 0&&r!==at&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==at){let u=o.emissiveFactor;a.emissive=new ce().setRGB(u[0],u[1],u[2],yn)}return o.emissiveTexture!==void 0&&r!==at&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,vt)),Promise.all(c).then(function(){let u=new r(a);return o.name&&(u.name=o.name),Yi(u,o),t.associations.set(u,{materials:e}),o.extensions&&Os(i,u,o),u})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function o(a){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return up(l,a,t)})}let r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Cx(c),u=i[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?d=o(c):d=up(new $e,c,t),i[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){let h=r[l].material===void 0?Sx(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=r[f],p,E=c[f];if(m.mode===si.TRIANGLES||m.mode===si.TRIANGLE_STRIP||m.mode===si.TRIANGLE_FAN||m.mode===void 0)p=o.isSkinnedMesh===!0?new Oa(_,E):new D(_,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===si.TRIANGLE_STRIP?p.geometry=lu(p.geometry,cl):m.mode===si.TRIANGLE_FAN&&(p.geometry=lu(p.geometry,Cr));else if(m.mode===si.LINES)p=new Lt(_,E);else if(m.mode===si.LINE_STRIP)p=new Gn(_,E);else if(m.mode===si.LINE_LOOP)p=new Ga(_,E);else if(m.mode===si.POINTS)p=new Rt(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ax(p,o),p.name=t.createUniqueName(o.name||"mesh_"+e),Yi(p,o),m.extensions&&Os(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return o.extensions&&Os(i,u[0],o),u[0];let d=new Pe;o.extensions&&Os(i,d,o),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(ks.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new as(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,o=t.joints.length;i<o;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let o=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u){a.push(u);let d=new rt;o!==null&&d.fromArray(o.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ua(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],o=i.name?i.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,E=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(r.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",E)),c.push(g),h.push(_))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let E=0,M=d.length;E<M;E++){let y=d[E],T=f[E],w=g[E],b=_[E],R=m[E];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let x=n._createAnimationTracks(y,T,w,b,R);if(x)for(let v=0;v<x.length;v++)p.push(x[v])}return new el(o,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(o){let r=n._getNodeRef(n.meshCache,i.mesh,o);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ix)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=t.nodes[e],r=o.name?i.createUniqueName(o.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(i.getDependency("camera",o.camera).then(function(c){return i._getNodeRef(i.cameraCache,o.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new _r:c.length>1?h=new Pe:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(o.name&&(h.userData.name=o.name,h.name=r),Yi(h,o),o.extensions&&Os(n,h,o),o.matrix!==void 0){let u=new rt;u.fromArray(o.matrix),h.applyMatrix4(u)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,o=new Pe;n.name&&(o.name=i.createUniqueName(n.name)),Yi(o,n),n.extensions&&Os(t,o,n);let r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)o.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Ln||d instanceof pn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(o),o})}_createAnimationTracks(e,t,n,i,o){let r=[],a=e.name?e.name:e.uuid,l=[];gs[o.path]===gs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(gs[o.path]){case gs.weights:c=zi;break;case gs.rotation:c=Gi;break;case gs.position:case gs.scale:c=Vi;break;default:switch(n.itemSize){case 1:c=zi;break;case 2:case 3:default:c=Vi;break}break}let h=i.interpolation!==void 0?Tx[i.interpolation]:Mo,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+gs[o.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bu(t.constructor),i=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)i[o]=t[o]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Gi?Hu:xl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Dx(s,e,t){let n=e.attributes,i=new Pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),a.normalized){let h=Bu(Bo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let a=new G,l=new G;for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Bu(Bo[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let r=new zn;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function up(s,e,t){let n=e.attributes,i=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){s.setAttribute(a,l)})}for(let r in n){let a=Nu[r]||r.toLowerCase();a in s.attributes||i.push(o(n[r],a))}if(e.indices!==void 0&&!s.index){let r=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(r)}return Et.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),Yi(s,e),Dx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Rx(s,e.targets,t):s})}var Lx={tree:"hero_tree.glb",props:"hero_props.glb",cottage:"hero_cottage.glb",train:"hero_train.glb",market:"hero_market.glb",pond:"hero_pond.glb",carouselWindmill:"hero_carousel_windmill.glb"},Hx={treeClockwork:"sp_tree_clockwork.glb",train:"sp_train.glb",bridgeGears:"sp_bridge_gears.glb",cottageKit:"sp_cottage_kit.glb",carouselWindmill:"sp_carousel_windmill.glb",aerialFleet:"sp_aerial_fleet.glb"},Nx={treeCelestial:"zod_tree_celestial.glb",train:"zod_train.glb",cottageKit:"zod_cottage_kit.glb",carouselWindmill:"zod_carousel_windmill.glb"},Bx={treeCandy:"cnd_tree_candy.glb",train:"cnd_train.glb",cottageKit:"cnd_cottage_kit.glb",carouselWindmill:"cnd_carousel_windmill.glb"},kx={treeInkwinter:"ink_tree_inkwinter.glb",train:"ink_train.glb",cottageKit:"ink_cottage_kit.glb",carouselWindmill:"ink_carousel_windmill.glb"},Ox={treeAurora:"aur_tree_aurora.glb",train:"aur_train.glb",cottageKit:"aur_cottage_kit.glb",carouselWindmill:"aur_carousel_windmill.glb"},Ux=[/^Cottage_(Root|RoofPivot|RoofLocal|Interior|Flame)$/,/^Cottage_(Shingle_[FB]|Snow_[FB]|Ridge(Beam|Snow)|Dormer)$/,/^Train_(Engine|Tender|Rod_L|Rod_R|Coach_(Red|Green)|Wheel_\d+)$/,/^Carousel_(Root|Deck|Horse_\d+)$/,/^Car_(Roof|Finial|FinialSpike|Frieze|FriezeTop|FriezeBot|FriezeCorner_\d+|Bulb(Mid|Top)_\d+)$/,/^Windmill_(Root|Rotor)$/,/^Market_(Stall_(Cocoa|Bakery|Gifts|Florist)|Villager_\d+)$/,/^Pond_Base$/,/^Skater_\d+$/,/^Prop_(Lamp|Bench|Gift_\d+)$/,/^Tree_(Root|SpinGroup|Star|FairyBulb_\d+)$/,/^SP_TreePlaza_(Left|Right)$/,/^SP_TreeCollar_Root$/,/^SP_Collar_(Gear|SatGear)_\d+$/,/^SP_Orrery_(Root|Ring_\d+|SideGear_0)$/,/^SP_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^SP_PondBridge_Root$/,/^SP_GroundGear_[MS]$/,/^SP_Market_(GearPole|PoleGear)$/,/^SP_Cottage_(Wall|Roof)_[ABC]$/,/^SP_Cottage_(HandM|Gear_\d+)$/,/^SP_Carousel_(GearKit|RingGear)$/,/^SP_Windmill_(Root|Rotor)$/,/^SP_Airship_(Root|Prop(Rear|L|R))$/,/^SP_Balloon_(Red|Teal|Purple)$/,/^SP_MechBird_Root$/,/^SP_Bird_(Wing[LR]|BackGear)$/,/^ZOD_TreePlaza_(Left|Right)$/,/^ZOD_TreeSpiral_Root$/,/^ZOD_TreeGarlands_Root$/,/^ZOD_Garlands_(Outer|Waist)$/,/^ZOD_OrbitRing_(0|1|Top0|Top1|CotB)$/,/^ZOD_StarTopper_Root$/,/^ZOD_Top_Star$/,/^ZOD_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^ZOD_Cottage_(Wall|Roof)_[ABC]$/,/^ZOD_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^ZOD_Windmill_(Root|Rotor)$/,/^ZOD_Market_StarPole$/,/^ZOD_Pegasus_Root$/,/^ZOD_Peg_Wing[LR]$/,/^CND_TreePlaza_(Left|Right)$/,/^CND_TreeSpiral_Root$/,/^CND_CandyTopper_Root$/,/^CND_Top_Lollipop$/,/^CND_CandyOrbit_[01]$/,/^CND_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^CND_Cottage_(Wall|Roof)_[ABC]$/,/^CND_CotB_Pinwheel$/,/^CND_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^CND_Windmill_(Root|Rotor)$/,/^CND_Market_CandyPole$/,/^CND_Gingerbread_Root$/,/^CND_Gingy_Arm[LR]$/,/^CND_Balloon_(Pink|Mint|Lemon|Lavender|Peach)$/,/^INK_TreePlaza_(Left|Right)$/,/^INK_TreeSpiral_Root$/,/^INK_LanternTopper_Root$/,/^INK_Top_Lantern$/,/^INK_CloudOrbit_[01]$/,/^INK_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^INK_Cottage_(Wall|Roof)_[ABC]$/,/^INK_CotB_CloudVane$/,/^INK_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^INK_Windmill_(Root|Rotor)$/,/^INK_Market_LanternPole$/,/^INK_Crane_Root$/,/^INK_Crane_Wing[LR]$/,/^INK_SkyLantern_\d+$/,/^AUR_TreePlaza_(Left|Right)$/,/^AUR_TreeSpiral_Root$/,/^AUR_CrystalTopper_Root$/,/^AUR_Top_Snowflake$/,/^AUR_AuroraOrbit_0$/,/^AUR_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^AUR_Cottage_(Wall|Roof)_[ABC]$/,/^AUR_CotB_SnowVane$/,/^AUR_PondArch_Root$/,/^AUR_Carousel_(Kit|RingGear|Canopy|Crown)$/,/^AUR_Windmill_(Root|Rotor)$/,/^AUR_Market_CrystalPole$/];function Ou(s){if(!s)return!1;for(let e of Ux)if(e.test(s))return!0;return!1}function fp(s,e,t=!1){let n=s.index?s.toNonIndexed():s.clone();if(n.applyMatrix4(e),!n.attributes.position)return n.dispose(),null;n.attributes.normal||n.computeVertexNormals();let i=n.attributes.position.count;for(let o of Object.keys(n.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&!(t&&o==="uv1")&&n.deleteAttribute(o);return n.attributes.uv||n.setAttribute("uv",new et(new Float32Array(i*2),2)),t&&!n.attributes.uv1&&n.setAttribute("uv1",n.attributes.uv.clone()),n}function Bn(s,e=new Set,t={}){let n=!!t.ignoreLandmarkId,i=t.assignLandmarkId||null,o=t.interactiveMeshesOut||null;s.updateMatrixWorld(!0);let r=s.matrixWorld.clone().invert(),a=new Map,l=u=>{if(!u||u===s)return!1;if(e.has(u))return!0;let d=typeof u.name=="string"&&u.name.startsWith("pine-");return!!(u.userData?.noBatch||!n&&u.userData?.landmarkId||u.userData?.clipEntity&&!d||u.isInstancedMesh||u.isLine||u.isLineSegments||u.isPoints||u.isSprite||u.isLight)},c=u=>{for(let d of[...u.children])if(!l(d))if(d.isMesh&&!Array.isArray(d.material)&&d.material&&d.geometry){if(d.children&&d.children.length>0){c(d);continue}let f=new rt().multiplyMatrices(r,d.matrixWorld),g=`${d.material.uuid}|${d.castShadow?1:0}|${d.receiveShadow?1:0}`,_=a.get(g);_||(_={mat:d.material,castShadow:d.castShadow,receiveShadow:d.receiveShadow,items:[]},a.set(g,_)),_.items.push({mesh:d,relMat:f})}else c(d)};c(s);for(let u of a.values()){if(u.items.length<2)continue;let d=u.items.some(m=>!!m.mesh.geometry?.attributes?.uv1),f=[];for(let m of u.items){let p=fp(m.mesh.geometry,m.relMat,d);p&&f.push(p)}if(f.length<2){f.forEach(m=>m.dispose());continue}let g=dn(f,!1);if(f.forEach(m=>m.dispose()),!g)continue;let _=new D(g,u.mat);_.name=`${s.name||"Static"}_Batch`,_.castShadow=u.castShadow,_.receiveShadow=u.receiveShadow,_.userData.clipIgnore=!0,i&&(_.userData.landmarkId=i,o&&o.push(_)),s.add(_);for(let m of u.items)m.mesh.parent&&m.mesh.parent.remove(m.mesh)}let h=u=>{for(let d of[...u.children])l(d)||d.isMesh||(h(d),d.children.length===0&&u.remove(d))};h(s)}function ko(s){s.updateMatrixWorld(!0);let e=[],t=(n,i)=>{(i||Ou(n.name))&&e.push(n);for(let o of n.children)t(o,!1)};t(s,!0);for(let n=e.length-1;n>=0;n--){let i=e[n],o=i.matrixWorld.clone().invert(),r=new Map,a=c=>{for(let h of[...c.children])if(!Ou(h.name))if(h.isMesh&&!Array.isArray(h.material)&&h.material&&h.geometry){let u=new rt().multiplyMatrices(o,h.matrixWorld),d=`${h.material.uuid}|${h.castShadow?1:0}|${h.receiveShadow?1:0}`,f=r.get(d);f||(f={mat:h.material,castShadow:h.castShadow,receiveShadow:h.receiveShadow,items:[]},r.set(d,f)),f.items.push({mesh:h,relMat:u})}else a(h)};a(i);for(let c of r.values()){if(c.items.length<2)continue;let h=c.items.some(g=>!!g.mesh.geometry?.attributes?.uv1),u=[];for(let g of c.items){let _=fp(g.mesh.geometry,g.relMat,h);_&&u.push(_)}if(u.length<2){u.forEach(g=>g.dispose());continue}let d=dn(u,!1);if(u.forEach(g=>g.dispose()),!d)continue;let f=new D(d,c.mat);f.name=`${i.name||"GLB"}_Merged_${c.mat.name||"Mat"}`,f.castShadow=c.castShadow,f.receiveShadow=c.receiveShadow,i.add(f);for(let g of c.items)g.mesh.parent&&g.mesh.parent.remove(g.mesh),g.mesh.geometry&&g.mesh.geometry.dispose()}let l=c=>{for(let h of[...c.children])Ou(h.name)||h.isMesh||(l(h),h.children.length===0&&c.remove(h))};l(i)}}function Oo(s,e=8,t={}){let n=t.defaultCastShadow!==!1,i=!!t.isMobile;s.traverse(o=>{if(!o.isMesh)return;o.castShadow=n,o.receiveShadow=!0;let r=o.material;if(!r)return;let a=r.name||"";for(let l of["map","normalMap","bumpMap","roughnessMap","metalnessMap","emissiveMap","aoMap"]){let c=r[l];c&&c.isTexture&&(c.anisotropy=e,c.needsUpdate=!0)}if(r.aoMap&&(r.aoMapIntensity=a.includes("Mat_SP_")||a.includes("Mat_ZOD_")||a.includes("Mat_CND_")||a.includes("Mat_INK_")?1.18:1.12),a.includes("SailCloth"))r.transparent=!0,r.opacity=.56,r.side=ct,r.depthWrite=!1,o.castShadow=!1;else if(a.includes("LanternGlass")){o.material=new je({name:r.name,color:16774364,transparent:!0,opacity:.3,roughness:.14,metalness:.08,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("GlassDome")){o.material=new je({name:r.name,color:16054783,transparent:!0,opacity:.32,roughness:.12,metalness:.05,depthWrite:!1}),o.castShadow=!1;return}else if(a.includes("IcePond")){let l=new je({name:r.name,color:14480639,emissive:new ce(5026022),emissiveIntensity:.28,map:r.map||null,bumpMap:r.bumpMap||null,bumpScale:.005,roughness:.18,metalness:.08,envMapIntensity:.95,side:ct});o.material=l,o.castShadow=!1;return}if(a.includes("SnowIvory")&&(r.roughness=.94,r.metalness=0),r.normalMap){let l=r.normalMap.name||r.normalMap.source?.data?.name||"";/Bump/i.test(l)||!a.includes("Mat_SP_")&&r.normalMap?(r.bumpMap=r.normalMap,r.normalMap=null,r.bumpScale=.012,r.needsUpdate=!0):a.includes("Mat_SP_")&&r.normalScale&&r.normalScale.set(.28,.28)}if(a.includes("Mat_SP_BrassBright")?(r.metalness=.78,r.roughness=r.roughnessMap?.26:.22,r.envMapIntensity=2.25):a.includes("Mat_SP_Brass")||a.includes("GoldBrass")||a.includes("Brass")?(r.metalness=.74,r.roughness=r.roughnessMap?.32:.28,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Copper")||a.includes("CopperWarm")?(r.metalness=.76,r.roughness=r.roughnessMap?.3:.26,a.includes("Mat_SP_")&&(r.envMapIntensity=2.05)):a.includes("Mat_SP_Bronze")||a.includes("Mat_SP_Iron")?(r.metalness=.62,r.roughness=r.roughnessMap?.42:.36,r.envMapIntensity=1.85):a.includes("Mat_ZOD_Gold")?(r.metalness=.82,r.roughness=r.roughnessMap?.27:.24,r.envMapIntensity=2.65):a.includes("Mat_ZOD_Brass")||a.includes("Mat_ZOD_Copper")||a.includes("Mat_ZOD_CopperBronze")?(r.metalness=.84,r.roughness=r.roughnessMap?.27:.22,r.envMapIntensity=2.55):a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")?(r.metalness=.34,r.roughness=r.roughnessMap?.3:.25,r.envMapIntensity=1.95):a.includes("Mat_ZOD_Bronze")||a.includes("Mat_ZOD_Iron")?(r.metalness=.68,r.roughness=r.roughnessMap?.36:.3,r.envMapIntensity=2):a.includes("Mat_CND_CaramelGold")||a.includes("Mat_INK_Gold")?(r.metalness=.8,r.roughness=r.roughnessMap?.28:.24,r.envMapIntensity=2.35):a.includes("Mat_CND_Peppermint")||a.includes("Mat_CND_BerryRed")||a.includes("Mat_CND_Strawberry")?(r.metalness=.08,r.roughness=.22,r.envMapIntensity=1.65):a.includes("Mat_INK_Vermilion")||a.includes("Mat_INK_Celadon")||a.includes("Mat_INK_CanopyTile")?(r.metalness=.16,r.roughness=.24,r.envMapIntensity=1.85):a.includes("Mat_AUR_SilverBright")||a.includes("Mat_AUR_SilverPanel")?(r.metalness=.9,r.roughness=r.roughnessMap?.2:.18,r.envMapIntensity=2.75):a.includes("Mat_AUR_SilverMid")||a.includes("Mat_AUR_SilverDark")?(r.metalness=.84,r.roughness=r.roughnessMap?.28:.24,r.envMapIntensity=2.35):a.includes("Mat_AUR_CrystalGlass")?(r.transparent=!0,r.opacity=.44,r.depthWrite=!1,r.side=ct,r.metalness=.18,r.roughness=.05,r.envMapIntensity=2.95,r.emissive=new ce(7654650),r.emissiveIntensity=.22,o.castShadow=!1):a.includes("Mat_AUR_CrystalIce")||a.includes("Mat_AUR_CrystalDeep")?(r.transparent=!0,r.opacity=.62,r.metalness=.24,r.roughness=.08,r.envMapIntensity=2.75,r.emissive=new ce(6470898),r.emissiveIntensity=.18,o.castShadow=!1):a.includes("Mat_AUR_CanopyGlass")?(r.transparent=!0,r.opacity=.72,r.metalness=.22,r.roughness=.1,r.envMapIntensity=2.6,r.emissive=new ce(6732008),r.emissiveIntensity=.14):a.includes("Mat_AUR_FrostSnow")&&(r.roughness=.34,r.metalness=.08,r.emissive=new ce(5941468),r.emissiveIntensity=.06),!i&&(a.includes("Mat_ZOD_Midnight")||a.includes("Mat_ZOD_TealEnamel")||a.includes("Mat_ZOD_DialRing")||a.includes("Mat_ZOD_Canopy")||a.includes("Mat_ZOD_Valance")||a.includes("Mat_ZOD_TrainPanel")||a.includes("Mat_ZOD_CarouselPlinth"))){let l=new In({name:r.name,color:r.color?r.color.clone():new ce(16777215),map:r.map||null,aoMap:r.aoMap||null,aoMapIntensity:r.aoMapIntensity||1.25,emissive:r.emissive?r.emissive.clone():new ce(0),emissiveMap:r.emissiveMap||null,emissiveIntensity:r.emissiveIntensity||0,roughness:a.includes("DialRing")?.34:.28,metalness:a.includes("DialRing")?.24:.34,clearcoat:a.includes("DialRing")?.58:.72,clearcoatRoughness:.14,envMapIntensity:a.includes("DialRing")?1.35:1.95});o.material=l}r.bumpMap&&typeof r.bumpScale=="number"&&r.bumpScale>.03&&(r.bumpScale=.03),a.includes("WindowGlow")?(r.emissiveIntensity=.68,o.castShadow=!1):a.includes("Bulb")?(r.emissiveIntensity=.72,o.castShadow=!1):a.includes("Mat_INK_SkyLanternGlow")?(r.color.setHex(16752706),r.emissive.setHex(16738842),r.emissiveIntensity=1.15,o.castShadow=!1):a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("SugarGlow")||a.includes("LanternGlow")?(r.emissiveIntensity=1.55,o.castShadow=!1):a.includes("RibbonGlow")||a.includes("CND_Ribbon")||a.includes("INK_Ribbon")?(r.metalness=.06,r.roughness=.52,r.envMapIntensity=.52,r.emissiveIntensity=.16,o.castShadow=!1):a.includes("Mat_ZOD_DialRing")?(r.roughness=.34,r.metalness=.24,r.envMapIntensity=1.35):a.includes("Flame")&&(r.emissiveIntensity=1.8,o.castShadow=!1)})}async function pp(s="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new ji,n=Object.entries(Lx).filter(([i])=>i!=="tree");try{let i=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${s}${r}?v=25`);return Oo(a.scene,e,{defaultCastShadow:!0}),ko(a.scene),[o,a.scene]}));return Object.fromEntries(i)}catch(i){return console.warn("[GLB\u52A0\u8F7D] \u56DE\u9000\u81F3\u7A0B\u5E8F\u5316\u8D44\u4EA7:",i?.message||i),null}}async function mp(s="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new ji,n=Object.entries(Hx);try{let i=await Promise.all(n.map(async([o,r])=>{let a=await t.loadAsync(`${s}${r}?v=57`),l=o==="train"||o==="carouselWindmill";return Oo(a.scene,e,{defaultCastShadow:l}),ko(a.scene),[o,a.scene]}));return Object.fromEntries(i)}catch(i){return console.warn("[\u84B8\u6C7D\u670B\u514BGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u673A\u68B0\u98CE\u683C\u5C42:",i?.message||i),null}}async function gp(s="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,i=new ji,o=Object.entries(Nx);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await i.loadAsync(`${s}${l}?v=57`),h=n?a==="train"||a==="carouselWindmill":!0;return Oo(c.scene,e,{defaultCastShadow:h,isMobile:n}),ko(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u661F\u5EA7GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u661F\u7A7A\u661F\u5EA7\u98CE\u683C\u5C42:",r?.message||r),null}}async function yp(s="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,i=new ji,o=Object.entries(Bx);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await i.loadAsync(`${s}${l}?v=57`),h=n?a==="train"||a==="carouselWindmill":!0;return Oo(c.scene,e,{defaultCastShadow:h,isMobile:n}),ko(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u7CD6\u679CGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u7CD6\u679C\u59DC\u997C\u98CE\u683C\u5C42:",r?.message||r),null}}async function _p(s="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,i=new ji,o=Object.entries(kx);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await i.loadAsync(`${s}${l}?v=57`),h=n?a==="train"||a==="carouselWindmill":!0;return Oo(c.scene,e,{defaultCastShadow:h,isMobile:n}),ko(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u6C34\u58A8GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u6C34\u58A8\u96EA\u97F5\u98CE\u683C\u5C42:",r?.message||r),null}}async function vp(s="./assets/models/",e=8,t={}){if(typeof window>"u"||window.location.protocol==="file:")return null;let n=!!t.isMobile,i=new ji,o=Object.entries(Ox);try{let r=await Promise.all(o.map(async([a,l])=>{let c=await i.loadAsync(`${s}${l}?v=57`),h=n?a==="train"||a==="carouselWindmill":!0;return Oo(c.scene,e,{defaultCastShadow:h,isMobile:n}),ko(c.scene),[a,c.scene]}));return Object.fromEntries(r)}catch(r){return console.warn("[\u6781\u5149GLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u6781\u5149\u6C34\u6676\u51B0\u5BAB\u98CE\u683C\u5C42:",r?.message||r),null}}function Ge(s,e,t=!1){let n=s?.getObjectByName(e);if(!n)return null;let i=n.clone(!0);if(i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1),t){let o=new Map;i.traverse(r=>{if(!r.isMesh||!r.material)return;let a=r.material.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("Flame")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")||a.includes("SugarGlow")||a.includes("LanternGlow")||a.includes("SkyLanternGlow"))&&(o.has(r.material.uuid)||o.set(r.material.uuid,r.material.clone()),r.material=o.get(r.material.uuid))})}return i}function El(s,e,t=.32,n=2.4,i=.25,o=2.4){let r=new Set;s.traverse(a=>{if(!a.isMesh||!a.material)return;let l=a.material;if(r.has(l.uuid))return;r.add(l.uuid);let c=l.name||"";c.includes("WindowGlow")?e.push({mat:l,day:t,night:n}):c.includes("Bulb")&&e.push({mat:l,day:i,night:o})})}function xp(s,e,t){let n=Ge(s,"Prop_Lamp",!1)||new Pe;return El(n,e,.45,2.75,.4,2.9),n}function Ep(s,e,t,n,i,o,r,a){let l=new Pe;l.position.set(-3.05,.02,2.05),a(l,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let c=Ge(t.pond,"Pond_Base");c&&l.add(c);let h=[];for(let _=0;_<=56;_++){let m=Ho(_/56*Math.PI*2,1.18,.72);h.push(new G(m.x,.156,m.z))}let u=new Gn(new $e().setFromPoints(h),new Tt({color:16777215,transparent:!0,opacity:.55}));l.add(u);let d=Ge(t.props,"Prop_Bench");d&&(d.position.set(-.35,.14,1.48),d.rotation.y=Math.PI,l.add(d));let f=xp(t.props,i,o);f.position.set(1.92,.12,-.58);let g=xp(t.props,i,o);g.position.set(-1.95,.12,-.45),l.add(f,g),r(l,"pond"),s.add(l)}function Mp(s,e,t,n,i,o,r,a,l,c,h){let u=[{parent:s,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:s,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],d=null,f=null,g=null,_=[];return u.forEach((m,p)=>{let E=new Pe;E.position.set(m.x,.02,m.z),E.rotation.y=m.rot,E.scale.setScalar(m.scale),c(E,m.interactive?"cottage-03":`cottage-${p}`,"cottage",["terrain"],.06),ii(E,t,2.35,1.98,.01,h);let M=Ge(n.cottage,"Cottage_Root",m.interactive),y=null,T=[];if(M){E.add(M),El(M,o,.68,2.55,.65,2.6);let b=M.getObjectByName("Cottage_RoofPivot");y=M.getObjectByName("Cottage_RoofLocal")||b||M;let R=new Pe;R.name="Cottage_PaperRoofGroup";let x=y.children.filter(I=>/^Cottage_(Shingle_[FB]|Snow_[FB]|Ridge(Beam|Snow)|Dormer)$/.test(I.name||""));x.length>0&&(y.add(R),x.forEach(I=>R.add(I)),Bn(R,new Set,{ignoreLandmarkId:!0}),T.push(R));let v=y,S=new wt;if(S.position.set(.52,1.24,-.22),v.add(S),a.push(S),m.interactive){d=b,g=M.getObjectByName("Cottage_Flame"),f=new mn(16751421,.8,4,1.5),f.position.set(-.1,.76,0),E.add(f);let I=new mn(16758100,.15,4.6,1.8);I.position.set(0,.9,1.18),E.add(I),r.push({light:I,day:0,night:1.8}),l(E,"cottage")}else{let I=M.getObjectByName("Cottage_Interior");I&&(I.visible=!1)}}let w=new Lt(new sn(new it(1.72,1.06,1.36),24),new Tt({color:10373691,transparent:!0,opacity:m.interactive?.72:.56}));w.position.y=.73,w.visible=!1,E.add(w),i.push(w),_.push({root:E,roofLocal:y,paperRoofShells:T,interactive:m.interactive,idx:p}),m.parent.add(E)}),{cottageNodes:_,update(m,p,E){if(d&&(d.rotation.x=-m*1.04),f){let M=.85+Math.sin(p*14)*.14+Math.cos(p*21)*.08;g&&g.scale.set(1,M,1),f.intensity=(.9+E*2.1+m*2.6)*M}}}}function wp(s,e,t,n,i,o,r,a,l){let c=new Pe;c.position.set(3.42,.02,2.24);let h=new D(new gt(3.48,2.7),e.marketCourtyard);h.rotation.x=-Math.PI*.5,h.position.set(0,.006,.04),h.receiveShadow=!0,l(h),c.add(h);let u=[{x:-.82,z:-.78,rot:.16,node:"Market_Stall_Cocoa"},{x:.84,z:-.78,rot:-.16,node:"Market_Stall_Bakery"},{x:-1.04,z:.34,rot:.52,node:"Market_Stall_Gifts"},{x:1.06,z:.34,rot:-.52,node:"Market_Stall_Florist"}],d=[];u.forEach((b,R)=>{let x=new Pe;x.position.set(b.x,0,b.z),x.rotation.y=b.rot,x.scale.setScalar(.65),a(x,`market-stall-${R}`,"market",["terrain"],.05),ii(x,e,1.56,1,.015,l);let v=Ge(t.market,b.node,!0);v&&(x.add(v),v.traverse(I=>{if(!I.isMesh||!I.material)return;(I.material.name||"").includes("Bulb")&&(d.push(I.material),i.push({mat:I.material,day:.72,night:2.5}))}));let S=new Lt(new sn(new it(1.18,.44,.58),24),new Tt({color:10373691,transparent:!0,opacity:.62}));S.position.y=.22,S.visible=!1,x.add(S),n.push(S),c.add(x)});let f=[[-1.56,.56],[-1.3,-1.08],[1.32,-1.08],[1.56,.56]],g=[],_=f.map(([b,R])=>{let x=new D(new Xe(.024,.028,1.05,6),e.barkDark);return x.position.set(b,.525,R),x.castShadow=!0,l(x),c.add(x),g.push(x),new G(b,1.02,R)}),p=[10373691,14262347,4024915,16117739].map(b=>new je({color:b,roughness:.88})),E=e.lanternBulb.clone();d.push(E),i.push({mat:E,day:.75,night:2.6});let M=new Pe;M.name="Market_BuntingGroup",l(M),c.add(M);for(let b=0;b<_.length-1;b++){let R=_[b],x=_[b+1],v=new G((R.x+x.x)*.5,.84,(R.z+x.z)*.5),S=new Tn([R,v,x]),I=new Gn(new $e().setFromPoints(S.getPoints(16)),new Tt({color:7096368}));l(I),M.add(I);for(let N=1;N<=5;N++){let A=S.getPoint(N/6),k=new D(new Mt(.052,.11,3),p[(N+b)%p.length]);if(k.position.set(A.x,A.y-.05,A.z),k.rotation.z=Math.PI,l(k),M.add(k),N%2===1){let U=new D(new Je(.026,6,5),E);U.position.set(A.x,A.y-.015,A.z),l(U),M.add(U)}}}Bn(M,new Set,{ignoreLandmarkId:!0});let y=[];[{x:-.56,z:-.24,rot:Math.PI+.2},{x:.54,z:-.26,rot:Math.PI-.25},{x:-.58,z:.64,rot:-1.1},{x:.62,z:.6,rot:1.1},{x:.02,z:.26,rot:2.9}].forEach((b,R)=>{let x=Ge(t.market,`Market_Villager_${R%3}`);x&&(x.position.set(b.x,.01,b.z),x.rotation.y=b.rot,c.add(x),y.push(x))});let w=new mn(16760420,.5,5.4,1.6);return w.position.set(0,1.35,0),c.add(w),o.push({light:w,day:.5,night:2.8}),r(c,"market"),s.add(c),{marketRoot:c,poleCoords:f,woodPoles:g,update(b,R,x){y.forEach((v,S)=>{let I=x?.16:.035,N=x?9.5:2.1;v.rotation.z=Math.sin(b*N+S*1.4)*I,v.position.y=.01+(x?Math.abs(Math.sin(b*8+S))*.09:0)}),x?d.forEach((v,S)=>{v.emissiveIntensity=1.6+Math.sin(b*16+S*.8)*1.1}):d.forEach(v=>{v.emissiveIntensity=Ae(.72,2.5,R)})}}}function bp(s,e,t,n,i,o,r){let a=new Pe;a.position.set(-4.15,.02,-4.08),a.scale.setScalar(.65),o(a,"carousel","carousel",["terrain"],.08),ii(a,e,3,3,.008,r);let l=Ge(t.carouselWindmill,"Carousel_Root",!0),c=null,h=[],u=[],d=[];if(l){if(a.add(l),c=l.getObjectByName("Carousel_Deck"),c){let g=new Pe;g.name="Car_PaperCanopyGroup";let _=c.children.filter(m=>/^Car_(Roof|Finial|FinialSpike|Frieze|FriezeTop|FriezeBot|FriezeCorner_\d+|Bulb(Mid|Top)_\d+)$/.test(m.name||""));_.length>0&&(c.add(g),_.forEach(m=>g.add(m)),Bn(g,new Set,{ignoreLandmarkId:!0}),d.push(g))}for(let g=0;g<6;g++){let _=l.getObjectByName(`Carousel_Horse_${g}`);_&&h.push({group:_,baseY:_.position.y,phase:g*1.05})}let f=new Set;l.traverse(g=>{g.isMesh&&g.material&&(g.material.name||"").includes("Bulb")&&!f.has(g.material.uuid)&&(f.add(g.material.uuid),u.push(g.material))})}return i(a,"carousel"),s.add(a),{root:a,deck:c,paperCanopyNodes:d,update(f,g,_,m){c&&(c.rotation.y=-f),h.forEach(p=>{p.group.position.y=p.baseY+Math.sin(f*2.5+p.phase)*.16}),u.forEach((p,E)=>{let M=m?(Math.sin(g*18+E*.9)*.5+.5)*2.2:0;p.emissiveIntensity=Ae(.35,2.2,_)+M})}}}function Tp(s,e,t,n,i,o,r,a,l,c,h,u,d){let f=new Pe;f.scale.setScalar(1.22),h(f,"train-engine","train",["terrain","plaza","pond-base"],.04);let g=Ge(i.train,"Train_Engine",!0),_=[],m=[];if(g){f.add(g),El(g,a,.4,2.3,.35,2.6);for(let A=0;A<6;A++){let k=g.getObjectByName(`Train_Wheel_${A}`);k&&_.push(k)}let I=g.getObjectByName("Train_Rod_L"),N=g.getObjectByName("Train_Rod_R");I&&m.push(I),N&&m.push(N)}let p=new wt;p.position.set(0,.96,.43),f.add(p);let E=new Po(16767628,.8,10.5,Math.PI*.24,.58,1.35);E.position.set(0,.56,.62);let M=new wt;M.position.set(0,.02,4.2),f.add(E,M),E.target=M,l.push({light:E,day:.9,night:22});let y=new mn(16765562,.15,2.4,1.8);y.position.set(0,.56,.78),f.add(y),l.push({light:y,day:.15,night:2.2}),c(f,"train");let T=new Pe;T.scale.setScalar(1.22),h(T,"train-tender","train",["terrain","plaza","pond-base"],.04);let w=Ge(i.train,"Train_Tender");w&&T.add(w),c(T,"train");let b=["Train_Coach_Red","Train_Coach_Green"].map((I,N)=>{let A=new Pe;A.scale.setScalar(1.22),h(A,`train-car-${N}`,"train",["terrain","plaza","pond-base"],.04);let k=Ge(i.train,I,!0);return k&&(A.add(k),El(k,a,.4,2.3,.3,2.4)),c(A,"train"),A}),R=[{obj:f,offset:0},{obj:T,offset:.96},{obj:b[0],offset:2.02},{obj:b[1],offset:3.3}];R.forEach(I=>t.add(I.obj));let x=new G,v=r.getLength(),S=1;return{chimneyAnchor:p,currentPos:x,setMorphScale(I){S=I},update(I,N,A,k,U,j,W=0){let V=S>.015,ee=!k&&Math.abs(x.x)<.98,ie=U>35&&!ee&&k;E.intensity=ie?Ae(.9,22,W):0,y.intensity=ie?Ae(.15,2.2,W):0,g&&(g.visible=V,g.scale.setScalar(Math.max(.01,S))),R.forEach((he,te)=>{let ue=((I-he.offset/v)%1+1)%1,C=r.getPointAt(ue),P=r.getTangentAt(ue),F=k?j>.05?C.x<0?e:t:s:C.x<0?e:t;he.obj.parent!==F&&F.add(he.obj);let q=!k&&Math.abs(C.x)<.98;te===0?(he.obj.visible=!0,he.obj.scale.setScalar(1.22)):(he.obj.visible=U>35&&!q&&V,he.obj.scale.setScalar(1.22*Math.max(.01,S)));let se=F===s?C.y+.02+j*d[4].offsetY:C.y+.02;he.obj.position.set(C.x,se,C.z),he.obj.rotation.set(0,Math.atan2(P.x,P.z),0),te===0&&x.set(C.x,se,C.z)});let X=N*5.2*A;_.forEach(he=>he.rotation.x=X),m.forEach(he=>{he.position.y=.14+Math.sin(X)*.04,he.position.z=.02+Math.cos(X)*.045})}}}function Sp(s,e,t,n){let o=[{offset:0,rx:1.18,rz:.74},{offset:Math.PI*2/3,rx:1.12,rz:.7},{offset:Math.PI*4/3,rx:1.06,rz:.66}].map((r,a)=>{let l=Ge(e.pond,`Skater_${a}`)||new Pe;return n(l,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l,"pond"),s.add(l),{root:l,...r}});return{update(r,a,l,c){for(let h of o){let u=Ho(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll+Math.sin(l*4.5+h.offset)*.04}}}}function Rp(s,e=14340290){let t=s.paperSnow.clone();return t.color=new ce(e),t.roughness=.94,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2,t}function Ml(s,e,t,n,i,o,r){let a=new Tn(e.map(([l,c])=>new G(l,.014,c)));for(let l=0;l<n;l++){let c=n===1?.5:l/(n-1),h=a.getPointAt(c),u=a.getTangentAt(c).normalize(),d=new G(-u.z,0,u.x),f=l%2===0?3:2,g=t*.92/(f===3?3:2.15);for(let _=0;_<f;_++){let m=(_-(f-1)*.5)*(g+.025),p=new D(Le(g,.022,.165,.01,1),(l+_)%2===0?i:o);p.position.set(h.x+d.x*m,.013,h.z+d.z*m),p.rotation.y=Math.atan2(u.x,u.z)+((l*7+_*3)%5-2)*.02,p.receiveShadow=!0,r(p),s.add(p)}}}function Ap(s,e){let t=new Pe,n=new D(new Je(.18,12,10),s.paperSnow);n.position.y=.14,n.scale.set(1.06,.88,1.06),n.castShadow=!0,n.receiveShadow=!0;let i=new D(new Je(.125,12,10),s.paperSnow);i.position.y=.35,i.castShadow=!0;let o=new D(new qt(.105,.028,7,14),s.crimson);o.rotation.x=Math.PI*.5,o.position.y=.268;let r=new D(Le(.046,.145,.024,.008,1),s.crimson);r.position.set(.068,.195,.088),r.rotation.set(-.26,.18,-.22);let a=new D(new Je(.116,12,8),e);a.scale.set(1.02,.86,1.02),a.position.set(0,.43,-.01),a.rotation.x=-.18;let l=new D(new qt(.108,.024,7,14),s.paperSnow);l.rotation.x=Math.PI*.5,l.position.set(0,.41,-.008),l.rotation.x=Math.PI*.5-.16;let c=new D(new Je(.036,8,6),s.paperSnow);c.position.set(0,.525,-.032);let h=new D(new Mt(.022,.11,7),new je({color:14250806,roughness:.85}));h.rotation.x=Math.PI*.5,h.position.set(0,.345,.142);for(let u of[-.044,.044]){let d=new D(new Je(.016,6,5),s.coal);d.position.set(u,.378,.114),t.add(d)}for(let u=-2;u<=2;u++){let d=new D(new Je(.0085,5,4),s.coal);d.position.set(u*.024,.305+Math.abs(u)*.006,.12-Math.abs(u)*.008),t.add(d)}for(let u of[.185,.12]){let d=new D(new Je(.018,6,5),s.coal);d.position.set(0,u,.178),t.add(d)}for(let u of[-1,1]){let d=new D(new Xe(.01,.015,.22,5),s.barkDark);d.position.set(u*.195,.225,.01),d.rotation.z=u*-.95;let f=new D(new Xe(.006,.009,.075,4),s.barkDark);f.position.set(u*.26,.275,.01),f.rotation.z=u*-.35,t.add(d,f)}return t.add(n,i,o,r,a,l,c,h),t}function Cp(s){let e=new Pe;for(let o of[-.145,.145]){let r=new D(Le(.024,.024,.56,.008,1),s.metalDark);r.position.set(o,.025,0);let a=new D(new qt(.06,.012,6,12,Math.PI*1.05),s.metalDark);a.rotation.y=Math.PI*.5,a.position.set(o,.078,.26);for(let l of[-.17,.11]){let c=new D(new it(.022,.09,.022),s.barkDark);c.position.set(o,.07,l),e.add(c)}e.add(r,a)}let t=new D(new Xe(.011,.011,.3,6),s.barkDark);t.rotation.z=Math.PI*.5,t.position.set(0,.115,.28),e.add(t);for(let o=-1;o<=1;o++){let r=new D(Le(.092,.024,.46,.008,1),s.woodClapboard);r.position.set(o*.104,.12,-.02),r.castShadow=!0,e.add(r)}let n=[{x:-.04,y:.185,z:-.08,s:[.15,.12,.15],r:.16,mat:s.crimson},{x:.08,y:.175,z:.06,s:[.12,.1,.12],r:-.28,mat:s.feltGreen},{x:-.02,y:.285,z:-.06,s:[.1,.095,.1],r:.45,mat:s.crimson}];for(let o of n){let r=new D(Le(o.s[0],o.s[1],o.s[2],.012,1),o.mat);r.position.set(o.x,o.y,o.z),r.rotation.y=o.r,r.castShadow=!0;let a=new D(new it(o.s[0]+.012,o.s[1]+.008,.022),s.goldFoil);a.position.copy(r.position),a.rotation.y=o.r,e.add(r,a)}let i=new D(new Mt(.05,.16,6),s.feltGreenLight);return i.rotation.set(.9,.4,.25),i.position.set(.09,.16,-.14),e.add(i),e}function Pp(s,e=1){let t=new Pe;[[0,.16,0,.21],[-.16,.12,.07,.15],[.16,.12,-.06,.16]].forEach(([i,o,r,a],l)=>{let c=new D(new wi(a,1),l===0?s.feltGreen:s.feltGreenLight);c.scale.set(1.12,.94,1.06),c.position.set(i,o,r),c.castShadow=!0,c.receiveShadow=!0,t.add(c);for(let u=0;u<5;u++){let d=u/5*Math.PI*2+l*.5,f=new D(new Mt(a*.44,a*.92,4),s.feltGreen);f.position.set(i+Math.cos(d)*a*.72,o+.01,r+Math.sin(d)*a*.72),f.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),t.add(f)}let h=new D(new Je(a*.78,10,8),s.paperSnow);h.scale.set(1.08,.42,.96),h.position.set(i,o+a*.68,r),t.add(h)});for(let[i,o,r]of[[-.08,.22,.17],[-.03,.25,.18],[.1,.19,.16],[.02,.27,-.13]]){let a=new D(new Je(.03,6,5),s.crimson);a.position.set(i,o,r),t.add(a)}return t.scale.setScalar(e*1.18),t}function Ip(s,e){let t=new Pe,n=new D(new Xe(.065,.085,.07,8),s.stoneBase);n.position.y=.035;let i=new D(new Xe(.022,.026,.78,6),s.metalDark);i.position.y=.42,i.castShadow=!0;for(let a of[.74,-.74]){let l=new D(Le(.36,.056,.026,.008,1),s.paperSnow);l.position.set(0,.72,.02),l.rotation.z=a,t.add(l);for(let c of[-.12,.12]){let h=new D(new it(.075,.059,.028),s.crimson);h.position.set(Math.cos(a)*c,.72+Math.sin(a)*c,.02),h.rotation.z=a,t.add(h)}}let o=new D(new it(.28,.026,.026),s.metalDark);o.position.set(0,.5,.02),t.add(o);let r=s.lanternBulb.clone();r.color=new ce(15224127),r.emissive=new ce(15088686),e.push({mat:r,day:.35,night:2.2});for(let a of[-.11,.11]){let l=new D(new Xe(.052,.052,.04,10),s.metalDark);l.rotation.x=Math.PI*.5,l.position.set(a,.49,.026);let c=new D(new Je(.036,8,6),r);c.position.set(a,.49,.048),t.add(l,c)}return t.add(n,i),t}function Fx(s){let e=new Pe,t=new D(Le(.24,.35,.026,.008,1),s.barkDark);t.position.set(0,.175,.048),t.rotation.x=-.18,t.castShadow=!0;let n=new D(Le(.24,.35,.026,.008,1),s.barkDark);n.position.set(0,.175,-.048),n.rotation.x=.18,n.castShadow=!0,e.add(t,n);let i=new D(new gt(.18,.24),s.twilightBlue);i.position.set(0,.015,.016),t.add(i);for(let[o,r]of[[.065,.11],[.02,.13],[-.025,.095],[-.065,.12]]){let a=new D(new gt(r,.012),s.paperSnow);a.position.set(0,o,.002),i.add(a)}return e}function Dp(s,e="gifts"){let t=new Pe,n=new D(Le(.32,.14,.24,.012,1),s.woodClapboard);n.position.y=.07,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let i=new D(Le(.34,.028,.26,.008,1),s.barkDark);if(i.position.y=.138,t.add(i),e==="gifts")for(let[o,r,a,l,c]of[[-.07,.2,.01,[.11,.11,.11],s.crimson],[.07,.19,-.02,[.1,.1,.1],s.feltGreen],[0,.26,.01,[.09,.09,.09],s.crimson]]){let h=new D(Le(l[0],l[1],l[2],.01,1),c);h.position.set(o,r,a),h.castShadow=!0;let u=new D(new it(l[0]+.01,l[1]+.008,.018),s.goldFoil);u.position.copy(h.position),t.add(h,u)}else for(let[o,r]of[[-.08,-.04],[.02,-.04],[-.05,.05],[.06,.04]]){let a=new D(new Xe(.032,.028,.072,8),s.crimson);a.position.set(o,.17,r);let l=new D(new Xe(.026,.026,.012,8),s.paperSnow);l.position.set(o,.208,r),t.add(a,l)}return t}function Lp(s){let e=new Pe;for(let o of[-.17,.17])for(let r of[-.07,.07]){let a=new D(Le(.032,.34,.032,.008,1),s.barkDark);a.position.set(o,.17,r),a.castShadow=!0,e.add(a)}let t=new D(Le(.37,.026,.17,.006,1),s.barkDark);t.position.y=.026,e.add(t);for(let o=0;o<3;o++){let r=o===2?3:4;for(let a=0;a<r;a++){let l=new D(new Xe(.034,.034,.16,7),(a+o)%2===0?s.cottageWood:s.woodClapboard);l.rotation.x=Math.PI*.5,l.position.set(-((r-1)*.074)*.5+a*.074,.072+o*.068,0),e.add(l)}}let n=new Pe;n.position.set(.32,.135,.01);let i=new D(new Xe(.088,.088,.26,12),s.woodClapboard);i.scale.set(1.06,1,1.06),i.castShadow=!0,n.add(i);for(let o of[-.075,.075]){let r=new D(new qt(.095,.011,6,14),s.metalDark);r.rotation.x=Math.PI*.5,r.position.y=o,n.add(r)}return e.add(n),e}function zx(s,e=1){let t=new Pe,n=[[0,.08,0,.16,1.25,.72,.98],[.18,.055,.08,.105,1.18,.65,1],[-.14,.045,.11,.085,1.12,.62,.95]];for(let[i,o,r,a,l,c,h]of n){let u=new D(new Ka(a,0),s.stoneBase);u.scale.set(l,c,h),u.position.set(i,o,r),u.castShadow=!0,u.receiveShadow=!0;let d=new D(new Je(a*.82,8,6),s.paperSnow);d.scale.set(l*.94,.3,h*.9),d.position.set(i,o+a*c*.85,r),t.add(u,d)}return t.scale.setScalar(e),t}function Gx(s,e=.65){let t=new Pe,n=new D(new Xe(.05,.08,.3,6),s.barkDark);n.position.y=.15,t.add(n);for(let o=0;o<3;o++){let r=new D(ms(.46-o*.1,.56-o*.06,8,.76),o%2===0?s.feltGreen:s.feltGreenLight);r.position.y=.48+o*.3,r.castShadow=!0,r.receiveShadow=!0;let a=new D(ms(.47-o*.1,.1,8,.8),s.paperSnow);a.position.y=.25+o*.3,t.add(r,a)}let i=new D(new Mt(.12,.18,8),s.paperSnow);return i.position.y=1.38,t.add(i),t.scale.setScalar(e),t}function Hp(s,e,t,n,i,o,r){let a=Rp(i,12628382),l=Rp(i,11180678);Ml(s,[[-.2,1.56],[-.2,2.58],[-.2,3.62]],.42,11,a,l,r),Ml(e,[[.2,1.56],[.2,2.58],[.2,3.62]],.42,11,l,a,r),Ml(s,[[-1.92,-.18],[-2.35,-.12],[-2.8,.22],[-3.04,.82]],.38,10,a,l,r),Ml(e,[[1.92,-.18],[2.46,.02],[2.98,.36],[3.38,.86],[3.43,1.44]],.38,13,l,a,r);let c=Ap(i,i.crimson);c.position.set(-2.08,.02,.44),c.rotation.y=.65,r(c),t.add(c);let h=Ap(i,i.feltGreen);h.position.set(2.14,.02,.76),h.rotation.y=-.35,r(h),n.add(h);let u=Cp(i);u.position.set(1.26,.02,1.98),u.rotation.y=.62,r(u),n.add(u);let d=Cp(i);d.position.set(4.18,.02,-.02),d.rotation.y=-.45,r(d),n.add(d);let f=Lp(i);f.position.set(5.48,.02,-2.62),f.rotation.y=-.32,r(f),n.add(f);let g=Lp(i);g.position.set(-3.26,.02,-3.02),g.rotation.y=.24,r(g),t.add(g);let _=[[-6.62,.02,.18,.85],[-6.38,.02,-.78,.76]];for(let[x,v,S,I]of _){let N=Pp(i,I);N.position.set(x,v,S),r(N),t.add(N)}let m=[[6.62,.02,.22,.85],[6.35,.02,-2.62,.82],[1.32,.02,3.42,.74]];for(let[x,v,S,I]of m){let N=Pp(i,I);N.position.set(x,v,S),r(N),n.add(N)}let p=Ip(i,o);p.position.set(5.16,.02,4.84),p.rotation.y=-.3,p.scale.setScalar(1.2),r(p),n.add(p);let E=Ip(i,o);E.position.set(-6.42,.02,2.32),E.rotation.y=.45,E.scale.setScalar(1.12),r(E),t.add(E);let M=Fx(i);M.position.set(3.44,.02,3.46),M.rotation.y=-.18,r(M),n.add(M);let y=Dp(i,"gifts");y.position.set(2.46,.02,3.44),y.rotation.y=.35,r(y),n.add(y);let T=Dp(i,"cocoa");T.position.set(4.38,.02,3.44),T.rotation.y=-.32,r(T),n.add(T);let w=Dr(i);w.position.set(4.12,.02,-2.35),w.rotation.y=-.22,r(w),n.add(w);let b=[[t,-5.65,.02,4.74,.92],[t,-2.5,.02,4.82,.8],[n,2.75,.02,4.82,.88],[n,5.62,.02,4.78,.86]];for(let[x,v,S,I,N]of b){let A=zx(i,N);A.position.set(v,S,I),r(A),x.add(A)}let R=[[t,-6.96,.02,-.92,.56],[t,-5.85,.02,-4.42,.6],[n,6.96,.02,-.92,.56]];for(let[x,v,S,I,N]of R){let A=Gx(i,N);A.position.set(v,S,I),ii(A,i,.9,.9,.008,r),r(A),x.add(A)}}var Us=[{id:"papercraft",name:"\u7AE5\u8BDD\u7EB8\u827A\u5723\u8BDE",shortName:"\u7AE5\u8BDD\u7EB8\u827A",subtitle:"\u624B\u4F5C\u5361\u7EB8 \xB7 \u7F8A\u6BDB\u6BE1\u5FAE\u7F29",accent:"#9e4a3b"},{id:"steampunk",name:"\u84B8\u6C7D\u670B\u514B\u673A\u68B0\u5947\u5883",shortName:"\u84B8\u6C7D\u670B\u514B",subtitle:"\u9EC4\u94DC\u9F7F\u8F6E \xB7 \u5929\u4F53\u4EEA\u4E0E\u98DE\u8247",accent:"#c8923c"},{id:"constellation",name:"\u661F\u7A7A\u661F\u5EA7\u5947\u5883",shortName:"\u661F\u7A7A\u661F\u5EA7",subtitle:"\u661F\u8F68\u5929\u76D8 \xB7 \u5929\u6587\u5C0F\u5C4B\u4E0E\u94F6\u6CB3\u5217\u8F66",accent:"#5a78c8"},{id:"candyland",name:"\u7CD6\u679C\u59DC\u997C\u4ED9\u5883",shortName:"\u7CD6\u679C\u59DC\u997C",subtitle:"\u7126\u7CD6\u59DC\u997C \xB7 \u62D0\u6756\u7CD6\u4E0E\u9A6C\u5361\u9F99\u6C14\u7403",accent:"#c85076"},{id:"inkwinter",name:"\u6C34\u58A8\u96EA\u97F5\u51AC\u666F",shortName:"\u6C34\u58A8\u96EA\u97F5",subtitle:"\u5BA3\u7EB8\u9752\u7EFF \xB7 \u6731\u7802\u98DE\u6A90\u4E0E\u5B54\u660E\u706F",accent:"#b4322a"},{id:"aurora",name:"\u5317\u6B27\u6781\u5149\u6C34\u6676\u51B0\u5BAB",shortName:"\u6781\u5149\u51B0\u5BAB",subtitle:"\u51B0\u6676\u96EA\u82B1 \xB7 \u62C9\u4E1D\u94C2\u94F6\u4E0E\u5317\u6781\u6781\u5149",accent:"#4da8c9"}],qi=["steampunk","constellation","candyland","inkwinter","aurora"];function wl(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.02,.36,e),treeStarOut:1-Ke(.1,.3,e),orrery:Ke(.22,.56,e),bridge:Ke(.16,.56,e),ground:Ke(.2,.58,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainSteam:Ke(.46,.74,e),aerial:Ke(.55,1,e),sky:Ke(.24,.86,e)}}function Hr(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.04,.38,e),treeStarOut:1-Ke(.12,.32,e),topper:Ke(.22,.56,e),pond:Ke(.16,.54,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainZodiac:Ke(.46,.74,e),sky:Ke(.4,.96,e)}}function Nr(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.04,.38,e),treeStarOut:1-Ke(.12,.32,e),topper:Ke(.22,.56,e),pond:Ke(.16,.54,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainCandy:Ke(.46,.74,e),aerial:Ke(.52,.98,e),sky:Ke(.28,.9,e)}}function Br(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.04,.38,e),treeStarOut:1-Ke(.12,.32,e),topper:Ke(.22,.56,e),pond:Ke(.16,.54,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainInk:Ke(.46,.74,e),aerial:Ke(.52,.98,e),sky:Ke(.28,.9,e)}}function Uo(s){let e=Ve(s,0,1);return{atmosphere:Ke(0,.45,e),core:Ke(.04,.38,e),treeStarOut:1-Ke(.12,.32,e),topper:Ke(.22,.56,e),pond:Ke(.16,.54,e),buildings:Ke(.26,.7,e),market:Ke(.28,.64,e),trainPaper:1-Ke(.42,.62,e),trainAurora:Ke(.46,.74,e),sky:Ke(.26,.9,e)}}function Uu(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Vx(s,e){let t=s.index?s.toNonIndexed():s.clone();t.applyMatrix4(e),t.attributes.normal||t.computeVertexNormals();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);return t}function Wx(){if(typeof document>"u")return null;let s=128,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n,i,0,n,i,n*.65);o.addColorStop(0,"rgba(255,250,235,0.95)"),o.addColorStop(.22,"rgba(255,232,188,0.40)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=n*.88,a=n*.82,l=n*.11;t.beginPath(),t.moveTo(n,i-r),t.quadraticCurveTo(n+l,i-l,n+a,i),t.quadraticCurveTo(n+l,i+l,n,i+r),t.quadraticCurveTo(n-l,i+l,n-a,i),t.quadraticCurveTo(n-l,i-l,n,i-r),t.closePath(),t.fillStyle="rgba(255,252,240,0.96)",t.fill();let c=new Xt(e);return c.colorSpace=vt,c}function Np(s,e,t,n,i,o,r){let a=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];s.strokeStyle=o,s.lineWidth=Math.max(2.5,n*.014),s.beginPath(),s.arc(e,t,n,0,Math.PI*2),s.stroke(),s.lineWidth=Math.max(1.4,n*.006),s.beginPath(),s.arc(e,t,n*.965,0,Math.PI*2),s.stroke(),s.lineWidth=Math.max(2.2,n*.011),s.beginPath(),s.arc(e,t,i,0,Math.PI*2),s.stroke(),s.lineWidth=Math.max(1.2,n*.005),s.beginPath(),s.arc(e,t,i*.96,0,Math.PI*2),s.stroke();for(let h=0;h<60;h++){let u=h/60*Math.PI*2-Math.PI*.5,d=h%5===0,f=d?n*.925:n*.942,g=n*.965;s.lineWidth=d?Math.max(2,n*.009):Math.max(1,n*.004),s.beginPath(),s.moveTo(e+Math.cos(u)*f,t+Math.sin(u)*f),s.lineTo(e+Math.cos(u)*g,t+Math.sin(u)*g),s.stroke()}let l=(n*.93+i)*.5,c=Math.round((n-i)*.62);s.fillStyle=r,s.font=`600 ${c}px Georgia, "Times New Roman", serif`,s.textAlign="center",s.textBaseline="middle";for(let h=0;h<12;h++){let u=h/12*Math.PI*2-Math.PI*.5;s.save(),s.translate(e+Math.cos(u)*l,t+Math.sin(u)*l),s.rotate(u+Math.PI*.5),s.fillText(a[h],0,0),s.restore()}}function Xx(){if(typeof document>"u")return null;let s=1024,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5;Np(t,n,i,488,382,"rgba(242,208,142,0.92)","rgba(248,220,162,0.95)"),t.strokeStyle="rgba(232,192,122,0.55)",t.lineWidth=3;for(let a=0;a<72;a++){let l=a/72*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*490,i+Math.sin(l)*490),t.lineTo(n+Math.cos(l)*504,i+Math.sin(l)*504),t.stroke()}t.strokeStyle="rgba(238,200,132,0.52)",t.lineWidth=2.2;for(let a of[318,246,168,92])t.beginPath(),t.arc(n,i,a,0,Math.PI*2),t.stroke();t.strokeStyle="rgba(232,194,126,0.34)",t.lineWidth=1.6;for(let a=0;a<12;a++){let l=a/12*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*52,i+Math.sin(l)*52),t.lineTo(n+Math.cos(l)*380,i+Math.sin(l)*380),t.stroke()}let o=[{rx:354,ry:174,rot:-.34,beads:[.35,2.38,4.72]},{rx:326,ry:196,rot:.42,beads:[.95,3.65]},{rx:274,ry:230,rot:-.18,beads:[1.72,5.25]}];for(let a of o){t.save(),t.translate(n,i),t.rotate(a.rot),t.strokeStyle="rgba(246,216,154,0.72)",t.lineWidth=2.6,t.beginPath(),t.ellipse(0,0,a.rx,a.ry,0,0,Math.PI*2),t.stroke();for(let l of a.beads){let c=Math.cos(l)*a.rx,h=Math.sin(l)*a.ry,u=t.createRadialGradient(c,h,0,c,h,16);u.addColorStop(0,"rgba(255,246,214,0.98)"),u.addColorStop(.45,"rgba(242,202,130,0.78)"),u.addColorStop(1,"rgba(242,202,130,0.0)"),t.fillStyle=u,t.beginPath(),t.arc(c,h,16,0,Math.PI*2),t.fill()}t.restore()}t.fillStyle="rgba(248,220,162,0.85)",t.beginPath();for(let a=0;a<16;a++){let l=a/16*Math.PI*2,c=a%2===0?52:18,h=n+Math.cos(l)*c,u=i+Math.sin(l)*c;a===0?t.moveTo(h,u):t.lineTo(h,u)}t.closePath(),t.fill();let r=new Xt(e);return r.colorSpace=vt,r.anisotropy=4,r}function Yx(){if(typeof document>"u")return null;let s=1024,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5;Np(t,n,i,474,344,"rgba(236,196,128,0.92)","rgba(246,214,154,0.95)");let o=36;t.strokeStyle="rgba(232,190,122,0.78)",t.lineWidth=4,t.beginPath();for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=(a+.25)/o*Math.PI*2,h=(a+.55)/o*Math.PI*2,u=(a+.8)/o*Math.PI*2,d=286,f=318;a===0?t.moveTo(n+Math.cos(l)*d,i+Math.sin(l)*d):t.lineTo(n+Math.cos(l)*d,i+Math.sin(l)*d),t.lineTo(n+Math.cos(c)*f,i+Math.sin(c)*f),t.lineTo(n+Math.cos(h)*f,i+Math.sin(h)*f),t.lineTo(n+Math.cos(u)*d,i+Math.sin(u)*d)}t.closePath(),t.stroke(),t.strokeStyle="rgba(238,198,132,0.74)",t.lineWidth=7.5;for(let a=0;a<8;a++){let l=a/8*Math.PI*2;t.beginPath(),t.moveTo(n+Math.cos(l)*84,i+Math.sin(l)*84),t.lineTo(n+Math.cos(l)*284,i+Math.sin(l)*284),t.stroke()}t.lineWidth=6,t.beginPath(),t.arc(n,i,242,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,i,88,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(248,220,164,0.88)",t.lineWidth=10,t.lineCap="round",t.beginPath(),t.moveTo(n,i),t.lineTo(n+Math.cos(-.9)*235,i+Math.sin(-.9)*235),t.stroke(),t.lineWidth=7,t.beginPath(),t.moveTo(n,i),t.lineTo(n+Math.cos(-2.45)*320,i+Math.sin(-2.45)*320),t.stroke();let r=new Xt(e);return r.colorSpace=vt,r.anisotropy=4,r}function jx(){if(typeof document>"u")return null;let s=1024,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=24,r=418,a=486,l=336,c=114;t.fillStyle="rgba(222,174,104,0.90)",t.beginPath();for(let g=0;g<o;g++){let _=g/o*Math.PI*2,m=(g+.16)/o*Math.PI*2,p=(g+.52)/o*Math.PI*2,E=(g+.68)/o*Math.PI*2;g===0?t.moveTo(n+Math.cos(_)*r,i+Math.sin(_)*r):t.lineTo(n+Math.cos(_)*r,i+Math.sin(_)*r),t.lineTo(n+Math.cos(m)*a,i+Math.sin(m)*a),t.lineTo(n+Math.cos(p)*a,i+Math.sin(p)*a),t.lineTo(n+Math.cos(E)*r,i+Math.sin(E)*r)}t.closePath(),t.fill(),t.save(),t.globalCompositeOperation="destination-out";let h=6,u=.13;for(let g=0;g<h;g++){let _=g/h*Math.PI*2+u,m=(g+1)/h*Math.PI*2-u;t.beginPath(),t.arc(n,i,l,_,m,!1),t.arc(n,i,c,m,_,!0),t.closePath(),t.fill()}t.beginPath(),t.arc(n,i,48,0,Math.PI*2),t.fill(),t.restore(),t.strokeStyle="rgba(255,228,168,0.92)",t.lineWidth=4.5,t.beginPath(),t.arc(n,i,r-12,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,i,l+8,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(n,i,c-8,0,Math.PI*2),t.stroke(),t.fillStyle="rgba(255,236,184,0.85)";let d=(r+l)*.5;for(let g=0;g<12;g++){let _=g/12*Math.PI*2;t.beginPath(),t.arc(n+Math.cos(_)*d,i+Math.sin(_)*d,8,0,Math.PI*2),t.fill()}let f=new Xt(e);return f.colorSpace=vt,f.anisotropy=4,f}function qx(s,e){let t=Uu(188907),n=[],i=[],o=[],r=[],a=new rt,l=new nn,c=new G,h=new G(1,1,1),u=new G(0,1,0),d=new it(1,1,1),f=new Xe(1,1,1,12),g=new Mt(1,1,4),_=new Je(1,14,10,0,Math.PI*2,0,Math.PI*.5),m=new Xe(1,1,.12,16),p=(X,he,te,ue,C,P,F,q,se,ye,ne=0,de=0)=>{let L=Math.sin(te),ae=Math.cos(te),Q=L*ue+ae*C-L*F,Z=-ae*ue+L*C+ae*F;c.set(Q,P,Z);let pe=new bn(de,-te+ne,0,"YXZ");l.setFromEuler(pe),h.set(q,se,ye),a.compose(c,l,h),X.push(Vx(he,a))},E=-12.4,M=(X,he,te,ue,C=1.05)=>{let P=ue-1.65,F=P-E;p(X,d,he,te,0,E+F*.5,0,C,F,C),p(X,d,he,te,0,P-.36,0,C*1.18,.78,C*1.18),p(X,d,he,te,0,P+.06,0,C*1.28,.12,C*1.28),p(X,g,he,te,0,P+.78,0,C*.78,1.45,C*.78,Math.PI*.25),p(X,f,he,te,0,P+1.65,0,.036,.52,.036),p(o,m,he,te,0,P-.36,C*.62,C*.34,1,C*.34,0,Math.PI*.5);for(let q=0;q<4;q++){let se=P-1.15-q*.52;for(let ye of[-.2,.2])p(o,d,he,te,ye,se,C*.52,.09,.22,.06)}},y=(X,he,te,ue,C=3.2)=>{let P=ue-1.05,F=P-E;p(X,d,he,te,0,E+F*.5,0,C,F,1.5),p(r,_,he,te,0,P,0,C*.32,1.12,.95),p(r,d,he,te,-C*.33,P+.32,0,C*.28,.64,.98),p(r,d,he,te,C*.33,P+.32,0,C*.28,.64,.98);for(let q=-5;q<=5;q++)p(X,d,he,te,q/5*C*.46,P+.36,.52,.055,.74,.09);p(X,d,he,te,0,P+.68,.52,C*.94,.055,.1),p(X,f,he,te,0,P+1.25,0,.04,.34,.04);for(let q=-4;q<=4;q++)p(o,d,he,te,q*(C*.1),P-.34,.78,.16,.28,.06)},T=(X,he,te,ue,C=1.02)=>{let P=ue-C*.88,F=P-E;p(X,f,he,te,0,E+F*.5,0,C*1.04,F,C*1.04),p(X,_,he,te,0,P,0,C,C*.98,C),p(X,f,he,te,0,P+C*1.06,0,.045,.32,.045);for(let q of[-.36,0,.36])p(o,d,he,te,q,P-.42,C*1.02,.11,.22,.06)},w=(X,he,te,ue,C,P,F,q)=>{let se=ue-.62,ye=se-E;if(p(X,d,he,te,0,E+ye*.5,0,C,ye,1.35),p(X,g,he,te,0,se+.42,0,C*.66,.86,1.05,Math.PI*.25),P&&p(X,g,he,te,-C*.24,se+.96,0,.26,1.18,.26,Math.PI*.25),F&&(p(X,f,he,te,C*.28,se+.82,-.18,.095,1.48,.095),p(X,f,he,te,C*.28,se+1.56,-.18,.14,.1,.14)),q){let ne=Math.max(2,Math.floor(C/.56));for(let de=0;de<ne;de++){let L=((de+.5)/ne-.5)*(C*.7);for(let ae=0;ae<4;ae++){if(t()>.48)continue;let Q=se-.38-ae*.46;p(o,d,he,te,L,Q,.7,.11,.19,.06)}}}},b=27.6,R=X=>X*Math.PI/180,x=[{kind:"clock",a:R(-14.5),topY:-1.75,w:1.02},{kind:"conservatory",a:R(-32),topY:-4.45,w:3.1},{kind:"observatory",a:R(-45),topY:-4.15,w:.96},{kind:"observatory",a:R(28.5),topY:-4.05,w:1.04},{kind:"conservatory",a:R(38.5),topY:-4.4,w:3.3},{kind:"clock",a:R(76),topY:-1.95,w:1},{kind:"conservatory",a:R(112),topY:-4.45,w:3.2},{kind:"observatory",a:R(138),topY:-4.1,w:1},{kind:"clock",a:R(168),topY:-1.85,w:1.02},{kind:"conservatory",a:R(-156),topY:-4.42,w:3.1},{kind:"observatory",a:R(-124),topY:-4.12,w:.98},{kind:"clock",a:R(-96),topY:-1.9,w:1},{kind:"conservatory",a:R(-68),topY:-4.5,w:3.1}];for(let X of x)X.kind==="clock"?M(n,X.a,b,X.topY,X.w):X.kind==="conservatory"?y(n,X.a,b,X.topY,X.w):T(n,X.a,b,X.topY,X.w);let v=86;for(let X=0;X<v;X++){let he=X/v*Math.PI*2,te=Math.atan2(Math.sin(he),Math.cos(he)),ue=Math.abs(te-R(3))<R(14),C=ue?-6.15+t()*.72:-5.65+t()*1.05,P=1.35+t()*.95,F=!ue&&t()>.76,q=t()>.58;w(n,he,b+(t()-.5)*.75,C,P,F,q,!0)}let S=30.8,I=68;for(let X=0;X<I;X++){let he=(X+.5)/I*Math.PI*2,te=Math.atan2(Math.sin(he),Math.cos(he)),C=Math.abs(te-R(3))<R(15)?-5.65+t()*.65:-5.05+t()*1.15,P=1.85+t()*1.15;w(i,he,S+(t()-.5)*.85,C,P,t()>.78,t()>.66,!1)}d.dispose(),f.dispose(),g.dispose(),_.dispose(),m.dispose();let N=(X,he,te,ue)=>({mat:new dt({uniforms:{uOpacity:{value:0},uDarkCol:{value:new ce(X)},uMistCol:{value:new ce(he)},uMistAmt:{value:te}},transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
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
      `}),renderOrder:ue}),A=N(2300964,9265990,.76,-4),k=N(3813176,10646610,.86,-5),U=new D(dn(n,!1),A.mat);U.name="steampunk-skyline-near",U.renderOrder=A.renderOrder,n.forEach(X=>X.dispose());let j=new D(dn(i,!1),k.mat);j.name="steampunk-skyline-far",j.renderOrder=k.renderOrder,i.forEach(X=>X.dispose());let W=new at({color:16765562,transparent:!0,opacity:0,fog:!1,toneMapped:!1}),V=new D(dn(o,!1),W);V.name="steampunk-skyline-windows",V.renderOrder=-3,o.forEach(X=>X.dispose());let ee=new at({color:14261851,transparent:!0,opacity:0,fog:!1,depthWrite:!1,blending:ut}),ie=new D(dn(r,!1),ee);return ie.name="steampunk-skyline-glass",ie.renderOrder=-3,r.forEach(X=>X.dispose()),e(U),e(j),e(V),e(ie),s.add(j,U,ie,V),{nearMat:A.mat,farMat:k.mat,winMat:W,glassMat:ee}}function Bp(s,e,t){let n=new Pe;n.name="steampunk-sky-360",n.visible=!1,t(n),s.add(n);let i={uOpacity:{value:0},uTime:{value:0}},o=new dt({uniforms:i,side:Dt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new D(new Je(42,48,32),o);r.name="steampunk-sky-dome",r.renderOrder=-10,n.add(r);let a=Wx(),l=780,c=new Float32Array(l*3),h=new Float32Array(l),u=new Float32Array(l),d=Uu(189212);for(let W=0;W<l;W++){let V=d()*Math.PI*2,ee=-.14+Math.pow(d(),.78)*1.1,ie=Math.sqrt(Math.max(1e-4,1-ee*ee)),X=39.2;c[W*3]=Math.sin(V)*ie*X,c[W*3+1]=ee*X,c[W*3+2]=-Math.cos(V)*ie*X;let he=d()>.9;h[W]=he?.55+d()*.42:.16+d()*.24,u[W]=d()*Math.PI*2}let f=new $e;f.setAttribute("position",new et(c,3)),f.setAttribute("aSize",new et(h,1)),f.setAttribute("aPhase",new et(u,1));let g={uOpacity:{value:0},uTime:{value:0},uMap:{value:a},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,1.75):1}},_=new dt({uniforms:g,transparent:!0,depthWrite:!1,fog:!1,blending:ut,vertexShader:`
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
    `}),m=new Rt(f,_);m.name="steampunk-sky-stars",m.renderOrder=-9,n.add(m);let p={astrolabe:Xx(),roman:Yx(),gear:jx()},E=(W,V,ee=15911293)=>new dt({uniforms:{uMap:{value:W},uOpacity:{value:0},uBaseOp:{value:V},uTint:{value:new ce(ee)}},transparent:!0,depthWrite:!1,side:ct,fog:!1,blending:ut,vertexShader:`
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
      `}),M=W=>W*Math.PI/180,y=[{kind:"astrolabe",a:M(0),r:35.4,y:-1.85,size:17.8,speed:.015,op:.38,tint:16043908},{kind:"roman",a:M(-26.5),r:34.4,y:-1.35,size:11.8,speed:-.024,op:.32,tint:15251824},{kind:"gear",a:M(-45),r:35.8,y:1.55,size:8.6,speed:.036,op:.24,tint:14262614},{kind:"gear",a:M(21.5),r:34.8,y:2.35,size:9.2,speed:-.032,op:.29,tint:14855778},{kind:"gear",a:M(27.5),r:33.8,y:-3.25,size:7,speed:.044,op:.26,tint:14459992},{kind:"roman",a:M(41.5),r:34.3,y:-.45,size:12.6,speed:-.02,op:.32,tint:15449460},{kind:"gear",a:M(65),r:35.5,y:1.95,size:8.4,speed:.035,op:.25,tint:14657628},{kind:"astrolabe",a:M(90),r:35.2,y:-1.65,size:15.8,speed:.016,op:.34,tint:15911552},{kind:"roman",a:M(118),r:34.5,y:-.95,size:11.4,speed:-.024,op:.3,tint:15251566},{kind:"gear",a:M(144),r:35.6,y:1.85,size:8.8,speed:.034,op:.26,tint:14460250},{kind:"astrolabe",a:M(178),r:35.4,y:-1.75,size:16.8,speed:-.016,op:.36,tint:16043908},{kind:"roman",a:M(-152),r:34.4,y:-1.05,size:11.8,speed:.022,op:.3,tint:15382896},{kind:"gear",a:M(-128),r:35.2,y:1.95,size:8.6,speed:-.035,op:.25,tint:14591580},{kind:"astrolabe",a:M(-92),r:35.2,y:-1.55,size:15.6,speed:.017,op:.34,tint:15911552},{kind:"roman",a:M(-67),r:34.5,y:-1.15,size:10.8,speed:-.026,op:.29,tint:15119980},{kind:"gear",a:M(-14),r:36.2,y:2.95,size:6.4,speed:.042,op:.21,tint:14459992}],T=new gt(1,1),w=[];for(let W of y){let V=p[W.kind];if(!V)continue;let ee=new Pe,ie=Math.sin(W.a)*W.r,X=-Math.cos(W.a)*W.r;ee.position.set(ie,W.y,X),ee.lookAt(0,W.y,0);let he=E(V,W.op,W.tint),te=new D(T,he);te.scale.set(W.size,W.size,1),te.renderOrder=-7,ee.add(te),n.add(ee),w.push({mesh:te,mat:he,speed:W.speed,basePhase:W.a*1.7})}let b=qx(n,t),R={uOpacity:{value:0},uTime:{value:0}},x=new dt({uniforms:R,side:Dt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),v=new D(new Xe(26.8,26.8,7.6,64,1,!0),x);v.name="steampunk-horizon-mist",v.position.y=-7,v.renderOrder=-3,n.add(v);let S=220,I=new Float32Array(S*3),N=[],A=Uu(189911);for(let W=0;W<S;W++){let V=A()*Math.PI*2,ee=17.5+A()*8.5,ie=-5.5+A()*14;I[W*3]=Math.sin(V)*ee,I[W*3+1]=ie,I[W*3+2]=-Math.cos(V)*ee,N.push({a:V,r:ee,y0:ie,vy:.28+A()*.46,sway:.35+A()*.65,phase:A()*Math.PI*2})}let k=new $e;k.setAttribute("position",new et(I,3));let U=new kt({color:16765304,map:e||a,size:.28,transparent:!0,opacity:0,blending:ut,depthWrite:!1,fog:!1}),j=new Rt(k,U);return j.name="steampunk-embers",j.renderOrder=-2,n.add(j),{skyRoot:n,update(W,V,ee,ie=1){let X=W&&V>.01;if(n.visible=X,!X)return;let he=Math.max(0,Math.min(1,V)),te=.35+Math.max(0,ie)*.65;i.uOpacity.value=he,i.uTime.value=ee,g.uOpacity.value=he,g.uTime.value=ee;for(let ue=0;ue<w.length;ue++){let C=w[ue];C.mat.uniforms.uOpacity.value=he,C.mesh.rotation.z=C.basePhase+ee*C.speed*te}b.nearMat.uniforms.uOpacity.value=he,b.farMat.uniforms.uOpacity.value=he*.9,b.winMat.opacity=he*(.78+Math.sin(ee*1.6)*.06),b.glassMat.opacity=he*.16,R.uOpacity.value=he,R.uTime.value=ee,U.opacity=he*.62;for(let ue=0;ue<S;ue++){let C=N[ue],P=(C.y0+5.5+ee*C.vy)%14-5.5,F=C.a+Math.sin(ee*.45+C.phase)*.018*C.sway;I[ue*3]=Math.sin(F)*C.r,I[ue*3+1]=P,I[ue*3+2]=-Math.cos(F)*C.r}k.attributes.position.needsUpdate=!0}}}function ys(s,e,t=.65,n=2.6){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow"))&&(i.add(r.uuid),e.push({mat:r,day:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?1.45:t,night:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?3.2:n}))})}function _s(s){let e=Ve(s,0,1),t=.85;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}function kp(s){let{spAssets:e,leftTerrain:t,rightTerrain:n,leftArch:i,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,paperTrainResult:g,trackCurve:_,EXPLODED_LAYERS:m,emissiveWindows:p,localLights:E,glowHaloMap:M,markEntity:y,markIgnore:T}=s;if(!e)return{available:!1,update(){},getTrainChimneyAnchor:()=>null,getMorphSmokeBurst:()=>{}};let w=[],b=[],R=[],x=Ge(e.treeClockwork,"SP_TreePlaza_Left"),v=Ge(e.treeClockwork,"SP_TreePlaza_Right");x&&(x.position.set(0,0,-.35),x.visible=!1,T(x),t.add(x)),v&&(v.position.set(0,0,-.35),v.visible=!1,T(v),n.add(v));let S=c?.treeSpinGroup||c?.treeWrap,I=Ge(e.treeClockwork,"SP_TreeCollar_Root",!1),N=[],A=[],k=new ce(16118506),U=new ce(14198856),j=new ce,W=(H,$,J,_e,Re,re,Oe)=>{if(!M||!H)return;let We=new $t({map:M,color:re,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),lt=new Zt(We);lt.position.set($,J,_e),lt.scale.set(Re,Re,1),T(lt),H.add(lt),Oe.push({mat:We,baseScale:Re})};if(I&&S){I.position.set(0,0,0),I.visible=!1,T(I),ys(I,w,1.55,3.4);let H=[.44,-.58,.72];for(let $=0;$<3;$++){let J=I.getObjectByName(`SP_Collar_Gear_${$}`);J&&b.push({obj:J,axis:"y",speed:H[$]})}for(let $=0;$<4;$++){let J=I.getObjectByName(`SP_Collar_SatGear_${$}`);J&&b.push({obj:J,axis:"y",speed:$%2===0?-1.25:1.25})}for(let $=0;$<4;$++){let J=$/4*Math.PI*2+Math.PI*.25;W(I,Math.cos(J)*1.1,1.58,-Math.sin(J)*1.1,.82,16762467,N)}S.add(I)}let V=Ge(e.treeClockwork,"SP_Orrery_Root",!1),ee=[];if(V&&S){V.position.set(0,3.98,0),V.visible=!1,T(V),ys(V,w,1.65,3.6);for(let J=0;J<3;J++){let _e=V.getObjectByName(`SP_Orrery_Ring_${J}`);_e&&ee.push({obj:_e,speed:J===0?.72:J===1?-.48:.3})}let H=V.getObjectByName("SP_Orrery_SideGear_0");H&&b.push({obj:H,axis:"x",speed:1.4}),W(V,0,.76,0,1.18,16769686,A);let $=V.getObjectByName("SP_Orrery_Sun");$&&W($,0,0,0,.92,16759362,A),S.add(V)}let ie=Ge(e.bridgeGears,"SP_PondBridge_Root"),X=[];if(ie){ie.position.set(-4.08,.04,.88),ie.rotation.y=.52,ie.scale.setScalar(.92),ie.visible=!1;let H=new Map;ie.traverse($=>{if($.isMesh&&($.castShadow=!0,$.material)){if(!H.has($.material.uuid)){let J=$.material.clone();J.emissive=new ce(13211200),J.emissiveIntensity=0,H.set($.material.uuid,J),X.push(J)}$.material=H.get($.material.uuid)}}),T(ie),t.add(ie)}let he=[];[{x:-1.42,z:.96,node:"SP_GroundGear_M",s:.72,speed:.42},{x:-1.08,z:1.18,node:"SP_GroundGear_S",s:.7,speed:-.66},{x:1.46,z:1.12,node:"SP_GroundGear_M",s:.72,speed:-.44},{x:1.8,z:.86,node:"SP_GroundGear_S",s:.68,speed:.68}].forEach((H,$)=>{let J=Ge(e.bridgeGears,H.node);J&&(J.position.set(H.x,.014,H.z),J.scale.setScalar(H.s),J.visible=!1,T(J),(H.x<0?t:n).add(J),b.push({obj:J,axis:"y",speed:H.speed}),he.push({obj:J,baseScale:H.s,baseY:.014,delay:$*.08}))});let ue=[],C=h?.cottageNodes||[],P=["A","B","C","A"];C.forEach((H,$)=>{let J=P[$%P.length],_e=Ge(e.cottageKit,`SP_Cottage_Wall_${J}`);if(_e){_e.visible=!1,T(_e);let Re=_e.getObjectByName("SP_Cottage_HandM");Re&&b.push({obj:Re,axis:"z",speed:-.22});for(let re of["SP_Cottage_Gear_0","SP_Cottage_Gear_1","SP_Cottage_Gear_2"]){let Oe=_e.getObjectByName(re);Oe&&b.push({obj:Oe,axis:"z",speed:re.endsWith("1")?-.78:.56})}H.root.add(_e),ue.push({obj:_e,baseScale:1,baseY:0,delay:$*.06,mode:"scale"})}if(H.roofLocal){let Re=Ge(e.cottageKit,`SP_Cottage_Roof_${J}`);Re&&(Re.visible=!1,T(Re),H.roofLocal.add(Re),ue.push({obj:Re,baseScale:1,baseY:0,delay:.05+$*.06,mode:"scale"}))}});let F=Ge(e.carouselWindmill,"SP_Carousel_GearKit");if(F&&d?.root){F.visible=!1,T(F);let H=F.getObjectByName("SP_Carousel_RingGear");H&&b.push({obj:H,axis:"y",speed:.36}),d.root.add(F),ue.push({obj:F,baseScale:1,baseY:0,delay:.08,mode:"scaleY"})}let q=Ge(e.carouselWindmill,"SP_Windmill_Root",!1),se=null;q&&(q.position.set(6.55,.02,-3.95),q.rotation.y=-.65,q.scale.setScalar(.76),q.visible=!1,T(q),ys(q,w,.72,2.5),se=q.getObjectByName("SP_Windmill_Rotor"),o.add(q));let ye=[],ne=u?.woodPoles||[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([H,$],J)=>{let _e=Ge(e.bridgeGears,"SP_Market_GearPole",!1);if(!_e)return;_e.position.set(H,0,$),_e.rotation.y=H<0?.25:-.25,_e.visible=!1,T(_e);let Re=_e.getObjectByName("SP_Market_PoleGear");Re&&b.push({obj:Re,axis:"z",speed:J%2===0?.85:-.85}),u.marketRoot.add(_e),ye.push({obj:_e,delay:J*.06})});let de=new Pe;de.visible=!1;let L=Ge(e.train,"SP_Train_Engine",!1),ae=[],Q=[];if(L){de.add(L),ys(L,w,.65,2.5);for(let J=0;J<6;J++){let _e=L.getObjectByName(`SP_Train_Wheel_${J}`);_e&&ae.push(_e)}let H=L.getObjectByName("SP_Train_Rod_L"),$=L.getObjectByName("SP_Train_Rod_R");H&&Q.push(H),$&&Q.push($)}let Z=new wt;Z.position.set(0,.96,.43),de.add(Z);let pe=new Pe;pe.visible=!1;let we=Ge(e.train,"SP_Train_Tender");we&&pe.add(we);let Ce=["SP_Train_Coach_0","SP_Train_Coach_1"].map(H=>{let $=new Pe;$.visible=!1;let J=Ge(e.train,H,!1);return J&&($.add(J),ys(J,w,.7,2.4)),$}),z=[{obj:de,offset:0},{obj:pe,offset:.96},{obj:Ce[0],offset:2.02},{obj:Ce[1],offset:3.3}];z.forEach(H=>{T(H.obj),a.add(H.obj)});let B=_.getLength(),me=new Pe;me.name="steampunk-aerial-fleet",me.visible=!1,T(me),l.add(me);let ve=Ge(e.aerialFleet,"SP_Airship_Root",!1),Se=[];if(ve){ve.scale.setScalar(1.06),ve.position.set(3.2,6.25,-3.55),ve.rotation.y=-.58,ys(ve,w,.85,2.6);for(let H of["SP_Airship_PropRear","SP_Airship_PropL","SP_Airship_PropR"]){let $=ve.getObjectByName(H);$&&Se.push($)}me.add(ve),R.push({obj:ve,basePos:ve.position.clone(),baseScale:1.06,ampY:.22,freq:.65,phase:.4,rotAmp:.032})}[{node:"SP_Balloon_Teal",pos:[-7.35,4.75,-4.35],s:.96,phase:0},{node:"SP_Balloon_Red",pos:[-5.35,5.85,-4.65],s:1.22,phase:1.9},{node:"SP_Balloon_Purple",pos:[7.15,5,-3.45],s:1.1,phase:3.4}].forEach(H=>{let $=Ge(e.aerialFleet,H.node,!1);$&&($.position.set(...H.pos),$.scale.setScalar(H.s),ys($,w,1.35,3.2),me.add($),R.push({obj:$,basePos:$.position.clone(),baseScale:H.s,ampY:.25,freq:.58,phase:H.phase,rotAmp:.038}))});let Te=[];[{pos:[-2.85,6.05,-2.55],rotY:.68,s:1.02,phase:.2},{pos:[5.45,5.85,-3.2],rotY:-.78,s:.86,phase:2.4}].forEach(H=>{let $=Ge(e.aerialFleet,"SP_MechBird_Root",!1);if(!$)return;$.position.set(...H.pos),$.rotation.y=H.rotY,$.scale.setScalar(H.s),ys($,w,1.1,2.8);let J=$.getObjectByName("SP_Bird_WingL"),_e=$.getObjectByName("SP_Bird_WingR"),Re=$.getObjectByName("SP_Bird_BackGear");Re&&b.push({obj:Re,axis:"y",speed:2}),me.add($),Te.push({obj:$,wingL:J,wingR:_e,basePos:$.position.clone(),baseScale:H.s,phase:H.phase,baseRotY:H.rotY})});let xe=72,De=new Float32Array(xe*3),Y=new Float32Array(xe*3),Ie=new $e;Ie.setAttribute("position",new et(De,3));let Be=new kt({color:16043388,size:.19,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),Fe=new Rt(Ie,Be);T(Fe),l.add(Fe);let ke=0,Ue=0,Me=()=>{Ue=1.05;for(let H=0;H<xe;H++){let $=Math.random()*Math.PI*2,J=.6+Math.random()*5;De[H*3]=Math.cos($)*J,De[H*3+1]=.3+Math.random()*2.5,De[H*3+2]=Math.sin($)*J*.72,Y[H*3]=(Math.random()-.5)*.45,Y[H*3+1]=.9+Math.random()*1.8,Y[H*3+2]=(Math.random()-.5)*.45}Ie.attributes.position.needsUpdate=!0},oe=Bp(l,M,T);return{available:!0,getTrainChimneyAnchor:()=>Z,triggerMorphBurst:Me,setPrewarmVisible(H){x&&(x.visible=H),v&&(v.visible=H),I&&(I.visible=H),V&&(V.visible=H),ie&&(ie.visible=H),he.forEach($=>$.obj.visible=H),ue.forEach($=>$.obj.visible=H),ye.forEach($=>$.obj.visible=H),q&&(q.visible=H),z.forEach($=>$.obj.visible=H),me.visible=H,oe.skyRoot.visible=H},update(H){let{progress:$,dt:J,elapsed:_e,nightFactor:Re,speedFactor:re,openAngleDeg:Oe,explodedAmt:We,trainProgress:lt,windmillAngle:ot}=H,ht=wl($),Jt=Oe>=166,on=Oe>20;Math.abs($-ke)>.002&&Ue<.25&&Me(),ke=$;let Qt=_s(ht.core),rn=on&&ht.core>.01;if(x&&(x.visible=rn,x.scale.set(Ae(.9,1,Qt),Math.max(.01,Qt),Ae(.9,1,Qt))),v&&(v.visible=rn,v.scale.set(Ae(.9,1,Qt),Math.max(.01,Qt),Ae(.9,1,Qt))),c?.waistTier?.length){let Ne=Ve(1-ht.core*1.15,0,1),O=Ae(.38,1,Ne);c.waistTier.forEach(K=>{K.visible=ht.core<.85,K.scale.set(O,Ae(.6,1,Ne),O)})}if(c?.setWaistClearance&&c.setWaistClearance(ht.core),I&&(I.visible=rn,I.scale.set(Ae(.35,1,Qt),Ae(.42,1,Qt),Ae(.35,1,Qt))),N.forEach((Ne,O)=>{let K=.86+Math.sin(_e*5.2+O*1.7)*.14;Ne.mat.opacity=ht.core*.68*K}),V){let Ne=_s(ht.orrery);V.visible=on&&ht.orrery>.01,V.scale.setScalar(Math.max(.01,Ne*1.12)),V.position.y=Ae(3.58,3.98,Ve(Ne,0,1.08))}A.forEach((Ne,O)=>{let K=.9+Math.sin(_e*2.8+O*2.1)*.1;Ne.mat.opacity=ht.orrery*.72*K}),ee.forEach(Ne=>{Ne.obj.rotation.y+=J*Ne.speed*(.25+re*.75)});let pt=ht.bridge??ht.ground;if(ie){let Ne=_s(pt);if(ie.visible=on&&pt>.01,ie.visible){ie.scale.set(.92*Math.max(.01,Ne),.92*Math.max(.01,Ve(pt*1.15,0,1)),.92*Math.max(.01,Ne)),ie.position.y=.04-(1-Ve(pt,0,1))*.12;let O=pt>.1&&pt<.9?Math.sin(pt*Math.PI)*.55:0;X.forEach(K=>K.emissiveIntensity=O)}}he.forEach(Ne=>{let O=Ve((ht.ground-Ne.delay)/Math.max(.08,1-Ne.delay),0,1),K=_s(O);Ne.obj.visible=on&&O>.01,Ne.obj.visible&&(Ne.obj.scale.setScalar(Math.max(.005,Ne.baseScale*K)),Ne.obj.position.y=Ne.baseY-(1-Ve(O,0,1))*.06)}),ue.forEach(Ne=>{let O=Ve((ht.buildings-Ne.delay)/Math.max(.08,1-Ne.delay),0,1),K=_s(O);Ne.obj.visible=on&&O>.01,Ne.obj.visible&&(Ne.mode==="scaleY"?Ne.obj.scale.set(Ne.baseScale,Math.max(.01,Ne.baseScale*K),Ne.baseScale):Ne.obj.scale.setScalar(Math.max(.01,Ne.baseScale*K)))});let Sn=ht.market??ht.buildings;if(ye.forEach(Ne=>{let O=Ve((Sn-Ne.delay)/Math.max(.1,1-Ne.delay),0,1),K=_s(O);Ne.obj.visible=on&&O>.02,Ne.obj.visible&&Ne.obj.scale.set(1,Math.max(.01,K),1)}),q){let Ne=Ve((ht.buildings-.12)/.88,0,1);q.visible=on&&Ne>.02,q.scale.setScalar(.76*Math.max(.01,_s(Ne))),se&&(se.rotation.z=-ot)}let an=ht.trainSteam,ft=an>.015;z.forEach(Ne=>{let O=((lt-Ne.offset/B)%1+1)%1,K=_.getPointAt(O),Ee=_.getTangentAt(O),be=Jt?We>.05?K.x<0?r:a:l:K.x<0?r:a;Ne.obj.parent!==be&&be.add(Ne.obj);let ge=!Jt&&Math.abs(K.x)<.98;Ne.obj.visible=Oe>35&&!ge&&ft,Ne.obj.scale.setScalar(1.22*Math.max(.01,an));let ze=be===l?K.y+.02+We*m[4].offsetY:K.y+.02;Ne.obj.position.set(K.x,ze,K.z),Ne.obj.rotation.set(0,Math.atan2(Ee.x,Ee.z),0)});let Pt=_e*5.2*re;ae.forEach(Ne=>Ne.rotation.x=Pt),Q.forEach(Ne=>{Ne.position.y=.14+Math.sin(Pt)*.04,Ne.position.z=.02+Math.cos(Pt)*.045});let Ut=Math.max(.15,re);b.forEach(Ne=>{Ne.obj.rotation[Ne.axis]+=J*Ne.speed*Ut});let xn=Oe>140&&ht.aerial>.01;if(me.visible=xn,xn){let Ne=Ve(ht.aerial,0,1),O=_s(Ne);R.forEach((K,Ee)=>{let be=Math.sin(_e*K.freq+K.phase);K.obj.scale.setScalar(Math.max(.01,K.baseScale*O)),K.obj.position.y=Ae(K.basePos.y+.9,K.basePos.y,Ne)+be*K.ampY,K.obj.position.x=K.basePos.x+Math.sin(_e*.35+Ee*1.7)*.22,K.obj.rotation.z=Math.sin(_e*.55+K.phase)*K.rotAmp}),Se.forEach((K,Ee)=>{K.rotation.z+=J*(Ee===0?9.5:13)*Ut}),Te.forEach(K=>{let Ee=Math.sin(_e*5.8+K.phase)*.52;K.wingL&&(K.wingL.rotation.z=Ee),K.wingR&&(K.wingR.rotation.z=-Ee),K.obj.scale.setScalar(Math.max(.01,K.baseScale*O)),K.obj.position.y=Ae(K.basePos.y+.8,K.basePos.y,Ne)+Math.sin(_e*1.4+K.phase)*.2,K.obj.position.x=K.basePos.x+Math.cos(_e*.45+K.phase)*.36,K.obj.rotation.y=K.baseRotY+Math.sin(_e*.45+K.phase)*.14})}let ri=H.skyOpacity!==void 0?H.skyOpacity:ht.sky??ht.atmosphere,Yn=Oe>90&&ri>.01;oe.update(Yn,ri,_e,Ut);let St=Ve($*1.25,0,1);if(w.forEach(Ne=>{Ne.mat.emissiveIntensity=Ae(Ne.day,Ne.night,Re)*Math.max(.2,St)}),Ue>0){Ue=Math.max(0,Ue-J),Fe.visible=!0,Be.opacity=Math.min(.85,Ue*1);for(let Ne=0;Ne<xe;Ne++)De[Ne*3]+=Y[Ne*3]*J,De[Ne*3+1]+=Y[Ne*3+1]*J,De[Ne*3+2]+=Y[Ne*3+2]*J;Ie.attributes.position.needsUpdate=!0}else Fe.visible=!1}}}var bl=new G(.6614,-.7466,.0719).normalize(),$x=[{glyph:"\u264C",glyphPos:[-.56,.66],glyphColor:"#f7d282",x:-5.75,y:3.1,z:-14,s:1.24,hero:!0,lineColor:16107636,starColor:16775396,pts:[[-1.62,-.74,1.28],[-.98,.04,1.06],[-.66,-.46,.9],[-.78,-.92,.74],[-.46,-1.32,.78],[.24,.42,1.18],[.68,.24,.8],[.88,-.2,1.34],[.14,.82,.84],[.58,1.26,1.04],[1.36,1.56,.76],[1.32,1.12,.68],[.94,1.02,.72]],edges:[[0,1],[1,5],[5,6],[6,7],[7,2],[2,0],[2,3],[3,4],[5,8],[8,9],[9,10],[10,11],[11,12],[12,9]]},{glyph:"\u264E",glyphPos:[-.08,-.02],glyphColor:"#f5c28e",x:6.15,y:2.95,z:-14,s:1.22,hero:!0,lineColor:15906950,starColor:16774888,pts:[[.02,1.2,1.34],[1.06,.48,1.18],[-.54,.46,.84],[-1.12,.16,1.06],[-1.4,.48,.72],[.72,-.48,1.14],[-.22,-.84,.92],[-.32,-1.2,.74]],edges:[[0,1],[0,2],[2,3],[3,4],[0,5],[1,5],[5,6],[6,7]]},{x:-11.4,y:3.95,z:-13,s:.82,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-1.35,.25,.92],[-.45,.05,1.18],[.42,.35,.96],[1.15,-.25,.84],[-.85,-.58,.88]],edges:[[0,1],[1,2],[2,3],[1,4]]},{x:-10.8,y:1.35,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.95,.45,.96],[-.25,.75,1.08],[.55,.38,.92],[.15,-.42,1.02],[-.68,-.52,.86],[.95,-.25,.82]],edges:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,5]]},{x:11.4,y:4,z:-13,s:.8,hero:!1,lineColor:8237800,starColor:14480127,pts:[[-.85,.55,.92],[-.08,.12,1.2],[.82,.62,1.06],[.18,-.68,.92],[.95,-.45,.84]],edges:[[0,1],[1,2],[1,3],[3,4]]},{x:10.9,y:1.45,z:-13.6,s:.76,hero:!1,lineColor:7513822,starColor:13954815,pts:[[-.92,-.42,.88],[-.28,.12,.96],[.26,-.06,1.16],[.76,.52,.94],[1.15,.22,.82],[.55,-.68,.86]],edges:[[0,1],[1,2],[2,3],[3,4],[2,5]]},{x:-16,y:2.85,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.05,-.38,.96],[-.15,.22,1.24],[.88,.62,1.05],[.35,-.42,.94],[-.22,-.88,.85]],edges:[[0,1],[1,2],[1,3],[3,4],[0,3]]},{x:16,y:2.95,z:.8,s:.92,hero:!1,lineColor:8697580,starColor:15004927,pts:[[-1.08,.32,1.02],[-.28,.58,1.2],[.42,.12,.98],[1.05,-.35,.9],[.22,-.72,.92]],edges:[[0,1],[1,2],[2,3],[2,4]]},{x:-6.2,y:3.15,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-1.02,.28,.98],[-.22,.65,1.22],[.48,.16,1.04],[1.08,-.28,.88],[.12,-.58,.92]],edges:[[0,1],[1,2],[2,3],[1,4],[4,2]]},{x:6.4,y:3.05,z:14.4,s:.92,hero:!1,lineColor:8960238,starColor:15136255,pts:[[-.92,-.28,.94],[-.18,.56,1.24],[.62,.42,1.06],[.92,-.36,.92],[-.08,-.74,.88]],edges:[[0,1],[1,2],[2,3],[3,0],[0,4]]}];function Kx(){if(typeof document>"u")return null;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n,i,0,n,i,n*.72);o.addColorStop(0,"rgba(255,255,252,0.88)"),o.addColorStop(.14,"rgba(255,244,218,0.44)"),o.addColorStop(.38,"rgba(204,224,255,0.11)"),o.addColorStop(1,"rgba(0,0,0,0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=n*.95,a=n*.86,l=n*.095;t.beginPath(),t.moveTo(n,i-r),t.quadraticCurveTo(n+l,i-l,n+a,i),t.quadraticCurveTo(n+l,i+l,n,i+r),t.quadraticCurveTo(n-l,i+l,n-a,i),t.quadraticCurveTo(n-l,i-l,n,i-r),t.closePath();let c=t.createRadialGradient(n,i,0,n,i,r);c.addColorStop(0,"rgba(255,255,255,1.0)"),c.addColorStop(.24,"rgba(255,252,244,0.98)"),c.addColorStop(.68,"rgba(255,238,205,0.72)"),c.addColorStop(1,"rgba(255,230,192,0.0)"),t.fillStyle=c,t.fill();let h=t.createRadialGradient(n,i,0,n,i,n*.16);h.addColorStop(0,"rgba(255,255,255,1.0)"),h.addColorStop(.55,"rgba(255,254,248,0.92)"),h.addColorStop(1,"rgba(255,250,235,0.0)"),t.fillStyle=h,t.beginPath(),t.arc(n,i,n*.16,0,Math.PI*2),t.fill();let u=new Xt(e);return u.colorSpace=vt,u}function Zx(s,e="#f8dc9e"){if(typeof document>"u")return null;let t=256,n=document.createElement("canvas");n.width=n.height=t;let i=n.getContext("2d");i.clearRect(0,0,t,t),i.textAlign="center",i.textBaseline="middle";let o=`${s}\uFE0E`;i.font='300 132px "Segoe UI Symbol", "Apple Symbols", "Cambria Math", Georgia, serif',i.shadowColor=e,i.shadowBlur=22,i.fillStyle=e,i.globalAlpha=.88,i.fillText(o,t*.5,t*.52),i.shadowBlur=6,i.fillStyle="#fff9ee",i.globalAlpha=.96,i.fillText(o,t*.5,t*.52);let r=new Xt(n);return r.colorSpace=vt,r}function Jx(){let s=new Je(42,64,48),e={uTime:{value:0},uOpacity:{value:0},uMwNormal:{value:bl.clone()}},t=new dt({uniforms:e,side:Dt,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `});return{mesh:new D(s,t),uniforms:e}}function Qx(s,e,t=.092,n=1.56){let i=[],o=[],r=[],a=0;for(let[u,d]of e){let f=d[0]-u[0],g=d[1]-u[1],_=Math.hypot(f,g)+1e-6,m=-g/_*t,p=f/_*t;i.push(u[0]-m,u[1]-p,0,u[0]+m,u[1]+p,0,d[0]+m,d[1]+p,0,d[0]-m,d[1]-p,0),o.push(0,0,0,1,1,1,1,0),r.push(a,a+1,a+2,a,a+2,a+3),a+=4}let l=new $e;l.setAttribute("position",new Ze(i,3)),l.setAttribute("uv",new Ze(o,2)),l.setIndex(r);let c={uColor:{value:new ce(s)},uOpacity:{value:0},uBoost:{value:n}},h=new dt({uniforms:c,transparent:!0,depthWrite:!1,blending:ut,toneMapped:!1,side:ct,vertexShader:`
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
    `});return{mesh:new D(l,h),uniforms:c}}function eE(s,e,t){let n=new gt(e,t);n.translate(e*.5,0,0);let i={uColor:{value:new ce(s)},uOpacity:{value:0}},o=new dt({uniforms:i,transparent:!0,depthWrite:!1,blending:ut,toneMapped:!1,side:ct,vertexShader:`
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
    `}),r=new D(n,o);return r.visible=!1,{mesh:r,uniforms:i}}function Op(s,e,t){let n=new Pe;n.name="zodiac-celestial-sky",n.visible=!1,t(n),s.add(n);let i=Kx()||e,o=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,r=Jx();r.mesh.renderOrder=-10,n.add(r.mesh);let a=1500,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a),u=new Float32Array(a),d=20261223,f=()=>(d=d*1664525+1013904223>>>0,d/4294967296),g=[new ce(16775920),new ce(14085887),new ce(16572590),new ce(15325439)],_=[new ce(16776694),new ce(10941183),new ce(16770744),new ce(16176383)],m=new G(0,0,1).cross(bl).normalize(),p=new G().crossVectors(bl,m).normalize(),E=new G;for(let A=0;A<a;A++){let k=A<Math.floor(a*.45),U=A<16||A>=675&&A<697;if(k){let ee=0;do{let ie=f()*Math.PI*2,X=(f()+f()+f()-1.5)*.16;E.copy(m).multiplyScalar(Math.cos(ie)).addScaledVector(p,Math.sin(ie)).addScaledVector(bl,X).normalize(),ee++}while(E.y<-.34&&ee<8)}else{let ee=f()*Math.PI*2,ie=-.34+f()*1.32,X=Math.sqrt(Math.max(0,1-ie*ie));E.set(X*Math.cos(ee),ie,X*Math.sin(ee))}let j=32+f()*7;l[A*3]=E.x*j,l[A*3+1]=E.y*j,l[A*3+2]=E.z*j;let W=k?_:g,V=U&&k?A%2===0?_[1]:_[2]:W[Math.floor(f()*W.length)];c[A*3]=V.r,c[A*3+1]=V.g,c[A*3+2]=V.b,U?h[A]=1.05+f()*.65:k?h[A]=.14+Math.pow(f(),2.6)*.34:h[A]=.16+Math.pow(f(),2.4)*.38,u[A]=f()*Math.PI*2}[{x:-1.4,y:1.5,z:-26,col:10810623,size:1.75},{x:.4,y:3.1,z:-26.5,col:16775132,size:1.85},{x:2.1,y:4.9,z:-25.8,col:10416383,size:1.95},{x:1.5,y:2,z:-26.2,col:16770222,size:1.55},{x:-3.2,y:-.2,z:-26.4,col:16771258,size:1.6},{x:3.8,y:6.4,z:-25.5,col:11990271,size:1.65},{x:-.6,y:5.3,z:-26.8,col:16775654,size:1.45}].forEach((A,k)=>{let U=a-1-k;l[U*3]=A.x,l[U*3+1]=A.y,l[U*3+2]=A.z;let j=new ce(A.col);c[U*3]=j.r,c[U*3+1]=j.g,c[U*3+2]=j.b,h[U]=A.size,u[U]=k*1.15});let y=new $e;y.setAttribute("position",new et(l,3)),y.setAttribute("aColor",new et(c,3)),y.setAttribute("aSize",new et(h,1)),y.setAttribute("aPhase",new et(u,1));let T={uTime:{value:0},uOpacity:{value:0},uMap:{value:i},uPixelRatio:{value:o}},w=new dt({uniforms:T,transparent:!0,depthWrite:!1,blending:ut,toneMapped:!1,vertexShader:`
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
    `}),b=new Rt(y,w);b.renderOrder=-5,n.add(b);let R=[],x=[],v=[];$x.forEach(A=>{let k=new Pe;k.position.set(A.x,A.y,A.z),k.lookAt(0,A.y*.45,0);let U=A.edges.map(([C,P])=>[[A.pts[C][0]*A.s,A.pts[C][1]*A.s],[A.pts[P][0]*A.s,A.pts[P][1]*A.s]]),j=Qx(A.lineColor,U,A.hero?.078:.052,A.hero?1.42:1.05);j.mesh.renderOrder=-2,k.add(j.mesh),R.push({u:j.uniforms,hero:!!A.hero});let W=A.pts.length,V=new Float32Array(W*3),ee=new Float32Array(W),ie=new Float32Array(W);A.pts.forEach(([C,P,F=1],q)=>{V[q*3]=C*A.s,V[q*3+1]=P*A.s,V[q*3+2]=.03,ee[q]=(A.hero?1.14:.68)*F,ie[q]=q*1.53+A.x*.3});let X=new $e;X.setAttribute("position",new et(V,3)),X.setAttribute("aSize",new et(ee,1)),X.setAttribute("aPhase",new et(ie,1));let he={uTime:{value:0},uOpacity:{value:0},uColor:{value:new ce(A.starColor)},uMap:{value:i},uPixelRatio:{value:o},uBoost:{value:A.hero?1.52:1.08}},te=new dt({uniforms:he,transparent:!0,depthWrite:!1,blending:ut,toneMapped:!1,vertexShader:`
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
      `}),ue=new Rt(X,te);if(ue.renderOrder=-1,k.add(ue),x.push({u:he,hero:!!A.hero}),A.glyph){let C=Zx(A.glyph,A.glyphColor);if(C){let P=new $t({map:C,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1}),F=new Zt(P);F.position.set(A.glyphPos[0]*A.s,A.glyphPos[1]*A.s,.06),F.scale.set(1.36,1.36,1),F.renderOrder=0,k.add(F),v.push({mat:P,hero:!!A.hero})}}n.add(k)});let I=[{startX:-7.8,startY:3.15,vx:-3.2,vy:-1.55,z:-13.8,col:9368319,len:3.5,w:.3,dur:3,period:4.4,phase:.9},{startX:2.6,startY:4.45,vx:-3.4,vy:-1.6,z:-13.8,col:16769180,len:3.6,w:.29,dur:3.1,period:4.6,phase:2.1},{startX:11,startY:3.05,vx:-3.1,vy:-1.45,z:-13.6,col:16768162,len:3.3,w:.28,dur:3,period:4.5,phase:1.7},{startX:-14.8,startY:3.65,vx:.6,vy:-1.45,vz:3.1,z:-1.2,col:10154239,len:3.4,w:.29,dur:3,period:4.6,phase:1.5,side:!0},{startX:7.4,startY:3.75,vx:3.2,vy:-1.48,z:13.8,col:16769704,len:3.4,w:.29,dur:3,period:4.7,phase:2.7}].map(A=>{let k=eE(A.col,A.len,A.w);return A.side?(k.mesh.rotation.y=Math.PI*.5,k.mesh.rotation.z=Math.atan2(-A.vy,Math.hypot(A.vx,A.vz||0))):(k.mesh.rotation.z=Math.atan2(-A.vy,-A.vx),A.z>0&&(k.mesh.rotation.y=Math.PI)),k.mesh.renderOrder=1,n.add(k.mesh),{...A,...k}}),N={opacity:0};return{skyRoot:n,flareTex:i,update(A,k,U){n.visible=A,A&&(r.uniforms.uTime.value=U,r.uniforms.uOpacity.value=k,T.uTime.value=U,T.uOpacity.value=k*.96,R.forEach((j,W)=>{let V=.9+Math.sin(U*1.45+W*1.2)*.1;j.u.uOpacity.value=k*(j.hero?.95:.54)*V}),x.forEach(j=>{j.u.uTime.value=U,j.u.uOpacity.value=k*(j.hero?1:.64)}),v.forEach((j,W)=>{j.mat.opacity=k*(j.hero?.96:.62)*(.92+Math.sin(U*1.3+W)*.08)}),I.forEach(j=>{let W=(U+j.phase)%j.period;if(W<j.dur){let V=W/j.dur,ee=j.vz||0;j.mesh.position.set(j.startX+j.vx*V,j.startY+j.vy*V,j.z+ee*V);let ie=Math.sin(Math.pow(V,.85)*Math.PI);j.uniforms.uOpacity.value=k*ie*.96,j.mesh.visible=!0}else j.mesh.visible=!1}))},haloRing:{rotation:{z:0}},haloRingMat:N,hsMat:N,lineMats:[],starMats:[],nebulaMats:[],meteors:[]}}function gi(s,e,t=.72,n=2.8){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("StarGlow")||a.includes("CyanGlow")||a.includes("RibbonGlow")){i.add(r.uuid);let l=a.includes("StarGlow")||a.includes("CyanGlow"),c=a.includes("RibbonGlow");e.push({mat:r,day:l?1.65:c?.16:t,night:l?3.6:c?.34:n})}})}function kr(s){let e=Ve(s,0,1);return 1-Math.pow(1-e,3)}function tE(s,e,t){let n=new Pe;n.name="zodiac-pond-constellation",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let i=[[-.78,-.22],[-.42,.08],[-.14,-.18],[.18,.14],[.58,-.05],[.84,.24],[-.52,.38],[.02,.42],[.46,.36]],o=[[0,1],[1,2],[2,3],[3,4],[4,5],[1,6],[6,7],[7,3],[7,8],[8,4]],r=[];for(let[d,f]of o)r.push(i[d][0],0,i[d][1],i[f][0],0,i[f][1]);let a=new $e;a.setAttribute("position",new Ze(r,3));let l=new Tt({color:14676735,transparent:!0,opacity:0,blending:ut,depthWrite:!1});n.add(new Lt(a,l));let c=[];for(let[d,f]of i)c.push(d,.004,f);let h=new $e;h.setAttribute("position",new Ze(c,3));let u=new kt({color:16773822,map:e,size:.44,transparent:!0,opacity:0,blending:ut,depthWrite:!1});return n.add(new Rt(h,u)),s.add(n),{grp:n,lineMat:l,ptMat:u}}function Up(s){let{zodAssets:e,leftTerrain:t,rightTerrain:n,rightArch:i,leftArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,trackCurve:g,EXPLODED_LAYERS:_,glowHaloMap:m,bookCoverMat:p,markIgnore:E}=s;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Hr(0)};let M=[],y=[],T=[],w=(Q,Z,pe,we,Ce,z,B=.65)=>{if(!m||!Q)return;let me=new $t({map:m,color:z,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),ve=new Zt(me);ve.position.set(Z,pe,we),ve.scale.set(Ce,Ce,1),E(ve),Q.add(ve),T.push({mat:me,baseOp:B})},b=Ge(e.treeCelestial,"ZOD_TreePlaza_Left"),R=Ge(e.treeCelestial,"ZOD_TreePlaza_Right");b&&(b.position.set(0,0,-.35),b.visible=!1,E(b),t.add(b)),R&&(R.position.set(0,0,-.35),R.visible=!1,E(R),n.add(R));let x=c?.treeSpinGroup||c?.treeWrap,v=Ge(e.treeCelestial,"ZOD_TreeSpiral_Root",!1);if(v&&x){v.visible=!1,E(v),gi(v,M,1.15,2.8);let Q=v.getObjectByName("ZOD_OrbitRing_0"),Z=v.getObjectByName("ZOD_OrbitRing_1");Q&&y.push({obj:Q,axis:"y",speed:.42}),Z&&y.push({obj:Z,axis:"y",speed:-.58}),x.add(v)}let S=Ge(e.treeCelestial,"ZOD_StarTopper_Root",!1);if(S&&x){S.position.set(0,4.02,0),S.visible=!1,E(S),gi(S,M,1.55,3.6);let Q=S.getObjectByName("ZOD_Top_Star"),Z=S.getObjectByName("ZOD_OrbitRing_Top0"),pe=S.getObjectByName("ZOD_OrbitRing_Top1");Q&&y.push({obj:Q,axis:"y",speed:.68}),Z&&y.push({obj:Z,axis:"y",speed:-.82}),pe&&y.push({obj:pe,axis:"y",speed:.52}),w(S,0,.54,0,1.15,16770202,.22),x.add(S)}let I=tE(t,m,E),N=[],A=h?.cottageNodes||[],k=["A","B","C","A"];A.forEach((Q,Z)=>{let pe=k[Z%k.length],we=Ge(e.cottageKit,`ZOD_Cottage_Wall_${pe}`);if(we&&(we.visible=!1,E(we),gi(we,M,.9,2.8),Q.root.add(we),N.push({obj:we,baseScale:1,delay:Z*.06,mode:"scale"})),Q.roofLocal){let Ce=Ge(e.cottageKit,`ZOD_Cottage_Roof_${pe}`);if(Ce){Ce.visible=!1,E(Ce),gi(Ce,M,.9,2.8);let z=Ce.getObjectByName("ZOD_OrbitRing_CotB");z&&y.push({obj:z,axis:"y",speed:.75}),Q.roofLocal.add(Ce),N.push({obj:Ce,baseScale:1,delay:.05+Z*.06,mode:"scale"})}}});let U=Ge(e.carouselWindmill,"ZOD_Carousel_Kit");if(U&&d?.root){U.visible=!1,E(U);let Q=U.getObjectByName("ZOD_Carousel_RingGear");Q&&y.push({obj:Q,axis:"y",speed:.25}),d.root.add(U),N.push({obj:U,baseScale:1,delay:.06,mode:"scaleY"})}let j=Ge(e.carouselWindmill,"ZOD_Carousel_Canopy",!1);if(j&&(d?.deck||d?.root)){j.visible=!1,E(j),gi(j,M,1,2.8);let Q=j.getObjectByName("ZOD_Carousel_Crown");Q&&y.push({obj:Q,axis:"y",speed:.7}),(d.deck||d.root).add(j),N.push({obj:j,baseScale:1,delay:.1,mode:"scaleY"})}let W=Ge(e.carouselWindmill,"ZOD_Pegasus_Root",!1),V=null,ee=null;W&&(W.position.set(-4.8,.02,-2.3),W.rotation.y=.72,W.scale.setScalar(1.32),W.visible=!1,E(W),gi(W,M,1.2,3),V=W.getObjectByName("ZOD_Peg_WingL"),ee=W.getObjectByName("ZOD_Peg_WingR"),w(W,0,.45,0,.92,9287423,.42),o.add(W),N.push({obj:W,baseScale:1.32,delay:.14,mode:"scale"}));let ie=Ge(e.carouselWindmill,"ZOD_Windmill_Root",!1),X=null;ie&&(ie.position.set(6.55,.02,-3.95),ie.rotation.y=-.65,ie.scale.setScalar(.76),ie.visible=!1,E(ie),gi(ie,M,.85,2.7),X=ie.getObjectByName("ZOD_Windmill_Rotor"),i.add(ie));let he=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([Q,Z],pe)=>{let we=Ge(e.carouselWindmill,"ZOD_Market_StarPole",!1);if(!we)return;we.position.set(Q,0,Z),we.rotation.y=Q<0?.25:-.25,we.visible=!1,E(we),gi(we,M,1.3,3.2);let Ce=we.getObjectByName("ZOD_PoleStar");Ce&&y.push({obj:Ce,axis:"y",speed:pe%2===0?.95:-.95}),u.marketRoot.add(we),he.push({obj:we,delay:pe*.06})});let te=new Pe;te.visible=!1;let ue=Ge(e.train,"ZOD_Train_Engine",!1),C=[],P=[];if(ue){te.add(ue),gi(ue,M,.85,2.8);for(let pe=0;pe<6;pe++){let we=ue.getObjectByName(`ZOD_Train_Wheel_${pe}`);we&&C.push(we)}let Q=ue.getObjectByName("ZOD_Train_Rod_L"),Z=ue.getObjectByName("ZOD_Train_Rod_R");Q&&P.push(Q),Z&&P.push(Z)}let F=new Pe;F.visible=!1;let q=Ge(e.train,"ZOD_Train_Tender",!1);q&&(F.add(q),gi(q,M,1.25,3.2));let se=["ZOD_Train_Coach_0","ZOD_Train_Coach_1"].map(Q=>{let Z=new Pe;Z.visible=!1;let pe=Ge(e.train,Q,!1);return pe&&(Z.add(pe),gi(pe,M,.85,2.7)),Z}),ye=[{obj:te,offset:0},{obj:F,offset:.96},{obj:se[0],offset:2.02},{obj:se[1],offset:3.3}];ye.forEach(Q=>{E(Q.obj),a.add(Q.obj)});let ne=g.getLength(),de=Op(l,m,E),L=p?p.color.clone():null,ae=new ce(991044);return{available:!0,setPrewarmVisible(Q){b&&(b.visible=Q),R&&(R.visible=Q),v&&(v.visible=Q),S&&(S.visible=Q),I.grp.visible=Q,N.forEach(Z=>Z.obj.visible=Q),he.forEach(Z=>Z.obj.visible=Q),ie&&(ie.visible=Q),ye.forEach(Z=>Z.obj.visible=Q),de.skyRoot.visible=Q},update(Q){let{progress:Z,dt:pe,elapsed:we,nightFactor:Ce,speedFactor:z,openAngleDeg:B,explodedAmt:me,trainProgress:ve,windmillAngle:Se}=Q,le=Hr(Z),Te=B>=166,fe=B>20,xe=Z>.002;p&&L&&p.color.copy(L).lerp(ae,le.atmosphere);let De=kr(le.core),Y=xe&&fe&&le.core>.01;if(b&&(b.visible=Y,b.scale.set(Ae(.92,1,De),Math.max(.01,De),Ae(.92,1,De))),R&&(R.visible=Y,R.scale.set(Ae(.92,1,De),Math.max(.01,De),Ae(.92,1,De))),v&&(v.visible=Y,v.scale.set(Ae(.86,1,De),Math.max(.01,De),Ae(.86,1,De))),S){let oe=kr(le.topper);S.visible=xe&&fe&&le.topper>.01,S.scale.setScalar(Math.max(.01,oe*1.08)),S.position.y=Ae(3.75,4.02,oe)}if(I.grp.visible=xe&&fe&&le.pond>.01,I.grp.visible){let oe=.86+Math.sin(we*2.2)*.14;I.lineMat.opacity=le.pond*.94*oe,I.ptMat.opacity=le.pond*1*oe}if(N.forEach(oe=>{let H=Ve((le.buildings-oe.delay)/Math.max(.08,1-oe.delay),0,1),$=kr(H);oe.obj.visible=xe&&fe&&H>.01,oe.obj.visible&&(oe.mode==="scaleY"?oe.obj.scale.set(oe.baseScale,Math.max(.01,oe.baseScale*$),oe.baseScale):oe.obj.scale.setScalar(Math.max(.01,oe.baseScale*$)))}),W?.visible){let oe=Math.sin(we*2.4)*.16;V&&(V.rotation.z=oe),ee&&(ee.rotation.z=-oe)}if(he.forEach(oe=>{let H=Ve((le.market-oe.delay)/Math.max(.1,1-oe.delay),0,1),$=kr(H);oe.obj.visible=xe&&fe&&H>.02,oe.obj.visible&&oe.obj.scale.set(1,Math.max(.01,$),1)}),ie){let oe=Ve((le.buildings-.12)/.88,0,1);ie.visible=xe&&fe&&oe>.02,ie.scale.setScalar(.76*Math.max(.01,kr(oe))),X&&(X.rotation.z=-Se)}let Ie=xe&&le.trainZodiac>.015;ye.forEach(oe=>{let H=((ve-oe.offset/ne)%1+1)%1,$=g.getPointAt(H),J=g.getTangentAt(H),_e=Te?me>.05?$.x<0?r:a:l:$.x<0?r:a;oe.obj.parent!==_e&&_e.add(oe.obj);let Re=!Te&&Math.abs($.x)<.98;oe.obj.visible=B>35&&!Re&&Ie,oe.obj.scale.setScalar(1.22*Math.max(.01,le.trainZodiac));let re=_e===l?$.y+.02+me*_[4].offsetY:$.y+.02;oe.obj.position.set($.x,re,$.z),oe.obj.rotation.set(0,Math.atan2(J.x,J.z),0)});let Be=we*5.2*z;C.forEach(oe=>oe.rotation.x=Be),P.forEach(oe=>{oe.position.y=.14+Math.sin(Be)*.04,oe.position.z=.02+Math.cos(Be)*.045});let Fe=Math.max(.2,z);y.forEach(oe=>{oe.obj.rotation[oe.axis]+=pe*oe.speed*Fe}),T.forEach((oe,H)=>{let $=.85+Math.sin(we*3.1+H*1.9)*.15;oe.mat.opacity=le.topper*oe.baseOp*$});let ke=Q.skyOpacity!==void 0?Q.skyOpacity:le.sky,Ue=B>90&&ke>.01;de.update(Ue,ke,we);let Me=Ve(Z*1.2,0,1);M.forEach(oe=>{oe.mat.emissiveIntensity=Ae(oe.day,oe.night,Ce)*Math.max(.2,Me)})}}}function zp(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Tl(s,e,t,n){let i=new $e;return i.setAttribute("position",new Ze([s[0],s[1],s[2],e[0],e[1],e[2],t[0],t[1],t[2]],3)),i.computeVertexNormals(),i.setAttribute("color",new Ze([n[0],n[1],n[2],n[0],n[1],n[2],n[0],n[1],n[2]],3)),i}function nE(s,e,t){let n=s.index?s.toNonIndexed():s.clone();n.applyMatrix4(e),n.attributes.normal||n.computeVertexNormals();let i=n.attributes.position.count,o=new Float32Array(i*3);for(let r=0;r<i;r++)o[r*3]=t[0],o[r*3+1]=t[1],o[r*3+2]=t[2];for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);return n.setAttribute("color",new et(o,3)),n}function Fp(s=0){if(typeof document>"u")return null;let e=512,t=256,n=document.createElement("canvas");n.width=e,n.height=t;let i=n.getContext("2d"),o=i.createLinearGradient(0,48,0,t-24);s===0?(o.addColorStop(0,"rgba(255, 224, 218, 0.92)"),o.addColorStop(.55,"rgba(232, 168, 178, 0.85)"),o.addColorStop(1,"rgba(176, 118, 148, 0.50)")):(o.addColorStop(0,"rgba(255, 232, 212, 0.90)"),o.addColorStop(.55,"rgba(236, 178, 172, 0.82)"),o.addColorStop(1,"rgba(182, 124, 146, 0.48)")),i.fillStyle=o;let r=s===0?[[132,160,48],[202,128,66],[284,122,70],[356,150,52],[244,162,60]]:[[150,156,44],[220,128,60],[304,134,62],[368,160,44],[258,164,54]];i.beginPath();for(let[l,c,h]of r)i.moveTo(l+h,c),i.arc(l,c,h,0,Math.PI*2);i.fill();let a=new Xt(n);return a.colorSpace=vt,a}function iE(s,e){let t=zp(4042026),n=[],i=[],o=new Xe(1,1,1,10),r=new Mt(1,1,10),a=new it(1,1,1),l=new rt,c=new G,h=new nn,u=new G,d=new bn,f=(v,S,I,N,A,k=n)=>{c.set(S[0],S[1],S[2]),d.set(0,I,0),h.setFromEuler(d),u.set(N[0],N[1],N[2]),l.compose(c,h,u),k.push(nE(v,l,A))},g=(v,S,I,N,A,k,U,j)=>{let W=v-N,V=v+N,ee=S-.85,ie=[Math.sin(v)*ee,I+A,-Math.cos(v)*ee],X=[Math.sin(v)*(ee-.35),I,-Math.cos(v)*(ee-.35)],he=[Math.sin(W)*S,I,-Math.cos(W)*S],te=[Math.sin(V)*S,I,-Math.cos(V)*S];n.push(Tl(he,ie,X,k),Tl(X,ie,te,U));let ue=.38,C=(ye,ne,de)=>[ye[0]+(ne[0]-ye[0])*de,ye[1]+(ne[1]-ye[1])*de,ye[2]+(ne[2]-ye[2])*de],P=C(ie,he,ue),F=C(ie,X,ue*1.15),q=C(ie,te,ue),se=ye=>[ye[0]*.996,ye[1],ye[2]*.996];n.push(Tl(se(P),se(ie),se(F),j),Tl(se(F),se(ie),se(q),[j[0]*.9,j[1]*.89,j[2]*.94]))},_=-3.8;for(let v=0;v<14;v++){let S=v/14*Math.PI*2+.14,I=4.6+v%3*1.1+t()*.8;g(S,33.8,_,.24,I,[.58,.4,.38],[.42,.28,.32],[.97,.92,.91])}for(let v=0;v<16;v++){let S=v/16*Math.PI*2-.08,I=2.9+v%4*.65;g(S,31,_,.19,I,[.68,.44,.36],[.5,.32,.3],[.99,.95,.93])}let m=new Xe(28.5,29.8,2.2,72,1,!0);f(m,[0,-3.55,0],0,[1,1,1],[.94,.88,.88]),m.dispose();let p=[21,112,205,292].map(v=>v*Math.PI/180);for(let v of p){let I=Math.sin(v)*30,N=-Math.cos(v)*30,A=-2.55;f(a,[I,A+1,N],-v,[1.8,2,1.1],[.76,.48,.36]),f(o,[I,A+2.4,N],v,[.46,2.4,.46],[.82,.54,.4]),f(r,[I,A+4.35,N],v,[.64,1.55,.64],[.92,.56,.66]);for(let j of[-1,1]){let W=v+j*.036,V=Math.sin(W)*(30-.15),ee=-Math.cos(W)*(30-.15);f(o,[V,A+1.65,ee],W,[.34,1.9,.34],[.74,.46,.36]),f(r,[V,A+3.1,ee],W,[.48,1.15,.48],[.96,.72,.76]);let ie=Math.sin(W)*(30-.52),X=-Math.cos(W)*(30-.52);f(a,[ie,A+1.85,X],-W,[.18,.28,.06],[1,.9,.58],i)}let k=Math.sin(v)*(30-.62),U=-Math.cos(v)*(30-.62);f(a,[k,A+1.15,U],-v,[.28,.42,.06],[1,.9,.58],i),f(a,[k,A+2.55,U],-v,[.2,.32,.06],[1,.9,.58],i)}let E=[-22,65,148,240,322].map(v=>v*Math.PI/180);for(let v of E){let I=Math.sin(v)*29.4,N=-Math.cos(v)*29.4,A=-2.55;f(a,[I,A+.55,N],-v,[1.35,1.1,.95],[.68,.42,.3]),f(r,[I,A+1.52,N],v+Math.PI*.25,[1.15,1,1.15],[.98,.95,.93]);let k=Math.sin(v)*(29.4-.52),U=-Math.cos(v)*(29.4-.52);f(a,[k,A+.56,U],-v,[.22,.28,.05],[1,.88,.52],i)}for(let v=0;v<44;v++){let S=v/44*Math.PI*2+(t()-.5)*.05,I=28.6+v%3*.55,N=Math.sin(S)*I,A=-Math.cos(S)*I,k=.65+t()*.45,U=v%3===0?[.56,.78,.72]:v%3===1?[.88,.74,.78]:[.96,.93,.92];f(r,[N,-2.55+.72*k,A],S,[.52*k,1.45*k,.52*k],U),f(r,[N,-2.55+1.18*k,A],S,[.34*k,.85*k,.34*k],[.99,.96,.95])}let M=dn(n,!1);n.forEach(v=>v.dispose());let y=dn(i,!1);i.forEach(v=>v.dispose()),o.dispose(),r.dispose(),a.dispose();let T={uOpacity:{value:0},uNight:{value:.5}},w=new dt({uniforms:T,side:ct,transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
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
    `}),b=new D(M,w);b.name="candyland-horizon-360",b.renderOrder=-6,e(b),s.add(b);let R=new at({vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),x=new D(y,R);return x.name="candyland-castle-windows",x.renderOrder=-5,e(x),s.add(x),{horizonUniforms:T,winMat:R}}function Gp(s,e,t){let n=new Pe;n.name="candyland-sky-360",n.visible=!1,t(n),s.add(n);let i={uOpacity:{value:0},uNight:{value:.5},uTime:{value:0}},o=new dt({uniforms:i,side:Dt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new D(new Je(42,44,28),o);r.name="candyland-sky-dome",r.renderOrder=-10,n.add(r);let a=Fp(0),l=Fp(1),c=new gt(1,1),h=[];for(let y=0;y<12;y++){let T=y/12*Math.PI*2+.24,w=35.6+y%3*.5,b=3.2+y%3*1.1,R=y%2===0?a:l;if(!R)continue;let x=new at({map:R,transparent:!0,opacity:0,depthWrite:!1,side:ct,fog:!1}),v=new D(c,x);v.position.set(Math.sin(T)*w,b,-Math.cos(T)*w),v.lookAt(0,b,0),v.scale.set(5.4,2.7,1),v.renderOrder=-8,n.add(v),h.push({mesh:v,mat:x,a0:T,r:w,y:b,drift:(y%2===0?1:-1)*.002,bob:.1,phase:y*1.2})}let u=340,d=new Float32Array(u*3),f=new Float32Array(u*3),g=zp(404999),_=[[1,.96,.84],[1,.86,.9],[.92,.96,1],[1,.9,.66]];for(let y=0;y<u;y++){let T=g()*Math.PI*2,w=36.5,b=-.02+Math.pow(g(),.72)*.85,R=Math.sqrt(Math.max(.001,1-b*b));d[y*3]=Math.sin(T)*R*w,d[y*3+1]=b*w,d[y*3+2]=-Math.cos(T)*R*w;let x=_[y%_.length];f[y*3]=x[0],f[y*3+1]=x[1],f[y*3+2]=x[2]}let m=new $e;m.setAttribute("position",new et(d,3)),m.setAttribute("color",new et(f,3));let p=new kt({vertexColors:!0,map:e||null,size:.36,transparent:!0,opacity:0,blending:ut,depthWrite:!1,fog:!1}),E=new Rt(m,p);E.name="candyland-sugar-sparkles",E.renderOrder=-9,n.add(E);let M=iE(n,t);return{skyRoot:n,update(y,T,w,b=.5){let R=y&&T>.01;if(n.visible=R,!R)return;let x=Math.max(0,Math.min(1,T)),v=Math.max(0,Math.min(1,b));i.uOpacity.value=x,i.uNight.value=v,i.uTime.value=w,M.horizonUniforms.uOpacity.value=x,M.horizonUniforms.uNight.value=v,M.winMat.opacity=x*(.55+.45*v)*(.93+Math.sin(w*2.1)*.07),p.opacity=x*(.45+.5*v),E.rotation.y=w*.008;for(let S=0;S<h.length;S++){let I=h[S];I.mat.opacity=x*(.82-.14*v);let N=I.a0+Math.sin(w*.12+I.phase)*I.drift*8,A=I.y+Math.sin(w*.42+I.phase)*I.bob;I.mesh.position.set(Math.sin(N)*I.r,A,-Math.cos(N)*I.r),I.mesh.lookAt(0,A,0)}}}}function yi(s,e,t=.75,n=2.6){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("SugarGlow")||a.includes("CND_Ribbon")){i.add(r.uuid);let l=a.includes("CND_Ribbon"),c=a.includes("SugarGlow");e.push({mat:r,day:l?.14:c?1.35:t,night:l?.3:c?2.85:n})}})}function Fo(s){let e=Ve(s,0,1);return 1-Math.pow(1-e,3)}function sE(s,e,t){let n=new Pe;n.name="candyland-pond-swirl",n.position.set(-3.05,.161,2.05),n.visible=!1,t(n);let i=[],o=(_,m,p)=>{for(let E=0;E<6;E++){let M=E/6*Math.PI*2,y=Math.cos(M),T=Math.sin(M);i.push(_,0,m,_+y*p,0,m+T*p);let w=_+y*p*.62,b=m+T*p*.62;for(let R of[-1,1]){let x=M+R*.58;i.push(w,0,b,w+Math.cos(x)*p*.34,0,b+Math.sin(x)*p*.34)}}};o(.28,.24,.26),o(-.56,-.14,.22),o(-.12,-.44,.18);let r=[];for(let _=0;_<32;_++){let m=_/32,p=(_+1)/32,E=m*Math.PI*2.4,M=p*Math.PI*2.4,y=.14+m*.72,T=.14+p*.72;r.push(Math.cos(E)*y,0,Math.sin(E)*y*.6,Math.cos(M)*T,0,Math.sin(M)*T*.6)}let a=new $e;a.setAttribute("position",new Ze(i,3));let l=new Tt({color:16775406,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),c=new $e;c.setAttribute("position",new Ze(r,3));let h=new Tt({color:16766694,transparent:!0,opacity:0,blending:ut,depthWrite:!1});n.add(new Lt(a,l),new Lt(c,h));let u=[[.28,.24],[-.56,-.14],[-.12,-.44],[.58,-.1],[-.42,.34],[.04,.08]],d=[];for(let[_,m]of u)d.push(_,.004,m);let f=new $e;f.setAttribute("position",new Ze(d,3));let g=new kt({color:16774358,map:e,size:.38,transparent:!0,opacity:0,blending:ut,depthWrite:!1});return n.add(new Rt(f,g)),s.add(n),{grp:n,matA:l,matB:h,pMat:g}}function Vp(s){let{cndAssets:e,leftTerrain:t,rightTerrain:n,leftArch:i,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,trackCurve:f,EXPLODED_LAYERS:g,glowHaloMap:_,markIgnore:m}=s;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Nr(0)};let p=[],E=[],M=[],y=(L,ae,Q,Z,pe,we,Ce=.34)=>{if(!_||!L)return;let z=new $t({map:_,color:we,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),B=new Zt(z);B.position.set(ae,Q,Z),B.scale.set(pe,pe,1),m(B),L.add(B),M.push({mat:z,baseOp:Ce})},T=Ge(e.treeCandy,"CND_TreePlaza_Left"),w=Ge(e.treeCandy,"CND_TreePlaza_Right");T&&(T.position.set(0,0,-.35),T.visible=!1,m(T),t.add(T)),w&&(w.position.set(0,0,-.35),w.visible=!1,m(w),n.add(w));let b=c?.treeSpinGroup||c?.treeWrap,R=Ge(e.treeCandy,"CND_TreeSpiral_Root",!1);R&&b&&(R.visible=!1,m(R),yi(R,p,1,2.5),b.add(R));let x=Ge(e.treeCandy,"CND_CandyTopper_Root",!1);if(x&&b){x.position.set(0,4.02,0),x.visible=!1,m(x),yi(x,p,1.35,3);let L=x.getObjectByName("CND_Top_Lollipop"),ae=x.getObjectByName("CND_CandyOrbit_0"),Q=x.getObjectByName("CND_CandyOrbit_1");L&&E.push({obj:L,axis:"y",speed:.72}),ae&&E.push({obj:ae,axis:"y",speed:-.84}),Q&&E.push({obj:Q,axis:"y",speed:.54}),y(x,0,.56,0,1.12,16767206,.26),b.add(x)}let v=sE(t,_,m),S=[],I=h?.cottageNodes||[],N=["A","B","C","A"];I.forEach((L,ae)=>{let Q=N[ae%N.length],Z=Ge(e.cottageKit,`CND_Cottage_Wall_${Q}`);if(Z&&(Z.visible=!1,m(Z),yi(Z,p,.9,2.6),L.root.add(Z),S.push({obj:Z,baseScale:1,delay:ae*.06,mode:"scale"})),L.roofLocal){let pe=Ge(e.cottageKit,`CND_Cottage_Roof_${Q}`);if(pe){pe.visible=!1,m(pe),yi(pe,p,.9,2.6);let we=pe.getObjectByName("CND_CotB_Pinwheel");we&&E.push({obj:we,axis:"z",speed:1.6}),L.roofLocal.add(pe),S.push({obj:pe,baseScale:1,delay:.05+ae*.06,mode:"scale"})}}});let A=Ge(e.carouselWindmill,"CND_Carousel_Kit");if(A&&d?.root){A.visible=!1,m(A);let L=A.getObjectByName("CND_Carousel_RingGear");L&&E.push({obj:L,axis:"y",speed:.28}),d.root.add(A),S.push({obj:A,baseScale:1,delay:.06,mode:"scaleY"})}let k=Ge(e.carouselWindmill,"CND_Carousel_Canopy",!1);if(k&&(d?.deck||d?.root)){k.visible=!1,m(k),yi(k,p,1,2.6);let L=k.getObjectByName("CND_Carousel_Crown");L&&E.push({obj:L,axis:"y",speed:.8}),(d.deck||d.root).add(k),S.push({obj:k,baseScale:1,delay:.1,mode:"scaleY"})}let U=Ge(e.carouselWindmill,"CND_Gingerbread_Root",!1),j=null,W=null;U&&(U.position.set(-4.8,.02,-2.3),U.rotation.y=.68,U.scale.setScalar(1.36),U.visible=!1,m(U),j=U.getObjectByName("CND_Gingy_ArmL"),W=U.getObjectByName("CND_Gingy_ArmR"),i.add(U),S.push({obj:U,baseScale:1.36,delay:.14,mode:"scale"}));let V=Ge(e.carouselWindmill,"CND_Windmill_Root",!1),ee=null;V&&(V.position.set(6.55,.02,-3.95),V.rotation.y=-.65,V.scale.setScalar(.76),V.visible=!1,m(V),yi(V,p,.85,2.6),ee=V.getObjectByName("CND_Windmill_Rotor"),o.add(V));let ie=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([L,ae],Q)=>{let Z=Ge(e.carouselWindmill,"CND_Market_CandyPole",!1);Z&&(Z.position.set(L,0,ae),Z.rotation.y=L<0?.35:Math.PI-.35,Z.visible=!1,m(Z),yi(Z,p,1.25,3),u.marketRoot.add(Z),ie.push({obj:Z,delay:Q*.06}))});let X=new Pe;X.visible=!1;let he=Ge(e.train,"CND_Train_Engine",!1),te=[],ue=[];if(he){X.add(he),yi(he,p,.9,2.7);for(let Q=0;Q<6;Q++){let Z=he.getObjectByName(`CND_Train_Wheel_${Q}`);Z&&te.push(Z)}let L=he.getObjectByName("CND_Train_Rod_L"),ae=he.getObjectByName("CND_Train_Rod_R");L&&ue.push(L),ae&&ue.push(ae)}let C=new Pe;C.visible=!1;let P=Ge(e.train,"CND_Train_Tender",!1);P&&(C.add(P),yi(P,p,1.15,2.8));let F=["CND_Train_Coach_0","CND_Train_Coach_1"].map(L=>{let ae=new Pe;ae.visible=!1;let Q=Ge(e.train,L,!1);return Q&&(ae.add(Q),yi(Q,p,.9,2.6)),ae}),q=[{obj:X,offset:0},{obj:C,offset:.96},{obj:F[0],offset:2.02},{obj:F[1],offset:3.3}];q.forEach(L=>{m(L.obj),a.add(L.obj)});let se=f.getLength(),ye=[{name:"CND_Balloon_Pink",pos:[-3.9,5.2,-3.4],scale:.86,delay:0,amp:.2,freq:1,phase:.4},{name:"CND_Balloon_Mint",pos:[-6,5.8,-4.3],scale:.74,delay:.1,amp:.18,freq:.92,phase:1.8},{name:"CND_Balloon_Lemon",pos:[4,5.4,-3.2],scale:.88,delay:.16,amp:.22,freq:1.08,phase:3.1},{name:"CND_Balloon_Lavender",pos:[6.2,5.9,-4.2],scale:.76,delay:.22,amp:.19,freq:.96,phase:4.5},{name:"CND_Balloon_Peach",pos:[-1.8,6.2,-4.9],scale:.72,delay:.28,amp:.17,freq:1.04,phase:5.4}],ne=[];ye.forEach(L=>{let ae=Ge(e.carouselWindmill,L.name,!1);ae&&(ae.position.set(L.pos[0],L.pos[1],L.pos[2]),ae.scale.setScalar(L.scale),ae.visible=!1,m(ae),yi(ae,p,1.2,2.8),l.add(ae),ne.push({obj:ae,...L}))});let de=Gp(l,_,m);return{available:!0,setPrewarmVisible(L){T&&(T.visible=L),w&&(w.visible=L),R&&(R.visible=L),x&&(x.visible=L),v.grp.visible=L,S.forEach(ae=>ae.obj.visible=L),ie.forEach(ae=>ae.obj.visible=L),V&&(V.visible=L),q.forEach(ae=>ae.obj.visible=L),ne.forEach(ae=>ae.obj.visible=L),de.skyRoot.visible=L},update(L){let{progress:ae,dt:Q,elapsed:Z,nightFactor:pe,speedFactor:we,openAngleDeg:Ce,explodedAmt:z,trainProgress:B,windmillAngle:me,skyOpacity:ve}=L,Se=Nr(ae),le=Ce>=166,Te=Ce>20,fe=ae>.002,xe=Fo(Se.core),De=fe&&Te&&Se.core>.01;if(T&&(T.visible=De,T.scale.set(Ae(.92,1,xe),Math.max(.01,xe),Ae(.92,1,xe))),w&&(w.visible=De,w.scale.set(Ae(.92,1,xe),Math.max(.01,xe),Ae(.92,1,xe))),R&&(R.visible=De,R.scale.set(Ae(.86,1,xe),Math.max(.01,xe),Ae(.86,1,xe))),x){let oe=Fo(Se.topper);x.visible=fe&&Te&&Se.topper>.01,x.scale.setScalar(Math.max(.01,oe*1.06)),x.position.y=Ae(3.75,4.02,oe)}if(v.grp.visible=fe&&Te&&Se.pond>.01,v.grp.visible){v.grp.rotation.y=Z*.14;let oe=.85+Math.sin(Z*2)*.15;v.matA.opacity=Se.pond*.82*oe,v.matB.opacity=Se.pond*.78*oe,v.pMat.opacity=Se.pond*.92*oe}if(S.forEach(oe=>{let H=Ve((Se.buildings-oe.delay)/Math.max(.08,1-oe.delay),0,1),$=Fo(H);oe.obj.visible=fe&&Te&&H>.01,oe.obj.visible&&(oe.mode==="scaleY"?oe.obj.scale.set(oe.baseScale,Math.max(.01,oe.baseScale*$),oe.baseScale):oe.obj.scale.setScalar(Math.max(.01,oe.baseScale*$)))}),U?.visible){let oe=Math.sin(Z*3)*.22;j&&(j.rotation.z=oe),W&&(W.rotation.z=-oe*.85)}if(ie.forEach(oe=>{let H=Ve((Se.market-oe.delay)/Math.max(.1,1-oe.delay),0,1),$=Fo(H);oe.obj.visible=fe&&Te&&H>.02,oe.obj.visible&&oe.obj.scale.set(1,Math.max(.01,$),1)}),V){let oe=Ve((Se.buildings-.12)/.88,0,1);V.visible=fe&&Te&&oe>.02,V.scale.setScalar(.76*Math.max(.01,Fo(oe))),ee&&(ee.rotation.z=-me)}let Y=fe&&Se.trainCandy>.015;q.forEach(oe=>{let H=((B-oe.offset/se)%1+1)%1,$=f.getPointAt(H),J=f.getTangentAt(H),_e=le?z>.05?$.x<0?r:a:l:$.x<0?r:a;oe.obj.parent!==_e&&_e.add(oe.obj);let Re=!le&&Math.abs($.x)<.98;oe.obj.visible=Ce>35&&!Re&&Y,oe.obj.scale.setScalar(1.22*Math.max(.01,Se.trainCandy));let re=_e===l?$.y+.02+z*g[4].offsetY:$.y+.02;oe.obj.position.set($.x,re,$.z),oe.obj.rotation.set(0,Math.atan2(J.x,J.z),0)});let Ie=Z*5.2*we;te.forEach(oe=>oe.rotation.x=Ie),ue.forEach(oe=>{oe.position.y=.14+Math.sin(Ie)*.04,oe.position.z=.02+Math.cos(Ie)*.045});let Be=fe&&Ce>90&&Se.aerial>.01;ne.forEach(oe=>{let H=Ve((Se.aerial-oe.delay)/Math.max(.15,1-oe.delay),0,1),$=Fo(H);oe.obj.visible=Be&&H>.02,oe.obj.visible&&(oe.obj.scale.setScalar(Math.max(.01,oe.scale*$)),oe.obj.position.set(oe.pos[0]+Math.sin(Z*.45+oe.phase)*.35,Ae(oe.pos[1]-1.4,oe.pos[1],$)+Math.sin(Z*oe.freq+oe.phase)*oe.amp+z*1.4,oe.pos[2]+Math.cos(Z*.38+oe.phase)*.25),oe.obj.rotation.y=Z*.18+oe.phase)});let Fe=Math.max(.2,we);E.forEach(oe=>{oe.obj.rotation[oe.axis]+=Q*oe.speed*Fe}),M.forEach((oe,H)=>{oe.mat.opacity=Se.topper*oe.baseOp*(.85+Math.sin(Z*2.8+H)*.15)});let ke=ve!==void 0?ve:Se.sky,Ue=Ce>90&&ke>.01;de.update(Ue,ke,Z,pe);let Me=Ve(ae*1.2,0,1);p.forEach(oe=>{oe.mat.emissiveIntensity=Ae(oe.day,oe.night,pe)*Math.max(.2,Me)})}}}function Wp(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Fu({radius:s,segs:e,baseY:t,heightFn:n,mistRgb:i,midRgb:o,peakRgb:r}){let a=[],l=[],h=[];for(let g=0;g<=e;g++){let _=g/e*Math.PI*2,m=n(_),p=Math.sin(_),E=-Math.cos(_),M=[];for(let y=0;y<=6;y++){let T=y/6,w=t+m*T,b=s+(1-T)*.5;M.push([p*b,w,E*b,T])}h.push(M)}let u=(g,_,m,p,E,M)=>{a.push(g[0],g[1],g[2],_[0],_[1],_[2],m[0],m[1],m[2]),l.push(p[0],p[1],p[2],E[0],E[1],E[2],M[0],M[1],M[2])},d=g=>{if(g<.5){let p=g/.5,E=p*p*(3-2*p);return[i[0]*(1-E)+o[0]*E,i[1]*(1-E)+o[1]*E,i[2]*(1-E)+o[2]*E]}let _=(g-.5)/.5,m=_*_*(3-2*_);return[o[0]*(1-m)+r[0]*m,o[1]*(1-m)+r[1]*m,o[2]*(1-m)+r[2]*m]};for(let g=0;g<e;g++)for(let _=0;_<6;_++){let m=h[g][_],p=h[g+1][_],E=h[g][_+1],M=h[g+1][_+1],y=d(m[3]),T=d(E[3]);u(m,M,E,y,T,T),u(m,p,M,y,y,T)}let f=new $e;return f.setAttribute("position",new Ze(a,3)),f.setAttribute("color",new Ze(l,3)),f.computeVertexNormals(),f}function oE(){if(typeof document>"u")return null;let s=512,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n,i,45,n,i,240);o.addColorStop(0,"rgba(255, 232, 178, 0.55)"),o.addColorStop(.45,"rgba(246, 198, 128, 0.20)"),o.addColorStop(1,"rgba(240, 180, 110, 0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=t.createRadialGradient(n-20,i-16,12,n,i,108);r.addColorStop(0,"#fff9e6"),r.addColorStop(.7,"#fae0a8"),r.addColorStop(1,"#e6b872"),t.fillStyle=r,t.beginPath(),t.arc(n,i,105,0,Math.PI*2),t.fill();let a=new Xt(e);return a.colorSpace=vt,a}function rE(){if(typeof document>"u")return null;let s=512,e=160,t=document.createElement("canvas");t.width=s,t.height=e;let n=t.getContext("2d"),i=n.createLinearGradient(0,0,s,0);i.addColorStop(0,"rgba(220, 230, 224, 0.0)"),i.addColorStop(.28,"rgba(218, 228, 224, 0.45)"),i.addColorStop(.55,"rgba(232, 238, 234, 0.62)"),i.addColorStop(.82,"rgba(212, 224, 220, 0.36)"),i.addColorStop(1,"rgba(220, 230, 224, 0.0)"),n.fillStyle=i,n.beginPath(),n.ellipse(256,86,225,32,0,0,Math.PI*2),n.ellipse(185,70,125,24,-.05,0,Math.PI*2),n.ellipse(328,74,130,22,.05,0,Math.PI*2),n.fill();let o=new Xt(t);return o.colorSpace=vt,o}function aE(s,e){let t=u=>1-Math.abs(Math.sin(u)),n=u=>{let d=.68+.32*Math.min(1,Math.abs(Math.sin(u*1.5))*1.4);return(2.8+3.4*Math.pow(t(u*3+.65),1.6)+1.8*Math.pow(t(u*7-.9),1.8)+.85*Math.sin(u*13))*d},i=u=>2.1+2.2*Math.pow(t(u*4+1.8),1.7)+1.25*Math.pow(t(u*9+.3),1.9)+.45*Math.cos(u*15),o=u=>1.15+1.35*Math.pow(t(u*5-.5),1.8)+.65*Math.pow(t(u*11+1.2),1.9),r=[Fu({radius:34.6,segs:180,baseY:-3.6,heightFn:n,mistRgb:[.68,.76,.74],midRgb:[.24,.37,.4],peakRgb:[.16,.27,.31]}),Fu({radius:31.4,segs:168,baseY:-3.6,heightFn:i,mistRgb:[.6,.7,.67],midRgb:[.16,.3,.31],peakRgb:[.09,.19,.21]}),Fu({radius:28.6,segs:144,baseY:-3.6,heightFn:o,mistRgb:[.54,.64,.61],midRgb:[.12,.23,.24],peakRgb:[.06,.13,.15]})],a=dn(r,!1);r.forEach(u=>u.dispose());let l={uOpacity:{value:0},uNight:{value:.65}},c=new dt({uniforms:l,side:ct,transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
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
    `}),h=new D(a,c);return h.name="inkwinter-shanshui-360",h.renderOrder=-6,e(h),s.add(h),{mtUniforms:l}}function Xp(s,e,t){let n=new Pe;n.name="inkwinter-sky-360",n.visible=!1,t(n),s.add(n);let i={uOpacity:{value:0},uNight:{value:.65},uTime:{value:0}},o=new dt({uniforms:i,side:Dt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new D(new Je(42,44,28),o);r.name="inkwinter-sky-dome",r.renderOrder=-10,n.add(r);let a=260,l=new Float32Array(a*3),c=Wp(505111);for(let j=0;j<a;j++){let W=c()*Math.PI*2,V=.04+Math.pow(c(),.72)*.85,ee=Math.sqrt(Math.max(.001,1-V*V)),ie=38;l[j*3]=Math.sin(W)*ee*ie,l[j*3+1]=V*ie,l[j*3+2]=-Math.cos(W)*ee*ie}let h=new $e;h.setAttribute("position",new et(l,3));let u=new kt({color:16054527,map:e||null,size:.28,transparent:!0,opacity:0,blending:ut,depthWrite:!1,fog:!1}),d=new Rt(h,u);d.name="inkwinter-stars",d.renderOrder=-9,n.add(d);let f=oE(),g=rE(),_=new gt(1,1),m=null;if(f){m=new at({map:f,transparent:!0,opacity:0,depthWrite:!1,side:ct,fog:!1});let j=new D(_,m),W=11.5*Math.PI/180;j.position.set(Math.sin(W)*35.8,4.35,-Math.cos(W)*35.8),j.lookAt(0,4.35,0),j.scale.set(4.8,4.8,1),j.renderOrder=-8,n.add(j)}let p=[];if(g)for(let j=0;j<12;j++){let W=j/12*Math.PI*2,V=30.2+j%2*1.4,ee=-1.65+j%3*.45,ie=new at({map:g,transparent:!0,opacity:0,depthWrite:!1,side:ct,fog:!1}),X=new D(_,ie);X.position.set(Math.sin(W)*V,ee,-Math.cos(W)*V),X.lookAt(0,ee,0),X.scale.set(12.5,2.6,1),X.renderOrder=-5,n.add(X),p.push({mesh:X,mat:ie,a0:W,r:V,y:ee,speed:(j%2===0?1:-1)*.006,phase:j*1.3})}let E=84,M=new Float32Array(E*3),y=new Float32Array(E),T=new Float32Array(E),w=Wp(505888);for(let j=0;j<E;j++){let W=w()*Math.PI*2,V=20+w()*16;M[j*3]=Math.sin(W)*V,y[j]=-1+w()*13,M[j*3+1]=y[j],M[j*3+2]=-Math.cos(W)*V,T[j]=.14+w()*.2}let b=new $e;b.setAttribute("position",new et(M,3));let R=new kt({color:16754760,map:e||null,size:.65,transparent:!0,opacity:0,blending:ut,depthWrite:!1,fog:!1}),x=new Rt(b,R);x.name="inkwinter-distant-lanterns",x.renderOrder=-4,n.add(x);let v=72,S=new Float32Array(v*3),I=new Float32Array(v);for(let j=0;j<v;j++){let W=w()*Math.PI*2,V=10+w()*15;S[j*3]=Math.sin(W)*V,S[j*3+1]=w()*10,S[j*3+2]=-Math.cos(W)*V,I[j]=.22+w()*.28}let N=new $e;N.setAttribute("position",new et(S,3));let A=new kt({color:14235708,map:e||null,size:.26,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),k=new Rt(N,A);k.name="inkwinter-plum-petals",k.renderOrder=-4,n.add(k);let U=aE(n,t);return{skyRoot:n,update(j,W,V,ee=.65){let ie=j&&W>.01;if(n.visible=ie,!ie)return;let X=Math.max(0,Math.min(1,W)),he=Math.max(0,Math.min(1,ee));i.uOpacity.value=X,i.uNight.value=he,i.uTime.value=V,U.mtUniforms.uOpacity.value=X,U.mtUniforms.uNight.value=he,u.opacity=X*(.28+.65*he),m&&(m.opacity=X*(.78+.22*he));for(let C=0;C<p.length;C++){let P=p[C];P.mat.opacity=X*(.4-.1*he);let F=P.a0+Math.sin(V*.1+P.phase)*.06+V*P.speed*.14;P.mesh.position.set(Math.sin(F)*P.r,P.y,-Math.cos(F)*P.r),P.mesh.lookAt(0,P.y,0)}let te=b.attributes.position;for(let C=0;C<E;C++){let P=(y[C]+V*T[C]+1)%13-1;te.setY(C,P)}te.needsUpdate=!0,R.opacity=X*(.48+.48*he);let ue=N.attributes.position;for(let C=0;C<v;C++){let P=10-(V*I[C]+C*.37)%10.5;ue.setY(C,P)}ue.needsUpdate=!0,k.rotation.y=V*.028,A.opacity=X*.72}}}function _i(s,e,t=.78,n=2.8){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("LanternGlow")||a.includes("SkyLanternGlow")||a.includes("INK_Ribbon")){i.add(r.uuid);let l=a.includes("INK_Ribbon"),c=a.includes("LanternGlow")||a.includes("SkyLanternGlow");e.push({mat:r,day:l?.16:c?1.45:t,night:l?.34:c?3.2:n})}})}function zo(s){let e=Ve(s,0,1);return 1-Math.pow(1-e,3)}function lE(s,e,t){let n=new Pe;n.name="inkwinter-pond-ripple",n.position.set(-3.05,.162,2.05),n.visible=!1,t(n);let i=[];for(let u of[.28,.5,.74,.94])for(let f=0;f<40;f++){let g=f/40*Math.PI*2,_=(f+1)/40*Math.PI*2;i.push(Math.cos(g)*u,0,Math.sin(g)*u*.62,Math.cos(_)*u,0,Math.sin(_)*u*.62)}let o=new $e;o.setAttribute("position",new Ze(i,3));let r=new Tt({color:13694188,transparent:!0,opacity:0,blending:ut,depthWrite:!1});n.add(new Lt(o,r));let a=new at({color:16743994,transparent:!0,opacity:0,depthWrite:!1}),l=new at({color:16765562,transparent:!0,opacity:0,depthWrite:!1}),c=[],h=[{rx:.72,rz:.44,speed:.48,phase:0,scale:1.05},{rx:.58,rz:.34,speed:-.42,phase:2.2,scale:.92},{rx:.8,rz:.48,speed:.36,phase:4.1,scale:.88}];for(let u of h){let d=new Pe,f=new D(new Je(.055,8,6),a);f.scale.set(.62,.12,2.2);let g=new D(new Mt(.052,.13,4),l);g.rotation.x=Math.PI*.5,g.scale.set(1,1,.15),g.position.z=-.14,d.add(f,g),d.scale.setScalar(u.scale),n.add(d),c.push({fish:d,tail:g,...u})}return s.add(n),{grp:n,ringMat:r,koiBodyMat:a,koiFinMat:l,koiList:c}}function Yp(s){let{inkAssets:e,leftTerrain:t,rightTerrain:n,leftArch:i,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,trackCurve:f,EXPLODED_LAYERS:g,glowHaloMap:_,markIgnore:m}=s;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Br(0)};let p=[],E=[],M=[],y=(L,ae,Q,Z,pe,we,Ce=.36)=>{if(!_||!L)return;let z=new $t({map:_,color:we,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),B=new Zt(z);B.position.set(ae,Q,Z),B.scale.set(pe,pe,1),m(B),L.add(B),M.push({mat:z,baseOp:Ce})},T=Ge(e.treeInkwinter,"INK_TreePlaza_Left"),w=Ge(e.treeInkwinter,"INK_TreePlaza_Right");T&&(T.position.set(0,0,-.35),T.visible=!1,m(T),t.add(T)),w&&(w.position.set(0,0,-.35),w.visible=!1,m(w),n.add(w));let b=c?.treeSpinGroup||c?.treeWrap,R=Ge(e.treeInkwinter,"INK_TreeSpiral_Root",!1);R&&b&&(R.visible=!1,m(R),_i(R,p,1.15,2.8),b.add(R));let x=Ge(e.treeInkwinter,"INK_LanternTopper_Root",!1);if(x&&b){x.position.set(0,4.02,0),x.visible=!1,m(x),_i(x,p,1.45,3.3);let L=x.getObjectByName("INK_Top_Lantern"),ae=x.getObjectByName("INK_CloudOrbit_0"),Q=x.getObjectByName("INK_CloudOrbit_1");L&&E.push({obj:L,axis:"y",speed:.45}),ae&&E.push({obj:ae,axis:"y",speed:-.68}),Q&&E.push({obj:Q,axis:"y",speed:.46}),y(x,0,.56,0,1.25,16755302,.3),b.add(x)}let v=lE(t,_,m),S=[],I=h?.cottageNodes||[],N=["A","B","C","A"];I.forEach((L,ae)=>{let Q=N[ae%N.length],Z=Ge(e.cottageKit,`INK_Cottage_Wall_${Q}`);if(Z&&(Z.visible=!1,m(Z),_i(Z,p,1,2.9),L.root.add(Z),S.push({obj:Z,baseScale:1,delay:ae*.06,mode:"scale"})),L.roofLocal){let pe=Ge(e.cottageKit,`INK_Cottage_Roof_${Q}`);if(pe){pe.visible=!1,m(pe),_i(pe,p,1,2.9);let we=pe.getObjectByName("INK_CotB_CloudVane");we&&E.push({obj:we,axis:"y",speed:.72}),L.roofLocal.add(pe),S.push({obj:pe,baseScale:1,delay:.05+ae*.06,mode:"scale"})}}});let A=Ge(e.carouselWindmill,"INK_Carousel_Kit");if(A&&d?.root){A.visible=!1,m(A);let L=A.getObjectByName("INK_Carousel_RingGear");L&&E.push({obj:L,axis:"y",speed:.24}),d.root.add(A),S.push({obj:A,baseScale:1,delay:.06,mode:"scaleY"})}let k=Ge(e.carouselWindmill,"INK_Carousel_Canopy",!1);if(k&&(d?.deck||d?.root)){k.visible=!1,m(k),_i(k,p,1.15,3);let L=k.getObjectByName("INK_Carousel_Crown");L&&E.push({obj:L,axis:"y",speed:.55}),(d.deck||d.root).add(k),S.push({obj:k,baseScale:1,delay:.1,mode:"scaleY"})}let U=Ge(e.carouselWindmill,"INK_Crane_Root",!1),j=null,W=null;U&&(U.position.set(-4.8,.02,-2.3),U.rotation.y=.72,U.scale.setScalar(1.36),U.visible=!1,m(U),j=U.getObjectByName("INK_Crane_WingL"),W=U.getObjectByName("INK_Crane_WingR"),i.add(U),S.push({obj:U,baseScale:1.36,delay:.14,mode:"scale"}));let V=Ge(e.carouselWindmill,"INK_Windmill_Root",!1),ee=null;V&&(V.position.set(6.55,.02,-3.95),V.rotation.y=-.65,V.scale.setScalar(.76),V.visible=!1,m(V),_i(V,p,.9,2.7),ee=V.getObjectByName("INK_Windmill_Rotor"),o.add(V));let ie=[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([L,ae],Q)=>{let Z=Ge(e.carouselWindmill,"INK_Market_LanternPole",!1);Z&&(Z.position.set(L,0,ae),Z.rotation.y=L<0?.32:Math.PI-.32,Z.visible=!1,m(Z),_i(Z,p,1.35,3.2),u.marketRoot.add(Z),ie.push({obj:Z,delay:Q*.06}))});let X=new Pe;X.visible=!1;let he=Ge(e.train,"INK_Train_Engine",!1),te=[],ue=[];if(he){X.add(he),_i(he,p,.9,2.8);for(let Q=0;Q<6;Q++){let Z=he.getObjectByName(`INK_Train_Wheel_${Q}`);Z&&te.push(Z)}let L=he.getObjectByName("INK_Train_Rod_L"),ae=he.getObjectByName("INK_Train_Rod_R");L&&ue.push(L),ae&&ue.push(ae)}let C=new Pe;C.visible=!1;let P=Ge(e.train,"INK_Train_Tender",!1);P&&(C.add(P),_i(P,p,1.3,3.1));let F=["INK_Train_Coach_0","INK_Train_Coach_1"].map(L=>{let ae=new Pe;ae.visible=!1;let Q=Ge(e.train,L,!1);return Q&&(ae.add(Q),_i(Q,p,.9,2.7)),ae}),q=[{obj:X,offset:0},{obj:C,offset:.96},{obj:F[0],offset:2.02},{obj:F[1],offset:3.3}];q.forEach(L=>{m(L.obj),a.add(L.obj)});let se=f.getLength(),ye=[{name:"INK_SkyLantern_0",pos:[-4.9,5.2,-3.6],scale:.72,delay:0,amp:.24,freq:.82,phase:.6},{name:"INK_SkyLantern_1",pos:[-2.6,5.9,-4.1],scale:.8,delay:.14,amp:.22,freq:.9,phase:2.4},{name:"INK_SkyLantern_2",pos:[4,5.8,-3.4],scale:.68,delay:.24,amp:.2,freq:.78,phase:4.1}],ne=[];ye.forEach(L=>{let ae=Ge(e.carouselWindmill,L.name,!1);ae&&(ae.position.set(L.pos[0],L.pos[1],L.pos[2]),ae.scale.setScalar(L.scale),ae.visible=!1,m(ae),_i(ae,p,1.45,3.2),y(ae,0,.28,0,1.35,16755285,.34),l.add(ae),ne.push({obj:ae,...L}))});let de=Xp(l,_,m);return{available:!0,setPrewarmVisible(L){T&&(T.visible=L),w&&(w.visible=L),R&&(R.visible=L),x&&(x.visible=L),v.grp.visible=L,S.forEach(ae=>ae.obj.visible=L),ie.forEach(ae=>ae.obj.visible=L),V&&(V.visible=L),q.forEach(ae=>ae.obj.visible=L),ne.forEach(ae=>ae.obj.visible=L),de.skyRoot.visible=L},update(L){let{progress:ae,dt:Q,elapsed:Z,nightFactor:pe,speedFactor:we,openAngleDeg:Ce,explodedAmt:z,trainProgress:B,windmillAngle:me}=L,ve=Br(ae),Se=Ce>=166,le=Ce>20,Te=ae>.002,fe=zo(ve.core),xe=Te&&le&&ve.core>.01;if(T&&(T.visible=xe,T.scale.set(Ae(.92,1,fe),Math.max(.01,fe),Ae(.92,1,fe))),w&&(w.visible=xe,w.scale.set(Ae(.92,1,fe),Math.max(.01,fe),Ae(.92,1,fe))),R&&(R.visible=xe,R.scale.set(Ae(.86,1,fe),Math.max(.01,fe),Ae(.86,1,fe))),x){let Me=zo(ve.topper);x.visible=Te&&le&&ve.topper>.01,x.scale.setScalar(Math.max(.01,Me*1.06)),x.position.y=Ae(3.75,4.02,Me)}if(v.grp.visible=Te&&le&&ve.pond>.01,v.grp.visible){let Me=.84+Math.sin(Z*1.8)*.16;v.ringMat.opacity=ve.pond*.72*Me,v.koiBodyMat.opacity=ve.pond*.88,v.koiFinMat.opacity=ve.pond*.82;for(let oe of v.koiList){let H=Z*oe.speed+oe.phase,$=Math.cos(H)*oe.rx,J=Math.sin(H)*oe.rz,_e=-Math.sin(H)*oe.rx*oe.speed,Re=Math.cos(H)*oe.rz*oe.speed;oe.fish.position.set($,.004,J),oe.fish.rotation.y=Math.atan2(_e,Re),oe.tail.rotation.y=Math.sin(Z*6.5+oe.phase)*.28}}if(S.forEach(Me=>{let oe=Ve((ve.buildings-Me.delay)/Math.max(.08,1-Me.delay),0,1),H=zo(oe);Me.obj.visible=Te&&le&&oe>.01,Me.obj.visible&&(Me.mode==="scaleY"?Me.obj.scale.set(Me.baseScale,Math.max(.01,Me.baseScale*H),Me.baseScale):Me.obj.scale.setScalar(Math.max(.01,Me.baseScale*H)))}),U?.visible){let Me=Math.sin(Z*1.9)*.14;j&&(j.rotation.z=Me),W&&(W.rotation.z=-Me)}if(ie.forEach(Me=>{let oe=Ve((ve.market-Me.delay)/Math.max(.1,1-Me.delay),0,1),H=zo(oe);Me.obj.visible=Te&&le&&oe>.02,Me.obj.visible&&Me.obj.scale.set(1,Math.max(.01,H),1)}),V){let Me=Ve((ve.buildings-.12)/.88,0,1);V.visible=Te&&le&&Me>.02,V.scale.setScalar(.76*Math.max(.01,zo(Me))),ee&&(ee.rotation.z=-me)}let De=Te&&ve.trainInk>.015;q.forEach(Me=>{let oe=((B-Me.offset/se)%1+1)%1,H=f.getPointAt(oe),$=f.getTangentAt(oe),J=Se?z>.05?H.x<0?r:a:l:H.x<0?r:a;Me.obj.parent!==J&&J.add(Me.obj);let _e=!Se&&Math.abs(H.x)<.98;Me.obj.visible=Ce>35&&!_e&&De,Me.obj.scale.setScalar(1.22*Math.max(.01,ve.trainInk));let Re=J===l?H.y+.02+z*g[4].offsetY:H.y+.02;Me.obj.position.set(H.x,Re,H.z),Me.obj.rotation.set(0,Math.atan2($.x,$.z),0)});let Y=Z*5.2*we;te.forEach(Me=>Me.rotation.x=Y),ue.forEach(Me=>{Me.position.y=.14+Math.sin(Y)*.04,Me.position.z=.02+Math.cos(Y)*.045});let Ie=Te&&Ce>90&&ve.aerial>.01;ne.forEach(Me=>{let oe=Ve((ve.aerial-Me.delay)/Math.max(.15,1-Me.delay),0,1),H=zo(oe);Me.obj.visible=Ie&&oe>.02,Me.obj.visible&&(Me.obj.scale.setScalar(Math.max(.01,Me.scale*H)),Me.obj.position.set(Me.pos[0]+Math.sin(Z*.4+Me.phase)*.32,Ae(Me.pos[1]-1.5,Me.pos[1],H)+Math.sin(Z*Me.freq+Me.phase)*Me.amp+z*1.4,Me.pos[2]+Math.cos(Z*.35+Me.phase)*.24),Me.obj.rotation.y=Z*.14+Me.phase)});let Be=Math.max(.2,we);E.forEach(Me=>{Me.obj.rotation[Me.axis]+=Q*Me.speed*Be}),M.forEach((Me,oe)=>{Me.mat.opacity=ve.topper*Me.baseOp*(.84+Math.sin(Z*2.5+oe*1.4)*.16)});let Fe=L.skyOpacity!==void 0?L.skyOpacity:ve.sky,ke=Ce>90&&Fe>.01;de.update(ke,Fe,Z,pe);let Ue=Ve(ae*1.2,0,1);p.forEach(Me=>{Me.mat.emissiveIntensity=Ae(Me.day,Me.night,pe)*Math.max(.2,Ue)})}}}function cE(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function zu({radius:s,segs:e,baseY:t,heightFn:n,snowBias:i=.52}){let o=[],r=[],a=[],l=[];for(let u=0;u<=e;u++){let d=u/e*Math.PI*2,f=n(d),g=Math.sin(d),_=-Math.cos(d),m=(u%2===0?1:-1)*.45+Math.sin(d*11)*.35;a.push([g*(s+1.8),t,_*(s+1.8),0]),l.push([g*(s+m),t+f,_*(s+m),1])}let c=(u,d,f,g,_,m)=>{o.push(u[0],u[1],u[2],d[0],d[1],d[2],f[0],f[1],f[2]),r.push(g[0],g[1],g[2],_[0],_[1],_[2],m[0],m[1],m[2])};for(let u=0;u<e;u++){let d=a[u],f=a[u+1],g=l[u],_=l[u+1],m=.5+.5*Math.sin(u*2.1),p=[0,i,m],E=[1,i,m];c(d,_,g,p,E,E),c(d,f,_,p,p,E)}let h=new $e;return h.setAttribute("position",new Ze(o,3)),h.setAttribute("color",new Ze(r,3)),h.computeVertexNormals(),h}function hE(s,e){let t=u=>1-Math.abs(Math.sin(u)),n=u=>{let d=.36+.64*Math.min(1,Math.pow(Math.abs(Math.sin(u)),.85)*1.35);return(2.2+2.2*Math.pow(t(u*3+.55),1.95)+1.25*Math.pow(t(u*7-.7),2.1)+.55*Math.pow(t(u*13+1),2.2))*d},i=u=>{let d=.42+.58*Math.min(1,Math.abs(Math.sin(u))*1.25);return(1.65+1.55*Math.pow(t(u*4+1.5),2)+.85*Math.pow(t(u*9+.35),2.1)+.32*Math.cos(u*17))*d},o=u=>1.15+1.05*Math.pow(t(u*5-.35),2.05)+.48*Math.pow(t(u*11+.85),2.1),r=[zu({radius:34.8,segs:156,baseY:-5.8,heightFn:n,snowBias:.48}),zu({radius:31.6,segs:144,baseY:-5.8,heightFn:i,snowBias:.55}),zu({radius:28.8,segs:132,baseY:-5.8,heightFn:o,snowBias:.62})],a=dn(r,!1);r.forEach(u=>u.dispose());let l={uOpacity:{value:0},uNight:{value:.8},uTime:{value:0}},c=new dt({uniforms:l,side:ct,transparent:!0,depthWrite:!0,fog:!1,vertexShader:`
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
    `}),h=new D(a,c);return h.name="aurora-fjord-mountains-360",h.renderOrder=-6,e(h),s.add(h),{mtUniforms:l}}function jp(s,e,t){let n=new Pe;n.name="aurora-sky-360",n.visible=!1,t(n),s.add(n);let i={uOpacity:{value:0},uNight:{value:.8},uTime:{value:0}},o=new dt({uniforms:i,side:Dt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new D(new Je(42,48,28),o);r.name="aurora-sky-dome",r.renderOrder=-10,t(r),n.add(r);let{mtUniforms:a}=hE(n,t),l=cE(20261224),c=140,h=new Float32Array(c*3),u=new Float32Array(c),d=new Float32Array(c);for(let m=0;m<c;m++){let p=l()*Math.PI*2,E=11.5+l()*16.5,M=.4+l()*9.5;h[m*3]=Math.cos(p)*E,h[m*3+1]=M,h[m*3+2]=Math.sin(p)*E,d[m]=M,u[m]=l()*Math.PI*2}let f=new $e;f.setAttribute("position",new et(h,3));let g=new kt({color:14350591,map:e||void 0,size:.3,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),_=new Rt(f,g);return _.name="aurora-ice-sparkles",t(_),n.add(_),{root:n,update(m,p,E,M){let y=Math.max(0,Math.min(1,p));if(n.visible=m&&y>.01,!n.visible)return;let T=Math.min(1,Math.max(M,.32));i.uOpacity.value=y,i.uNight.value=T,i.uTime.value=E,a.uOpacity.value=y,a.uNight.value=T,a.uTime.value=E,g.opacity=y*(.35+.45*T);let w=f.attributes.position.array;for(let b=0;b<c;b++)w[b*3+1]=d[b]+Math.sin(E*.55+u[b])*.42;f.attributes.position.needsUpdate=!0}}}function $i(s,e,t=.85,n=3){let i=new Set;s.traverse(o=>{if(!o.isMesh||!o.material)return;let r=o.material;if(i.has(r.uuid))return;let a=r.name||"";if(a.includes("WindowGlow")||a.includes("StarGlow")||a.includes("Bulb")||a.includes("CyanGlow")){i.add(r.uuid);let l=a.includes("StarGlow")||a.includes("Bulb"),c=a.includes("CyanGlow");e.push({mat:r,day:l?1.55:c?1.15:t,night:l?3.5:c?2.6:n})}})}function Go(s){let e=Ve(s,0,1);return 1-Math.pow(1-e,3)}function uE({cottagesResult:s,carouselResult:e,marketResult:t,leftTerrain:n,leftKinetic:i,matLibMaterials:o}){let r=[],a=new Set,l=(w,b)=>{if(!w||!w.isMeshStandardMaterial||a.has(w.uuid))return;let R=w.name||"",v=(w.emissive?w.emissive.r+w.emissive.g+w.emissive.b:0)>.25&&(w.emissiveIntensity||0)>.35;/WindowGlow|Bulb|Flame|Filament|Glow|AUR_|SP_|ZOD_|CND_|INK_|ContactShadow/i.test(R)||b!=="pondIce"&&b!=="silverMetal"&&v||(a.add(w.uuid),r.push({mat:w,kind:b,mapStripped:!1,orig:{color:w.color?w.color.clone():new ce(16777215),emissive:w.emissive?w.emissive.clone():new ce(0),emissiveIntensity:w.emissiveIntensity||0,roughness:w.roughness??.85,metalness:w.metalness??0,opacity:w.opacity??1,transparent:!!w.transparent,depthWrite:w.depthWrite!==!1,envMapIntensity:w.envMapIntensity??1,map:w.map||null,bumpMap:w.bumpMap||null}}))},c=(w,b)=>{w&&w.traverse(R=>{if(!R.isMesh||!R.material)return;let x=Array.isArray(R.material)?R.material:[R.material];for(let v of x){let S=v.name||"";/IcePond/i.test(S)?l(v,"pondIce"):/Snow|Cotton/i.test(S)?l(v,"frostSnow"):/Gold|Brass|Copper|Metal/i.test(S)?l(v,"silverMetal"):l(v,b)}})};for(let w of s?.cottageNodes||[]){let b=w.root.getObjectByName("Cottage_Root")||w.root;c(b,"iceBuilding")}let h=e?.root?.getObjectByName("Carousel_Root")||e?.root;c(h,"iceBuilding"),t?.marketRoot&&t.marketRoot.children.forEach(w=>{w.name&&w.name.startsWith("market-stall-")?c(w,"iceMarket"):w.name&&w.name.startsWith("Market_Villager")&&c(w,"iceFigure")}),n&&n.traverse(w=>{w.userData?.clipEntity==="pond-base"&&c(w,"iceBuilding")}),i&&i.children.forEach(w=>{w.userData?.clipEntity&&w.userData.clipEntity.startsWith("skater-")&&c(w,"iceFigure")}),o&&(l(o.feltGreen,"icePine"),l(o.feltGreenLight,"icePine"),l(o.barkDark,"silverTimber"),l(o.bookSpineGold,"silverMetal"),l(o.goldFoil,"silverMetal"),l(o.brass,"silverMetal"),l(o.awningRed,"iceMarket"),l(o.awningGreen,"iceMarket"),l(o.awningTri,"iceMarket"),l(o.cottageWood,"iceBuilding"),l(o.tudorWall,"iceBuilding"),l(o.shingleRoof,"iceBuilding"),l(o.woodClapboard,"iceBuilding"),l(o.stonePlinth,"iceBuilding"),l(o.brick,"iceBuilding"));let u=new ce(13430015),d=new ce(6208754),f=new ce(12904700),g=new ce(6076140),_=new ce(13824255),m=new ce(15792383),p=new ce(14214900),E=new ce(8165040),M=new ce(9495807),y=new ce(3978988),T=-1;return{update(w){let b=Ve(w,0,1);if(Math.abs(b-T)<1e-4)return;T=b;let R=b>.68,x=b>.02;for(let v of r){let{mat:S,kind:I,orig:N}=v;if(!x){S.color.copy(N.color),S.emissive.copy(N.emissive),S.emissiveIntensity=N.emissiveIntensity,S.roughness=N.roughness,S.metalness=N.metalness,S.opacity=N.opacity,S.transparent!==N.transparent&&(S.transparent=N.transparent,S.needsUpdate=!0),S.depthWrite=N.depthWrite,S.envMapIntensity=N.envMapIntensity,v.mapStripped&&(S.map=N.map,S.bumpMap=N.bumpMap,v.mapStripped=!1,S.needsUpdate=!0);continue}if(I==="iceBuilding"||I==="iceMarket"||I==="iceFigure"||I==="icePine"){let A=I==="icePine"?f:I==="iceFigure"?_:u,k=I==="icePine"?g:d,U=I==="iceBuilding"?.54:I==="icePine"?.56:I==="iceFigure"?.62:.58;S.color.copy(N.color).lerp(A,b),S.emissive.copy(N.emissive).lerp(k,b),S.emissiveIntensity=Ae(N.emissiveIntensity,I==="iceBuilding"?.24:.2,b),S.roughness=Ae(N.roughness,.06,b),S.metalness=Ae(N.metalness,.22,b),S.envMapIntensity=Ae(N.envMapIntensity,2.95,b),S.opacity=Ae(N.opacity,U,b),S.transparent||(S.transparent=!0,S.needsUpdate=!0),S.depthWrite=N.depthWrite,R!==v.mapStripped&&(S.map=R?null:N.map,S.bumpMap=R?null:N.bumpMap,v.mapStripped=R,S.needsUpdate=!0)}else I==="frostSnow"?(S.color.copy(N.color).lerp(m,b),S.emissive.copy(N.emissive).lerp(d,b*.25),S.emissiveIntensity=Ae(N.emissiveIntensity,.08,b),S.roughness=Ae(N.roughness,.3,b),S.opacity=Ae(N.opacity,.88,b),S.transparent||(S.transparent=!0,S.needsUpdate=!0)):I==="pondIce"?(S.color.copy(N.color).lerp(M,b),S.emissive.copy(N.emissive).lerp(y,b),S.emissiveIntensity=Ae(N.emissiveIntensity,.58,b),S.roughness=Ae(N.roughness,.14,b),S.metalness=Ae(N.metalness,.1,b),S.envMapIntensity=Ae(N.envMapIntensity,1.85,b)):I==="silverMetal"?(S.color.copy(N.color).lerp(p,b),S.emissive.copy(N.emissive).lerp(d,b*.12),S.emissiveIntensity=Ae(N.emissiveIntensity,.05,b),S.roughness=Ae(N.roughness,.2,b),S.metalness=Ae(N.metalness,.9,b),S.envMapIntensity=Ae(N.envMapIntensity,2.5,b)):I==="silverTimber"&&(S.color.copy(N.color).lerp(E,b),S.roughness=Ae(N.roughness,.28,b),S.metalness=Ae(N.metalness,.72,b),S.envMapIntensity=Ae(N.envMapIntensity,2.1,b))}}}}function dE(s,e){let t=new Pe;t.name="aurora-pond-shimmer",t.position.set(-3.05,.162,2.05),t.visible=!1,e(t);let n=[];for(let a of[.34,.62,.88])for(let c=0;c<36;c++){let h=c/36*Math.PI*2,u=(c+1)/36*Math.PI*2;n.push(Math.cos(h)*a,0,Math.sin(h)*a*.64,Math.cos(u)*a,0,Math.sin(u)*a*.64)}for(let a=0;a<6;a++){let l=a/6*Math.PI*2,c=Math.cos(l),h=Math.sin(l);n.push(0,0,0,c*.78,0,h*.78*.64)}let i=new $e;i.setAttribute("position",new Ze(n,3));let o=new Tt({color:9368319,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),r=new Lt(i,o);return t.add(r),s.add(t),{grp:t,lineMat:o,lines:r}}function qp(s){let{aurAssets:e,leftTerrain:t,rightTerrain:n,leftArch:i,rightArch:o,leftKinetic:r,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,matLibMaterials:f,trackCurve:g,EXPLODED_LAYERS:_,glowHaloMap:m,markIgnore:p}=s;if(!e)return{available:!1,setPrewarmVisible(){},update(){},getMorphWaves:()=>Uo(0)};let E=[],M=[],y=[],T=(Z,pe,we,Ce,z,B,me=.34)=>{if(!m||!Z)return;let ve=new $t({map:m,color:B,transparent:!0,opacity:0,blending:ut,depthWrite:!1}),Se=new Zt(ve);Se.position.set(pe,we,Ce),Se.scale.set(z,z,1),p(Se),Z.add(Se),y.push({mat:ve,baseOp:me})},w=Ge(e.treeAurora,"AUR_TreePlaza_Left"),b=Ge(e.treeAurora,"AUR_TreePlaza_Right");w&&(w.position.set(0,0,-.35),w.visible=!1,p(w),t.add(w)),b&&(b.position.set(0,0,-.35),b.visible=!1,p(b),n.add(b));let R=c?.treeSpinGroup||c?.treeWrap,x=Ge(e.treeAurora,"AUR_TreeSpiral_Root",!1);x&&R&&(x.visible=!1,p(x),$i(x,E,1.35,3.2),T(x,0,.92,0,1.65,16766340,.24),R.add(x));let v=Ge(e.treeAurora,"AUR_CrystalTopper_Root",!1);if(v&&R){v.position.set(0,4.02,0),v.visible=!1,p(v),$i(v,E,1.65,3.6);let Z=v.getObjectByName("AUR_Top_Snowflake"),pe=v.getObjectByName("AUR_AuroraOrbit_0");Z&&M.push({obj:Z,axis:"y",speed:.36}),pe&&M.push({obj:pe,axis:"y",speed:-.62}),T(v,0,.58,0,1.48,16770204,.38),R.add(v)}let S=Ge(e.carouselWindmill,"AUR_PondArch_Root",!1),I=.56;if(S){let Z=new Tn([new G(-1.92,.014,-.18),new G(-2.35,.014,-.12),new G(-2.8,.014,.22),new G(-3.04,.014,.82)]),pe=Z.getPointAt(.86),we=Z.getTangentAt(.86).normalize();S.position.set(pe.x,.02,pe.z),S.rotation.y=Math.atan2(we.x,we.z),S.scale.setScalar(I),S.visible=!1,p(S),$i(S,E,1.1,2.8),T(S,0,1.78,0,.85,9368319,.24),t.add(S)}let N=dE(t,p),A=[],k=h?.cottageNodes||[],U=["A","B","C","A"];k.forEach((Z,pe)=>{let we=U[pe%U.length],Ce=Ge(e.cottageKit,`AUR_Cottage_Wall_${we}`);if(Ce&&(Ce.visible=!1,p(Ce),$i(Ce,E,1.2,3.1),Z.root.add(Ce),A.push({obj:Ce,baseScale:1,delay:pe*.06,mode:"scale"})),Z.roofLocal){let z=Ge(e.cottageKit,`AUR_Cottage_Roof_${we}`);if(z){z.visible=!1,p(z),$i(z,E,1.1,2.9);let B=z.getObjectByName("AUR_CotB_SnowVane");B&&M.push({obj:B,axis:"y",speed:.72}),Z.roofLocal.add(z),A.push({obj:z,baseScale:1,delay:.05+pe*.06,mode:"scale"})}}});let j=Ge(e.carouselWindmill,"AUR_Carousel_Kit");if(j&&d?.root){j.visible=!1,p(j);let Z=j.getObjectByName("AUR_Carousel_RingGear");Z&&M.push({obj:Z,axis:"y",speed:.24}),d.root.add(j),A.push({obj:j,baseScale:1,delay:.06,mode:"scaleY"})}let W=Ge(e.carouselWindmill,"AUR_Carousel_Canopy",!1);if(W&&(d?.deck||d?.root)){W.visible=!1,p(W),$i(W,E,1.25,3.2);let Z=W.getObjectByName("AUR_Carousel_Crown");Z&&M.push({obj:Z,axis:"y",speed:.58}),(d.deck||d.root).add(W),A.push({obj:W,baseScale:1,delay:.1,mode:"scaleY"})}let V=Ge(e.carouselWindmill,"AUR_Windmill_Root",!1),ee=null;V&&(V.position.set(6.55,.02,-3.95),V.rotation.y=-.65,V.scale.setScalar(.76),V.visible=!1,p(V),$i(V,E,1.15,3),ee=V.getObjectByName("AUR_Windmill_Rotor"),T(V,0,.65,0,1.05,7006975,.28),o.add(V),A.push({obj:V,baseScale:.76,delay:.12,mode:"scale"}));let ie=[];(u?.lampPoleCoords||[]).forEach((Z,pe)=>{let we=Ge(e.carouselWindmill,"AUR_Market_CrystalPole");we&&(we.position.set(Z.x,0,Z.z),we.visible=!1,p(we),$i(we,E,1.45,3.4),T(we,0,.98,0,.56,16769178,.3),o.add(we),ie.push({obj:we,delay:pe*.06}))});let he=new Pe;he.name="aurora-train-root",he.visible=!1,p(he),l.add(he);let te=[{name:"AUR_Train_Engine",offset:0,rotY:0},{name:"AUR_Train_Tender",offset:-.044,rotY:0},{name:"AUR_Train_Coach_0",offset:-.095,rotY:0},{name:"AUR_Train_Coach_1",offset:-.151,rotY:0}],ue=[],C=[],P=null,F=null;te.forEach((Z,pe)=>{let we=Ge(e.train,Z.name,!1);if(we){if(we.scale.setScalar(1.22),p(we),$i(we,E,1.35,3.2),pe===0){for(let Ce=0;Ce<6;Ce++){let z=we.getObjectByName(`AUR_Train_Wheel_${Ce}`);z&&C.push(z)}P=we.getObjectByName("AUR_Train_Rod_L"),F=we.getObjectByName("AUR_Train_Rod_R"),T(we,0,.69,.66,.55,16773304,.32)}he.add(we),ue.push({obj:we,offset:Z.offset,rotY:Z.rotY})}});let q=jp(l,m,p),se=uE({cottagesResult:h,carouselResult:d,marketResult:u,leftTerrain:t,leftKinetic:r,matLibMaterials:f}),ye=new G,ne=new G,de=new G,L=0;function ae(Z){w&&(w.visible=Z),b&&(b.visible=Z),x&&(x.visible=Z),v&&(v.visible=Z),S&&(S.visible=Z),N&&(N.grp.visible=Z),he&&(he.visible=Z);for(let pe of A)pe.obj.visible=Z;for(let pe of ie)pe.obj.visible=Z;q.root.visible=Z}function Q({progress:Z,dt:pe,elapsed:we,nightFactor:Ce,speedFactor:z,openAngleDeg:B,explodedAmt:me,trainProgress:ve,windmillAngle:Se,skyOpacity:le}){let Te=Uo(Z),fe=B>20,xe=B>=166,De=Ve(Math.max(Ce,Z*.68),0,1);for(let Ue of E)Ue.mat.emissiveIntensity=Ae(Ue.day,Ue.night,De)*Ve(Z*1.4,0,1);for(let Ue of y)Ue.mat.opacity=Ue.baseOp*Ae(.45,1,De)*Ve(Z*1.4,0,1);let Y=Go(Te.core);w&&(w.visible=fe&&Te.core>.01,w.scale.set(1,Math.max(.01,Y),1)),b&&(b.visible=fe&&Te.core>.01,b.scale.set(1,Math.max(.01,Y),1)),x&&(x.visible=fe&&Te.core>.01,x.scale.setScalar(Math.max(.01,Y)));let Ie=Go(Te.topper);v&&(v.visible=fe&&Te.topper>.01,v.scale.setScalar(Math.max(.01,Ie)));let Be=Go(Te.pond);S&&(S.visible=fe&&Te.pond>.01,S.scale.setScalar(I*Math.max(.01,Be))),N&&(N.grp.visible=fe&&Te.pond>.02,N.lineMat.opacity=Te.pond*Ae(.32,.62,De),N.lines.rotation.y=we*.08);for(let Ue of A){let Me=Ve((Te.buildings-Ue.delay)/Math.max(.1,1-Ue.delay),0,1),oe=Go(Me);Ue.obj.visible=fe&&Me>.01,Ue.obj.visible&&(Ue.mode==="scaleY"?Ue.obj.scale.set(Ue.baseScale,Ue.baseScale*Math.max(.01,oe),Ue.baseScale):Ue.obj.scale.setScalar(Ue.baseScale*Math.max(.01,oe)))}ee&&(ee.rotation.z=-Se);for(let Ue of ie){let Me=Ve((Te.market-Ue.delay)/Math.max(.1,1-Ue.delay),0,1),oe=Go(Me);Ue.obj.visible=fe&&Me>.01,Ue.obj.scale.set(1,Math.max(.01,oe),1)}for(let Ue of M)Ue.axis==="y"?Ue.obj.rotation.y+=pe*Ue.speed:Ue.axis==="z"&&(Ue.obj.rotation.z+=pe*Ue.speed);let Fe=fe&&Te.trainAurora>.01;if(he.visible=Fe,Fe&&g){L+=pe*3.8*z;for(let oe of C)oe.rotation.x=L;P&&(P.position.y=.14+Math.sin(L)*.032,P.position.z=.02+Math.cos(L)*.032),F&&(F.position.y=.14-Math.sin(L)*.032,F.position.z=.02-Math.cos(L)*.032);let Ue=me*_[4].offsetY,Me=1.22*Go(Te.trainAurora);for(let oe of ue){let H=((ve+oe.offset)%1+1)%1;g.getPointAt(H,ye),g.getTangentAt(H,ne);let $=xe?he:ye.x<0?r:a;oe.obj.parent!==$&&$.add(oe.obj),oe.obj.position.set(ye.x,(xe?Ue:0)+.04,ye.z),de.set(ye.x+ne.x,oe.obj.position.y,ye.z+ne.z),oe.obj.lookAt(de),oe.obj.rotation.y+=oe.rotY,oe.obj.scale.setScalar(Math.max(.01,Me))}}se.update(Te.buildings);let ke=le!==void 0?le:Te.sky;q.update(B>90&&ke>.01,ke,we,Ce)}return{available:!0,setPrewarmVisible:ae,update:Q,getMorphWaves:Uo}}function Rl(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function fE(s,e,t){let n=s.index?s.toNonIndexed():s.clone();n.applyMatrix4(e),n.attributes.normal||n.computeVertexNormals();let i=n.attributes.position.count,o=new Float32Array(i*3);for(let r=0;r<i;r++)o[r*3]=t[0],o[r*3+1]=t[1],o[r*3+2]=t[2];for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);return n.setAttribute("color",new et(o,3)),n}function vi(s,e,t,n){let i=new $e,o=new Float32Array([s[0],s[1],s[2],e[0],e[1],e[2],t[0],t[1],t[2]]);i.setAttribute("position",new et(o,3)),i.computeVertexNormals();let r=new Float32Array([n[0],n[1],n[2],n[0],n[1],n[2],n[0],n[1],n[2]]);return i.setAttribute("color",new et(r,3)),i}function Sl(s,e,t,n,i){let o=new $e,r=new Float32Array([s[0],s[1],s[2],e[0],e[1],e[2],t[0],t[1],t[2],s[0],s[1],s[2],t[0],t[1],t[2],n[0],n[1],n[2]]);o.setAttribute("position",new et(r,3)),o.computeVertexNormals();let a=new Float32Array(18);for(let l=0;l<6;l++)a[l*3]=i[0],a[l*3+1]=i[1],a[l*3+2]=i[2];return o.setAttribute("color",new et(a,3)),o}function pE(){if(typeof document>"u")return null;let s=512,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n-10,i,35,n,i,245);o.addColorStop(0,"rgba(255,244,200,0.48)"),o.addColorStop(.45,"rgba(255,228,162,0.16)"),o.addColorStop(1,"rgba(255,220,150,0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=document.createElement("canvas");r.width=r.height=s;let a=r.getContext("2d"),l=a.createLinearGradient(n-120,i-120,n+110,i+120);l.addColorStop(0,"#fff9e2"),l.addColorStop(.55,"#fce4a6"),l.addColorStop(1,"#edd086"),a.fillStyle=l,a.beginPath(),a.arc(n,i,134,0,Math.PI*2),a.fill(),a.globalCompositeOperation="destination-out",a.beginPath(),a.arc(n+58,i-34,118,0,Math.PI*2),a.fill(),t.save(),t.shadowColor="rgba(18, 28, 48, 0.42)",t.shadowBlur=14,t.shadowOffsetX=6,t.shadowOffsetY=9,t.drawImage(r,0,0),t.restore();let c=new Xt(e);return c.colorSpace=vt,c.anisotropy=4,c}function $p(s=0){if(typeof document>"u")return null;let e=512,t=256,n=document.createElement("canvas");n.width=e,n.height=t;let i=n.getContext("2d"),o=(l,c,h)=>{i.beginPath();let u=c+52*h,d=s===0?[[-145,24,46],[-82,-2,62],[6,-24,78],[92,2,58],[150,26,42]]:[[-130,26,44],[-54,-14,68],[38,-8,64],[118,22,46]];i.moveTo(l+d[0][0]-d[0][2]*.78,u);for(let[g,_,m]of d)i.arc(l+g*h,c+_*h,m*h,Math.PI,0,!1);let f=d[d.length-1];i.lineTo(l+f[0]*h+f[2]*h*.85,u),i.closePath()};i.save(),i.shadowColor="rgba(10, 20, 38, 0.40)",i.shadowBlur=16,i.shadowOffsetX=4,i.shadowOffsetY=12,o(e*.5+14,t*.54-6,.96),i.fillStyle="#c8d2de",i.fill(),i.restore(),i.save(),i.shadowColor="rgba(14, 24, 42, 0.32)",i.shadowBlur=10,i.shadowOffsetX=2,i.shadowOffsetY=8,o(e*.5-6,t*.56,.92);let r=i.createLinearGradient(0,t*.25,0,t*.82);r.addColorStop(0,"#f5f6f7"),r.addColorStop(.7,"#ebe7de"),r.addColorStop(1,"#dfcfb8"),i.fillStyle=r,i.fill(),i.restore();let a=new Xt(n);return a.colorSpace=vt,a.anisotropy=4,a}function mE(){if(typeof document>"u")return null;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5;t.save(),t.translate(n,i),t.strokeStyle="#f5f7fb",t.fillStyle="#f5f7fb",t.lineCap="round",t.lineJoin="round",t.shadowColor="rgba(10, 20, 40, 0.45)",t.shadowBlur=8,t.shadowOffsetX=3,t.shadowOffsetY=5,t.lineWidth=6.5,t.beginPath();for(let r=0;r<6;r++){let a=r/6*Math.PI*2,l=Math.cos(a)*24,c=Math.sin(a)*24;r===0?t.moveTo(l,c):t.lineTo(l,c)}t.closePath(),t.stroke();for(let r=0;r<6;r++){t.save(),t.rotate(r/6*Math.PI*2),t.lineWidth=7.5,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-104),t.stroke(),t.lineWidth=6;for(let[a,l]of[[-46,26],[-74,22]])t.beginPath(),t.moveTo(-l*.72,a-l*.68),t.lineTo(0,a),t.lineTo(l*.72,a-l*.68),t.stroke();t.beginPath(),t.moveTo(0,-114),t.lineTo(7,-102),t.lineTo(0,-90),t.lineTo(-7,-102),t.closePath(),t.fill(),t.restore()}t.restore();let o=new Xt(e);return o.colorSpace=vt,o.anisotropy=4,o}function gE(){if(typeof document>"u")return null;let s=256,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=s*.5,o=t.createRadialGradient(n,i,8,n,i,118);o.addColorStop(0,"rgba(255,228,150,0.42)"),o.addColorStop(1,"rgba(255,210,120,0.0)"),t.fillStyle=o,t.fillRect(0,0,s,s);let r=92,a=38,l=[];for(let h=0;h<10;h++){let u=h*Math.PI/5-Math.PI*.5,d=h%2===0?r:a;l.push([n+Math.cos(u)*d,i+Math.sin(u)*d])}for(let h=0;h<10;h++){let u=l[h],d=l[(h+1)%10];t.beginPath(),t.moveTo(n,i),t.lineTo(u[0],u[1]),t.lineTo(d[0],d[1]),t.closePath(),t.fillStyle=h%2===0?"#fde39b":"#d2a24c",t.fill()}let c=new Xt(e);return c.colorSpace=vt,c}function yE(){if(typeof document>"u")return null;let s=64,e=document.createElement("canvas");e.width=e.height=s;let t=e.getContext("2d"),n=s*.5,i=t.createRadialGradient(n,n,0,n,n,n*.85);i.addColorStop(0,"rgba(255,254,248,1.0)"),i.addColorStop(.45,"rgba(248,250,255,0.88)"),i.addColorStop(.75,"rgba(230,238,250,0.20)"),i.addColorStop(1,"rgba(230,238,250,0.0)"),t.fillStyle=i,t.fillRect(0,0,s,s);let o=new Xt(e);return o.colorSpace=vt,o}function _E(s,e){let t=Rl(20261225),n=[],i=[],o=[],r=-12.4,a=x=>x*Math.PI/180,l=(x,v,S,I,N=0)=>{let A=Math.sin(x),k=Math.cos(x);return[A*(v-N)+k*S,I,-k*(v-N)+A*S]},c=(x,v,S,I,N=.44,A=1.15)=>{let k=r,U=l(x,v,0,S,A),j=l(x,v,-I,k,0),W=l(x,v,I,k,0),V=l(x,v,0,k,A*.45),ee=[.64,.75,.85],ie=[.46,.59,.72];n.push(vi(j,V,U,ee)),n.push(vi(V,W,U,ie));let X=S-(S- -6.8)*N,he=(S-X)/(S-k),te=I*he,ue=l(x,v,0,S+.03,A+.16),C=l(x,v,-te,X,.14),P=l(x,v,te,X,.14),F=l(x,v,0,X-.72,A*.78+.18),q=l(x,v,-te*.46,X+.42,A*.44+.17),se=l(x,v,te*.46,X+.38,A*.44+.17),ye=[.95,.96,.98],ne=[.83,.88,.93];n.push(vi(C,q,ue,ye)),n.push(vi(q,F,ue,ye)),n.push(vi(F,se,ue,ne)),n.push(vi(se,P,ue,ne))},h=(x,v,S,I,N,A=!1)=>{let k=A?[.93,.95,.97]:[.27,.47,.45],U=A?[.79,.85,.9]:[.16,.32,.34],j=[.95,.96,.98],W=[.84,.89,.93],V=[{y0:0,y1:.44,w:N},{y0:.28,y1:.74,w:N*.76},{y0:.56,y1:1,w:N*.52}];for(let ee of V){let ie=S+ee.y0*I,X=S+ee.y1*I,he=ee.w*.28,te=l(x,v,0,X,he),ue=l(x,v,-ee.w,ie,0),C=l(x,v,ee.w,ie,0),P=l(x,v,0,ie-.08,he);if(n.push(vi(ue,P,te,k)),n.push(vi(P,C,te,U)),!A){let F=X-(X-ie)*.38,q=ee.w*.38,se=l(x,v,0,X+.02,he+.08),ye=l(x,v,-q,F,.06),ne=l(x,v,q,F,.06),de=l(x,v,0,F-.06,he+.09);n.push(vi(ye,de,se,j)),n.push(vi(de,ne,se,W))}}},u=(x,v,S,I=1)=>{let N=1.85*I,A=1.25*I,k=1.05*I,U=new it(1,1,1),j=new rt,W=new nn,V=new G,ee=new G,ie=(q,se,ye,ne,de,L,ae,Q,Z,pe=0)=>{let we=l(x,v,ye,ne,de);V.set(we[0],we[1],we[2]),W.setFromEuler(new bn(0,-x,pe,"YXZ")),ee.set(L,ae,Q),j.compose(V,W,ee),q.push(fE(se,j,Z))};ie(n,U,0,S+A*.5,.25,N,A,k,[.46,.31,.22]);let X=.85*I,he=l(x,v,0,S+A+X,.25+k*.55),te=l(x,v,-N*.64,S+A-.06,.25+k*.55),ue=l(x,v,N*.64,S+A-.06,.25+k*.55);n.push(vi(te,ue,he,[.44,.29,.2]));let C=l(x,v,0,S+A+X+.22*I,.25+k*.62),P=l(x,v,-N*.68,S+A+.14*I,.25+k*.62),F=l(x,v,N*.68,S+A+.14*I,.25+k*.62);n.push(Sl(te,he,C,P,[.95,.96,.98])),n.push(Sl(he,ue,F,C,[.85,.89,.94])),ie(n,U,-N*.28,S+A+X*.72,.22,.22*I,.62*I,.22*I,[.56,.43,.36]);for(let q of[-.52*I,0,.52*I])ie(i,U,q,S+A*.46,.25+k*.52,.26*I,.32*I,.08,[1,.84,.52]);ie(i,U,0,S+A+X*.34,.25+k*.56,.22*I,.24*I,.08,[1,.87,.58]),U.dispose()},d=(x,v,S,I,N)=>{for(let U=0;U<144;U++){let j=U/144*Math.PI*2,W=(U+1)/144*Math.PI*2,V=v+S(j),ee=v+S(W),ie=l(j,x,0,V,0),X=l(W,x,0,ee,0),he=l(j,x,0,V-1.35,0),te=l(W,x,0,ee-1.35,0),ue=l(j,x,0,-24,0),C=l(W,x,0,-24,0);o.push(Sl(he,te,X,ie,I)),o.push(Sl(ue,C,te,he,N))}},f=[{a:a(-36),y:2.05,w:12.2,sf:.46},{a:a(-22),y:.05,w:10.4,sf:.4},{a:a(-9),y:-1.65,w:9.8,sf:.34},{a:a(6),y:-1.75,w:10.2,sf:.34},{a:a(21),y:0,w:10.4,sf:.4},{a:a(35),y:2,w:12.2,sf:.46},{a:a(56),y:1.05,w:11.4,sf:.42},{a:a(76),y:2.1,w:12,sf:.46},{a:a(96),y:.05,w:10.6,sf:.38},{a:a(118),y:1.75,w:11.8,sf:.44},{a:a(140),y:-.15,w:10.4,sf:.38},{a:a(162),y:1.95,w:12,sf:.46},{a:a(182),y:-.25,w:10.6,sf:.36},{a:a(-156),y:1.85,w:11.8,sf:.45},{a:a(-134),y:-.05,w:10.6,sf:.38},{a:a(-110),y:2.05,w:12,sf:.46},{a:a(-88),y:.05,w:10.6,sf:.38},{a:a(-66),y:1.65,w:11.6,sf:.44},{a:a(-50),y:.15,w:10,sf:.4}];for(let x=0;x<f.length;x++){let v=f[x];c(v.a,33.2+x%2*.55,v.y,v.w,v.sf,1.45)}let g=x=>Math.sin(x*4+.5)*.52+Math.cos(x*7-.8)*.28;d(30.2,-4.65,g,[.85,.9,.95],[.68,.76,.84]);let _=[{a:a(-31.5),s:.96},{a:a(28.5),s:.86},{a:a(33.5),s:1},{a:a(72),s:.94},{a:a(108),s:.9},{a:a(148),s:.96},{a:a(-164),s:.92},{a:a(-126),s:.96},{a:a(-82),s:.92}];for(let x of _){let v=-4.65+g(x.a)-.15;u(x.a,29.85,v,x.s)}let m=78;for(let x=0;x<m;x++){let v=x/m*Math.PI*2+(t()-.5)*.04,S=!1;for(let j of _)if(Math.abs(Math.atan2(Math.sin(v-j.a),Math.cos(v-j.a)))<a(3.6)){S=!0;break}if(S)continue;let I=-4.65+g(v)-.28,N=Math.atan2(Math.sin(v),Math.cos(v)),k=Math.abs(N)<a(14)?1.85+t()*.85:2.25+t()*1.45,U=k*(.36+t()*.08);h(v,29.6+(t()-.5)*.5,I,k,U,t()>.72)}let p=x=>Math.cos(x*5-.4)*.46+Math.sin(x*9+1.1)*.22;d(27.6,-6.15,p,[.91,.93,.96],[.76,.81,.87]);let E=[{a:a(-43.5),h:3.6,white:!1},{a:a(-40.5),h:3.1,white:!1},{a:a(-37.8),h:2.5,white:!0},{a:a(-35.2),h:2.9,white:!1},{a:a(36.2),h:2.8,white:!1},{a:a(39),h:3.3,white:!1},{a:a(41.8),h:2.7,white:!0},{a:a(44.6),h:3.5,white:!1}];for(let x=56;x<312;x+=12){let v=a(x);t()>.68||E.push({a:v,h:2.4+t()*1.35,white:t()>.72})}for(let x of E){let v=-6.15+p(x.a)-.25;h(x.a,27.35,v,x.h,x.h*.37,x.white)}let M={uOpacity:{value:1},uNight:{value:1}},y=new dt({uniforms:M,transparent:!0,depthWrite:!0,fog:!1,vertexColors:!0,vertexShader:`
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
    `}),T=new D(dn(n,!1),y);T.name="papercraft-alps-and-pines",T.renderOrder=-6,n.forEach(x=>x.dispose());let w=new D(dn(o,!1),y);w.name="papercraft-snow-ribbons",w.renderOrder=-5,o.forEach(x=>x.dispose());let b=new at({color:16767358,transparent:!0,opacity:1,fog:!1,toneMapped:!1}),R=new D(dn(i,!1),b);return R.name="papercraft-chalet-windows",R.renderOrder=-4,i.forEach(x=>x.dispose()),e(T),e(w),e(R),s.add(T,w,R),{paperUniforms:M,winMat:b}}function Kp(s,e,t){let n=new Pe;n.name="papercraft-sky-360",n.visible=!0,t(n),s.add(n);let i={uOpacity:{value:1},uNight:{value:1},uTime:{value:0}},o=new dt({uniforms:i,side:Dt,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),r=new D(new Je(42,48,32),o);r.name="papercraft-sky-dome",r.renderOrder=-10,n.add(r);let a=yE(),l=520,c=new Float32Array(l*3),h=Rl(202601);for(let A=0;A<l;A++){let k=h()*Math.PI*2,U=-.06+Math.pow(h(),.75)*1.02,j=Math.sqrt(Math.max(1e-4,1-U*U)),W=39;c[A*3]=Math.sin(k)*j*W,c[A*3+1]=U*W,c[A*3+2]=-Math.cos(k)*j*W}let u=new $e;u.setAttribute("position",new et(c,3));let d=new kt({color:16251391,map:a,size:.26,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}),f=new Rt(u,d);f.name="papercraft-sky-dots",f.renderOrder=-9,n.add(f);let g=A=>A*Math.PI/180,_=pE(),m=$p(0),p=$p(1),E=mE(),M=gE(),y=new gt(1,1),T=[],w=(A,k,U,j,W,V,ee,ie={})=>{if(!A)return null;let X=new at({map:A,transparent:!0,opacity:ee,depthWrite:!1,side:ct,fog:!1}),he=new D(y,X);he.position.set(Math.sin(k)*U,j,-Math.cos(k)*U),he.lookAt(0,j,0),he.scale.set(W,V,1),he.renderOrder=ie.renderOrder??-8,n.add(he);let te={mesh:he,mat:X,baseOp:ee,a0:k,r:U,y:j,isMoon:!!ie.isMoon,isStar:!!ie.isStar,spin:ie.spin||0,drift:ie.drift||0,bobAmp:ie.bobAmp||0,phase:ie.phase||k*2.1};return T.push(te),te};w(_,g(-11.5),35.8,1.95,5.2,5.2,.98,{isMoon:!0,renderOrder:-8});let b=null;if(e){b=new $t({map:e,color:16772288,transparent:!0,opacity:.26,blending:ut,depthWrite:!1,fog:!1});let A=new Zt(b);A.position.set(Math.sin(g(-11.5))*36.2,1.95,-Math.cos(g(-11.5))*36.2),A.scale.set(7.2,7.2,1),A.renderOrder=-9,n.add(A)}let R=[{a:g(-22.5),y:2.35,w:6.4,h:3.2,v:0},{a:g(12.5),y:1.05,w:5.2,h:2.6,v:1},{a:g(24.5),y:2.45,w:6.8,h:3.4,v:0},{a:g(50),y:1.65,w:5.8,h:2.9,v:1},{a:g(76),y:2.55,w:6.6,h:3.3,v:0},{a:g(104),y:1.25,w:5.4,h:2.7,v:1},{a:g(132),y:2.35,w:6.4,h:3.2,v:0},{a:g(160),y:1.45,w:5.6,h:2.8,v:1},{a:g(-172),y:2.45,w:6.6,h:3.3,v:0},{a:g(-144),y:1.35,w:5.4,h:2.7,v:1},{a:g(-116),y:2.5,w:6.4,h:3.2,v:0},{a:g(-88),y:1.4,w:5.6,h:2.8,v:1},{a:g(-60),y:2.3,w:6.2,h:3.1,v:0},{a:g(-40),y:1.15,w:4.8,h:2.4,v:1}];for(let A=0;A<R.length;A++){let k=R[A];w(k.v===0?m:p,k.a,35+A%3*.45,k.y,k.w,k.h,.96,{drift:.0022*(A%2===0?1:-1),bobAmp:.09,phase:A*1.3,renderOrder:-8})}let x=[{a:g(-29.5),y:3.1,s:1.55},{a:g(-19.5),y:.75,s:1.1},{a:g(7),y:2.75,s:1.85},{a:g(21.5),y:.78,s:1.05},{a:g(38),y:2.7,s:1.5}],v=Rl(202699);for(let A=52;A<322;A+=14)x.push({a:g(A+(v()-.5)*6),y:.65+v()*2.85,s:1.05+v()*.85});for(let A=0;A<x.length;A++){let k=x[A];w(E,k.a,34.6,k.y,k.s,k.s,.92,{spin:(A%2===0?1:-1)*.06,bobAmp:.08,phase:A*.9,renderOrder:-7})}let S=[{a:g(-38),y:1.9,s:.86},{a:g(-17.5),y:2.4,s:.82},{a:g(-7.5),y:2.18,s:.88},{a:g(16.5),y:2.42,s:.84},{a:g(32.5),y:1.85,s:.78}],I=Rl(202677);for(let A=48;A<320;A+=13)S.push({a:g(A+(I()-.5)*5),y:1.15+I()*2.35,s:.68+I()*.34});for(let A=0;A<S.length;A++){let k=S[A];w(M,k.a,35.4,k.y,k.s,k.s,.94,{isStar:!0,bobAmp:.06,phase:A*1.7,renderOrder:-7})}let N=_E(n,t);return{skyRoot:n,update(A,k,U,j=1){let W=A&&k>.01;if(n.visible=W,!W)return;let V=Math.max(0,Math.min(1,k)),ee=Math.max(0,Math.min(1,j));i.uOpacity.value=V,i.uNight.value=ee,i.uTime.value=U,N.paperUniforms.uOpacity.value=V,N.paperUniforms.uNight.value=ee,N.winMat.opacity=V*(.35+.65*ee)*(.94+Math.sin(U*1.8)*.06),d.opacity=V*Math.max(0,(ee-.25)/.75)*.82,b&&(b.opacity=V*(.08+.22*ee));for(let ie=0;ie<T.length;ie++){let X=T[ie],he=X.baseOp*V;(X.isMoon||X.isStar)&&(he*=.28+.72*ee),X.mat.opacity=he;let te=X.a0+Math.sin(U*.16+X.phase)*X.drift*8,ue=X.y+Math.sin(U*.45+X.phase)*X.bobAmp;X.mesh.position.set(Math.sin(te)*X.r,ue,-Math.cos(te)*X.r),X.mesh.lookAt(0,ue,0),X.spin!==0&&(X.mesh.rotation.z+=U*X.spin)}}}}var y2=No-.34,_2=mi*.5-.34;function Zp(s,e,t,n=null,i=null,o=null,r=null,a=null,l=null){let c=s.materials,h=yl(20261225),u=new Pe;u.name="left-page-content";let d=new Pe;d.name="right-page-content";let f=new Pe;f.name="spine-vfold-content",f.position.set(0,-Wi,0),t.leftPageSurface.add(u),t.rightPageSurface.add(d),t.spineCenterGroup.add(f);let g=new Pe,_=new Pe,m=new Pe;u.add(g,_,m);let p=new Pe,E=new Pe,M=new Pe;d.add(p,E,M);let y=new Pe;f.add(y);let T=new Pe;T.name="layer-fx";let w=(H,$,J="solid",_e=[],Re=.05)=>(H.name=$,H.userData.clipEntity=$,H.userData.clipCategory=J,H.userData.clipAllowWith=_e,H.userData.clipShrink=Re,H),b=H=>(H.userData.clipIgnore=!0,H),R=[],x=(H,$)=>{H.traverse(J=>{J.isMesh&&(J.userData.landmarkId=$,R.push(J))})},v=[],S=[],I=[],N=[],A=new Tn([new G(-5.85,.08,1.9),new G(-5.15,.08,4.08),new G(-2.5,.08,4.28),new G(0,.08,4.28),new G(2.5,.08,4.28),new G(5.15,.08,4.08),new G(5.85,.08,1.9),new G(5.75,.08,.25),new G(4.25,.08,-.95),new G(2.72,.08,-2.25),new G(0,.08,-2.75),new G(-2.72,.08,-2.25),new G(-4.25,.08,-.95),new G(-5.75,.08,.25)],!0,"catmullrom",.45);vE(g,p,c,A),xE(g,p,c,h),n&&n.pond&&n.props?Ep(g,c,n,e,v,I,x,w):EE(g,c,e,v,I,x,w);let k=n&&n.cottage?Mp(_,E,c,n,e,v,I,N,x,w,b):tp(_,E,c,e,v,I,N,x,w,b),U=n&&n.market?wp(E,c,n,e,v,I,x,w,b):np(E,c,e,v,I,x,w,b),j=n&&n.carouselWindmill?bp(_,c,n,e,x,w,b):ip(_,c,e,x,w,b),W=sp(E,c,e,x,w,b);ME(_,E,c,e,h,w,b),Hp(g,p,_,E,c,v,b);let V=op(y,g,p,c,s.glowHaloMap,e,v,S,I,x,w,b),ee=null,ie=null,X=H=>{if(!(ee||!H?.treeCelestial||!V?.treeSpinGroup)&&(ee=Ge(H.treeCelestial,"ZOD_TreeGarlands_Root",!0),ie=ee?.getObjectByName("ZOD_Garlands_Waist")||null,ee)){b(ee);let $=new Set;ee.traverse(J=>{if(!J.isMesh||!J.material)return;(J.material.name||"").includes("Bulb")&&!$.has(J.material.uuid)&&($.add(J.material.uuid),S.push({mat:J.material,phase:.7}))}),V.treeSpinGroup.add(ee)}};X(o);let he=n&&n.train?Tp(T,m,M,c,n,e,A,v,I,x,w,b,vn):rp(T,m,M,c,e,A,I,x,w,b,vn),te=n&&n.pond?Sp(m,n,x,w):wE(m,c,x,w),ue=bE(T,c,N,he.chimneyAnchor,b),C=TE(T,c,b),P=SE(T,h,s.softDotMap,b);Bn(g),Bn(p),Bn(_),Bn(E);let F=g.getObjectByName("plaza-left");F&&Bn(F,new Set,{ignoreLandmarkId:!0,assignLandmarkId:"tree",interactiveMeshesOut:R});let q=p.getObjectByName("plaza-right");q&&Bn(q,new Set,{ignoreLandmarkId:!0,assignLandmarkId:"tree",interactiveMeshesOut:R}),W?.root&&Bn(W.root,new Set(W.root.children.filter(H=>H.type==="Group")),{ignoreLandmarkId:!0,assignLandmarkId:"carousel",interactiveMeshesOut:R});let se=()=>({available:!1,update(){},setPrewarmVisible(){}}),ye=H=>H?kp({spAssets:H,leftTerrain:g,rightTerrain:p,leftArch:_,rightArch:E,leftKinetic:m,rightKinetic:M,fxRoot:T,treeResult:V,cottagesResult:k,marketResult:U,carouselResult:j,windmillResult:W,paperTrainResult:he,trackCurve:A,EXPLODED_LAYERS:vn,emissiveWindows:v,localLights:I,glowHaloMap:s.glowHaloMap,markEntity:w,markIgnore:b}):se(),ne=H=>H?Up({zodAssets:H,leftTerrain:g,rightTerrain:p,leftArch:_,rightArch:E,leftKinetic:m,rightKinetic:M,fxRoot:T,treeResult:V,cottagesResult:k,marketResult:U,carouselResult:j,windmillResult:W,trackCurve:A,EXPLODED_LAYERS:vn,glowHaloMap:s.glowHaloMap,bookCoverMat:null,markIgnore:b}):se(),de=H=>H?Vp({cndAssets:H,leftTerrain:g,rightTerrain:p,leftArch:_,rightArch:E,leftKinetic:m,rightKinetic:M,fxRoot:T,treeResult:V,cottagesResult:k,marketResult:U,carouselResult:j,trackCurve:A,EXPLODED_LAYERS:vn,glowHaloMap:s.glowHaloMap,markIgnore:b}):se(),L=H=>H?Yp({inkAssets:H,leftTerrain:g,rightTerrain:p,leftArch:_,rightArch:E,leftKinetic:m,rightKinetic:M,fxRoot:T,treeResult:V,cottagesResult:k,marketResult:U,carouselResult:j,trackCurve:A,EXPLODED_LAYERS:vn,glowHaloMap:s.glowHaloMap,markIgnore:b}):se(),ae=H=>H?qp({aurAssets:H,leftTerrain:g,rightTerrain:p,leftArch:_,rightArch:E,leftKinetic:m,rightKinetic:M,fxRoot:T,treeResult:V,cottagesResult:k,marketResult:U,carouselResult:j,skatersResult:te,matLibMaterials:c,trackCurve:A,EXPLODED_LAYERS:vn,glowHaloMap:s.glowHaloMap,markIgnore:b}):se(),Q=ye(i),Z=ne(o),pe=de(r),we=L(a),Ce=ae(l);function z(H,$){return $?H==="steampunk"&&!Q.available?(Q=ye($),Q.available):H==="constellation"&&!Z.available?(X($),Z=ne($),Z.available):H==="candyland"&&!pe.available?(pe=de($),pe.available):H==="inkwinter"&&!we.available?(we=L($),we.available):H==="aurora"&&!Ce.available?(Ce=ae($),Ce.available):!0:!1}let B=c.bookCover?c.bookCover.color.clone():null,me={papercraft:B?B.clone():new ce(2641469),steampunk:B?B.clone():new ce(2641469),constellation:new ce(991044),candyland:new ce(7022652),inkwinter:new ce(1780276),aurora:new ce(5404050)},ve={papercraft:new ce(16118506),steampunk:new ce(14198856),constellation:new ce(14334058),candyland:new ce(16773364),inkwinter:new ce(14726228),aurora:new ce(15792383)},Se={papercraft:V?.baseGreenDarkColor?V.baseGreenDarkColor.clone():new ce(2972229),steampunk:V?.baseGreenDarkColor?V.baseGreenDarkColor.clone():new ce(2972229),constellation:new ce(737330),candyland:new ce(2652258),inkwinter:new ce(1456180),aurora:new ce(11458804)},le={papercraft:V?.baseGreenLightColor?V.baseGreenLightColor.clone():new ce(4289628),steampunk:V?.baseGreenLightColor?V.baseGreenLightColor.clone():new ce(4289628),constellation:new ce(1334857),candyland:new ce(4958349),inkwinter:new ce(2973270),aurora:new ce(15005439)},Te=new ce(6471410),fe=["papercraft","steampunk","constellation","candyland","inkwinter","aurora"],xe=(H,$,J)=>{let _e=0;for(let re of fe)_e+=J[re]||0;let Re=_e>1e-5?1/_e:1;H.setRGB(0,0,0);for(let re of fe){let Oe=(J[re]||0)*Re;if(Oe>1e-5){let We=$[re];H.r+=We.r*Oe,H.g+=We.g*Oe,H.b+=We.b*Oe}}},De=Kp(T,s.glowHaloMap,b),Y={openAngleDeg:180,explodedAmount:0,targetExplodedAmount:0,themeId:"papercraft",activeStyleId:"steampunk",themeProgress:0,targetThemeProgress:0,steampunkProgress:0,constellationProgress:0,candylandProgress:0,inkwinterProgress:0,auroraProgress:0,skyWeights:{papercraft:1,steampunk:0,constellation:0,candyland:0,inkwinter:0,aurora:0},themeAnimActive:!1,themeTransitionDur:3.4,rpm:28,playing:!0,trainProgress:.14,trainBoost:0,treeSpinBoost:0,treeMusicTime:0,roofOpen:!1,roofProgress:0,marketCheerTime:0,pondTwirlTime:0,carouselBoostTime:0,carouselAngle:0,windmillAngle:0,skaterPhase:0,selectedLandmarkId:null,showAudioNodes:!1,snowEnabled:!0,confettiMode:!1,snowDensity:.65,windSpeed:.35},Ie={steampunk:"steampunkProgress",constellation:"constellationProgress",candyland:"candylandProgress",inkwinter:"inkwinterProgress",aurora:"auroraProgress"};function Be(H){qi.includes(H)?(Y.themeId=H,Y.activeStyleId=H,Y.targetThemeProgress=1,Y.themeAnimActive=!0,H==="steampunk"&&Q.triggerMorphBurst&&Q.triggerMorphBurst()):(Y.themeId="papercraft",Y.targetThemeProgress=0,Y.themeAnimActive=!0,Q.triggerMorphBurst&&Y.steampunkProgress>.1&&Q.triggerMorphBurst())}function Fe(H,$=Y.activeStyleId){let J=Ve(H,0,1),_e=qi.includes($)?$:"steampunk";Y.activeStyleId=_e,Y.themeProgress=J,Y.targetThemeProgress=J,Y.themeAnimActive=!1,Y.themeId=J>=.5?_e:"papercraft";for(let Re of qi)Y[Ie[Re]]=Re===_e?J:0,Y.skyWeights[Re]=Re===_e?J:0;Y.skyWeights.papercraft=1-J}function ke(H){for(let $ of e)$.visible=H}function Ue(H,$){let J=Y.openAngleDeg,_e=Ke(160,178,J);Y.explodedAmount=Ae(Y.explodedAmount,Y.targetExplodedAmount*_e,Math.min(1,H*6.5));let Re=Y.explodedAmount;g.position.y=Re*vn[1].offsetY,p.position.y=Re*vn[1].offsetY,_.position.y=Re*vn[2].offsetY,E.position.y=Re*vn[2].offsetY,y.position.y=Re*vn[3].offsetY,m.position.y=Re*vn[4].offsetY,M.position.y=Re*vn[4].offsetY,u.visible=$.itemsVisible,d.visible=$.itemsVisible,f.visible=$.itemsVisible,u.scale.set(1,$.pageScaleY,1),d.scale.set(1,$.pageScaleY,1);let re=Ae(.02,1,Ke(38,165,J));V.treeWrap.scale.set(re,$.treeScaleY,Ae(.18,1,Ke(32,158,J))),f.position.y=Ae(.12,-Wi,Ke(20,165,J)),T.visible=J>65}function Me(H){switch(H){case"tree-music":return Y.treeSpinBoost=2.6,Y.treeMusicTime=4.2,"\u5DF2\u5C55\u5F00\u5723\u8BDE\u6811\u516B\u97F3\u76D2\uFF0C\u5F69\u706F\u5F8B\u52A8\u4E2D";case"train-whistle":return Y.trainBoost=2.2,ue.burstTrainSteam(),"\u84B8\u6C7D\u5C0F\u706B\u8F66\u62C9\u54CD\u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B\u5E76\u52A0\u901F\u51FA\u53D1";case"cottage-roof":return Y.roofOpen=!Y.roofOpen,Y.roofOpen?"03 \u53F7\u5C0F\u5C4B\u539A\u96EA\u5C4B\u9876\u5DF2\u6380\u5F00\uFF0C\u7AA5\u89C1\u6696\u5FC3\u58C1\u7089\u4E0E\u6276\u624B\u6905":"03 \u53F7\u5C0F\u5C4B\u5C4B\u9876\u5DF2\u8F7B\u8F7B\u5408\u4E0A";case"market-cheer":return Y.marketCheerTime=4,"\u51AC\u65E5\u5E02\u96C6\u4E32\u706F\u70B9\u4EAE\uFF0C\u6BDB\u6BE1\u6751\u6C11\u6B22\u547C\u6447\u94C3";case"pond-twirl":return Y.pondTwirlTime=4.2,"\u51B0\u9762\u6ED1\u51B0\u5C0F\u4EBA\u5F00\u542F\u82B1\u6837\u65CB\u8F6C\u8868\u6F14";case"carousel-boost":return Y.carouselBoostTime=4.5,"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66\u5F00\u542F\u534E\u5C14\u5179\u52A0\u901F";default:return"\u673A\u5173\u5DF2\u89E6\u53D1"}}function oe(H,$,J,_e){Ue(H,_e);let Re=Y.playing?Y.rpm/28:0;Y.trainBoost=Math.max(0,Y.trainBoost-H*.72),Y.treeSpinBoost=Math.max(0,Y.treeSpinBoost-H*.85),Y.treeMusicTime=Math.max(0,Y.treeMusicTime-H),Y.marketCheerTime=Math.max(0,Y.marketCheerTime-H),Y.pondTwirlTime=Math.max(0,Y.pondTwirlTime-H),Y.carouselBoostTime=Math.max(0,Y.carouselBoostTime-H);let re=Y.openAngleDeg>=166,Oe=re?.044*Re+.085*Y.trainBoost:0;Y.trainProgress=(Y.trainProgress+H*Oe)%1,he.update(Y.trainProgress,$,Re+Y.trainBoost,re,Y.openAngleDeg,Y.explodedAmount,J);let We=.74*Re+(Y.pondTwirlTime>0?1.55:0);Y.skaterPhase+=H*We,te.update(Y.skaterPhase,Y.pondTwirlTime>0,$,H);let lt=.86*Re+(Y.carouselBoostTime>0?2.2:0);Y.carouselAngle+=H*lt,Y.windmillAngle+=H*(.9*Re+(Y.carouselBoostTime>0?1.8:0)),j.update(Y.carouselAngle,$,J,Y.carouselBoostTime>0),W.update(Y.windmillAngle),V.update(H,$,J,Y.treeSpinBoost,Y.treeMusicTime>0);let ot=Y.roofOpen?1:0;if(Y.roofProgress=Ae(Y.roofProgress,ot,Math.min(1,H*6)),k.update(Y.roofProgress,$,J),U.update($,J,Y.marketCheerTime>0),Y.themeAnimActive){let St=H/Math.max(.5,Y.themeTransitionDur),Ne=H/1.45,O=qi.includes(Y.themeId)?Y.themeId:null,K=O||"papercraft",Ee=0;for(let ge of qi)ge!==O&&(Ee=Math.max(Ee,Y[Ie[ge]]));let be=!0;for(let ge of qi){let ze=Ie[ge],Ye=ge===O?1:0,Qe=Y[ze];Ye===0&&Qe>0?Y[ze]=Math.max(0,Qe-St*(O?2.6:1)):Ye===1&&Ee<.12&&(Y[ze]=Math.min(1,Qe+St)),Math.abs(Y[ze]-Ye)>1e-4&&(be=!1)}for(let ge of["papercraft",...qi]){let ze=ge===K?1:0,Ye=Y.skyWeights[ge]??0;Ye<ze?Y.skyWeights[ge]=Math.min(ze,Ye+Ne):Ye>ze&&(Y.skyWeights[ge]=Math.max(ze,Ye-Ne)),Math.abs(Y.skyWeights[ge]-ze)>1e-4&&(be=!1)}if(Y.themeProgress=Y[Ie[Y.activeStyleId]]??0,be){for(let ge of qi)Y[Ie[ge]]=ge===O?1:0,Y.skyWeights[ge]=ge===O?1:0;Y.skyWeights.papercraft=O?0:1,Y.themeProgress=O?1:0,Y.themeAnimActive=!1}}ue.update(H,re,Re+Y.trainBoost),P.update(H,$,Y.snowEnabled&&Y.openAngleDeg>90,Y.confettiMode,Y.snowDensity,Y.windSpeed),C.update($,Y.selectedLandmarkId,Y.showAudioNodes,he.currentPos,Y.explodedAmount);let ht=Y.steampunkProgress,Jt=Y.constellationProgress,on=Y.candylandProgress,Qt=Y.inkwinterProgress,rn=Y.auroraProgress,pt=Y.skyWeights,Sn={dt:H,elapsed:$,nightFactor:J,speedFactor:Re+Y.trainBoost,openAngleDeg:Y.openAngleDeg,explodedAmt:Y.explodedAmount,trainProgress:Y.trainProgress,windmillAngle:Y.windmillAngle};Q.update({progress:ht,skyOpacity:pt.steampunk,...Sn}),Z.update({progress:Jt,skyOpacity:pt.constellation,...Sn}),pe.update({progress:on,skyOpacity:pt.candyland,...Sn}),we.update({progress:Qt,skyOpacity:pt.inkwinter,...Sn}),Ce.update({progress:rn,skyOpacity:pt.aurora,...Sn});let an=wl(ht),ft=Hr(Jt),Pt=Nr(on),Ut=Br(Qt),xn=Uo(rn),ri=Y.openAngleDeg>20,Yn=Ke(.02,.28,pt.papercraft);if(De.update(Y.openAngleDeg>90&&pt.papercraft>.01,pt.papercraft,$,J),c.bookCover&&B&&xe(c.bookCover.color,me,pt),V?.starGroup){let St=Math.min(an.treeStarOut,ft.treeStarOut,Pt.treeStarOut,Ut.treeStarOut,xn.treeStarOut),Ne=Math.min(St,Yn);V.starGroup.visible=Ne>.02,V.starGroup.scale.setScalar(Math.max(.01,Ne))}if(V?.topSnowCap){let St=Math.min(an.treeStarOut,ft.treeStarOut,Pt.treeStarOut,Ut.treeStarOut,xn.treeStarOut),Ne=Math.min(St,Yn);V.topSnowCap.scale.setScalar(Ae(.65,1,Ne))}if(ee){let St=Ve(Math.min(1-Math.max(Pt.core,Ut.core,xn.core)*1.25,Ke(.02,.35,pt.papercraft+pt.steampunk+pt.constellation)),0,1);ee.visible=ri&&St>.02,ee.scale.setScalar(Math.max(.01,St))}if(ie){let St=Ve(1-an.core*1.15,0,1),Ne=Ae(.38,1,St);ie.visible=an.core<.85,ie.scale.set(Ne,Ae(.6,1,St),Ne)}if(he?.setMorphScale){let St=Math.min(an.trainPaper,ft.trainPaper,Pt.trainPaper,Ut.trainPaper,xn.trainPaper);he.setMorphScale(Math.min(St,Yn))}if(W?.root){let St=Ve(1-Math.max(an.buildings,ft.buildings,Pt.buildings,Ut.buildings,xn.buildings)*1.25,0,1),Ne=Math.min(St,Yn);W.root.visible=ri&&Ne>.02,W.root.scale.setScalar(.76*Math.max(.01,Ne))}if(U?.woodPoles?.length){let St=Math.max(an.market,ft.market,Pt.market,Ut.market,xn.market);U.woodPoles.forEach((Ne,O)=>{let K=O*.06,Ee=Ve((St-K)/Math.max(.1,1-K),0,1),be=Math.min(Ve(1-Ee*1.35,0,1),Yn);Ne.visible=be>.02,Ne.scale.set(1,Math.max(.01,be),1)})}if(k?.cottageNodes?.length){let St=Ve(1-Ut.buildings*1.5,0,1),Ne=St>.02,O=Math.max(.01,St);for(let K of k.cottageNodes)if(K.paperRoofShells?.length)for(let Ee of K.paperRoofShells)Ee.visible=Ne,Ee.scale.set(1,O,1)}if(j?.paperCanopyNodes?.length){let St=Math.max(ft.buildings,Pt.buildings,Ut.buildings,xn.buildings),Ne=Ke(.02,.35,pt.papercraft+pt.steampunk),O=Math.min(Ve(1-St*1.45,0,1),Ne),K=O>.02,Ee=Math.max(.01,O);for(let be of j.paperCanopyNodes)be.visible=K,be.scale.setScalar(Ee)}if(V?.treeTrimMat){xe(V.treeTrimMat.color,ve,pt);let St=Ve(pt.steampunk+pt.constellation+pt.inkwinter+pt.aurora,0,1);V.treeTrimMat.metalness=Ae(0,.78,St),V.treeTrimMat.roughness=Ae(.92,.22,Ve(St+pt.candyland*.55,0,1))}if(V?.treeGreenDarkMat&&V?.treeGreenLightMat){xe(V.treeGreenDarkMat.color,Se,pt),xe(V.treeGreenLightMat.color,le,pt);let St=Ve(pt.constellation+pt.candyland+pt.inkwinter,0,1),Ne=Ve(Math.max(xn.core,pt.aurora*.85),0,1);V.treeGreenDarkMat.roughness=Ae(Ae(.92,.78,St),.08,Ne),V.treeGreenLightMat.roughness=Ae(Ae(.92,.78,St),.06,Ne),V.treeGreenDarkMat.metalness=Ae(0,.24,Ne),V.treeGreenLightMat.metalness=Ae(0,.2,Ne),V.treeGreenDarkMat.emissive.setHex(0).lerp(Te,Ne),V.treeGreenLightMat.emissive.setHex(0).lerp(Te,Ne),V.treeGreenDarkMat.emissiveIntensity=.24*Ne,V.treeGreenLightMat.emissiveIntensity=.26*Ne;let O=Ne>.05;V.treeGreenDarkMat.transparent!==O&&(V.treeGreenDarkMat.transparent=O,V.treeGreenDarkMat.needsUpdate=!0),V.treeGreenLightMat.transparent!==O&&(V.treeGreenLightMat.transparent=O,V.treeGreenLightMat.needsUpdate=!0),V.treeGreenDarkMat.opacity=Ae(1,.56,Ne),V.treeGreenLightMat.opacity=Ae(1,.62,Ne)}}return{worldRoot:T,interactiveMeshes:R,emissiveWindows:v,treeFairyMats:S,localLights:I,state:Y,get steampunkAvailable(){return Q.available},get constellationAvailable(){return Z.available},get candylandAvailable(){return pe.available},get inkwinterAvailable(){return we.available},get auroraAvailable(){return Ce.available},attachThemeAssets:z,setTheme:Be,setThemeProgress:Fe,setSteampunkPrewarmVisible:H=>{Q.setPrewarmVisible&&Q.setPrewarmVisible(H),Z.setPrewarmVisible&&Z.setPrewarmVisible(H),pe.setPrewarmVisible&&pe.setPrewarmVisible(H),we.setPrewarmVisible&&we.setPrewarmVisible(H),Ce.setPrewarmVisible&&Ce.setPrewarmVisible(H)},getThemeProgress:()=>Y.themeProgress,getDebugRefs:()=>({cottagesResult:k,carouselResult:j,windmillResult:W,marketResult:U,treeResult:V,trainResult:he,trackCurve:A}),getTrainPosition:()=>he.currentPos.clone(),getExplodedOffset:H=>{let $=vn.findIndex(J=>J.id===H);return $>=0?vn[$].offsetY*Y.explodedAmount:0},setFoldBlueprintVisible:ke,triggerAction:Me,update:oe}}function vE(s,e,t,n){let o=new it(.62,.055,.11),r=new it(.76,.025,.24),a=new G(0,1,0),l=[],c=[],h=180;for(let E=0;E<=h;E++){let M=E/h,y=n.getPointAt(M),T=n.getTangentAt(M).normalize(),w=new G().crossVectors(T,a).normalize(),b={l:y.clone().addScaledVector(w,-.19).add(new G(0,.05,0)),r:y.clone().addScaledVector(w,.19).add(new G(0,.05,0)),x:y.x};y.x<=-.06?l.push(b):y.x>=.06&&c.push(b)}let u=[],d=[],f=[],g=[],_=new wt;for(let E=0;E<86;E++){let M=E/86,y=n.getPointAt(M),T=n.getTangentAt(M).normalize(),w=y.x<-.02;_.position.set(y.x,.015,y.z),_.lookAt(y.x+T.x,.015,y.z+T.z),_.updateMatrix(),(w?u:d).push(_.matrix.clone()),_.position.set(y.x,.036,y.z),_.lookAt(y.x+T.x,.036,y.z+T.z),_.updateMatrix(),(w?f:g).push(_.matrix.clone())}let m=(E,M,y,T,w)=>{if(T.length===0)return;let b=new Hn(M,y,T.length);for(let R=0;R<T.length;R++)b.setMatrixAt(R,T[R]);b.instanceMatrix.needsUpdate=!0,b.castShadow=w,b.receiveShadow=!0,b.userData.clipIgnore=!0,E.add(b)};m(s,r,t.kraft,u,!1),m(e,r,t.kraft,d,!1),m(s,o,t.barkDark,f,!1),m(e,o,t.barkDark,g,!1);let p=(E,M)=>{let y=[],T=[];for(let w=0;w<E.length;w++){let b=E[w];T.length>0&&T[T.length-1].l.distanceTo(b.l)>.85&&(T.length>=2&&y.push(T),T=[]),T.push(b)}T.length>=2&&y.push(T);for(let w of y)for(let b of["l","r"]){let R=new Tn(w.map(v=>v[b]),!1),x=new D(new Ro(R,Math.max(16,w.length*2),.026,6,!1),t.metalDark);x.castShadow=!0,M.add(x)}};p(l,s),p(c,e)}function xE(s,e,t,n){let i=[[-6.95,.9],[-6.85,2.7],[-6.6,4.35],[-4.55,4.82],[-1.35,4.8]],o=[[6.95,.9],[6.85,2.7],[6.6,4.35],[4.55,4.82],[1.35,4.8]],r=(a,l,c)=>{let h=new Pe;h.position.set(l,0,c);let u=2+Math.floor(n()*3);for(let d=0;d<u;d++){let f=.16+n()*.1,g=new D(new wi(f,1),t.cotton),_=.48;g.scale.set(1.12,_,.96),g.position.set((n()-.5)*.34,f*_+.01,(n()-.5)*.2),g.receiveShadow=!0,h.add(g)}a.add(h)};i.forEach(([a,l])=>r(s,a,l)),o.forEach(([a,l])=>r(e,a,l))}function EE(s,e,t,n,i,o,r){let a=new Pe;a.position.set(-3.05,.02,2.05),r(a,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let l=(y=1)=>{let T=new ls,w=[[-1.95,.15],[-1.65,1.05],[-.55,1.25],[.35,.85],[1.25,1.12],[1.95,.4],[1.75,-.68],[.75,-1.18],[-.45,-.95],[-1.55,-.88]].map(([b,R])=>new He(b*y,R*y));return T.moveTo(w[0].x,w[0].y),T.splineThru([...w.slice(1),w[0]]),T},c=new cs(l(1.06),{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.04,bevelSegments:2});c.rotateX(-Math.PI*.5);let h=new D(c,e.paperSnow);h.position.y=.02,h.receiveShadow=!0,h.castShadow=!0,a.add(h);let u=new cs(l(.95),{depth:.145,bevelEnabled:!1});u.rotateX(-Math.PI*.5);let d=new D(u,e.ice);d.receiveShadow=!0,a.add(d);let f=[];for(let y=0;y<=56;y++){let T=Ho(y/56*Math.PI*2,1.18,.72);f.push(new G(T.x,.155,T.z))}let g=new Gn(new $e().setFromPoints(f),new Tt({color:16777215,transparent:!0,opacity:.58}));a.add(g);for(let y=0;y<8;y++){let T=-.3+y/7*(Math.PI*1.15),w=Math.cos(T)*2.08,b=Math.sin(T)*1.32,R=new D(Le(.085,.36,.085,.025,2),e.barkDark);R.position.set(w,.24,b),R.castShadow=!0;let x=new D(new Je(.048,8,6),e.paperSnow);if(x.scale.set(1.05,.65,1.05),x.position.set(w,.43,b),a.add(R,x),y<7){let v=-.3+(y+1)/7*(Math.PI*1.15),S=Math.cos(v)*2.08,I=Math.sin(v)*1.32,N=Math.hypot(S-w,I-b);for(let A of[.22,.34]){let k=new D(Le(N,.048,.044,.016,2),e.corrugatedBrown);k.position.set((w+S)/2,A,(b+I)/2),k.rotation.y=-Math.atan2(I-b,S-w),a.add(k)}}}let _=Dr(e);_.position.set(-.35,.14,1.48),_.rotation.y=Math.PI,a.add(_);let m=vl(e,n,i);m.position.set(1.92,.12,-.58);let p=vl(e,n,i);p.position.set(-1.95,.12,-.45),a.add(m,p);let E=[[-1.45,1.05,.34,.42],[1.48,.92,.3,.38],[1.25,-1.08,.28,.36]];for(let[y,T,w,b]of E){let R=new D(new wi(w,2),e.cotton);R.scale.set(1.45,b,.95),R.position.set(y,w*b+.08,T),R.receiveShadow=!0,a.add(R)}let M=new Lt(new sn(c,28),new Tt({color:10373691,transparent:!0,opacity:.65}));M.visible=!1,h.add(M),t.push(M),o(a,"pond"),s.add(a)}function ME(s,e,t,n,i,o,r){[[-6.95,-4.4],[-6.9,1.55],[-6.85,3.32],[-6.68,4.52],[-.54,-4.58],[6.95,-1.75],[6.85,1.55],[6.85,3.32],[6.68,4.52],[.54,-4.58]].forEach(([l,c],h)=>{let u=new Pe;u.position.set(l,.08,c),o(u,`pine-${h}`,"pine",["terrain"],.12),ii(u,t,1.25,1.25,.008,r);let d=.62+i()*.28,f=new D(new Xe(.06,.095,.36,6),t.barkDark);f.position.y=.18,u.add(f);let g=h%2===0?t.feltGreen:t.feltGreenLight;for(let m=0;m<3;m++){let p=ms(.54-m*.12,.66-m*.06,8,.76),E=new D(p,g);E.position.y=.58+m*.36,E.castShadow=!0,E.receiveShadow=!0,u.add(E);let M=new D(ms(.55-m*.12,.12,8,.8),t.paperSnow);if(M.position.y=.3+m*.36,u.add(M),m===0&&h%3===0){let y=new Lt(new sn(p,18),new Tt({color:10373691,transparent:!0,opacity:.55}));y.visible=!1,E.add(y),n.push(y)}}let _=new D(new Mt(.15,.2,8),t.paperSnow);_.position.y=1.62,u.add(_),u.scale.setScalar(d),(l<0?s:e).add(u)})}function wE(s,e,t,n){let o=[{offset:0,color:10373691,rx:1.18,rz:.74},{offset:Math.PI*2/3,color:4024915,rx:1.12,rz:.7},{offset:Math.PI*4/3,color:14262347,rx:1.06,rz:.66}].map((r,a)=>{let l=au(e,r.color,!0);return n(l.root,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l.root,"pond"),s.add(l.root),{...l,...r}});return{update(r,a,l,c){for(let h of o){let u=Ho(r+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll;let d=Math.sin(l*5.2+h.offset)*.42;h.legL.rotation.x=d,h.legR.rotation.x=-d,h.armL.rotation.x=-d*.6,h.armR.rotation.x=d*.6}}}}function bE(s,e,t,n,i){let o=[],r=new wi(.15,1),a=d=>{let f=new je({color:16513267,roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),g=new D(r,f);return i(g),g.visible=!1,s.add(g),{mesh:g,mat:f,isTrain:d,age:0,life:1.6+Math.random()*.7,vel:new G,active:!1,driftSeed:Math.random()*Math.PI*2}};for(let d=0;d<16;d++)o.push(a(!1));for(let d=0;d<16;d++)o.push(a(!0));let l=new G,c=0,h=0,u=(d,f,g=.55)=>{let _=o.find(m=>m.isTrain===f&&!m.active);!_||!d||(d.getWorldPosition(l),_.active=!0,_.age=0,_.life=f?1.55+Math.random()*.5:2.4+Math.random()*.85,_.mesh.position.copy(l),_.mesh.scale.setScalar(g),_.mat.opacity=f?.74:.62,_.mesh.visible=!0,_.vel.set((Math.random()-.5)*.16,f?.82:.44,(Math.random()-.5)*.16))};return{burstTrainSteam(){for(let d=0;d<6;d++)u(n,!0,.78+d*.08)},update(d,f,g){f&&(c+=d,c>.42&&t.length>0&&(c=0,u(t[Math.floor(Math.random()*t.length)],!1,.46)),h+=d*Math.max(.4,g),h>.19&&(h=0,u(n,!0,.5)));for(let _ of o){if(!_.active)continue;_.age+=d;let m=_.age/_.life;if(m>=1){_.active=!1,_.mesh.visible=!1,_.mat.opacity=0;continue}_.mesh.position.addScaledVector(_.vel,d),_.mesh.position.x+=Math.sin(_.age*3.2+_.driftSeed)*d*.2,_.mesh.position.z+=Math.cos(_.age*2.4+_.driftSeed)*d*.1;let p=(_.isTrain?.38:.32)+Math.pow(m,.72)*(_.isTrain?.92:.76);_.mesh.scale.setScalar(p);let E=Math.min(1,m/.14),M=Math.pow(Math.max(0,1-m),1.55);_.mat.opacity=(_.isTrain?.62:.46)*E*M}}}}function TE(s,e,t){let n=new Pe;t(n);let i=new D(new Fi(.95,1.08,32),new at({color:14262347,side:ct,transparent:!0,opacity:.9})),o=new D(new Fi(1.26,1.33,32),new at({color:10373691,side:ct,transparent:!0,opacity:.72}));i.rotation.x=-Math.PI*.5,o.rotation.x=-Math.PI*.5,n.add(i,o),n.visible=!1,s.add(n);let r=Xi.map(a=>{let l=new D(new Fi(.8,.92,32),new at({color:4024915,side:ct,transparent:!0,opacity:.55}));return t(l),l.rotation.x=-Math.PI*.5,l.position.set(a.audioPos[0],.22,a.audioPos[2]),l.visible=!1,s.add(l),{id:a.id,mesh:l,phase:Math.random()*6}});return{update(a,l,c,h,u){if(l&&u<.2){let d=Xi.find(f=>f.id===l);if(d){n.visible=!0;let f=l==="train"?[h.x,.24,h.z]:[d.target[0],.24,d.target[2]];n.position.set(f[0],f[1],f[2]),n.scale.setScalar(1+Math.sin(a*4.5)*.08),o.rotation.z=a*.6}}else n.visible=!1;for(let d of r){if(d.mesh.visible=c,!c)continue;d.id==="train"&&d.mesh.position.set(h.x,.24,h.z);let f=(a*.65+d.phase)%1;d.mesh.scale.setScalar(.65+f*1.9),d.mesh.material.opacity=(1-f)*.65}}}}function SE(s,e,t,n){let r=new Float32Array(2040),a=new Float32Array(680),l=new Float32Array(680);for(let T=0;T<680;T++)r[T*3]=(e()-.5)*20,r[T*3+1]=.2+e()*11.5,r[T*3+2]=(e()-.5)*16,a[T]=.65+e()*1.1,l[T]=e()*Math.PI*2;let c=new $e;c.setAttribute("position",new et(r.subarray(0,460*3),3));let h=new kt({color:16054524,map:t,size:.12,transparent:!0,opacity:.72,alphaTest:.03,depthWrite:!1}),u=new Rt(c,h);n(u),s.add(u);let d=new $e;d.setAttribute("position",new et(r.subarray(460*3),3));let f=new kt({color:16777215,map:t,size:.2,transparent:!0,opacity:.54,alphaTest:.03,depthWrite:!1}),g=new Rt(d,f);n(g),s.add(g);let _=new gt(.14,.1),m=new at({side:ct}),p=260,E=new Hn(_,m,p);n(E);let M=[new ce(10373691),new ce(14262347),new ce(4024915),new ce(16117739)];for(let T=0;T<p;T++)E.setColorAt(T,M[T%M.length]);E.instanceColor.needsUpdate=!0,E.visible=!1,s.add(E);let y=new wt;return{update(T,w,b,R,x,v){let S=b&&!R;if(u.visible=S,g.visible=S,E.visible=b&&R,!b)return;let I=Ve(x,0,1),N=R?Math.max(10,Math.floor(p*I)):Math.max(10,Math.floor(680*I));for(let A=0;A<N;A++){let k=A*3;r[k+1]-=T*a[A]*.88,r[k]+=Math.sin(w*.8+l[A])*T*.32+T*v*1.35,r[k+1]<.1&&(r[k+1]=11.2,r[k]=(e()-.5)*20,r[k+2]=(e()-.5)*16),r[k]>10.5&&(r[k]=-10.5)}if(R){E.count=N;for(let A=0;A<N;A++){let k=A*3;y.position.set(r[k],r[k+1],r[k+2]),y.rotation.set(w*2.1+l[A],w*1.5+A*.3,w*1.1+l[A]),y.updateMatrix(),E.setMatrixAt(A,y.matrix)}E.instanceMatrix.needsUpdate=!0}else{let A=Math.min(460,Math.max(6,Math.floor(460*I))),k=Math.min(220,Math.max(4,Math.floor(220*I)));c.setDrawRange(0,A),d.setDrawRange(0,k),c.attributes.position.needsUpdate=!0,d.attributes.position.needsUpdate=!0}}}}var oi=[{hour:6,skyTop:new ce(5390152),skyBottom:new ce(10384472),fog:new ce(8215110),keyColor:new ce(16765074),keyIntensity:1.92,keyPos:new G(-12,9.2,8.5),hemiSky:new ce(15259074),hemiGround:new ce(5651499),hemiIntensity:.58,fillIntensity:.28,fogDensity:.009,nightFactor:.22},{hour:13,skyTop:new ce(3285272),skyBottom:new ce(5979434),fog:new ce(4796706),keyColor:new ce(16769461),keyIntensity:2.05,keyPos:new G(12.5,11.6,9.5),hemiSky:new ce(12769518),hemiGround:new ce(4862240),hemiIntensity:.42,fillIntensity:.22,fogDensity:.0072,nightFactor:.08},{hour:17.5,skyTop:new ce(2629176),skyBottom:new ce(11689782),fog:new ce(5058616),keyColor:new ce(16749124),keyIntensity:1.55,keyPos:new G(14,6.8,6.5),hemiSky:new ce(7229282),hemiGround:new ce(3153944),hemiIntensity:.36,fillIntensity:.18,fogDensity:.011,nightFactor:.72},{hour:22,skyTop:new ce(462878),skyBottom:new ce(1254459),fog:new ce(924719),keyColor:new ce(8696557),keyIntensity:.66,keyPos:new G(-8.5,12.5,9),hemiSky:new ce(2441830),hemiGround:new ce(1314572),hemiIntensity:.22,fillIntensity:.13,fogDensity:.014,nightFactor:1}];function Jp(s,e,t={}){let n=!!t.isMobile,i=new Hs(16774628,2);i.position.set(10,16,11),i.castShadow=!0;let o=1024;i.shadow.mapSize.set(o,o),i.shadow.camera.near=2,i.shadow.camera.far=36;let r=9.4;i.shadow.camera.left=-r,i.shadow.camera.right=r,i.shadow.camera.top=r,i.shadow.camera.bottom=-r,i.shadow.bias=-.0012,i.shadow.normalBias=.05,s.add(i);let a=new il(16513008,9401436,1.2);s.add(a);let l=new Hs(11982062,.55);l.position.set(-11,7,-9),s.add(l);let c=new ka(15591130,.021);s.fog=c;let h={uTopColor:{value:new ce(11980509)},uBottomColor:{value:new ce(15920096)}},u=new Je(56,28,18),d=new dt({uniforms:h,side:Dt,depthWrite:!1,vertexShader:`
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
    `}),f=new D(u,d);s.add(f);let g=240,_=new Float32Array(g*3);for(let me=0;me<g;me++){let ve=Math.random()*Math.PI*2,Se=Math.acos(.25+Math.random()*.75),le=42;_[me*3]=le*Math.sin(Se)*Math.cos(ve),_[me*3+1]=le*Math.cos(Se),_[me*3+2]=le*Math.sin(Se)*Math.sin(ve)}let m=new $e;m.setAttribute("position",new et(_,3));let p=new kt({color:16774088,map:e,size:.42,transparent:!0,opacity:0,alphaTest:.04,depthWrite:!1}),E=new Rt(m,p);s.add(E);let M=0,y=new ce,T=new ce,w=new ce(463652),b=new ce(3810844),R=new ce(1447714),x=new ce(16757852),v=new ce(4088472),S=new ce(7028250),I=new ce(11982062),N=new ce(6196937),A=new ce(198420),k=new ce(727096),U=new ce(396580),j=new ce(13623551),W=new ce(4942020),V=new ce(1972284),ee=new ce(9349887),ie=new ce(3809342),X=new ce(12873346),he=new ce(5385794),te=new ce(16769232),ue=new ce(16170448),C=new ce(7619124),P=new ce(10938580),F=new ce(1319464),q=new ce(5794664),se=new ce(2635834),ye=new ce(16772304),ne=new ce(10141880),de=new ce(3812388),L=new ce(7909544),ae=new ce(398118),Q=new ce(1454669),Z=new ce(926006),pe=new ce(15398399),we=new ce(8967408),Ce=new ce(2504782),z=new ce(7532764);function B(me,ve,Se=0,le=0,Te=0,fe=0,xe=0){let De=Ve(me,6,24),Y=Ve(Se,0,1),Ie=Ve(le,0,1),Be=Ve(Te,0,1),Fe=Ve(fe,0,1),ke=Ve(xe,0,1),Ue=Math.max(Y,Ie,Be,Fe,ke),Me=oi[0],oe=oi[oi.length-1],H=0;if(De>=oi[oi.length-1].hour)Me=oe=oi[oi.length-1],H=0;else for(let Re=0;Re<oi.length-1;Re++)if(De>=oi[Re].hour&&De<=oi[Re+1].hour){Me=oi[Re],oe=oi[Re+1],H=(De-Me.hour)/(oe.hour-Me.hour);break}y.copy(Me.skyTop).lerp(oe.skyTop,H),T.copy(Me.skyBottom).lerp(oe.skyBottom,H),y.lerp(w,Y*.92).lerp(A,Ie*.96).lerp(ie,Be*.85).lerp(F,Fe*.82).lerp(ae,ke*.92),T.lerp(b,Y*.92).lerp(k,Ie*.94).lerp(X,Be*.85).lerp(q,Fe*.82).lerp(Q,ke*.9),h.uTopColor.value.copy(y),h.uBottomColor.value.copy(T),c.color.copy(Me.fog).lerp(oe.fog,H).lerp(R,Y*.85).lerp(U,Ie*.92).lerp(he,Be*.72).lerp(se,Fe*.72).lerp(Z,ke*.86),c.density=Ae(Me.fogDensity??.012,oe.fogDensity??.012,H)*Ae(1,.56,Ie)*Ae(1,.62,Y)*Ae(1,.66,Be)*Ae(1,.7,Fe)*Ae(1,.58,ke),s.background&&s.background.isColor?s.background.copy(c.color):s.background=c.color.clone(),i.color.copy(Me.keyColor).lerp(oe.keyColor,H).lerp(x,Y*.72).lerp(j,Ie*.65).lerp(te,Be*.68).lerp(ye,Fe*.55).lerp(pe,ke*.76);let $=Ae(Me.keyIntensity,oe.keyIntensity,H),J=Math.max(Y,Ie);i.intensity=Ae($,Math.min($,1.38),J*.76)*Ae(1,1.06,Be)*Ae(1,.96,Fe)*Ae(1,1.02,ke),i.position.copy(Me.keyPos).lerp(oe.keyPos,H),i.position.y=Ae(i.position.y,Math.min(i.position.y,9.2),Ue*.45),a.color.copy(Me.hemiSky).lerp(oe.hemiSky,H).lerp(v,Y*.72).lerp(W,Ie*.8).lerp(ue,Be*.72).lerp(ne,Fe*.74).lerp(we,ke*.8),a.groundColor.copy(Me.hemiGround).lerp(oe.hemiGround,H).lerp(S,Y*.72).lerp(V,Ie*.82).lerp(C,Be*.68).lerp(de,Fe*.7).lerp(Ce,ke*.76),a.intensity=Ae(Ae(Me.hemiIntensity,oe.hemiIntensity,H),.34,Ie*.88)*Ae(1,.82,Y)*Ae(1,1.18,Be)*Ae(1,1.05,Fe)*Ae(1,1.04,ke),l.color.copy(I).lerp(N,Y*.65).lerp(ee,Ie*.85).lerp(P,Be*.72).lerp(L,Fe*.75).lerp(z,ke*.82),l.intensity=Ae(Ae(Me.fillIntensity,oe.fillIntensity,H),.54,Ie*.86)+Y*.08+Be*.14+Fe*.12+ke*.18,M=Ae(Me.nightFactor,oe.nightFactor,H);let _e=Ve(Math.max(M,Y*.78,Ie*.88,Be*.48,Fe*.62,ke*.7),0,1);if(s.environmentIntensity=Ae(.24,.14,M)+Y*Ae(.22,.16,M)+Ie*Ae(.42,.34,M)+Be*Ae(.24,.18,M)+Fe*Ae(.28,.22,M)+ke*Ae(.48,.42,M),p.opacity=0,ve){for(let Re of ve.emissiveWindows)Re.mat.emissiveIntensity=Ae(Re.day,Re.night,_e);for(let Re of ve.localLights)Re.light.intensity=Ae(Re.day,Re.night,_e)*Ae(1,Re.zodMult??1,Ie)}return _e}return{applyHour:B,getNightFactor:()=>M,getAtmosphereColors:()=>({fogColor:c.color,horizonColor:h.uBottomColor.value,topColor:h.uTopColor.value}),update(me){p.opacity>.05&&(E.rotation.y=me*.008)}}}var Al={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},RE=new as(-1,1,1,-1,0,1),Gu=class extends $e{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}},AE=new Gu,vs=class{constructor(e){this._mesh=new D(AE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,RE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vo=class extends Wn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ps.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Or=class extends Wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}},Cl=class extends Wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new He);this._width=n.width,this._height=n.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vo(Al),this.copyPass.material.blending=Mi,this.clock=new Io}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,o=this.passes.length;i<o;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Or!==void 0&&(r instanceof Or?n=!0:r instanceof Cl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Il=class extends Wn{constructor(e,t,n=null,i=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}};var Qp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Wo=class s extends Wn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new He(e.x,e.y):new He(256,256),this.clearColor=new ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(o,r,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new _n(o,r,{type:gn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new _n(o,r,{type:gn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}let a=Qp;this.highPassUniforms=ps.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new He(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Al;this.copyUniforms=ps.clone(h.uniforms),this.blendMaterial=new dt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ut,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ce,this.oldClearAlpha=1,this.basic=new at,this.fsQuad=new vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new He(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Wo.BlurDirectionX=new He(1,0);Wo.BlurDirectionY=new He(0,1);var e0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Dl=class extends Wn{constructor(){super();let e=e0;this.uniforms=ps.clone(e.uniforms),this.material=new Ja({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new vs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Et.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var CE={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uFocusY:{value:.5},uBandWidth:{value:.25},uVignette:{value:.16},uResolution:{value:new He(1280,720)}},vertexShader:`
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
  `};function PE(s){if(typeof window>"u"||typeof navigator>"u")return!1;let e=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(e),n=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);if(t||n)return!1;let i=s.getContext();return i?s.capabilities&&s.capabilities.isWebGL2?!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")):!!(i.getExtension("EXT_color_buffer_half_float")&&i.getExtension("OES_texture_half_float_linear")):!1}function t0(s,e,t){let n=PE(s),i=null,o=null,r=null,a=0,l=0,c=1280,h=720,u=1,d=!1;function f(){if(!n)return!1;if(i)return!0;try{let g=s.getContext(),_=new _n(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(h*u)),{type:gn,minFilter:jt,magFilter:jt});i=new Pl(s,_);let m=new Il(e,t);o=new Wo(new He(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),.06+l*.24,.38,1.18),r=new Vo(CE),r.uniforms.uStrength.value=a,r.uniforms.uVignette.value=.14+l*.14,r.uniforms.uResolution.value.set(c*u,h*u);let p=new Dl;if(i.addPass(m),i.addPass(o),i.addPass(r),i.addPass(p),i.setPixelRatio(u),i.setSize(c,h),!d&&g){d=!0,s.setRenderTarget(_);let E=g.checkFramebufferStatus(g.FRAMEBUFFER);if(s.setRenderTarget(null),E!==g.FRAMEBUFFER_COMPLETE)throw new Error(`HalfFloat FBO incomplete: 0x${E.toString(16)}`)}return!0}catch(g){return console.warn("[\u540E\u5904\u7406] \u56DE\u9000\u81F3\u539F\u751F\u76F4\u51FA\u6E32\u67D3:",g?.message||g),i&&(i.dispose(),i=null),n=!1,!1}}return{isSupported:()=>n,setTiltShift(g){a=Math.max(0,Math.min(1,g)),r&&(r.uniforms.uStrength.value=a)},setBloomForNight(g){l=Math.max(0,Math.min(1,g)),o&&(o.strength=.06+l*.24),r&&(r.uniforms.uVignette.value=.14+l*.14)},resize(g,_,m){c=Math.max(1,g),h=Math.max(1,_),u=m,i&&(i.setPixelRatio(m),i.setSize(c,h),o.setSize(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),r.uniforms.uResolution.value.set(c*m,h*m))},render(){if(!n||a<=.005&&l<.22){s.render(e,t);return}f()?i.render():s.render(e,t)},dispose(){i&&i.dispose()}}}function Vu(s,e,t={}){let n=[`[\u7EB8\u827A\u666F\u89C2] ${e}`];for(let[o,r]of Object.entries(t))r!==void 0&&(typeof r=="number"&&!Number.isInteger(r)?n.push(`${o}=${r.toFixed(2)}`):n.push(`${o}=${String(r)}`));let i=n.join(" ");s==="error"?console.error(i):s==="warn"?console.warn(i):console.log(i)}var Xn={info:(s,e)=>Vu("info",s,e),warn:(s,e)=>Vu("warn",s,e),error:(s,e)=>Vu("error",s,e)};var n0=[[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[783.99,.5],[523.25,.75],[587.33,.25],[659.25,1.5],[0,.5],[698.46,.5],[698.46,.5],[698.46,.75],[698.46,.25],[698.46,.5],[659.25,.5],[659.25,.5],[659.25,.25],[659.25,.25],[659.25,.5],[587.33,.5],[587.33,.5],[659.25,.5],[587.33,1],[783.99,1]];function i0(){let s=null,e=null,t=null,n=null,i=null,o=null,r=null,a=null,l=0,c={unlocked:!1,enabled:!1,masterVol:.72,musicVol:.65,ambientVol:.55,sfxVol:.8};function h(){if(s)return!0;let y=window.AudioContext||window.webkitAudioContext;if(!y)return Xn.warn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Audio API"),!1;s=new y,e=s.createGain(),t=s.createGain(),n=s.createGain(),i=s.createGain(),o=s.createAnalyser(),o.fftSize=256,e.gain.value=0,t.gain.value=c.musicVol,n.gain.value=c.ambientVol,i.gain.value=c.sfxVol,t.connect(e),n.connect(e),i.connect(e),e.connect(o),o.connect(s.destination);let T=s.sampleRate*2;r=s.createBuffer(1,T,s.sampleRate);let w=r.getChannelData(0);for(let b=0;b<T;b++)w[b]=Math.random()*2-1;return u(),f(),c.unlocked=!0,Xn.info("\u7A7A\u95F4\u97F3\u666F\u5F15\u64CE\u5DF2\u521D\u59CB\u5316",{sampleRate:s.sampleRate}),!0}function u(){let y=s.createBufferSource();y.buffer=r,y.loop=!0;let T=s.createBiquadFilter();T.type="bandpass",T.frequency.value=340,T.Q.value=.85;let w=s.createOscillator(),b=s.createGain();w.frequency.value=.14,b.gain.value=180,w.connect(b),b.connect(T.frequency);let R=s.createGain();R.gain.value=.14,y.connect(T),T.connect(R),R.connect(n),y.start(),w.start()}function d(y,T=.8,w=0,b=.22){if(!s||!c.enabled||y<=0)return;let R=s.currentTime,x=s.createOscillator(),v=s.createOscillator(),S=s.createGain(),I=s.createStereoPanner();x.type="sine",x.frequency.setValueAtTime(y,R),v.type="triangle",v.frequency.setValueAtTime(y*2,R);let N=s.createGain();N.gain.value=.22,S.gain.setValueAtTime(1e-4,R),S.gain.exponentialRampToValueAtTime(b,R+.015),S.gain.exponentialRampToValueAtTime(1e-4,R+T),I.pan.value=Ve(w,-.85,.85),x.connect(S),v.connect(N),N.connect(S),S.connect(I),I.connect(t),x.start(R),v.start(R),x.stop(R+T+.05),v.stop(R+T+.05)}function f(){let y=()=>{if(!s)return;let[T,w]=n0[l%n0.length];l++,c.enabled&&T>0&&d(T,w*.82,0,.16),a=window.setTimeout(y,w*380)};y()}function g(){if(!h()||!c.enabled)return;let y=s.currentTime,T=s.createBufferSource();T.buffer=r;let w=s.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(1600,y),w.frequency.exponentialRampToValueAtTime(750,y+.24),w.Q.value=1.6;let b=s.createGain();b.gain.setValueAtTime(.001,y),b.gain.linearRampToValueAtTime(.22,y+.05),b.gain.exponentialRampToValueAtTime(.001,y+.28),T.connect(w),w.connect(b),b.connect(i),T.start(y),T.stop(y+.3)}function _(){if(!h()||!c.enabled)return;let y=s.currentTime;for(let T of[0,.36])for(let w of[392,493.88,587.33]){let b=s.createOscillator(),R=s.createGain();b.type="triangle",b.frequency.setValueAtTime(w,y+T),R.gain.setValueAtTime(.001,y+T),R.gain.linearRampToValueAtTime(.085,y+T+.04),R.gain.exponentialRampToValueAtTime(.001,y+T+.32),b.connect(R),R.connect(i),b.start(y+T),b.stop(y+T+.35)}}function m(){!h()||!c.enabled||[1046.5,1318.5,1567.98].forEach((y,T)=>{window.setTimeout(()=>d(y,.6,(T-1)*.35,.14),T*95)})}function p(){if(!s)return;let y=s.currentTime,T=c.enabled?c.masterVol:0;e.gain.cancelScheduledValues(y),e.gain.setTargetAtTime(T,y,.08),t.gain.setTargetAtTime(c.musicVol,y,.06),n.gain.setTargetAtTime(c.ambientVol,y,.06),i.gain.setTargetAtTime(c.sfxVol,y,.06)}function E(y){if(!s||!c.enabled)return;let T=Ve(1.15-(y-5)/26,.45,1);t.gain.setTargetAtTime(c.musicVol*T,s.currentTime,.12)}function M(y,T){if(!y)return;let w=y.getContext("2d"),b=y.width,R=y.height;w.clearRect(0,0,b,R),w.strokeStyle="rgba(130, 108, 82, 0.25)",w.lineWidth=1,w.beginPath(),w.moveTo(0,R/2),w.lineTo(b,R/2),w.stroke();let x=(S,I,N,A)=>{w.strokeStyle=S,w.lineWidth=1.6,w.beginPath();let k=48;for(let U=0;U<=k;U++){let j=U/k,W=j*b,V=Math.sin(j*Math.PI),ee=Math.sin(j*Math.PI*A+T*3.2+N)*V*I;if(o&&c.enabled){let X=new Uint8Array(o.frequencyBinCount);o.getByteTimeDomainData(X);let he=Math.floor(j*(X.length-1)),te=(X[he]-128)/128;ee=ee*.4+te*R*.42*V}let ie=R/2+ee;U===0?w.moveTo(W,ie):w.lineTo(W,ie)}w.stroke()},v=c.enabled?R*.28*c.masterVol:R*.04;x("#D9A04B",v,0,5.2),x("#3D6A53",v*.65,1.4,7.6)}return{state:c,async toggle(y){let T=y!==void 0?y:!c.enabled;if(c.enabled=T,T&&h()){if(s.state==="suspended")try{await s.resume()}catch{}d(783.99,.55,0,.14)}return p(),Xn.info("\u5207\u6362\u7A7A\u95F4\u97F3\u6548\u5F00\u5173",{enabled:c.enabled}),c.enabled},setVolumes({master:y,music:T,ambient:w,sfx:b}){y!==void 0&&(c.masterVol=Ve(y,0,1)),T!==void 0&&(c.musicVol=Ve(T,0,1)),w!==void 0&&(c.ambientVol=Ve(w,0,1)),b!==void 0&&(c.sfxVol=Ve(b,0,1)),p()},playPaperRustle:g,playTrainWhistle:_,playBellBurst:m,playClockworkMorph(y=!0){if(!h()||!c.enabled)return;let T=s.currentTime;for(let v=0;v<8;v++){let S=s.createOscillator(),I=s.createGain(),N=T+v*.085,A=y?420+v*55:860-v*55;S.type="triangle",S.frequency.setValueAtTime(A,N),S.frequency.exponentialRampToValueAtTime(A*.55,N+.045),I.gain.setValueAtTime(.001,N),I.gain.linearRampToValueAtTime(.11,N+.006),I.gain.exponentialRampToValueAtTime(.001,N+.055),S.connect(I),I.connect(i),S.start(N),S.stop(N+.065)}let w=s.createBufferSource();w.buffer=r;let b=s.createBiquadFilter();b.type="bandpass",b.frequency.setValueAtTime(y?1100:1800,T+.15),b.frequency.exponentialRampToValueAtTime(y?2400:750,T+1.15),b.Q.value=1.6;let R=s.createGain();R.gain.setValueAtTime(.001,T+.12),R.gain.linearRampToValueAtTime(.16,T+.36),R.gain.exponentialRampToValueAtTime(.001,T+1.35),w.connect(b),b.connect(R),R.connect(i),w.start(T+.12),w.stop(T+1.4),(y?[392,493.88,587.33,783.99]:[523.25,659.25,783.99]).forEach((v,S)=>{window.setTimeout(()=>d(v,1.15,(S-1.5)*.22,.13),520+S*90)})},playMusicChord(){!h()||!c.enabled||[523.25,659.25,783.99,1046.5].forEach((y,T)=>{window.setTimeout(()=>d(y,1.1,(T-1.5)*.25,.15),T*110)})},playCelestialMorph(y=!0){if(!h()||!c.enabled)return;(y?[523.25,659.25,783.99,987.77,1318.5,1567.98]:[1318.5,987.77,783.99,659.25,523.25]).forEach((w,b)=>{window.setTimeout(()=>d(w,1.35,(b-2.5)*.2,.12),b*95)})},playCandyMorph(y=!0){if(!h()||!c.enabled)return;(y?[659.25,783.99,1046.5,1318.5,1567.98,2093]:[1567.98,1318.5,1046.5,783.99,659.25]).forEach((w,b)=>{window.setTimeout(()=>d(w,.95,(b-2.5)*.18,.11),b*78)})},playInkWinterMorph(y=!0){if(!h()||!c.enabled)return;(y?[523.25,587.33,659.25,783.99,880,1046.5]:[1046.5,880,783.99,659.25,587.33,523.25]).forEach((w,b)=>{window.setTimeout(()=>d(w,1.55,(b-2.5)*.22,.12),b*115)})},playAuroraMorph(y=!0){if(!h()||!c.enabled)return;(y?[783.99,987.77,1174.66,1479.98,1760,2349.32]:[1760,1479.98,1174.66,987.77,783.99]).forEach((w,b)=>{window.setTimeout(()=>d(w,1.65,(b-2.5)*.24,.1),b*92)})},updateSpatial:E,drawWaveform:M,dispose(){a&&clearTimeout(a),s&&s.close().catch(()=>{})}}}function Ur(s){let e=s;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}function Fr(s){let e=s;for(;e;){if(e.userData&&e.userData.clipIgnore)return!0;e=e.parent}return!1}function s0(s,e=64,t=[]){let n=s.geometry;if(!n||!n.attributes||!n.attributes.position)return t;let i=n.attributes.position,o=i.count;if(o===0)return t;let r=Math.max(1,Math.floor(o/e)),a=new G;for(let l=0;l<o;l+=r)a.fromBufferAttribute(i,l).applyMatrix4(s.matrixWorld),t.push(a.clone());return t}function IE(s,e=.04){let t=new Pn,n=new Pn,i=!1;return s.traverse(o=>{!o.isMesh||!Ur(o)||Fr(o)||o.material&&o.material.transparent&&o.material.opacity<.35||o.geometry&&(o.geometry.boundingBox||o.geometry.computeBoundingBox(),n.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld),n.isEmpty()||(t.union(n),i=!0))}),!i||t.isEmpty()||e>0&&(t.expandByVector(new G(-e,-e*.5,-e)),t.min.x>=t.max.x||t.min.y>=t.max.y||t.min.z>=t.max.z)?null:t}function DE(s,e){let t=Math.min(s.max.x,e.max.x)-Math.max(s.min.x,e.min.x),n=Math.min(s.max.y,e.max.y)-Math.max(s.min.y,e.min.y),i=Math.min(s.max.z,e.max.z)-Math.max(s.min.z,e.min.z);if(t<=0||n<=0||i<=0)return null;let o=Math.min(t,n,i),r=new G((Math.max(s.min.x,e.min.x)+Math.min(s.max.x,e.max.x))*.5,(Math.max(s.min.y,e.min.y)+Math.min(s.max.y,e.max.y))*.5,(Math.max(s.min.z,e.min.z)+Math.min(s.max.z,e.max.z))*.5);return{depth:o,overlap:[t,n,i],center:r}}function Fs(s,e){if(!e)return{visibleInCamera:!0,ndc:null};let t=s.clone().project(e);return{visibleInCamera:t.z>=-1&&t.z<=1&&Math.abs(t.x)<=1.02&&Math.abs(t.y)<=1.02,ndc:[Number(t.x.toFixed(3)),Number(t.y.toFixed(3)),Number(t.z.toFixed(3))]}}function r0(s){let{bookRoot:e,leftPageSurface:t,rightPageSurface:n,spineCenterGroup:i,fxRoot:o,bookAngleDeg:r,bookHalfW:a,bookDepth:l,camera:c=null,label:h=`angle=${r}`,backTol:u=.05,overflowTol:d=.08,overlapTol:f=.14,checkSolidOverlap:g=!0}=s;e.updateMatrixWorld(!0),o&&o.updateMatrixWorld(!0);let _=t.matrixWorld.clone().invert(),m=n.matrixWorld.clone().invert(),p=[],E=(w,b,R)=>{let x=w.get(b);(!x||R.depth>x.depth)&&w.set(b,R)},M=new Map,y=new Map;if(r<=5){let w=[{tag:"left-content",node:t},{tag:"right-content",node:n},{tag:"spine-content",node:i}];for(let b of w)b.node&&b.node.traverse(R=>{if(!(!R.isMesh||Fr(R))&&Ur(R)){let x=new G;R.getWorldPosition(x),p.push({kind:"closed-leak",label:h,subject:R.name||b.tag,target:"closed-cover",depth:1,worldPos:[x.x,x.y,x.z],...Fs(x,c),message:`0\xB0 \u5408\u62E2\u6001\u4E0B\u4ECD\u5B58\u5728\u53EF\u89C1\u5185\u90E8\u7F51\u683C ${R.name||b.tag}`})}});return p}let T=(w,b)=>{let R=b==="left"?_:m;w.traverse(x=>{if(!x.isMesh||!Ur(x)||Fr(x))return;let v=o0(x)||`${b}-mesh`,S=s0(x,48);for(let I of S){let N=I.clone().applyMatrix4(R);if(N.y<-u){let A=-N.y,k=Fs(I,c);E(M,`${b}:${v}`,{kind:"book-back",label:h,subject:v,target:`${b}-book-back`,depth:A,worldPos:[I.x,I.y,I.z],...k,message:`${v} \u7A7F\u51FA${b==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u80CC\u9762 depth=${A.toFixed(3)}`})}if(r>=165){let A=Math.abs(N.x)-(a+d),k=Math.abs(N.z)-(l*.5+d),U=Math.max(A,k);if(U>0){let j=Fs(I,c);E(y,`${b}:${v}`,{kind:"page-overflow",label:h,subject:v,target:`${b}-page-edge`,depth:U,worldPos:[I.x,I.y,I.z],...j,message:`${v} \u6EA2\u51FA${b==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u8FB9\u7F18 over=${U.toFixed(3)}`})}}else{let A=b==="left"?N.x-.18:-.18-N.x;if(A>d){let k=Fs(I,c);E(M,`${b}-cross:${v}`,{kind:"vfold-clip",label:h,subject:v,target:`${b==="left"?"right":"left"}-page-plane`,depth:A,worldPos:[I.x,I.y,I.z],...k,message:`${v} \u7FFB\u4E66\u65F6\u8D8A\u8FC7\u4E66\u810A\u4E2D\u7F1D cross=${A.toFixed(3)}`})}}}})};T(t,"left"),T(n,"right"),i&&r>=25&&i.traverse(w=>{if(!w.isMesh||!Ur(w)||Fr(w))return;let b=o0(w)||"vfold-tree",R=s0(w,36);for(let x of R){let v=x.clone().applyMatrix4(_),S=x.clone().applyMatrix4(m);if(v.x<-.12&&v.y<-.14){let I=-v.y;E(M,`vfold-l:${b}`,{kind:"vfold-clip",label:h,subject:b,target:"left-page-back",depth:I,worldPos:[x.x,x.y,x.z],...Fs(x,c),message:`${b} \u7A7F\u5165\u5DE6\u4E66\u9875\u80CC\u9762 depth=${I.toFixed(3)}`})}if(S.x>.12&&S.y<-.14){let I=-S.y;E(M,`vfold-r:${b}`,{kind:"vfold-clip",label:h,subject:b,target:"right-page-back",depth:I,worldPos:[x.x,x.y,x.z],...Fs(x,c),message:`${b} \u7A7F\u5165\u53F3\u4E66\u9875\u80CC\u9762 depth=${I.toFixed(3)}`})}}});for(let w of M.values())p.push(w);for(let w of y.values())p.push(w);if(g&&r>=165){let w=[],b=new Set,R=x=>{x&&x.traverse(v=>{if(!v.userData||!v.userData.clipEntity||b.has(v)||!Ur(v)||Fr(v))return;b.add(v);let S=IE(v,Number(v.userData.clipShrink??.05));S&&w.push({name:v.userData.clipEntity,category:v.userData.clipCategory||"solid",allowWith:v.userData.clipAllowWith||[],box:S})})};R(t),R(n),R(i),R(o);for(let x=0;x<w.length;x++)for(let v=x+1;v<w.length;v++){let S=w[x],I=w[v];if(LE(S,I))continue;let N=DE(S.box,I.box);if(!N||N.depth<f)continue;let A=Fs(N.center,c);p.push({kind:"solid-overlap",label:h,subject:S.name,target:I.name,depth:N.depth,overlap:N.overlap.map(k=>Number(k.toFixed(3))),worldPos:[N.center.x,N.center.y,N.center.z],...A,message:`\u5B9E\u4F53\u7A7F\u6A21 ${S.name} <-> ${I.name} depth=${N.depth.toFixed(3)}`})}}return p}function o0(s){let e=s;for(;e;){if(e.userData&&e.userData.clipEntity)return e.userData.clipEntity;e=e.parent}return null}function LE(s,e){return!!(s.name===e.name||s.allowWith.includes(e.name)||e.allowWith.includes(s.name)||s.allowWith.includes(e.category)||e.allowWith.includes(s.category)||s.category==="train"&&e.category==="train"||s.category==="pine"&&e.category==="pine"||s.category==="plaza"&&e.category==="plaza")}function a0(s){let e=new Pe;e.name="clipping-debug-markers",e.userData.clipIgnore=!0,s.add(e);let t=new Je(.22,12,12),n=new at({color:16722731,transparent:!0,opacity:.82,depthTest:!1});return{show(i){this.clear();for(let o of i){let r=new D(t,n);r.position.set(o.worldPos[0],o.worldPos[1],o.worldPos[2]),r.renderOrder=999,e.add(r)}},clear(){for(;e.children.length>0;)e.remove(e.children[0])}}}var l0={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',sliders:'<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>',orbit:'<path d="M4.5 12a7.5 3.6 0 1 0 15 0a7.5 3.6 0 1 0 -15 0"/><path d="M12 4.5a7.5 7.5 0 0 1 6.7 4.2"/><path d="M16.2 8.7h2.7V6"/>',map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',soundOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 5.2L12 7.2l2.5-2M9.5 18.8L12 16.8l2.5 2"/>',book:'<path d="M12 6.5c-2.2-1.6-5.2-2-8-1.5v12.5c2.8-.5 5.8-.1 8 1.5 2.2-1.6 5.2-2 8-1.5V5c-2.8-.5-5.8-.1-8 1.5z"/><path d="M12 6.5V19"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',moon:'<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a5.8 5.8 0 0 0 10 10z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 4.2 1.8c-.9.7-1.8 1.2-1.8 2.4"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',scissors:'<circle cx="6.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="16.5" r="2.5"/><path d="M8.6 9L19 16.5M8.6 15L19 7.5"/>',play:'<path d="M7.5 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.8" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/>',prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',layers:'<path d="M12 4l8 4.2-8 4.3-8-4.3z"/><path d="M4 12.2l8 4.2 8-4.2"/><path d="M4 16.2l8 4.2 8-4.2"/>',pin:'<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',spark:'<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8z"/>',whistle:'<path d="M4 14.5a5 5 0 1 1 8.5 3.6H4z"/><path d="M12.5 12H20l-2-3h-5.5"/><path d="M16 5.5v2M19.5 6.5l-1.3 1.3"/>',compass:'<circle cx="12" cy="12" r="9"/><polygon points="12,6 14.4,12 12,18 9.6,12" fill="currentColor" stroke="none" opacity="0.22"/><path d="M12 6l2.4 6L12 18l-2.4-6z"/>'};function Ll(s){return`<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${l0[s]||l0.spark}</svg></span>`}function c0(s){s.innerHTML=`
    <div class="app-shell" data-theme="day" data-style="papercraft">
      <!-- 100% \u5168\u5C4F\u6C89\u6D78 3D \u89C6\u53E3 -->
      <main class="stage-full" id="viewport-frame">
        <canvas id="scene-canvas" aria-label="\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2 3D \u4EA4\u4E92\u753B\u5E03"></canvas>

        <!-- 3D \u5730\u6807\u5FAE\u5149\u4FE1\u6807\u5C42\uFF08\u65E0\u5F39\u7A97\uFF0C\u70B9\u51FB\u76F4\u63A5\u64AD\u653E\u5BF9\u5E94\u5730\u6807\u52A8\u753B\uFF09 -->
        <div class="beacon-layer" id="beacon-layer" aria-label="\u573A\u666F\u4E92\u52A8\u5730\u6807"></div>

        <!-- \u9876\u90E8\u5C45\u4E2D\uFF1A6 \u5927\u573A\u666F\u98CE\u683C\u60AC\u6D6E\u80F6\u56CA -->
        <nav class="ambient-theme-bar" aria-label="\u573A\u666F\u98CE\u683C\u53D8\u6362">
          ${Us.map((o,r)=>`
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
              ${Ll("orbit")}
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
            ${Ll("soundOff")}
          </button>
        </section>
      </main>
    </div>
  `;let e=s.querySelector("#beacon-layer"),t=Xi.map(o=>{let r=document.createElement("button");return r.type="button",r.className="landmark-beacon",r.dataset.landmark=o.id,r.setAttribute("aria-label",`${o.shortName}\uFF1A${o.actionLabel}`),r.innerHTML=`<span class="beacon-ring"></span><span class="beacon-core"></span><span class="beacon-tip">${o.shortName}</span>`,e.appendChild(r),{landmark:o,el:r}}),n=o=>s.querySelector(o),i=null;return{el:{shell:n(".app-shell"),viewport:n("#viewport-frame"),canvas:n("#scene-canvas"),themeButtons:Array.from(s.querySelectorAll("[data-theme-btn]")),sliderTime:n("#slider-time"),timeReadout:n("#time-readout"),timeTicks:Array.from(s.querySelectorAll(".time-tick")),btnAutoOrbit:n("#btn-auto-orbit"),sliderOrbitSpeed:n("#slider-orbit-speed"),valOrbitSpeed:n("#val-orbit-speed"),btnToggleAudio:n("#btn-toggle-audio"),beaconItems:t,toast:n("#toast")},showToast(o){let r=n("#toast");r&&(r.textContent=o,r.hidden=!1,r.classList.add("is-visible"),clearTimeout(i),i=window.setTimeout(()=>{r.classList.remove("is-visible"),window.setTimeout(()=>{r.hidden=!0},220)},2200))},syncTimeUI(o){let r=iu(o),a=n("#slider-time"),l=(o-6)/18*100;a.value=String(o),a.style.setProperty("--pct",`${l.toFixed(1)}%`),n("#time-readout").textContent=$f(o),s.querySelectorAll(".time-tick").forEach(u=>{let d=Number(u.dataset.hour);u.classList.toggle("is-active",iu(d).key===r.key)});let c=r.key==="night"||r.key==="twilight",h=n(".app-shell");h&&(h.dataset.theme=c?"night":"day")},syncThemeUI(o,r="papercraft",a=!1){let c=r!=="papercraft"&&(a||o>=.5)?r:"papercraft",h=n(".app-shell");h&&(h.dataset.style=c),s.querySelectorAll("[data-theme-btn]").forEach(u=>{let d=u.dataset.themeBtn===c;u.classList.toggle("is-active",d),u.setAttribute("aria-pressed",String(d))})},syncOrbitUI(o,r){let a=n("#btn-auto-orbit");a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o));let l=n("#slider-orbit-speed"),c=(r-.2)/(2.5-.2)*100;l.value=r.toFixed(1),l.style.setProperty("--pct",`${c.toFixed(1)}%`),n("#val-orbit-speed").textContent=`${r.toFixed(1)}x`},syncAudioUI(o){let r=n("#btn-toggle-audio");r.classList.toggle("is-active",o),r.setAttribute("aria-pressed",String(o)),r.innerHTML=Ll(o?"sound":"soundOff")},pulseBeacon(o){let r=t.find(a=>a.landmark.id===o);r&&(r.el.classList.remove("is-pulsing"),r.el.offsetWidth,r.el.classList.add("is-pulsing"))}}}var h0=21.8,HE=6.2,u0=new G(0,9.5,19.3),d0=new G(0,1.15,.25);async function NE(){let s=document.getElementById("app");if(!s)return;let e=c0(s),{el:t}=e,n=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent||"")||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),i=n?1:1.25,o=new Ba({canvas:t.canvas,antialias:!0,powerPreference:"high-performance"});o.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),o.shadowMap.enabled=!0,o.shadowMap.type=al,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,o.toneMapping=Ar,o.toneMappingExposure=.96,o.outputColorSpace=vt;let r=new Ps,a=new To(o),l=new ml,c=new D(new gt(18,18),new at({color:16767382,side:ct}));c.position.set(0,12,6),c.lookAt(0,0,0);let h=new D(new gt(14,10),new at({color:16759132,side:ct}));h.position.set(12,5,4),h.lookAt(0,0,0);let u=new D(new gt(14,12),new at({color:3429762,side:ct}));u.position.set(-12,6,-6),u.lookAt(0,0,0),l.add(c,h,u);let d=a.fromScene(l,.04),f=new Ps;f.background=new ce(791590);let g=new D(new gt(18,14),new at({color:16775922,side:ct}));g.position.set(10,11,10),g.lookAt(0,0,0);let _=new D(new gt(20,20),new at({color:10665983,side:ct}));_.position.set(0,14,0),_.lookAt(0,0,0);let m=new D(new gt(16,12),new at({color:8033023,side:ct}));m.position.set(-12,7,-8),m.lookAt(0,0,0);let p=new D(new gt(12,10),new at({color:16770238,side:ct}));p.position.set(12,3,-4),p.lookAt(0,0,0),f.add(g,_,m,p);let E=a.fromScene(f,.035);r.environment=d.texture,r.environmentIntensity=.28;let M=new ln(36,16/9,.5,90);M.position.copy(u0);let y=1,T=new pl(M,t.canvas);T.target.copy(d0),T.enableDamping=!0,T.dampingFactor=.065,T.enablePan=!1,T.minDistance=HE,T.maxDistance=h0,T.minPolarAngle=ks.degToRad(26),T.maxPolarAngle=ks.degToRad(64),T.autoRotate=!1,T.autoRotateSpeed=y*.9,T.update();let w=new URLSearchParams(window.location.search),b=Number(w.get("hour")),R=(w.get("theme")||"").trim().toLowerCase(),x=Us.some(re=>re.id===R)?R:"",v=[],S=Zf(),I=Qf(S,v),N=n?2:Math.min(4,o.capabilities.getMaxAnisotropy()||4),A=async()=>{if(window.location.protocol==="file:")return null;try{let re=await new gl().loadAsync("./assets/env/victorian_studio.hdr?v=23");re.mapping=dr;let Oe=a.fromEquirectangular(re);return re.dispose(),Oe}catch(re){return Xn.warn("\u68DA\u62CD HDRI \u52A0\u8F7D\u5931\u8D25\uFF0C\u7EE7\u7EED\u4F7F\u7528\u7A0B\u5E8F\u5316\u73AF\u5883\u53CD\u5C04",{error:re?.message||String(re)}),null}},k={steampunk:()=>mp("./assets/models/",N),constellation:()=>gp("./assets/models/",N,{isMobile:n}),candyland:()=>yp("./assets/models/",N,{isMobile:n}),inkwinter:()=>_p("./assets/models/",N,{isMobile:n}),aurora:()=>vp("./assets/models/",N,{isMobile:n})},U=new Map,[j,W,V]=await Promise.all([pp("./assets/models/",N),x&&k[x]?k[x]():Promise.resolve(null),A()]),ee=V?V.texture:d.texture;V&&(r.environment=V.texture,d.dispose()),a.dispose();let ie=(re,Oe=0,We=0,lt=0)=>{let ht=Math.max(re,Oe,We,lt)>=.35?E.texture:ee;r.environment!==ht&&(r.environment=ht)},X=Zp(S,v,{leftPageSurface:I.leftPageSurface,rightPageSurface:I.rightPageSurface,spineCenterGroup:I.spineCenterGroup},j,x==="steampunk"?W:null,x==="constellation"?W:null,x==="candyland"?W:null,x==="inkwinter"?W:null,x==="aurora"?W:null),he=Jp(r,S.softDotMap,{isMobile:n}),te=t0(o,r,M),ue=i0();r.add(I.deskGroup),r.add(I.bookRoot),r.add(X.worldRoot),Bn(I.deskGroup),te.setTiltShift(0);async function C(re){if(re==="papercraft"||{steampunk:X.steampunkAvailable,constellation:X.constellationAvailable,candyland:X.candylandAvailable,inkwinter:X.inkwinterAvailable,aurora:X.auroraAvailable}[re])return!0;let We=k[re];return We?(U.has(re)||U.set(re,We().then(lt=>{if(!lt)return!1;let ot=X.attachThemeAssets(re,lt);return ot&&(o.shadowMap.needsUpdate=!0),ot}).catch(()=>!1).finally(()=>U.delete(re))),U.get(re)):!1}let P=a0(r),F=(re=!0)=>{let Oe=r0({bookRoot:I.bookRoot,leftPageSurface:I.leftPageSurface,rightPageSurface:I.rightPageSurface,spineCenterGroup:I.spineCenterGroup,fxRoot:X.worldRoot,bookAngleDeg:ye,bookHalfW:No,bookDepth:mi,camera:M,label:`live angle=${ye.toFixed(1)}`}),We=Oe.filter(lt=>lt.visibleInCamera);return re&&P.show(We),{total:Oe.length,visible:We.length,findings:We}};window.__clippingKit={run:()=>F(!1),highlight:()=>F(!0),clear:()=>P.clear()};let q=!1;t.canvas.addEventListener("webglcontextlost",re=>{re.preventDefault(),q=!0,Xn.warn("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u7B49\u5F85\u6D4F\u89C8\u5668\u6062\u590D"),e.showToast("\u56FE\u5F62\u6E32\u67D3\u4E0A\u4E0B\u6587\u6682\u65F6\u4E22\u5931\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u2026")}),t.canvas.addEventListener("webglcontextrestored",()=>{q=!1,Xn.info("WebGL \u4E0A\u4E0B\u6587\u5DF2\u6062\u590D\uFF0C\u91CD\u65B0\u7F16\u8BD1\u7740\u8272\u5668"),o.compile(r,M),e.showToast("\u753B\u9762\u5DF2\u6062\u590D")}),window.__perfStats=()=>({calls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?o.info.programs.length:0,geometries:o.info.memory.geometries,textures:o.info.memory.textures,contextLost:q});let se=Number.isFinite(b)&&b>=6&&b<=24?b:16.2,ye=x?180:68,ne=x?{active:!1,from:180,to:180,t:1,dur:1.25}:{active:!0,from:68,to:180,t:0,dur:1.25},de=null,L={x:0,y:0};x&&x!=="papercraft"&&(X.setThemeProgress(1,x),ie(X.state.constellationProgress,X.state.candylandProgress,X.state.inkwinterProgress,X.state.auroraProgress));let ae=he.applyHour(se,X,X.state.steampunkProgress,X.state.constellationProgress,X.state.candylandProgress,X.state.inkwinterProgress,X.state.auroraProgress);x&&x!=="papercraft"&&(o.toneMappingExposure=1.06);let Q=I.updateOpenAngle(ye);X.state.openAngleDeg=ye,o.compile(r,M),e.syncTimeUI(se),e.syncOrbitUI(T.autoRotate,y),e.syncAudioUI(ue.state.enabled),e.syncThemeUI(X.state.themeProgress,X.state.themeId,!1),te.setBloomForNight(ae);function Z(re,Oe,We=.95){de={fromPos:M.position.clone(),toPos:new G(...re),fromTarget:T.target.clone(),toTarget:new G(...Oe),t:0,dur:We}}function pe(){Z(u0.toArray(),d0.toArray(),.95),Xn.info("\u590D\u4F4D\u81F3\u9ED8\u8BA4\u5168\u666F\u89C6\u89D2")}function we(){let re=X.state.skyWeights;ie(re.constellation,re.candyland,re.inkwinter,re.aurora),ae=he.applyHour(se,X,re.steampunk,re.constellation,re.candyland,re.inkwinter,re.aurora),o.toneMappingExposure=Ae(.96,1.06,Math.max(re.steampunk,re.constellation,re.candyland,re.inkwinter,re.aurora)),te.setBloomForNight(ae)}function Ce(re){se=Ve(re,6,24),we(),e.syncTimeUI(se)}let z=0;async function B(re){let Oe=++z,We=t.themeButtons.find(ht=>ht.dataset.themeBtn===re),lt=Us.find(ht=>ht.id===re);if(re!=="papercraft"&&!{steampunk:X.steampunkAvailable,constellation:X.constellationAvailable,candyland:X.candylandAvailable,inkwinter:X.inkwinterAvailable,aurora:X.auroraAvailable}[re]){We&&We.classList.add("is-loading"),e.showToast(`\u6B63\u5728\u52A0\u8F7D${lt?lt.shortName:"\u4E3B\u9898"}\u6A21\u578B\u2026`);let ht=await C(re);if(We&&We.classList.remove("is-loading"),Oe!==z)return;if(!ht){e.showToast("\u8BE5\u4E3B\u9898\u6A21\u578B\u5305\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00");return}}X.setTheme(re),e.syncThemeUI(X.state.themeProgress,re,!0),re==="constellation"?ue.playCelestialMorph(!0):re==="steampunk"?ue.playClockworkMorph(!0):re==="candyland"?ue.playCandyMorph(!0):re==="inkwinter"?ue.playInkWinterMorph(!0):re==="aurora"?ue.playAuroraMorph(!0):ue.playCelestialMorph(!1),Xn.info("\u89E6\u53D1\u573A\u666F\u98CE\u683C\u8FC7\u6E21",{themeId:re})}function me(){let re=Us.map(We=>We.id),Oe=re.indexOf(X.state.themeId);B(re[(Oe+1)%re.length])}function ve(re){let Oe=Xi.find(We=>We.id===re);Oe&&(X.triggerAction(Oe.actionKind),e.pulseBeacon(re),Oe.actionKind==="train-whistle"?ue.playTrainWhistle():Oe.actionKind==="tree-music"?ue.playMusicChord():Oe.actionKind==="market-cheer"||Oe.actionKind==="pond-twirl"?ue.playBellBurst():ue.playPaperRustle(),Xn.info("\u76F4\u89E6\u64AD\u653E\u5730\u6807\u52A8\u753B",{landmarkId:re,action:Oe.actionKind}))}t.themeButtons.forEach(re=>{re.addEventListener("click",()=>B(re.dataset.themeBtn))}),t.sliderTime.addEventListener("input",re=>Ce(Number(re.target.value))),t.timeTicks.forEach(re=>{re.addEventListener("click",()=>Ce(Number(re.dataset.hour)))}),t.btnAutoOrbit.addEventListener("click",()=>{T.autoRotate=!T.autoRotate,e.syncOrbitUI(T.autoRotate,y)}),t.sliderOrbitSpeed.addEventListener("input",re=>{y=Ve(Number(re.target.value),.2,2.5),T.autoRotateSpeed=y*.9,T.autoRotate||(T.autoRotate=!0),e.syncOrbitUI(T.autoRotate,y)}),t.btnToggleAudio.addEventListener("click",async()=>{let re=await ue.toggle();e.syncAudioUI(re)}),t.beaconItems.forEach(({landmark:re,el:Oe})=>{Oe.addEventListener("click",We=>{We.stopPropagation(),ve(re.id)})});let Se=new ol,le=new He,Te=(re,Oe)=>{let We=t.canvas.getBoundingClientRect();le.x=(re-We.left)/We.width*2-1,le.y=-((Oe-We.top)/We.height)*2+1,Se.setFromCamera(le,M);let lt=Se.intersectObjects(X.interactiveMeshes,!1);return lt.length>0&&lt[0].object.userData.landmarkId||null};t.canvas.addEventListener("pointerdown",re=>{L={x:re.clientX,y:re.clientY},de=null}),t.canvas.addEventListener("pointerup",re=>{if(Math.hypot(re.clientX-L.x,re.clientY-L.y)>6)return;let We=Te(re.clientX,re.clientY);We&&ve(We)});let fe=0;t.canvas.addEventListener("pointermove",re=>{if(re.buttons!==0||X.state.themeAnimActive||ne.active)return;let Oe=performance.now();if(Oe-fe<60)return;fe=Oe;let We=Te(re.clientX,re.clientY);t.canvas.style.cursor=We?"pointer":"grab"}),t.canvas.addEventListener("dblclick",re=>{let Oe=Te(re.clientX,re.clientY);Oe?ve(Oe):pe()}),window.addEventListener("keydown",re=>{if(!(re.target&&["INPUT","TEXTAREA"].includes(re.target.tagName))){if(re.key==="t"||re.key==="T")me();else if(re.key==="o"||re.key==="O")t.btnAutoOrbit.click();else if(re.key==="m"||re.key==="M")t.btnToggleAudio.click();else if(re.key==="r"||re.key==="R")pe();else if(re.key>="1"&&re.key<="6"){let Oe=Xi[Number(re.key)-1];Oe&&ve(Oe.id)}}}),new URLSearchParams(window.location.search).get("clipping")==="1"&&window.setTimeout(()=>{let re=F(!0);Xn.info("\u7A7F\u6A21\u8C03\u8BD5\u6A21\u5F0F\u626B\u63CF\u5B8C\u6210",{visible:re.visible,total:re.total})},1800);let xe=1280,De=720;function Y(){let re=t.viewport.getBoundingClientRect(),Oe=Math.max(1,Math.floor(re.width)),We=Math.max(1,Math.floor(re.height)),lt=Math.min(window.devicePixelRatio||1,i),ot=Oe/We;xe=Oe,De=We,M.aspect=ot,M.fov=ot<.75?50:ot<1?44:36,M.updateProjectionMatrix(),o.setPixelRatio(lt),o.setSize(Oe,We,!1),te.resize(Oe,We,lt)}new ResizeObserver(Y).observe(t.viewport),window.addEventListener("resize",Y),Y();let Be=new G,Fe=new Io,ke=0;function Ue(){let re=ye>160;for(let Oe of t.beaconItems){if(!re){Oe.el.hidden=!0;continue}if(Oe.landmark.id==="train"){let We=X.getTrainPosition();Be.set(We.x,1.35,We.z)}else{let We=Oe.landmark.hotspotPos;Be.set(We[0],We[1],We[2])}if(Be.project(M),Be.z>-1&&Be.z<1){let We=(Be.x*.5+.5)*xe,lt=(-Be.y*.5+.5)*De,ot=We>24&&We<xe-24&&lt>74&&lt<De-92;Oe.el.hidden=!ot,ot&&(Oe.el.style.transform=`translate(${We.toFixed(1)}px, ${lt.toFixed(1)}px) translate(-50%, -50%)`)}else Oe.el.hidden=!0}}let Me=null,oe=document.hidden,H=0,$=!1;T.addEventListener("start",()=>{$=!0}),T.addEventListener("end",()=>{$=!1});function J(){oe||Me!==null||(Me=requestAnimationFrame(Re))}document.addEventListener("visibilitychange",()=>{oe=document.hidden,oe?Me!==null&&(cancelAnimationFrame(Me),Me=null):(Fe.getDelta(),J())});let _e=0;function Re(re=0){if(Me=null,oe||(J(),!(X.state.playing||$||ne.active||!!de||T.autoRotate||X.state.themeAnimActive)&&re-H<31))return;H=re;let We=Math.min(Fe.getDelta(),.06),lt=Fe.elapsedTime;if(ne.active){ne.t+=We/ne.dur;let ft=nu(Math.min(1,ne.t));ye=Ae(ne.from,ne.to,ft),Q=I.updateOpenAngle(ye),X.state.openAngleDeg=ye,ne.t>=1&&(ne.active=!1,ye=ne.to,Q=I.updateOpenAngle(ye))}if(de){de.t+=We/de.dur;let ft=nu(Math.min(1,de.t));M.position.lerpVectors(de.fromPos,de.toPos,ft),T.target.lerpVectors(de.fromTarget,de.toTarget,ft),de.t>=1&&(de=null)}T.update();let ot=X.state.steampunkProgress,ht=X.state.constellationProgress,Jt=X.state.candylandProgress,on=X.state.inkwinterProgress,Qt=X.state.auroraProgress,rn=X.state.skyWeights.papercraft+X.state.skyWeights.steampunk*2+X.state.skyWeights.constellation*3+X.state.skyWeights.candyland*4+X.state.skyWeights.inkwinter*5+X.state.skyWeights.aurora*6;he.update(lt),X.update(We,lt,ae,Q);let pt=he.getAtmosphereColors();I.updateDeskAtmosphere(lt,ae,X.state.skyWeights,pt.fogColor,pt.horizonColor);let Sn=X.state.skyWeights.papercraft+X.state.skyWeights.steampunk*2+X.state.skyWeights.constellation*3+X.state.skyWeights.candyland*4+X.state.skyWeights.inkwinter*5+X.state.skyWeights.aurora*6;if((Math.abs(X.state.steampunkProgress-ot)>1e-5||Math.abs(X.state.constellationProgress-ht)>1e-5||Math.abs(X.state.candylandProgress-Jt)>1e-5||Math.abs(X.state.inkwinterProgress-on)>1e-5||Math.abs(X.state.auroraProgress-Qt)>1e-5||Math.abs(Sn-rn)>1e-5)&&(we(),(!X.state.themeAnimActive||re-ke>65)&&(ke=re,e.syncThemeUI(X.state.themeProgress,X.state.themeId,X.state.themeAnimActive))),_e++,_e>=2&&(_e=0,o.shadowMap.needsUpdate=!0),o.render(r,M),Ue(),ue.state.enabled){let ft=M.position.distanceTo(T.target);ue.updateSpatial(ft)}}Xn.info("\u5168\u5C4F\u6C89\u6D78\u6781\u7B80 UI \u4E0E\u4E91\u6D77\u5706\u684C\u573A\u666F\u521D\u59CB\u5316\u5B8C\u6210",{landmarks:Xi.length,themes:Us.length,maxDist:h0,glbLoaded:!!j}),J()}NE();})();
