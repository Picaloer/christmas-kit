(()=>{var ch="170",ys={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sp=0,vu=1,Tp=2;var Oa=1,Rp=2,yi=3,ri=0,jt=1,Rt=2,si=0,qs=1,Jn=2,Eu=3,Mu=4,Ap=5,hs=100,Cp=101,Pp=102,Ip=103,Lp=104,Dp=200,Np=201,Up=202,Hp=203,Wl=204,Xl=205,Bp=206,Fp=207,Op=208,kp=209,zp=210,Gp=211,Vp=212,Wp=213,Xp=214,Yl=0,ql=1,$l=2,Js=3,Zl=4,Kl=5,jl=6,Jl=7,qd=0,Yp=1,qp=2,Gi=0,hh=1,uh=2,dh=3,oo=4,$p=5,fh=6,ph=7,bu="attached",Zp="detached",$d=300,Qs=301,er=302,Ql=303,ec=304,ka=306,oi=1e3,xi=1001,Xr=1002,cn=1003,mh=1004;var Ws=1005;var tn=1006,Or=1007;var ii=1008;var Mi=1009,Zd=1010,Kd=1011,Yr=1012,gh=1013,ds=1014,jn=1015,Rn=1016,yh=1017,_h=1018,tr=1020,jd=35902,Jd=1021,Qd=1022,Dn=1023,ef=1024,tf=1025,$s=1026,nr=1027,xh=1028,vh=1029,nf=1030,Eh=1031;var Mh=1033,Qo=33776,ea=33777,ta=33778,na=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37808,cc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,yc=37817,_c=37818,xc=37819,vc=37820,Ec=37821,ia=36492,Mc=36494,bc=36495,sf=36283,wc=36284,Sc=36285,Tc=36286;var ir=2300,sr=2301,al=2302,wu=2400,Su=2401,Tu=2402,Kp=2500;var rf=0,za=1,ao=2,jp=3200,Jp=3201;var of=0,Qp=1,ki="",Ht="srgb",hn="srgb-linear",Ga="linear",Et="srgb";var Ss=7680;var Ru=519,e0=512,t0=513,n0=514,af=515,i0=516,s0=517,r0=518,o0=519,Rc=35044;var Au="300 es",vi=2e3,sa=2001,bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=1234567,Zs=Math.PI/180,rr=180/Math.PI;function Nn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Xt(i,e,t){return Math.max(e,Math.min(t,i))}function bh(i,e){return(i%e+e)%e}function a0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function l0(i,e,t){return i!==e?(t-i)/(e-i):0}function kr(i,e,t){return(1-t)*i+t*e}function c0(i,e,t,n){return kr(i,e,1-Math.exp(-t*n))}function h0(i,e=1){return e-Math.abs(bh(i,e*2)-e)}function u0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function d0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function f0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function p0(i,e){return i+Math.random()*(e-i)}function m0(i){return i*(.5-Math.random())}function g0(i){i!==void 0&&(Cu=i);let e=Cu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y0(i){return i*Zs}function _0(i){return i*rr}function x0(i){return(i&i-1)===0&&i!==0}function v0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function E0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function M0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xs={DEG2RAD:Zs,RAD2DEG:rr,generateUUID:Nn,clamp:Xt,euclideanModulo:bh,mapLinear:a0,inverseLerp:l0,lerp:kr,damp:c0,pingpong:h0,smoothstep:u0,smootherstep:d0,randInt:f0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:y0,radToDeg:_0,isPowerOfTwo:x0,ceilPowerOfTwo:v0,floorPowerOfTwo:E0,setQuaternionFromProperEuler:M0,normalize:wt,denormalize:Kn},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],x=s[4],y=s[7],E=s[2],b=s[5],S=s[8];return r[0]=o*_+a*v+l*E,r[3]=o*m+a*x+l*b,r[6]=o*p+a*y+l*S,r[1]=c*_+h*v+u*E,r[4]=c*m+h*x+u*b,r[7]=c*p+h*y+u*S,r[2]=d*_+f*v+g*E,r[5]=d*m+f*x+g*b,r[8]=d*p+f*y+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ll.makeScale(e,t)),this}rotate(e){return this.premultiply(ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ll=new it;function lf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b0(){let i=qr("canvas");return i.style.display="block",i}var Pu={};function Br(i){i in Pu||(Pu[i]=!0,console.warn(i))}function w0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function S0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function T0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Et&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Et&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?Ga:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Iu=[.64,.33,.3,.6,.15,.06],Lu=[.2126,.7152,.0722],Du=[.3127,.329],Nu=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[hn]:{primaries:Iu,whitePoint:Du,transfer:Ga,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:Lu,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:Iu,whitePoint:Du,transfer:Et,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:Lu,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}});var Ts,Ac=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ts===void 0&&(Ts=qr("canvas")),Ts.width=e.width,Ts.height=e.height;let n=Ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},R0=0,ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cl(s[o].image)):r.push(cl(s[o]))}else r=cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A0=0,Jt=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xi,s=xi,r=tn,o=ii,a=Dn,l=Mi,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Nn(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=$d;Jt.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,E=(p+1)/2,b=(h+d)/4,S=(u+_)/4,T=(g+m)/4;return x>y&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=S/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=S/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends bi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Jt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pc=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),b=Math.atan2(E,p*v);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}let y=a*v;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hl.copy(this).projectOnVector(e),this.sub(hl)}reflect(e){return this.sub(hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hl=new U,Hu=new gn,pn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),_o.subVectors(this.max,Tr),Rs.subVectors(e.a,Tr),As.subVectors(e.b,Tr),Cs.subVectors(e.c,Tr),Ni.subVectors(As,Rs),Ui.subVectors(Cs,As),is.subVectors(Rs,Cs);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-is.z,is.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,is.z,0,-is.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-is.y,is.x,0];return!ul(t,Rs,As,Cs,_o)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,Rs,As,Cs,_o))?!1:(xo.crossVectors(Ni,Ui),t=[xo.x,xo.y,xo.z],ul(t,Rs,As,Cs,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ui=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,yo=new pn,Rs=new U,As=new U,Cs=new U,Ni=new U,Ui=new U,is=new U,Tr=new U,_o=new U,xo=new U,ss=new U;function ul(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var C0=new pn,Rr=new U,dl=new U,bn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):C0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(dl)),this.expandByPoint(Rr.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new U,fl=new U,vo=new U,Hi=new U,pl=new U,Eo=new U,ml=new U,wi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fl.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(fl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vo),a=Hi.dot(this.direction),l=-Hi.dot(vo),c=Hi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fl).addScaledVector(vo,d),f}intersectSphere(e,t){di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){pl.subVectors(t,e),Eo.subVectors(n,e),ml.crossVectors(pl,Eo);let o=this.direction.dot(ml),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,e);let l=a*this.direction.dot(Eo.crossVectors(Hi,Eo));if(l<0)return null;let c=a*this.direction.dot(pl.cross(Hi));if(c<0||l+c>o)return null;let h=-a*Hi.dot(ml);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P0,e,I0)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Bi.crossVectors(n,En),Bi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Bi.crossVectors(n,En)),Bi.normalize(),Mo.crossVectors(En,Bi),s[0]=Bi.x,s[4]=Mo.x,s[8]=En.x,s[1]=Bi.y,s[5]=Mo.y,s[9]=En.y,s[2]=Bi.z,s[6]=Mo.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],y=n[11],E=n[15],b=s[0],S=s[4],T=s[8],w=s[12],M=s[1],P=s[5],O=s[9],k=s[13],z=s[2],Y=s[6],q=s[10],le=s[14],Q=s[3],ue=s[7],ge=s[11],de=s[15];return r[0]=o*b+a*M+l*z+c*Q,r[4]=o*S+a*P+l*Y+c*ue,r[8]=o*T+a*O+l*q+c*ge,r[12]=o*w+a*k+l*le+c*de,r[1]=h*b+u*M+d*z+f*Q,r[5]=h*S+u*P+d*Y+f*ue,r[9]=h*T+u*O+d*q+f*ge,r[13]=h*w+u*k+d*le+f*de,r[2]=g*b+_*M+m*z+p*Q,r[6]=g*S+_*P+m*Y+p*ue,r[10]=g*T+_*O+m*q+p*ge,r[14]=g*w+_*k+m*le+p*de,r[3]=v*b+x*M+y*z+E*Q,r[7]=v*S+x*P+y*Y+E*ue,r[11]=v*T+x*O+y*q+E*ge,r[15]=v*w+x*k+y*le+E*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,E=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,b=t*v+n*x+s*y+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=v*S,e[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*S,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*S,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*S,e[4]=x*S,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*S,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*S,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*S,e[8]=y*S,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*S,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*S,e[12]=E*S,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*S,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*S,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,v=l*c,x=l*h,y=l*u,E=n.x,b=n.y,S=n.z;return s[0]=(1-(_+p))*E,s[1]=(f+y)*E,s[2]=(g-x)*E,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+x)*S,s[9]=(m-v)*S,s[10]=(1-(d+_))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let c=1/r,h=1/o,u=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=vi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(a===vi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===sa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,f=(n+s)*h,g,_;if(a===vi)g=(o+r)*u,_=-2*u;else if(a===sa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new U,qn=new Je,P0=new U(0,0,0),I0=new U(1,1,1),Bi=new U,Mo=new U,En=new U,Bu=new Je,Fu=new gn,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L0=0,Ou=new U,Is=new gn,fi=new Je,bo=new U,Ar=new U,D0=new U,N0=new gn,ku=new U(1,0,0),zu=new U(0,1,0),Gu=new U(0,0,1),Vu={type:"added"},U0={type:"removed"},Ls={type:"childadded",child:null},gl={type:"childremoved",child:null},ut=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new ai,n=new gn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new it}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(ku,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ku,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Ar,bo,this.up):fi.lookAt(bo,Ar,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(fi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(U0),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,D0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,N0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ut.DEFAULT_UP=new U(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new U,pi=new U,yl=new U,mi=new U,Ds=new U,Ns=new U,Wu=new U,_l=new U,xl=new U,vl=new U,El=new gt,Ml=new gt,bl=new gt,_i=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),pi.subVectors(n,t),yl.subVectors(e,t);let o=$n.dot($n),a=$n.dot(pi),l=$n.dot(yl),c=pi.dot(pi),h=pi.dot(yl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return El.setScalar(0),Ml.setScalar(0),bl.setScalar(0),El.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,n),bl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(Ml,r.y),o.addScaledVector(bl,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),pi.subVectors(e,t),$n.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),$n.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,n),Ns.subVectors(r,n),_l.subVectors(e,n);let l=Ds.dot(_l),c=Ns.dot(_l);if(l<=0&&c<=0)return t.copy(n);xl.subVectors(e,s);let h=Ds.dot(xl),u=Ns.dot(xl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ds,o);vl.subVectors(e,r);let f=Ds.dot(vl),g=Ns.dot(vl);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ns,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Wu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Wu,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Ds,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=bh(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wl(o,r,e+1/3),this.g=wl(o,r,e),this.b=wl(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ct.fromWorkingColorSpace(ln.copy(this),e),Math.round(Xt(ln.r*255,0,255))*65536+Math.round(Xt(ln.g*255,0,255))*256+Math.round(Xt(ln.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ht){ct.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(wo);let n=kr(Fi.h,wo.h,t),s=kr(Fi.s,wo.s,t),r=kr(Fi.l,wo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new we;we.NAMES=cf;var H0=0,yn=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Nn(),this.name="",this.blending=qs,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wl&&(n.blendSrc=this.blendSrc),this.blendDst!==Xl&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yt=class extends yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new U,So=new ye,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var aa=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},B0=0,Ln=new Je,Sl=new ut,Us=new U,Mn=new pn,Cr=new pn,Kt=new U,at=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lf(e)?la:aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Mn.min,Cr.min),Mn.expandByPoint(Kt),Kt.addVectors(Mn.max,Cr.max),Mn.expandByPoint(Kt)):(Mn.expandByPoint(Cr.min),Mn.expandByPoint(Cr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Kt.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(e,c),Kt.add(Us)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new U,l[T]=new U;let c=new U,h=new U,u=new U,d=new ye,f=new ye,g=new ye,_=new U,m=new U;function p(T,w,M){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[T].add(_),a[w].add(_),a[M].add(_),l[T].add(m),l[w].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,w=v.length;T<w;++T){let M=v[T],P=M.start,O=M.count;for(let k=P,z=P+O;k<z;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new U,y=new U,E=new U,b=new U;function S(T){E.fromBufferAttribute(s,T),b.copy(E);let w=a[T];x.copy(w),x.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(b,w);let P=y.dot(l[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,P)}for(let T=0,w=v.length;T<w;++T){let M=v[T],P=M.start,O=M.count;for(let k=P,z=P+O;k<z;k+=3)S(e.getX(k+0)),S(e.getX(k+1)),S(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new St(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xu=new Je,rs=new wi,To=new bn,Yu=new U,Ro=new U,Ao=new U,Co=new U,Tl=new U,Po=new U,qu=new U,Io=new U,R=class extends ut{constructor(e=new at,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Tl.fromBufferAttribute(u,e),o?Po.addScaledVector(Tl,h):Po.addScaledVector(Tl.sub(t),h))}t.add(Po)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(To.containsPoint(rs.origin)===!1&&(rs.intersectSphere(To,Yu)===null||rs.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),rs.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=x;y<E;y+=3){let b=a.getX(y),S=a.getX(y+1),T=a.getX(y+2);s=Lo(this,p,e,n,c,h,u,b,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=Lo(this,o,e,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=x;y<E;y+=3){let b=y,S=y+1,T=y+2;s=Lo(this,p,e,n,c,h,u,b,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,x=m+1,y=m+2;s=Lo(this,o,e,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function F0(i,e,t,n,s,r,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ri,a),l===null)return null;Io.copy(a),Io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:i}}function Lo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ro),i.getVertexPosition(l,Ao),i.getVertexPosition(c,Co);let h=F0(i,e,t,n,Ro,Ao,Co,qu);if(h){let u=new U;_i.getBarycoord(qu,Ro,Ao,Co,u),s&&(h.uv=_i.getInterpolatedAttribute(s,a,l,c,u,new ye)),r&&(h.uv1=_i.getInterpolatedAttribute(r,a,l,c,u,new ye)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};_i.getNormal(Ro,Ao,Co,d.normal),h.face=d,h.barycoord=u}return h}var Ke=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(_,m,p,v,x,y,E,b,S,T,w){let M=y/S,P=E/T,O=y/2,k=E/2,z=b/2,Y=S+1,q=T+1,le=0,Q=0,ue=new U;for(let ge=0;ge<q;ge++){let de=ge*P-k;for(let $=0;$<Y;$++){let Ue=$*M-O;ue[_]=Ue*v,ue[m]=de*x,ue[p]=z,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[p]=b>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push($/S),u.push(1-ge/T),le+=1}}for(let ge=0;ge<T;ge++)for(let de=0;de<S;de++){let $=d+de+Y*ge,Ue=d+de+Y*(ge+1),ie=d+(de+1)+Y*(ge+1),_e=d+(de+1)+Y*ge;l.push($,Ue,_e),l.push(Ue,ie,_e),Q+=6}a.addGroup(f,Q,w),f+=Q,d+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function O0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ki={clone:or,merge:fn},k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=O0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ca=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new U,$u=new ye,Zu=new ye,Yt=class extends ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,$u,Zu),t.subVectors(Zu,$u)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Bs=1,Ic=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(Hs,Bs,e,t);s.layers=this.layers,this.add(s);let r=new Yt(Hs,Bs,e,t);r.layers=this.layers,this.add(r);let o=new Yt(Hs,Bs,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Hs,Bs,e,t);a.layers=this.layers,this.add(a);let l=new Yt(Hs,Bs,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Hs,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ha=class extends Jt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lc=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:tn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:si});r.uniforms.tEquirect.value=t;let o=new R(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=tn),new Ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Rl=new U,G0=new U,V0=new it,Zn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rl.subVectors(n,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||V0.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new bn,Do=new U,Zr=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+o,d+h,m+g,y+v).normalize(),n[3].setComponents(l-o,d-h,m-g,y-v).normalize(),n[4].setComponents(l-a,d-u,m-_,y-x).normalize(),t===vi)n[5].setComponents(l+a,d+u,m+_,y+x).normalize();else if(t===sa)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function W0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Lt=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let x=0;x<c;x++){let y=x*u-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let x=v+c*p,y=v+c*(p+1),E=v+1+c*(p+1),b=v+1+c*p;f.push(x,y,b),f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Vm=`struct PhysicalMaterial {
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
}`,Wm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`uniform float scale;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#define LAMBERT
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
}`,ay=`#define LAMBERT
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
}`,ly=`#define MATCAP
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
}`,cy=`#define MATCAP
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
}`,hy=`#define NORMAL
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
}`,uy=`#define NORMAL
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
}`,dy=`#define PHONG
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
}`,fy=`#define PHONG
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
}`,py=`#define STANDARD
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
}`,my=`#define STANDARD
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
}`,gy=`#define TOON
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
}`,yy=`#define TOON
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
}`,_y=`uniform float size;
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
}`,xy=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,Ey=`uniform vec3 color;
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
}`,My=`uniform float rotation;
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
}`,by=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:X0,alphahash_pars_fragment:Y0,alphamap_fragment:q0,alphamap_pars_fragment:$0,alphatest_fragment:Z0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:J0,batching_pars_vertex:Q0,batching_vertex:em,begin_vertex:tm,beginnormal_vertex:nm,bsdfs:im,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:om,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:hm,color_pars_fragment:um,color_pars_vertex:dm,color_vertex:fm,common:pm,cube_uv_reflection_fragment:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:ym,displacementmap_vertex:_m,emissivemap_fragment:xm,emissivemap_pars_fragment:vm,colorspace_fragment:Em,colorspace_pars_fragment:Mm,envmap_fragment:bm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Sm,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Bm,envmap_vertex:Rm,fog_vertex:Am,fog_pars_vertex:Cm,fog_fragment:Pm,fog_pars_fragment:Im,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Um,lights_pars_begin:Hm,lights_toon_fragment:Fm,lights_toon_pars_fragment:Om,lights_phong_fragment:km,lights_phong_pars_fragment:zm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Wm,lights_fragment_maps:Xm,lights_fragment_end:Ym,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Km,map_fragment:jm,map_pars_fragment:Jm,map_particle_fragment:Qm,map_particle_pars_fragment:eg,metalnessmap_fragment:tg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:dg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:yg,opaque_fragment:_g,packing:xg,premultiplied_alpha_fragment:vg,project_vertex:Eg,dithering_fragment:Mg,dithering_pars_fragment:bg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Cg,skinbase_vertex:Pg,skinning_pars_vertex:Ig,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ng,specularmap_pars_fragment:Ug,tonemapping_fragment:Hg,tonemapping_pars_fragment:Bg,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:kg,uv_pars_vertex:zg,uv_vertex:Gg,worldpos_vertex:Vg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:Yg,backgroundCube_frag:qg,cube_vert:$g,cube_frag:Zg,depth_vert:Kg,depth_frag:jg,distanceRGBA_vert:Jg,distanceRGBA_frag:Qg,equirect_vert:ey,equirect_frag:ty,linedashed_vert:ny,linedashed_frag:iy,meshbasic_vert:sy,meshbasic_frag:ry,meshlambert_vert:oy,meshlambert_frag:ay,meshmatcap_vert:ly,meshmatcap_frag:cy,meshnormal_vert:hy,meshnormal_frag:uy,meshphong_vert:dy,meshphong_frag:fy,meshphysical_vert:py,meshphysical_frag:my,meshtoon_vert:gy,meshtoon_frag:yy,points_vert:_y,points_frag:xy,shadow_vert:vy,shadow_frag:Ey,sprite_vert:My,sprite_frag:by},Ne={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ni={basic:{uniforms:fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new we(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:fn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:fn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new we(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:fn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:fn([Ne.points,Ne.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:fn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:fn([Ne.common,Ne.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:fn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:fn([Ne.sprite,Ne.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:fn([Ne.common,Ne.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:fn([Ne.lights,Ne.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ni.physical={uniforms:fn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var No={r:0,b:0,g:0},as=new ai,wy=new Je;function Sy(i,e,t,n,s,r,o){let a=new we(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,y=g(v);y===null?p(a,l):y&&y.isColor&&(p(y,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===ka)?(h===void 0&&(h=new R(new Ke(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:or(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(x.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(as)),h.material.toneMapped=ct.getTransfer(y.colorSpace)!==Et,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new R(new Lt(2,2),new Ot({name:"BackgroundMaterial",uniforms:or(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ct.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(No,hf(i)),n.buffers.color.setClear(No.r,No.g,No.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:m}}function Ty(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,P,O,k,z){let Y=!1,q=u(k,O,P);r!==q&&(r=q,c(r.object)),Y=f(M,k,O,z),Y&&g(M,k,O,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,P,O,k),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,O){let k=O.wireframe===!0,z=n[M.id];z===void 0&&(z={},n[M.id]=z);let Y=z[P.id];Y===void 0&&(Y={},z[P.id]=Y);let q=Y[k];return q===void 0&&(q=d(l()),Y[k]=q),q}function d(M){let P=[],O=[],k=[];for(let z=0;z<t;z++)P[z]=0,O[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,P,O,k){let z=r.attributes,Y=P.attributes,q=0,le=O.getAttributes();for(let Q in le)if(le[Q].location>=0){let ge=z[Q],de=Y[Q];if(de===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),ge===void 0||ge.attribute!==de||de&&ge.data!==de.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function g(M,P,O,k){let z={},Y=P.attributes,q=0,le=O.getAttributes();for(let Q in le)if(le[Q].location>=0){let ge=Y[Q];ge===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor));let de={};de.attribute=ge,ge&&ge.data&&(de.data=ge.data),z[Q]=de,q++}r.attributes=z,r.attributesNum=q,r.index=k}function _(){let M=r.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let O=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;O[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),z[M]!==P&&(i.vertexAttribDivisor(M,P),z[M]=P)}function v(){let M=r.newAttributes,P=r.enabledAttributes;for(let O=0,k=P.length;O<k;O++)P[O]!==M[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function x(M,P,O,k,z,Y,q){q===!0?i.vertexAttribIPointer(M,P,O,z,Y):i.vertexAttribPointer(M,P,O,k,z,Y)}function y(M,P,O,k){_();let z=k.attributes,Y=O.getAttributes(),q=P.defaultAttributeValues;for(let le in Y){let Q=Y[le];if(Q.location>=0){let ue=z[le];if(ue===void 0&&(le==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),le==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ue!==void 0){let ge=ue.normalized,de=ue.itemSize,$=e.get(ue);if($===void 0)continue;let Ue=$.buffer,ie=$.type,_e=$.bytesPerElement,I=ie===i.INT||ie===i.UNSIGNED_INT||ue.gpuType===gh;if(ue.isInterleavedBufferAttribute){let A=ue.data,F=A.stride,H=ue.offset;if(A.isInstancedInterleavedBuffer){for(let G=0;G<Q.locationSize;G++)p(Q.location+G,A.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let G=0;G<Q.locationSize;G++)m(Q.location+G);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let G=0;G<Q.locationSize;G++)x(Q.location+G,de/Q.locationSize,ie,ge,F*_e,(H+de/Q.locationSize*G)*_e,I)}else{if(ue.isInstancedBufferAttribute){for(let A=0;A<Q.locationSize;A++)p(Q.location+A,ue.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let A=0;A<Q.locationSize;A++)m(Q.location+A);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let A=0;A<Q.locationSize;A++)x(Q.location+A,de/Q.locationSize,ie,ge,de*_e,de/Q.locationSize*A*_e,I)}}else if(q!==void 0){let ge=q[le];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Q.location,ge);break;case 3:i.vertexAttrib3fv(Q.location,ge);break;case 4:i.vertexAttrib4fv(Q.location,ge);break;default:i.vertexAttrib1fv(Q.location,ge)}}}}v()}function E(){T();for(let M in n){let P=n[M];for(let O in P){let k=P[O];for(let z in k)h(k[z].object),delete k[z];delete P[O]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let O in P){let k=P[O];for(let z in k)h(k[z].object),delete k[z];delete P[O]}delete n[M.id]}function S(M){for(let P in n){let O=n[P];if(O[M.id]===void 0)continue;let k=O[M.id];for(let z in k)h(k[z].object),delete k[z];delete O[M.id]}}function T(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Ry(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ay(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Dn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Mi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==jn&&!T)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:E,maxSamples:b}}function Cy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,x=v*4,y=p.clippingState||null;l.value=y,y=h(g,d,x,f);for(let E=0;E!==x;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Py(i){let e=new WeakMap;function t(o,a){return a===Ql?o.mapping=Qs:a===ec&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ql||a===ec)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Lc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vi=class extends ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xs=4,Ku=[.125,.215,.35,.446,.526,.582],us=20,Al=new Vi,ju=new we,Cl=null,Pl=0,Il=0,Ll=!1,cs=(1+Math.sqrt(5))/2,Fs=1/cs,Ju=[new U(-cs,Fs,0),new U(cs,Fs,0),new U(-Fs,0,cs),new U(Fs,0,cs),new U(0,cs,-Fs),new U(0,cs,Fs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ar=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cl,Pl,Il),this._renderer.xr.enabled=Ll,e.scissorTest=!1,Uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Rn,format:Dn,colorSpace:hn,depthBuffer:!1},s=Qu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iy(r)),this._blurMaterial=Ly(r,e,t)}return s}_compileMaterial(e){let t=new R(this._lodPlanes[0],e);this._renderer.compile(t,Al)}_sceneToCubeUV(e,t,n,s){let a=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ju),h.toneMapping=Gi,h.autoClear=!1;let f=new yt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new R(new Ke,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(ju),_=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Uo(s,v*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ed());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new R(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Uo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Al)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ju[(s-r-1)%Ju.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new R(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*us-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let p=[],v=0;for(let S=0;S<us;++S){let T=S/_,w=Math.exp(-T*T/2);p.push(w),S===0?v+=w:S<m&&(v+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let y=this._sizeLods[s],E=3*y*(s>x-Xs?s-x+Xs:0),b=4*(this._cubeSize-y);Uo(t,E,b,3*y,2*y),l.setRenderTarget(t),l.render(u,Al)}};function Iy(i){let e=[],t=[],n=[],s=i,r=i-Xs+1+Ku.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Xs?l=Ku[o-i+Xs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let b=0;b<f;b++){let S=b%3*2/3-1,T=b>2?0:-1,w=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];v.set(w,_*g*b),x.set(d,m*g*b);let M=[b,b,b,b,b,b];y.set(M,p*g*b)}let E=new at;E.setAttribute("position",new St(v,_)),E.setAttribute("uv",new St(x,m)),E.setAttribute("faceIndex",new St(y,p)),e.push(E),s>Xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qu(i,e,t){let n=new nn(i,e,t);return n.texture.mapping=ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ly(i,e,t){let n=new Float32Array(us),s=new U(0,1,0);return new Ot({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wh(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function ed(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wh(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function td(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function wh(){return`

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
	`}function Dy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ql||l===ec,h=l===Qs||l===er;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ar(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new ar(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ny(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Br("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Uy(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){let E=v[x+0],b=v[x+1],S=v[x+2];d.push(E,b,b,S,S,E)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let E=x+0,b=x+1,S=x+2;d.push(E,b,b,S,S,E)}}else return;let m=new(lf(d)?la:aa)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Hy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function By(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fy(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*E*4*u),S=new oa(b,y,E,u);S.type=jn,S.needsUpdate=!0;let T=x*4;for(let M=0;M<u;M++){let P=m[M],O=p[M],k=v[M],z=y*E*4*M;for(let Y=0;Y<P.count;Y++){let q=Y*T;f===!0&&(s.fromBufferAttribute(P,Y),b[z+q+0]=s.x,b[z+q+1]=s.y,b[z+q+2]=s.z,b[z+q+3]=0),g===!0&&(s.fromBufferAttribute(O,Y),b[z+q+4]=s.x,b[z+q+5]=s.y,b[z+q+6]=s.z,b[z+q+7]=0),_===!0&&(s.fromBufferAttribute(k,Y),b[z+q+8]=s.x,b[z+q+9]=s.y,b[z+q+10]=s.z,b[z+q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new ye(y,E)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Oy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ua=class extends Jt{constructor(e,t,n,s,r,o,a,l,c,h=$s){if(h!==$s&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$s&&(n=ds),n===void 0&&h===nr&&(n=tr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},df=new Jt,nd=new ua(1,1),ff=new oa,pf=new Pc,mf=new ha,id=[],sd=[],rd=new Float32Array(16),od=new Float32Array(9),ad=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=id[s];if(r===void 0&&(r=new Float32Array(s),id[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Va(i,e){let t=sd[e];t===void 0&&(t=new Int32Array(e),sd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),$t(t,n)}}function Xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;od.set(n),i.uniformMatrix3fv(this.addr,!1,od),$t(t,n)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;rd.set(n),i.uniformMatrix4fv(this.addr,!1,rd),$t(t,n)}}function qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nd.compareFunction=af,r=nd):r=df,t.setTexture2D(e||r,s)}function n_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pf,s)}function i_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mf,s)}function s_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ff,s)}function r_(i){switch(i){case 5126:return ky;case 35664:return zy;case 35665:return Gy;case 35666:return Vy;case 35674:return Wy;case 35675:return Xy;case 35676:return Yy;case 5124:case 35670:return qy;case 35667:case 35671:return $y;case 35668:case 35672:return Zy;case 35669:case 35673:return Ky;case 5125:return jy;case 36294:return Jy;case 36295:return Qy;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function o_(i,e){i.uniform1fv(this.addr,e)}function a_(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function l_(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function c_(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function h_(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u_(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d_(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f_(i,e){i.uniform1iv(this.addr,e)}function p_(i,e){i.uniform2iv(this.addr,e)}function m_(i,e){i.uniform3iv(this.addr,e)}function g_(i,e){i.uniform4iv(this.addr,e)}function y_(i,e){i.uniform1uiv(this.addr,e)}function __(i,e){i.uniform2uiv(this.addr,e)}function x_(i,e){i.uniform3uiv(this.addr,e)}function v_(i,e){i.uniform4uiv(this.addr,e)}function E_(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||df,r[o])}function M_(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pf,r[o])}function b_(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mf,r[o])}function w_(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ff,r[o])}function S_(i){switch(i){case 5126:return o_;case 35664:return a_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return y_;case 36294:return __;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return w_}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r_(t.type)}},Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S_(t.type)}},Uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function ld(i,e){i.seq.push(e),i.map[e.id]=e}function T_(i,e,t){let n=i.name,s=n.length;for(Dl.lastIndex=0;;){let r=Dl.exec(n),o=Dl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ld(t,c===void 0?new Dc(a,i,e):new Nc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Uc(a),ld(t,u)),t=u}}}var js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);T_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function cd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var R_=37297,A_=0;function C_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var hd=new it;function P_(i){ct._getMatrix(hd,ct.workingColorSpace,i);let e=`mat3( ${hd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Ga:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ud(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+C_(i.getShaderSource(e),o)}else return s}function I_(i,e){let t=P_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L_(i,e){let t;switch(e){case hh:t="Linear";break;case uh:t="Reinhard";break;case dh:t="Cineon";break;case oo:t="ACESFilmic";break;case fh:t="AgX";break;case ph:t="Neutral";break;case $p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ho=new U;function D_(){ct.getLuminanceCoefficients(Ho);let i=Ho.x.toFixed(4),e=Ho.y.toFixed(4),t=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function U_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Fr(i){return i!==""}function dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(B_,O_)}var F_=new Map;function O_(i,e){let t=rt[e];if(t===void 0){let n=F_.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hc(t)}var k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(i){return i.replace(k_,z_)}function z_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function md(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function G_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function V_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function X_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qd:e="ENVMAP_BLENDING_MULTIPLY";break;case Yp:e="ENVMAP_BLENDING_MIX";break;case qp:e="ENVMAP_BLENDING_ADD";break}return e}function Y_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function q_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=G_(t),c=V_(t),h=W_(t),u=X_(t),d=Y_(t),f=N_(t),g=U_(r),_=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),p.length>0&&(p+=`
`)):(m=[md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),p=[md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?L_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),D_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),o=Hc(o),o=dd(o,t),o=fd(o,t),a=Hc(a),a=dd(a,t),a=fd(a,t),o=pd(o),a=pd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=v+m+o,y=v+p+a,E=cd(s,s.VERTEX_SHADER,x),b=cd(s,s.FRAGMENT_SHADER,y);s.attachShader(_,E),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(E).trim(),z=s.getShaderInfoLog(b).trim(),Y=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,b);else{let le=ud(s,E,"vertex"),Q=ud(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+le+`
`+Q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||z==="")&&(q=!1);q&&(P.diagnostics={runnable:Y,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(E),s.deleteShader(b),T=new js(s,_),w=H_(s,_)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,R_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}var $_=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fc(e),t.set(e,n)),n}},Fc=class{constructor(e){this.id=$_++,this.code=e,this.usedTimes=0}};function Z_(i,e,t,n,s,r,o){let a=new $r,l=new Bc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,O,k){let z=O.fog,Y=k.geometry,q=w.isMeshStandardMaterial?O.environment:null,le=(w.isMeshStandardMaterial?t:e).get(w.envMap||q),Q=le&&le.mapping===ka?le.image.height:null,ue=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,de=ge!==void 0?ge.length:0,$=0;Y.morphAttributes.position!==void 0&&($=1),Y.morphAttributes.normal!==void 0&&($=2),Y.morphAttributes.color!==void 0&&($=3);let Ue,ie,_e,I;if(ue){let lt=ni[ue];Ue=lt.vertexShader,ie=lt.fragmentShader}else Ue=w.vertexShader,ie=w.fragmentShader,l.update(w),_e=l.getVertexShaderID(w),I=l.getFragmentShaderID(w);let A=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),H=k.isInstancedMesh===!0,G=k.isBatchedMesh===!0,Z=!!w.map,V=!!w.matcap,X=!!le,D=!!w.aoMap,ce=!!w.lightMap,ne=!!w.bumpMap,be=!!w.normalMap,xe=!!w.displacementMap,He=!!w.emissiveMap,Ce=!!w.metalnessMap,B=!!w.roughnessMap,C=w.anisotropy>0,ee=w.clearcoat>0,he=w.dispersion>0,ve=w.iridescence>0,fe=w.sheen>0,Oe=w.transmission>0,me=C&&!!w.anisotropyMap,Ee=ee&&!!w.clearcoatMap,ke=ee&&!!w.clearcoatNormalMap,K=ee&&!!w.clearcoatRoughnessMap,se=ve&&!!w.iridescenceMap,Me=ve&&!!w.iridescenceThicknessMap,Ie=fe&&!!w.sheenColorMap,Ae=fe&&!!w.sheenRoughnessMap,Ze=!!w.specularMap,Ve=!!w.specularColorMap,ht=!!w.specularIntensityMap,L=Oe&&!!w.transmissionMap,te=Oe&&!!w.thicknessMap,W=!!w.gradientMap,re=!!w.alphaMap,Te=w.alphaTest>0,Re=!!w.alphaHash,ze=!!w.extensions,ft=Gi;w.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=i.toneMapping);let Ft={shaderID:ue,shaderType:w.type,shaderName:w.name,vertexShader:Ue,fragmentShader:ie,defines:w.defines,customVertexShaderID:_e,customFragmentShaderID:I,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:G,batchingColor:G&&k._colorsTexture!==null,instancing:H,instancingColor:H&&k.instanceColor!==null,instancingMorph:H&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hn,alphaToCoverage:!!w.alphaToCoverage,map:Z,matcap:V,envMap:X,envMapMode:X&&le.mapping,envMapCubeUVHeight:Q,aoMap:D,lightMap:ce,bumpMap:ne,normalMap:be,displacementMap:d&&xe,emissiveMap:He,normalMapObjectSpace:be&&w.normalMapType===Qp,normalMapTangentSpace:be&&w.normalMapType===of,metalnessMap:Ce,roughnessMap:B,anisotropy:C,anisotropyMap:me,clearcoat:ee,clearcoatMap:Ee,clearcoatNormalMap:ke,clearcoatRoughnessMap:K,dispersion:he,iridescence:ve,iridescenceMap:se,iridescenceThicknessMap:Me,sheen:fe,sheenColorMap:Ie,sheenRoughnessMap:Ae,specularMap:Ze,specularColorMap:Ve,specularIntensityMap:ht,transmission:Oe,transmissionMap:L,thicknessMap:te,gradientMap:W,opaque:w.transparent===!1&&w.blending===qs&&w.alphaToCoverage===!1,alphaMap:re,alphaTest:Te,alphaHash:Re,combine:w.combine,mapUv:Z&&_(w.map.channel),aoMapUv:D&&_(w.aoMap.channel),lightMapUv:ce&&_(w.lightMap.channel),bumpMapUv:ne&&_(w.bumpMap.channel),normalMapUv:be&&_(w.normalMap.channel),displacementMapUv:xe&&_(w.displacementMap.channel),emissiveMapUv:He&&_(w.emissiveMap.channel),metalnessMapUv:Ce&&_(w.metalnessMap.channel),roughnessMapUv:B&&_(w.roughnessMap.channel),anisotropyMapUv:me&&_(w.anisotropyMap.channel),clearcoatMapUv:Ee&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:ke&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&_(w.sheenRoughnessMap.channel),specularMapUv:Ze&&_(w.specularMap.channel),specularColorMapUv:Ve&&_(w.specularColorMap.channel),specularIntensityMapUv:ht&&_(w.specularIntensityMap.channel),transmissionMapUv:L&&_(w.transmissionMap.channel),thicknessMapUv:te&&_(w.thicknessMap.channel),alphaMapUv:re&&_(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(be||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(Z||re),fog:!!z,useFog:w.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:F,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:$,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Z&&w.map.isVideoTexture===!0&&ct.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:He&&w.emissiveMap.isVideoTexture===!0&&ct.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rt,flipSided:w.side===jt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ze&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&w.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(M,w),x(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function v(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],P;if(M){let O=ni[M];P=Ki.clone(O.uniforms)}else P=w.uniforms;return P}function E(w,M){let P;for(let O=0,k=h.length;O<k;O++){let z=h[O];if(z.cacheKey===M){P=z,++P.usedTimes;break}}return P===void 0&&(P=new q_(i,M,w,r),h.push(P)),P}function b(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:T}}function K_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function j_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||j_),n.length>1&&n.sort(d||gd),s.length>1&&s.sort(d||gd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function J_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yd,i.set(n,[o])):s>=r.length?(o=new yd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new we};break;case"SpotLight":t={position:new U,direction:new U,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tx=0;function nx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ix(i){let e=new Q_,t=ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Je,o=new Je;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,x=0,y=0,E=0,b=0,S=0;c.sort(nx);for(let w=0,M=c.length;w<M;w++){let P=c[w],O=P.color,k=P.intensity,z=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*k,u+=O.g*k,d+=O.b*k;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],k);S++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let le=P.shadow,Q=t.get(P);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=q,f++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(O).multiplyScalar(k),q.distance=z,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[_]=q;let le=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,le.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[_]=le.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=Y,y++}_++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(O).multiplyScalar(k),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let le=P.shadow,Q=t.get(P);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,Q.shadowCameraNear=le.camera.near,Q.shadowCameraFar=le.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(k),q.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==v||T.numPointShadows!==x||T.numSpotShadows!==y||T.numSpotMaps!==E||T.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=S,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=v,T.numPointShadows=x,T.numSpotShadows=y,T.numSpotMaps=E,T.numLightProbes=S,n.version=tx++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let x=c[p];if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function _d(i){let e=new ix(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _d(i),e.set(s,[a])):r>=o.length?(a=new _d(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Oc=class extends yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kc=class extends yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`;function ax(i,e,t){let n=new Zr,s=new ye,r=new ye,o=new gt,a=new Oc({depthPacking:Jp}),l=new kc,c={},h=t.maxTextureSize,u={[ri]:jt,[jt]:ri,[Rt]:Rt},d=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new R(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let p=this.type;this.render=function(b,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(si),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=p!==yi&&this.type===yi,z=p===yi&&this.type!==yi;for(let Y=0,q=b.length;Y<q;Y++){let le=b[Y],Q=le.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ue=Q.getFrameExtents();if(s.multiply(ue),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,Q.mapSize.y=r.y)),Q.map===null||k===!0||z===!0){let de=this.type!==yi?{minFilter:cn,magFilter:cn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new nn(s.x,s.y,de),Q.map.texture.name=le.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let ge=Q.getViewportCount();for(let de=0;de<ge;de++){let $=Q.getViewport(de);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(o),Q.updateMatrices(le,de),n=Q.getFrustum(),y(S,T,Q.camera,le,this.type)}Q.isPointLightShadow!==!0&&this.type===yi&&v(Q,T),Q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,P)};function v(b,S){let T=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new nn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(S,null,T,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(S,null,T,f,_,null)}function x(b,S,T,w){let M=null,P=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)M=P;else if(M=T.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=M.uuid,k=S.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let Y=z[k];Y===void 0&&(Y=M.clone(),z[k]=Y,S.addEventListener("dispose",E)),M=Y}if(M.visible=S.visible,M.wireframe=S.wireframe,w===yi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=T}return M}function y(b,S,T,w,M){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===yi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let k=e.update(b),z=b.material;if(Array.isArray(z)){let Y=k.groups;for(let q=0,le=Y.length;q<le;q++){let Q=Y[q],ue=z[Q.materialIndex];if(ue&&ue.visible){let ge=x(b,ue,w,M);b.onBeforeShadow(i,b,S,T,k,ge,Q),i.renderBufferDirect(T,null,k,ge,b,Q),b.onAfterShadow(i,b,S,T,k,ge,Q)}}}else if(z.visible){let Y=x(b,z,w,M);b.onBeforeShadow(i,b,S,T,k,Y,null),i.renderBufferDirect(T,null,k,Y,b,null),b.onAfterShadow(i,b,S,T,k,Y,null)}}let O=b.children;for(let k=0,z=O.length;k<z;k++)y(O[k],S,T,w,M)}function E(b){b.target.removeEventListener("dispose",E);for(let T in c){let w=c[T],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var lx={[Yl]:ql,[$l]:jl,[Zl]:Jl,[Js]:Kl,[ql]:Yl,[jl]:$l,[Jl]:Zl,[Kl]:Js};function cx(i,e){function t(){let L=!1,te=new gt,W=null,re=new gt(0,0,0,0);return{setMask:function(Te){W!==Te&&!L&&(i.colorMask(Te,Te,Te,Te),W=Te)},setLocked:function(Te){L=Te},setClear:function(Te,Re,ze,ft,Ft){Ft===!0&&(Te*=ft,Re*=ft,ze*=ft),te.set(Te,Re,ze,ft),re.equals(te)===!1&&(i.clearColor(Te,Re,ze,ft),re.copy(te))},reset:function(){L=!1,W=null,re.set(-1,0,0,0)}}}function n(){let L=!1,te=!1,W=null,re=null,Te=null;return{setReversed:function(Re){if(te!==Re){let ze=e.get("EXT_clip_control");te?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let ft=Te;Te=null,this.setClear(ft)}te=Re},getReversed:function(){return te},setTest:function(Re){Re?A(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(Re){W!==Re&&!L&&(i.depthMask(Re),W=Re)},setFunc:function(Re){if(te&&(Re=lx[Re]),re!==Re){switch(Re){case Yl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case $l:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case Kl:i.depthFunc(i.GEQUAL);break;case jl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=Re}},setLocked:function(Re){L=Re},setClear:function(Re){Te!==Re&&(te&&(Re=1-Re),i.clearDepth(Re),Te=Re)},reset:function(){L=!1,W=null,re=null,Te=null,te=!1}}}function s(){let L=!1,te=null,W=null,re=null,Te=null,Re=null,ze=null,ft=null,Ft=null;return{setTest:function(lt){L||(lt?A(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(lt){te!==lt&&!L&&(i.stencilMask(lt),te=lt)},setFunc:function(lt,rn,on){(W!==lt||re!==rn||Te!==on)&&(i.stencilFunc(lt,rn,on),W=lt,re=rn,Te=on)},setOp:function(lt,rn,on){(Re!==lt||ze!==rn||ft!==on)&&(i.stencilOp(lt,rn,on),Re=lt,ze=rn,ft=on)},setLocked:function(lt){L=lt},setClear:function(lt){Ft!==lt&&(i.clearStencil(lt),Ft=lt)},reset:function(){L=!1,te=null,W=null,re=null,Te=null,Re=null,ze=null,ft=null,Ft=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,E=null,b=null,S=new we(0,0,0),T=0,w=!1,M=null,P=null,O=null,k=null,z=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,le=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=le>=1):Q.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=le>=2);let ue=null,ge={},de=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),Ue=new gt().fromArray(de),ie=new gt().fromArray($);function _e(L,te,W,re){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(L,Re),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<W;ze++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(te+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let I={};I[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),A(i.DEPTH_TEST),o.setFunc(Js),ne(!1),be(vu),A(i.CULL_FACE),D(si);function A(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function F(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function H(L,te){return u[L]!==te?(i.bindFramebuffer(L,te),u[L]=te,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function G(L,te){let W=f,re=!1;if(L){W=d.get(te),W===void 0&&(W=[],d.set(te,W));let Te=L.textures;if(W.length!==Te.length||W[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,ze=Te.length;Re<ze;Re++)W[Re]=i.COLOR_ATTACHMENT0+Re;W.length=Te.length,re=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,re=!0);re&&i.drawBuffers(W)}function Z(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let V={[hs]:i.FUNC_ADD,[Cp]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};V[Ip]=i.MIN,V[Lp]=i.MAX;let X={[Dp]:i.ZERO,[Np]:i.ONE,[Up]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[zp]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Hp]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[kp]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Vp]:i.ONE_MINUS_CONSTANT_COLOR,[Wp]:i.CONSTANT_ALPHA,[Xp]:i.ONE_MINUS_CONSTANT_ALPHA};function D(L,te,W,re,Te,Re,ze,ft,Ft,lt){if(L===si){_===!0&&(F(i.BLEND),_=!1);return}if(_===!1&&(A(i.BLEND),_=!0),L!==Ap){if(L!==m||lt!==w){if((p!==hs||y!==hs)&&(i.blendEquation(i.FUNC_ADD),p=hs,y=hs),lt)switch(L){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}v=null,x=null,E=null,b=null,S.set(0,0,0),T=0,m=L,w=lt}return}Te=Te||te,Re=Re||W,ze=ze||re,(te!==p||Te!==y)&&(i.blendEquationSeparate(V[te],V[Te]),p=te,y=Te),(W!==v||re!==x||Re!==E||ze!==b)&&(i.blendFuncSeparate(X[W],X[re],X[Re],X[ze]),v=W,x=re,E=Re,b=ze),(ft.equals(S)===!1||Ft!==T)&&(i.blendColor(ft.r,ft.g,ft.b,Ft),S.copy(ft),T=Ft),m=L,w=!1}function ce(L,te){L.side===Rt?F(i.CULL_FACE):A(i.CULL_FACE);let W=L.side===jt;te&&(W=!W),ne(W),L.blending===qs&&L.transparent===!1?D(si):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let re=L.stencilWrite;a.setTest(re),re&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),He(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?A(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function be(L){L!==Sp?(A(i.CULL_FACE),L!==P&&(L===vu?i.cullFace(i.BACK):L===Tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),P=L}function xe(L){L!==O&&(q&&i.lineWidth(L),O=L)}function He(L,te,W){L?(A(i.POLYGON_OFFSET_FILL),(k!==te||z!==W)&&(i.polygonOffset(te,W),k=te,z=W)):F(i.POLYGON_OFFSET_FILL)}function Ce(L){L?A(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function B(L){L===void 0&&(L=i.TEXTURE0+Y-1),ue!==L&&(i.activeTexture(L),ue=L)}function C(L,te,W){W===void 0&&(ue===null?W=i.TEXTURE0+Y-1:W=ue);let re=ge[W];re===void 0&&(re={type:void 0,texture:void 0},ge[W]=re),(re.type!==L||re.texture!==te)&&(ue!==W&&(i.activeTexture(W),ue=W),i.bindTexture(L,te||I[L]),re.type=L,re.texture=te)}function ee(){let L=ge[ue];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Oe(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ke(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ie(L){Ue.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ue.copy(L))}function Ae(L){ie.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ie.copy(L))}function Ze(L,te){let W=c.get(te);W===void 0&&(W=new WeakMap,c.set(te,W));let re=W.get(L);re===void 0&&(re=i.getUniformBlockIndex(te,L.name),W.set(L,re))}function Ve(L,te){let re=c.get(te).get(L);l.get(te)!==re&&(i.uniformBlockBinding(te,re,L.__bindingPointIndex),l.set(te,re))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ue=null,ge={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,x=null,y=null,E=null,b=null,S=new we(0,0,0),T=0,w=!1,M=null,P=null,O=null,k=null,z=null,Ue.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:A,disable:F,bindFramebuffer:H,drawBuffers:G,useProgram:Z,setBlending:D,setMaterial:ce,setFlipSided:ne,setCullFace:be,setLineWidth:xe,setPolygonOffset:He,setScissorTest:Ce,activeTexture:B,bindTexture:C,unbindTexture:ee,compressedTexImage2D:he,compressedTexImage3D:ve,texImage2D:se,texImage3D:Me,updateUBOMapping:Ze,uniformBlockBinding:Ve,texStorage2D:ke,texStorage3D:K,texSubImage2D:fe,texSubImage3D:Oe,compressedTexSubImage2D:me,compressedTexSubImage3D:Ee,scissor:Ie,viewport:Ae,reset:ht}}function xd(i,e,t,n){let s=hx(n);switch(t){case Jd:return i*e;case ef:return i*e;case tf:return i*e*2;case xh:return i*e/s.components*s.byteLength;case vh:return i*e/s.components*s.byteLength;case nf:return i*e*2/s.components*s.byteLength;case Eh:return i*e*2/s.components*s.byteLength;case Qd:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case Mh:return i*e*4/s.components*s.byteLength;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ia:case Mc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sf:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hx(i){switch(i){case Mi:case Zd:return{byteLength:1,components:1};case Yr:case Kd:case Rn:return{byteLength:2,components:1};case yh:case _h:return{byteLength:2,components:4};case ds:case gh:case jn:return{byteLength:4,components:1};case jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ux(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,C){return f?new OffscreenCanvas(B,C):qr("canvas")}function _(B,C,ee){let he=1,ve=Ce(B);if((ve.width>ee||ve.height>ee)&&(he=ee/Math.max(ve.width,ve.height)),he<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let fe=Math.floor(he*ve.width),Oe=Math.floor(he*ve.height);u===void 0&&(u=g(fe,Oe));let me=C?g(fe,Oe):u;return me.width=fe,me.height=Oe,me.getContext("2d").drawImage(B,0,0,fe,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+fe+"x"+Oe+")."),me}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){i.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(B,C,ee,he,ve=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let fe=C;if(C===i.RED&&(ee===i.FLOAT&&(fe=i.R32F),ee===i.HALF_FLOAT&&(fe=i.R16F),ee===i.UNSIGNED_BYTE&&(fe=i.R8)),C===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(fe=i.R8UI),ee===i.UNSIGNED_SHORT&&(fe=i.R16UI),ee===i.UNSIGNED_INT&&(fe=i.R32UI),ee===i.BYTE&&(fe=i.R8I),ee===i.SHORT&&(fe=i.R16I),ee===i.INT&&(fe=i.R32I)),C===i.RG&&(ee===i.FLOAT&&(fe=i.RG32F),ee===i.HALF_FLOAT&&(fe=i.RG16F),ee===i.UNSIGNED_BYTE&&(fe=i.RG8)),C===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(fe=i.RG8UI),ee===i.UNSIGNED_SHORT&&(fe=i.RG16UI),ee===i.UNSIGNED_INT&&(fe=i.RG32UI),ee===i.BYTE&&(fe=i.RG8I),ee===i.SHORT&&(fe=i.RG16I),ee===i.INT&&(fe=i.RG32I)),C===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),ee===i.UNSIGNED_INT&&(fe=i.RGB32UI),ee===i.BYTE&&(fe=i.RGB8I),ee===i.SHORT&&(fe=i.RGB16I),ee===i.INT&&(fe=i.RGB32I)),C===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),ee===i.UNSIGNED_INT&&(fe=i.RGBA32UI),ee===i.BYTE&&(fe=i.RGBA8I),ee===i.SHORT&&(fe=i.RGBA16I),ee===i.INT&&(fe=i.RGBA32I)),C===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),C===i.RGBA){let Oe=ve?Ga:ct.getTransfer(he);ee===i.FLOAT&&(fe=i.RGBA32F),ee===i.HALF_FLOAT&&(fe=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(fe=Oe===Et?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function y(B,C){let ee;return B?C===null||C===ds||C===tr?ee=i.DEPTH24_STENCIL8:C===jn?ee=i.DEPTH32F_STENCIL8:C===Yr&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ds||C===tr?ee=i.DEPTH_COMPONENT24:C===jn?ee=i.DEPTH_COMPONENT32F:C===Yr&&(ee=i.DEPTH_COMPONENT16),ee}function E(B,C){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==cn&&B.minFilter!==tn?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function b(B){let C=B.target;C.removeEventListener("dispose",b),T(C),C.isVideoTexture&&h.delete(C)}function S(B){let C=B.target;C.removeEventListener("dispose",S),M(C)}function T(B){let C=n.get(B);if(C.__webglInit===void 0)return;let ee=B.source,he=d.get(ee);if(he){let ve=he[C.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&w(B),Object.keys(he).length===0&&d.delete(ee)}n.remove(B)}function w(B){let C=n.get(B);i.deleteTexture(C.__webglTexture);let ee=B.source,he=d.get(ee);delete he[C.__cacheKey],o.memory.textures--}function M(B){let C=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(C.__webglFramebuffer[he]))for(let ve=0;ve<C.__webglFramebuffer[he].length;ve++)i.deleteFramebuffer(C.__webglFramebuffer[he][ve]);else i.deleteFramebuffer(C.__webglFramebuffer[he]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[he])}else{if(Array.isArray(C.__webglFramebuffer))for(let he=0;he<C.__webglFramebuffer.length;he++)i.deleteFramebuffer(C.__webglFramebuffer[he]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let he=0;he<C.__webglColorRenderbuffer.length;he++)C.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[he]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ee=B.textures;for(let he=0,ve=ee.length;he<ve;he++){let fe=n.get(ee[he]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(ee[he])}n.remove(B)}let P=0;function O(){P=0}function k(){let B=P;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),P+=1,B}function z(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function Y(B,C){let ee=n.get(B);if(B.isVideoTexture&&xe(B),B.isRenderTargetTexture===!1&&B.version>0&&ee.__version!==B.version){let he=B.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(ee,B,C);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+C)}function q(B,C){let ee=n.get(B);if(B.version>0&&ee.__version!==B.version){ie(ee,B,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+C)}function le(B,C){let ee=n.get(B);if(B.version>0&&ee.__version!==B.version){ie(ee,B,C);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+C)}function Q(B,C){let ee=n.get(B);if(B.version>0&&ee.__version!==B.version){_e(ee,B,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+C)}let ue={[oi]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},ge={[cn]:i.NEAREST,[mh]:i.NEAREST_MIPMAP_NEAREST,[Ws]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},de={[e0]:i.NEVER,[o0]:i.ALWAYS,[t0]:i.LESS,[af]:i.LEQUAL,[n0]:i.EQUAL,[r0]:i.GEQUAL,[i0]:i.GREATER,[s0]:i.NOTEQUAL};function $(B,C){if(C.type===jn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===tn||C.magFilter===Or||C.magFilter===Ws||C.magFilter===ii||C.minFilter===tn||C.minFilter===Or||C.minFilter===Ws||C.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,ue[C.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,ue[C.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,ue[C.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ge[C.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ge[C.minFilter]),C.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,de[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===cn||C.minFilter!==Ws&&C.minFilter!==ii||C.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ue(B,C){let ee=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",b));let he=C.source,ve=d.get(he);ve===void 0&&(ve={},d.set(he,ve));let fe=z(C);if(fe!==B.__cacheKey){ve[fe]===void 0&&(ve[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ve[fe].usedTimes++;let Oe=ve[B.__cacheKey];Oe!==void 0&&(ve[B.__cacheKey].usedTimes--,Oe.usedTimes===0&&w(C)),B.__cacheKey=fe,B.__webglTexture=ve[fe].texture}return ee}function ie(B,C,ee){let he=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(he=i.TEXTURE_3D);let ve=Ue(B,C),fe=C.source;t.bindTexture(he,B.__webglTexture,i.TEXTURE0+ee);let Oe=n.get(fe);if(fe.version!==Oe.__version||ve===!0){t.activeTexture(i.TEXTURE0+ee);let me=ct.getPrimaries(ct.workingColorSpace),Ee=C.colorSpace===ki?null:ct.getPrimaries(C.colorSpace),ke=C.colorSpace===ki||me===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let K=_(C.image,!1,s.maxTextureSize);K=He(C,K);let se=r.convert(C.format,C.colorSpace),Me=r.convert(C.type),Ie=x(C.internalFormat,se,Me,C.colorSpace,C.isVideoTexture);$(he,C);let Ae,Ze=C.mipmaps,Ve=C.isVideoTexture!==!0,ht=Oe.__version===void 0||ve===!0,L=fe.dataReady,te=E(C,K);if(C.isDepthTexture)Ie=y(C.format===nr,C.type),ht&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,Ie,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,Ie,K.width,K.height,0,se,Me,null));else if(C.isDataTexture)if(Ze.length>0){Ve&&ht&&t.texStorage2D(i.TEXTURE_2D,te,Ie,Ze[0].width,Ze[0].height);for(let W=0,re=Ze.length;W<re;W++)Ae=Ze[W],Ve?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Ae.width,Ae.height,se,Me,Ae.data):t.texImage2D(i.TEXTURE_2D,W,Ie,Ae.width,Ae.height,0,se,Me,Ae.data);C.generateMipmaps=!1}else Ve?(ht&&t.texStorage2D(i.TEXTURE_2D,te,Ie,K.width,K.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,K.width,K.height,se,Me,K.data)):t.texImage2D(i.TEXTURE_2D,0,Ie,K.width,K.height,0,se,Me,K.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ve&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,Ie,Ze[0].width,Ze[0].height,K.depth);for(let W=0,re=Ze.length;W<re;W++)if(Ae=Ze[W],C.format!==Dn)if(se!==null)if(Ve){if(L)if(C.layerUpdates.size>0){let Te=xd(Ae.width,Ae.height,C.format,C.type);for(let Re of C.layerUpdates){let ze=Ae.data.subarray(Re*Te/Ae.data.BYTES_PER_ELEMENT,(Re+1)*Te/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,Re,Ae.width,Ae.height,1,se,ze)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Ae.width,Ae.height,K.depth,se,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ie,Ae.width,Ae.height,K.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Ae.width,Ae.height,K.depth,se,Me,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Ie,Ae.width,Ae.height,K.depth,0,se,Me,Ae.data)}else{Ve&&ht&&t.texStorage2D(i.TEXTURE_2D,te,Ie,Ze[0].width,Ze[0].height);for(let W=0,re=Ze.length;W<re;W++)Ae=Ze[W],C.format!==Dn?se!==null?Ve?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Ae.width,Ae.height,se,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Ie,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Ae.width,Ae.height,se,Me,Ae.data):t.texImage2D(i.TEXTURE_2D,W,Ie,Ae.width,Ae.height,0,se,Me,Ae.data)}else if(C.isDataArrayTexture)if(Ve){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,Ie,K.width,K.height,K.depth),L)if(C.layerUpdates.size>0){let W=xd(K.width,K.height,C.format,C.type);for(let re of C.layerUpdates){let Te=K.data.subarray(re*W/K.data.BYTES_PER_ELEMENT,(re+1)*W/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,K.width,K.height,1,se,Me,Te)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,se,Me,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,K.width,K.height,K.depth,0,se,Me,K.data);else if(C.isData3DTexture)Ve?(ht&&t.texStorage3D(i.TEXTURE_3D,te,Ie,K.width,K.height,K.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,se,Me,K.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,K.width,K.height,K.depth,0,se,Me,K.data);else if(C.isFramebufferTexture){if(ht)if(Ve)t.texStorage2D(i.TEXTURE_2D,te,Ie,K.width,K.height);else{let W=K.width,re=K.height;for(let Te=0;Te<te;Te++)t.texImage2D(i.TEXTURE_2D,Te,Ie,W,re,0,se,Me,null),W>>=1,re>>=1}}else if(Ze.length>0){if(Ve&&ht){let W=Ce(Ze[0]);t.texStorage2D(i.TEXTURE_2D,te,Ie,W.width,W.height)}for(let W=0,re=Ze.length;W<re;W++)Ae=Ze[W],Ve?L&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,se,Me,Ae):t.texImage2D(i.TEXTURE_2D,W,Ie,se,Me,Ae);C.generateMipmaps=!1}else if(Ve){if(ht){let W=Ce(K);t.texStorage2D(i.TEXTURE_2D,te,Ie,W.width,W.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,Me,K)}else t.texImage2D(i.TEXTURE_2D,0,Ie,se,Me,K);m(C)&&p(he),Oe.__version=fe.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function _e(B,C,ee){if(C.image.length!==6)return;let he=Ue(B,C),ve=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+ee);let fe=n.get(ve);if(ve.version!==fe.__version||he===!0){t.activeTexture(i.TEXTURE0+ee);let Oe=ct.getPrimaries(ct.workingColorSpace),me=C.colorSpace===ki?null:ct.getPrimaries(C.colorSpace),Ee=C.colorSpace===ki||Oe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ke=C.isCompressedTexture||C.image[0].isCompressedTexture,K=C.image[0]&&C.image[0].isDataTexture,se=[];for(let re=0;re<6;re++)!ke&&!K?se[re]=_(C.image[re],!0,s.maxCubemapSize):se[re]=K?C.image[re].image:C.image[re],se[re]=He(C,se[re]);let Me=se[0],Ie=r.convert(C.format,C.colorSpace),Ae=r.convert(C.type),Ze=x(C.internalFormat,Ie,Ae,C.colorSpace),Ve=C.isVideoTexture!==!0,ht=fe.__version===void 0||he===!0,L=ve.dataReady,te=E(C,Me);$(i.TEXTURE_CUBE_MAP,C);let W;if(ke){Ve&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ze,Me.width,Me.height);for(let re=0;re<6;re++){W=se[re].mipmaps;for(let Te=0;Te<W.length;Te++){let Re=W[Te];C.format!==Dn?Ie!==null?Ve?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,0,0,Re.width,Re.height,Ie,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,Ze,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,0,0,Re.width,Re.height,Ie,Ae,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,Ze,Re.width,Re.height,0,Ie,Ae,Re.data)}}}else{if(W=C.mipmaps,Ve&&ht){W.length>0&&te++;let re=Ce(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ze,re.width,re.height)}for(let re=0;re<6;re++)if(K){Ve?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,se[re].width,se[re].height,Ie,Ae,se[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,se[re].width,se[re].height,0,Ie,Ae,se[re].data);for(let Te=0;Te<W.length;Te++){let ze=W[Te].image[re].image;Ve?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,0,0,ze.width,ze.height,Ie,Ae,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,Ze,ze.width,ze.height,0,Ie,Ae,ze.data)}}else{Ve?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ie,Ae,se[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,Ie,Ae,se[re]);for(let Te=0;Te<W.length;Te++){let Re=W[Te];Ve?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,0,0,Ie,Ae,Re.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,Ze,Ie,Ae,Re.image[re])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),fe.__version=ve.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function I(B,C,ee,he,ve,fe){let Oe=r.convert(ee.format,ee.colorSpace),me=r.convert(ee.type),Ee=x(ee.internalFormat,Oe,me,ee.colorSpace),ke=n.get(C),K=n.get(ee);if(K.__renderTarget=C,!ke.__hasExternalTextures){let se=Math.max(1,C.width>>fe),Me=Math.max(1,C.height>>fe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,fe,Ee,se,Me,C.depth,0,Oe,me,null):t.texImage2D(ve,fe,Ee,se,Me,0,Oe,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),be(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ve,K.__webglTexture,0,ne(C)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ve,K.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function A(B,C,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,B),C.depthBuffer){let he=C.depthTexture,ve=he&&he.isDepthTexture?he.type:null,fe=y(C.stencilBuffer,ve),Oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=ne(C);be(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,fe,C.width,C.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,fe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,fe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,B)}else{let he=C.textures;for(let ve=0;ve<he.length;ve++){let fe=he[ve],Oe=r.convert(fe.format,fe.colorSpace),me=r.convert(fe.type),Ee=x(fe.internalFormat,Oe,me,fe.colorSpace),ke=ne(C);ee&&be(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ee,C.width,C.height):be(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Ee,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function F(B,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=n.get(C.depthTexture);he.__renderTarget=C,(!he.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),Y(C.depthTexture,0);let ve=he.__webglTexture,fe=ne(C);if(C.depthTexture.format===$s)be(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0);else if(C.depthTexture.format===nr)be(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function H(B){let C=n.get(B),ee=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let he=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),he){let ve=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,he.removeEventListener("dispose",ve)};he.addEventListener("dispose",ve),C.__depthDisposeCallback=ve}C.__boundDepthTexture=he}if(B.depthTexture&&!C.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");F(C.__webglFramebuffer,B)}else if(ee){C.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[he]),C.__webglDepthbuffer[he]===void 0)C.__webglDepthbuffer[he]=i.createRenderbuffer(),A(C.__webglDepthbuffer[he],B,!1);else{let ve=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=C.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),A(C.__webglDepthbuffer,B,!1);else{let he=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function G(B,C,ee){let he=n.get(B);C!==void 0&&I(he.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&H(B)}function Z(B){let C=B.texture,ee=n.get(B),he=n.get(C);B.addEventListener("dispose",S);let ve=B.textures,fe=B.isWebGLCubeRenderTarget===!0,Oe=ve.length>1;if(Oe||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=C.version,o.memory.textures++),fe){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let Ee=0;Ee<C.mipmaps.length;Ee++)ee.__webglFramebuffer[me][Ee]=i.createFramebuffer()}else ee.__webglFramebuffer[me]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)ee.__webglFramebuffer[me]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let me=0,Ee=ve.length;me<Ee;me++){let ke=n.get(ve[me]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&be(B)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<ve.length;me++){let Ee=ve[me];ee.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);let ke=r.convert(Ee.format,Ee.colorSpace),K=r.convert(Ee.type),se=x(Ee.internalFormat,ke,K,Ee.colorSpace,B.isXRRenderTarget===!0),Me=ne(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,se,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),A(ee.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),$(i.TEXTURE_CUBE_MAP,C);for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)I(ee.__webglFramebuffer[me][Ee],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee);else I(ee.__webglFramebuffer[me],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let me=0,Ee=ve.length;me<Ee;me++){let ke=ve[me],K=n.get(ke);t.bindTexture(i.TEXTURE_2D,K.__webglTexture),$(i.TEXTURE_2D,ke),I(ee.__webglFramebuffer,B,ke,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),m(ke)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(me=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,he.__webglTexture),$(me,C),C.mipmaps&&C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)I(ee.__webglFramebuffer[Ee],B,C,i.COLOR_ATTACHMENT0,me,Ee);else I(ee.__webglFramebuffer,B,C,i.COLOR_ATTACHMENT0,me,0);m(C)&&p(me),t.unbindTexture()}B.depthBuffer&&H(B)}function V(B){let C=B.textures;for(let ee=0,he=C.length;ee<he;ee++){let ve=C[ee];if(m(ve)){let fe=v(B),Oe=n.get(ve).__webglTexture;t.bindTexture(fe,Oe),p(fe),t.unbindTexture()}}}let X=[],D=[];function ce(B){if(B.samples>0){if(be(B)===!1){let C=B.textures,ee=B.width,he=B.height,ve=i.COLOR_BUFFER_BIT,fe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(B),me=C.length>1;if(me)for(let Ee=0;Ee<C.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ee=0;Ee<C.length;Ee++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ee]);let ke=n.get(C[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,ee,he,0,0,ee,he,ve,i.NEAREST),l===!0&&(X.length=0,D.length=0,X.push(i.COLOR_ATTACHMENT0+Ee),B.depthBuffer&&B.resolveDepthBuffer===!1&&(X.push(fe),D.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ee=0;Ee<C.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ee]);let ke=n.get(C[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let C=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ne(B){return Math.min(s.maxSamples,B.samples)}function be(B){let C=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function xe(B){let C=o.render.frame;h.get(B)!==C&&(h.set(B,C),B.update())}function He(B,C){let ee=B.colorSpace,he=B.format,ve=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ee!==hn&&ee!==ki&&(ct.getTransfer(ee)===Et?(he!==Dn||ve!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),C}function Ce(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=le,this.setTextureCube=Q,this.rebindTextures=G,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=I,this.useMultisampledRTT=be}function dx(i,e){function t(n,s=ki){let r,o=ct.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===yh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zd)return i.BYTE;if(n===Kd)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Jd)return i.ALPHA;if(n===Qd)return i.RGB;if(n===Dn)return i.RGBA;if(n===ef)return i.LUMINANCE;if(n===tf)return i.LUMINANCE_ALPHA;if(n===$s)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===vh)return i.RED_INTEGER;if(n===nf)return i.RG;if(n===Eh)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===Qo||n===ea||n===ta||n===na)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===yc||n===_c||n===xc||n===vc||n===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===Mc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ia)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sf||n===wc||n===Sc||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Se=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},fx={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Jt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new R(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Gc,m=t.getContextAttributes(),p=null,v=null,x=[],y=[],E=new ye,b=null,S=new Yt;S.viewport=new gt;let T=new Yt;T.viewport=new gt;let w=[S,T],M=new zc,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let _e=x[ie];return _e===void 0&&(_e=new zr,x[ie]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ie){let _e=x[ie];return _e===void 0&&(_e=new zr,x[ie]=_e),_e.getGripSpace()},this.getHand=function(ie){let _e=x[ie];return _e===void 0&&(_e=new zr,x[ie]=_e),_e.getHandSpace()};function k(ie){let _e=y.indexOf(ie.inputSource);if(_e===-1)return;let I=x[_e];I!==void 0&&(I.update(ie.inputSource,ie.frame,c||o),I.dispatchEvent({type:ie.type,data:ie.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let ie=0;ie<x.length;ie++){let _e=y[ie];_e!==null&&(y[ie]=null,x[ie].disconnect(_e))}P=null,O=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,v=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let _e={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new nn(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let _e=null,I=null,A=null;m.depth&&(A=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=m.stencil?nr:$s,I=m.stencil?tr:ds);let F={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(F),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new nn(d.textureWidth,d.textureHeight,{format:Dn,type:Mi,depthTexture:new ua(d.textureWidth,d.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(ie){for(let _e=0;_e<ie.removed.length;_e++){let I=ie.removed[_e],A=y.indexOf(I);A>=0&&(y[A]=null,x[A].disconnect(I))}for(let _e=0;_e<ie.added.length;_e++){let I=ie.added[_e],A=y.indexOf(I);if(A===-1){for(let H=0;H<x.length;H++)if(H>=y.length){y.push(I),A=H;break}else if(y[H]===null){y[H]=I,A=H;break}if(A===-1)break}let F=x[A];F&&F.connect(I)}}let q=new U,le=new U;function Q(ie,_e,I){q.setFromMatrixPosition(_e.matrixWorld),le.setFromMatrixPosition(I.matrixWorld);let A=q.distanceTo(le),F=_e.projectionMatrix.elements,H=I.projectionMatrix.elements,G=F[14]/(F[10]-1),Z=F[14]/(F[10]+1),V=(F[9]+1)/F[5],X=(F[9]-1)/F[5],D=(F[8]-1)/F[0],ce=(H[8]+1)/H[0],ne=G*D,be=G*ce,xe=A/(-D+ce),He=xe*-D;if(_e.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(He),ie.translateZ(xe),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),F[10]===-1)ie.projectionMatrix.copy(_e.projectionMatrix),ie.projectionMatrixInverse.copy(_e.projectionMatrixInverse);else{let Ce=G+xe,B=Z+xe,C=ne-He,ee=be+(A-He),he=V*Z/B*Ce,ve=X*Z/B*Ce;ie.projectionMatrix.makePerspective(C,ee,he,ve,Ce,B),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function ue(ie,_e){_e===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(_e.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let _e=ie.near,I=ie.far;_.texture!==null&&(_.depthNear>0&&(_e=_.depthNear),_.depthFar>0&&(I=_.depthFar)),M.near=T.near=S.near=_e,M.far=T.far=S.far=I,(P!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,O=M.far),S.layers.mask=ie.layers.mask|2,T.layers.mask=ie.layers.mask|4,M.layers.mask=S.layers.mask|T.layers.mask;let A=ie.parent,F=M.cameras;ue(M,A);for(let H=0;H<F.length;H++)ue(F[H],A);F.length===2?Q(M,S,T):M.projectionMatrix.copy(S.projectionMatrix),ge(ie,M,A)};function ge(ie,_e,I){I===null?ie.matrix.copy(_e.matrixWorld):(ie.matrix.copy(I.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(_e.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(_e.projectionMatrix),ie.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=rr*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let de=null;function $(ie,_e){if(h=_e.getViewerPose(c||o),g=_e,h!==null){let I=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let A=!1;I.length!==M.cameras.length&&(M.cameras.length=0,A=!0);for(let H=0;H<I.length;H++){let G=I[H],Z=null;if(f!==null)Z=f.getViewport(G);else{let X=u.getViewSubImage(d,G);Z=X.viewport,H===0&&(e.setRenderTargetTextures(v,X.colorTexture,d.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(v))}let V=w[H];V===void 0&&(V=new Yt,V.layers.enable(H),V.viewport=new gt,w[H]=V),V.matrix.fromArray(G.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(G.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(Z.x,Z.y,Z.width,Z.height),H===0&&(M.matrix.copy(V.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),A===!0&&M.cameras.push(V)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")){let H=u.getDepthInformation(I[0]);H&&H.isValid&&H.texture&&_.init(e,H,s.renderState)}}for(let I=0;I<x.length;I++){let A=y[I],F=x[I];A!==null&&F!==void 0&&F.update(A,_e,c||o)}de&&de(ie,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),g=null}let Ue=new uf;Ue.setAnimationLoop($),this.setAnimationLoop=function(ie){de=ie},this.dispose=function(){}}},ls=new ai,gx=new Je;function yx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,ls.copy(y),ls.x*=-1,ls.y*=-1,ls.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(ls)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _x(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){let y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(v,E);let b=e.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function h(v){let x=u();v.__bindingPointIndex=x;let y=i.createBuffer(),E=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,S=y.length;b<S;b++){let T=Array.isArray(y[b])?y[b]:[y[b]];for(let w=0,M=T.length;w<M;w++){let P=T[w];if(f(P,b,w,E)===!0){let O=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],z=0;for(let Y=0;Y<k.length;Y++){let q=k[Y],le=_(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,O+z,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,z),z+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,x,y,E){let b=v.value,S=x+"_"+y;if(E[S]===void 0)return typeof b=="number"||typeof b=="boolean"?E[S]=b:E[S]=b.clone(),!0;{let T=E[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[S]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(v){let x=v.uniforms,y=0,E=16;for(let S=0,T=x.length;S<T;S++){let w=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,P=w.length;M<P;M++){let O=w[M],k=Array.isArray(O.value)?O.value:[O.value];for(let z=0,Y=k.length;z<Y;z++){let q=k[z],le=_(q),Q=y%E,ue=Q%le.boundary,ge=Q+ue;y+=ue,ge!==0&&E-ge<le.storage&&(y+=E-ge),O.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=le.storage}}}let b=y%E;return b>0&&(y+=E-b),v.__size=y,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var da=class{constructor(e={}){let{canvas:t=b0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=Gi,this.toneMappingExposure=1;let y=this,E=!1,b=0,S=0,T=null,w=-1,M=null,P=new gt,O=new gt,k=null,z=new we(0),Y=0,q=t.width,le=t.height,Q=1,ue=null,ge=null,de=new gt(0,0,q,le),$=new gt(0,0,q,le),Ue=!1,ie=new Zr,_e=!1,I=!1,A=new Je,F=new Je,H=new U,G=new gt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function X(){return T===null?Q:1}let D=n;function ce(N,j){return t.getContext(N,j)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ch}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Re,!1),D===null){let j="webgl2";if(D=ce(j,N),D===null)throw ce(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ne,be,xe,He,Ce,B,C,ee,he,ve,fe,Oe,me,Ee,ke,K,se,Me,Ie,Ae,Ze,Ve,ht,L;function te(){ne=new Ny(D),ne.init(),Ve=new dx(D,ne),be=new Ay(D,ne,e,Ve),xe=new cx(D,ne),be.reverseDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),He=new By(D),Ce=new K_,B=new ux(D,ne,xe,Ce,be,Ve,He),C=new Py(y),ee=new Dy(y),he=new W0(D),ht=new Ty(D,he),ve=new Uy(D,he,He,ht),fe=new Oy(D,ve,he,He),Ie=new Fy(D,be,B),K=new Cy(Ce),Oe=new Z_(y,C,ee,ne,be,ht,K),me=new yx(y,Ce),Ee=new J_,ke=new sx(ne),Me=new Sy(y,C,ee,xe,fe,f,l),se=new ax(y,fe,be),L=new _x(D,He,be,xe),Ae=new Ry(D,ne,He),Ze=new Hy(D,ne,He),He.programs=Oe.programs,y.capabilities=be,y.extensions=ne,y.properties=Ce,y.renderLists=Ee,y.shadowMap=se,y.state=xe,y.info=He}te();let W=new Vc(y,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let N=ne.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ne.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(N){N!==void 0&&(Q=N,this.setSize(q,le,!1))},this.getSize=function(N){return N.set(q,le)},this.setSize=function(N,j,oe=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=N,le=j,t.width=Math.floor(N*Q),t.height=Math.floor(j*Q),oe===!0&&(t.style.width=N+"px",t.style.height=j+"px"),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(q*Q,le*Q).floor()},this.setDrawingBufferSize=function(N,j,oe){q=N,le=j,Q=oe,t.width=Math.floor(N*oe),t.height=Math.floor(j*oe),this.setViewport(0,0,N,j)},this.getCurrentViewport=function(N){return N.copy(P)},this.getViewport=function(N){return N.copy(de)},this.setViewport=function(N,j,oe,ae){N.isVector4?de.set(N.x,N.y,N.z,N.w):de.set(N,j,oe,ae),xe.viewport(P.copy(de).multiplyScalar(Q).round())},this.getScissor=function(N){return N.copy($)},this.setScissor=function(N,j,oe,ae){N.isVector4?$.set(N.x,N.y,N.z,N.w):$.set(N,j,oe,ae),xe.scissor(O.copy($).multiplyScalar(Q).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(N){xe.setScissorTest(Ue=N)},this.setOpaqueSort=function(N){ue=N},this.setTransparentSort=function(N){ge=N},this.getClearColor=function(N){return N.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(N=!0,j=!0,oe=!0){let ae=0;if(N){let J=!1;if(T!==null){let Pe=T.texture.format;J=Pe===Mh||Pe===Eh||Pe===vh}if(J){let Pe=T.texture.type,Be=Pe===Mi||Pe===ds||Pe===Yr||Pe===tr||Pe===yh||Pe===_h,We=Me.getClearColor(),Xe=Me.getClearAlpha(),et=We.r,nt=We.g,Ye=We.b;Be?(g[0]=et,g[1]=nt,g[2]=Ye,g[3]=Xe,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=et,_[1]=nt,_[2]=Ye,_[3]=Xe,D.clearBufferiv(D.COLOR,0,_))}else ae|=D.COLOR_BUFFER_BIT}j&&(ae|=D.DEPTH_BUFFER_BIT),oe&&(ae|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ee.dispose(),ke.dispose(),Ce.dispose(),C.dispose(),ee.dispose(),fe.dispose(),ht.dispose(),L.dispose(),Oe.dispose(),W.dispose(),W.removeEventListener("sessionstart",ci),W.removeEventListener("sessionend",Ii),Pn.stop()};function re(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let N=He.autoReset,j=se.enabled,oe=se.autoUpdate,ae=se.needsUpdate,J=se.type;te(),He.autoReset=N,se.enabled=j,se.autoUpdate=oe,se.needsUpdate=ae,se.type=J}function Re(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ze(N){let j=N.target;j.removeEventListener("dispose",ze),ft(j)}function ft(N){Ft(N),Ce.remove(N)}function Ft(N){let j=Ce.get(N).programs;j!==void 0&&(j.forEach(function(oe){Oe.releaseProgram(oe)}),N.isShaderMaterial&&Oe.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,oe,ae,J,Pe){j===null&&(j=Z);let Be=J.isMesh&&J.matrixWorld.determinant()<0,We=go(N,j,oe,ae,J);xe.setMaterial(ae,Be);let Xe=oe.index,et=1;if(ae.wireframe===!0){if(Xe=ve.getWireframeAttribute(oe),Xe===void 0)return;et=2}let nt=oe.drawRange,Ye=oe.attributes.position,pt=nt.start*et,Pt=(nt.start+nt.count)*et;Pe!==null&&(pt=Math.max(pt,Pe.start*et),Pt=Math.min(Pt,(Pe.start+Pe.count)*et)),Xe!==null?(pt=Math.max(pt,0),Pt=Math.min(Pt,Xe.count)):Ye!=null&&(pt=Math.max(pt,0),Pt=Math.min(Pt,Ye.count));let Dt=Pt-pt;if(Dt<0||Dt===1/0)return;ht.setup(J,ae,We,oe,Xe);let mn,xt=Ae;if(Xe!==null&&(mn=he.get(Xe),xt=Ze,xt.setIndex(mn)),J.isMesh)ae.wireframe===!0?(xe.setLineWidth(ae.wireframeLinewidth*X()),xt.setMode(D.LINES)):xt.setMode(D.TRIANGLES);else if(J.isLine){let $e=ae.linewidth;$e===void 0&&($e=1),xe.setLineWidth($e*X()),J.isLineSegments?xt.setMode(D.LINES):J.isLineLoop?xt.setMode(D.LINE_LOOP):xt.setMode(D.LINE_STRIP)}else J.isPoints?xt.setMode(D.POINTS):J.isSprite&&xt.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)xt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))xt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let $e=J._multiDrawStarts,hi=J._multiDrawCounts,vt=J._multiDrawCount,Xn=Xe?he.get(Xe).bytesPerElement:1,ws=Ce.get(ae).currentProgram.getUniforms();for(let vn=0;vn<vt;vn++)ws.setValue(D,"_gl_DrawID",vn),xt.render($e[vn]/Xn,hi[vn])}else if(J.isInstancedMesh)xt.renderInstances(pt,Dt,J.count);else if(oe.isInstancedBufferGeometry){let $e=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,hi=Math.min(oe.instanceCount,$e);xt.renderInstances(pt,Dt,hi)}else xt.render(pt,Dt)};function lt(N,j,oe){N.transparent===!0&&N.side===Rt&&N.forceSinglePass===!1?(N.side=jt,N.needsUpdate=!0,Gt(N,j,oe),N.side=ri,N.needsUpdate=!0,Gt(N,j,oe),N.side=Rt):Gt(N,j,oe)}this.compile=function(N,j,oe=null){oe===null&&(oe=N),p=ke.get(oe),p.init(j),x.push(p),oe.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),N!==oe&&N.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ae=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Pe=J.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){let We=Pe[Be];lt(We,oe,J),ae.add(We)}else lt(Pe,oe,J),ae.add(Pe)}),x.pop(),p=null,ae},this.compileAsync=function(N,j,oe=null){let ae=this.compile(N,j,oe);return new Promise(J=>{function Pe(){if(ae.forEach(function(Be){Ce.get(Be).currentProgram.isReady()&&ae.delete(Be)}),ae.size===0){J(N);return}setTimeout(Pe,10)}ne.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let rn=null;function on(N){rn&&rn(N)}function ci(){Pn.stop()}function Ii(){Pn.start()}let Pn=new uf;Pn.setAnimationLoop(on),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(N){rn=N,W.setAnimationLoop(N),N===null?Pn.stop():Pn.start()},W.addEventListener("sessionstart",ci),W.addEventListener("sessionend",Ii),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(j),j=W.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,j,T),p=ke.get(N,x.length),p.init(j),x.push(p),F.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ie.setFromProjectionMatrix(F),I=this.localClippingEnabled,_e=K.init(this.clippingPlanes,I),m=Ee.get(N,v.length),m.init(),v.push(m),W.enabled===!0&&W.isPresenting===!0){let Pe=y.xr.getDepthSensingMesh();Pe!==null&&Le(Pe,j,-1/0,y.sortObjects)}Le(N,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ue,ge),V=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,V&&Me.addToRenderList(m,N),this.info.render.frame++,_e===!0&&K.beginShadows();let oe=p.state.shadowsArray;se.render(oe,N,j),_e===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,J=m.transmissive;if(p.setupLights(),j.isArrayCamera){let Pe=j.cameras;if(J.length>0)for(let Be=0,We=Pe.length;Be<We;Be++){let Xe=Pe[Be];Ge(ae,J,N,Xe)}V&&Me.render(N);for(let Be=0,We=Pe.length;Be<We;Be++){let Xe=Pe[Be];Tt(m,N,Xe,Xe.viewport)}}else J.length>0&&Ge(ae,J,N,j),V&&Me.render(N),Tt(m,N,j);T!==null&&(B.updateMultisampleRenderTarget(T),B.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(y,N,j),ht.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],_e===!0&&K.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Le(N,j,oe,ae){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)oe=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ie.intersectsSprite(N)){ae&&G.setFromMatrixPosition(N.matrixWorld).applyMatrix4(F);let Be=fe.update(N),We=N.material;We.visible&&m.push(N,Be,We,oe,G.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ie.intersectsObject(N))){let Be=fe.update(N),We=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),G.copy(N.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),G.copy(Be.boundingSphere.center)),G.applyMatrix4(N.matrixWorld).applyMatrix4(F)),Array.isArray(We)){let Xe=Be.groups;for(let et=0,nt=Xe.length;et<nt;et++){let Ye=Xe[et],pt=We[Ye.materialIndex];pt&&pt.visible&&m.push(N,Be,pt,oe,G.z,Ye)}}else We.visible&&m.push(N,Be,We,oe,G.z,null)}}let Pe=N.children;for(let Be=0,We=Pe.length;Be<We;Be++)Le(Pe[Be],j,oe,ae)}function Tt(N,j,oe,ae){let J=N.opaque,Pe=N.transmissive,Be=N.transparent;p.setupLightsView(oe),_e===!0&&K.setGlobalState(y.clippingPlanes,oe),ae&&xe.viewport(P.copy(ae)),J.length>0&&tt(J,j,oe),Pe.length>0&&tt(Pe,j,oe),Be.length>0&&tt(Be,j,oe),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ge(N,j,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new nn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Rn:Mi,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let Pe=p.state.transmissionRenderTarget[ae.id],Be=ae.viewport||P;Pe.setSize(Be.z,Be.w);let We=y.getRenderTarget();y.setRenderTarget(Pe),y.getClearColor(z),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),V&&Me.render(oe);let Xe=y.toneMapping;y.toneMapping=Gi;let et=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),_e===!0&&K.setGlobalState(y.clippingPlanes,ae),tt(N,oe,ae),B.updateMultisampleRenderTarget(Pe),B.updateRenderTargetMipmap(Pe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Ye=0,pt=j.length;Ye<pt;Ye++){let Pt=j[Ye],Dt=Pt.object,mn=Pt.geometry,xt=Pt.material,$e=Pt.group;if(xt.side===Rt&&Dt.layers.test(ae.layers)){let hi=xt.side;xt.side=jt,xt.needsUpdate=!0,bt(Dt,oe,ae,mn,xt,$e),xt.side=hi,xt.needsUpdate=!0,nt=!0}}nt===!0&&(B.updateMultisampleRenderTarget(Pe),B.updateRenderTargetMipmap(Pe))}y.setRenderTarget(We),y.setClearColor(z,Y),et!==void 0&&(ae.viewport=et),y.toneMapping=Xe}function tt(N,j,oe){let ae=j.isScene===!0?j.overrideMaterial:null;for(let J=0,Pe=N.length;J<Pe;J++){let Be=N[J],We=Be.object,Xe=Be.geometry,et=ae===null?Be.material:ae,nt=Be.group;We.layers.test(oe.layers)&&bt(We,j,oe,Xe,et,nt)}}function bt(N,j,oe,ae,J,Pe){N.onBeforeRender(y,j,oe,ae,J,Pe),N.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(y,j,oe,ae,N,Pe),J.transparent===!0&&J.side===Rt&&J.forceSinglePass===!1?(J.side=jt,J.needsUpdate=!0,y.renderBufferDirect(oe,j,ae,J,N,Pe),J.side=ri,J.needsUpdate=!0,y.renderBufferDirect(oe,j,ae,J,N,Pe),J.side=Rt):y.renderBufferDirect(oe,j,ae,J,N,Pe),N.onAfterRender(y,j,oe,ae,J,Pe)}function Gt(N,j,oe){j.isScene!==!0&&(j=Z);let ae=Ce.get(N),J=p.state.lights,Pe=p.state.shadowsArray,Be=J.state.version,We=Oe.getParameters(N,J.state,Pe,j,oe),Xe=Oe.getProgramCacheKey(We),et=ae.programs;ae.environment=N.isMeshStandardMaterial?j.environment:null,ae.fog=j.fog,ae.envMap=(N.isMeshStandardMaterial?ee:C).get(N.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,et===void 0&&(N.addEventListener("dispose",ze),et=new Map,ae.programs=et);let nt=et.get(Xe);if(nt!==void 0){if(ae.currentProgram===nt&&ae.lightsStateVersion===Be)return br(N,We),nt}else We.uniforms=Oe.getUniforms(N),N.onBeforeCompile(We,y),nt=Oe.acquireProgram(We,Xe),et.set(Xe,nt),ae.uniforms=We.uniforms;let Ye=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ye.clippingPlanes=K.uniform),br(N,We),ae.needsLights=bs(N),ae.lightsStateVersion=Be,ae.needsLights&&(Ye.ambientLightColor.value=J.state.ambient,Ye.lightProbe.value=J.state.probe,Ye.directionalLights.value=J.state.directional,Ye.directionalLightShadows.value=J.state.directionalShadow,Ye.spotLights.value=J.state.spot,Ye.spotLightShadows.value=J.state.spotShadow,Ye.rectAreaLights.value=J.state.rectArea,Ye.ltc_1.value=J.state.rectAreaLTC1,Ye.ltc_2.value=J.state.rectAreaLTC2,Ye.pointLights.value=J.state.point,Ye.pointLightShadows.value=J.state.pointShadow,Ye.hemisphereLights.value=J.state.hemi,Ye.directionalShadowMap.value=J.state.directionalShadowMap,Ye.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ye.spotShadowMap.value=J.state.spotShadowMap,Ye.spotLightMatrix.value=J.state.spotLightMatrix,Ye.spotLightMap.value=J.state.spotLightMap,Ye.pointShadowMap.value=J.state.pointShadowMap,Ye.pointShadowMatrix.value=J.state.pointShadowMatrix),ae.currentProgram=nt,ae.uniformsList=null,nt}function Ms(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=js.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function br(N,j){let oe=Ce.get(N);oe.outputColorSpace=j.outputColorSpace,oe.batching=j.batching,oe.batchingColor=j.batchingColor,oe.instancing=j.instancing,oe.instancingColor=j.instancingColor,oe.instancingMorph=j.instancingMorph,oe.skinning=j.skinning,oe.morphTargets=j.morphTargets,oe.morphNormals=j.morphNormals,oe.morphColors=j.morphColors,oe.morphTargetsCount=j.morphTargetsCount,oe.numClippingPlanes=j.numClippingPlanes,oe.numIntersection=j.numClipIntersection,oe.vertexAlphas=j.vertexAlphas,oe.vertexTangents=j.vertexTangents,oe.toneMapping=j.toneMapping}function go(N,j,oe,ae,J){j.isScene!==!0&&(j=Z),B.resetTextureUnits();let Pe=j.fog,Be=ae.isMeshStandardMaterial?j.environment:null,We=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:hn,Xe=(ae.isMeshStandardMaterial?ee:C).get(ae.envMap||Be),et=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,nt=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ye=!!oe.morphAttributes.position,pt=!!oe.morphAttributes.normal,Pt=!!oe.morphAttributes.color,Dt=Gi;ae.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Dt=y.toneMapping);let mn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,xt=mn!==void 0?mn.length:0,$e=Ce.get(ae),hi=p.state.lights;if(_e===!0&&(I===!0||N!==M)){let In=N===M&&ae.id===w;K.setState(ae,N,In)}let vt=!1;ae.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==hi.state.version||$e.outputColorSpace!==We||J.isBatchedMesh&&$e.batching===!1||!J.isBatchedMesh&&$e.batching===!0||J.isBatchedMesh&&$e.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&$e.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&$e.instancing===!1||!J.isInstancedMesh&&$e.instancing===!0||J.isSkinnedMesh&&$e.skinning===!1||!J.isSkinnedMesh&&$e.skinning===!0||J.isInstancedMesh&&$e.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$e.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$e.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$e.instancingMorph===!1&&J.morphTexture!==null||$e.envMap!==Xe||ae.fog===!0&&$e.fog!==Pe||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==K.numPlanes||$e.numIntersection!==K.numIntersection)||$e.vertexAlphas!==et||$e.vertexTangents!==nt||$e.morphTargets!==Ye||$e.morphNormals!==pt||$e.morphColors!==Pt||$e.toneMapping!==Dt||$e.morphTargetsCount!==xt)&&(vt=!0):(vt=!0,$e.__version=ae.version);let Xn=$e.currentProgram;vt===!0&&(Xn=Gt(ae,j,J));let ws=!1,vn=!1,wr=!1,Nt=Xn.getUniforms(),ti=$e.uniforms;if(xe.useProgram(Xn.program)&&(ws=!0,vn=!0,wr=!0),ae.id!==w&&(w=ae.id,vn=!0),ws||M!==N){xe.buffers.depth.getReversed()?(A.copy(N.projectionMatrix),S0(A),T0(A),Nt.setValue(D,"projectionMatrix",A)):Nt.setValue(D,"projectionMatrix",N.projectionMatrix),Nt.setValue(D,"viewMatrix",N.matrixWorldInverse);let Li=Nt.map.cameraPosition;Li!==void 0&&Li.setValue(D,H.setFromMatrixPosition(N.matrixWorld)),be.logarithmicDepthBuffer&&Nt.setValue(D,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Nt.setValue(D,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,vn=!0,wr=!0)}if(J.isSkinnedMesh){Nt.setOptional(D,J,"bindMatrix"),Nt.setOptional(D,J,"bindMatrixInverse");let In=J.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Nt.setValue(D,"boneTexture",In.boneTexture,B))}J.isBatchedMesh&&(Nt.setOptional(D,J,"batchingTexture"),Nt.setValue(D,"batchingTexture",J._matricesTexture,B),Nt.setOptional(D,J,"batchingIdTexture"),Nt.setValue(D,"batchingIdTexture",J._indirectTexture,B),Nt.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&Nt.setValue(D,"batchingColorTexture",J._colorsTexture,B));let Sr=oe.morphAttributes;if((Sr.position!==void 0||Sr.normal!==void 0||Sr.color!==void 0)&&Ie.update(J,oe,Xn),(vn||$e.receiveShadow!==J.receiveShadow)&&($e.receiveShadow=J.receiveShadow,Nt.setValue(D,"receiveShadow",J.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(ti.envMap.value=Xe,ti.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&j.environment!==null&&(ti.envMapIntensity.value=j.environmentIntensity),vn&&(Nt.setValue(D,"toneMappingExposure",y.toneMappingExposure),$e.needsLights&&ol(ti,wr),Pe&&ae.fog===!0&&me.refreshFogUniforms(ti,Pe),me.refreshMaterialUniforms(ti,ae,Q,le,p.state.transmissionRenderTarget[N.id]),js.upload(D,Ms($e),ti,B)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(js.upload(D,Ms($e),ti,B),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Nt.setValue(D,"center",J.center),Nt.setValue(D,"modelViewMatrix",J.modelViewMatrix),Nt.setValue(D,"normalMatrix",J.normalMatrix),Nt.setValue(D,"modelMatrix",J.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let In=ae.uniformsGroups;for(let Li=0,Di=In.length;Li<Di;Li++){let xu=In[Li];L.update(xu,Xn),L.bind(xu,Xn)}}return Xn}function ol(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function bs(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,j,oe){Ce.get(N.texture).__webglTexture=j,Ce.get(N.depthTexture).__webglTexture=oe;let ae=Ce.get(N);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,j){let oe=Ce.get(N);oe.__webglFramebuffer=j,oe.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(N,j=0,oe=0){T=N,b=j,S=oe;let ae=!0,J=null,Pe=!1,Be=!1;if(N){let Xe=Ce.get(N);if(Xe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(D.FRAMEBUFFER,null),ae=!1;else if(Xe.__webglFramebuffer===void 0)B.setupRenderTarget(N);else if(Xe.__hasExternalTextures)B.rebindTextures(N,Ce.get(N.texture).__webglTexture,Ce.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ye=N.depthTexture;if(Xe.__boundDepthTexture!==Ye){if(Ye!==null&&Ce.has(Ye)&&(N.width!==Ye.image.width||N.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(N)}}let et=N.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Be=!0);let nt=Ce.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(nt[j])?J=nt[j][oe]:J=nt[j],Pe=!0):N.samples>0&&B.useMultisampledRTT(N)===!1?J=Ce.get(N).__webglMultisampledFramebuffer:Array.isArray(nt)?J=nt[oe]:J=nt,P.copy(N.viewport),O.copy(N.scissor),k=N.scissorTest}else P.copy(de).multiplyScalar(Q).floor(),O.copy($).multiplyScalar(Q).floor(),k=Ue;if(xe.bindFramebuffer(D.FRAMEBUFFER,J)&&ae&&xe.drawBuffers(N,J),xe.viewport(P),xe.scissor(O),xe.setScissorTest(k),Pe){let Xe=Ce.get(N.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+j,Xe.__webglTexture,oe)}else if(Be){let Xe=Ce.get(N.texture),et=j||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.__webglTexture,oe||0,et)}w=-1},this.readRenderTargetPixels=function(N,j,oe,ae,J,Pe,Be){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Be!==void 0&&(We=We[Be]),We){xe.bindFramebuffer(D.FRAMEBUFFER,We);try{let Xe=N.texture,et=Xe.format,nt=Xe.type;if(!be.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-ae&&oe>=0&&oe<=N.height-J&&D.readPixels(j,oe,ae,J,Ve.convert(et),Ve.convert(nt),Pe)}finally{let Xe=T!==null?Ce.get(T).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(N,j,oe,ae,J,Pe,Be){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Be!==void 0&&(We=We[Be]),We){let Xe=N.texture,et=Xe.format,nt=Xe.type;if(!be.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=N.width-ae&&oe>=0&&oe<=N.height-J){xe.bindFramebuffer(D.FRAMEBUFFER,We);let Ye=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.bufferData(D.PIXEL_PACK_BUFFER,Pe.byteLength,D.STREAM_READ),D.readPixels(j,oe,ae,J,Ve.convert(et),Ve.convert(nt),0);let pt=T!==null?Ce.get(T).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,pt);let Pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await w0(D,Pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pe),D.deleteBuffer(Ye),D.deleteSync(Pt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,j=null,oe=0){N.isTexture!==!0&&(Br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,N=arguments[1]);let ae=Math.pow(2,-oe),J=Math.floor(N.image.width*ae),Pe=Math.floor(N.image.height*ae),Be=j!==null?j.x:0,We=j!==null?j.y:0;B.setTexture2D(N,0),D.copyTexSubImage2D(D.TEXTURE_2D,oe,0,0,Be,We,J,Pe),xe.unbindTexture()},this.copyTextureToTexture=function(N,j,oe=null,ae=null,J=0){N.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,N=arguments[1],j=arguments[2],J=arguments[3]||0,oe=null);let Pe,Be,We,Xe,et,nt,Ye,pt,Pt,Dt=N.isCompressedTexture?N.mipmaps[J]:N.image;oe!==null?(Pe=oe.max.x-oe.min.x,Be=oe.max.y-oe.min.y,We=oe.isBox3?oe.max.z-oe.min.z:1,Xe=oe.min.x,et=oe.min.y,nt=oe.isBox3?oe.min.z:0):(Pe=Dt.width,Be=Dt.height,We=Dt.depth||1,Xe=0,et=0,nt=0),ae!==null?(Ye=ae.x,pt=ae.y,Pt=ae.z):(Ye=0,pt=0,Pt=0);let mn=Ve.convert(j.format),xt=Ve.convert(j.type),$e;j.isData3DTexture?(B.setTexture3D(j,0),$e=D.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(B.setTexture2DArray(j,0),$e=D.TEXTURE_2D_ARRAY):(B.setTexture2D(j,0),$e=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,j.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,j.unpackAlignment);let hi=D.getParameter(D.UNPACK_ROW_LENGTH),vt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Xn=D.getParameter(D.UNPACK_SKIP_PIXELS),ws=D.getParameter(D.UNPACK_SKIP_ROWS),vn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Dt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Dt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xe),D.pixelStorei(D.UNPACK_SKIP_ROWS,et),D.pixelStorei(D.UNPACK_SKIP_IMAGES,nt);let wr=N.isDataArrayTexture||N.isData3DTexture,Nt=j.isDataArrayTexture||j.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let ti=Ce.get(N),Sr=Ce.get(j),In=Ce.get(ti.__renderTarget),Li=Ce.get(Sr.__renderTarget);xe.bindFramebuffer(D.READ_FRAMEBUFFER,In.__webglFramebuffer),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Di=0;Di<We;Di++)wr&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(N).__webglTexture,J,nt+Di),N.isDepthTexture?(Nt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(j).__webglTexture,J,Pt+Di),D.blitFramebuffer(Xe,et,Pe,Be,Ye,pt,Pe,Be,D.DEPTH_BUFFER_BIT,D.NEAREST)):Nt?D.copyTexSubImage3D($e,J,Ye,pt,Pt+Di,Xe,et,Pe,Be):D.copyTexSubImage2D($e,J,Ye,pt,Pt+Di,Xe,et,Pe,Be);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Nt?N.isDataTexture||N.isData3DTexture?D.texSubImage3D($e,J,Ye,pt,Pt,Pe,Be,We,mn,xt,Dt.data):j.isCompressedArrayTexture?D.compressedTexSubImage3D($e,J,Ye,pt,Pt,Pe,Be,We,mn,Dt.data):D.texSubImage3D($e,J,Ye,pt,Pt,Pe,Be,We,mn,xt,Dt):N.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,J,Ye,pt,Pe,Be,mn,xt,Dt.data):N.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,J,Ye,pt,Dt.width,Dt.height,mn,Dt.data):D.texSubImage2D(D.TEXTURE_2D,J,Ye,pt,Pe,Be,mn,xt,Dt);D.pixelStorei(D.UNPACK_ROW_LENGTH,hi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ws),D.pixelStorei(D.UNPACK_SKIP_IMAGES,vn),J===0&&j.generateMipmaps&&D.generateMipmap($e),xe.unbindTexture()},this.copyTextureToTexture3D=function(N,j,oe=null,ae=null,J=0){return N.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,N=arguments[2],j=arguments[3],J=arguments[4]||0),Br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,j,oe,ae,J)},this.initRenderTarget=function(N){Ce.get(N).__webglFramebuffer===void 0&&B.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?B.setTextureCube(N,0):N.isData3DTexture?B.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?B.setTexture2DArray(N,0):B.setTexture2D(N,0),xe.unbindTexture()},this.resetState=function(){b=0,S=0,T=null,xe.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}},fa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var lr=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new U,fs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hr=class extends yn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Os,Pr=new U,ks=new U,zs=new U,Gs=new ye,Ir=new ye,gf=new Je,Bo=new U,Lr=new U,Fo=new U,vd=new ye,Nl=new ye,Ed=new ye,Kr=class extends ut{constructor(e=new hr){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cr(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new fs(n,3,0,!1)),Os.setAttribute("uv",new fs(n,2,3,!1))}this.geometry=Os,this.material=e,this.center=new ye(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Oo(Bo.set(-.5,-.5,0),zs,o,ks,s,r),Oo(Lr.set(.5,-.5,0),zs,o,ks,s,r),Oo(Fo.set(.5,.5,0),zs,o,ks,s,r),vd.set(0,0),Nl.set(1,0),Ed.set(1,1);let a=e.ray.intersectTriangle(Bo,Lr,Fo,!1,Pr);if(a===null&&(Oo(Lr.set(-.5,.5,0),zs,o,ks,s,r),Nl.set(0,1),a=e.ray.intersectTriangle(Bo,Fo,Lr,!1,Pr),a===null))return;let l=e.ray.origin.distanceTo(Pr);l<e.near||l>e.far||t.push({distance:l,point:Pr.clone(),uv:_i.getInterpolation(Pr,Bo,Lr,Fo,vd,Nl,Ed,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Oo(i,e,t,n,s,r){Gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*Gs.x-s*Gs.y,Ir.y=s*Gs.x+r*Gs.y):Ir.copy(Gs),i.copy(e),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(gf)}var Md=new U,bd=new gt,wd=new gt,xx=new U,Sd=new Je,ko=new U,Ul=new bn,Td=new Je,Hl=new wi,pa=class extends R{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ko),this.boundingSphere.expandByPoint(ko)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(s),e.ray.intersectsSphere(Ul)!==!1&&(Td.copy(s).invert(),Hl.copy(e.ray).applyMatrix4(Td),!(this.boundingBox!==null&&Hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;bd.fromBufferAttribute(s.attributes.skinIndex,e),wd.fromBufferAttribute(s.attributes.skinWeight,e),Md.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=wd.getComponent(r);if(o!==0){let a=bd.getComponent(r);Sd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xx.copy(Md).applyMatrix4(Sd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},jr=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},ma=class extends Jt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=cn,h=cn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new Je,vx=new Je,ga=class i{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:vx;Rd.multiplyMatrices(a,t[r]),Rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ma(t,e,e,Dn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jr),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ps=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new Je,Ad=new Je,zo=[],Cd=new pn,Ex=new Je,Dr=new R,Nr=new bn,wn=class extends R{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ex)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Cd.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Nr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Ad.multiplyMatrices(n,Vs),Dr.matrixWorld=Ad,Dr.raycast(e,zo);for(let o=0,a=zo.length;o<a;o++){let l=zo[o];l.instanceId=r,l.object=this,t.push(l)}zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(s*this.count),s,this.count,xh,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ct=class extends yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ya=new U,_a=new U,Pd=new Je,Ur=new wi,Go=new bn,Bl=new U,Id=new U,Sn=class extends ut{constructor(e=new at,t=new Ct){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ya.fromBufferAttribute(t,s-1),_a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ya.distanceTo(_a);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;Pd.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(Pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),v=h.getX(_+1),x=Vo(this,e,Ur,l,p,v);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Vo(this,e,Ur,l,_,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=Vo(this,e,Ur,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=Vo(this,e,Ur,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vo(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(ya.fromBufferAttribute(o,s),_a.fromBufferAttribute(o,r),t.distanceSqToSegment(ya,_a,Bl,Id)>n)return;Bl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bl);if(!(l<e.near||l>e.far))return{distance:l,point:Id.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ld=new U,Dd=new U,Bt=class extends Sn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ld.fromBufferAttribute(t,s),Dd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ld.distanceTo(Dd);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xa=class extends Sn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Un=class extends yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nd=new Je,Wc=new wi,Wo=new bn,Xo=new U,Qn=class extends ut{constructor(e=new at,t=new Un){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;Nd.copy(s).invert(),Wc.copy(e.ray).applyMatrix4(Nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);Xo.fromBufferAttribute(u,m),Ud(Xo,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Xo.fromBufferAttribute(u,g),Ud(Xo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ud(i,e,t,n,s,r,o){let a=Wc.distanceSqToPoint(i);if(a<t){let l=new U;Wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var va=class extends Jt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ye:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],o=[],a=new U,l=new Je;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Jr=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends Jr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Yo=new U,Fl=new Sh,Ol=new Sh,kl=new Sh,_n=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Yo.subVectors(s[0],s[1]).add(s[0]),c=Yo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Fl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Ol.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),kl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Fl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ol.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),kl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Fl.calc(l),Ol.calc(l),kl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Mx(i,e){let t=1-i;return t*t*e}function bx(i,e){return 2*(1-i)*i*e}function wx(i,e){return i*i*e}function Gr(i,e,t,n){return Mx(i,e)+bx(i,t)+wx(i,n)}function Sx(i,e){let t=1-i;return t*t*t*e}function Tx(i,e){let t=1-i;return 3*t*t*i*e}function Rx(i,e){return 3*(1-i)*i*i*e}function Ax(i,e){return i*i*i*e}function Vr(i,e,t,n,s){return Sx(i,e)+Tx(i,t)+Rx(i,n)+Ax(i,s)}var Ea=class extends Hn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(e,s.x,r.x,o.x,a.x),Vr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yc=class extends Hn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(e,s.x,r.x,o.x,a.x),Vr(e,s.y,r.y,o.y,a.y),Vr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends Hn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends Hn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Hn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Hn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y),Gr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Hd(a,l.x,c.x,h.x,u.x),Hd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Ta=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:_n,CubicBezierCurve:Ea,CubicBezierCurve3:Yc,EllipseCurve:Jr,LineCurve:Ma,LineCurve3:qc,QuadraticBezierCurve:ba,QuadraticBezierCurve3:wa,SplineCurve:Sa}),$c=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ta[s.type]().fromJSON(s))}return this}},Ra=class extends $c{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ma(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ba(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ea(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Jr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Aa=class i extends at{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},De=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function v(){let y=new U,E=new U,b=0,S=(t-e)/n;for(let T=0;T<=r;T++){let w=[],M=T/r,P=M*(t-e)+e;for(let O=0;O<=s;O++){let k=O/s,z=k*l+a,Y=Math.sin(z),q=Math.cos(z);E.x=P*Y,E.y=-M*n+m,E.z=P*q,u.push(E.x,E.y,E.z),y.set(Y,S,q).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-M),w.push(g++)}_.push(w)}for(let T=0;T<s;T++)for(let w=0;w<r;w++){let M=_[w][T],P=_[w+1][T],O=_[w+1][T+1],k=_[w][T+1];(e>0||w!==0)&&(h.push(M,P,k),b+=3),(t>0||w!==r-1)&&(h.push(P,O,k),b+=3)}c.addGroup(p,b,0),p+=b}function x(y){let E=g,b=new ye,S=new U,T=0,w=y===!0?e:t,M=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let P=g;for(let O=0;O<=s;O++){let z=O/s*l+a,Y=Math.cos(z),q=Math.sin(z);S.x=w*q,S.y=m*M,S.z=w*Y,u.push(S.x,S.y,S.z),d.push(0,M,0),b.x=Y*.5+.5,b.y=q*.5*M+.5,f.push(b.x,b.y),g++}for(let O=0;O<s;O++){let k=E+O,z=P+O;y===!0?h.push(z,z+1,k):h.push(z+1,z,k),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_t=class i extends De{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qr=class i extends at{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new U,y=new U,E=new U;for(let b=0;b<t.length;b+=3)f(t[b+0],x),f(t[b+1],y),f(t[b+2],E),l(x,y,E,v)}function l(v,x,y,E){let b=E+1,S=[];for(let T=0;T<=b;T++){S[T]=[];let w=v.clone().lerp(y,T/b),M=x.clone().lerp(y,T/b),P=b-T;for(let O=0;O<=P;O++)O===0&&T===b?S[T][O]=w:S[T][O]=w.clone().lerp(M,O/P)}for(let T=0;T<b;T++)for(let w=0;w<2*(b-T)-1;w++){let M=Math.floor(w/2);w%2===0?(d(S[T][M+1]),d(S[T+1][M]),d(S[T][M])):(d(S[T][M+1]),d(S[T+1][M+1]),d(S[T+1][M]))}}function c(v){let x=new U;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let v=new U;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let y=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(y,1-E)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let x=o[v+0],y=o[v+2],E=o[v+4],b=Math.max(x,y,E),S=Math.min(x,y,E);b>.9&&S<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){let y=v*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let v=new U,x=new U,y=new U,E=new U,b=new ye,S=new ye,T=new ye;for(let w=0,M=0;w<r.length;w+=9,M+=6){v.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),b.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),E.copy(v).add(x).add(y).divideScalar(3);let P=m(E);_(b,M+0,v,P),_(S,M+2,x,P),_(T,M+4,y,P)}}function _(v,x,y,E){E<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ca=class i extends Qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qo=new U,$o=new U,zl=new U,Zo=new _i,Wt=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Zs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:p}=Zo;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Zo.getNormal(zl),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let x=(v+1)%3,y=u[v],E=u[x],b=Zo[h[v]],S=Zo[h[x]],T=`${y}_${E}`,w=`${E}_${y}`;w in d&&d[w]?(zl.dot(d[w].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(S.x,S.y,S.z)),d[w]=null):T in d||(d[T]={index0:c[v],index1:c[x],normal:zl.clone()})}}for(let g in d)if(d[g]){let{index0:_,index1:m}=d[g];qo.fromBufferAttribute(a,_),$o.fromBufferAttribute(a,m),f.push(qo.x,qo.y,qo.z),f.push($o.x,$o.y,$o.z)}this.setAttribute("position",new st(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wi=class extends Ra{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ra().fromJSON(s))}return this}},Cx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=yf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Nx(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return eo(r,o,t,a,l,f,0),o}};function yf(i,e,t,n,s){let r,o;if(s===Xx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Bd(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Bd(r,i[r],i[r+1],o);return o&&Wa(o,o.next)&&(no(o),o=o.next),o}function ms(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Wa(t,t.next)||Ut(t.prev,t,t.next)===0)){if(no(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function eo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ox(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ix(i,n,s,r):Px(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),no(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Lx(ms(i),e,t),eo(i,e,t,n,s,r,2)):o===2&&Dx(i,e,t,n,s,r):eo(ms(i),e,t,n,s,r,1);break}}}function Px(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ys(s,a,r,l,o,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ix(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ut(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Zc(f,g,e,t,n),v=Zc(_,m,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ys(a,h,l,u,c,d,x.x,x.y)&&Ut(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ys(a,h,l,u,c,d,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ys(a,h,l,u,c,d,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ys(a,h,l,u,c,d,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Lx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Wa(s,r)&&_f(s,n,n.next,r)&&to(s,r)&&to(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),no(n),no(n.next),n=i=r),n=n.next}while(n!==i);return ms(n)}function Dx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gx(o,a)){let l=xf(o,a);o=ms(o,o.next),l=ms(l,l.next),eo(o,e,t,n,s,r,0),eo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Nx(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=yf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(zx(c));for(s.sort(Ux),r=0;r<s.length;r++)t=Hx(s[r],t);return t}function Ux(i,e){return i.x-e.x}function Hx(i,e){let t=Bx(i,e);if(!t)return e;let n=xf(t,i);return ms(n,n.next),ms(t,t.next)}function Bx(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ys(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),to(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Fx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Fx(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function Ox(i,e,t,n){let s=i;do s.z===0&&(s.z=Zc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kx(s)}function kx(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Zc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ys(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Gx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vx(i,e)&&(to(i,e)&&to(e,i)&&Wx(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Wa(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Wa(i,e){return i.x===e.x&&i.y===e.y}function _f(i,e,t,n){let s=jo(Ut(i,e,t)),r=jo(Ut(i,e,n)),o=jo(Ut(t,n,i)),a=jo(Ut(t,n,e));return!!(s!==r&&o!==a||s===0&&Ko(i,t,e)||r===0&&Ko(i,n,e)||o===0&&Ko(t,i,n)||a===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jo(i){return i>0?1:i<0?-1:0}function Vx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_f(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function to(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function Wx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xf(i,e){let t=new Kc(i.i,i.x,i.y),n=new Kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bd(i,e,t,n){let s=new Kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function no(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fd(e),Od(n,e);let o=e.length;t.forEach(Fd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Od(n,t[l]);let a=Cx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Fd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Od(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Xi=class i extends at{constructor(e=new Wi([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Yx,x,y=!1,E,b,S,T;p&&(x=p.getSpacedPoints(h),y=!0,d=!1,E=p.computeFrenetFrames(h,!1),b=new U,S=new U,T=new U),d||(m=0,f=0,g=0,_=0);let w=a.extractPoints(c),M=w.shape,P=w.holes;if(!Wr.isClockWise(M)){M=M.reverse();for(let V=0,X=P.length;V<X;V++){let D=P[V];Wr.isClockWise(D)&&(P[V]=D.reverse())}}let k=Wr.triangulateShape(M,P),z=M;for(let V=0,X=P.length;V<X;V++){let D=P[V];M=M.concat(D)}function Y(V,X,D){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(X,D)}let q=M.length,le=k.length;function Q(V,X,D){let ce,ne,be,xe=V.x-X.x,He=V.y-X.y,Ce=D.x-V.x,B=D.y-V.y,C=xe*xe+He*He,ee=xe*B-He*Ce;if(Math.abs(ee)>Number.EPSILON){let he=Math.sqrt(C),ve=Math.sqrt(Ce*Ce+B*B),fe=X.x-He/he,Oe=X.y+xe/he,me=D.x-B/ve,Ee=D.y+Ce/ve,ke=((me-fe)*B-(Ee-Oe)*Ce)/(xe*B-He*Ce);ce=fe+xe*ke-V.x,ne=Oe+He*ke-V.y;let K=ce*ce+ne*ne;if(K<=2)return new ye(ce,ne);be=Math.sqrt(K/2)}else{let he=!1;xe>Number.EPSILON?Ce>Number.EPSILON&&(he=!0):xe<-Number.EPSILON?Ce<-Number.EPSILON&&(he=!0):Math.sign(He)===Math.sign(B)&&(he=!0),he?(ce=-He,ne=xe,be=Math.sqrt(C)):(ce=xe,ne=He,be=Math.sqrt(C/2))}return new ye(ce/be,ne/be)}let ue=[];for(let V=0,X=z.length,D=X-1,ce=V+1;V<X;V++,D++,ce++)D===X&&(D=0),ce===X&&(ce=0),ue[V]=Q(z[V],z[D],z[ce]);let ge=[],de,$=ue.concat();for(let V=0,X=P.length;V<X;V++){let D=P[V];de=[];for(let ce=0,ne=D.length,be=ne-1,xe=ce+1;ce<ne;ce++,be++,xe++)be===ne&&(be=0),xe===ne&&(xe=0),de[ce]=Q(D[ce],D[be],D[xe]);ge.push(de),$=$.concat(de)}for(let V=0;V<m;V++){let X=V/m,D=f*Math.cos(X*Math.PI/2),ce=g*Math.sin(X*Math.PI/2)+_;for(let ne=0,be=z.length;ne<be;ne++){let xe=Y(z[ne],ue[ne],ce);A(xe.x,xe.y,-D)}for(let ne=0,be=P.length;ne<be;ne++){let xe=P[ne];de=ge[ne];for(let He=0,Ce=xe.length;He<Ce;He++){let B=Y(xe[He],de[He],ce);A(B.x,B.y,-D)}}}let Ue=g+_;for(let V=0;V<q;V++){let X=d?Y(M[V],$[V],Ue):M[V];y?(S.copy(E.normals[0]).multiplyScalar(X.x),b.copy(E.binormals[0]).multiplyScalar(X.y),T.copy(x[0]).add(S).add(b),A(T.x,T.y,T.z)):A(X.x,X.y,0)}for(let V=1;V<=h;V++)for(let X=0;X<q;X++){let D=d?Y(M[X],$[X],Ue):M[X];y?(S.copy(E.normals[V]).multiplyScalar(D.x),b.copy(E.binormals[V]).multiplyScalar(D.y),T.copy(x[V]).add(S).add(b),A(T.x,T.y,T.z)):A(D.x,D.y,u/h*V)}for(let V=m-1;V>=0;V--){let X=V/m,D=f*Math.cos(X*Math.PI/2),ce=g*Math.sin(X*Math.PI/2)+_;for(let ne=0,be=z.length;ne<be;ne++){let xe=Y(z[ne],ue[ne],ce);A(xe.x,xe.y,u+D)}for(let ne=0,be=P.length;ne<be;ne++){let xe=P[ne];de=ge[ne];for(let He=0,Ce=xe.length;He<Ce;He++){let B=Y(xe[He],de[He],ce);y?A(B.x,B.y+x[h-1].y,x[h-1].x+D):A(B.x,B.y,u+D)}}}ie(),_e();function ie(){let V=s.length/3;if(d){let X=0,D=q*X;for(let ce=0;ce<le;ce++){let ne=k[ce];F(ne[2]+D,ne[1]+D,ne[0]+D)}X=h+m*2,D=q*X;for(let ce=0;ce<le;ce++){let ne=k[ce];F(ne[0]+D,ne[1]+D,ne[2]+D)}}else{for(let X=0;X<le;X++){let D=k[X];F(D[2],D[1],D[0])}for(let X=0;X<le;X++){let D=k[X];F(D[0]+q*h,D[1]+q*h,D[2]+q*h)}}n.addGroup(V,s.length/3-V,0)}function _e(){let V=s.length/3,X=0;I(z,X),X+=z.length;for(let D=0,ce=P.length;D<ce;D++){let ne=P[D];I(ne,X),X+=ne.length}n.addGroup(V,s.length/3-V,1)}function I(V,X){let D=V.length;for(;--D>=0;){let ce=D,ne=D-1;ne<0&&(ne=V.length-1);for(let be=0,xe=h+m*2;be<xe;be++){let He=q*be,Ce=q*(be+1),B=X+ce+He,C=X+ne+He,ee=X+ne+Ce,he=X+ce+Ce;H(B,C,ee,he)}}}function A(V,X,D){l.push(V),l.push(X),l.push(D)}function F(V,X,D){G(V),G(X),G(D);let ce=s.length/3,ne=v.generateTopUV(n,s,ce-3,ce-2,ce-1);Z(ne[0]),Z(ne[1]),Z(ne[2])}function H(V,X,D,ce){G(V),G(X),G(ce),G(X),G(D),G(ce);let ne=s.length/3,be=v.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);Z(be[0]),Z(be[1]),Z(be[3]),Z(be[1]),Z(be[2]),Z(be[3])}function G(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function Z(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ta[s.type]().fromJSON(s)),new i(n,e.options)}},Yx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ye(r,o),new ye(a,l),new ye(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-u),new ye(d,1-g),new ye(_,1-p)]:[new ye(a,1-l),new ye(h,1-u),new ye(f,1-g),new ye(m,1-p)]}};function qx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var li=class i extends Qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Pa=class i extends Qr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ur=class i extends at{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new U,g=new ye;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let v=p+m,x=v,y=v+n+1,E=v+n+2,b=v+1;a.push(x,y,b),a.push(y,E,b)}}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qe=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let b=E/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(b+y,1-x),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let x=h[p][v+1],y=h[p][v],E=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&f.push(x,y,b),(p!==n-1||l<Math.PI)&&f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kt=class i extends at{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var dr=class i extends at{constructor(e=new wa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ye,h=new U,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),v(),p()}function m(x){h=e.getPointAt(x/t,h);let y=o.normals[x],E=o.binormals[x];for(let b=0;b<=s;b++){let S=b/s*Math.PI*2,T=Math.sin(S),w=-Math.cos(S);l.x=w*y.x+T*E.x,l.y=w*y.y+T*E.y,l.z=w*y.z+T*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){let E=(s+1)*(x-1)+(y-1),b=(s+1)*x+(y-1),S=(s+1)*x+y,T=(s+1)*(x-1)+y;g.push(E,b,T),g.push(b,S,T)}}function v(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ia=class extends Ot{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Fe=class extends yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends Fe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Jo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $x(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function kd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function vf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jc=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Su:r=e,a=2*t-n;break;case Tu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:o=e,l=2*n-t;break;case Tu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[c+E]+x*o[l+E]+y*o[u+E];return r}},Jc=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Qc=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jo(t,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jo(e.times,Array),values:Jo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&$x(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=sr;var qi=class extends Bn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ir;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Bn{};La.prototype.ValueTypeName="color";var Si=class extends Bn{};Si.prototype.ValueTypeName="number";var eh=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ti=class extends Bn{InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}};Ti.prototype.ValueTypeName="quaternion";Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Bn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ir;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Bn{};Ri.prototype.ValueTypeName="vector";var Da=class{constructor(e="",t=-1,n=[],s=Kp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Nn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(jx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Zx(l);l=kd(l,1,h),c=kd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Si(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];vf(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new Si(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(Ri,f+".position",d,"pos",s),n(Ti,f+".quaternion",d,"rot",s),n(Ri,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Kx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Ri;case"color":return La;case"quaternion":return Ti;case"bool":case"boolean":return qi;case"string":return $i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kx(i.type);if(i.times===void 0){let t=[],n=[];vf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},th=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Jx=new th,Ai=class{constructor(e){this.manager=e!==void 0?e:Jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi={},nh=class extends Error{constructor(e,t){super(e),this.response=t}},io=class extends Ai{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:s});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=gi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let b=0,S=h.length;b<S;b++){let T=h[b];T.onProgress&&T.onProgress(E)}p.enqueue(y),v()}},x=>{p.error(x)})}}});return new Response(m)}else throw new nh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{zi.add(e,c);let h=gi[e];delete gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ih=class extends Ai{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=qr("img");function l(){h(),zi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Na=class extends Ai{constructor(e){super(e)}load(e,t,n,s){let r=new Jt,o=new ih(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},fr=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gl=new Je,zd=new U,Gd=new U,so=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(zd),Gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gd),t.updateMatrixWorld(),Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sh=class extends so{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=rr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},pr=class extends fr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vd=new Je,Hr=new U,Vl=new U,rh=class extends so{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hr),Vl.copy(n.position),Vl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vl),n.updateMatrixWorld(),s.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd)}},Qt=class extends fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},oh=class extends so{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ha=class extends Ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),zi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(e,l),r.manager.itemStart(e)}};var mr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Wd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Wd(){return performance.now()}var Th="\\[\\]\\.:\\/",Qx=new RegExp("["+Th+"]","g"),Rh="[^"+Th+"]",ev="[^"+Th.replace("\\.","")+"]",tv=/((?:WC+[\/:])*)/.source.replace("WC",Rh),nv=/(WCOD+)?/.source.replace("WCOD",ev),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),rv=new RegExp("^"+tv+nv+iv+sv+"$"),ov=["material","materials","bones","map"],ah=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(e){let t=rv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ov.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=ah;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lE=new Float32Array(1);var Xd=new Je,Ba=class{constructor(e,t,n=0,s=1/0){this.ray=new wi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xd),this}intersectObject(e,t=!0,n=[]){return lh(e,this,n,t),n.sort(Yd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lh(e[s],this,n,t);return n.sort(Yd),n}};function Yd(i,e){return i.distance-e.distance}function lh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)lh(r[o],e,t,!0)}}var ro=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fa=class extends bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ch}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ch);var Ef={type:"change"},Ch={type:"start"},bf={type:"end"},Xa=new wi,Mf=new Zn,av=Math.cos(70*xs.DEG2RAD),Zt=new U,xn=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ah=1e-6,Ya=class extends Fa{constructor(e,t=null){super(e,t),this.state=At.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ys.ROTATE,MIDDLE:ys.DOLLY,RIGHT:ys.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new gn,this._lastTargetPosition=new U,this._quat=new gn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ro,this._sphericalDelta=new ro,this._scale=1,this._panOffset=new U,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new U,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cv.bind(this),this._onPointerDown=lv.bind(this),this._onPointerUp=hv.bind(this),this._onContextMenu=yv.bind(this),this._onMouseWheel=fv.bind(this),this._onKeyDown=pv.bind(this),this._onTouchStart=mv.bind(this),this._onTouchMove=gv.bind(this),this._onMouseDown=uv.bind(this),this._onMouseMove=dv.bind(this),this._interceptControlDown=_v.bind(this),this._interceptControlUp=xv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ef),this.update(),this.state=At.NONE}update(e=null){let t=this.object.position;Zt.copy(t).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xn:n>Math.PI&&(n-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Zt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xa.origin.copy(this.object.position),Xa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xa.direction))<av?this.object.lookAt(this.target):(Mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xa.intersectPlane(Mf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ah||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ah||this._lastTargetPosition.distanceToSquared(this.target)>Ah?(this.dispatchEvent(Ef),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?xn/60*this.autoRotateSpeed*e:xn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Zt.setFromMatrixColumn(t,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,t){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(t,1):(Zt.setFromMatrixColumn(t,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Zt.copy(s).sub(this.target);let r=Zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function lv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function cv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function hv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bf),this.state=At.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function uv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=At.DOLLY;break;case ys.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}break;case ys.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(Ch)}function dv(i){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fv(i){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(i.preventDefault(),this.dispatchEvent(Ch),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(bf))}function pv(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function mv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=At.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=At.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(Ch)}function gv(i){switch(this._trackPointer(i),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=At.NONE}}function yv(i){this.enabled!==!1&&i.preventDefault()}function _v(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qa=class extends lr{constructor(){super();let e=new Ke;e.deleteAttribute("uv");let t=new Fe({side:jt}),n=new Fe,s=new Qt(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new R(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new R(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new R(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new R(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new R(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new R(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new R(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new R(e,yr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new R(e,yr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new R(e,yr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new R(e,yr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new R(e,yr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new R(e,yr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function yr(i){let e=new yt;return e.color.setScalar(i),e}function je(i,e,t){return Math.max(e,Math.min(t,i))}function qe(i,e,t){return i+(e-i)*t}function vv(i,e,t){return e===i?0:je((t-i)/(e-i),0,1)}function zt(i,e,t){let n=vv(i,e,t);return n*n*(3-2*n)}function Ph(i){let e=je(i,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function Ev(i){return i*Math.PI/180}function Ih(i){return i*180/Math.PI}function wf(i){return i<18?{key:"closed",label:"0\xB0 \u5408\u62E2",description:"\u7CBE\u88C5\u4E66\u5408\u62E2\u6536\u7EB3"}:i<50?{key:"opening",label:"30\xB0 \u521D\u542F",description:"\u4E66\u9875\u6380\u5F00\u6298\u75D5\u62C9\u4F38"}:i<85?{key:"terrain",label:"60\xB0 \u5730\u5F62\u5347\u8D77",description:"\u96EA\u4E18\u4E0E\u51B0\u6E56\u5F39\u51FA"}:i<155?{key:"elevate",label:"90\xB0 \u5EFA\u7B51\u7ACB\u8D77",description:"\u6728\u5C4B\u4E0E\u5723\u8BDE\u6811\u8212\u5C55"}:{key:"open",label:"180\xB0 \u5B8C\u5168\u5C55\u5F00",description:"\u7ACB\u4F53\u7EB8\u827A\u5FAE\u7F29\u4E16\u754C\u5C31\u7EEA"}}function Sf(i){let e=je(i,6,24),t=Math.round(e*60),n=Math.floor(t/60),s=t%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Lh(i){return i<10.5?{key:"morning",label:"\u6E05\u6668",colorTempK:3900}:i<15.8?{key:"day",label:"\u5348\u540E",colorTempK:6200}:i<18.8?{key:"twilight",label:"\u9EC4\u660F",colorTempK:2800}:{key:"night",label:"\u96EA\u591C",colorTempK:9200}}function $a(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function _r(i,e,t){let n=1+.14*Math.sin(i*2),s=.28*Math.cos(i*2),r=-.56*Math.sin(i*2),o=Math.cos(i),a=Math.sin(i),l=a*e*n,c=o*t*n,h=e*(o*n+a*s),u=t*(-a*n+o*s),d=Math.atan2(h,u),f=e*(-a*n+2*o*s+a*r),g=t*(-o*n-2*a*s+o*r),_=h*g-u*f,m=h*h+u*u+1e-4,p=je(_/Math.pow(m,1.5)*.16,-.26,.26);return{x:l,z:c,heading:d,roll:p}}function Tf(i){let e=je(i,0,180),t=Ev(180-e),n=-t,s=-t*.5,r=qe(-3.8,0,zt(0,175,e)),o=qe(.02,1,zt(22,128,e)),a=qe(.02,1,zt(24,152,e)),l=qe(.76,1,zt(24,145,e)),c=e>16;return{leftHingeRotZ:n,spineCenterRotZ:s,bookShiftX:r,pageScaleY:o,treeScaleX:a,treeScaleY:l,itemsVisible:c,cavityHeight:.32}}function mt(i,e,t=42,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=i;let a=o.getContext("2d");e(a,i,$a(t));let l=new va(o);return l.wrapS=oi,l.wrapT=oi,l.repeat.set(n,s),r&&(l.colorSpace=Ht),l.needsUpdate=!0,l}function Rf(){let i=[],e=I=>(i.push(I),I),t=e(mt(256,(I,A,F)=>{I.fillStyle="#E8D5B5",I.fillRect(0,0,A,A);for(let H=0;H<4200;H++){let G=F()*A,Z=F()*A,V=.04+F()*.08;I.fillStyle=F()>.45?`rgba(148,112,72,${V})`:`rgba(255,248,232,${V})`,I.fillRect(G,Z,1+F()*2,1+F()*1.5)}I.strokeStyle="rgba(130,96,60,0.08)",I.lineWidth=.7;for(let H=0;H<240;H++){let G=F()*A,Z=F()*A,V=4+F()*10,X=F()*Math.PI*2;I.beginPath(),I.moveTo(G,Z),I.lineTo(G+Math.cos(X)*V,Z+Math.sin(X)*V),I.stroke()}},101,2,2,!0)),n=e(mt(256,(I,A,F)=>{I.fillStyle="#808080",I.fillRect(0,0,A,A);for(let H=0;H<5e3;H++){let G=Math.floor(100+F()*56);I.fillStyle=`rgb(${G},${G},${G})`,I.fillRect(F()*A,F()*A,2,2)}},102,2,2,!1)),s=e(mt(256,(I,A,F)=>{I.fillStyle="#808080",I.fillRect(0,0,A,A);for(let H=0;H<2600;H++){let G=Math.floor(86+F()*88);I.strokeStyle=`rgba(${G},${G},${G},0.45)`,I.lineWidth=.9;let Z=F()*A,V=F()*A,X=F()*Math.PI*2;I.beginPath(),I.moveTo(Z,V),I.lineTo(Z+Math.cos(X)*6,V+Math.sin(X)*6),I.stroke()}},201,2,2,!1)),r=e(mt(256,(I,A)=>{let F=I.createLinearGradient(0,0,16,0);for(let H=0;H<A;H+=16){let G=I.createLinearGradient(H,0,H+16,0);G.addColorStop(0,"#303030"),G.addColorStop(.5,"#efefef"),G.addColorStop(1,"#303030"),I.fillStyle=G,I.fillRect(H,0,16,A)}},301,3,2,!1)),o=e(mt(256,(I,A,F)=>{I.fillStyle="#808080",I.fillRect(0,0,A,A);for(let H=0;H<1200;H++){let G=Math.floor(90+F()*78);I.fillStyle=`rgba(${G},${G},${G},0.28)`;let Z=F()*A,V=F()*A;I.beginPath(),I.arc(Z,V,2+F()*5,0,Math.PI*2),I.fill()}},401,1,1,!1)),a=e(mt(256,(I,A,F)=>{I.fillStyle="#DED3C0",I.fillRect(0,0,A,A);for(let H=0;H<A;H+=4)I.fillStyle=H%8===0?"rgba(130,115,95,0.12)":"rgba(255,250,240,0.16)",I.fillRect(0,H,A,2),I.fillRect(H,0,2,A);for(let H=0;H<800;H++)I.fillStyle=`rgba(110,95,75,${.04+F()*.05})`,I.fillRect(F()*A,F()*A,2,2)},501,3,3,!0)),l=e(mt(512,(I,A,F)=>{I.fillStyle="#6A452A",I.fillRect(0,0,A,A);for(let H=0;H<22;H++){let G=F()*A,Z=20+F()*54;I.fillStyle=F()>.48?"rgba(146,98,60,0.12)":"rgba(46,27,15,0.16)",I.fillRect(0,G,A,Z)}for(let H=0;H<A;H+=2){let G=Math.sin(H*.032+F()*.18)*8+Math.cos(H*.11)*4,Z=Math.floor(An(102+G+(F()-.5)*14));I.fillStyle=`rgba(${Z},${Math.floor(Z*.67)},${Math.floor(Z*.42)},0.40)`,I.fillRect(0,H,A,2)}I.fillStyle="rgba(34,19,10,0.18)",I.fillRect(0,Math.floor(A*.34),A,2),I.fillRect(0,Math.floor(A*.68),A,2)},601,2,2,!0)),c=e(mt(256,(I,A)=>{let F=I.createRadialGradient(A/2,A/2,A*.14,A/2,A/2,A*.46);F.addColorStop(0,"#ffffff"),F.addColorStop(.54,"#ffffff"),F.addColorStop(.76,"#6e6e6e"),F.addColorStop(1,"#000000"),I.fillStyle=F,I.fillRect(0,0,A,A)},602,1,1,!1)),h=e(mt(512,(I,A,F)=>{let H=I.createRadialGradient(A/2,A/2,20,A/2,A/2,A*.52);H.addColorStop(0,"#DDF0F8"),H.addColorStop(.68,"#B8D8E8"),H.addColorStop(1,"#98BED2"),I.fillStyle=H,I.fillRect(0,0,A,A),I.strokeStyle="rgba(255,255,255,0.48)";for(let G=0;G<42;G++){I.lineWidth=.7+F()*1.1,I.beginPath();let Z=A*(.25+F()*.5),V=A*(.25+F()*.5),X=24+F()*75,D=F()*Math.PI*2;I.arc(Z,V,X,D,D+.6+F()*1.4),I.stroke()}},701,1,1,!0)),u=e(mt(128,(I,A,F)=>{I.fillStyle="#EFE6D5",I.fillRect(0,0,A,A);for(let H=0;H<A;H+=3){let G=Math.floor(205+(F()-.5)*32);I.fillStyle=`rgb(${G},${G-10},${G-26})`,I.fillRect(0,H,A,1.5)}},801,2,1,!0)),d=I=>e(mt(256,(A,F)=>{let H=F/8;for(let G=0;G<8;G++)A.fillStyle=G%2===0?I:"#F5EFEB",A.fillRect(G*H,0,H,F)},901,1,1,!0)),f=e(mt(128,(I,A)=>{let F=I.createRadialGradient(A/2,A/2,6,A/2,A/2,A*.65);F.addColorStop(0,"#FFF1BD"),F.addColorStop(.6,"#F2BE5C"),F.addColorStop(1,"#B8722B"),I.fillStyle=F,I.fillRect(0,0,A,A),I.strokeStyle="#6A4428",I.lineWidth=10,I.strokeRect(5,5,A-10,A-10),I.lineWidth=6,I.beginPath(),I.moveTo(A/2,0),I.lineTo(A/2,A),I.moveTo(0,A/2),I.lineTo(A,A/2),I.stroke()},1001,1,1,!0)),g=e(mt(64,(I,A)=>{let F=I.createRadialGradient(A/2,A/2,1,A/2,A/2,A*.48);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.45,"rgba(255,255,255,0.88)"),F.addColorStop(.8,"rgba(245,250,255,0.28)"),F.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=F,I.fillRect(0,0,A,A)},1101,1,1,!0)),_=I=>e(mt(512,(A,F,H)=>{let G=A.createRadialGradient(F*(I==="left"?.62:.38),F*.52,F*.08,F*.5,F*.5,F*.72);G.addColorStop(0,"#F6F1E8"),G.addColorStop(.65,"#ECE5DA"),G.addColorStop(1,"#DFD7CC"),A.fillStyle=G,A.fillRect(0,0,F,F);for(let V=0;V<28;V++){let X=H()*F,D=H()*F,ce=38+H()*90,ne=A.createRadialGradient(X,D,2,X,D,ce);ne.addColorStop(0,H()>.45?"rgba(176,192,208,0.11)":"rgba(255,253,248,0.18)"),ne.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=ne,A.fillRect(X-ce,D-ce,ce*2,ce*2)}for(let V=0;V<4200;V++){let X=.025+H()*.045;A.fillStyle=H()>.5?`rgba(128,112,92,${X})`:`rgba(255,253,249,${X})`,A.fillRect(H()*F,H()*F,2.2,1.6)}let Z=I==="left"?A.createLinearGradient(F,0,F-110,0):A.createLinearGradient(0,0,110,0);Z.addColorStop(0,"rgba(84,64,44,0.32)"),Z.addColorStop(.28,"rgba(104,82,60,0.13)"),Z.addColorStop(1,"rgba(243,236,224,0)"),A.fillStyle=Z,A.fillRect(0,0,F,F),A.strokeStyle="rgba(156,132,104,0.28)",A.lineWidth=4,A.strokeRect(12,12,F-24,F-24)},I==="left"?1201:1202,1,1,!0)),m=e(mt(512,(I,A,F)=>{I.fillStyle="#7D7266",I.fillRect(0,0,A,A);let H=16,G=A/H;for(let V=0;V<H;V++){let X=-(V%2)*20;for(;X<A;){let D=34+Math.floor(F()*18),ce=Math.floor((F()-.5)*30),ne=Math.floor((F()-.5)*10);I.fillStyle=`rgb(${An(184+ce+ne)},${An(173+ce)},${An(158+ce-ne)})`,I.fillRect(X+2,V*G+2,D-4,G-4),I.fillStyle="rgba(255,250,242,0.16)",I.fillRect(X+3,V*G+2,D-6,2),X+=D}}let Z=I.createRadialGradient(A*.5,A*.5,A*.31,A*.5,A*.5,A*.52);Z.addColorStop(0,"rgba(244,238,230,0)"),Z.addColorStop(.76,"rgba(244,238,230,0.06)"),Z.addColorStop(1,"rgba(244,238,230,0.82)"),I.fillStyle=Z,I.fillRect(0,0,A,A)},1210,1,1,!0)),p=e(mt(256,(I,A)=>{let F=I.createRadialGradient(A*.5,A*.5,A*.26,A*.5,A*.5,A*.49);F.addColorStop(0,"#ffffff"),F.addColorStop(.76,"#ffffff"),F.addColorStop(.92,"#777777"),F.addColorStop(1,"#000000"),I.fillStyle=F,I.fillRect(0,0,A,A)},1211,1,1,!1)),v=e(mt(256,(I,A)=>{I.fillStyle="#E6D6BC",I.fillRect(0,0,A,A);let F=A/2,H=A/2;I.strokeStyle="rgba(130,104,76,0.32)",I.lineWidth=2;for(let G of[34,62,92,118])I.beginPath(),I.arc(F,H,G,0,Math.PI*2),I.stroke();for(let G=0;G<16;G++){let Z=G/16*Math.PI*2;I.beginPath(),I.moveTo(F+Math.cos(Z)*34,H+Math.sin(Z)*34),I.lineTo(F+Math.cos(Z)*124,H+Math.sin(Z)*124),I.stroke()}},1301,1,1,!0)),x=e(mt(128,(I,A,F)=>{I.fillStyle="#E5DAC8",I.fillRect(0,0,A,A);let H=8,G=A/H,Z=A/4;for(let V=0;V<H;V++){let X=V%2*(Z*.5);for(let D=-1;D<5;D++){let ce=Math.floor(F()*24-12);I.fillStyle=`rgb(${156+ce},${76+Math.floor(ce*.5)},${59+Math.floor(ce*.4)})`,I.fillRect(D*Z+X+2,V*G+2,Z-4,G-4)}}},1401,1,1,!0)),y=e(mt(128,(I,A)=>{let F=I.createRadialGradient(A/2,A/2,4,A/2,A/2,A*.48);F.addColorStop(0,"rgba(26,18,14,0.68)"),F.addColorStop(.52,"rgba(34,25,19,0.32)"),F.addColorStop(1,"rgba(34,25,19,0)"),I.fillStyle=F,I.fillRect(0,0,A,A)},1501,1,1,!0)),E=e(mt(64,(I,A)=>{let F=I.createRadialGradient(A/2,A/2,1,A/2,A/2,A*.5);F.addColorStop(0,"rgba(255,244,204,0.92)"),F.addColorStop(.32,"rgba(255,196,102,0.45)"),F.addColorStop(.7,"rgba(255,160,72,0.12)"),F.addColorStop(1,"rgba(255,160,72,0)"),I.fillStyle=F,I.fillRect(0,0,A,A)},1601,1,1,!0)),b=e(mt(128,(I,A)=>{I.fillStyle="#E8D5B5",I.fillRect(0,0,A,A),I.strokeStyle="#6C4830",I.lineWidth=8,I.strokeRect(6,6,A-12,A-12),I.fillStyle="#9E4A3B",I.beginPath(),I.arc(A/2,A/2,24,0,Math.PI*2),I.fill(),I.fillStyle="#FAF6F0",I.beginPath(),I.arc(A/2,A/2-2,10,0,Math.PI*2),I.fill()},1701,1,1,!0)),S=e(mt(256,(I,A,F)=>{I.fillStyle="#5D3E28",I.fillRect(0,0,A,A);let H=8,G=8,Z=A/H,V=A/G;for(let X=0;X<H;X++){let D=X%2*(V*.5);for(let ce=-1;ce<=G;ce++){let ne=ce*V+D,be=X*Z,xe=Math.floor((F()-.5)*26),He=An(116+xe),Ce=An(78+Math.floor(xe*.72)),B=An(50+Math.floor(xe*.55));I.fillStyle=`rgb(${He},${Ce},${B})`,I.beginPath(),I.moveTo(ne+1,be),I.lineTo(ne+V-1,be),I.lineTo(ne+V-1,be+Z*.74),I.quadraticCurveTo(ne+V*.5,be+Z*1.1,ne+1,be+Z*.74),I.closePath(),I.fill(),I.strokeStyle="rgba(42,24,14,0.48)",I.lineWidth=1.6,I.stroke()}}},1801,2.2,2,!0)),T=e(mt(256,(I,A)=>{I.fillStyle="#484848",I.fillRect(0,0,A,A);let F=8,H=8,G=A/F,Z=A/H;for(let V=0;V<F;V++){let X=V%2*(Z*.5);for(let D=-1;D<=H;D++){let ce=D*Z+X,ne=V*G,be=I.createLinearGradient(0,ne,0,ne+G);be.addColorStop(0,"#606060"),be.addColorStop(.8,"#e6e6e6"),be.addColorStop(1,"#252525"),I.fillStyle=be,I.fillRect(ce+1,ne,Z-2,G-1)}}},1802,2.2,2,!1)),w=e(mt(256,(I,A,F)=>{I.fillStyle="#EDE0C8",I.fillRect(0,0,A,A);for(let G=0;G<2400;G++){let Z=.03+F()*.05;I.fillStyle=F()>.5?`rgba(148,120,88,${Z})`:`rgba(255,250,240,${Z})`,I.fillRect(F()*A,F()*A,2,2)}let H=Math.floor(A*.76);I.fillStyle="#A87B51",I.fillRect(0,H,A,A-H),I.strokeStyle="rgba(72,46,24,0.36)",I.lineWidth=2;for(let G=0;G<A;G+=24)I.beginPath(),I.moveTo(G,H),I.lineTo(G,A),I.stroke();I.fillStyle="#6A4428",I.fillRect(0,H-4,A,8)},1901,1,1,!0)),M=e(mt(256,(I,A,F)=>{I.fillStyle="#C9BFB0",I.fillRect(0,0,A,A);let H=5,G=A/H;for(let Z=0;Z<H;Z++){let V=Z%2*-18;for(;V<A;){let X=34+F()*34,D=Math.floor((F()-.5)*32);I.fillStyle=`rgb(${138+D},${128+Math.floor(D*.9)},${116+Math.floor(D*.8)})`,I.fillRect(V+2,Z*G+2,X-4,G-4),V+=X}}},2001,2,1,!0)),P=e(mt(256,(I,A,F)=>{I.fillStyle="#383838",I.fillRect(0,0,A,A);let H=5,G=A/H;for(let Z=0;Z<H;Z++){let V=Z%2*-18;for(;V<A;){let X=34+F()*34,D=Math.floor(175+F()*55);I.fillStyle=`rgb(${D},${D},${D})`,I.fillRect(V+3,Z*G+3,X-6,G-6),V+=X}}},2002,2,1,!1)),O=e(mt(256,(I,A,F)=>{I.fillStyle="#B8895B",I.fillRect(0,0,A,A);let H=10,G=A/H;for(let Z=0;Z<H;Z++){let V=Math.floor((F()-.5)*20),X=Z*G,D=I.createLinearGradient(0,X,0,X+G);D.addColorStop(0,`rgb(${An(192+V)},${An(148+V)},${An(102+V)})`),D.addColorStop(.86,`rgb(${An(168+V)},${An(126+V)},${An(82+V)})`),D.addColorStop(1,"rgb(98,66,40)"),I.fillStyle=D,I.fillRect(0,X,A,G);let ce=(Z*73+31)%(A-32)+16;I.fillStyle="rgba(72,46,24,0.34)",I.fillRect(ce,X,2,G)}},2101,1.5,1.5,!0)),k=e(mt(256,(I,A)=>{let H=A/10;for(let G=0;G<10;G++){let Z=G*H,V=I.createLinearGradient(0,Z,0,Z+H);V.addColorStop(0,"#9a9a9a"),V.addColorStop(.85,"#efefef"),V.addColorStop(1,"#303030"),I.fillStyle=V,I.fillRect(0,Z,A,H)}},2102,1.5,1.5,!1)),z=e(mt(256,(I,A,F)=>{I.fillStyle="#E6DDD0",I.fillRect(0,0,A,A);let H=A/2,G=A/2,Z=[28,52,76,100,124];for(let V=0;V<Z.length-1;V++){let X=Z[V],D=Z[V+1],ce=12+V*4;for(let ne=0;ne<ce;ne++){let be=ne/ce*Math.PI*2+V%2*.14,xe=(ne+1)/ce*Math.PI*2+V%2*.14,He=Math.floor((F()-.5)*26);I.fillStyle=`rgb(${212+He},${198+Math.floor(He*.9)},${178+Math.floor(He*.8)})`,I.beginPath(),I.arc(H,G,D-1.5,be+.015,xe-.015),I.arc(H,G,X+1.5,xe-.015,be+.015,!0),I.closePath(),I.fill()}}I.fillStyle="#C9BBA4",I.beginPath(),I.arc(H,G,26,0,Math.PI*2),I.fill()},2201,1,1,!0)),Y=e(mt(512,(I,A)=>{I.fillStyle="#C99640",I.fillRect(0,0,A,A);let F=8,H=A/F;for(let G=0;G<F;G++){let Z=G*H;I.fillStyle="#E8B85B",I.fillRect(Z+2,12,H-4,A-24),I.fillStyle="#F5EFEB",I.fillRect(Z+8,28,H-16,A-56),I.strokeStyle=G%2===0?"#9E4A3B":"#3D6A53",I.lineWidth=4,I.strokeRect(Z+12,34,H-24,A-68),I.fillStyle="#D9A04B",I.beginPath(),I.moveTo(Z+H*.5,A*.34),I.lineTo(Z+H*.62,A*.5),I.lineTo(Z+H*.5,A*.66),I.lineTo(Z+H*.38,A*.5),I.closePath(),I.fill()}},2301,1,1,!0)),q=(I,A)=>e(mt(256,(F,H)=>{F.fillStyle=I,F.fillRect(0,0,H,H),F.strokeStyle="rgba(20,10,8,0.18)",F.lineWidth=2;for(let G=0;G<H;G+=12)F.beginPath(),F.moveTo(G,0),F.lineTo(G,H),F.stroke();F.strokeStyle=A,F.lineWidth=8,F.strokeRect(10,12,H-20,H-24),F.lineWidth=3,F.strokeRect(20,22,H-40,H-44)},2401,1,1,!0)),le=q("#9E3F32","#E3AC52"),Q=q("#2E5943","#E3AC52"),ue=_("left"),ge=_("right"),de=d("#9E4A3B"),$=d("#3D6A53"),Ue=e(mt(256,(I,A)=>{let F=["#9E4A3B","#F5EFEB","#3D6A53","#F5EFEB"],H=A/12;for(let G=0;G<12;G++)I.fillStyle=F[G%F.length],I.fillRect(G*H,0,H,A)},902,1,1,!0)),ie={woodDesk:new Fe({map:l,alphaMap:c,transparent:!0,roughness:.86,metalness:.02,bumpMap:n,bumpScale:.012}),bookCover:new Fe({color:3891791,map:s,bumpMap:s,bumpScale:.025,roughness:.9,metalness:.02}),bookSpineGold:new Fe({color:14262347,bumpMap:o,bumpScale:.02,roughness:.3,metalness:.82}),pageEdge:new Fe({map:u,roughness:.92,metalness:0}),paperSnow:new Fe({color:16117739,bumpMap:n,bumpScale:.018,roughness:.93,metalness:0}),pageLinen:new Fe({map:a,bumpMap:n,bumpScale:.016,roughness:.95,metalness:0}),pageTopLeft:new Fe({map:ue,bumpMap:n,bumpScale:.015,roughness:.94}),pageTopRight:new Fe({map:ge,bumpMap:n,bumpScale:.015,roughness:.94}),plazaStone:new Fe({map:v,bumpMap:n,bumpScale:.022,roughness:.9}),brick:new Fe({map:x,bumpMap:n,bumpScale:.032,roughness:.88}),scissorBlue:new Fe({color:3894927,roughness:.42,metalness:.08}),stoneBase:new Fe({color:9339767,bumpMap:n,bumpScale:.03,roughness:.92}),coal:new Fe({color:2500910,roughness:.88,metalness:.12}),kraft:new Fe({map:t,bumpMap:n,bumpScale:.02,roughness:.88,metalness:0}),corrugatedBrown:new Fe({color:11633494,bumpMap:r,bumpScale:.045,roughness:.86,metalness:.02}),cottageWood:new Fe({color:12751716,bumpMap:r,bumpScale:.024,roughness:.85,metalness:.02}),feltGreen:new Fe({color:4024915,bumpMap:s,bumpScale:.032,roughness:.92,metalness:0}),feltGreenLight:new Fe({color:5210984,bumpMap:s,bumpScale:.028,roughness:.9,metalness:0}),crimson:new Fe({color:10373691,bumpMap:s,bumpScale:.026,roughness:.86,metalness:.02}),twilightBlue:new Fe({color:2307142,bumpMap:s,bumpScale:.02,roughness:.72,metalness:.14}),goldFoil:new Fe({color:14920786,bumpMap:o,bumpScale:.022,roughness:.28,metalness:.8,emissive:7029512,emissiveIntensity:.2}),cotton:new Fe({color:16513267,bumpMap:s,bumpScale:.036,roughness:.98,metalness:0}),ice:new Fe({map:h,roughness:.18,metalness:.16,emissive:2247266,emissiveIntensity:.08}),awningRed:new Fe({map:de,bumpMap:s,bumpScale:.018,roughness:.88,side:Rt}),awningGreen:new Fe({map:$,bumpMap:s,bumpScale:.018,roughness:.88,side:Rt}),awningTri:new Fe({map:Ue,bumpMap:s,bumpScale:.018,roughness:.88,side:Rt}),windowGlow:new Fe({map:f,roughness:.45,emissive:16758860,emissiveMap:f,emissiveIntensity:.5}),lanternBulb:new Fe({color:16770208,emissive:16758850,emissiveIntensity:.8,roughness:.25}),barkDark:new Fe({color:7096368,bumpMap:n,bumpScale:.025,roughness:.9}),metalDark:new Fe({color:3883335,roughness:.42,metalness:.68}),brass:new Fe({color:13211200,roughness:.32,metalness:.78}),contactShadow:new yt({map:y,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,opacity:.86}),marketSign:new Fe({map:b,roughness:.86}),headlampBeam:new yt({color:16769180,transparent:!0,opacity:0,side:Rt,depthWrite:!1,blending:Jn}),shingleRoof:new Fe({map:S,bumpMap:T,bumpScale:.055,roughness:.88,metalness:.02}),tudorWall:new Fe({map:w,bumpMap:n,bumpScale:.024,roughness:.9,metalness:0}),stonePlinth:new Fe({map:M,bumpMap:P,bumpScale:.048,roughness:.92,metalness:.02}),woodClapboard:new Fe({map:O,bumpMap:k,bumpScale:.036,roughness:.86,metalness:.02}),plazaTile:new Fe({map:z,bumpMap:n,bumpScale:.026,roughness:.9,metalness:0}),marketCourtyard:new Fe({map:m,alphaMap:p,bumpMap:n,bumpScale:.02,transparent:!0,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),carouselFrieze:new Fe({map:Y,bumpMap:o,bumpScale:.018,roughness:.45,metalness:.42}),coachSideRed:new Fe({map:le,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14}),coachSideGreen:new Fe({map:Q,bumpMap:n,bumpScale:.018,roughness:.72,metalness:.14})},_e=new Ct({color:10373691,transparent:!0,opacity:.78});return{materials:ie,softDotMap:g,glowHaloMap:E,foldLineMaterial:_e,attachFoldLines(I,A){if(!I||!I.geometry)return;let F=new Wt(I.geometry,24),H=new Bt(F,_e);H.visible=!1,H.renderOrder=4,I.add(H),A.push(H)},dispose(){i.forEach(I=>I.dispose()),Object.values(ie).forEach(I=>I.dispose()),_e.dispose()}}}function An(i){return Math.max(0,Math.min(255,i))}var lo=new U;function On(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;lo.copy(e),lo[n]=0,lo.normalize();let c=.5*o/(o+a),h=1-lo.angleTo(i)/l;return Math.sign(lo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Za=class extends Ke{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new U,_=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=On(g,l,"z","y",r,n),d[p+1]=1-On(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),d[p+0]=1-On(g,l,"z","y",r,n),d[p+1]=1-On(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),d[p+0]=1-On(g,l,"x","z",r,e),d[p+1]=On(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-On(g,l,"x","z",r,e),d[p+1]=1-On(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-On(g,l,"x","y",r,e),d[p+1]=1-On(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),d[p+0]=On(g,l,"x","y",r,e),d[p+1]=1-On(g,l,"y","x",r,t);break}}};function pe(i,e,t,n=.04,s=2){let r=Math.min(i,e,t)*.42,o=Math.max(.002,Math.min(n,r));return new Za(i,e,t,s,o)}var xr=7.6,ei=10.2,kn=.28,zn=.14,Ci=.16;function Cf(i,e){let t=i.materials,n=new Se;n.name="craft-desk";let s=new R(new Aa(42,64),t.woodDesk);s.rotation.x=-Math.PI*.5,s.position.set(0,-.42,-.5),s.receiveShadow=!0,n.add(s),Mv(n,t,-8.95,-.4,2.55,.56),Dh(n,t,-8.75,-.27,-1.65,14262347,.38),Dh(n,t,-9.05,-.27,-2.55,4024915,.18),Dh(n,t,-8.65,-.27,-.85,10373691,.52),bv(n,t,-8.85,-.39,.55,.42),wv(n,t,8.85,-.31,2.75,-.58),Sv(n,t,8.95,.36,-2.15),Tv(n,t);let r=new Se;r.name="layer-book-casing";let o=Af(t,"right",e);r.add(o);let a=new Se;a.name="right-page-surface",a.position.set(0,0,0),r.add(a);let l=new Se;l.name="left-page-hinge",l.position.set(0,Ci,0);let c=new Se;c.position.set(0,-Ci,0);let h=Af(t,"left",e);c.add(h),l.add(c);let u=new Se;u.name="left-page-surface",u.position.set(0,-Ci,0),l.add(u),r.add(l);let d=new Se,f=new R(new Ke(.52,.14,ei+.62),t.bookCover);f.position.set(0,-kn-zn*.5,0),f.receiveShadow=!0,f.castShadow=!0,d.add(f);for(let x of[-3.4,-1.1,1.1,3.4]){let y=new R(new Ke(.54,.15,.15),t.bookSpineGold);y.position.set(0,-kn-zn*.5,x),d.add(y)}let g=new R(new Ke(zn,Ci*2+kn*2+zn,ei+.62),t.bookCover);g.position.set(-.08,Ci,0),g.visible=!1,d.add(g),r.add(d);let _=new Se;_.name="spine-vfold-center",_.position.set(0,Ci,0),r.add(_);let m=new R(new Lt(.18,ei-.12),t.kraft);m.rotation.x=-Math.PI/2,m.position.set(0,.002,0),m.receiveShadow=!0,r.add(m);let p=new R(new Ke(.24,.016,1.38),t.crimson);p.position.set(.02,-.26,ei*.5+.56),p.rotation.x=.16,p.castShadow=!0,r.add(p);function v(x){let y=Tf(x);return l.rotation.z=y.leftHingeRotZ,_.rotation.z=y.spineCenterRotZ,r.position.x=y.bookShiftX,g.visible=x<75,g.position.x=x<15?0:-.14,y}return{deskGroup:n,bookRoot:r,rightPageSurface:a,leftPageSurface:u,spineCenterGroup:_,leftHinge:l,updateOpenAngle:v}}function Af(i,e,t){let n=new Se,s=e==="right"?1:-1,r=xr+.36,o=ei+.6,a=s*(r*.5+.04),l=new R(pe(r,zn,o,.055,2),i.bookCover);l.position.set(a,-kn-zn*.5,0),l.castShadow=!0,l.receiveShadow=!0,n.add(l);let c=new R(pe(r+.03,.032,o+.03,.014,2),i.bookSpineGold);if(c.position.set(a,-kn-.014,0),n.add(c),e==="left"){let _=new R(new Ke(r-1.15,.024,o-1.35),i.bookSpineGold);_.position.set(a,-kn-zn-.008,0),n.add(_);let m=new R(new Ke(r-1.38,.03,o-1.58),i.bookCover);m.position.set(a,-kn-zn-.01,0),n.add(m);let p=new R(new De(1.05,1.05,.036,28),i.bookSpineGold);p.position.set(a,-kn-zn-.014,-.35),n.add(p);let v=new R(new De(.84,.84,.04,24),i.crimson);v.position.set(a,-kn-zn-.015,-.35),n.add(v)}for(let _ of[-1,1]){let m=new R(pe(.68,zn+.025,.68,.04,2),i.bookSpineGold);m.position.set(s*(r-.24),-kn-zn*.5,_*(o*.5-.26)),n.add(m)}let h=e==="left"?i.pageTopLeft:i.pageTopRight,u=[i.pageEdge,i.pageEdge,h,i.pageLinen,i.pageEdge,i.pageEdge],d=xr-.08,f=new R(new Ke(d,kn,ei),u);f.position.set(s*(d*.5+.08),-kn*.5,0),f.castShadow=!0,f.receiveShadow=!0,n.add(f);for(let _ of[.05,.11]){let m=new R(new Ke(d-_*.9,.028,ei-_*.5),i.paperSnow);m.position.set(s*(d*.5+.08),-_*1.4,0),m.receiveShadow=!0,n.add(m)}let g=new Bt(new Wt(f.geometry,30),new Ct({color:10373691,transparent:!0,opacity:.55}));return g.visible=!1,f.add(g),t.push(g),n}function Mv(i,e,t,n,s,r){let o=new Se;o.position.set(t,n,s),o.rotation.y=r;let a=new Ke(.16,.04,2.45),l=new R(a,e.metalDark);l.position.set(.08,.02,.65),l.rotation.y=-.13,l.castShadow=!0;let c=new R(a,e.metalDark);c.position.set(-.08,.055,.65),c.rotation.y=.13,c.castShadow=!0;let h=new kt(.38,.095,10,22),u=new R(h,e.scissorBlue);u.rotation.x=Math.PI/2,u.scale.set(1,1.18,1),u.position.set(-.36,.075,-.82),u.castShadow=!0;let d=new R(h,e.scissorBlue);d.rotation.x=Math.PI/2,d.scale.set(1,1.18,1),d.position.set(.36,.075,-.82),d.castShadow=!0;let f=new R(new De(.085,.085,.11,12),e.brass);f.position.set(0,.05,.12),o.add(l,c,u,d,f),i.add(o)}function bv(i,e,t,n,s,r){let o=new Se;o.position.set(t,n,s),o.rotation.y=r;for(let l=0;l<3;l++){let c=new R(new Ke(1.05,.024,.11),e.paperSnow);c.rotation.y=l*Math.PI/3,c.castShadow=!0,c.receiveShadow=!0,o.add(c)}let a=new R(new De(.18,.18,.026,6),e.paperSnow);o.add(a),i.add(o)}function Dh(i,e,t,n,s,r,o){let a=new Se;a.position.set(t,n,s),a.rotation.set(0,o,Math.PI/2);let l=new Fe({color:r,roughness:.72}),c=new R(new De(.15,.15,2.05,12),l);c.castShadow=!0;let h=new R(new _t(.15,.38,12),l);h.position.y=1.21;let u=new R(new De(.158,.158,1.25,12),e.kraft);a.add(c,h,u),i.add(a)}function wv(i,e,t,n,s,r){let o=new Se;o.position.set(t,n,s),o.rotation.set(0,r,Math.PI/2);let a=new R(new De(.12,.12,3,6),e.kraft);a.castShadow=!0;let l=new R(new _t(.12,.38,8),e.cottageWood);l.position.y=1.69;let c=new R(new _t(.04,.14,8),e.metalDark);c.position.y=1.82;let h=new R(new De(.125,.125,.22,10),e.brass);h.position.y=-1.52;let u=new R(new De(.12,.12,.22,10),e.crimson);u.position.y=-1.72,o.add(a,l,c,h,u),i.add(o)}function Sv(i,e,t,n,s){let r=new Se;r.position.set(t,n,s);let o=new R(new Qe(.76,18,14),e.cotton);o.castShadow=!0,o.receiveShadow=!0,r.add(o);let a=new kt(.77,.048,8,28);for(let h=0;h<6;h++){let u=new R(a,h%2===0?e.paperSnow:e.cotton);u.rotation.set(h*.72,h*.58,.35+h*.18),r.add(u)}let l=new _n([new U(.4,-.5,.45),new U(.95,-.68,.85),new U(1.3,-.72,1.28),new U(1.05,-.72,1.82)]),c=new R(new dr(l,18,.036,6,!1),e.paperSnow);r.add(c),i.add(r)}function Tv(i,e){let t=[{x:9,z:.4,w:2.15,d:1.65,r:.25,mat:e.kraft},{x:9.6,z:1.45,w:1.45,d:1.08,r:-.38,mat:e.paperSnow},{x:-9.1,z:1.35,w:1.65,d:1.2,r:-.26,mat:e.kraft},{x:-9.4,z:-.35,w:1.15,d:.85,r:.48,mat:e.paperSnow},{x:2.1,z:6.1,w:1.45,d:.88,r:.18,mat:e.kraft}];for(let n of t){let s=new R(new Ke(n.w,.032,n.d),n.mat);s.position.set(n.x,-.4,n.z),s.rotation.y=n.r,s.receiveShadow=!0,s.castShadow=!0,i.add(s)}}function Pf(i){let e='<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="\u7EB8\u827A\u63D2\u753B">',t="</svg>";switch(i){case"tree":return`${e}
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
      ${t}`}}var un=[{id:"tree",code:"01",name:"\u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811",shortName:"\u5723\u8BDE\u6811",category:"\u4E2D\u5FC3\u5730\u6807 \xB7 \u97F3\u4E50\u76D2",hotspotPos:[0,5.2,-.3],target:[0,2.2,-.3],cameraPos:[4.8,4.9,7.6],story:"\u8DE8\u5750\u4E8E\u7CBE\u88C5\u7ACB\u4F53\u4E66\u4E2D\u592E\u4E66\u810A\u4E0A\uFF0C\u7531 7 \u5C42\u624B\u98CE\u7434\u5361\u7EB8\u5C42\u53E0\u6491\u8D77\u3002\u7FFB\u5F00\u4E66\u9875\u65F6\u8936\u76B1\u5982\u7434\u98CE\u7BB1\u822C\u8212\u5C55\uFF0C\u9876\u7AEF\u70EB\u91D1\u4E94\u89D2\u661F\u968F\u516B\u97F3\u76D2\u65CB\u5F8B\u8F7B\u8F7B\u65CB\u8F6C\uFF0C\u6811\u4E0B\u6446\u6EE1\u624B\u5DE5\u624E\u5E26\u7684\u7EB8\u793C\u76D2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u653E\u5C04\u624B\u98CE\u7434\u94F0\u94FE \xB7 \u70EB\u91D1\u661F\u9970 \xB7 \u547C\u5438\u706F\u4E32",actionLabel:"\u594F\u54CD\u516B\u97F3\u76D2\u5E76\u65CB\u8F6C",actionKind:"tree-music",audioPos:[0,2,-.3],audioHint:"\u516B\u97F3\u76D2\u5723\u8BDE\u65CB\u5F8B \xB7 \u53D1\u6761\u8F7B\u54CD"},{id:"train",code:"02",name:"\u84B8\u6C7D\u7EB8\u677F\u5C0F\u706B\u8F66",shortName:"\u5C0F\u706B\u8F66",category:"\u52A8\u6001\u673A\u68B0 \xB7 \u8F68\u9053",hotspotPos:[-2,1.35,3.95],target:[-.8,.75,2.8],cameraPos:[-6.8,3.8,8.6],story:"\u91C7\u7528\u7EA2\u7EFF\u53CC\u8272\u74E6\u695E\u5361\u7EB8\u62FC\u642D\u800C\u6210\uFF0C\u914D\u5907\u8F66\u5934\u6696\u5149\u63A2\u7167\u706F\u3001\u5F80\u590D\u8054\u52A8\u9A71\u52A8\u8FDE\u6746\u4E0E\u4E24\u8282\u4EAE\u7A97\u5BA2\u8F66\u53A2\u3002\u6CBF\u7740\u4E66\u9875\u4E0A\u7684\u6298\u75D5\u6728\u8F68\u7F13\u7F13\u7A7F\u884C\uFF0C\u70DF\u56F1\u5410\u51FA\u84EC\u677E\u7684\u68C9\u82B1\u7EB8\u70DF\u56E2\u3002",craftNote:"\u5DE5\u827A\uFF1A\u95ED\u5408\u6837\u6761\u6298\u75D5\u8F68\u9053 \xB7 \u8FDE\u6746\u8F66\u8F6E \xB7 \u68C9\u82B1\u84B8\u6C7D",actionLabel:"\u62C9\u54CD\u84B8\u6C7D\u6C7D\u7B1B",actionKind:"train-whistle",audioPos:[-2,.8,3.8],audioHint:"\u84B8\u6C7D\u8282\u594F \xB7 \u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B"},{id:"cottage",code:"03",name:"\u7EB8\u96D5\u6696\u5FC3\u5C0F\u5C4B",shortName:"\u6696\u5FC3\u5C0F\u5C4B",category:"\u5EFA\u7B51\u4EA4\u4E92 \xB7 \u7FFB\u9876",hotspotPos:[4.48,2.25,-3.85],target:[4.2,.72,-3.85],cameraPos:[6.4,7.6,1.9],story:"\u56DB\u680B\u8986\u7740\u8C61\u7259\u96EA\u6BE1\u7684\u6696\u6728\u8272\u5C0F\u5C4B\u73AF\u62B1\u5723\u8BDE\u5E7F\u573A\u300203 \u53F7\u4E3B\u5C4B\u91C7\u7528\u53CC\u9762\u94F0\u94FE\u5C4B\u9876\u8BBE\u8BA1\u2014\u2014\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5373\u53EF\u6380\u5F00\u539A\u96EA\u5C4B\u9876\uFF0C\u7AA5\u89C1\u5C4B\u5185\u6E29\u6696\u8DF3\u52A8\u7684\u5FAE\u7F29\u58C1\u7089\u3001\u6276\u624B\u6905\u4E0E\u5723\u8BDE\u889C\u3002",craftNote:"\u5DE5\u827A\uFF1A\u53CC\u6298\u75D5\u7FFB\u76D6\u5C4B\u9876 \xB7 \u900F\u5149\u7A97\u819C \xB7 \u5FAE\u7F29\u58C1\u7089",actionLabel:"\u7FFB\u5F00/\u5408\u4E0A\u5C0F\u5C4B\u5C4B\u9876",actionKind:"cottage-roof",audioPos:[4.6,1.1,-1.75],audioHint:"\u6696\u7089\u67F4\u706B\u8F7B\u7206 \xB7 \u5BA4\u5185\u4F4E\u8BED"},{id:"market",code:"04",name:"\u7F8A\u6BDB\u6BE1\u51AC\u65E5\u5E02\u96C6",shortName:"\u51AC\u65E5\u5E02\u96C6",category:"\u7FA4\u843D\u7EC6\u8282 \xB7 \u644A\u4F4D",hotspotPos:[3.25,2.1,2.25],target:[3.25,.85,2.25],cameraPos:[7.4,4.2,7.6],story:"\u56DB\u5EA7\u7EA2\u767D\u4E0E\u68EE\u6797\u7EFF\u6761\u7EB9\u906E\u9633\u7BF7\u644A\u4F4D\u9519\u843D\u6392\u5F00\uFF0C\u7BF7\u9876\u8986\u96EA\u5E76\u914D\u5706\u5F27\u6CE2\u6D6A\u5782\u8FB9\u4E0E\u5F69\u8272\u4E09\u89D2\u7EB8\u65D7\u4E32\u3002\u67DC\u53F0\u4E0A\u6446\u7740\u70ED\u53EF\u53EF\u676F\u4E0E\u8774\u8776\u7ED3\u793C\u76D2\uFF0C\u6234\u7740\u7ED2\u7403\u6BDB\u7EBF\u5E3D\u7684\u7F8A\u6BDB\u6BE1\u6751\u6C11\u6B63\u51D1\u5728\u706F\u5F71\u4E0B\u4E92\u9053\u8282\u65E5\u795D\u798F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u538B\u5236\u7F8A\u6BDB\u6BE1\u6CE2\u6D6A\u7BF7\u5E03 \xB7 \u5F69\u65D7\u4E32 \xB7 \u67DC\u53F0\u5FAE\u7F29\u9053\u5177",actionLabel:"\u70B9\u4EAE\u5E02\u96C6\u4E32\u706F\u4E0E\u94C3\u58F0",actionKind:"market-cheer",audioPos:[3.05,.9,2.05],audioHint:"\u5E02\u96C6\u94DC\u94C3 \xB7 \u6E29\u6696\u8282\u65E5\u55A7\u56A3"},{id:"pond",code:"05",name:"\u51B0\u5C01\u6E9C\u51B0\u573A",shortName:"\u6E9C\u51B0\u573A",category:"\u666F\u89C2\u5207\u9762 \xB7 \u8F68\u8FF9",hotspotPos:[-3.05,1.4,2.05],target:[-3.05,.45,2.05],cameraPos:[-7.2,4.8,7.8],story:"\u4ECE\u5DE6\u4E66\u9875\u526A\u88C1\u51FA\u7684\u6709\u673A\u80BE\u5F62\u53CC\u5C42\u53E0\u7EB8\u51B0\u6E56\uFF0C\u56DB\u5468\u73AF\u7ED5\u6728\u6805\u680F\u3001\u957F\u6905\u4E0E\u590D\u53E4\u6696\u5149\u8DEF\u706F\u3002\u4E09\u4F4D\u6BDB\u6BE1\u6ED1\u51B0\u5C0F\u4EBA\u4EA4\u66FF\u8E6C\u51B0\u3001\u8212\u5C55\u53CC\u81C2\uFF0C\u6CBF\u76F8\u4F4D\u9519\u5F00\u7684\u82B1\u6837\u8F68\u8FF9\u8F7B\u76C8\u6ED1\u884C\u4E14\u6C38\u4E0D\u76F8\u649E\u3002",craftNote:"\u5DE5\u827A\uFF1A\u80BE\u5F62\u53CC\u5C42\u96EA\u5CB8 \xB7 \u53C2\u6570\u5316\u65E0\u78B0\u649E\u8F68\u8FF9 \xB7 \u590D\u53E4\u8DEF\u706F",actionLabel:"\u82B1\u6837\u6ED1\u51B0\u65CB\u8F6C\u52A0\u901F",actionKind:"pond-twirl",audioPos:[-3.05,.5,2.05],audioHint:"\u51B0\u5200\u5212\u51B0 \xB7 \u8F7B\u76C8\u98CE\u94C3\u58F0"},{id:"carousel",code:"06",name:"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66",shortName:"\u6728\u9A6C\u98CE\u8F66",category:"\u52A8\u529B\u5B66 \xB7 \u53CC\u673A\u5173",hotspotPos:[-4.15,2.1,-4.08],target:[-4.15,.9,-4.08],cameraPos:[-8.2,4.6,2.8],story:"\u5E7F\u573A\u897F\u4FA7\u77D7\u7ACB\u7740\u516B\u89D2\u6761\u7EB9\u9876\u68DA\u7684\u7EB8\u827A\u65CB\u8F6C\u6728\u9A6C\uFF0C\u516D\u5339\u5C0F\u9A6C\u968F\u4E50\u5F8B\u4E0A\u4E0B\u8D77\u4F0F\uFF1B\u4E1C\u540E\u65B9\u96EA\u4E18\u4E0A\u7684\u56DB\u53F6\u6728\u683C\u98CE\u8F66\u501F\u7740\u51AC\u65E5\u5FAE\u98CE\u7F13\u7F13\u8F6C\u52A8\uFF0C\u5171\u540C\u6784\u6210\u7ACB\u4F53\u4E66\u7684\u7AE5\u8BDD\u673A\u68B0\u5FC3\u810F\u3002",craftNote:"\u5DE5\u827A\uFF1A\u5206\u5C42\u5706\u9525\u4F1E\u9876 \xB7 \u66F2\u67C4\u4E0A\u4E0B\u8D77\u4F0F \xB7 \u56DB\u53F6\u98CE\u8F6E",actionLabel:"\u5F00\u542F\u6728\u9A6C\u534E\u5C14\u5179\u52A0\u901F",actionKind:"carousel-boost",audioPos:[-3.9,1.2,-1.65],audioHint:"\u6E38\u56ED\u98CE\u7434 \xB7 \u9F7F\u8F6E\u8F7B\u8F6C\u58F0"}],sn=[{id:"book",name:"01 \xB7 \u7CBE\u88C5\u4E66\u58F3\u4E0E\u4E66\u810A",offsetY:0,labelPos:[3.2,.2,3.8]},{id:"terrain",name:"02 \xB7 \u6298\u75D5\u5730\u5F62\u4E0E\u51B0\u6E56\u5207\u5C42",offsetY:.95,labelPos:[-3.8,1.2,2]},{id:"arch",name:"03 \xB7 \u5C0F\u5C4B\u3001\u5E02\u96C6\u4E0E\u56F4\u680F\u7FA4",offsetY:2.1,labelPos:[3.8,2.5,-.8]},{id:"tree",name:"04 \xB7 \u4E2D\u5FC3\u624B\u98CE\u7434\u5723\u8BDE\u6811",offsetY:3.4,labelPos:[0,5.2,-.3]},{id:"kinetic",name:"05 \xB7 \u5C0F\u706B\u8F66\u4E0E\u6ED1\u51B0\u4EBA",offsetY:4.5,labelPos:[-3.4,4.8,2.4]},{id:"fx",name:"06 \xB7 \u98D8\u96EA\u7C92\u5B50\u4E0E\u5149\u6655\u5C42",offsetY:5.6,labelPos:[2.4,5.9,0]}];function Gn(i,e,t,n,s=.008,r){let o=new R(new Lt(t,n),e.contactShadow);o.rotation.x=-Math.PI*.5,o.position.y=s,o.renderOrder=1,r&&r(o),i.add(o)}function co(i){let e=new Se;for(let t of[-.06,.06]){let n=new R(pe(.68,.042,.095,.015,2),i.woodClapboard);n.position.set(0,.16,t),n.castShadow=!0,e.add(n)}for(let t of[.25,.34]){let n=new R(pe(.68,.055,.036,.014,2),i.woodClapboard);n.position.set(0,t,-.1),n.rotation.x=-.14,e.add(n)}for(let t of[-.28,.28]){let n=new R(pe(.052,.18,.22,.016,2),i.barkDark);n.position.set(t,.09,0);let s=new R(pe(.048,.038,.22,.014,2),i.barkDark);s.position.set(t,.24,0);let r=new R(pe(.044,.24,.044,.014,2),i.barkDark);r.position.set(t,.26,-.1),r.rotation.x=-.14,e.add(n,s,r)}return e}function Ka(i,e,t){let n=new Se,s=new R(new De(.072,.105,.14,6),i.metalDark);s.position.y=.07;let r=new R(new De(.052,.068,.08,6),i.metalDark);r.position.y=.17;let o=new R(new De(.028,.04,.88,6),i.metalDark);o.position.y=.62,o.castShadow=!0;let a=new R(new De(.115,.06,.05,6),i.metalDark);a.position.y=1.05;let l=i.lanternBulb.clone();e.push({mat:l,day:.22,night:2.6});let c=new R(new De(.1,.078,.18,6),l);c.position.y=1.16;for(let d=0;d<6;d++){let f=d/6*Math.PI*2,g=new R(new Ke(.012,.2,.012),i.metalDark);g.position.set(Math.cos(f)*.095,1.16,Math.sin(f)*.095),n.add(g)}let h=new R(new _t(.155,.12,6),i.metalDark);h.position.y=1.3;let u=new R(new Qe(.024,6,6),i.brass);return u.position.y=1.38,n.add(s,r,o,a,c,h,u),n}function Nh(i,e,t){let n=new Se,s=new Fe({color:e,roughness:.92}),r=new R(pe(.052,.16,.058,.016,1),i.twilightBlue);r.position.set(-.045,.08,0);let o=new R(pe(.052,.16,.058,.016,1),i.twilightBlue);if(o.position.set(.045,.08,0),t){let m=new Ke(.016,.024,.16),p=new R(m,i.paperSnow);p.position.set(0,-.08,.025);let v=p.clone();r.add(p),o.add(v)}let a=new R(new _t(.125,.34,10),s);a.position.y=.28,a.castShadow=!0;let l=new R(pe(.048,.2,.048,.016,1),s);l.position.set(-.13,.32,0),l.rotation.z=t?.65:.3;let c=new R(pe(.048,.2,.048,.016,1),s);c.position.set(.13,.32,0),c.rotation.z=t?-.65:-.3;let h=new R(new Qe(.09,10,10),i.kraft);h.position.y=.51,h.castShadow=!0;let u=new R(new _t(.1,.15,10),s);u.position.y=.62;let d=new R(new kt(.092,.018,6,10),i.cotton);d.rotation.x=Math.PI*.5,d.position.y=.56;let f=new R(new Qe(.036,6,6),i.cotton);f.position.y=.7;let g=new R(new kt(.082,.024,6,12),i.cotton);g.rotation.x=Math.PI*.5,g.position.y=.44;let _=new R(pe(.04,.16,.022,.008,1),i.cotton);return _.position.set(.06,.37,-.08),_.rotation.x=.25,n.add(r,o,a,l,c,h,u,d,f,g,_),{root:n,legL:r,legR:o,armL:l,armR:c}}function ji(i,e,t,n){let s=t*2,r=[],o=[0,e*.5,0],a=-e*.5,l=[];for(let h=0;h<s;h++){let u=h/s*Math.PI*2,d=h%2===0?i:i*n,f=a+(h%2===0?-.055:.075);l.push([Math.cos(u)*d,f,Math.sin(u)*d])}for(let h=0;h<s;h++){let u=l[h],d=l[(h+1)%s];r.push(...o,...d,...u),r.push(0,a+.05,0,...u,...d)}let c=new at;return c.setAttribute("position",new st(r,3)),c.computeVertexNormals(),c}function If(i,e,t){let n=new Wi;for(let r=0;r<10;r++){let o=r*Math.PI/5+Math.PI/2,a=r%2===0?i:e,l=Math.cos(o)*a,c=Math.sin(o)*a;r===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();let s=new Xi(n,{depth:t,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});return s.center(),s}function Lf(i,e,t,n,s,r,o,a,l,c){let h=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],u=null,d=null,f=null,g=null;return h.forEach((_,m)=>{let p=new Se;p.position.set(_.x,.16,_.z),p.rotation.y=_.rot,p.scale.setScalar(_.scale),l(p,_.interactive?"cottage-03":`cottage-${m}`,"cottage",["terrain"],.06),Gn(p,t,2.35,1.98,.01,c);let v=1.72,x=1.06,y=1.36,E=.18,b=new R(pe(v+.16,.2,y+.16,.045,2),t.stonePlinth);b.position.y=.1,b.castShadow=!0,b.receiveShadow=!0,p.add(b);let S=new R(pe(.56,.075,.22,.02,2),t.stonePlinth);S.position.set(0,.038,y*.5+.13);let T=new R(pe(.5,.09,.16,.022,2),t.stonePlinth);if(T.position.set(0,.11,y*.5+.08),p.add(S,T),_.interactive){let Ee=new R(pe(v,x,.11,.03,2),t.tudorWall);Ee.position.set(0,E+x*.5,y*.5-.11*.5);let ke=new R(pe(v,x,.11,.03,2),t.tudorWall);ke.position.set(0,E+x*.5,-y*.5+.11*.5);let K=new R(pe(.11,x,y-.11*2,.03,2),t.tudorWall);K.position.set(-v*.5+.11*.5,E+x*.5,0);let se=new R(pe(.11,x,y-.11*2,.03,2),t.tudorWall);se.position.set(v*.5-.11*.5,E+x*.5,0);let Me=new R(pe(v-.1,.055,y-.1,.018,2),t.woodClapboard);Me.position.set(0,E+.028,0),[Ee,ke,K,se,Me].forEach(tt=>{tt.castShadow=!0,tt.receiveShadow=!0,p.add(tt)});let Ie=new R(new Ke(v-.24,.28,.02),t.woodClapboard);Ie.position.set(0,E+.18,-y*.5+.115),p.add(Ie);let Ae=new R(new De(.46,.46,.02,20),t.crimson);Ae.position.set(.06,E+.065,.12);let Ze=new R(new De(.36,.36,.024,20),t.kraft);Ze.position.set(.06,E+.067,.12);let Ve=new R(new De(.24,.24,.028,20),t.feltGreen);Ve.position.set(.06,E+.069,.12),p.add(Ae,Ze,Ve);let ht=new R(pe(.56,.62,.26,.036,2),t.brick);ht.position.set(-.22,E+.33,-y*.5+.23);let L=new R(pe(.68,.075,.32,.024,2),t.barkDark);L.position.set(-.22,E+.66,-y*.5+.24);for(let tt of[-.18,0,.18]){let bt=new R(pe(.068,.13,.044,.018,2),t.crimson);bt.position.set(-.22+tt,E+.55,-y*.5+.38);let Gt=new R(pe(.082,.036,.052,.012,2),t.cotton);Gt.position.set(-.22+tt,E+.61,-y*.5+.38),p.add(bt,Gt)}for(let tt of[-.24,.24]){let bt=new R(new De(.024,.024,.11,8),t.paperSnow);bt.position.set(-.22+tt,E+.74,-y*.5+.24);let Gt=new R(new Qe(.02,6,6),t.lanternBulb);Gt.position.set(-.22+tt,E+.81,-y*.5+.24),p.add(bt,Gt)}let te=new R(pe(.3,.24,.08,.025,2),new yt({color:3086350}));te.position.set(-.22,E+.18,-y*.5+.34);let W=new R(new De(.036,.036,.22,6),t.barkDark);W.rotation.z=Math.PI*.5,W.position.set(-.22,E+.12,-y*.5+.37),f=new R(new _t(.11,.26,6),new yt({color:16747563})),f.position.set(-.22,E+.22,-y*.5+.37),g=new R(new _t(.065,.18,6),new yt({color:16770168})),g.position.set(-.22,E+.2,-y*.5+.38),d=new Qt(16751421,.8,4,1.5),d.position.set(-.1,E+.56,0),p.add(ht,L,te,W,f,g,d);let re=(tt,bt,Gt,Ms,br,go,ol)=>{let bs=new Se;bs.position.set(tt,bt,Gt),bs.rotation.y=Ms;let N=new R(pe(br,go,.03,.008,1),t.goldFoil),j=new R(new Lt(br-.06,go-.06),ol);j.position.z=.017,bs.add(N,j),p.add(bs)};re(-.22,E+.87,-y*.5+.125,0,.32,.22,t.ice),re(v*.5-.125,E+.72,-.26,-Math.PI*.5,.22,.18,t.kraft),re(v*.5-.125,E+.74,.04,-Math.PI*.5,.2,.22,t.feltGreenLight),re(v*.5-.125,E+.54,.28,-Math.PI*.5,.22,.16,t.crimson);let Te=new Se;Te.position.set(.5,E+.06,-.34);let Re=new R(new De(.035,.045,.12,6),t.barkDark);Re.position.y=.06;let ze=new R(new _t(.18,.26,7),t.feltGreen);ze.position.y=.22;let ft=new R(new _t(.13,.24,7),t.feltGreenLight);ft.position.y=.38;let Ft=new R(new Pa(.04,0),t.goldFoil);Ft.position.y=.53,Te.add(Re,ze,ft,Ft);for(let tt=0;tt<4;tt++){let bt=tt/4*Math.PI*2,Gt=new R(new Qe(.022,6,6),tt%2===0?t.lanternBulb:t.crimson);Gt.position.set(Math.cos(bt)*.11,.26+tt%2*.08,Math.sin(bt)*.11),Te.add(Gt)}p.add(Te);let lt=new Se,rn=new R(pe(.32,.16,.28,.05,2),t.crimson);rn.position.y=.08;let on=new R(pe(.32,.3,.09,.042,2),t.crimson);on.position.set(0,.24,-.09);let ci=new R(pe(.16,.12,.055,.025,2),t.kraft);ci.position.set(0,.2,-.02),ci.rotation.x=-.25;for(let tt of[-.155,.155]){let bt=new R(pe(.068,.19,.26,.028,2),t.crimson);bt.position.set(tt,.15,0),lt.add(bt)}lt.add(rn,on,ci),lt.position.set(.46,E+.06,.16),lt.rotation.y=-.85,p.add(lt);let Ii=new R(new De(.18,.15,.2,12),t.barkDark);Ii.position.set(.04,E+.16,.14);let Pn=new R(new De(.075,.065,.02,10),t.paperSnow);Pn.position.set(.02,E+.27,.12);let Le=new R(new De(.036,.03,.065,8),t.crimson);Le.position.set(.12,E+.29,.17);let Tt=new R(new De(.036,.03,.065,8),t.paperSnow);Tt.position.set(-.04,E+.29,.21),p.add(Ii,Pn,Le,Tt);for(let tt=-3;tt<=3;tt++){let bt=new R(new Qe(.026,6,6),t.lanternBulb);bt.position.set(tt*.21,E+.96-Math.cos(tt*.45)*.04,-y*.5+.14),p.add(bt)}let Ge=new Bt(new Wt(new Ke(v,x,y),24),new Ct({color:10373691,transparent:!0,opacity:.72}));Ge.position.y=E+x*.5,Ge.visible=!1,p.add(Ge),n.push(Ge)}else{let me=new R(pe(v,x,y,.055,2),t.tudorWall);me.position.y=E+x*.5,me.castShadow=!0,me.receiveShadow=!0,p.add(me);let Ee=new Bt(new Wt(new Ke(v,x,y),24),new Ct({color:10373691,transparent:!0,opacity:.58}));Ee.position.y=E+x*.5,Ee.visible=!1,p.add(Ee),n.push(Ee)}for(let me of[-v*.5,v*.5])for(let Ee of[-y*.5,y*.5]){let ke=new R(pe(.105,x+.04,.105,.024,2),t.barkDark);ke.position.set(me,E+x*.5,Ee),p.add(ke)}let w=new R(pe(v+.06,.072,.08,.02,2),t.barkDark);w.position.set(0,E+x-.04,y*.5+.01);let M=w.clone();M.position.z=-y*.5-.01;let P=new R(pe(v+.07,.055,y+.07,.018,2),t.barkDark);P.position.set(0,E+.028,0),p.add(w,M,P);for(let me of[-1,1]){let Ee=new R(pe(.05,x,.06,.014,1),t.barkDark);Ee.position.set(me*(v*.5+.015),E+x*.5,0),p.add(Ee);for(let ke of[-.46,.46]){let K=new R(pe(.048,.86,.048,.014,1),t.barkDark);K.position.set(me*(v*.5+.015),E+x*.54,ke>0?.34:-.34),K.rotation.x=ke,p.add(K)}}let O=new R(pe(.46,.64,.065,.028,2),t.barkDark);O.position.set(0,E+.32,y*.5+.02);let k=new R(pe(.36,.56,.062,.022,2),t.woodClapboard);k.position.set(0,E+.29,y*.5+.036);let z=new R(new Qe(.026,8,8),t.goldFoil);z.position.set(.11,E+.28,y*.5+.075);let Y=new R(pe(.56,.055,.22,.018,2),t.shingleRoof);Y.position.set(0,E+.66,y*.5+.1),Y.rotation.x=.22;let q=new R(pe(.54,.068,.18,.03,2),t.paperSnow);q.position.set(0,E+.71,y*.5+.09),q.rotation.x=.22;for(let me of[-.22,.22]){let Ee=new R(pe(.04,.16,.04,.01,1),t.barkDark);Ee.position.set(me,E+.59,y*.5+.08),Ee.rotation.x=-.6,p.add(Ee)}let le=new R(new kt(.095,.03,8,14),t.feltGreen);le.position.set(0,E+.44,y*.5+.076);let Q=new R(pe(.085,.05,.03,.012,1),t.crimson);Q.position.set(0,E+.525,y*.5+.084);let ue=t.lanternBulb.clone();s.push({mat:ue,day:.25,night:2.5});let ge=new R(new Qe(.044,8,8),ue);ge.position.set(.28,E+.56,y*.5+.086),p.add(O,k,z,Y,q,le,Q,ge);let de=t.windowGlow.clone();s.push({mat:de,day:.32,night:2.5});let $=(me,Ee,ke,K,se=1)=>{let Me=new Se;Me.position.set(me,Ee,ke),Me.rotation.y=K,Me.scale.setScalar(se);let Ie=new R(pe(.4,.4,.038,.018,2),t.paperSnow),Ae=new R(new Lt(.3,.3),de);Ae.position.z=.021;let Ze=new R(pe(.32,.026,.026,.008,1),t.barkDark);Ze.position.z=.026;let Ve=new R(pe(.026,.32,.026,.008,1),t.barkDark);Ve.position.z=.026;let ht=new R(pe(.46,.07,.11,.028,2),t.paperSnow);ht.position.set(0,-.2,.035);for(let L of[-.23,.23]){let te=new R(pe(.09,.35,.034,.014,2),t.feltGreen);te.position.set(L,0,.018),Me.add(te)}Me.add(Ie,Ae,Ze,Ve,ht),p.add(Me)};$(-.54,E+.56,y*.5+.022,0),$(.54,E+.56,y*.5+.022,0),$(v*.5+.022,E+.56,0,Math.PI*.5),$(-v*.5-.022,E+.56,0,-Math.PI*.5);for(let me=0;me<3;me++){let Ee=new R(new De(.048,.048,.28,6),t.barkDark);Ee.rotation.x=Math.PI*.5,Ee.position.set(-v*.5-.07,E+.055+(me===2?.07:0),.32+(me===1?.1:me===2?.05:0)),p.add(Ee)}let Ue=new Se;Ue.position.set(0,E+x,_.interactive?-y*.5:0);let ie=new Se;ie.position.set(0,0,_.interactive?y*.5:0);let _e=new Wi;_e.moveTo(-y*.5,0),_e.lineTo(0,.72),_e.lineTo(y*.5,0),_e.closePath();let I=new Xi(_e,{depth:.08,bevelEnabled:!1});I.rotateY(Math.PI*.5);for(let me of[-1,1]){let Ee=new R(I,t.tudorWall);Ee.position.set(me*(v*.5-.04)-.04,0,0),ie.add(Ee);let ke=new R(pe(.05,.64,.05,.012,1),t.barkDark);ke.position.set(me*(v*.5+.012),.32,0),ie.add(ke);let K=new R(new Lt(.18,.2),de);K.position.set(me*(v*.5+.025),.3,0),K.rotation.y=me>0?Math.PI*.5:-Math.PI*.5,ie.add(K)}if(_.interactive)for(let me=-2;me<=2;me++){let Ee=new R(pe(.06,.06,1,.012,1),t.barkDark);Ee.position.set(me*.38,.38,-.34),Ee.rotation.x=-.68;let ke=Ee.clone();ke.position.z=.34,ke.rotation.x=.68,ie.add(Ee,ke)}let A=1.18,F=.7,H=v+.36,G=new R(pe(H,.075,A,.022,2),t.shingleRoof);G.position.set(0,.38,-.44),G.rotation.x=-F,G.castShadow=!0,G.receiveShadow=!0;let Z=new R(pe(H,.075,A,.022,2),t.shingleRoof);Z.position.set(0,.38,.44),Z.rotation.x=F,Z.castShadow=!0,Z.receiveShadow=!0,ie.add(G,Z);let V=new R(pe(H+.04,.09,.09,.02,2),t.barkDark);V.position.y=.76,ie.add(V);let X=new R(pe(H+.03,.088,.84,.04,2),t.paperSnow);X.position.set(0,.53,-.37),X.rotation.x=-F,X.castShadow=!0,X.receiveShadow=!0;let D=new R(pe(H+.03,.088,.84,.04,2),t.paperSnow);D.position.set(0,.53,.37),D.rotation.x=F,D.castShadow=!0,D.receiveShadow=!0;let ce=new R(new De(.085,.085,H+.08,12),t.paperSnow);ce.rotation.z=Math.PI*.5,ce.position.y=.83,ie.add(X,D,ce);for(let me=-3;me<=3;me++)for(let Ee of[-1,1]){let ke=new R(new Qe(.095,8,6),t.paperSnow);ke.scale.set(1.3,.58,.85),ke.position.set(me*.28,.28+Math.abs(me)%2*.04,Ee*.61),ie.add(ke)}let ne=new Se;ne.position.set(0,.44,y*.28);let be=new R(pe(.44,.36,.44,.032,2),t.tudorWall),xe=new R(new Lt(.22,.22),de);xe.position.set(0,0,.226);let He=new R(new Ke(.23,.02,.02),t.barkDark);He.position.set(0,0,.232);let Ce=new R(new Ke(.02,.23,.02),t.barkDark);Ce.position.set(0,0,.232);let B=new R(new _t(.36,.24,4),t.shingleRoof);B.position.set(0,.28,.02),B.rotation.y=Math.PI*.25;let C=new R(new _t(.32,.21,4),t.paperSnow);C.position.set(0,.33,.04),C.rotation.y=Math.PI*.25,ne.add(be,xe,He,Ce,B,C),ie.add(ne);let ee=new R(pe(.32,.38,.32,.03,2),t.brick);ee.position.set(.52,.56,-.22),ee.castShadow=!0;let he=new R(pe(.26,.36,.26,.028,2),t.brick);he.position.set(.52,.88,-.22),he.castShadow=!0;let ve=new R(pe(.34,.075,.34,.024,2),t.stonePlinth);ve.position.set(.52,1.08,-.22);for(let me of[-.06,.06]){let Ee=new R(new De(.04,.048,.12,8),t.crimson);Ee.position.set(.52+me,1.15,-.22),ie.add(Ee)}let fe=new R(pe(.3,.045,.18,.02,2),t.paperSnow);fe.position.set(.52,1.12,-.16),ie.add(ee,he,ve,fe);let Oe=new ut;if(Oe.position.set(.52,1.22,-.22),ie.add(Oe),o.push(Oe),Ue.add(ie),p.add(Ue),_.interactive){u=Ue;let me=new Qt(16758100,.15,4.6,1.8);me.position.set(0,E+.72,1.18),p.add(me),r.push({light:me,day:0,night:1.8}),a(p,"cottage")}_.parent.add(p)}),{update(_,m,p){if(u&&(u.rotation.x=-_*.98),f&&g&&d){let v=.85+Math.sin(m*14)*.14+Math.cos(m*21)*.08;f.scale.set(1,v,1),g.scale.set(1,.8+v*.25,1),d.intensity=(.9+p*2.1+_*2.4)*v}}}}function Df(i,e,t,n,s,r,o,a){let l=new Se;l.position.set(3.25,.06,2.25);let c=[{x:-.82,z:-.55,rot:.16,red:!0},{x:.72,z:-.62,rot:-.16,red:!1},{x:-.78,z:.65,rot:2.9,red:!1},{x:.8,z:.58,rot:-2.75,red:!0}],h=[];c.forEach((m,p)=>{let v=new Se;v.position.set(m.x,0,m.z),v.rotation.y=m.rot,o(v,`market-stall-${p}`,"market",["terrain"],.05),Gn(v,e,1.56,1,.008,a);let x=new R(pe(1.18,.44,.58,.036,2),e.woodClapboard);x.position.y=.22,x.castShadow=!0,x.receiveShadow=!0;let y=new R(pe(1.26,.065,.66,.025,2),e.kraft);y.position.y=.46;let E=new R(pe(1.1,.52,.05,.014,1),e.woodClapboard);E.position.set(0,.72,-.25),v.add(x,y,E);for(let ge of[.64,.84]){let de=new R(pe(1.04,.038,.14,.012,1),e.barkDark);de.position.set(0,ge,-.18),v.add(de);for(let $=-1;$<=1;$++){let Ue=ge>.7?new R(new De(.044,.044,.1,8),$===0?e.goldFoil:$<0?e.crimson:e.feltGreen):new R(pe(.11,.1,.1,.018,1),$===0?e.crimson:$<0?e.kraft:e.feltGreen);Ue.position.set($*.28,ge+.07,-.18),v.add(Ue)}}let b=pe(.065,.98,.065,.018,2);for(let[ge,de]of[[-.53,-.24],[.53,-.24],[-.53,.24],[.53,.24]]){let $=new R(b,e.barkDark);$.position.set(ge,.49,de),v.add($)}for(let ge of[-.53,.53]){let de=new R(pe(.05,.05,.54,.012,1),e.barkDark);de.position.set(ge,.96,0),v.add(de)}let S=m.red?e.awningTri:e.awningGreen,T=new R(pe(1.36,.08,.58,.032,2),S);T.position.set(0,1.07,.22),T.rotation.x=.42,T.castShadow=!0;let w=new R(pe(1.36,.08,.54,.032,2),S);w.position.set(0,1.07,-.2),w.rotation.x=-.42,w.castShadow=!0;let M=new R(pe(1.38,.068,.085,.024,2),e.paperSnow);M.position.set(0,1.19,.01);let P=new R(pe(.56,.062,.28,.028,2),e.paperSnow);P.position.set(-.34,1.13,-.14),P.rotation.x=-.42,v.add(T,w,M,P);for(let ge=-3;ge<=3;ge++){let de=new R(new De(.09,.09,.038,10),ge%2===0?m.red?e.crimson:e.feltGreen:e.paperSnow);de.rotation.x=Math.PI*.5,de.position.set(ge*.18,.91,.46),v.add(de)}for(let ge of[-.14,.14]){let de=new R(new Ke(.028,.14,.028),e.barkDark);de.position.set(ge,1.22,.04),v.add(de)}let O=new R(pe(.42,.17,.038,.014,2),e.marketSign);O.position.set(0,1.3,.04),v.add(O);let k=new R(pe(.16,.15,.15,.022,1),e.crimson);k.position.set(-.34,.565,.02);let z=new R(pe(.175,.165,.032,.008,1),e.goldFoil);k.add(z);let Y=new R(pe(.15,.13,.15,.02,1),e.goldFoil);Y.position.set(-.08,.555,.05);let q=new R(new De(.052,.042,.1,8),e.paperSnow);q.position.set(.22,.54,.02);let le=new R(new De(.052,.042,.1,8),e.crimson);le.position.set(.38,.54,-.02),v.add(k,Y,q,le);let Q=new R(pe(1.16,.095,.085,.038,2),e.feltGreen);Q.position.set(0,.34,.31);for(let ge of[-.38,-.18,0,.18,.38]){let de=new R(new Qe(.03,6,6),Math.abs(ge)===.18?e.lanternBulb:e.crimson);de.position.set(ge,.34,.355),v.add(de)}v.add(Q);for(let ge=-2;ge<=2;ge++){let de=new Fe({color:16770208,emissive:16757575,emissiveIntensity:.7,roughness:.3});h.push(de),n.push({mat:de,day:.22,night:2.3});let $=new R(new Qe(.04,6,6),de);$.position.set(ge*.24,.87,.44),v.add($)}let ue=new Bt(new Wt(x.geometry,24),new Ct({color:10373691,transparent:!0,opacity:.65}));ue.visible=!1,x.add(ue),t.push(ue),l.add(v)});let u=[10373691,14262347,4024915,16117739],d=(m,p,v)=>{let x=new _n([m,p,v]);l.add(new Sn(new at().setFromPoints(x.getPoints(16)),new Ct({color:7096368})));for(let y=1;y<=5;y++){let E=x.getPoint(y/6),b=new R(new _t(.068,.14,3),new Fe({color:u[y%u.length],roughness:.85}));b.position.set(E.x,E.y-.06,E.z),b.rotation.z=Math.PI,l.add(b)}};d(new U(-1.18,1,-.45),new U(-.26,.78,-.3),new U(.58,1,-.7)),d(new U(-.7,1,.82),new U(.24,.78,.56),new U(1.16,1,.54));let f=[];[[-.12,.08,10373691],[.28,.24,4024915],[-1.45,.35,14262347],[.92,-.05,2307142],[.06,-.52,10373691],[-.22,.62,4024915]].forEach(([m,p,v],x)=>{let y=Nh(e,v,!1);y.root.position.set(m,0,p),y.root.rotation.y=x*1.05,l.add(y.root),f.push(y)});let _=new Qt(16758876,0,5.2,1.7);return _.position.set(0,1.32,0),l.add(_),s.push({light:_,day:0,night:2.3}),r(l,"market"),i.add(l),{woodPoles:[],update(m,p,v){f.forEach((x,y)=>{let E=v?.16:.04,b=v?9.5:2.1;x.root.rotation.z=Math.sin(m*b+y*1.4)*E,x.root.position.y=v?Math.abs(Math.sin(m*8+y))*.09:0}),v?h.forEach((x,y)=>{x.emissiveIntensity=1.6+Math.sin(m*16+y*.8)*1.1}):h.forEach(x=>{x.emissiveIntensity=qe(.25,2.3,p)})}}}function Nf(i,e,t,n,s,r){let o=new Se;o.position.set(-4.15,.12,-4.08),o.scale.setScalar(.65),s(o,"carousel","carousel",["terrain"],.08),Gn(o,e,3,3,.008,r);let a=new R(new De(1.26,1.34,.18,8),e.woodClapboard);a.position.y=.09,a.castShadow=!0,a.receiveShadow=!0;let l=new R(new De(1.16,1.2,.12,8),e.goldFoil);l.position.y=.22,o.add(a,l);let c=new Se;c.position.y=.28,o.add(c);let h=new R(new De(.14,.18,1.56,8),e.goldFoil);h.position.y=.78,c.add(h);let u=new R(new De(1.27,1.27,.28,8,1,!0),e.carouselFrieze);u.position.y=1.46,c.add(u);let d=new R(new kt(1.29,.042,8,8),e.goldFoil);d.rotation.x=Math.PI*.5,d.rotation.z=Math.PI/8,d.position.y=1.6;let f=d.clone();f.position.y=1.32,c.add(d,f);let g=new R(new _t(1.36,.82,8),e.awningTri);g.position.y=2.02,g.castShadow=!0,c.add(g);let _=new R(new Qe(.13,10,10),e.goldFoil);_.position.y=2.48;let m=new R(new _t(.055,.18,8),e.goldFoil);m.position.y=2.62,c.add(_,m);let p=new Bt(new Wt(g.geometry,20),new Ct({color:10373691,transparent:!0,opacity:.65}));p.visible=!1,g.add(p),t.push(p);let v=[];for(let y=0;y<16;y++){let E=y/16*Math.PI*2,b=new Fe({color:16773058,emissive:16758860,emissiveIntensity:.85});v.push(b);let S=new R(new Qe(.048,6,6),b);S.position.set(Math.cos(E)*1.29,1.32,Math.sin(E)*1.29);let T=new R(new Qe(.04,6,6),b);T.position.set(Math.cos(E)*1.2,.01,Math.sin(E)*1.2),c.add(S,T)}let x=[];for(let y=0;y<6;y++){let E=y/6*Math.PI*2,b=.82,S=new R(new De(.022,.022,1.36,6),e.brass);S.position.set(Math.cos(E)*b,.68,Math.sin(E)*b),c.add(S);let T=new Se,w=y%2===0?e.paperSnow:e.kraft,M=new R(pe(.15,.17,.38,.06,2),w),P=new R(pe(.12,.22,.13,.045,2),w);P.position.set(0,.14,.14),P.rotation.x=.35;let O=new R(pe(.11,.12,.19,.045,2),w);O.position.set(0,.23,.23),O.rotation.x=.2;let k=new R(pe(.05,.16,.06,.02,2),e.goldFoil);k.position.set(0,.19,.09);let z=new R(pe(.05,.14,.05,.02,2),e.goldFoil);z.position.set(0,.02,-.2),z.rotation.x=.4;let Y=new R(pe(.175,.072,.175,.03,2),y%2===0?e.crimson:e.feltGreen);Y.position.y=.1;let q=pe(.045,.18,.048,.018,2);for(let[le,Q,ue]of[[-.04,.12,-.45],[.04,.12,-.25],[-.04,-.12,.45],[.04,-.12,.25]]){let ge=new R(q,w);ge.position.set(le,-.12,Q),ge.rotation.x=ue,T.add(ge)}T.add(M,P,O,k,z,Y),T.position.set(Math.cos(E)*b,.44,Math.sin(E)*b),T.rotation.y=-E,c.add(T),x.push({group:T,phase:y*1.05})}return n(o,"carousel"),i.add(o),{update(y,E,b,S){c.rotation.y=y,x.forEach(T=>{T.group.position.y=.44+Math.sin(y*2.5+T.phase)*.16}),v.forEach((T,w)=>{let M=S?(Math.sin(E*18+w*.9)*.5+.5)*2.2:0;T.emissiveIntensity=qe(.32,2.2,b)+M})}}}function Uf(i,e,t,n,s,r){let o=new Se;o.position.set(6.55,.02,-3.95),o.rotation.y=-.65,o.scale.setScalar(.76),s(o,"windmill","windmill",["terrain"],.08),Gn(o,e,1.85,1.85,.008,r);let a=new R(new De(.62,.72,.24,8),e.stonePlinth);a.position.y=.12;let l=new R(new De(.36,.58,1.85,8),e.woodClapboard);l.position.y=1.12,l.castShadow=!0,l.receiveShadow=!0;for(let E=0;E<8;E++){let b=E/8*Math.PI*2+Math.PI/8,S=new R(new Ke(.045,1.86,.045),e.barkDark);S.position.set(Math.cos(b)*.47,1.12,Math.sin(b)*.47),S.rotation.y=-b,S.rotation.z=Math.cos(b)*.115,S.rotation.x=-Math.sin(b)*.115,o.add(S)}let c=new R(new _t(.46,.62,8),e.shingleRoof);c.position.y=2.34,c.castShadow=!0;let h=new R(new Qe(.06,8,8),e.brass);h.position.y=2.66;let u=new R(new Lt(.24,.28),e.windowGlow);u.position.set(0,1.48,.43);let d=new R(pe(.28,.32,.03,.01,1),e.barkDark);d.position.set(0,1.48,.41);let f=new R(pe(.32,.5,.055,.024,2),e.barkDark);f.position.set(0,.46,.55);let g=new R(pe(.24,.42,.06,.02,2),e.woodClapboard);g.position.set(0,.43,.56);let _=new R(new Qe(.024,6,6),e.goldFoil);_.position.set(.07,.41,.6),o.add(a,l,c,h,d,u,f,g,_);let m=new R(new De(.62,.6,.055,8),e.barkDark);m.position.y=1.04;let p=new R(new kt(.58,.022,6,8),e.barkDark);p.rotation.x=Math.PI*.5,p.rotation.z=Math.PI/8,p.position.y=1.24,o.add(m,p);for(let E=0;E<8;E++){let b=E/8*Math.PI*2+Math.PI/8,S=new R(new De(.018,.018,.22,6),e.barkDark);S.position.set(Math.cos(b)*.57,1.14,Math.sin(b)*.57);let T=new R(pe(.04,.14,.12,.01,1),e.barkDark);T.position.set(Math.cos(b)*.5,.96,Math.sin(b)*.5),T.rotation.y=-b+Math.PI*.5,T.rotation.x=.45,o.add(S,T)}let v=new Bt(new Wt(l.geometry,24),new Ct({color:10373691,transparent:!0,opacity:.6}));v.visible=!1,l.add(v),t.push(v);let x=new Se;x.position.set(0,1.84,.44);let y=new R(new De(.105,.105,.2,10),e.barkDark);y.rotation.x=Math.PI*.5,x.add(y);for(let E=0;E<4;E++){let b=new Se;b.rotation.z=E*Math.PI/2;let S=new R(new Ke(.055,1.04,.036),e.barkDark);S.position.y=.55;let T=new R(new Ke(.022,.78,.024),e.barkDark);T.position.set(.27,.62,.015);let w=new R(new Ke(.016,.78,.02),e.woodClapboard);w.position.set(.14,.62,.015),b.add(S,T,w);for(let P=0;P<6;P++){let O=new R(new Ke(.26,.018,.024),e.barkDark);O.position.set(.145,.25+P*.145,.018),b.add(O)}let M=new R(new Lt(.24,.76),new Fe({color:16117739,roughness:.9,side:Rt,transparent:!0,opacity:.42}));M.position.set(.145,.62,.008),b.add(M),x.add(b)}return o.add(x),n(o,"carousel"),i.add(o),{root:o,update(E){x.rotation.z=-E}}}function Hf(i,e,t,n,s,r,o,a,l,c,h,u){let d=new Se;d.position.set(0,0,-.35),h(d,"plaza-left","plaza",["terrain","tree-center"],.06);let f=new Se;f.position.set(0,0,-.35),h(f,"plaza-right","plaza",["terrain","tree-center"],.06);let g=new R(new De(1.7,1.8,.12,18,1,!1,Math.PI,Math.PI),n.plazaTile);g.position.y=.06,g.receiveShadow=!0;let _=new R(new De(1.16,1.24,.15,18,1,!1,Math.PI,Math.PI),n.paperSnow);_.position.y=.075,_.receiveShadow=!0,d.add(g,_);let m=new R(new De(1.7,1.8,.12,18,1,!1,0,Math.PI),n.plazaTile);m.position.y=.06,m.receiveShadow=!0;let p=new R(new De(1.16,1.24,.15,18,1,!1,0,Math.PI),n.paperSnow);p.position.y=.075,p.receiveShadow=!0,f.add(m,p);for(let H of[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75]){let G=Math.cos(H)*1.76,Z=Math.sin(H)*1.76,V=new R(pe(.46,.065,.16,.016,1),n.stonePlinth);V.position.set(G,.035,Z),V.rotation.y=-H+Math.PI*.5,(G<0?d:f).add(V)}for(let H of[-1,1]){let G=H<0?d:f,Z=co(n);Z.position.set(H*1.42,.12,.42),Z.rotation.y=H>0?-Math.PI*.6:Math.PI*.6,G.add(Z);let V=Ka(n,o,l);V.position.set(H*1.38,.12,-.78),G.add(V)}let v=[n.crimson,n.goldFoil,n.feltGreen,n.kraft,n.twilightBlue];for(let H=0;H<12;H++){let G=H/12*Math.PI*2+.18,Z=Math.cos(G)*(.78+H%2*.18),V=Math.sin(G)*(.78+H%2*.18),X=Math.abs(Z)<.22?Z>=0?.26:-.26:Z,D=.22+H%3*.05,ce=.18+(H+1)%3*.07,ne=new R(pe(D,ce,D,.028,2),v[H%v.length]);ne.position.set(X,ce*.5+.14,V),ne.rotation.y=G*.65,ne.castShadow=!0;let be=new R(pe(D+.02,ce+.02,.04,.01,1),n.goldFoil),xe=new R(pe(.04,ce+.02,D+.02,.01,1),n.goldFoil),He=new R(new kt(.04,.014,6,10),n.goldFoil);He.position.set(-.036,ce*.5+.028,0);let Ce=He.clone();Ce.position.x=.036,ne.add(be,xe,He,Ce),(X<0?d:f).add(ne)}e.add(d),t.add(f);let x=new Se;x.position.set(0,.16,-.35),h(x,"tree-center","tree",["plaza","terrain"],.1);let y=new Se;x.add(y);let E=new R(new De(.24,.36,.68,10),n.barkDark);E.position.y=.34,E.castShadow=!0,y.add(E);let b=[{r:1.48,h:.96,y:1.02,mat:n.feltGreen},{r:1.3,h:.9,y:1.54,mat:n.feltGreenLight},{r:1.12,h:.85,y:2.04,mat:n.feltGreen},{r:.94,h:.8,y:2.52,mat:n.feltGreenLight},{r:.76,h:.74,y:2.98,mat:n.feltGreen},{r:.58,h:.68,y:3.4,mat:n.feltGreenLight},{r:.39,h:.6,y:3.78,mat:n.feltGreen}],S=[];b.forEach((H,G)=>{let Z=ji(H.r,H.h,14,.74),V=new R(Z,H.mat);V.position.y=H.y,V.rotation.y=G*.22,V.castShadow=!0,V.receiveShadow=!0,y.add(V);let X=new R(ji(H.r+.032,.155,14,.77),n.paperSnow);X.position.y=H.y-H.h*.45,X.rotation.y=G*.22,y.add(X),G===1&&S.push(V,X);let D=new Bt(new Wt(Z,16),new Ct({color:10373691,transparent:!0,opacity:.7}));D.visible=!1,V.add(D),r.push(D)});let T=140,w=new Qe(.036,7,7),M=new wn(w,n.goldFoil,T),P=new ut;for(let H=0;H<T;H++){let G=H/(T-1),Z=G*Math.PI*10,V=.72+G*3.05+Math.sin(Z*3.5)*.055,X=qe(1.45,.3,G)+.045;P.position.set(Math.cos(Z)*X,V,Math.sin(Z)*X),P.scale.setScalar(qe(1.12,.72,G)),P.updateMatrix(),M.setMatrixAt(H,P.matrix)}M.instanceMatrix.needsUpdate=!0,y.add(M);let O=[16765286,16743275,16774084,8444159],k=O.map((H,G)=>{let Z=new Fe({color:H,emissive:H,emissiveIntensity:.9,roughness:.2});return a.push({mat:Z,phase:G*1.4}),Z}),z=new Qe(.06,7,6),Y=[[],[],[],[]],q=[];for(let H=0;H<36;H++){let G=H/35,Z=G*Math.PI*9.5+.6,V=.72+G*3.1,X=qe(1.42,.28,G)+.03,D=H%O.length,ce=Math.cos(Z)*X,ne=Math.sin(Z)*X;if(Y[D].push([ce,V,ne]),H%6===0){let be=new hr({map:s,color:O[D],transparent:!0,opacity:.22,blending:Jn,depthWrite:!1}),xe=new Kr(be);xe.scale.set(.42,.42,1),xe.position.set(ce,V,ne),u(xe),y.add(xe),q.push({mat:be,phase:H*.55})}}Y.forEach((H,G)=>{let Z=new wn(z,k[G],H.length);H.forEach(([V,X,D],ce)=>{P.position.set(V,X,D),P.scale.setScalar(1),P.updateMatrix(),Z.setMatrixAt(ce,P.matrix)}),Z.instanceMatrix.needsUpdate=!0,y.add(Z)});let le=new Qe(.095,8,8),Q=new De(.032,.032,.038,6),ue=new wn(le,n.crimson,9),ge=new wn(le,n.goldFoil,9),de=new wn(Q,n.brass,18);for(let H=0;H<18;H++){let G=(H+.4)/18,Z=H*2.15,V=.88+G*2.65,X=qe(1.38,.42,G),D=Math.cos(Z)*X,ce=Math.sin(Z)*X;P.position.set(D,V,ce),P.scale.setScalar(1),P.updateMatrix(),(H%2===0?ue:ge).setMatrixAt(Math.floor(H/2),P.matrix),P.position.set(D,V+.1,ce),P.updateMatrix(),de.setMatrixAt(H,P.matrix)}ue.instanceMatrix.needsUpdate=!0,ge.instanceMatrix.needsUpdate=!0,de.instanceMatrix.needsUpdate=!0,y.add(ue,ge,de);let $=new R(new _t(.26,.28,10),n.paperSnow);$.position.y=4.02;let Ue=new R(If(.42,.18,.13),n.goldFoil),ie=new R(If(.28,.11,.18),n.goldFoil);ie.rotation.z=Math.PI/5;let _e=new Se;_e.position.y=4.38,_e.add(Ue,ie),y.add($,_e);let I=new Qt(16764782,.25,8,1.5);I.position.set(0,4.3,0),x.add(I),l.push({light:I,day:.15,night:2.8});let A=new Qt(16757844,.1,6.8,1.6);A.position.set(0,2.2,1.4),x.add(A),l.push({light:A,day:0,night:2}),c(x,"tree"),c(d,"tree"),c(f,"tree"),i.add(x);let F=0;return{treeWrap:x,treeSpinGroup:y,starGroup:_e,topSnowCap:$,waistTier:S,leftPlazaGroup:d,rightPlazaGroup:f,update(H,G,Z,V,X){F+=H*(.04+V*.85),y.rotation.y=X?F:Math.sin(G*.3)*.04,_e.rotation.y=G*(X?2.8:.72),a.forEach(({mat:D,phase:ce})=>{let ne=Math.sin(G*(X?9:3.2)+ce)*.5+.5;D.emissiveIntensity=qe(.35,2.3,Z)+ne*(X?1.8:.65)}),q.forEach(({mat:D,phase:ce})=>{let ne=Math.sin(G*(X?9:3.2)+ce)*.5+.5;D.opacity=qe(.06,.55,Z)*(.65+.45*ne)+(X?.25:0)})}}}function Bf(i,e,t,n,s,r,o,a,l,c,h){let u=new Se;u.scale.setScalar(1.22),l(u,"train-engine","train",["terrain","plaza","pond-base"],.04);let d=new R(pe(.48,.13,1.12,.032,2),n.metalDark);d.position.y=.2,d.castShadow=!0;for(let A of[-.26,.26]){let F=new R(new De(.075,.075,.26,10),n.brass);F.rotation.x=Math.PI*.5,F.position.set(A,.18,.36),u.add(F)}u.add(d);let f=new R(new De(.21,.21,.66,16),n.crimson);f.rotation.x=Math.PI*.5,f.position.set(0,.44,.2),f.castShadow=!0;let g=new R(new De(.215,.215,.18,16),n.feltGreen);g.rotation.x=Math.PI*.5,g.position.set(0,.44,.49);let _=new R(new kt(.068,.014,6,12),n.brass);_.position.set(0,.44,.585);let m=new R(new De(.032,.032,.03,8),n.goldFoil);m.rotation.x=Math.PI*.5,m.position.set(0,.44,.59),u.add(f,g,_,m);for(let A of[-.06,.1,.28,.44]){let F=new R(new kt(.215,.016,6,16),n.brass);F.position.set(0,.44,A),u.add(F)}for(let A of[-.23,.23]){let F=new R(new De(.012,.012,.58,6),n.brass);F.rotation.x=Math.PI*.5,F.position.set(A,.5,.2),u.add(F)}let p=new R(new Qe(.098,10,10),n.goldFoil);p.scale.set(1,1.15,1),p.position.set(0,.65,.06);let v=new R(new Qe(.082,10,10),n.brass);v.position.set(0,.63,.26);let x=new R(new De(.018,.018,.12,6),n.goldFoil);x.position.set(.08,.68,-.02),u.add(p,v,x);let y=new R(pe(.5,.54,.42,.05,2),n.coachSideRed);y.position.set(0,.54,-.3),y.castShadow=!0;let E=new R(pe(.58,.075,.52,.032,2),n.goldFoil);E.position.set(0,.83,-.3);for(let A of[-.255,.255]){let F=new R(new Lt(.22,.2),n.windowGlow);F.position.set(A,.58,-.3),F.rotation.y=A>0?Math.PI*.5:-Math.PI*.5,u.add(F)}u.add(y,E);let b=new R(new De(.115,.06,.36,12),n.feltGreen);b.position.set(0,.74,.43);let S=new R(new kt(.115,.02,6,12),n.brass);S.rotation.x=Math.PI*.5,S.position.set(0,.91,.43),u.add(b,S);let T=new ut;T.position.set(0,.96,.43),u.add(T);let w=new R(pe(.08,.08,.1,.015,1),n.brass);w.position.set(0,.62,.58);let M=new R(pe(.12,.12,.11,.025,2),n.goldFoil);M.position.set(0,.66,.58);let P=new R(new Qe(.058,10,10),n.lanternBulb);P.position.set(0,.66,.635);let O=new Qt(16765562,.2,4.2,1.8);O.position.set(0,.56,1);let k=new R(new _t(.55,1.85,16,1,!0),n.headlampBeam);k.rotation.x=-Math.PI*.5,k.position.set(0,.46,1.48),c(k),u.add(w,M,P,O,k),o.push({light:O,day:0,night:2.5});let z=new R(pe(.46,.04,.05,.01,1),n.crimson);z.position.set(0,.18,.57),u.add(z);for(let A=-3;A<=3;A++){let F=new R(new Ke(.026,.22,.028),n.crimson);F.position.set(A*.064,.11,.64-Math.abs(A)*.018),F.rotation.x=-.52,F.rotation.y=A*.12,u.add(F)}let Y=[],q=[],le=(A,F)=>{let H=new Se,G=new R(new kt(A,.022,6,16),n.goldFoil);G.rotation.y=Math.PI*.5;let Z=new R(new De(A*.34,A*.34,F,10),n.crimson);Z.rotation.z=Math.PI*.5,H.add(G,Z);for(let V=0;V<6;V++){let X=new R(new Ke(F*.65,A*1.85,.016),n.goldFoil);X.rotation.x=V/6*Math.PI,H.add(X)}return H};for(let A of[-.27,.27]){for(let H of[-.32,.04,.36]){let G=le(.122,.048);G.position.set(A,.14,H),u.add(G),Y.push(G)}let F=new R(pe(.028,.038,.72,.008,1),n.paperSnow);F.position.set(A+(A>0?.035:-.035),.14,.02),u.add(F),q.push(F)}let Q=new Bt(new Wt(y.geometry,24),new Ct({color:10373691,transparent:!0,opacity:.7}));Q.visible=!1,y.add(Q),s.push(Q),a(u,"train");let ue=new Se;ue.scale.setScalar(1.22),l(ue,"train-tender","train",["terrain","plaza","pond-base"],.04);let ge=new R(pe(.46,.12,.66,.032,2),n.metalDark);ge.position.y=.18;let de=new R(pe(.48,.34,.62,.048,2),n.coachSideGreen);de.position.y=.38,de.castShadow=!0;let $=new R(pe(.51,.038,.65,.014,1),n.goldFoil);$.position.y=.55;for(let A=0;A<8;A++){let F=new R(new li(.082,0),n.coal);F.scale.set(1.12,.68,1.08),F.position.set((A%4-1.5)*.08,.54+A%2*.028,(Math.floor(A/4)-.5)*.18),ue.add(F)}for(let A of[-.18,.18])for(let F of[-.25,.25]){let H=le(.095,.04);H.position.set(F,.12,A),ue.add(H)}ue.add(ge,de,$),a(ue,"train");let Ue=[0,1].map(A=>{let F=new Se;F.scale.setScalar(1.22),l(F,`train-car-${A}`,"train",["terrain","plaza","pond-base"],.04);let H=new R(pe(.46,.12,.96,.032,2),n.metalDark);H.position.y=.18;let G=new R(pe(.48,.44,.92,.048,2),A===0?n.coachSideRed:n.coachSideGreen);G.position.y=.46,G.castShadow=!0;let Z=new R(pe(.54,.072,.98,.032,2),n.paperSnow);Z.position.y=.7;let V=new R(pe(.28,.1,.74,.036,2),n.goldFoil);V.position.y=.76;for(let X of[-.22,.22]){let D=new R(new De(.038,.038,.06,8),n.brass);D.position.set(0,.83,X),F.add(D)}for(let X of[-.47,.47]){let D=new R(new Ke(.38,.022,.022),n.brass);D.position.set(0,.34,X),F.add(D);for(let ce of[-.18,.18]){let ne=new R(new Ke(.02,.14,.02),n.brass);ne.position.set(ce,.28,X),F.add(ne)}}for(let X of[-.3,-.1,.1,.3])for(let D of[-.244,.244]){let ce=new R(pe(.018,.22,.165,.008,1),n.goldFoil);ce.position.set(D,.48,X);let ne=new R(new Lt(.135,.175),n.windowGlow);ne.position.set(D+(D>0?.011:-.011),.48,X),ne.rotation.y=D>0?Math.PI*.5:-Math.PI*.5,F.add(ce,ne)}for(let X of[-.28,.28])for(let D of[-.25,.25]){let ce=le(.095,.04);ce.position.set(D,.12,X),F.add(ce)}return F.add(H,G,Z,V),a(F,"train"),F}),ie=[{obj:u,offset:0},{obj:ue,offset:.96},{obj:Ue[0],offset:2.02},{obj:Ue[1],offset:3.3}];ie.forEach(A=>t.add(A.obj));let _e=new U,I=r.getLength();return{chimneyAnchor:T,currentPos:_e,update(A,F,H,G,Z,V,X=0){n.headlampBeam.opacity=G?qe(0,.2,X):0,ie.forEach((ce,ne)=>{let be=((A-ce.offset/I)%1+1)%1,xe=r.getPointAt(be),He=r.getTangentAt(be),Ce=G?V>.05?xe.x<0?e:t:i:xe.x<0?e:t;ce.obj.parent!==Ce&&Ce.add(ce.obj);let B=!G&&Math.abs(xe.x)<.98;ce.obj.visible=Z>35&&!B;let C=Ce===i?xe.y+.02+V*h[4].offsetY:xe.y+.02;ce.obj.position.set(xe.x,C,xe.z),ce.obj.rotation.set(0,Math.atan2(He.x,He.z),0),ne===0&&_e.set(xe.x,C,xe.z)});let D=F*5.2*H;Y.forEach(ce=>ce.rotation.x=D),q.forEach(ce=>{ce.position.y=.14+Math.sin(D)*.045,ce.position.z=.02+Math.cos(D)*.05})}}}function Uh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new at,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ff(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=Ff(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ff(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new St(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Hh(i,e){if(e===rf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ao||e===za){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ao)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var uo=class extends Ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Zi.extractUrlBase(e);o=Zi.resolveURL(c,this.path)}else o=Zi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new io(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vf){try{o[dt.KHR_BINARY_GLTF]=new su(e)}catch(u){s&&s(u);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new uu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:o[u]=new zh;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[u]=new ru(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[u]=new ou;break;case dt.KHR_MESH_QUANTIZATION:o[u]=new au;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Rv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kh=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new we(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new gs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Qt(h),c.distance=u;break;case"spot":c=new pr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},zh=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(a,a)}return Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ht)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ht)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},eu=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},tu=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},nu=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},iu=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new Je,m=new U,p=new gn,v=new U(1,1,1),x=new wn(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(m,p,v));for(let y in l)if(y==="_COLOR_0"){let E=l[y];x.instanceColor=new ps(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);ut.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Vf="glTF",ho=12,Of={JSON:1313821514,BIN:5130562},su=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ho),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ho,r=new DataView(e,ho),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Of.JSON){let c=new Uint8Array(e,ho+o,a);this.content=n.decode(c)}else if(l===Of.BIN){let c=ho+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ru=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=cu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=cu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=vr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,hn,d)})})}},ou=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},au=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},ja=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,v=1-m,x=p-d+u;for(let y=0;y!==a;y++){let E=o[_+y+a],b=o[_+y+l]*h,S=o[g+y+a],T=o[g+y]*h;r[y]=v*E+x*b+m*S+p*T}return r}},Av=new gn,lu=class extends ja{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Av.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kf={9728:cn,9729:tn,9984:mh,9985:Or,9986:Ws,9987:ii},zf={33071:xi,33648:Xr,10497:oi},Bh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cv={CUBICSPLINE:void 0,LINEAR:sr,STEP:ir},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Pv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Fe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),i.DefaultMaterial}function vs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Iv(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Lv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dv(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oh(t.attributes):e=i.indices+":"+Oh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Oh(i.targets[n]);return e}function Oh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function hu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Uv=new Je,uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Na(this.options.manager):this.textureLoader=new Ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new io(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return vs(r,a,s),Pi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Zi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Bh[s.type],a=vr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new St(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Bh[s.type],c=vr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(v);x||(_=new c(a,p*f,s.count*f/h),x=new cr(_,f/h),t.cache.add(v,x)),m=new fs(x,l,d%f/h,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),m=new St(_,l,g);if(s.sparse!==void 0){let p=Bh.SCALAR,v=vr[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new v(o[1],x,s.sparse.count*p),b=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new St(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,T=E.length;S<T;S++){let w=E[S];if(m.setX(w,b[S*l]),l>=2&&m.setY(w,b[S*l+1]),l>=3&&m.setZ(w,b[S*l+2]),l>=4&&m.setW(w,b[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=kf[d.magFilter]||tn,h.minFilter=kf[d.minFilter]||ii,h.wrapS=zf[d.wrapS]||oi,h.wrapT=zf[d.wrapT]||oi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==cn&&h.minFilter!==tn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Jt(_);m.needsUpdate=!0,d(m)}),t.load(Zi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Pi(u,o),u.userData.mimeType=o.mimeType||Nv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Un,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ct,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Fe}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],hn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ht)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Rt);let h=r.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==yt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==yt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==yt){let u=r.emissiveFactor;a.emissive=new we().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&o!==yt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&vs(s,u,r),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Gf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Dv(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Gf(new at,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Pv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=o[f],p,v=c[f];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new pa(_,v):new R(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Vn.TRIANGLE_STRIP?p.geometry=Hh(p.geometry,za):m.mode===Vn.TRIANGLE_FAN&&(p.geometry=Hh(p.geometry,ao));else if(m.mode===Vn.LINES)p=new Bt(_,v);else if(m.mode===Vn.LINE_STRIP)p=new Sn(_,v);else if(m.mode===Vn.LINE_LOOP)p=new xa(_,v);else if(m.mode===Vn.POINTS)p=new Qn(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Lv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Pi(p,r),m.extensions&&vs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&vs(s,u[0],r),u[0];let d=new Se;r.extensions&&vs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(xs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Je;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ga(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let v=0,x=d.length;v<x;v++){let y=d[v],E=f[v],b=g[v],S=_[v],T=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let w=n._createAnimationTracks(y,E,b,S,T);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new Da(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Uv)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new jr:c.length>1?h=new Se:c.length===1?h=c[0]:h=new ut,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Pi(h,r),r.extensions&&vs(n,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Se;n.name&&(r.name=s.createUniqueName(n.name)),Pi(r,n),n.extensions&&vs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof yn||d instanceof Jt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ji[r.path]===Ji.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ji[r.path]){case Ji.weights:c=Si;break;case Ji.rotation:c=Ti;break;case Ji.position:case Ji.scale:c=Ri;break;default:switch(n.itemSize){case 1:c=Si;break;case 2:case 3:default:c=Ri;break}break}let h=s.interpolation!==void 0?Cv[s.interpolation]:sr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Ji[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ti?lu:ja;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hv(i,e,t){let n=e.attributes,s=new pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let h=hu(vr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=hu(vr[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new bn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Gf(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=cu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ct.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Pi(i,e),Hv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Iv(i,e.targets,t):i})}var Bv={tree:"hero_tree.glb",props:"hero_props.glb",cottage:"hero_cottage.glb",train:"hero_train.glb",market:"hero_market.glb",pond:"hero_pond.glb",carouselWindmill:"hero_carousel_windmill.glb"},Fv={treeClockwork:"sp_tree_clockwork.glb",train:"sp_train.glb",bridgeGears:"sp_bridge_gears.glb",cottageKit:"sp_cottage_kit.glb",carouselWindmill:"sp_carousel_windmill.glb",aerialFleet:"sp_aerial_fleet.glb"},Ov=[/^Cottage_(Root|RoofPivot|RoofLocal|Interior|Flame)$/,/^Train_(Engine|Tender|Rod_L|Rod_R|Coach_(Red|Green)|Wheel_\d+)$/,/^Carousel_(Root|Deck|Horse_\d+)$/,/^Windmill_(Root|Rotor)$/,/^Market_(Stall_(Cocoa|Bakery|Gifts|Florist)|Villager_\d+)$/,/^Pond_Base$/,/^Skater_\d+$/,/^Prop_(Lamp|Bench|Gift_\d+)$/,/^Tree_(Root|SpinGroup|Star|FairyBulb_\d+)$/,/^SP_TreePlaza_(Left|Right)$/,/^SP_TreeCollar_Root$/,/^SP_Collar_(Gear|SatGear)_\d+$/,/^SP_Orrery_(Root|Ring_\d+|SideGear_0)$/,/^SP_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,/^SP_PondBridge_Root$/,/^SP_GroundGear_[MS]$/,/^SP_Market_(GearPole|PoleGear)$/,/^SP_Cottage_(Wall|Roof)_[ABC]$/,/^SP_Cottage_(HandM|Gear_\d+)$/,/^SP_Carousel_(GearKit|RingGear)$/,/^SP_Windmill_(Root|Rotor)$/,/^SP_Airship_(Root|Prop(Rear|L|R))$/,/^SP_Balloon_(Red|Teal|Purple)$/,/^SP_MechBird_Root$/,/^SP_Bird_(Wing[LR]|BackGear)$/];function du(i){if(!i)return!1;for(let e of Ov)if(e.test(i))return!0;return!1}function Wf(i,e){let t=i.index?i.toNonIndexed():i.clone();if(t.applyMatrix4(e),!t.attributes.position)return t.dispose(),null;t.attributes.normal||t.computeVertexNormals();let n=t.attributes.position.count;for(let s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&s!=="uv"&&t.deleteAttribute(s);return t.attributes.uv||t.setAttribute("uv",new St(new Float32Array(n*2),2)),t}function Qi(i,e=new Set){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=a=>{if(!a||a===i)return!1;if(e.has(a))return!0;let l=typeof a.name=="string"&&a.name.startsWith("pine-");return!!(a.userData?.noBatch||a.userData?.landmarkId||a.userData?.clipEntity&&!l||a.isInstancedMesh||a.isLine||a.isLineSegments||a.isPoints||a.isSprite||a.isLight)},r=a=>{for(let l of[...a.children])if(!s(l))if(l.isMesh&&!Array.isArray(l.material)&&l.material&&l.geometry){if(l.children&&l.children.length>0){r(l);continue}let c=new Je().multiplyMatrices(t,l.matrixWorld),h=`${l.material.uuid}|${l.castShadow?1:0}|${l.receiveShadow?1:0}`,u=n.get(h);u||(u={mat:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,items:[]},n.set(h,u)),u.items.push({mesh:l,relMat:c})}else r(l)};r(i);for(let a of n.values()){if(a.items.length<2)continue;let l=[];for(let u of a.items){let d=Wf(u.mesh.geometry,u.relMat);d&&l.push(d)}if(l.length<2){l.forEach(u=>u.dispose());continue}let c=Uh(l,!1);if(l.forEach(u=>u.dispose()),!c)continue;let h=new R(c,a.mat);h.name=`${i.name||"Static"}_Batch`,h.castShadow=a.castShadow,h.receiveShadow=a.receiveShadow,h.userData.clipIgnore=!0,i.add(h);for(let u of a.items)u.mesh.parent&&u.mesh.parent.remove(u.mesh)}let o=a=>{for(let l of[...a.children])s(l)||l.isMesh||(o(l),l.children.length===0&&a.remove(l))};o(i)}function Xf(i){i.updateMatrixWorld(!0);let e=[],t=(n,s)=>{(s||du(n.name))&&e.push(n);for(let r of n.children)t(r,!1)};t(i,!0);for(let n=e.length-1;n>=0;n--){let s=e[n],r=s.matrixWorld.clone().invert(),o=new Map,a=c=>{for(let h of[...c.children])if(!du(h.name))if(h.isMesh&&!Array.isArray(h.material)&&h.material&&h.geometry){let u=new Je().multiplyMatrices(r,h.matrixWorld),d=`${h.material.uuid}|${h.castShadow?1:0}|${h.receiveShadow?1:0}`,f=o.get(d);f||(f={mat:h.material,castShadow:h.castShadow,receiveShadow:h.receiveShadow,items:[]},o.set(d,f)),f.items.push({mesh:h,relMat:u})}else a(h)};a(s);for(let c of o.values()){if(c.items.length<2)continue;let h=[];for(let f of c.items){let g=Wf(f.mesh.geometry,f.relMat);g&&h.push(g)}if(h.length<2){h.forEach(f=>f.dispose());continue}let u=Uh(h,!1);if(h.forEach(f=>f.dispose()),!u)continue;let d=new R(u,c.mat);d.name=`${s.name||"GLB"}_Merged_${c.mat.name||"Mat"}`,d.castShadow=c.castShadow,d.receiveShadow=c.receiveShadow,s.add(d);for(let f of c.items)f.mesh.parent&&f.mesh.parent.remove(f.mesh),f.mesh.geometry&&f.mesh.geometry.dispose()}let l=c=>{for(let h of[...c.children])du(h.name)||h.isMesh||(l(h),h.children.length===0&&c.remove(h))};l(s)}}function Yf(i,e=8,t={}){let n=t.defaultCastShadow!==!1;i.traverse(s=>{if(!s.isMesh)return;s.castShadow=n,s.receiveShadow=!0;let r=s.material;if(!r)return;let o=r.name||"";for(let a of["map","normalMap","bumpMap","roughnessMap","metalnessMap","emissiveMap"]){let l=r[a];l&&l.isTexture&&(l.anisotropy=e,l.needsUpdate=!0)}if(o.includes("SailCloth"))r.transparent=!0,r.opacity=.56,r.side=Rt,r.depthWrite=!1,s.castShadow=!1;else if(o.includes("LanternGlass")){s.material=new Fe({name:r.name,color:16774364,transparent:!0,opacity:.3,roughness:.14,metalness:.08,depthWrite:!1}),s.castShadow=!1;return}else if(o.includes("GlassDome")){s.material=new Fe({name:r.name,color:16054783,transparent:!0,opacity:.32,roughness:.12,metalness:.05,depthWrite:!1}),s.castShadow=!1;return}else if(o.includes("IcePond")){let a=new Fe({name:r.name,color:11196656,emissive:new we(2052718),emissiveIntensity:.14,map:r.map||null,bumpMap:r.bumpMap||null,bumpScale:.005,roughness:.2,metalness:.06,envMapIntensity:.55});s.material=a,s.castShadow=!1;return}if(o.includes("SnowIvory")&&(r.roughness=.94,r.metalness=0),r.normalMap){let a=r.normalMap.name||r.normalMap.source?.data?.name||"";/Bump/i.test(a)||!o.includes("Mat_SP_")&&r.normalMap?(r.bumpMap=r.normalMap,r.normalMap=null,r.bumpScale=.012,r.needsUpdate=!0):o.includes("Mat_SP_")&&r.normalScale&&r.normalScale.set(.28,.28)}o.includes("Mat_SP_BrassBright")?(r.metalness=.68,r.roughness=.28,r.envMapIntensity=1.35):o.includes("Mat_SP_Brass")||o.includes("GoldBrass")||o.includes("Brass")?(r.metalness=.64,r.roughness=.34,o.includes("Mat_SP_")&&(r.envMapIntensity=1.28)):o.includes("Mat_SP_Copper")||o.includes("CopperWarm")?(r.metalness=.66,r.roughness=.32,o.includes("Mat_SP_")&&(r.envMapIntensity=1.28)):(o.includes("Mat_SP_Bronze")||o.includes("Mat_SP_Iron"))&&(r.metalness=.52,r.roughness=.4,r.envMapIntensity=1.18),r.bumpMap&&typeof r.bumpScale=="number"&&r.bumpScale>.03&&(r.bumpScale=.03),o.includes("WindowGlow")?(r.emissiveIntensity=.68,s.castShadow=!1):o.includes("Bulb")?(r.emissiveIntensity=.72,s.castShadow=!1):o.includes("FilamentGlow")||o.includes("MoonGlow")||o.includes("SunGlow")||o.includes("BurnerGlow")?(r.emissiveIntensity=1.55,s.castShadow=!1):o.includes("Flame")&&(r.emissiveIntensity=1.8,s.castShadow=!1)})}async function qf(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new uo,n=Object.entries(Bv);try{let s=await Promise.all(n.map(async([r,o])=>{let a=await t.loadAsync(`${i}${o}?v=19`);return Yf(a.scene,e,{defaultCastShadow:!0}),Xf(a.scene),[r,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[GLB\u52A0\u8F7D] \u56DE\u9000\u81F3\u7A0B\u5E8F\u5316\u8D44\u4EA7:",s?.message||s),null}}async function $f(i="./assets/models/",e=8){if(typeof window>"u"||window.location.protocol==="file:")return null;let t=new uo,n=Object.entries(Fv);try{let s=await Promise.all(n.map(async([r,o])=>{let a=await t.loadAsync(`${i}${o}?v=19`),l=r==="train"||r==="carouselWindmill";return Yf(a.scene,e,{defaultCastShadow:l}),Xf(a.scene),[r,a.scene]}));return Object.fromEntries(s)}catch(s){return console.warn("[\u84B8\u6C7D\u670B\u514BGLB\u52A0\u8F7D] \u52A0\u8F7D\u5931\u8D25\uFF0C\u8DF3\u8FC7\u673A\u68B0\u98CE\u683C\u5C42:",s?.message||s),null}}function Mt(i,e,t=!1){let n=i?.getObjectByName(e);if(!n)return null;let s=n.clone(!0);if(s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1),t){let r=new Map;s.traverse(o=>{if(!o.isMesh||!o.material)return;let a=o.material.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("Flame")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow"))&&(r.has(o.material.uuid)||r.set(o.material.uuid,o.material.clone()),o.material=r.get(o.material.uuid))})}return s}function Ja(i,e,t=.32,n=2.4,s=.25,r=2.4){let o=new Set;i.traverse(a=>{if(!a.isMesh||!a.material)return;let l=a.material;if(o.has(l.uuid))return;o.add(l.uuid);let c=l.name||"";c.includes("WindowGlow")?e.push({mat:l,day:t,night:n}):c.includes("Bulb")&&e.push({mat:l,day:s,night:r})})}function Zf(i,e,t){let n=Mt(i,"Prop_Lamp",!1)||new Se;return Ja(n,e,.45,2.75,.4,2.9),n}function Kf(i,e,t,n,s,r,o,a){let l=new Se;l.position.set(-3.05,.02,2.05),a(l,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let c=Mt(t.pond,"Pond_Base");c&&l.add(c);let h=[];for(let _=0;_<=56;_++){let m=_r(_/56*Math.PI*2,1.18,.72);h.push(new U(m.x,.156,m.z))}let u=new Sn(new at().setFromPoints(h),new Ct({color:16777215,transparent:!0,opacity:.55}));l.add(u);let d=Mt(t.props,"Prop_Bench");d&&(d.position.set(-.35,.14,1.48),d.rotation.y=Math.PI,l.add(d));let f=Zf(t.props,s,r);f.position.set(1.92,.12,-.58);let g=Zf(t.props,s,r);g.position.set(-1.95,.12,-.45),l.add(f,g),o(l,"pond"),i.add(l)}function jf(i,e,t,n,s,r,o,a,l,c,h){let u=[{parent:i,x:-1.85,z:-4.08,rot:.16,scale:.78,interactive:!1},{parent:i,x:-6.35,z:-2.35,rot:.9,scale:.72,interactive:!1},{parent:e,x:1.85,z:-4.08,rot:-.16,scale:.78,interactive:!1},{parent:e,x:4.48,z:-3.85,rot:-.32,scale:.82,interactive:!0}],d=null,f=null,g=null,_=[];return u.forEach((m,p)=>{let v=new Se;v.position.set(m.x,.02,m.z),v.rotation.y=m.rot,v.scale.setScalar(m.scale),c(v,m.interactive?"cottage-03":`cottage-${p}`,"cottage",["terrain"],.06),Gn(v,t,2.35,1.98,.01,h);let x=Mt(n.cottage,"Cottage_Root",m.interactive),y=null;if(x){v.add(x),Ja(x,r,.68,2.55,.65,2.6);let b=x.getObjectByName("Cottage_RoofPivot");y=x.getObjectByName("Cottage_RoofLocal")||b||x;let S=y,T=new ut;if(T.position.set(.52,1.24,-.22),S.add(T),a.push(T),m.interactive){d=b,g=x.getObjectByName("Cottage_Flame"),f=new Qt(16751421,.8,4,1.5),f.position.set(-.1,.76,0),v.add(f);let w=new Qt(16758100,.15,4.6,1.8);w.position.set(0,.9,1.18),v.add(w),o.push({light:w,day:0,night:1.8}),l(v,"cottage")}else{let w=x.getObjectByName("Cottage_Interior");w&&(w.visible=!1)}}let E=new Bt(new Wt(new Ke(1.72,1.06,1.36),24),new Ct({color:10373691,transparent:!0,opacity:m.interactive?.72:.56}));E.position.y=.73,E.visible=!1,v.add(E),s.push(E),_.push({root:v,roofLocal:y,interactive:m.interactive,idx:p}),m.parent.add(v)}),{cottageNodes:_,update(m,p,v){if(d&&(d.rotation.x=-m*1.04),f){let x=.85+Math.sin(p*14)*.14+Math.cos(p*21)*.08;g&&g.scale.set(1,x,1),f.intensity=(.9+v*2.1+m*2.6)*x}}}}function Jf(i,e,t,n,s,r,o,a,l){let c=new Se;c.position.set(3.42,.02,2.24);let h=new R(new Lt(3.48,2.7),e.marketCourtyard);h.rotation.x=-Math.PI*.5,h.position.set(0,.006,.04),h.receiveShadow=!0,l(h),c.add(h);let u=[{x:-.82,z:-.78,rot:.16,node:"Market_Stall_Cocoa"},{x:.84,z:-.78,rot:-.16,node:"Market_Stall_Bakery"},{x:-1.04,z:.34,rot:.52,node:"Market_Stall_Gifts"},{x:1.06,z:.34,rot:-.52,node:"Market_Stall_Florist"}],d=[];u.forEach((E,b)=>{let S=new Se;S.position.set(E.x,0,E.z),S.rotation.y=E.rot,S.scale.setScalar(.65),a(S,`market-stall-${b}`,"market",["terrain"],.05),Gn(S,e,1.56,1,.015,l);let T=Mt(t.market,E.node,!0);T&&(S.add(T),T.traverse(M=>{if(!M.isMesh||!M.material)return;(M.material.name||"").includes("Bulb")&&(d.push(M.material),s.push({mat:M.material,day:.72,night:2.5}))}));let w=new Bt(new Wt(new Ke(1.18,.44,.58),24),new Ct({color:10373691,transparent:!0,opacity:.62}));w.position.y=.22,w.visible=!1,S.add(w),n.push(w),c.add(S)});let f=[[-1.56,.56],[-1.3,-1.08],[1.32,-1.08],[1.56,.56]],g=[],_=f.map(([E,b])=>{let S=new R(new De(.024,.028,1.05,6),e.barkDark);return S.position.set(E,.525,b),S.castShadow=!0,l(S),c.add(S),g.push(S),new U(E,1.02,b)}),m=[10373691,14262347,4024915,16117739],p=e.lanternBulb.clone();d.push(p),s.push({mat:p,day:.75,night:2.6});for(let E=0;E<_.length-1;E++){let b=_[E],S=_[E+1],T=new U((b.x+S.x)*.5,.84,(b.z+S.z)*.5),w=new _n([b,T,S]),M=new Sn(new at().setFromPoints(w.getPoints(16)),new Ct({color:7096368}));l(M),c.add(M);for(let P=1;P<=5;P++){let O=w.getPoint(P/6),k=new R(new _t(.052,.11,3),new Fe({color:m[(P+E)%m.length],roughness:.88}));if(k.position.set(O.x,O.y-.05,O.z),k.rotation.z=Math.PI,l(k),c.add(k),P%2===1){let z=new R(new Qe(.026,6,5),p);z.position.set(O.x,O.y-.015,O.z),l(z),c.add(z)}}}let v=[];[{x:-.56,z:-.24,rot:Math.PI+.2},{x:.54,z:-.26,rot:Math.PI-.25},{x:-.58,z:.64,rot:-1.1},{x:.62,z:.6,rot:1.1},{x:.02,z:.26,rot:2.9}].forEach((E,b)=>{let S=Mt(t.market,`Market_Villager_${b%3}`);S&&(S.position.set(E.x,.01,E.z),S.rotation.y=E.rot,c.add(S),v.push(S))});let y=new Qt(16760420,.5,5.4,1.6);return y.position.set(0,1.35,0),c.add(y),r.push({light:y,day:.5,night:2.8}),o(c,"market"),i.add(c),{marketRoot:c,poleCoords:f,woodPoles:g,update(E,b,S){v.forEach((T,w)=>{let M=S?.16:.035,P=S?9.5:2.1;T.rotation.z=Math.sin(E*P+w*1.4)*M,T.position.y=.01+(S?Math.abs(Math.sin(E*8+w))*.09:0)}),S?d.forEach((T,w)=>{T.emissiveIntensity=1.6+Math.sin(E*16+w*.8)*1.1}):d.forEach(T=>{T.emissiveIntensity=qe(.72,2.5,b)})}}}function Qf(i,e,t,n,s,r,o){let a=new Se;a.position.set(-4.15,.02,-4.08),a.scale.setScalar(.65),r(a,"carousel","carousel",["terrain"],.08),Gn(a,e,3,3,.008,o);let l=Mt(t.carouselWindmill,"Carousel_Root",!0),c=null,h=[],u=[];if(l){a.add(l),c=l.getObjectByName("Carousel_Deck");for(let f=0;f<6;f++){let g=l.getObjectByName(`Carousel_Horse_${f}`);g&&h.push({group:g,baseY:g.position.y,phase:f*1.05})}let d=new Set;l.traverse(f=>{f.isMesh&&f.material&&(f.material.name||"").includes("Bulb")&&!d.has(f.material.uuid)&&(d.add(f.material.uuid),u.push(f.material))})}return s(a,"carousel"),i.add(a),{root:a,update(d,f,g,_){c&&(c.rotation.y=-d),h.forEach(m=>{m.group.position.y=m.baseY+Math.sin(d*2.5+m.phase)*.16}),u.forEach((m,p)=>{let v=_?(Math.sin(f*18+p*.9)*.5+.5)*2.2:0;m.emissiveIntensity=qe(.35,2.2,g)+v})}}}function ep(i,e,t,n,s,r,o,a,l,c,h,u,d){let f=new Se;f.scale.setScalar(1.22),h(f,"train-engine","train",["terrain","plaza","pond-base"],.04);let g=Mt(s.train,"Train_Engine",!0),_=[],m=[];if(g){f.add(g),Ja(g,a,.4,2.3,.35,2.6);for(let z=0;z<6;z++){let Y=g.getObjectByName(`Train_Wheel_${z}`);Y&&_.push(Y)}let O=g.getObjectByName("Train_Rod_L"),k=g.getObjectByName("Train_Rod_R");O&&m.push(O),k&&m.push(k)}let p=new ut;p.position.set(0,.96,.43),f.add(p);let v=new pr(16767628,.8,10.5,Math.PI*.24,.58,1.35);v.position.set(0,.56,.62);let x=new ut;x.position.set(0,.02,4.2),f.add(v,x),v.target=x,l.push({light:v,day:.9,night:22});let y=new Qt(16765562,.15,2.4,1.8);y.position.set(0,.56,.78),f.add(y),l.push({light:y,day:.15,night:2.2}),c(f,"train");let E=new Se;E.scale.setScalar(1.22),h(E,"train-tender","train",["terrain","plaza","pond-base"],.04);let b=Mt(s.train,"Train_Tender");b&&E.add(b),c(E,"train");let S=["Train_Coach_Red","Train_Coach_Green"].map((O,k)=>{let z=new Se;z.scale.setScalar(1.22),h(z,`train-car-${k}`,"train",["terrain","plaza","pond-base"],.04);let Y=Mt(s.train,O,!0);return Y&&(z.add(Y),Ja(Y,a,.4,2.3,.3,2.4)),c(z,"train"),z}),T=[{obj:f,offset:0},{obj:E,offset:.96},{obj:S[0],offset:2.02},{obj:S[1],offset:3.3}];T.forEach(O=>t.add(O.obj));let w=new U,M=o.getLength(),P=1;return{chimneyAnchor:p,currentPos:w,setMorphScale(O){P=O},update(O,k,z,Y,q,le,Q=0){let ue=P>.015,ge=!Y&&Math.abs(w.x)<.98,de=q>35&&!ge&&Y;v.intensity=de?qe(.9,22,Q):0,y.intensity=de?qe(.15,2.2,Q):0,g&&(g.visible=ue,g.scale.setScalar(Math.max(.01,P))),T.forEach((Ue,ie)=>{let _e=((O-Ue.offset/M)%1+1)%1,I=o.getPointAt(_e),A=o.getTangentAt(_e),F=Y?le>.05?I.x<0?e:t:i:I.x<0?e:t;Ue.obj.parent!==F&&F.add(Ue.obj);let H=!Y&&Math.abs(I.x)<.98;ie===0?(Ue.obj.visible=!0,Ue.obj.scale.setScalar(1.22)):(Ue.obj.visible=q>35&&!H&&ue,Ue.obj.scale.setScalar(1.22*Math.max(.01,P)));let G=F===i?I.y+.02+le*d[4].offsetY:I.y+.02;Ue.obj.position.set(I.x,G,I.z),Ue.obj.rotation.set(0,Math.atan2(A.x,A.z),0),ie===0&&w.set(I.x,G,I.z)});let $=k*5.2*z;_.forEach(Ue=>Ue.rotation.x=$),m.forEach(Ue=>{Ue.position.y=.14+Math.sin($)*.04,Ue.position.z=.02+Math.cos($)*.045})}}}function tp(i,e,t,n){let r=[{offset:0,rx:1.18,rz:.74},{offset:Math.PI*2/3,rx:1.12,rz:.7},{offset:Math.PI*4/3,rx:1.06,rz:.66}].map((o,a)=>{let l=Mt(e.pond,`Skater_${a}`)||new Se;return n(l,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l,"pond"),i.add(l),{root:l,...o}});return{update(o,a,l,c){for(let h of r){let u=_r(o+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll+Math.sin(l*4.5+h.offset)*.04}}}}function np(i,e=14340290){let t=i.paperSnow.clone();return t.color=new we(e),t.roughness=.94,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2,t}function Qa(i,e,t,n,s,r,o){let a=new _n(e.map(([l,c])=>new U(l,.014,c)));for(let l=0;l<n;l++){let c=n===1?.5:l/(n-1),h=a.getPointAt(c),u=a.getTangentAt(c).normalize(),d=new U(-u.z,0,u.x),f=l%2===0?3:2,g=t*.92/(f===3?3:2.15);for(let _=0;_<f;_++){let m=(_-(f-1)*.5)*(g+.025),p=new R(pe(g,.022,.165,.01,1),(l+_)%2===0?s:r);p.position.set(h.x+d.x*m,.013,h.z+d.z*m),p.rotation.y=Math.atan2(u.x,u.z)+((l*7+_*3)%5-2)*.02,p.receiveShadow=!0,o(p),i.add(p)}}}function ip(i,e){let t=new Se,n=new R(new Qe(.18,12,10),i.paperSnow);n.position.y=.14,n.scale.set(1.06,.88,1.06),n.castShadow=!0,n.receiveShadow=!0;let s=new R(new Qe(.125,12,10),i.paperSnow);s.position.y=.35,s.castShadow=!0;let r=new R(new kt(.105,.028,7,14),i.crimson);r.rotation.x=Math.PI*.5,r.position.y=.268;let o=new R(pe(.046,.145,.024,.008,1),i.crimson);o.position.set(.068,.195,.088),o.rotation.set(-.26,.18,-.22);let a=new R(new Qe(.116,12,8),e);a.scale.set(1.02,.86,1.02),a.position.set(0,.43,-.01),a.rotation.x=-.18;let l=new R(new kt(.108,.024,7,14),i.paperSnow);l.rotation.x=Math.PI*.5,l.position.set(0,.41,-.008),l.rotation.x=Math.PI*.5-.16;let c=new R(new Qe(.036,8,6),i.paperSnow);c.position.set(0,.525,-.032);let h=new R(new _t(.022,.11,7),new Fe({color:14250806,roughness:.85}));h.rotation.x=Math.PI*.5,h.position.set(0,.345,.142);for(let u of[-.044,.044]){let d=new R(new Qe(.016,6,5),i.coal);d.position.set(u,.378,.114),t.add(d)}for(let u=-2;u<=2;u++){let d=new R(new Qe(.0085,5,4),i.coal);d.position.set(u*.024,.305+Math.abs(u)*.006,.12-Math.abs(u)*.008),t.add(d)}for(let u of[.185,.12]){let d=new R(new Qe(.018,6,5),i.coal);d.position.set(0,u,.178),t.add(d)}for(let u of[-1,1]){let d=new R(new De(.01,.015,.22,5),i.barkDark);d.position.set(u*.195,.225,.01),d.rotation.z=u*-.95;let f=new R(new De(.006,.009,.075,4),i.barkDark);f.position.set(u*.26,.275,.01),f.rotation.z=u*-.35,t.add(d,f)}return t.add(n,s,r,o,a,l,c,h),t}function sp(i){let e=new Se;for(let r of[-.145,.145]){let o=new R(pe(.024,.024,.56,.008,1),i.metalDark);o.position.set(r,.025,0);let a=new R(new kt(.06,.012,6,12,Math.PI*1.05),i.metalDark);a.rotation.y=Math.PI*.5,a.position.set(r,.078,.26);for(let l of[-.17,.11]){let c=new R(new Ke(.022,.09,.022),i.barkDark);c.position.set(r,.07,l),e.add(c)}e.add(o,a)}let t=new R(new De(.011,.011,.3,6),i.barkDark);t.rotation.z=Math.PI*.5,t.position.set(0,.115,.28),e.add(t);for(let r=-1;r<=1;r++){let o=new R(pe(.092,.024,.46,.008,1),i.woodClapboard);o.position.set(r*.104,.12,-.02),o.castShadow=!0,e.add(o)}let n=[{x:-.04,y:.185,z:-.08,s:[.15,.12,.15],r:.16,mat:i.crimson},{x:.08,y:.175,z:.06,s:[.12,.1,.12],r:-.28,mat:i.feltGreen},{x:-.02,y:.285,z:-.06,s:[.1,.095,.1],r:.45,mat:i.crimson}];for(let r of n){let o=new R(pe(r.s[0],r.s[1],r.s[2],.012,1),r.mat);o.position.set(r.x,r.y,r.z),o.rotation.y=r.r,o.castShadow=!0;let a=new R(new Ke(r.s[0]+.012,r.s[1]+.008,.022),i.goldFoil);a.position.copy(o.position),a.rotation.y=r.r,e.add(o,a)}let s=new R(new _t(.05,.16,6),i.feltGreenLight);return s.rotation.set(.9,.4,.25),s.position.set(.09,.16,-.14),e.add(s),e}function rp(i,e=1){let t=new Se;[[0,.16,0,.21],[-.16,.12,.07,.15],[.16,.12,-.06,.16]].forEach(([s,r,o,a],l)=>{let c=new R(new li(a,1),l===0?i.feltGreen:i.feltGreenLight);c.scale.set(1.12,.94,1.06),c.position.set(s,r,o),c.castShadow=!0,c.receiveShadow=!0,t.add(c);for(let u=0;u<5;u++){let d=u/5*Math.PI*2+l*.5,f=new R(new _t(a*.44,a*.92,4),i.feltGreen);f.position.set(s+Math.cos(d)*a*.72,r+.01,o+Math.sin(d)*a*.72),f.rotation.set(Math.sin(d)*1.15,0,-Math.cos(d)*1.15),t.add(f)}let h=new R(new Qe(a*.78,10,8),i.paperSnow);h.scale.set(1.08,.42,.96),h.position.set(s,r+a*.68,o),t.add(h)});for(let[s,r,o]of[[-.08,.22,.17],[-.03,.25,.18],[.1,.19,.16],[.02,.27,-.13]]){let a=new R(new Qe(.03,6,5),i.crimson);a.position.set(s,r,o),t.add(a)}return t.scale.setScalar(e*1.18),t}function op(i,e){let t=new Se,n=new R(new De(.065,.085,.07,8),i.stoneBase);n.position.y=.035;let s=new R(new De(.022,.026,.78,6),i.metalDark);s.position.y=.42,s.castShadow=!0;for(let a of[.74,-.74]){let l=new R(pe(.36,.056,.026,.008,1),i.paperSnow);l.position.set(0,.72,.02),l.rotation.z=a,t.add(l);for(let c of[-.12,.12]){let h=new R(new Ke(.075,.059,.028),i.crimson);h.position.set(Math.cos(a)*c,.72+Math.sin(a)*c,.02),h.rotation.z=a,t.add(h)}}let r=new R(new Ke(.28,.026,.026),i.metalDark);r.position.set(0,.5,.02),t.add(r);let o=i.lanternBulb.clone();o.color=new we(15224127),o.emissive=new we(15088686),e.push({mat:o,day:.35,night:2.2});for(let a of[-.11,.11]){let l=new R(new De(.052,.052,.04,10),i.metalDark);l.rotation.x=Math.PI*.5,l.position.set(a,.49,.026);let c=new R(new Qe(.036,8,6),o);c.position.set(a,.49,.048),t.add(l,c)}return t.add(n,s),t}function kv(i){let e=new Se,t=new R(pe(.24,.35,.026,.008,1),i.barkDark);t.position.set(0,.175,.048),t.rotation.x=-.18,t.castShadow=!0;let n=new R(pe(.24,.35,.026,.008,1),i.barkDark);n.position.set(0,.175,-.048),n.rotation.x=.18,n.castShadow=!0,e.add(t,n);let s=new R(new Lt(.18,.24),i.twilightBlue);s.position.set(0,.015,.016),t.add(s);for(let[r,o]of[[.065,.11],[.02,.13],[-.025,.095],[-.065,.12]]){let a=new R(new Lt(o,.012),i.paperSnow);a.position.set(0,r,.002),s.add(a)}return e}function ap(i,e="gifts"){let t=new Se,n=new R(pe(.32,.14,.24,.012,1),i.woodClapboard);n.position.y=.07,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new R(pe(.34,.028,.26,.008,1),i.barkDark);if(s.position.y=.138,t.add(s),e==="gifts")for(let[r,o,a,l,c]of[[-.07,.2,.01,[.11,.11,.11],i.crimson],[.07,.19,-.02,[.1,.1,.1],i.feltGreen],[0,.26,.01,[.09,.09,.09],i.crimson]]){let h=new R(pe(l[0],l[1],l[2],.01,1),c);h.position.set(r,o,a),h.castShadow=!0;let u=new R(new Ke(l[0]+.01,l[1]+.008,.018),i.goldFoil);u.position.copy(h.position),t.add(h,u)}else for(let[r,o]of[[-.08,-.04],[.02,-.04],[-.05,.05],[.06,.04]]){let a=new R(new De(.032,.028,.072,8),i.crimson);a.position.set(r,.17,o);let l=new R(new De(.026,.026,.012,8),i.paperSnow);l.position.set(r,.208,o),t.add(a,l)}return t}function lp(i){let e=new Se;for(let r of[-.17,.17])for(let o of[-.07,.07]){let a=new R(pe(.032,.34,.032,.008,1),i.barkDark);a.position.set(r,.17,o),a.castShadow=!0,e.add(a)}let t=new R(pe(.37,.026,.17,.006,1),i.barkDark);t.position.y=.026,e.add(t);for(let r=0;r<3;r++){let o=r===2?3:4;for(let a=0;a<o;a++){let l=new R(new De(.034,.034,.16,7),(a+r)%2===0?i.cottageWood:i.woodClapboard);l.rotation.x=Math.PI*.5,l.position.set(-((o-1)*.074)*.5+a*.074,.072+r*.068,0),e.add(l)}}let n=new Se;n.position.set(.32,.135,.01);let s=new R(new De(.088,.088,.26,12),i.woodClapboard);s.scale.set(1.06,1,1.06),s.castShadow=!0,n.add(s);for(let r of[-.075,.075]){let o=new R(new kt(.095,.011,6,14),i.metalDark);o.rotation.x=Math.PI*.5,o.position.y=r,n.add(o)}return e.add(n),e}function zv(i,e=1){let t=new Se,n=[[0,.08,0,.16,1.25,.72,.98],[.18,.055,.08,.105,1.18,.65,1],[-.14,.045,.11,.085,1.12,.62,.95]];for(let[s,r,o,a,l,c,h]of n){let u=new R(new Ca(a,0),i.stoneBase);u.scale.set(l,c,h),u.position.set(s,r,o),u.castShadow=!0,u.receiveShadow=!0;let d=new R(new Qe(a*.82,8,6),i.paperSnow);d.scale.set(l*.94,.3,h*.9),d.position.set(s,r+a*c*.85,o),t.add(u,d)}return t.scale.setScalar(e),t}function Gv(i,e=.65){let t=new Se,n=new R(new De(.05,.08,.3,6),i.barkDark);n.position.y=.15,t.add(n);for(let r=0;r<3;r++){let o=new R(ji(.46-r*.1,.56-r*.06,8,.76),r%2===0?i.feltGreen:i.feltGreenLight);o.position.y=.48+r*.3,o.castShadow=!0,o.receiveShadow=!0;let a=new R(ji(.47-r*.1,.1,8,.8),i.paperSnow);a.position.y=.25+r*.3,t.add(o,a)}let s=new R(new _t(.12,.18,8),i.paperSnow);return s.position.y=1.38,t.add(s),t.scale.setScalar(e),t}function cp(i,e,t,n,s,r,o){let a=np(s,12628382),l=np(s,11180678);Qa(i,[[-.2,1.56],[-.2,2.58],[-.2,3.62]],.42,11,a,l,o),Qa(e,[[.2,1.56],[.2,2.58],[.2,3.62]],.42,11,l,a,o),Qa(i,[[-1.92,-.18],[-2.35,-.12],[-2.8,.22],[-3.04,.82]],.38,10,a,l,o),Qa(e,[[1.92,-.18],[2.46,.02],[2.98,.36],[3.38,.86],[3.43,1.44]],.38,13,l,a,o);let c=ip(s,s.crimson);c.position.set(-2.08,.02,.44),c.rotation.y=.65,o(c),t.add(c);let h=ip(s,s.feltGreen);h.position.set(2.14,.02,.76),h.rotation.y=-.35,o(h),n.add(h);let u=sp(s);u.position.set(1.26,.02,1.98),u.rotation.y=.62,o(u),n.add(u);let d=sp(s);d.position.set(4.18,.02,-.02),d.rotation.y=-.45,o(d),n.add(d);let f=lp(s);f.position.set(5.48,.02,-2.62),f.rotation.y=-.32,o(f),n.add(f);let g=lp(s);g.position.set(-2.22,.02,-2.96),g.rotation.y=.16,o(g),t.add(g);let _=[[-6.62,.02,.18,.85],[-6.38,.02,-.78,.76]];for(let[w,M,P,O]of _){let k=rp(s,O);k.position.set(w,M,P),o(k),t.add(k)}let m=[[6.62,.02,.22,.85],[6.35,.02,-2.62,.82],[1.32,.02,3.42,.74]];for(let[w,M,P,O]of m){let k=rp(s,O);k.position.set(w,M,P),o(k),n.add(k)}let p=op(s,r);p.position.set(5.16,.02,4.84),p.rotation.y=-.3,p.scale.setScalar(1.2),o(p),n.add(p);let v=op(s,r);v.position.set(-6.42,.02,2.32),v.rotation.y=.45,v.scale.setScalar(1.12),o(v),t.add(v);let x=kv(s);x.position.set(3.44,.02,3.46),x.rotation.y=-.18,o(x),n.add(x);let y=ap(s,"gifts");y.position.set(2.46,.02,3.44),y.rotation.y=.35,o(y),n.add(y);let E=ap(s,"cocoa");E.position.set(4.38,.02,3.44),E.rotation.y=-.32,o(E),n.add(E);let b=co(s);b.position.set(4.12,.02,-2.35),b.rotation.y=-.22,o(b),n.add(b);let S=[[t,-5.65,.02,4.74,.92],[t,-2.5,.02,4.82,.8],[n,2.75,.02,4.82,.88],[n,5.62,.02,4.78,.86]];for(let[w,M,P,O,k]of S){let z=zv(s,k);z.position.set(M,P,O),o(z),w.add(z)}let T=[[t,-6.96,.02,-.92,.56],[t,-5.85,.02,-4.42,.6],[n,6.96,.02,-.92,.56]];for(let[w,M,P,O,k]of T){let z=Gv(s,k);z.position.set(M,P,O),Gn(z,s,.9,.9,.008,o),o(z),w.add(z)}}function hp(i){let e=je(i,0,1);return{atmosphere:zt(0,.45,e),core:zt(.02,.36,e),treeStarOut:1-zt(.1,.3,e),orrery:zt(.22,.56,e),bridge:zt(.16,.56,e),ground:zt(.2,.58,e),buildings:zt(.26,.7,e),market:zt(.28,.64,e),trainPaper:1-zt(.42,.62,e),trainSteam:zt(.46,.74,e),aerial:zt(.55,1,e)}}function el(i){let e=je(i,0,1);return e<.04?"\u7AE5\u8BDD\u7EB8\u827A":e<.22?"\u53D1\u6761\u89C9\u9192":e<.42?"\u9F7F\u8F6E\u5EF6\u5C55":e<.62?"\u673A\u68B0\u91CD\u6784":e<.8?"\u84B8\u6C7D\u63A5\u8F68":e<.96?"\u98DE\u8247\u5347\u7A7A":"\u84B8\u6C7D\u670B\u514B"}function es(i,e,t=.65,n=2.6){let s=new Set;i.traverse(r=>{if(!r.isMesh||!r.material)return;let o=r.material;if(s.has(o.uuid))return;let a=o.name||"";(a.includes("WindowGlow")||a.includes("Bulb")||a.includes("FilamentGlow")||a.includes("MoonGlow")||a.includes("SunGlow")||a.includes("BurnerGlow"))&&(s.add(o.uuid),e.push({mat:o,day:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?1.45:t,night:a.includes("Filament")||a.includes("Moon")||a.includes("Sun")||a.includes("Burner")?3.2:n}))})}function ts(i){let e=je(i,0,1),t=.85;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)}function up(i){let{spAssets:e,leftTerrain:t,rightTerrain:n,leftArch:s,rightArch:r,leftKinetic:o,rightKinetic:a,fxRoot:l,treeResult:c,cottagesResult:h,marketResult:u,carouselResult:d,windmillResult:f,paperTrainResult:g,trackCurve:_,EXPLODED_LAYERS:m,emissiveWindows:p,localLights:v,markEntity:x,markIgnore:y}=i;if(!e)return{available:!1,update(){},getTrainChimneyAnchor:()=>null,getMorphSmokeBurst:()=>{}};let E=[],b=[],S=[],T=Mt(e.treeClockwork,"SP_TreePlaza_Left"),w=Mt(e.treeClockwork,"SP_TreePlaza_Right");T&&(T.position.set(0,0,-.35),T.visible=!1,y(T),t.add(T)),w&&(w.position.set(0,0,-.35),w.visible=!1,y(w),n.add(w));let M=c?.treeSpinGroup||c?.treeWrap,P=Mt(e.treeClockwork,"SP_TreeCollar_Root",!1);if(P&&M){P.position.set(0,0,0),P.visible=!1,y(P),es(P,E,1.35,3);for(let K=0;K<2;K++){let se=P.getObjectByName(`SP_Collar_Gear_${K}`);se&&b.push({obj:se,axis:"y",speed:K===0?.48:-.62})}for(let K=0;K<4;K++){let se=P.getObjectByName(`SP_Collar_SatGear_${K}`);se&&b.push({obj:se,axis:"y",speed:K%2===0?-1.25:1.25})}M.add(P)}let O=Mt(e.treeClockwork,"SP_Orrery_Root",!1),k=[];if(O&&M){O.position.set(0,4.02,0),O.visible=!1,y(O),es(O,E,1.5,3.4);for(let se=0;se<3;se++){let Me=O.getObjectByName(`SP_Orrery_Ring_${se}`);Me&&k.push({obj:Me,speed:se===0?.72:se===1?-.48:.3})}let K=O.getObjectByName("SP_Orrery_SideGear_0");K&&b.push({obj:K,axis:"x",speed:1.4}),M.add(O)}let z=Mt(e.bridgeGears,"SP_PondBridge_Root"),Y=[];if(z){z.position.set(-4.08,.04,.88),z.rotation.y=.52,z.scale.setScalar(.92),z.visible=!1;let K=new Map;z.traverse(se=>{if(se.isMesh&&(se.castShadow=!0,se.material)){if(!K.has(se.material.uuid)){let Me=se.material.clone();Me.emissive=new we(13211200),Me.emissiveIntensity=0,K.set(se.material.uuid,Me),Y.push(Me)}se.material=K.get(se.material.uuid)}}),y(z),t.add(z)}let q=[];[{x:-1.42,z:.96,node:"SP_GroundGear_M",s:.72,speed:.42},{x:-1.08,z:1.18,node:"SP_GroundGear_S",s:.7,speed:-.66},{x:1.46,z:1.12,node:"SP_GroundGear_M",s:.72,speed:-.44},{x:1.8,z:.86,node:"SP_GroundGear_S",s:.68,speed:.68}].forEach((K,se)=>{let Me=Mt(e.bridgeGears,K.node);Me&&(Me.position.set(K.x,.014,K.z),Me.scale.setScalar(K.s),Me.visible=!1,y(Me),(K.x<0?t:n).add(Me),b.push({obj:Me,axis:"y",speed:K.speed}),q.push({obj:Me,baseScale:K.s,baseY:.014,delay:se*.08}))});let Q=[],ue=h?.cottageNodes||[],ge=["A","B","C","A"];ue.forEach((K,se)=>{let Me=ge[se%ge.length],Ie=Mt(e.cottageKit,`SP_Cottage_Wall_${Me}`);if(Ie){Ie.visible=!1,y(Ie);let Ae=Ie.getObjectByName("SP_Cottage_HandM");Ae&&b.push({obj:Ae,axis:"z",speed:-.22});for(let Ze of["SP_Cottage_Gear_0","SP_Cottage_Gear_1","SP_Cottage_Gear_2"]){let Ve=Ie.getObjectByName(Ze);Ve&&b.push({obj:Ve,axis:"z",speed:Ze.endsWith("1")?-.78:.56})}K.root.add(Ie),Q.push({obj:Ie,baseScale:1,baseY:0,delay:se*.06,mode:"scale"})}if(K.roofLocal){let Ae=Mt(e.cottageKit,`SP_Cottage_Roof_${Me}`);Ae&&(Ae.visible=!1,y(Ae),K.roofLocal.add(Ae),Q.push({obj:Ae,baseScale:1,baseY:0,delay:.05+se*.06,mode:"scale"}))}});let de=Mt(e.carouselWindmill,"SP_Carousel_GearKit");if(de&&d?.root){de.visible=!1,y(de);let K=de.getObjectByName("SP_Carousel_RingGear");K&&b.push({obj:K,axis:"y",speed:.36}),d.root.add(de),Q.push({obj:de,baseScale:1,baseY:0,delay:.08,mode:"scaleY"})}let $=Mt(e.carouselWindmill,"SP_Windmill_Root",!1),Ue=null;$&&($.position.set(6.55,.02,-3.95),$.rotation.y=-.65,$.scale.setScalar(.76),$.visible=!1,y($),es($,E,.72,2.5),Ue=$.getObjectByName("SP_Windmill_Rotor"),r.add($));let ie=[],_e=u?.woodPoles||[];u?.marketRoot&&Array.isArray(u.poleCoords)&&u.poleCoords.forEach(([K,se],Me)=>{let Ie=Mt(e.bridgeGears,"SP_Market_GearPole",!1);if(!Ie)return;Ie.position.set(K,0,se),Ie.rotation.y=K<0?.25:-.25,Ie.visible=!1,y(Ie);let Ae=Ie.getObjectByName("SP_Market_PoleGear");Ae&&b.push({obj:Ae,axis:"z",speed:Me%2===0?.85:-.85}),u.marketRoot.add(Ie),ie.push({obj:Ie,delay:Me*.06})});let I=new Se;I.visible=!1;let A=Mt(e.train,"SP_Train_Engine",!1),F=[],H=[];if(A){I.add(A),es(A,E,.65,2.5);for(let Me=0;Me<6;Me++){let Ie=A.getObjectByName(`SP_Train_Wheel_${Me}`);Ie&&F.push(Ie)}let K=A.getObjectByName("SP_Train_Rod_L"),se=A.getObjectByName("SP_Train_Rod_R");K&&H.push(K),se&&H.push(se)}let G=new ut;G.position.set(0,.96,.43),I.add(G);let Z=new Se;Z.visible=!1;let V=Mt(e.train,"SP_Train_Tender");V&&Z.add(V);let X=["SP_Train_Coach_0","SP_Train_Coach_1"].map(K=>{let se=new Se;se.visible=!1;let Me=Mt(e.train,K,!1);return Me&&(se.add(Me),es(Me,E,.7,2.4)),se}),D=[{obj:I,offset:0},{obj:Z,offset:.96},{obj:X[0],offset:2.02},{obj:X[1],offset:3.3}];D.forEach(K=>{y(K.obj),a.add(K.obj)});let ce=_.getLength(),ne=new Se;ne.name="steampunk-aerial-fleet",ne.visible=!1,y(ne),l.add(ne);let be=Mt(e.aerialFleet,"SP_Airship_Root",!1),xe=[];if(be){be.scale.setScalar(1.06),be.position.set(3.2,6.25,-3.55),be.rotation.y=-.58,es(be,E,.85,2.6);for(let K of["SP_Airship_PropRear","SP_Airship_PropL","SP_Airship_PropR"]){let se=be.getObjectByName(K);se&&xe.push(se)}ne.add(be),S.push({obj:be,basePos:be.position.clone(),baseScale:1.06,ampY:.22,freq:.65,phase:.4,rotAmp:.032})}[{node:"SP_Balloon_Teal",pos:[-7.35,4.75,-4.35],s:.96,phase:0},{node:"SP_Balloon_Red",pos:[-5.35,5.85,-4.65],s:1.22,phase:1.9},{node:"SP_Balloon_Purple",pos:[7.15,5,-3.45],s:1.1,phase:3.4}].forEach(K=>{let se=Mt(e.aerialFleet,K.node,!1);se&&(se.position.set(...K.pos),se.scale.setScalar(K.s),es(se,E,1.35,3.2),ne.add(se),S.push({obj:se,basePos:se.position.clone(),baseScale:K.s,ampY:.25,freq:.58,phase:K.phase,rotAmp:.038}))});let Ce=[];[{pos:[-2.85,6.05,-2.55],rotY:.68,s:1.02,phase:.2},{pos:[5.45,5.85,-3.2],rotY:-.78,s:.86,phase:2.4}].forEach(K=>{let se=Mt(e.aerialFleet,"SP_MechBird_Root",!1);if(!se)return;se.position.set(...K.pos),se.rotation.y=K.rotY,se.scale.setScalar(K.s),es(se,E,1.1,2.8);let Me=se.getObjectByName("SP_Bird_WingL"),Ie=se.getObjectByName("SP_Bird_WingR"),Ae=se.getObjectByName("SP_Bird_BackGear");Ae&&b.push({obj:Ae,axis:"y",speed:2}),ne.add(se),Ce.push({obj:se,wingL:Me,wingR:Ie,basePos:se.position.clone(),baseScale:K.s,phase:K.phase,baseRotY:K.rotY})});let C=72,ee=new Float32Array(C*3),he=new Float32Array(C*3),ve=new at;ve.setAttribute("position",new St(ee,3));let fe=new Un({color:16043388,size:.19,transparent:!0,opacity:0,blending:Jn,depthWrite:!1}),Oe=new Qn(ve,fe);y(Oe),l.add(Oe);let me=0,Ee=0,ke=()=>{Ee=1.05;for(let K=0;K<C;K++){let se=Math.random()*Math.PI*2,Me=.6+Math.random()*5;ee[K*3]=Math.cos(se)*Me,ee[K*3+1]=.3+Math.random()*2.5,ee[K*3+2]=Math.sin(se)*Me*.72,he[K*3]=(Math.random()-.5)*.45,he[K*3+1]=.9+Math.random()*1.8,he[K*3+2]=(Math.random()-.5)*.45}ve.attributes.position.needsUpdate=!0};return{available:!0,getTrainChimneyAnchor:()=>G,triggerMorphBurst:ke,setPrewarmVisible(K){T&&(T.visible=K),w&&(w.visible=K),P&&(P.visible=K),O&&(O.visible=K),z&&(z.visible=K),q.forEach(se=>se.obj.visible=K),Q.forEach(se=>se.obj.visible=K),ie.forEach(se=>se.obj.visible=K),$&&($.visible=K),D.forEach(se=>se.obj.visible=K),ne.visible=K},update(K){let{progress:se,dt:Me,elapsed:Ie,nightFactor:Ae,speedFactor:Ze,openAngleDeg:Ve,explodedAmt:ht,trainProgress:L,windmillAngle:te}=K,W=hp(se),re=Ve>=166,Te=Ve>20;Math.abs(se-me)>.002&&Ee<.25&&ke(),me=se;let Re=ts(W.core),ze=Te&&W.core>.01;if(T&&(T.visible=ze,T.scale.set(qe(.9,1,Re),Math.max(.01,Re),qe(.9,1,Re))),w&&(w.visible=ze,w.scale.set(qe(.9,1,Re),Math.max(.01,Re),qe(.9,1,Re))),c?.waistTier?.length){let Le=je(1-W.core*1.15,0,1),Tt=qe(.38,1,Le);c.waistTier.forEach(Ge=>{Ge.visible=W.core<.85,Ge.scale.set(Tt,qe(.6,1,Le),Tt)})}if(P&&(P.visible=ze,P.scale.set(qe(.35,1,Re),qe(.42,1,Re),qe(.35,1,Re))),c?.starGroup&&(c.starGroup.visible=W.treeStarOut>.02,c.starGroup.scale.setScalar(Math.max(.01,W.treeStarOut))),c?.topSnowCap&&c.topSnowCap.scale.setScalar(qe(.65,1,W.treeStarOut)),O){let Le=ts(W.orrery);O.visible=Te&&W.orrery>.01,O.scale.setScalar(Math.max(.01,Le*1.02)),O.position.y=qe(3.62,4.02,je(Le,0,1.08))}k.forEach(Le=>{Le.obj.rotation.y+=Me*Le.speed*(.25+Ze*.75)});let ft=W.bridge??W.ground;if(z){let Le=ts(ft);if(z.visible=Te&&ft>.01,z.visible){z.scale.set(.92*Math.max(.01,Le),.92*Math.max(.01,je(ft*1.15,0,1)),.92*Math.max(.01,Le)),z.position.y=.04-(1-je(ft,0,1))*.12;let Tt=ft>.1&&ft<.9?Math.sin(ft*Math.PI)*.55:0;Y.forEach(Ge=>Ge.emissiveIntensity=Tt)}}q.forEach(Le=>{let Tt=je((W.ground-Le.delay)/Math.max(.08,1-Le.delay),0,1),Ge=ts(Tt);Le.obj.visible=Te&&Tt>.01,Le.obj.visible&&(Le.obj.scale.setScalar(Math.max(.005,Le.baseScale*Ge)),Le.obj.position.y=Le.baseY-(1-je(Tt,0,1))*.06)}),Q.forEach(Le=>{let Tt=je((W.buildings-Le.delay)/Math.max(.08,1-Le.delay),0,1),Ge=ts(Tt);Le.obj.visible=Te&&Tt>.01,Le.obj.visible&&(Le.mode==="scaleY"?Le.obj.scale.set(Le.baseScale,Math.max(.01,Le.baseScale*Ge),Le.baseScale):Le.obj.scale.setScalar(Math.max(.01,Le.baseScale*Ge)))});let Ft=W.market??W.buildings;if(ie.forEach((Le,Tt)=>{let Ge=je((Ft-Le.delay)/Math.max(.1,1-Le.delay),0,1),tt=ts(Ge);Le.obj.visible=Te&&Ge>.02,Le.obj.visible&&Le.obj.scale.set(1,Math.max(.01,tt),1);let bt=_e[Tt];if(bt){let Gt=je(1-Ge*1.35,0,1);bt.visible=Gt>.02,bt.scale.set(1,Math.max(.01,Gt),1)}}),f?.root&&$){let Le=je(1-W.buildings*1.25,0,1);f.root.visible=Te&&Le>.02,f.root.scale.setScalar(.76*Math.max(.01,Le));let Tt=je((W.buildings-.12)/.88,0,1);$.visible=Te&&Tt>.02,$.scale.setScalar(.76*Math.max(.01,ts(Tt))),Ue&&(Ue.rotation.z=-te)}g?.setMorphScale&&g.setMorphScale(W.trainPaper);let lt=W.trainSteam,rn=lt>.015;D.forEach(Le=>{let Tt=((L-Le.offset/ce)%1+1)%1,Ge=_.getPointAt(Tt),tt=_.getTangentAt(Tt),bt=re?ht>.05?Ge.x<0?o:a:l:Ge.x<0?o:a;Le.obj.parent!==bt&&bt.add(Le.obj);let Gt=!re&&Math.abs(Ge.x)<.98;Le.obj.visible=Ve>35&&!Gt&&rn,Le.obj.scale.setScalar(1.22*Math.max(.01,lt));let Ms=bt===l?Ge.y+.02+ht*m[4].offsetY:Ge.y+.02;Le.obj.position.set(Ge.x,Ms,Ge.z),Le.obj.rotation.set(0,Math.atan2(tt.x,tt.z),0)});let on=Ie*5.2*Ze;F.forEach(Le=>Le.rotation.x=on),H.forEach(Le=>{Le.position.y=.14+Math.sin(on)*.04,Le.position.z=.02+Math.cos(on)*.045});let ci=Math.max(.15,Ze);b.forEach(Le=>{Le.obj.rotation[Le.axis]+=Me*Le.speed*ci});let Ii=Ve>140&&W.aerial>.01;if(ne.visible=Ii,Ii){let Le=je(W.aerial,0,1),Tt=ts(Le);S.forEach((Ge,tt)=>{let bt=Math.sin(Ie*Ge.freq+Ge.phase);Ge.obj.scale.setScalar(Math.max(.01,Ge.baseScale*Tt)),Ge.obj.position.y=qe(Ge.basePos.y+.9,Ge.basePos.y,Le)+bt*Ge.ampY,Ge.obj.position.x=Ge.basePos.x+Math.sin(Ie*.35+tt*1.7)*.22,Ge.obj.rotation.z=Math.sin(Ie*.55+Ge.phase)*Ge.rotAmp}),xe.forEach((Ge,tt)=>{Ge.rotation.z+=Me*(tt===0?9.5:13)*ci}),Ce.forEach(Ge=>{let tt=Math.sin(Ie*5.8+Ge.phase)*.52;Ge.wingL&&(Ge.wingL.rotation.z=tt),Ge.wingR&&(Ge.wingR.rotation.z=-tt),Ge.obj.scale.setScalar(Math.max(.01,Ge.baseScale*Tt)),Ge.obj.position.y=qe(Ge.basePos.y+.8,Ge.basePos.y,Le)+Math.sin(Ie*1.4+Ge.phase)*.2,Ge.obj.position.x=Ge.basePos.x+Math.cos(Ie*.45+Ge.phase)*.36,Ge.obj.rotation.y=Ge.baseRotY+Math.sin(Ie*.45+Ge.phase)*.14})}let Pn=je(se*1.25,0,1);if(E.forEach(Le=>{Le.mat.emissiveIntensity=qe(Le.day,Le.night,Ae)*Math.max(.2,Pn)}),Ee>0){Ee=Math.max(0,Ee-Me),Oe.visible=!0,fe.opacity=Math.min(.85,Ee*1);for(let Le=0;Le<C;Le++)ee[Le*3]+=he[Le*3]*Me,ee[Le*3+1]+=he[Le*3+1]*Me,ee[Le*3+2]+=he[Le*3+2]*Me;ve.attributes.position.needsUpdate=!0}else Oe.visible=!1}}}var iM=xr-.34,sM=ei*.5-.34;function dp(i,e,t,n=null,s=null){let r=i.materials,o=$a(20261225),a=new Se;a.name="left-page-content";let l=new Se;l.name="right-page-content";let c=new Se;c.name="spine-vfold-content",c.position.set(0,-Ci,0),t.leftPageSurface.add(a),t.rightPageSurface.add(l),t.spineCenterGroup.add(c);let h=new Se,u=new Se,d=new Se;a.add(h,u,d);let f=new Se,g=new Se,_=new Se;l.add(f,g,_);let m=new Se;c.add(m);let p=new Se;p.name="layer-fx";let v=(H,G,Z="solid",V=[],X=.05)=>(H.name=G,H.userData.clipEntity=G,H.userData.clipCategory=Z,H.userData.clipAllowWith=V,H.userData.clipShrink=X,H),x=H=>(H.userData.clipIgnore=!0,H),y=[],E=(H,G)=>{H.traverse(Z=>{Z.isMesh&&(Z.userData.landmarkId=G,y.push(Z))})},b=[],S=[],T=[],w=[],M=new _n([new U(-5.85,.08,1.9),new U(-5.15,.08,4.08),new U(-2.5,.08,4.28),new U(0,.08,4.28),new U(2.5,.08,4.28),new U(5.15,.08,4.08),new U(5.85,.08,1.9),new U(5.75,.08,.25),new U(4.25,.08,-.95),new U(2.72,.08,-2.25),new U(0,.08,-2.75),new U(-2.72,.08,-2.25),new U(-4.25,.08,-.95),new U(-5.75,.08,.25)],!0,"catmullrom",.45);Vv(h,f,r,M),Wv(h,f,r,o),n&&n.pond&&n.props?Kf(h,r,n,e,b,T,E,v):Xv(h,r,e,b,T,E,v);let P=n&&n.cottage?jf(u,g,r,n,e,b,T,w,E,v,x):Lf(u,g,r,e,b,T,w,E,v,x),O=n&&n.market?Jf(g,r,n,e,b,T,E,v,x):Df(g,r,e,b,T,E,v,x),k=n&&n.carouselWindmill?Qf(u,r,n,e,E,v,x):Nf(u,r,e,E,v,x),z=Uf(g,r,e,E,v,x);Yv(u,g,r,e,o,v,x),cp(h,f,u,g,r,b,x);let Y=Hf(m,h,f,r,i.glowHaloMap,e,b,S,T,E,v,x),q=n&&n.train?ep(p,d,_,r,n,e,M,b,T,E,v,x,sn):Bf(p,d,_,r,e,M,T,E,v,x,sn),le=n&&n.pond?tp(d,n,E,v):qv(d,r,E,v),Q=$v(p,r,w,q.chimneyAnchor,x),ue=Zv(p,r,x),ge=Kv(p,o,i.softDotMap,x);Qi(h),Qi(f),Qi(u),Qi(g),z?.root&&Qi(z.root,new Set(z.root.children.filter(H=>H.type==="Group")));let de=up({spAssets:s,leftTerrain:h,rightTerrain:f,leftArch:u,rightArch:g,leftKinetic:d,rightKinetic:_,fxRoot:p,treeResult:Y,cottagesResult:P,marketResult:O,carouselResult:k,windmillResult:z,paperTrainResult:q,trackCurve:M,EXPLODED_LAYERS:sn,emissiveWindows:b,localLights:T,markEntity:v,markIgnore:x}),$={openAngleDeg:180,explodedAmount:0,targetExplodedAmount:0,themeId:"papercraft",themeProgress:0,targetThemeProgress:0,themeAnimActive:!1,themeTransitionDur:3.6,rpm:28,playing:!0,trainProgress:.14,trainBoost:0,treeSpinBoost:0,treeMusicTime:0,roofOpen:!1,roofProgress:0,marketCheerTime:0,pondTwirlTime:0,carouselBoostTime:0,carouselAngle:0,windmillAngle:0,skaterPhase:0,selectedLandmarkId:null,showAudioNodes:!1,snowEnabled:!0,confettiMode:!1,snowDensity:.65,windSpeed:.35};function Ue(H){$.themeId=H==="steampunk"?"steampunk":"papercraft",$.targetThemeProgress=$.themeId==="steampunk"?1:0,$.themeAnimActive=!0,de.triggerMorphBurst&&de.triggerMorphBurst()}function ie(H){let G=je(H,0,1);$.themeProgress=G,$.targetThemeProgress=G,$.themeAnimActive=!1,$.themeId=G>=.5?"steampunk":"papercraft"}function _e(H){for(let G of e)G.visible=H}function I(H,G){let Z=$.openAngleDeg,V=zt(160,178,Z);$.explodedAmount=qe($.explodedAmount,$.targetExplodedAmount*V,Math.min(1,H*6.5));let X=$.explodedAmount;h.position.y=X*sn[1].offsetY,f.position.y=X*sn[1].offsetY,u.position.y=X*sn[2].offsetY,g.position.y=X*sn[2].offsetY,m.position.y=X*sn[3].offsetY,d.position.y=X*sn[4].offsetY,_.position.y=X*sn[4].offsetY,a.visible=G.itemsVisible,l.visible=G.itemsVisible,c.visible=G.itemsVisible,a.scale.set(1,G.pageScaleY,1),l.scale.set(1,G.pageScaleY,1);let D=qe(.02,1,zt(38,165,Z));Y.treeWrap.scale.set(D,G.treeScaleY,qe(.18,1,zt(32,158,Z))),c.position.y=qe(.12,-Ci,zt(20,165,Z)),p.visible=Z>65}function A(H){switch(H){case"tree-music":return $.treeSpinBoost=2.6,$.treeMusicTime=4.2,"\u5DF2\u5C55\u5F00\u5723\u8BDE\u6811\u516B\u97F3\u76D2\uFF0C\u5F69\u706F\u5F8B\u52A8\u4E2D";case"train-whistle":return $.trainBoost=2.2,Q.burstTrainSteam(),"\u84B8\u6C7D\u5C0F\u706B\u8F66\u62C9\u54CD\u9EC4\u94DC\u53CC\u97F3\u6C7D\u7B1B\u5E76\u52A0\u901F\u51FA\u53D1";case"cottage-roof":return $.roofOpen=!$.roofOpen,$.roofOpen?"03 \u53F7\u5C0F\u5C4B\u539A\u96EA\u5C4B\u9876\u5DF2\u6380\u5F00\uFF0C\u7AA5\u89C1\u6696\u5FC3\u58C1\u7089\u4E0E\u6276\u624B\u6905":"03 \u53F7\u5C0F\u5C4B\u5C4B\u9876\u5DF2\u8F7B\u8F7B\u5408\u4E0A";case"market-cheer":return $.marketCheerTime=4,"\u51AC\u65E5\u5E02\u96C6\u4E32\u706F\u70B9\u4EAE\uFF0C\u6BDB\u6BE1\u6751\u6C11\u6B22\u547C\u6447\u94C3";case"pond-twirl":return $.pondTwirlTime=4.2,"\u51B0\u9762\u6ED1\u51B0\u5C0F\u4EBA\u5F00\u542F\u82B1\u6837\u65CB\u8F6C\u8868\u6F14";case"carousel-boost":return $.carouselBoostTime=4.5,"\u65CB\u8F6C\u6728\u9A6C\u4E0E\u7EB8\u98CE\u8F66\u5F00\u542F\u534E\u5C14\u5179\u52A0\u901F";default:return"\u673A\u5173\u5DF2\u89E6\u53D1"}}function F(H,G,Z,V){I(H,V);let X=$.playing?$.rpm/28:0;$.trainBoost=Math.max(0,$.trainBoost-H*.72),$.treeSpinBoost=Math.max(0,$.treeSpinBoost-H*.85),$.treeMusicTime=Math.max(0,$.treeMusicTime-H),$.marketCheerTime=Math.max(0,$.marketCheerTime-H),$.pondTwirlTime=Math.max(0,$.pondTwirlTime-H),$.carouselBoostTime=Math.max(0,$.carouselBoostTime-H);let D=$.openAngleDeg>=166,ce=D?.044*X+.085*$.trainBoost:0;$.trainProgress=($.trainProgress+H*ce)%1,q.update($.trainProgress,G,X+$.trainBoost,D,$.openAngleDeg,$.explodedAmount,Z);let ne=.74*X+($.pondTwirlTime>0?1.55:0);$.skaterPhase+=H*ne,le.update($.skaterPhase,$.pondTwirlTime>0,G,H);let be=.86*X+($.carouselBoostTime>0?2.2:0);$.carouselAngle+=H*be,$.windmillAngle+=H*(.9*X+($.carouselBoostTime>0?1.8:0)),k.update($.carouselAngle,G,Z,$.carouselBoostTime>0),z.update($.windmillAngle),Y.update(H,G,Z,$.treeSpinBoost,$.treeMusicTime>0);let xe=$.roofOpen?1:0;if($.roofProgress=qe($.roofProgress,xe,Math.min(1,H*6)),P.update($.roofProgress,G,Z),O.update(G,Z,$.marketCheerTime>0),$.themeAnimActive){let He=H/Math.max(.5,$.themeTransitionDur);$.themeProgress<$.targetThemeProgress?$.themeProgress=Math.min($.targetThemeProgress,$.themeProgress+He):$.themeProgress=Math.max($.targetThemeProgress,$.themeProgress-He),Math.abs($.themeProgress-$.targetThemeProgress)<1e-4&&($.themeProgress=$.targetThemeProgress,$.themeAnimActive=!1)}Q.update(H,D,X+$.trainBoost),ge.update(H,G,$.snowEnabled&&$.openAngleDeg>90,$.confettiMode,$.snowDensity,$.windSpeed),ue.update(G,$.selectedLandmarkId,$.showAudioNodes,q.currentPos,$.explodedAmount),de.update({progress:$.themeProgress,dt:H,elapsed:G,nightFactor:Z,speedFactor:X+$.trainBoost,openAngleDeg:$.openAngleDeg,explodedAmt:$.explodedAmount,trainProgress:$.trainProgress,windmillAngle:$.windmillAngle})}return{worldRoot:p,interactiveMeshes:y,emissiveWindows:b,treeFairyMats:S,localLights:T,state:$,steampunkAvailable:de.available,setTheme:Ue,setThemeProgress:ie,setSteampunkPrewarmVisible:H=>{de.setPrewarmVisible&&de.setPrewarmVisible(H)},getThemeProgress:()=>$.themeProgress,getTrainPosition:()=>q.currentPos.clone(),getExplodedOffset:H=>{let G=sn.findIndex(Z=>Z.id===H);return G>=0?sn[G].offsetY*$.explodedAmount:0},setFoldBlueprintVisible:_e,triggerAction:A,update:F}}function Vv(i,e,t,n){let r=new Ke(.62,.055,.11),o=new Ke(.76,.025,.24),a=new U(0,1,0),l=[],c=[],h=180;for(let v=0;v<=h;v++){let x=v/h,y=n.getPointAt(x),E=n.getTangentAt(x).normalize(),b=new U().crossVectors(E,a).normalize(),S={l:y.clone().addScaledVector(b,-.19).add(new U(0,.05,0)),r:y.clone().addScaledVector(b,.19).add(new U(0,.05,0)),x:y.x};y.x<=-.06?l.push(S):y.x>=.06&&c.push(S)}let u=[],d=[],f=[],g=[],_=new ut;for(let v=0;v<86;v++){let x=v/86,y=n.getPointAt(x),E=n.getTangentAt(x).normalize(),b=y.x<-.02;_.position.set(y.x,.015,y.z),_.lookAt(y.x+E.x,.015,y.z+E.z),_.updateMatrix(),(b?u:d).push(_.matrix.clone()),_.position.set(y.x,.036,y.z),_.lookAt(y.x+E.x,.036,y.z+E.z),_.updateMatrix(),(b?f:g).push(_.matrix.clone())}let m=(v,x,y,E,b)=>{if(E.length===0)return;let S=new wn(x,y,E.length);for(let T=0;T<E.length;T++)S.setMatrixAt(T,E[T]);S.instanceMatrix.needsUpdate=!0,S.castShadow=b,S.receiveShadow=!0,S.userData.clipIgnore=!0,v.add(S)};m(i,o,t.kraft,u,!1),m(e,o,t.kraft,d,!1),m(i,r,t.barkDark,f,!1),m(e,r,t.barkDark,g,!1);let p=(v,x)=>{let y=[],E=[];for(let b=0;b<v.length;b++){let S=v[b];E.length>0&&E[E.length-1].l.distanceTo(S.l)>.85&&(E.length>=2&&y.push(E),E=[]),E.push(S)}E.length>=2&&y.push(E);for(let b of y)for(let S of["l","r"]){let T=new _n(b.map(M=>M[S]),!1),w=new R(new dr(T,Math.max(16,b.length*2),.026,6,!1),t.metalDark);w.castShadow=!0,x.add(w)}};p(l,i),p(c,e)}function Wv(i,e,t,n){let s=[[-6.95,.9],[-6.85,2.7],[-6.6,4.35],[-4.55,4.82],[-1.35,4.8]],r=[[6.95,.9],[6.85,2.7],[6.6,4.35],[4.55,4.82],[1.35,4.8]],o=(a,l,c)=>{let h=new Se;h.position.set(l,0,c);let u=2+Math.floor(n()*3);for(let d=0;d<u;d++){let f=.16+n()*.1,g=new R(new li(f,1),t.cotton),_=.48;g.scale.set(1.12,_,.96),g.position.set((n()-.5)*.34,f*_+.01,(n()-.5)*.2),g.receiveShadow=!0,h.add(g)}a.add(h)};s.forEach(([a,l])=>o(i,a,l)),r.forEach(([a,l])=>o(e,a,l))}function Xv(i,e,t,n,s,r,o){let a=new Se;a.position.set(-3.05,.02,2.05),o(a,"pond-base","terrain",["skater-0","skater-1","skater-2","pond-fence","pond-bench","pond-lamp-0","pond-lamp-1"],.06);let l=(y=1)=>{let E=new Wi,b=[[-1.95,.15],[-1.65,1.05],[-.55,1.25],[.35,.85],[1.25,1.12],[1.95,.4],[1.75,-.68],[.75,-1.18],[-.45,-.95],[-1.55,-.88]].map(([S,T])=>new ye(S*y,T*y));return E.moveTo(b[0].x,b[0].y),E.splineThru([...b.slice(1),b[0]]),E},c=new Xi(l(1.06),{depth:.12,bevelEnabled:!0,bevelThickness:.02,bevelSize:.04,bevelSegments:2});c.rotateX(-Math.PI*.5);let h=new R(c,e.paperSnow);h.position.y=.02,h.receiveShadow=!0,h.castShadow=!0,a.add(h);let u=new Xi(l(.95),{depth:.145,bevelEnabled:!1});u.rotateX(-Math.PI*.5);let d=new R(u,e.ice);d.receiveShadow=!0,a.add(d);let f=[];for(let y=0;y<=56;y++){let E=_r(y/56*Math.PI*2,1.18,.72);f.push(new U(E.x,.155,E.z))}let g=new Sn(new at().setFromPoints(f),new Ct({color:16777215,transparent:!0,opacity:.58}));a.add(g);for(let y=0;y<8;y++){let E=-.3+y/7*(Math.PI*1.15),b=Math.cos(E)*2.08,S=Math.sin(E)*1.32,T=new R(pe(.085,.36,.085,.025,2),e.barkDark);T.position.set(b,.24,S),T.castShadow=!0;let w=new R(new Qe(.048,8,6),e.paperSnow);if(w.scale.set(1.05,.65,1.05),w.position.set(b,.43,S),a.add(T,w),y<7){let M=-.3+(y+1)/7*(Math.PI*1.15),P=Math.cos(M)*2.08,O=Math.sin(M)*1.32,k=Math.hypot(P-b,O-S);for(let z of[.22,.34]){let Y=new R(pe(k,.048,.044,.016,2),e.corrugatedBrown);Y.position.set((b+P)/2,z,(S+O)/2),Y.rotation.y=-Math.atan2(O-S,P-b),a.add(Y)}}}let _=co(e);_.position.set(-.35,.14,1.48),_.rotation.y=Math.PI,a.add(_);let m=Ka(e,n,s);m.position.set(1.92,.12,-.58);let p=Ka(e,n,s);p.position.set(-1.95,.12,-.45),a.add(m,p);let v=[[-1.45,1.05,.34,.42],[1.48,.92,.3,.38],[1.25,-1.08,.28,.36]];for(let[y,E,b,S]of v){let T=new R(new li(b,2),e.cotton);T.scale.set(1.45,S,.95),T.position.set(y,b*S+.08,E),T.receiveShadow=!0,a.add(T)}let x=new Bt(new Wt(c,28),new Ct({color:10373691,transparent:!0,opacity:.65}));x.visible=!1,h.add(x),t.push(x),r(a,"pond"),i.add(a)}function Yv(i,e,t,n,s,r,o){[[-6.95,-4.4],[-6.9,1.55],[-6.8,3.65],[-6.7,4.45],[-.48,-4.45],[6.95,-1.75],[6.85,1.55],[6.8,3.65],[6.7,4.45],[.48,-4.45]].forEach(([l,c],h)=>{let u=new Se;u.position.set(l,.08,c),r(u,`pine-${h}`,"pine",["terrain"],.12),Gn(u,t,1.25,1.25,.008,o);let d=.62+s()*.28,f=new R(new De(.06,.095,.36,6),t.barkDark);f.position.y=.18,u.add(f);let g=h%2===0?t.feltGreen:t.feltGreenLight;for(let m=0;m<3;m++){let p=ji(.54-m*.12,.66-m*.06,8,.76),v=new R(p,g);v.position.y=.58+m*.36,v.castShadow=!0,v.receiveShadow=!0,u.add(v);let x=new R(ji(.55-m*.12,.12,8,.8),t.paperSnow);if(x.position.y=.3+m*.36,u.add(x),m===0&&h%3===0){let y=new Bt(new Wt(p,18),new Ct({color:10373691,transparent:!0,opacity:.55}));y.visible=!1,v.add(y),n.push(y)}}let _=new R(new _t(.15,.2,8),t.paperSnow);_.position.y=1.62,u.add(_),u.scale.setScalar(d),(l<0?i:e).add(u)})}function qv(i,e,t,n){let r=[{offset:0,color:10373691,rx:1.18,rz:.74},{offset:Math.PI*2/3,color:4024915,rx:1.12,rz:.7},{offset:Math.PI*4/3,color:14262347,rx:1.06,rz:.66}].map((o,a)=>{let l=Nh(e,o.color,!0);return n(l.root,`skater-${a}`,"skater",["pond-base","terrain"],.03),t(l.root,"pond"),i.add(l.root),{...l,...o}});return{update(o,a,l,c){for(let h of r){let u=_r(o+h.offset,h.rx,h.rz);h.root.position.set(-3.05+u.x,.145,2.05+u.z),a?h.root.rotation.y+=c*9.5:h.root.rotation.y=u.heading,h.root.rotation.z=u.roll;let d=Math.sin(l*5.2+h.offset)*.42;h.legL.rotation.x=d,h.legR.rotation.x=-d,h.armL.rotation.x=-d*.6,h.armR.rotation.x=d*.6}}}}function $v(i,e,t,n,s){let r=[],o=new li(.15,1),a=d=>{let f=new Fe({color:16513267,roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),g=new R(o,f);return s(g),g.visible=!1,i.add(g),{mesh:g,mat:f,isTrain:d,age:0,life:1.6+Math.random()*.7,vel:new U,active:!1,driftSeed:Math.random()*Math.PI*2}};for(let d=0;d<16;d++)r.push(a(!1));for(let d=0;d<16;d++)r.push(a(!0));let l=new U,c=0,h=0,u=(d,f,g=.55)=>{let _=r.find(m=>m.isTrain===f&&!m.active);!_||!d||(d.getWorldPosition(l),_.active=!0,_.age=0,_.life=f?1.55+Math.random()*.5:2.4+Math.random()*.85,_.mesh.position.copy(l),_.mesh.scale.setScalar(g),_.mat.opacity=f?.74:.62,_.mesh.visible=!0,_.vel.set((Math.random()-.5)*.16,f?.82:.44,(Math.random()-.5)*.16))};return{burstTrainSteam(){for(let d=0;d<6;d++)u(n,!0,.78+d*.08)},update(d,f,g){f&&(c+=d,c>.42&&t.length>0&&(c=0,u(t[Math.floor(Math.random()*t.length)],!1,.46)),h+=d*Math.max(.4,g),h>.19&&(h=0,u(n,!0,.5)));for(let _ of r){if(!_.active)continue;_.age+=d;let m=_.age/_.life;if(m>=1){_.active=!1,_.mesh.visible=!1,_.mat.opacity=0;continue}_.mesh.position.addScaledVector(_.vel,d),_.mesh.position.x+=Math.sin(_.age*3.2+_.driftSeed)*d*.2,_.mesh.position.z+=Math.cos(_.age*2.4+_.driftSeed)*d*.1;let p=(_.isTrain?.38:.32)+Math.pow(m,.72)*(_.isTrain?.92:.76);_.mesh.scale.setScalar(p);let v=Math.min(1,m/.14),x=Math.pow(Math.max(0,1-m),1.55);_.mat.opacity=(_.isTrain?.62:.46)*v*x}}}}function Zv(i,e,t){let n=new Se;t(n);let s=new R(new ur(.95,1.08,32),new yt({color:14262347,side:Rt,transparent:!0,opacity:.9})),r=new R(new ur(1.26,1.33,32),new yt({color:10373691,side:Rt,transparent:!0,opacity:.72}));s.rotation.x=-Math.PI*.5,r.rotation.x=-Math.PI*.5,n.add(s,r),n.visible=!1,i.add(n);let o=un.map(a=>{let l=new R(new ur(.8,.92,32),new yt({color:4024915,side:Rt,transparent:!0,opacity:.55}));return t(l),l.rotation.x=-Math.PI*.5,l.position.set(a.audioPos[0],.22,a.audioPos[2]),l.visible=!1,i.add(l),{id:a.id,mesh:l,phase:Math.random()*6}});return{update(a,l,c,h,u){if(l&&u<.2){let d=un.find(f=>f.id===l);if(d){n.visible=!0;let f=l==="train"?[h.x,.24,h.z]:[d.target[0],.24,d.target[2]];n.position.set(f[0],f[1],f[2]),n.scale.setScalar(1+Math.sin(a*4.5)*.08),r.rotation.z=a*.6}}else n.visible=!1;for(let d of o){if(d.mesh.visible=c,!c)continue;d.id==="train"&&d.mesh.position.set(h.x,.24,h.z);let f=(a*.65+d.phase)%1;d.mesh.scale.setScalar(.65+f*1.9),d.mesh.material.opacity=(1-f)*.65}}}}function Kv(i,e,t,n){let o=new Float32Array(2040),a=new Float32Array(680),l=new Float32Array(680);for(let E=0;E<680;E++)o[E*3]=(e()-.5)*20,o[E*3+1]=.2+e()*11.5,o[E*3+2]=(e()-.5)*16,a[E]=.65+e()*1.1,l[E]=e()*Math.PI*2;let c=new at;c.setAttribute("position",new St(o.subarray(0,460*3),3));let h=new Un({color:16054524,map:t,size:.12,transparent:!0,opacity:.72,alphaTest:.03,depthWrite:!1}),u=new Qn(c,h);n(u),i.add(u);let d=new at;d.setAttribute("position",new St(o.subarray(460*3),3));let f=new Un({color:16777215,map:t,size:.2,transparent:!0,opacity:.54,alphaTest:.03,depthWrite:!1}),g=new Qn(d,f);n(g),i.add(g);let _=new Lt(.14,.1),m=new yt({side:Rt}),p=260,v=new wn(_,m,p);n(v);let x=[new we(10373691),new we(14262347),new we(4024915),new we(16117739)];for(let E=0;E<p;E++)v.setColorAt(E,x[E%x.length]);v.instanceColor.needsUpdate=!0,v.visible=!1,i.add(v);let y=new ut;return{update(E,b,S,T,w,M){let P=S&&!T;if(u.visible=P,g.visible=P,v.visible=S&&T,!S)return;let O=je(w,0,1),k=T?Math.max(10,Math.floor(p*O)):Math.max(10,Math.floor(680*O));for(let z=0;z<k;z++){let Y=z*3;o[Y+1]-=E*a[z]*.88,o[Y]+=Math.sin(b*.8+l[z])*E*.32+E*M*1.35,o[Y+1]<.1&&(o[Y+1]=11.2,o[Y]=(e()-.5)*20,o[Y+2]=(e()-.5)*16),o[Y]>10.5&&(o[Y]=-10.5)}if(T){v.count=k;for(let z=0;z<k;z++){let Y=z*3;y.position.set(o[Y],o[Y+1],o[Y+2]),y.rotation.set(b*2.1+l[z],b*1.5+z*.3,b*1.1+l[z]),y.updateMatrix(),v.setMatrixAt(z,y.matrix)}v.instanceMatrix.needsUpdate=!0}else{let z=Math.min(460,Math.max(6,Math.floor(460*O))),Y=Math.min(220,Math.max(4,Math.floor(220*O)));c.setDrawRange(0,z),d.setDrawRange(0,Y),c.attributes.position.needsUpdate=!0,d.attributes.position.needsUpdate=!0}}}}var Wn=[{hour:6,skyTop:new we(5390152),skyBottom:new we(10384472),fog:new we(8215110),keyColor:new we(16765074),keyIntensity:1.92,keyPos:new U(-12,9.2,8.5),hemiSky:new we(15259074),hemiGround:new we(5651499),hemiIntensity:.58,fillIntensity:.28,fogDensity:.009,nightFactor:.22},{hour:13,skyTop:new we(3285272),skyBottom:new we(5979434),fog:new we(4796706),keyColor:new we(16769461),keyIntensity:2.38,keyPos:new U(12.5,11.6,9.5),hemiSky:new we(12769518),hemiGround:new we(4862240),hemiIntensity:.42,fillIntensity:.22,fogDensity:.0072,nightFactor:.08},{hour:17.5,skyTop:new we(2629176),skyBottom:new we(11689782),fog:new we(5058616),keyColor:new we(16749124),keyIntensity:1.55,keyPos:new U(14,6.8,6.5),hemiSky:new we(7229282),hemiGround:new we(3153944),hemiIntensity:.36,fillIntensity:.18,fogDensity:.011,nightFactor:.72},{hour:22,skyTop:new we(462878),skyBottom:new we(1254459),fog:new we(924719),keyColor:new we(8696557),keyIntensity:.66,keyPos:new U(-8.5,12.5,9),hemiSky:new we(2441830),hemiGround:new we(1314572),hemiIntensity:.22,fillIntensity:.13,fogDensity:.014,nightFactor:1}];function fp(i,e){let t=new gs(16774628,2);t.position.set(10,16,11),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=2,t.shadow.camera.far=36;let n=9.8;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.bias=-9e-4,t.shadow.normalBias=.045,i.add(t);let s=new Ua(16513008,9401436,1.2);i.add(s);let r=new gs(11982062,.55);r.position.set(-11,7,-9),i.add(r);let o=new fa(15591130,.021);i.fog=o;let a={uTopColor:{value:new we(11980509)},uBottomColor:{value:new we(15920096)}},l=new Qe(56,28,18),c=new Ot({uniforms:a,side:jt,depthWrite:!1,vertexShader:`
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
    `}),h=new R(l,c);i.add(h);let u=240,d=new Float32Array(u*3);for(let M=0;M<u;M++){let P=Math.random()*Math.PI*2,O=Math.acos(.25+Math.random()*.75),k=42;d[M*3]=k*Math.sin(O)*Math.cos(P),d[M*3+1]=k*Math.cos(O),d[M*3+2]=k*Math.sin(O)*Math.sin(P)}let f=new at;f.setAttribute("position",new St(d,3));let g=new Un({color:16774088,map:e,size:.42,transparent:!0,opacity:0,alphaTest:.04,depthWrite:!1}),_=new Qn(f,g);i.add(_);let m=0,p=new we,v=new we,x=new we(726569),y=new we(2959933),E=new we(1450294),b=new we(16764808),S=new we(11982062),T=new we(16769722);function w(M,P,O=0){let k=je(M,6,24),z=je(O,0,1),Y=Wn[0],q=Wn[Wn.length-1],le=0;if(k>=Wn[Wn.length-1].hour)Y=q=Wn[Wn.length-1],le=0;else for(let ue=0;ue<Wn.length-1;ue++)if(k>=Wn[ue].hour&&k<=Wn[ue+1].hour){Y=Wn[ue],q=Wn[ue+1],le=(k-Y.hour)/(q.hour-Y.hour);break}p.copy(Y.skyTop).lerp(q.skyTop,le),v.copy(Y.skyBottom).lerp(q.skyBottom,le),p.lerp(x,z*.72),v.lerp(y,z*.62),a.uTopColor.value.copy(p),a.uBottomColor.value.copy(v),o.color.copy(Y.fog).lerp(q.fog,le).lerp(E,z*.65),o.density=qe(Y.fogDensity??.012,q.fogDensity??.012,le)*qe(1,.85,z),i.background&&i.background.isColor?i.background.copy(o.color):i.background=o.color.clone(),t.color.copy(Y.keyColor).lerp(q.keyColor,le).lerp(b,z*.45),t.intensity=qe(Y.keyIntensity,q.keyIntensity,le)*qe(1,1.08,z),t.position.copy(Y.keyPos).lerp(q.keyPos,le),s.color.copy(Y.hemiSky).lerp(q.hemiSky,le),s.groundColor.copy(Y.hemiGround).lerp(q.hemiGround,le),s.intensity=qe(Y.hemiIntensity,q.hemiIntensity,le)*qe(1,1.12,z),r.color.copy(S).lerp(T,z*.55),r.intensity=qe(Y.fillIntensity,q.fillIntensity,le)*qe(1,1.25,z),m=qe(Y.nightFactor,q.nightFactor,le),i.environmentIntensity=qe(.28,.14,m)+z*qe(.42,.24,m);let Q=je((m-.35)/.65,0,.95);if(g.opacity=Math.max(Q,z*.88),P){for(let ue of P.emissiveWindows)ue.mat.emissiveIntensity=qe(ue.day,ue.night,m);for(let ue of P.localLights)ue.light.intensity=qe(ue.day,ue.night,m)}return m}return{applyHour:w,getNightFactor:()=>m,update(M){g.opacity>.05&&(_.rotation.y=M*.008)}}}var tl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},jv=new Vi(-1,1,1,-1,0,1),fu=class extends at{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},Jv=new fu,ns=class{constructor(e){this._mesh=new R(Jv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Er=class extends Cn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ot?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ki.clone(e.uniforms),this.material=new Ot({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ns(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fo=class extends Cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nl=class extends Cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var il=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Er(tl),this.copyPass.material.blending=si,this.clock=new mr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}fo!==void 0&&(o instanceof fo?n=!0:o instanceof nl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sl=class extends Cn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new we}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var pp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Mr=class i extends Cn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new we(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(r,o,{type:Rn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new nn(r,o,{type:Rn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new nn(r,o,{type:Rn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=pp;this.highPassUniforms=Ki.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ot({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ye(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=tl;this.copyUniforms=Ki.clone(h.uniforms),this.blendMaterial=new Ot({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new we,this.oldClearAlpha=1,this.basic=new yt,this.fsQuad=new ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ye(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ot({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Ot({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Mr.BlurDirectionX=new ye(1,0);Mr.BlurDirectionY=new ye(0,1);var mp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var rl=class extends Cn{constructor(){super();let e=mp;this.uniforms=Ki.clone(e.uniforms),this.material=new Ia({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ph&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Qv={uniforms:{tDiffuse:{value:null},uStrength:{value:0},uFocusY:{value:.5},uBandWidth:{value:.25},uVignette:{value:.16},uResolution:{value:new ye(1280,720)}},vertexShader:`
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
  `};function eE(i){if(typeof window>"u"||typeof navigator>"u")return!1;let e=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(e),n=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);if(t||n)return!1;let s=i.getContext();return s?i.capabilities&&i.capabilities.isWebGL2?!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")):!!(s.getExtension("EXT_color_buffer_half_float")&&s.getExtension("OES_texture_half_float_linear")):!1}function gp(i,e,t){let n=eE(i),s=null,r=null,o=null,a=0,l=0,c=1280,h=720,u=1,d=!1;function f(){if(!n)return!1;if(s)return!0;try{let g=i.getContext(),_=new nn(Math.max(1,Math.floor(c*u)),Math.max(1,Math.floor(h*u)),{type:Rn,minFilter:tn,magFilter:tn});s=new il(i,_);let m=new sl(e,t);r=new Mr(new ye(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),.08+l*.24,.42,1.18),o=new Er(Qv),o.uniforms.uStrength.value=a,o.uniforms.uVignette.value=.14+l*.14,o.uniforms.uResolution.value.set(c*u,h*u);let p=new rl;if(s.addPass(m),s.addPass(r),s.addPass(o),s.addPass(p),s.setPixelRatio(u),s.setSize(c,h),!d&&g){d=!0,i.setRenderTarget(_);let v=g.checkFramebufferStatus(g.FRAMEBUFFER);if(i.setRenderTarget(null),v!==g.FRAMEBUFFER_COMPLETE)throw new Error(`HalfFloat FBO incomplete: 0x${v.toString(16)}`)}return!0}catch(g){return console.warn("[\u540E\u5904\u7406] \u56DE\u9000\u81F3\u539F\u751F\u76F4\u51FA\u6E32\u67D3:",g?.message||g),s&&(s.dispose(),s=null),n=!1,!1}}return{isSupported:()=>n,setTiltShift(g){a=Math.max(0,Math.min(1,g)),o&&(o.uniforms.uStrength.value=a)},setBloomForNight(g){l=Math.max(0,Math.min(1,g)),r&&(r.strength=.08+l*.24),o&&(o.uniforms.uVignette.value=.14+l*.14)},resize(g,_,m){c=Math.max(1,g),h=Math.max(1,_),u=m,s&&(s.setPixelRatio(m),s.setSize(c,h),r.setSize(Math.max(1,Math.floor(c*.25)),Math.max(1,Math.floor(h*.25))),o.uniforms.uResolution.value.set(c*m,h*m))},render(){if(!n||a<=.005&&l<.22){i.render(e,t);return}f()?s.render():i.render(e,t)},dispose(){s&&s.dispose()}}}function pu(i,e,t={}){let n=[`[\u7EB8\u827A\u666F\u89C2] ${e}`];for(let[r,o]of Object.entries(t))o!==void 0&&(typeof o=="number"&&!Number.isInteger(o)?n.push(`${r}=${o.toFixed(2)}`):n.push(`${r}=${String(o)}`));let s=n.join(" ");i==="error"?console.error(s):i==="warn"?console.warn(s):console.log(s)}var en={info:(i,e)=>pu("info",i,e),warn:(i,e)=>pu("warn",i,e),error:(i,e)=>pu("error",i,e)};var yp=[[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[783.99,.5],[523.25,.75],[587.33,.25],[659.25,1.5],[0,.5],[698.46,.5],[698.46,.5],[698.46,.75],[698.46,.25],[698.46,.5],[659.25,.5],[659.25,.5],[659.25,.25],[659.25,.25],[659.25,.5],[587.33,.5],[587.33,.5],[659.25,.5],[587.33,1],[783.99,1]];function _p(){let i=null,e=null,t=null,n=null,s=null,r=null,o=null,a=null,l=0,c={unlocked:!1,enabled:!1,masterVol:.72,musicVol:.65,ambientVol:.55,sfxVol:.8};function h(){if(i)return!0;let y=window.AudioContext||window.webkitAudioContext;if(!y)return en.warn("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Web Audio API"),!1;i=new y,e=i.createGain(),t=i.createGain(),n=i.createGain(),s=i.createGain(),r=i.createAnalyser(),r.fftSize=256,e.gain.value=0,t.gain.value=c.musicVol,n.gain.value=c.ambientVol,s.gain.value=c.sfxVol,t.connect(e),n.connect(e),s.connect(e),e.connect(r),r.connect(i.destination);let E=i.sampleRate*2;o=i.createBuffer(1,E,i.sampleRate);let b=o.getChannelData(0);for(let S=0;S<E;S++)b[S]=Math.random()*2-1;return u(),f(),c.unlocked=!0,en.info("\u7A7A\u95F4\u97F3\u666F\u5F15\u64CE\u5DF2\u521D\u59CB\u5316",{sampleRate:i.sampleRate}),!0}function u(){let y=i.createBufferSource();y.buffer=o,y.loop=!0;let E=i.createBiquadFilter();E.type="bandpass",E.frequency.value=340,E.Q.value=.85;let b=i.createOscillator(),S=i.createGain();b.frequency.value=.14,S.gain.value=180,b.connect(S),S.connect(E.frequency);let T=i.createGain();T.gain.value=.14,y.connect(E),E.connect(T),T.connect(n),y.start(),b.start()}function d(y,E=.8,b=0,S=.22){if(!i||!c.enabled||y<=0)return;let T=i.currentTime,w=i.createOscillator(),M=i.createOscillator(),P=i.createGain(),O=i.createStereoPanner();w.type="sine",w.frequency.setValueAtTime(y,T),M.type="triangle",M.frequency.setValueAtTime(y*2,T);let k=i.createGain();k.gain.value=.22,P.gain.setValueAtTime(1e-4,T),P.gain.exponentialRampToValueAtTime(S,T+.015),P.gain.exponentialRampToValueAtTime(1e-4,T+E),O.pan.value=je(b,-.85,.85),w.connect(P),M.connect(k),k.connect(P),P.connect(O),O.connect(t),w.start(T),M.start(T),w.stop(T+E+.05),M.stop(T+E+.05)}function f(){let y=()=>{if(!i)return;let[E,b]=yp[l%yp.length];l++,c.enabled&&E>0&&d(E,b*.82,0,.16),a=window.setTimeout(y,b*380)};y()}function g(){if(!h()||!c.enabled)return;let y=i.currentTime,E=i.createBufferSource();E.buffer=o;let b=i.createBiquadFilter();b.type="bandpass",b.frequency.setValueAtTime(1600,y),b.frequency.exponentialRampToValueAtTime(750,y+.24),b.Q.value=1.6;let S=i.createGain();S.gain.setValueAtTime(.001,y),S.gain.linearRampToValueAtTime(.22,y+.05),S.gain.exponentialRampToValueAtTime(.001,y+.28),E.connect(b),b.connect(S),S.connect(s),E.start(y),E.stop(y+.3)}function _(){if(!h()||!c.enabled)return;let y=i.currentTime;for(let E of[0,.36])for(let b of[392,493.88,587.33]){let S=i.createOscillator(),T=i.createGain();S.type="triangle",S.frequency.setValueAtTime(b,y+E),T.gain.setValueAtTime(.001,y+E),T.gain.linearRampToValueAtTime(.085,y+E+.04),T.gain.exponentialRampToValueAtTime(.001,y+E+.32),S.connect(T),T.connect(s),S.start(y+E),S.stop(y+E+.35)}}function m(){!h()||!c.enabled||[1046.5,1318.5,1567.98].forEach((y,E)=>{window.setTimeout(()=>d(y,.6,(E-1)*.35,.14),E*95)})}function p(){if(!i)return;let y=i.currentTime,E=c.enabled?c.masterVol:0;e.gain.cancelScheduledValues(y),e.gain.setTargetAtTime(E,y,.08),t.gain.setTargetAtTime(c.musicVol,y,.06),n.gain.setTargetAtTime(c.ambientVol,y,.06),s.gain.setTargetAtTime(c.sfxVol,y,.06)}function v(y){if(!i||!c.enabled)return;let E=je(1.15-(y-5)/26,.45,1);t.gain.setTargetAtTime(c.musicVol*E,i.currentTime,.12)}function x(y,E){if(!y)return;let b=y.getContext("2d"),S=y.width,T=y.height;b.clearRect(0,0,S,T),b.strokeStyle="rgba(130, 108, 82, 0.25)",b.lineWidth=1,b.beginPath(),b.moveTo(0,T/2),b.lineTo(S,T/2),b.stroke();let w=(P,O,k,z)=>{b.strokeStyle=P,b.lineWidth=1.6,b.beginPath();let Y=48;for(let q=0;q<=Y;q++){let le=q/Y,Q=le*S,ue=Math.sin(le*Math.PI),ge=Math.sin(le*Math.PI*z+E*3.2+k)*ue*O;if(r&&c.enabled){let $=new Uint8Array(r.frequencyBinCount);r.getByteTimeDomainData($);let Ue=Math.floor(le*($.length-1)),ie=($[Ue]-128)/128;ge=ge*.4+ie*T*.42*ue}let de=T/2+ge;q===0?b.moveTo(Q,de):b.lineTo(Q,de)}b.stroke()},M=c.enabled?T*.28*c.masterVol:T*.04;w("#D9A04B",M,0,5.2),w("#3D6A53",M*.65,1.4,7.6)}return{state:c,async toggle(y){let E=y!==void 0?y:!c.enabled;if(c.enabled=E,E&&h()){if(i.state==="suspended")try{await i.resume()}catch{}d(783.99,.55,0,.14)}return p(),en.info("\u5207\u6362\u7A7A\u95F4\u97F3\u6548\u5F00\u5173",{enabled:c.enabled}),c.enabled},setVolumes({master:y,music:E,ambient:b,sfx:S}){y!==void 0&&(c.masterVol=je(y,0,1)),E!==void 0&&(c.musicVol=je(E,0,1)),b!==void 0&&(c.ambientVol=je(b,0,1)),S!==void 0&&(c.sfxVol=je(S,0,1)),p()},playPaperRustle:g,playTrainWhistle:_,playBellBurst:m,playClockworkMorph(y=!0){if(!h()||!c.enabled)return;let E=i.currentTime;for(let M=0;M<8;M++){let P=i.createOscillator(),O=i.createGain(),k=E+M*.085,z=y?420+M*55:860-M*55;P.type="triangle",P.frequency.setValueAtTime(z,k),P.frequency.exponentialRampToValueAtTime(z*.55,k+.045),O.gain.setValueAtTime(.001,k),O.gain.linearRampToValueAtTime(.11,k+.006),O.gain.exponentialRampToValueAtTime(.001,k+.055),P.connect(O),O.connect(s),P.start(k),P.stop(k+.065)}let b=i.createBufferSource();b.buffer=o;let S=i.createBiquadFilter();S.type="bandpass",S.frequency.setValueAtTime(y?1100:1800,E+.15),S.frequency.exponentialRampToValueAtTime(y?2400:750,E+1.15),S.Q.value=1.6;let T=i.createGain();T.gain.setValueAtTime(.001,E+.12),T.gain.linearRampToValueAtTime(.16,E+.36),T.gain.exponentialRampToValueAtTime(.001,E+1.35),b.connect(S),S.connect(T),T.connect(s),b.start(E+.12),b.stop(E+1.4),(y?[392,493.88,587.33,783.99]:[523.25,659.25,783.99]).forEach((M,P)=>{window.setTimeout(()=>d(M,1.15,(P-1.5)*.22,.13),520+P*90)})},playMusicChord(){!h()||!c.enabled||[523.25,659.25,783.99,1046.5].forEach((y,E)=>{window.setTimeout(()=>d(y,1.1,(E-1.5)*.25,.15),E*110)})},updateSpatial:v,drawWaveform:x,dispose(){a&&clearTimeout(a),i&&i.close().catch(()=>{})}}}function po(i){let e=i;for(;e;){if(!e.visible)return!1;e=e.parent}return!0}function mo(i){let e=i;for(;e;){if(e.userData&&e.userData.clipIgnore)return!0;e=e.parent}return!1}function xp(i,e=64,t=[]){let n=i.geometry;if(!n||!n.attributes||!n.attributes.position)return t;let s=n.attributes.position,r=s.count;if(r===0)return t;let o=Math.max(1,Math.floor(r/e)),a=new U;for(let l=0;l<r;l+=o)a.fromBufferAttribute(s,l).applyMatrix4(i.matrixWorld),t.push(a.clone());return t}function tE(i,e=.04){let t=new pn,n=new pn,s=!1;return i.traverse(r=>{!r.isMesh||!po(r)||mo(r)||r.material&&r.material.transparent&&r.material.opacity<.35||r.geometry&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),n.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld),n.isEmpty()||(t.union(n),s=!0))}),!s||t.isEmpty()||e>0&&(t.expandByVector(new U(-e,-e*.5,-e)),t.min.x>=t.max.x||t.min.y>=t.max.y||t.min.z>=t.max.z)?null:t}function nE(i,e){let t=Math.min(i.max.x,e.max.x)-Math.max(i.min.x,e.min.x),n=Math.min(i.max.y,e.max.y)-Math.max(i.min.y,e.min.y),s=Math.min(i.max.z,e.max.z)-Math.max(i.min.z,e.min.z);if(t<=0||n<=0||s<=0)return null;let r=Math.min(t,n,s),o=new U((Math.max(i.min.x,e.min.x)+Math.min(i.max.x,e.max.x))*.5,(Math.max(i.min.y,e.min.y)+Math.min(i.max.y,e.max.y))*.5,(Math.max(i.min.z,e.min.z)+Math.min(i.max.z,e.max.z))*.5);return{depth:r,overlap:[t,n,s],center:o}}function Es(i,e){if(!e)return{visibleInCamera:!0,ndc:null};let t=i.clone().project(e);return{visibleInCamera:t.z>=-1&&t.z<=1&&Math.abs(t.x)<=1.02&&Math.abs(t.y)<=1.02,ndc:[Number(t.x.toFixed(3)),Number(t.y.toFixed(3)),Number(t.z.toFixed(3))]}}function Ep(i){let{bookRoot:e,leftPageSurface:t,rightPageSurface:n,spineCenterGroup:s,fxRoot:r,bookAngleDeg:o,bookHalfW:a,bookDepth:l,camera:c=null,label:h=`angle=${o}`,backTol:u=.05,overflowTol:d=.08,overlapTol:f=.14,checkSolidOverlap:g=!0}=i;e.updateMatrixWorld(!0),r&&r.updateMatrixWorld(!0);let _=t.matrixWorld.clone().invert(),m=n.matrixWorld.clone().invert(),p=[],v=(b,S,T)=>{let w=b.get(S);(!w||T.depth>w.depth)&&b.set(S,T)},x=new Map,y=new Map;if(o<=5){let b=[{tag:"left-content",node:t},{tag:"right-content",node:n},{tag:"spine-content",node:s}];for(let S of b)S.node&&S.node.traverse(T=>{if(!(!T.isMesh||mo(T))&&po(T)){let w=new U;T.getWorldPosition(w),p.push({kind:"closed-leak",label:h,subject:T.name||S.tag,target:"closed-cover",depth:1,worldPos:[w.x,w.y,w.z],...Es(w,c),message:`0\xB0 \u5408\u62E2\u6001\u4E0B\u4ECD\u5B58\u5728\u53EF\u89C1\u5185\u90E8\u7F51\u683C ${T.name||S.tag}`})}});return p}let E=(b,S)=>{let T=S==="left"?_:m;b.traverse(w=>{if(!w.isMesh||!po(w)||mo(w))return;let M=vp(w)||`${S}-mesh`,P=xp(w,48);for(let O of P){let k=O.clone().applyMatrix4(T);if(k.y<-u){let z=-k.y,Y=Es(O,c);v(x,`${S}:${M}`,{kind:"book-back",label:h,subject:M,target:`${S}-book-back`,depth:z,worldPos:[O.x,O.y,O.z],...Y,message:`${M} \u7A7F\u51FA${S==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u80CC\u9762 depth=${z.toFixed(3)}`})}if(o>=165){let z=Math.abs(k.x)-(a+d),Y=Math.abs(k.z)-(l*.5+d),q=Math.max(z,Y);if(q>0){let le=Es(O,c);v(y,`${S}:${M}`,{kind:"page-overflow",label:h,subject:M,target:`${S}-page-edge`,depth:q,worldPos:[O.x,O.y,O.z],...le,message:`${M} \u6EA2\u51FA${S==="left"?"\u5DE6":"\u53F3"}\u4E66\u9875\u8FB9\u7F18 over=${q.toFixed(3)}`})}}else{let z=S==="left"?k.x-.18:-.18-k.x;if(z>d){let Y=Es(O,c);v(x,`${S}-cross:${M}`,{kind:"vfold-clip",label:h,subject:M,target:`${S==="left"?"right":"left"}-page-plane`,depth:z,worldPos:[O.x,O.y,O.z],...Y,message:`${M} \u7FFB\u4E66\u65F6\u8D8A\u8FC7\u4E66\u810A\u4E2D\u7F1D cross=${z.toFixed(3)}`})}}}})};E(t,"left"),E(n,"right"),s&&o>=25&&s.traverse(b=>{if(!b.isMesh||!po(b)||mo(b))return;let S=vp(b)||"vfold-tree",T=xp(b,36);for(let w of T){let M=w.clone().applyMatrix4(_),P=w.clone().applyMatrix4(m);if(M.x<-.12&&M.y<-.14){let O=-M.y;v(x,`vfold-l:${S}`,{kind:"vfold-clip",label:h,subject:S,target:"left-page-back",depth:O,worldPos:[w.x,w.y,w.z],...Es(w,c),message:`${S} \u7A7F\u5165\u5DE6\u4E66\u9875\u80CC\u9762 depth=${O.toFixed(3)}`})}if(P.x>.12&&P.y<-.14){let O=-P.y;v(x,`vfold-r:${S}`,{kind:"vfold-clip",label:h,subject:S,target:"right-page-back",depth:O,worldPos:[w.x,w.y,w.z],...Es(w,c),message:`${S} \u7A7F\u5165\u53F3\u4E66\u9875\u80CC\u9762 depth=${O.toFixed(3)}`})}}});for(let b of x.values())p.push(b);for(let b of y.values())p.push(b);if(g&&o>=165){let b=[],S=new Set,T=w=>{w&&w.traverse(M=>{if(!M.userData||!M.userData.clipEntity||S.has(M)||!po(M)||mo(M))return;S.add(M);let P=tE(M,Number(M.userData.clipShrink??.05));P&&b.push({name:M.userData.clipEntity,category:M.userData.clipCategory||"solid",allowWith:M.userData.clipAllowWith||[],box:P})})};T(t),T(n),T(s),T(r);for(let w=0;w<b.length;w++)for(let M=w+1;M<b.length;M++){let P=b[w],O=b[M];if(iE(P,O))continue;let k=nE(P.box,O.box);if(!k||k.depth<f)continue;let z=Es(k.center,c);p.push({kind:"solid-overlap",label:h,subject:P.name,target:O.name,depth:k.depth,overlap:k.overlap.map(Y=>Number(Y.toFixed(3))),worldPos:[k.center.x,k.center.y,k.center.z],...z,message:`\u5B9E\u4F53\u7A7F\u6A21 ${P.name} <-> ${O.name} depth=${k.depth.toFixed(3)}`})}}return p}function vp(i){let e=i;for(;e;){if(e.userData&&e.userData.clipEntity)return e.userData.clipEntity;e=e.parent}return null}function iE(i,e){return!!(i.name===e.name||i.allowWith.includes(e.name)||e.allowWith.includes(i.name)||i.allowWith.includes(e.category)||e.allowWith.includes(i.category)||i.category==="train"&&e.category==="train"||i.category==="pine"&&e.category==="pine"||i.category==="plaza"&&e.category==="plaza")}function Mp(i){let e=new Se;e.name="clipping-debug-markers",e.userData.clipIgnore=!0,i.add(e);let t=new Qe(.22,12,12),n=new yt({color:16722731,transparent:!0,opacity:.82,depthTest:!1});return{show(s){this.clear();for(let r of s){let o=new R(t,n);o.position.set(r.worldPos[0],r.worldPos[1],r.worldPos[2]),o.renderOrder=999,e.add(o)}},clear(){for(;e.children.length>0;)e.remove(e.children[0])}}}var bp={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',sliders:'<path d="M5 6h14M5 12h14M5 18h14"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>',orbit:'<path d="M4.5 12a7.5 3.6 0 1 0 15 0a7.5 3.6 0 1 0 -15 0"/><path d="M12 4.5a7.5 7.5 0 0 1 6.7 4.2"/><path d="M16.2 8.7h2.7V6"/>',map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',soundOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',snow:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 5.2L12 7.2l2.5-2M9.5 18.8L12 16.8l2.5 2"/>',book:'<path d="M12 6.5c-2.2-1.6-5.2-2-8-1.5v12.5c2.8-.5 5.8-.1 8 1.5 2.2-1.6 5.2-2 8-1.5V5c-2.8-.5-5.8-.1-8 1.5z"/><path d="M12 6.5V19"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',moon:'<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a5.8 5.8 0 0 0 10 10z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 4.2 1.8c-.9.7-1.8 1.2-1.8 2.4"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6.5 9.5V20h11V9.5"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',scissors:'<circle cx="6.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="16.5" r="2.5"/><path d="M8.6 9L19 16.5M8.6 15L19 7.5"/>',play:'<path d="M7.5 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.8" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/>',prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',layers:'<path d="M12 4l8 4.2-8 4.3-8-4.3z"/><path d="M4 12.2l8 4.2 8-4.2"/><path d="M4 16.2l8 4.2 8-4.2"/>',pin:'<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',spark:'<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.8L12 21l-2.2-6.2L3.5 12l6.3-2.8z"/>',whistle:'<path d="M4 14.5a5 5 0 1 1 8.5 3.6H4z"/><path d="M12.5 12H20l-2-3h-5.5"/><path d="M16 5.5v2M19.5 6.5l-1.3 1.3"/>',compass:'<circle cx="12" cy="12" r="9"/><polygon points="12,6 14.4,12 12,18 9.6,12" fill="currentColor" stroke="none" opacity="0.22"/><path d="M12 6l2.4 6L12 18l-2.4-6z"/>'};function ot(i){return`<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${bp[i]||bp.spark}</svg></span>`}function wp(i){i.innerHTML=`
    <div class="app-shell">
      <!-- \u9876\u90E8\u5BFC\u822A\u680F (56px) -->
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn mobile-only" id="btn-left-drawer" aria-label="\u6253\u5F00\u624B\u4F5C\u5BFC\u89C8">
            ${ot("menu")}
          </button>
          <div class="brand">
            <span class="brand-mark" aria-hidden="true">${ot("book")}</span>
            <span class="brand-title">\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2</span>
          </div>
          <span class="status-pill" id="mode-badge">\u81EA\u7531\u73AF\u7ED5</span>
        </div>

        <div class="topbar-right">
          <button type="button" class="pill-btn" id="btn-toggle-theme" title="\u5E73\u6ED1\u8F6C\u6362\u573A\u666F\u98CE\u683C\uFF08\u5FEB\u6377\u952E T\uFF09">
            ${ot("spark")}
            <span class="pill-label">\u84B8\u6C7D\u670B\u514B</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-book" title="\u7FFB\u5F00\u6216\u5408\u4E0A\u7ACB\u4F53\u4E66">
            ${ot("book")}
            <span class="pill-label">\u5408\u4E0A\u7ACB\u4F53\u4E66</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-daynight" title="\u4E00\u952E\u5207\u6362\u663C\u591C\u6C1B\u56F4">
            ${ot("moon")}
            <span class="pill-label">\u96EA\u591C\u6A21\u5F0F</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-audio" title="\u5F00\u542F\u6216\u5173\u95ED\u7A7A\u95F4\u97F3\u6548">
            ${ot("soundOff")}
            <span class="pill-label">\u97F3\u6548\u5173\u95ED</span>
          </button>
          <button type="button" class="icon-btn" id="btn-help" title="\u64CD\u4F5C\u6307\u5357" aria-label="\u64CD\u4F5C\u6307\u5357">
            ${ot("help")}
          </button>
          <button type="button" class="icon-btn mobile-only" id="btn-right-drawer" aria-label="\u6253\u5F00\u63A7\u5236\u9762\u677F">
            ${ot("sliders")}
          </button>
        </div>
      </header>

      <div class="workspace">
        <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>

        <!-- \u5DE6\u4FA7\u624B\u4F5C\u5BFC\u89C8\u680F (248px) -->
        <aside class="sidebar-left" id="sidebar-left" aria-label="\u624B\u4F5C\u5BFC\u89C8">
          <div class="drawer-head mobile-only">
            <span class="panel-heading">\u624B\u4F5C\u5BFC\u89C8</span>
            <button type="button" class="icon-btn" id="btn-close-left" aria-label="\u5173\u95ED\u5BFC\u89C8">${ot("close")}</button>
          </div>

          <section class="nav-section">
            <h2 class="section-label">\u6838\u5FC3\u6A21\u5F0F</h2>
            <nav class="mode-list" aria-label="\u4E3B\u5BFC\u822A\u6A21\u5F0F">
              <button type="button" class="mode-item is-active" data-nav="overview">
                ${ot("orbit")}
                <span>\u7FFB\u5F00\u5168\u666F</span>
              </button>
              <button type="button" class="mode-item" data-nav="tour">
                ${ot("map")}
                <span>\u7EB8\u827A\u6F2B\u6E38</span>
              </button>
              <button type="button" class="mode-item" data-nav="sounds">
                ${ot("sound")}
                <span>\u624B\u5DE5\u4F5C\u574A\u58F0\u6548</span>
              </button>
              <button type="button" class="mode-item" data-nav="weather">
                ${ot("snow")}
                <span>\u526A\u7EB8\u5929\u6C14</span>
              </button>
            </nav>
          </section>

          <section class="nav-section">
            <h2 class="section-label">\u5730\u6807\u901F\u89C8</h2>
            <ul class="landmark-list" id="landmark-list">
              ${un.map(r=>`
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
              <button type="button" class="mini-btn" id="btn-tour-prev" aria-label="\u4E0A\u4E00\u7AD9">${ot("prev")}</button>
              <button type="button" class="mini-btn" id="btn-tour-play" aria-label="\u81EA\u52A8\u64AD\u653E/\u6682\u505C">${ot("pause")}</button>
              <span class="tour-status" id="tour-status">01 / 06 \xB7 \u6298\u7EB8\u624B\u98CE\u7434\u5723\u8BDE\u6811</span>
              <button type="button" class="mini-btn" id="btn-tour-next" aria-label="\u4E0B\u4E00\u7AD9">${ot("next")}</button>
              <button type="button" class="mini-btn" id="btn-tour-exit" aria-label="\u9000\u51FA\u6F2B\u6E38">${ot("close")}</button>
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
              <button type="button" class="hud-btn" id="btn-zoom-in" title="\u653E\u5927\u89C6\u89D2" aria-label="\u653E\u5927">${ot("plus")}</button>
              <span class="hud-zoom-val" id="hud-zoom">1.8x</span>
              <button type="button" class="hud-btn" id="btn-zoom-out" title="\u7F29\u5C0F\u89C6\u89D2" aria-label="\u7F29\u5C0F">${ot("minus")}</button>
              <button type="button" class="hud-btn" id="btn-reset-view" title="\u590D\u4F4D\u5168\u666F\u89C6\u89D2" aria-label="\u590D\u4F4D\u89C6\u89D2">${ot("reset")}</button>
            </div>

            <!-- \u6298\u7EB8\u5C55\u5F00\u5F0F\u4FE1\u606F\u5361\uFF08Sheet [07/10]\uFF0C\u5DE6\u53F3\u81EA\u52A8\u53CD\u5411\u505C\u9760\u907F\u514D\u906E\u6321\u76EE\u6807\uFF09 -->
            <article class="story-card" id="story-card" hidden aria-live="polite">
              <span class="card-tape" aria-hidden="true"></span>
              <button type="button" class="card-close" id="btn-card-close" aria-label="\u5173\u95ED\u6545\u4E8B\u5361">${ot("close")}</button>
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
                  ${ot("spark")}
                  <span id="card-action-label">\u594F\u54CD\u516B\u97F3\u76D2</span>
                </button>
                <button type="button" class="secondary-btn" id="btn-card-sound" title="\u8BD5\u542C\u5730\u6807\u7A7A\u95F4\u97F3\u6548">
                  ${ot("sound")}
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
                ${ot("orbit")}
                <span>\u73AF\u7ED5</span>
              </button>
              <button type="button" class="dock-btn" id="btn-replay-open" title="\u4ECE 0\xB0 \u91CD\u64AD\u7ACB\u4F53\u4E66\u5F39\u51FA\u52A8\u753B">
                ${ot("book")}
                <span>\u91CD\u64AD\u7FFB\u4E66</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-home" title="\u56DE\u5230\u5168\u666F\u4E3B\u9875">
                ${ot("home")}
                <span>\u5168\u666F</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-blueprint" title="\u6298\u75D5\u88C1\u5207\u84DD\u56FE" aria-pressed="false">
                ${ot("scissors")}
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
            <button type="button" class="icon-btn" id="btn-close-right" aria-label="\u5173\u95ED\u63A7\u5236\u9762\u677F">${ot("close")}</button>
          </div>

          <div class="control-scroll" id="control-scroll">
            <!-- \u5206\u533A 0\uFF1A\u573A\u666F\u98CE\u683C\u53D8\u6362\uFF08\u53EF\u6269\u5C55\u591A\u98CE\u683C\u4E3B\u9898\uFF09 -->
            <section class="ctrl-section" id="section-theme">
              <div class="ctrl-head">
                <h2 class="section-label">\u573A\u666F\u98CE\u683C\u53D8\u6362</h2>
                <span class="phase-tag" id="theme-phase-tag">\u7AE5\u8BDD\u7EB8\u827A</span>
              </div>

              <div class="btn-pair">
                <button type="button" class="secondary-btn is-full is-active" data-theme-btn="papercraft">
                  <span>\u7AE5\u8BDD\u7EB8\u827A</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="steampunk">
                  <span>\u84B8\u6C7D\u670B\u514B</span>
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
                  ${ot("pause")}
                  <span>\u6682\u505C\u673A\u5173</span>
                </button>
                <button type="button" class="crimson-btn is-full" id="btn-train-whistle">
                  ${ot("whistle")}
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
          <button type="button" class="icon-btn" id="btn-help-close" aria-label="\u5173\u95ED\u6307\u5357">${ot("close")}</button>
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
  `;let e=i.querySelector("#exploded-label-layer"),t=sn.map(r=>{let o=document.createElement("span");return o.className="layer-tag",o.textContent=r.name,o.hidden=!0,e.appendChild(o),{layer:r,el:o}}),n=r=>i.querySelector(r),s=null;return{el:{viewport:n("#viewport-frame"),canvas:n("#scene-canvas"),waveform:n("#waveform-canvas"),modeBadge:n("#mode-badge"),sidebarLeft:n("#sidebar-left"),sidebarRight:n("#sidebar-right"),drawerBackdrop:n("#drawer-backdrop"),btnLeftDrawer:n("#btn-left-drawer"),btnRightDrawer:n("#btn-right-drawer"),btnCloseLeft:n("#btn-close-left"),btnCloseRight:n("#btn-close-right"),btnToggleBook:n("#btn-toggle-book"),btnToggleTheme:n("#btn-toggle-theme"),btnToggleDayNight:n("#btn-toggle-daynight"),themeButtons:Array.from(i.querySelectorAll("[data-theme-btn]")),themePhaseTag:n("#theme-phase-tag"),sliderThemeMorph:n("#slider-theme-morph"),valThemeMorph:n("#val-theme-morph"),btnToggleAudio:n("#btn-toggle-audio"),btnHelp:n("#btn-help"),btnHelpClose:n("#btn-help-close"),helpModal:n("#help-modal"),navButtons:Array.from(i.querySelectorAll("[data-nav]")),landmarkButtons:Array.from(i.querySelectorAll(".landmark-item")),tourBar:n("#tour-bar"),tourStatus:n("#tour-status"),btnTourPrev:n("#btn-tour-prev"),btnTourPlay:n("#btn-tour-play"),btnTourNext:n("#btn-tour-next"),btnTourExit:n("#btn-tour-exit"),btnCompass:n("#btn-compass"),compassNeedle:n("#compass-needle"),hudPitch:n("#hud-pitch"),hudZoom:n("#hud-zoom"),btnZoomIn:n("#btn-zoom-in"),btnZoomOut:n("#btn-zoom-out"),btnResetView:n("#btn-reset-view"),storyCard:n("#story-card"),cardCode:n("#card-code"),cardCategory:n("#card-category"),cardTitle:n("#card-title"),cardIllustration:n("#card-illustration"),cardStory:n("#card-story"),cardCraft:n("#card-craft"),btnCardClose:n("#btn-card-close"),btnCardAction:n("#btn-card-action"),cardActionLabel:n("#card-action-label"),btnCardSound:n("#btn-card-sound"),btnAutoOrbit:n("#btn-auto-orbit"),btnReplayOpen:n("#btn-replay-open"),btnDockHome:n("#btn-dock-home"),btnDockBlueprint:n("#btn-dock-blueprint"),sliderTime:n("#slider-time"),timeReadout:n("#time-readout"),timeMarks:Array.from(i.querySelectorAll(".time-mark")),bookPhaseTag:n("#book-phase-tag"),sliderBookAngle:n("#slider-book-angle"),valBookAngle:n("#val-book-angle"),chkExploded:n("#chk-exploded"),sliderExploded:n("#slider-exploded"),valExploded:n("#val-exploded"),chkBlueprint:n("#chk-blueprint"),sliderZoom:n("#slider-zoom"),valZoom:n("#val-zoom"),sliderDof:n("#slider-dof"),valDof:n("#val-dof"),sliderRpm:n("#slider-rpm"),valRpm:n("#val-rpm"),btnKineticsPlay:n("#btn-kinetics-play"),btnTrainWhistle:n("#btn-train-whistle"),chkSnow:n("#chk-snow"),chkConfetti:n("#chk-confetti"),sliderSnowDensity:n("#slider-snow-density"),valSnowDensity:n("#val-snow-density"),sliderWind:n("#slider-wind"),valWind:n("#val-wind"),chkAudioNodes:n("#chk-audio-nodes"),sliderVolMaster:n("#slider-vol-master"),valVolMaster:n("#val-vol-master"),sliderVolMusic:n("#slider-vol-music"),valVolMusic:n("#val-vol-music"),sliderVolAmbient:n("#slider-vol-ambient"),valVolAmbient:n("#val-vol-ambient"),sliderVolSfx:n("#slider-vol-sfx"),valVolSfx:n("#val-vol-sfx"),sectionWeather:n("#section-weather"),sectionAudio:n("#section-audio"),explodedLabelEls:t,toast:n("#toast")},showToast(r){let o=n("#toast");o.textContent=r,o.hidden=!1,o.classList.add("is-visible"),clearTimeout(s),s=window.setTimeout(()=>{o.classList.remove("is-visible"),window.setTimeout(()=>{o.hidden=!0},220)},2400)},syncTimeUI(r){let o=Lh(r);n("#slider-time").value=String(r),n("#time-readout").textContent=`${Sf(r)} \xB7 ${o.label}`,i.querySelectorAll(".time-mark").forEach(h=>{let u=Number(h.dataset.hour);h.classList.toggle("is-active",Lh(u).key===o.key)});let a=o.key==="night",l=n(".app-shell");l&&(l.dataset.theme=a?"night":"day");let c=n("#btn-toggle-daynight");c.innerHTML=`${ot(a?"sun":"moon")}<span class="pill-label">${a?"\u56DE\u5230\u5348\u540E":"\u96EA\u591C\u6A21\u5F0F"}</span>`},syncBookUI(r){let o=Math.round(r),a=wf(o);n("#slider-book-angle").value=String(o),n("#val-book-angle").textContent=`${o}\xB0`,n("#book-phase-tag").textContent=a.label;let l=n("#btn-toggle-book"),c=o<30;l.innerHTML=`${ot("book")}<span class="pill-label">${c?"\u7FFB\u5F00\u7ACB\u4F53\u4E66":"\u5408\u4E0A\u7ACB\u4F53\u4E66"}</span>`},syncAudioUI(r){let o=n("#btn-toggle-audio");o.classList.toggle("is-active",r),o.innerHTML=`${ot(r?"sound":"soundOff")}<span class="pill-label">${r?"\u97F3\u6548\u5F00\u542F":"\u97F3\u6548\u5173\u95ED"}</span>`},syncThemeUI(r,o){let a=Math.round(Math.max(0,Math.min(1,r))*100),l=r>=.5,c=n(".app-shell");c&&(c.dataset.style=l?"steampunk":"papercraft"),n("#slider-theme-morph").value=String(a),n("#val-theme-morph").textContent=`${a}%`,n("#theme-phase-tag").textContent=o||(l?"\u84B8\u6C7D\u670B\u514B":"\u7AE5\u8BDD\u7EB8\u827A"),i.querySelectorAll("[data-theme-btn]").forEach(u=>{let d=l?u.dataset.themeBtn==="steampunk":u.dataset.themeBtn==="papercraft";u.classList.toggle("is-active",d)});let h=n("#btn-toggle-theme");h&&(h.classList.toggle("is-active",l),h.innerHTML=`${ot("spark")}<span class="pill-label">${l?"\u8FD8\u539F\u7EB8\u827A":"\u84B8\u6C7D\u670B\u514B"}</span>`)},openStoryCard(r,o){if(!r){n("#story-card").hidden=!0;return}n("#card-code").textContent=r.code,n("#card-category").textContent=r.category,n("#card-title").textContent=r.name,n("#card-illustration").innerHTML=Pf(r.id),n("#card-story").textContent=r.story,n("#card-craft").textContent=r.craftNote,n("#card-action-label").textContent=r.actionLabel;let a=n("#story-card");a.classList.toggle("dock-left",o>=.5),a.classList.toggle("dock-right",o<.5),a.hidden=!1,a.classList.remove("is-unfolding"),a.offsetWidth,a.classList.add("is-unfolding")},syncCameraHud(r,o,a){let l=Ih(r);n("#compass-needle").style.transform=`rotate(${l.toFixed(1)}deg)`;let c=Math.round(90-Ih(o));n("#hud-pitch").textContent=`\u4EF0\u89D2 ${c}\xB0`;let h=`${a.toFixed(1)}x`;n("#hud-zoom").textContent=h,n("#val-zoom").textContent=h,n("#slider-zoom").value=a.toFixed(1)},setDrawer(r,o){let a=n("#sidebar-left"),l=n("#sidebar-right"),c=n("#drawer-backdrop");r==="left"?(a.classList.toggle("is-open",o),o&&l.classList.remove("is-open")):r==="right"?(l.classList.toggle("is-open",o),o&&a.classList.remove("is-open")):(a.classList.remove("is-open"),l.classList.remove("is-open")),c.hidden=!(a.classList.contains("is-open")||l.classList.contains("is-open"))}}}var sE=34,mu=4.6,gu=24,yu=new U(.4,11.4,21.8),_u=new U(0,1.35,.25),rE=new U(2.8,15.2,26.8),oE=new U(0,2.9,0);async function aE(){let i=document.getElementById("app");if(!i)return;let e=wp(i),{el:t}=e,n=new da({canvas:t.canvas,antialias:!0,powerPreference:"default"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,1)),n.shadowMap.enabled=!0,n.shadowMap.type=Oa,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0,n.toneMapping=oo,n.toneMappingExposure=.94,n.outputColorSpace=Ht;let s=new lr,r=new ar(n),o=new qa,a=new R(new Lt(18,18),new yt({color:16769192,side:Rt}));a.position.set(0,12,6),a.lookAt(0,0,0);let l=new R(new Lt(14,10),new yt({color:16763256,side:Rt}));l.position.set(12,5,4),l.lookAt(0,0,0),o.add(a,l);let c=r.fromScene(o,.04).texture;s.environment=c,s.environmentIntensity=.28,r.dispose();let h=new Yt(36,16/9,.5,85);h.position.copy(yu);let u=new Ya(h,t.canvas);u.target.copy(_u),u.enableDamping=!0,u.dampingFactor=.065,u.minDistance=mu,u.maxDistance=sE,u.minPolarAngle=xs.degToRad(15),u.maxPolarAngle=xs.degToRad(70),u.autoRotateSpeed=.85,u.update();let d=[],f=Rf(),g=Cf(f,d),m=/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent||"")||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches)?2:Math.min(8,n.capabilities.getMaxAnisotropy()||4),[p,v]=await Promise.all([qf("./assets/models/",m),$f("./assets/models/",m)]),x=dp(f,d,{leftPageSurface:g.leftPageSurface,rightPageSurface:g.rightPageSurface,spineCenterGroup:g.spineCenterGroup},p,v),y=fp(s,f.softDotMap),E=gp(n,s,h),b=_p();s.add(g.deskGroup),s.add(g.bookRoot),s.add(x.worldRoot),Qi(g.deskGroup),E.setTiltShift(0);let S=Mp(s),T=(L=!0)=>{let te=Ep({bookRoot:g.bookRoot,leftPageSurface:g.leftPageSurface,rightPageSurface:g.rightPageSurface,spineCenterGroup:g.spineCenterGroup,fxRoot:x.worldRoot,bookAngleDeg:P,bookHalfW:xr,bookDepth:ei,camera:h,label:`live angle=${P.toFixed(1)}`}),W=te.filter(re=>re.visibleInCamera);return L&&S.show(W),{total:te.length,visible:W.length,findings:W}};window.__clippingKit={run:()=>T(!1),highlight:()=>T(!0),clear:()=>S.clear()};let w=!1;t.canvas.addEventListener("webglcontextlost",L=>{L.preventDefault(),w=!0,en.warn("WebGL \u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u7B49\u5F85\u6D4F\u89C8\u5668\u6062\u590D"),e.showToast("\u56FE\u5F62\u6E32\u67D3\u4E0A\u4E0B\u6587\u6682\u65F6\u4E22\u5931\uFF0C\u6B63\u5728\u5C1D\u8BD5\u6062\u590D\u2026")}),t.canvas.addEventListener("webglcontextrestored",()=>{w=!1,en.info("WebGL \u4E0A\u4E0B\u6587\u5DF2\u6062\u590D\uFF0C\u91CD\u65B0\u7F16\u8BD1\u7740\u8272\u5668"),n.compile(s,h),e.showToast("\u753B\u9762\u5DF2\u6062\u590D")}),window.__perfStats=()=>({calls:n.info.render.calls,triangles:n.info.render.triangles,programs:n.info.programs?n.info.programs.length:0,geometries:n.info.memory.geometries,textures:n.info.memory.textures,contextLost:w});let M=14.2,P=52,O={active:!0,from:52,to:180,t:0,dur:1.45},k=null,z=null,Y=!1,q=!1,le=!0,Q=0,ue=0,ge={x:0,y:0},de=y.applyHour(M,x,x.state.themeProgress),$=g.updateOpenAngle(P);x.state.openAngleDeg=P,x.setSteampunkPrewarmVisible(!0),n.compile(s,h),x.setSteampunkPrewarmVisible(!1),e.syncTimeUI(M),e.syncBookUI(180),e.syncThemeUI(0,el(0));function Ue(){let L=h.position.distanceTo(u.target);return 1+je((gu-L)/(gu-mu),0,1)*9}function ie(L){let W=(je(L,1,10)-1)/9,re=qe(gu,mu,W),Te=new U().subVectors(h.position,u.target).normalize();h.position.copy(u.target).addScaledVector(Te,re),u.update()}function _e(L,te,W=1.05){k={fromPos:h.position.clone(),toPos:new U(...L),fromTarget:u.target.clone(),toTarget:new U(...te),t:0,dur:W}}function I(L,te=1.65){O={active:!0,from:P,to:je(L,0,180),t:0,dur:te},b.playPaperRustle(),en.info("\u64AD\u653E\u7ACB\u4F53\u4E66\u6298\u53E0\u52A8\u753B",{fromDeg:P,toDeg:L})}function A(L,te={}){let W=un.find(ze=>ze.id===L);if(!W)return;P<150&&I(180,1.35),z=L,x.state.selectedLandmarkId=L;let re=L==="train"?[x.getTrainPosition().x,.75,x.getTrainPosition().z]:[W.target[0],W.target[1]+x.getExplodedOffset(L==="tree"?"tree":L==="pond"?"terrain":"arch"),W.target[2]];if(!te.skipFly){let ze=L==="train"?[re[0]-4.2,3.8,re[2]+5.2]:W.cameraPos;_e(ze,re,1)}let Re=(new U(...W.hotspotPos).project(h).x+1)*.5;e.openStoryCard(W,Re),b.playPaperRustle(),t.landmarkButtons.forEach(ze=>ze.classList.toggle("is-active",ze.dataset.landmark===L)),t.modeBadge.textContent=`\u805A\u7126 \xB7 ${W.shortName}`,en.info("\u9009\u4E2D\u5730\u6807\u5E76\u5C55\u5F00\u6545\u4E8B\u5361",{landmarkId:L})}function F(){z=null,x.state.selectedLandmarkId=null,e.openStoryCard(null,0),t.landmarkButtons.forEach(L=>L.classList.remove("is-active")),q||(t.modeBadge.textContent=x.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5")}function H(){F(),Z(),_e(yu.toArray(),_u.toArray(),1.05),P<170&&I(180,1.5),e.setDrawer("none",!1),en.info("\u590D\u4F4D\u81F3\u5168\u666F\u89C6\u89D2")}function G(){q=!0,le=!0,ue=0,t.tourBar.hidden=!1,t.btnTourPlay.innerHTML=ot("pause"),t.modeBadge.textContent="\u7EB8\u827A\u6F2B\u6E38\u4E2D",V(0),e.setDrawer("none",!1)}function Z(){q=!1,t.tourBar.hidden=!0,t.modeBadge.textContent=x.state.targetExplodedAmount>.05?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"}function V(L){Q=(L%un.length+un.length)%un.length,ue=0;let te=un[Q];t.tourStatus.textContent=`${te.code} / 0${un.length} \xB7 ${te.name}`,A(te.id)}function X(L){M=je(L,6,24),de=y.applyHour(M,x,x.state.themeProgress),E.setBloomForNight(de),e.syncTimeUI(M)}E.setBloomForNight(de);function D(L){if(L==="steampunk"&&!x.steampunkAvailable){e.showToast("\u84B8\u6C7D\u670B\u514B\u6A21\u578B\u5305\u672A\u52A0\u8F7D\uFF08\u8BF7\u901A\u8FC7\u672C\u5730 HTTP \u670D\u52A1\u6253\u5F00\uFF09");return}P<150&&I(180,1.35),x.setTheme(L),b.playClockworkMorph(L==="steampunk"),e.showToast(L==="steampunk"?"\u6B63\u5728\u542F\u52A8\u53D1\u6761\u673A\u68B0\uFF0C\u8FC7\u6E21\u81F3\u84B8\u6C7D\u670B\u514B\u573A\u666F\u2026":"\u6B63\u5728\u6536\u8D77\u9EC4\u94DC\u673A\u5173\uFF0C\u8FD8\u539F\u7AE5\u8BDD\u7EB8\u827A\u5723\u8BDE\u2026"),en.info("\u89E6\u53D1\u573A\u666F\u98CE\u683C\u8FC7\u6E21",{themeId:L})}function ce(L){let te=un.find(re=>re.id===L);if(!te)return;let W=x.triggerAction(te.actionKind);e.showToast(W),te.actionKind==="train-whistle"?b.playTrainWhistle():te.actionKind==="tree-music"?b.playMusicChord():te.actionKind==="market-cheer"||te.actionKind==="pond-twirl"?b.playBellBurst():b.playPaperRustle(),en.info("\u89E6\u53D1\u5730\u6807\u4E92\u52A8\u673A\u5173",{landmarkId:L,action:te.actionKind})}t.btnLeftDrawer.addEventListener("click",()=>e.setDrawer("left",!0)),t.btnRightDrawer.addEventListener("click",()=>e.setDrawer("right",!0)),t.btnCloseLeft.addEventListener("click",()=>e.setDrawer("left",!1)),t.btnCloseRight.addEventListener("click",()=>e.setDrawer("right",!1)),t.drawerBackdrop.addEventListener("click",()=>e.setDrawer("none",!1)),t.btnToggleTheme.addEventListener("click",()=>{let L=x.state.targetThemeProgress>=.5?"papercraft":"steampunk";D(L)}),t.themeButtons.forEach(L=>{L.addEventListener("click",()=>D(L.dataset.themeBtn))}),t.sliderThemeMorph.addEventListener("input",L=>{let te=Number(L.target.value)/100;!x.steampunkAvailable&&te>0||(x.setThemeProgress(te),de=y.applyHour(M,x,te),E.setBloomForNight(Math.max(de,te*.42)),e.syncThemeUI(te,el(te)))}),t.btnToggleBook.addEventListener("click",()=>{let L=P<90?180:0;I(L,1.55),L===0&&F()}),t.btnToggleDayNight.addEventListener("click",()=>{let L=M>=19?13.5:22;X(L),en.info("\u4E00\u952E\u5207\u6362\u663C\u591C",{hour:L})}),t.btnToggleAudio.addEventListener("click",async()=>{let L=await b.toggle();e.syncAudioUI(L),e.showToast(L?"\u5DF2\u5F00\u542F\u7A7A\u95F4\u516B\u97F3\u76D2\u4E0E\u51AC\u65E5\u97F3\u666F":"\u5DF2\u9759\u97F3\u7A7A\u95F4\u97F3\u666F")}),t.btnHelp.addEventListener("click",()=>{t.helpModal.hidden=!1}),t.btnHelpClose.addEventListener("click",()=>{t.helpModal.hidden=!0}),t.helpModal.addEventListener("click",L=>{L.target===t.helpModal&&(t.helpModal.hidden=!0)}),t.navButtons.forEach(L=>{L.addEventListener("click",()=>{t.navButtons.forEach(W=>W.classList.remove("is-active")),L.classList.add("is-active");let te=L.dataset.nav;te==="overview"?H():te==="tour"?G():te==="sounds"?(x.state.showAudioNodes=!0,t.chkAudioNodes.checked=!0,b.toggle(!0).then(W=>e.syncAudioUI(W)),t.sectionAudio.scrollIntoView({behavior:"smooth",block:"center"}),e.setDrawer("right",!0),e.showToast("\u5DF2\u6FC0\u6D3B 3D \u7A7A\u95F4\u97F3\u6E90\u8109\u51B2\u5149\u5708")):te==="weather"&&(x.state.snowEnabled=!0,x.state.confettiMode=!x.state.confettiMode,t.chkSnow.checked=!0,t.chkConfetti.checked=x.state.confettiMode,t.sectionWeather.scrollIntoView({behavior:"smooth",block:"center"}),e.showToast(x.state.confettiMode?"\u5DF2\u5207\u6362\u4E3A\u526A\u7EB8\u5F69\u5C51\u6C1B\u56F4":"\u5DF2\u5207\u6362\u4E3A\u51AC\u65E5\u7ED2\u96EA\u6C1B\u56F4"))})}),t.landmarkButtons.forEach(L=>{L.addEventListener("click",()=>{A(L.dataset.landmark),e.setDrawer("none",!1)})}),t.btnTourPrev.addEventListener("click",()=>V(Q-1)),t.btnTourNext.addEventListener("click",()=>V(Q+1)),t.btnTourExit.addEventListener("click",()=>{Z(),F()}),t.btnTourPlay.addEventListener("click",()=>{le=!le,t.btnTourPlay.innerHTML=ot(le?"pause":"play")}),t.btnCardClose.addEventListener("click",F),t.btnCardAction.addEventListener("click",()=>{z&&ce(z)}),t.btnCardSound.addEventListener("click",async()=>{if(!b.state.enabled){let L=await b.toggle(!0);e.syncAudioUI(L)}z==="train"?b.playTrainWhistle():z==="tree"?b.playMusicChord():b.playBellBurst()}),t.btnCompass.addEventListener("click",()=>{let L=h.position.distanceTo(u.target),te=u.getPolarAngle(),W=u.target.clone(),re=[W.x,W.y+Math.cos(te)*L,W.z+Math.sin(te)*L];_e(re,W.toArray(),.75)}),t.btnZoomIn.addEventListener("click",()=>ie(Ue()+1)),t.btnZoomOut.addEventListener("click",()=>ie(Ue()-1)),t.btnResetView.addEventListener("click",H),t.btnAutoOrbit.addEventListener("click",()=>{u.autoRotate=!u.autoRotate,t.btnAutoOrbit.setAttribute("aria-pressed",String(u.autoRotate)),t.btnAutoOrbit.classList.toggle("is-active",u.autoRotate)}),t.btnReplayOpen.addEventListener("click",()=>{F(),P=0,g.updateOpenAngle(0),x.state.openAngleDeg=0,I(180,2)}),t.btnDockHome.addEventListener("click",H);let ne=L=>{Y=L!==void 0?L:!Y,x.setFoldBlueprintVisible(Y),t.chkBlueprint.checked=Y,t.btnDockBlueprint.setAttribute("aria-pressed",String(Y)),t.btnDockBlueprint.classList.toggle("is-active",Y),en.info("\u5207\u6362\u6298\u75D5\u88C1\u5207\u84DD\u56FE",{visible:Y})};t.btnDockBlueprint.addEventListener("click",()=>ne()),t.chkBlueprint.addEventListener("change",L=>ne(L.target.checked)),t.sliderTime.addEventListener("input",L=>X(Number(L.target.value))),t.timeMarks.forEach(L=>{L.addEventListener("click",()=>{X(Number(L.dataset.hour)),en.info("\u5207\u6362\u663C\u591C\u5173\u952E\u5E27",{label:L.textContent,hour:Number(L.dataset.hour)})})}),t.sliderBookAngle.addEventListener("input",L=>{O.active=!1,P=Number(L.target.value),$=g.updateOpenAngle(P),x.state.openAngleDeg=P,e.syncBookUI(P)});let be=L=>{let te=je(L,0,100),W=x.state.targetExplodedAmount<=.05;te>5&&P<176&&I(180,.9),x.state.targetExplodedAmount=te/100,t.sliderExploded.value=String(te),t.valExploded.textContent=`${te}%`,t.chkExploded.checked=te>2,!z&&!q&&(t.modeBadge.textContent=te>5?"\u5206\u5C42\u62C6\u89E3\u4E2D":"\u81EA\u7531\u73AF\u7ED5"),W&&te>=50?(F(),_e(rE.toArray(),oE.toArray(),.9)):!W&&te===0&&!z&&_e(yu.toArray(),_u.toArray(),.85)};t.chkExploded.addEventListener("change",L=>be(L.target.checked?100:0)),t.sliderExploded.addEventListener("input",L=>be(Number(L.target.value))),t.sliderZoom.addEventListener("input",L=>ie(Number(L.target.value))),t.sliderDof.addEventListener("input",L=>{let te=Number(L.target.value);t.valDof.textContent=`${te}%`,E.setTiltShift(te/100)}),t.sliderRpm.addEventListener("input",L=>{let te=Number(L.target.value);x.state.rpm=te,t.valRpm.textContent=`${te} RPM`}),t.btnKineticsPlay.addEventListener("click",()=>{x.state.playing=!x.state.playing,t.btnKineticsPlay.innerHTML=`${ot(x.state.playing?"pause":"play")}<span>${x.state.playing?"\u6682\u505C\u673A\u5173":"\u542F\u52A8\u673A\u5173"}</span>`,en.info("\u5207\u6362\u673A\u5173\u542F\u505C",{playing:x.state.playing})}),t.btnTrainWhistle.addEventListener("click",()=>ce("train")),t.chkSnow.addEventListener("change",L=>{x.state.snowEnabled=L.target.checked}),t.chkConfetti.addEventListener("change",L=>{x.state.confettiMode=L.target.checked}),t.sliderSnowDensity.addEventListener("input",L=>{let te=Number(L.target.value);x.state.snowDensity=te/100,t.valSnowDensity.textContent=`${te}%`}),t.sliderWind.addEventListener("input",L=>{let te=Number(L.target.value);x.state.windSpeed=te/100,t.valWind.textContent=`${te}%`}),t.chkAudioNodes.addEventListener("change",L=>{x.state.showAudioNodes=L.target.checked});let xe=(L,te,W)=>{L.addEventListener("input",re=>{let Te=Number(re.target.value);te.textContent=`${Te}%`,b.setVolumes({[W]:Te/100})})};xe(t.sliderVolMaster,t.valVolMaster,"master"),xe(t.sliderVolMusic,t.valVolMusic,"music"),xe(t.sliderVolAmbient,t.valVolAmbient,"ambient"),xe(t.sliderVolSfx,t.valVolSfx,"sfx");let He=new Ba,Ce=new ye,B=(L,te)=>{let W=t.canvas.getBoundingClientRect();Ce.x=(L-W.left)/W.width*2-1,Ce.y=-((te-W.top)/W.height)*2+1,He.setFromCamera(Ce,h);let re=He.intersectObjects(x.interactiveMeshes,!1);return re.length>0&&re[0].object.userData.landmarkId||null};t.canvas.addEventListener("pointerdown",L=>{ge={x:L.clientX,y:L.clientY},k=null}),t.canvas.addEventListener("pointerup",L=>{if(Math.hypot(L.clientX-ge.x,L.clientY-ge.y)>6)return;let W=B(L.clientX,L.clientY);W&&A(W)});let C=0;t.canvas.addEventListener("pointermove",L=>{if(L.buttons!==0||x.state.themeAnimActive||O.active)return;let te=performance.now();if(te-C<60)return;C=te;let W=B(L.clientX,L.clientY);t.canvas.style.cursor=W?"pointer":"grab"}),t.canvas.addEventListener("dblclick",L=>{let te=B(L.clientX,L.clientY);te?A(te):H()}),window.addEventListener("keydown",L=>{if(!(L.target&&["INPUT","TEXTAREA"].includes(L.target.tagName)))if(L.key==="Escape")t.helpModal.hidden?z&&F():t.helpModal.hidden=!0;else if(L.code==="Space")L.preventDefault(),t.btnKineticsPlay.click();else if(L.key==="t"||L.key==="T"){let te=x.state.targetThemeProgress>=.5?"papercraft":"steampunk";D(te)}else if(L.key>="1"&&L.key<="6"){let te=Number(L.key)-1;un[te]&&A(un[te].id)}else q&&L.key==="ArrowRight"?V(Q+1):q&&L.key==="ArrowLeft"&&V(Q-1)}),new URLSearchParams(window.location.search).get("clipping")==="1"&&window.setTimeout(()=>{let L=T(!0);en.info("\u7A7F\u6A21\u8C03\u8BD5\u6A21\u5F0F\u626B\u63CF\u5B8C\u6210",{visible:L.visible,total:L.total})},1800);let ee=window.innerWidth<=1120,he=1280,ve=720;function fe(){let L=window.innerWidth<=1120;L&&!ee&&e.setDrawer("none",!1),ee=L;let te=t.viewport.getBoundingClientRect(),W=Math.max(1,Math.floor(te.width)),re=Math.max(1,Math.floor(te.height)),Te=Math.min(window.devicePixelRatio||1,1),Re=W/re;he=W,ve=re,h.aspect=Re,h.fov=Re<.75?56:Re<1?48:36,h.updateProjectionMatrix(),n.setPixelRatio(Te),n.setSize(W,re,!1),E.resize(W,re,Te)}new ResizeObserver(fe).observe(t.viewport),window.addEventListener("resize",fe),fe();let me=new U,Ee=new mr,ke=0;function K(){let L=x.state.explodedAmount>.25;for(let te of t.explodedLabelEls)if(te.el.hidden=!L,!!L)if(me.set(te.layer.labelPos[0],te.layer.offsetY*x.state.explodedAmount+.5,te.layer.labelPos[2]),me.project(h),me.z>-1&&me.z<1){let W=je((me.x*.5+.5)*he,86,he-86),re=je((-me.y*.5+.5)*ve,26,ve-26);te.el.style.transform=`translate(${W.toFixed(1)}px, ${re.toFixed(1)}px) translate(-50%, -50%)`}else te.el.hidden=!0}let se=null,Me=document.hidden,Ie=0,Ae=!1;u.addEventListener("start",()=>{Ae=!0}),u.addEventListener("end",()=>{Ae=!1});function Ze(){Me||se!==null||(se=requestAnimationFrame(ht))}document.addEventListener("visibilitychange",()=>{Me=document.hidden,Me?se!==null&&(cancelAnimationFrame(se),se=null):(Ee.getDelta(),Ze())});let Ve=0;function ht(L=0){if(se=null,Me||(Ze(),!(Ae||O.active||!!k||u.autoRotate||x.state.themeAnimActive)&&L-Ie<31))return;Ie=L;let W=Math.min(Ee.getDelta(),.06),re=Ee.elapsedTime;if(O.active){O.t+=W/O.dur;let ze=Ph(Math.min(1,O.t));P=qe(O.from,O.to,ze),$=g.updateOpenAngle(P),x.state.openAngleDeg=P,O.t>=1?(O.active=!1,P=O.to,$=g.updateOpenAngle(P),e.syncBookUI(P)):re-ke>.08&&e.syncBookUI(P)}if(k){k.t+=W/k.dur;let ze=Ph(Math.min(1,k.t));h.position.lerpVectors(k.fromPos,k.toPos,ze),u.target.lerpVectors(k.fromTarget,k.toTarget,ze),k.t>=1&&(k=null)}u.target.x=je(u.target.x,-7,7),u.target.z=je(u.target.z,-6,6),u.target.y=je(u.target.y,.2,4.5),u.update(),q&&le&&(ue+=W,ue>6.5&&V(Q+1));let Te=x.state.themeProgress;if(y.update(re),x.update(W,re,de,$),Math.abs(x.state.themeProgress-Te)>1e-5){let ze=x.state.themeProgress;de=y.applyHour(M,x,ze),E.setBloomForNight(Math.max(de,ze*.42)),(!x.state.themeAnimActive||L-ke>65)&&(ke=L,e.syncThemeUI(ze,el(ze)))}Ve++;let Re=O.active||x.state.themeAnimActive?3:6;if(Ve>=Re&&(Ve=0,n.shadowMap.needsUpdate=!0),E.render(),K(),b.state.enabled){let ze=h.position.distanceTo(u.target);b.updateSpatial(ze),b.drawWaveform(t.waveform,re)}re-ke>.08&&(ke=re,e.syncCameraHud(u.getAzimuthalAngle(),u.getPolarAngle(),Ue()))}en.info("\u7EB8\u827A\u7AE5\u8BDD\u5FAE\u7F29\u5723\u8BDE\u666F\u89C2\u521D\u59CB\u5316\u5B8C\u6210",{landmarks:un.length,layers:sn.length,glbLoaded:!!p}),Ze()}aE();})();
