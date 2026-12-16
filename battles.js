(()=>{var A0=0,Iu=1,C0=2;var zf=1,R0=2,Ai=3,Qi=0,xn=1,Hn=2,$i=0,or=1,Pu=2,Lu=3,Du=4,I0=5,Cs=100,P0=101,L0=102,D0=103,U0=104,N0=200,F0=201,O0=202,B0=203,$l=204,Kl=205,k0=206,z0=207,V0=208,H0=209,G0=210,W0=211,X0=212,q0=213,Y0=214,Ql=0,ec=1,tc=2,ur=3,nc=4,ic=5,sc=6,rc=7,Xo=0,Z0=1,J0=2,Ki=0,j0=1,$0=2,K0=3,Q0=4,ep=5,tp=6,np=7;var Vf=300,fr=301,dr=302,ac=303,oc=304,qo=306,lc=1e3,Ps=1001,cc=1002,Pn=1003,ip=1004;var qa=1005;var di=1006,vl=1007;var Ls=1008;var Ii=1009,Hf=1010,Gf=1011,ua=1012,vh=1013,Ds=1014,pi=1015,ba=1016,yh=1017,Mh=1018,pr=1020,Wf=35902,Xf=1021,qf=1022,si=1023,Yf=1024,Zf=1025,lr=1026,mr=1027,bh=1028,Sh=1029,Jf=1030,wh=1031;var Th=1033,xo=33776,_o=33777,vo=33778,yo=33779,hc=35840,uc=35841,fc=35842,dc=35843,pc=36196,mc=37492,gc=37496,xc=37808,_c=37809,vc=37810,yc=37811,Mc=37812,bc=37813,Sc=37814,wc=37815,Tc=37816,Ec=37817,Ac=37818,Cc=37819,Rc=37820,Ic=37821,Mo=36492,Pc=36494,Lc=36495,jf=36283,Dc=36284,Uc=36285,Nc=36286;var bo=2300,Fc=2301,yl=2302,Uu=2400,Nu=2401,Fu=2402;var sp=3200,Eh=3201;var Ah=0,rp=1,ji="",Vn="srgb",Er="srgb-linear",Yo="linear",Mt="srgb";var Gs=7680;var Ou=519,ap=512,op=513,lp=514,$f=515,cp=516,hp=517,up=518,fp=519,Bu=35044;var ku="300 es",Ci=2e3,So=2001,es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zu=1234567,aa=Math.PI/180,fa=180/Math.PI;function Ar(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function Kt(n,e,t){return Math.max(e,Math.min(t,n))}function Ch(n,e){return(n%e+e)%e}function dp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function pp(n,e,t){return n!==e?(t-n)/(e-n):0}function oa(n,e,t){return(1-t)*n+t*e}function mp(n,e,t,i){return oa(n,e,1-Math.exp(-t*i))}function gp(n,e=1){return e-Math.abs(Ch(n,e*2)-e)}function xp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _p(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yp(n,e){return n+Math.random()*(e-n)}function Mp(n){return n*(.5-Math.random())}function bp(n){n!==void 0&&(zu=n);let e=zu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(n){return n*aa}function wp(n){return n*fa}function Tp(n){return(n&n-1)===0&&n!==0}function Ep(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ap(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),c=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*c,l*d,l*u,o*h);break;case"YZY":n.set(l*u,o*c,l*d,o*h);break;case"ZXZ":n.set(l*d,l*u,o*c,o*h);break;case"XZX":n.set(o*c,l*_,l*f,o*h);break;case"YXY":n.set(l*f,o*c,l*_,o*h);break;case"ZYZ":n.set(l*_,l*f,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Kf={DEG2RAD:aa,RAD2DEG:fa,generateUUID:Ar,clamp:Kt,euclideanModulo:Ch,mapLinear:dp,inverseLerp:pp,lerp:oa,damp:mp,pingpong:gp,smoothstep:xp,smootherstep:_p,randInt:vp,randFloat:yp,randFloatSpread:Mp,seededRandom:bp,degToRad:Sp,radToDeg:wp,isPowerOfTwo:Tp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Cp,normalize:dn,denormalize:sr},Pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class n{constructor(e,t,i,s,r,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],f=i[5],_=i[8],y=s[0],m=s[3],p=s[6],T=s[1],A=s[4],E=s[7],N=s[2],I=s[5],L=s[8];return r[0]=a*y+o*T+l*N,r[3]=a*m+o*A+l*I,r[6]=a*p+o*E+l*L,r[1]=h*y+c*T+d*N,r[4]=h*m+c*A+d*I,r[7]=h*p+c*E+d*L,r[2]=u*y+f*T+_*N,r[5]=u*m+f*A+_*I,r[8]=u*p+f*E+_*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*a-o*h,u=o*l-c*r,f=h*r-a*l,_=t*d+i*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=d*y,e[1]=(s*h-c*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(c*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-h*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new et;function Qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rp(){let n=wo("canvas");return n.style.display="block",n}var Vu={};function sa(n){n in Vu||(Vu[n]=!0,console.warn(n))}function Ip(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Pp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var dt={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(n.r=Ri(n.r),n.g=Ri(n.g),n.b=Ri(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(n.r=cr(n.r),n.g=cr(n.g),n.b=cr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ji?Yo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hu=[.64,.33,.3,.6,.15,.06],Gu=[.2126,.7152,.0722],Wu=[.3127,.329],Xu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[Er]:{primaries:Hu,whitePoint:Wu,transfer:Yo,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:Gu,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:Hu,whitePoint:Wu,transfer:Mt,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:Gu,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}});var Ws,Oc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ws===void 0&&(Ws=wo("canvas")),Ws.width=e.width,Ws.height=e.height;let i=Ws.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dp=0,To=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bl(s[a].image)):r.push(bl(s[a]))}else r=bl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Up=0,Dn=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ps,s=Ps,r=di,a=Ls,o=si,l=Ii,h=n.DEFAULT_ANISOTROPY,c=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ar(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lc:e.x=e.x-Math.floor(e.x);break;case Ps:e.x=e.x<0?0:1;break;case cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lc:e.y=e.y-Math.floor(e.y);break;case Ps:e.y=e.y<0?0:1;break;case cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Vf;Dn.DEFAULT_ANISOTROPY=1;var kt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],_=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,E=(f+1)/2,N=(p+1)/2,I=(c+u)/4,L=(d+y)/4,w=(_+m)/4;return A>E&&A>N?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=I/i,r=L/i):E>N?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=I/s,r=w/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=L/r,s=w/r),this.set(i,s,r,t),this}let T=Math.sqrt((m-_)*(m-_)+(d-y)*(d-y)+(u-c)*(u-c));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(d-y)/T,this.z=(u-c)/T,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends es{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new To(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Bc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Eo=class extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=_,e[t+3]=y;return}if(d!==y||l!==u||h!==f||c!==_){let m=1-o,p=l*u+h*f+c*_+d*y,T=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let N=Math.sqrt(A),I=Math.atan2(N,p*T);m=Math.sin(m*I)/N,o=Math.sin(o*I)/N}let E=o*T;if(l=l*m+u*E,h=h*m+f*E,c=c*m+_*E,d=d*m+y*E,m===1-o){let N=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=N,h*=N,c*=N,d*=N}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+c*d+l*f-h*u,e[t+1]=l*_+c*u+h*d-o*f,e[t+2]=h*_+c*f+o*u-l*d,e[t+3]=c*_-o*d-l*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*f*_,this._y=h*f*d-u*c*_,this._z=h*c*_+u*f*d,this._w=h*c*d-u*f*_;break;case"YXZ":this._x=u*c*d+h*f*_,this._y=h*f*d-u*c*_,this._z=h*c*_-u*f*d,this._w=h*c*d+u*f*_;break;case"ZXY":this._x=u*c*d-h*f*_,this._y=h*f*d+u*c*_,this._z=h*c*_+u*f*d,this._w=h*c*d-u*f*_;break;case"ZYX":this._x=u*c*d-h*f*_,this._y=h*f*d+u*c*_,this._z=h*c*_-u*f*d,this._w=h*c*d+u*f*_;break;case"YZX":this._x=u*c*d+h*f*_,this._y=h*f*d+u*c*_,this._z=h*c*_-u*f*d,this._w=h*c*d-u*f*_;break;case"XZY":this._x=u*c*d-h*f*_,this._y=h*f*d-u*c*_,this._z=h*c*_+u*f*d,this._w=h*c*d+u*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),c=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*h+a*d-o*c,this.y=i+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new W,Yu=new Un,Li=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),Za.subVectors(this.max,Kr),Xs.subVectors(e.a,Kr),qs.subVectors(e.b,Kr),Ys.subVectors(e.c,Kr),Wi.subVectors(qs,Xs),Xi.subVectors(Ys,qs),Ms.subVectors(Xs,Ys);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-Ms.z,Ms.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,Ms.z,0,-Ms.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-Ms.y,Ms.x,0];return!wl(t,Xs,qs,Ys,Za)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,Xs,qs,Ys,Za))?!1:(Ja.crossVectors(Wi,Xi),t=[Ja.x,Ja.y,Ja.z],wl(t,Xs,qs,Ys,Za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bi=[new W,new W,new W,new W,new W,new W,new W,new W],ei=new W,Ya=new Li,Xs=new W,qs=new W,Ys=new W,Wi=new W,Xi=new W,Ms=new W,Kr=new W,Za=new W,Ja=new W,bs=new W;function wl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bs.fromArray(n,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),h=t.dot(bs),c=i.dot(bs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Np=new Li,Qr=new W,Tl=new W,Us=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Np.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Qr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Tl)),this.expandByPoint(Qr.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Si=new W,El=new W,ja=new W,qi=new W,Al=new W,$a=new W,Cl=new W,Ao=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){El.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(El);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ja),o=qi.dot(this.direction),l=-qi.dot(ja),h=qi.lengthSq(),c=Math.abs(1-a*a),d,u,f,_;if(c>0)if(d=a*l-o,u=a*o-l,_=r*c,d>=0)if(u>=-_)if(u<=_){let y=1/c;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(El).addScaledVector(ja,u),f}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,i,s,r){Al.subVectors(t,e),$a.subVectors(i,e),Cl.crossVectors(Al,$a);let a=this.direction.dot(Cl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qi.subVectors(this.origin,e);let l=o*this.direction.dot($a.crossVectors(qi,$a));if(l<0)return null;let h=o*this.direction.dot(Al.cross(qi));if(h<0||l+h>a)return null;let c=-o*qi.dot(Cl);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class n{constructor(e,t,i,s,r,a,o,l,h,c,d,u,f,_,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,c,d,u,f,_,y,m)}set(e,t,i,s,r,a,o,l,h,c,d,u,f,_,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),a=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*c,f=a*d,_=o*c,y=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+_*h,t[5]=u-y*h,t[9]=-o*l,t[2]=y-u*h,t[6]=_+f*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*c,f=l*d,_=h*c,y=h*d;t[0]=u+y*o,t[4]=_*o-f,t[8]=a*h,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=f*o-_,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*c,f=l*d,_=h*c,y=h*d;t[0]=u-y*o,t[4]=-a*d,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*c,t[9]=y-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*c,f=a*d,_=o*c,y=o*d;t[0]=l*c,t[4]=_*h-f,t[8]=u*h+y,t[1]=l*d,t[5]=y*h+u,t[9]=f*h-_,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*h,_=o*l,y=o*h;t[0]=l*c,t[4]=y-u*d,t[8]=_*d+f,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=f*d+_,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*h,_=o*l,y=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+y,t[5]=a*c,t[9]=f*d-_,t[2]=_*d-f,t[6]=o*c,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fp,e,Op)}lookAt(e,t,i){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Yi.crossVectors(i,An),Yi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Yi.crossVectors(i,An)),Yi.normalize(),Ka.crossVectors(An,Yi),s[0]=Yi.x,s[4]=Ka.x,s[8]=An.x,s[1]=Yi.y,s[5]=Ka.y,s[9]=An.y,s[2]=Yi.z,s[6]=Ka.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],f=i[13],_=i[2],y=i[6],m=i[10],p=i[14],T=i[3],A=i[7],E=i[11],N=i[15],I=s[0],L=s[4],w=s[8],g=s[12],v=s[1],b=s[5],P=s[9],D=s[13],k=s[2],$=s[6],F=s[10],j=s[14],q=s[3],J=s[7],se=s[11],O=s[15];return r[0]=a*I+o*v+l*k+h*q,r[4]=a*L+o*b+l*$+h*J,r[8]=a*w+o*P+l*F+h*se,r[12]=a*g+o*D+l*j+h*O,r[1]=c*I+d*v+u*k+f*q,r[5]=c*L+d*b+u*$+f*J,r[9]=c*w+d*P+u*F+f*se,r[13]=c*g+d*D+u*j+f*O,r[2]=_*I+y*v+m*k+p*q,r[6]=_*L+y*b+m*$+p*J,r[10]=_*w+y*P+m*F+p*se,r[14]=_*g+y*D+m*j+p*O,r[3]=T*I+A*v+E*k+N*q,r[7]=T*L+A*b+E*$+N*J,r[11]=T*w+A*P+E*F+N*se,r[15]=T*g+A*D+E*j+N*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],f=e[14],_=e[3],y=e[7],m=e[11],p=e[15];return _*(+r*l*d-s*h*d-r*o*u+i*h*u+s*o*f-i*l*f)+y*(+t*l*f-t*h*u+r*a*u-s*a*f+s*h*c-r*l*c)+m*(+t*h*d-t*o*f-r*a*d+i*a*f+r*o*c-i*h*c)+p*(-s*o*c-t*l*d+t*o*u+s*a*d-i*a*u+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],f=e[11],_=e[12],y=e[13],m=e[14],p=e[15],T=d*m*h-y*u*h+y*l*f-o*m*f-d*l*p+o*u*p,A=_*u*h-c*m*h-_*l*f+a*m*f+c*l*p-a*u*p,E=c*y*h-_*d*h+_*o*f-a*y*f-c*o*p+a*d*p,N=_*d*l-c*y*l-_*o*u+a*y*u+c*o*m-a*d*m,I=t*T+i*A+s*E+r*N;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=T*L,e[1]=(y*u*r-d*m*r-y*s*f+i*m*f+d*s*p-i*u*p)*L,e[2]=(o*m*r-y*l*r+y*s*h-i*m*h-o*s*p+i*l*p)*L,e[3]=(d*l*r-o*u*r-d*s*h+i*u*h+o*s*f-i*l*f)*L,e[4]=A*L,e[5]=(c*m*r-_*u*r+_*s*f-t*m*f-c*s*p+t*u*p)*L,e[6]=(_*l*r-a*m*r-_*s*h+t*m*h+a*s*p-t*l*p)*L,e[7]=(a*u*r-c*l*r+c*s*h-t*u*h-a*s*f+t*l*f)*L,e[8]=E*L,e[9]=(_*d*r-c*y*r-_*i*f+t*y*f+c*i*p-t*d*p)*L,e[10]=(a*y*r-_*o*r+_*i*h-t*y*h-a*i*p+t*o*p)*L,e[11]=(c*o*r-a*d*r-c*i*h+t*d*h+a*i*f-t*o*f)*L,e[12]=N*L,e[13]=(c*y*s-_*d*s+_*i*u-t*y*u-c*i*m+t*d*m)*L,e[14]=(_*o*s-a*y*s-_*i*l+t*y*l+a*i*m-t*o*m)*L,e[15]=(a*d*s-c*o*s+c*i*l-t*d*l-a*i*u+t*o*u)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,d=o+o,u=r*h,f=r*c,_=r*d,y=a*c,m=a*d,p=o*d,T=l*h,A=l*c,E=l*d,N=i.x,I=i.y,L=i.z;return s[0]=(1-(y+p))*N,s[1]=(f+E)*N,s[2]=(_-A)*N,s[3]=0,s[4]=(f-E)*I,s[5]=(1-(u+p))*I,s[6]=(m+T)*I,s[7]=0,s[8]=(_+A)*L,s[9]=(m-T)*L,s[10]=(1-(u+y))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),o=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let h=1/r,c=1/a,d=1/o;return ti.elements[0]*=h,ti.elements[1]*=h,ti.elements[2]*=h,ti.elements[4]*=c,ti.elements[5]*=c,ti.elements[6]*=c,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,t.setFromRotationMatrix(ti),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ci){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),f,_;if(o===Ci)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===So)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ci){let l=this.elements,h=1/(t-e),c=1/(i-s),d=1/(a-r),u=(t+e)*h,f=(i+s)*c,_,y;if(o===Ci)_=(a+r)*d,y=-2*d;else if(o===So)_=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Zs=new W,ti=new gt,Fp=new W(0,0,0),Op=new W(1,1,1),Yi=new W,Ka=new W,An=new W,Zu=new gt,Ju=new Un,on=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bp=0,ju=new W,Js=new Un,wi=new gt,Qa=new W,ea=new W,kp=new W,zp=new Un,$u=new W(1,0,0),Ku=new W(0,1,0),Qu=new W(0,0,1),ef={type:"added"},Vp={type:"removed"},js={type:"childadded",child:null},Rl={type:"childremoved",child:null},Qt=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new on,i=new Un,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new et}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qa.copy(e):Qa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(ea,Qa,this.up):wi.lookAt(Qa,ea,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(wi),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vp),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new W(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new W,Ti=new W,Il=new W,Ei=new W,$s=new W,Ks=new W,tf=new W,Pl=new W,Ll=new W,Dl=new W,Ul=new kt,Nl=new kt,Fl=new kt,Rs=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Ti.subVectors(i,t),Il.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Ti),l=ni.dot(Il),h=Ti.dot(Ti),c=Ti.dot(Il),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,_=(a*c-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ul.setScalar(0),Nl.setScalar(0),Fl.setScalar(0),Ul.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,i),Fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Fl,r.z),a}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Ti.subVectors(e,t),ni.cross(Ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ni.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,i),Ks.subVectors(r,i),Pl.subVectors(e,i);let l=$s.dot(Pl),h=Ks.dot(Pl);if(l<=0&&h<=0)return t.copy(i);Ll.subVectors(e,s);let c=$s.dot(Ll),d=Ks.dot(Ll);if(c>=0&&d<=c)return t.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector($s,a);Dl.subVectors(e,r);let f=$s.dot(Dl),_=Ks.dot(Dl);if(_>=0&&f<=_)return t.copy(r);let y=f*h-l*_;if(y<=0&&h>=0&&_<=0)return o=h/(h-_),t.copy(i).addScaledVector(Ks,o);let m=c*_-f*d;if(m<=0&&d-c>=0&&f-_>=0)return tf.subVectors(r,s),o=(d-c)/(d-c+(f-_)),t.copy(s).addScaledVector(tf,o);let p=1/(m+y+u);return a=y*p,o=u*p,t.copy(i).addScaledVector($s,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Ol(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=Ch(e,1),t=Kt(t,0,1),i=Kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ol(a,r,e+1/3),this.g=Ol(a,r,e),this.b=Ol(a,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=Vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let i=ed[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return dt.fromWorkingColorSpace(an.copy(this),e),Math.round(Kt(an.r*255,0,255))*65536+Math.round(Kt(an.g*255,0,255))*256+Math.round(Kt(an.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Vn){dt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(eo);let i=oa(Zi.h,eo.h,t),s=oa(Zi.s,eo.s,t),r=oa(Zi.l,eo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new je;je.NAMES=ed;var Hp=0,ts=class extends es{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ar(),this.name="",this.blending=or,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Kl,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==Kl&&(i.blendDst=this.blendDst),this.blendEquation!==Cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Co=class extends ts{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new W,to=new Pe,Ln=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bu,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=sr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bu&&(e.usage=this.usage),e}};var Ro=class extends Ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Io=class extends Ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ft=class extends Ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gp=0,zn=new gt,Bl=new Qt,Qs=new W,Cn=new Li,ta=new Li,$t=new W,Nn=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?Io:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(Cn.min,ta.min),Cn.expandByPoint($t),$t.addVectors(Cn.max,ta.max),Cn.expandByPoint($t)):(Cn.expandByPoint(ta.min),Cn.expandByPoint(ta.max))}Cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)$t.fromBufferAttribute(o,h),l&&(Qs.fromBufferAttribute(e,h),$t.add(Qs)),s=Math.max(s,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new W,l[w]=new W;let h=new W,c=new W,d=new W,u=new Pe,f=new Pe,_=new Pe,y=new W,m=new W;function p(w,g,v){h.fromBufferAttribute(i,w),c.fromBufferAttribute(i,g),d.fromBufferAttribute(i,v),u.fromBufferAttribute(r,w),f.fromBufferAttribute(r,g),_.fromBufferAttribute(r,v),c.sub(h),d.sub(h),f.sub(u),_.sub(u);let b=1/(f.x*_.y-_.x*f.y);isFinite(b)&&(y.copy(c).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(b),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-_.x).multiplyScalar(b),o[w].add(y),o[g].add(y),o[v].add(y),l[w].add(m),l[g].add(m),l[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,g=T.length;w<g;++w){let v=T[w],b=v.start,P=v.count;for(let D=b,k=b+P;D<k;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let A=new W,E=new W,N=new W,I=new W;function L(w){N.fromBufferAttribute(s,w),I.copy(N);let g=o[w];A.copy(g),A.sub(N.multiplyScalar(N.dot(g))).normalize(),E.crossVectors(I,g);let b=E.dot(l[w])<0?-1:1;a.setXYZW(w,A.x,A.y,A.z,b)}for(let w=0,g=T.length;w<g;++w){let v=T[w],b=v.start,P=v.count;for(let D=b,k=b+P;D<k;D+=3)L(e.getX(D+0)),L(e.getX(D+1)),L(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,h=new W,c=new W,d=new W;if(e)for(let u=0,f=e.count;u<f;u+=3){let _=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*c;for(let p=0;p<c;p++)u[_++]=h[f++]}return new Ln(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nf=new gt,Ss=new Ao,no=new Us,sf=new W,io=new W,so=new W,ro=new W,kl=new W,ao=new W,rf=new W,oo=new W,In=class extends Qt{constructor(e=new Nn,t=new Co){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ao.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],d=r[l];c!==0&&(kl.fromBufferAttribute(d,e),a?ao.addScaledVector(kl,c):ao.addScaledVector(kl.sub(t),c))}t.add(ao)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(no.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(no,sf)===null||Ss.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(nf),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=T,N=A;E<N;E+=3){let I=o.getX(E),L=o.getX(E+1),w=o.getX(E+2);s=lo(this,p,e,i,h,c,d,I,L,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let T=o.getX(m),A=o.getX(m+1),E=o.getX(m+2);s=lo(this,a,e,i,h,c,d,T,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let m=u[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=T,N=A;E<N;E+=3){let I=E,L=E+1,w=E+2;s=lo(this,p,e,i,h,c,d,I,L,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let T=m,A=m+1,E=m+2;s=lo(this,a,e,i,h,c,d,T,A,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Wp(n,e,t,i,s,r,a,o){let l;if(e.side===xn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Qi,o),l===null)return null;oo.copy(o),oo.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(oo);return h<t.near||h>t.far?null:{distance:h,point:oo.clone(),object:n}}function lo(n,e,t,i,s,r,a,o,l,h){n.getVertexPosition(o,io),n.getVertexPosition(l,so),n.getVertexPosition(h,ro);let c=Wp(n,e,t,i,io,so,ro,rf);if(c){let d=new W;Rs.getBarycoord(rf,io,so,ro,d),s&&(c.uv=Rs.getInterpolatedAttribute(s,o,l,h,d,new Pe)),r&&(c.uv1=Rs.getInterpolatedAttribute(r,o,l,h,d,new Pe)),a&&(c.normal=Rs.getInterpolatedAttribute(a,o,l,h,d,new W),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new W,materialIndex:0};Rs.getNormal(io,so,ro,u.normal),c.face=u,c.barycoord=d}return c}var Ns=class n extends Nn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,f=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(d,2));function _(y,m,p,T,A,E,N,I,L,w,g){let v=E/L,b=N/w,P=E/2,D=N/2,k=I/2,$=L+1,F=w+1,j=0,q=0,J=new W;for(let se=0;se<F;se++){let O=se*b-D;for(let ye=0;ye<$;ye++){let Le=ye*v-P;J[y]=Le*T,J[m]=O*A,J[p]=k,h.push(J.x,J.y,J.z),J[y]=0,J[m]=0,J[p]=I>0?1:-1,c.push(J.x,J.y,J.z),d.push(ye/L),d.push(1-se/w),j+=1}}for(let se=0;se<w;se++)for(let O=0;O<L;O++){let ye=u+O+$*se,Le=u+O+$*(se+1),te=u+(O+1)+$*(se+1),oe=u+(O+1)+$*se;l.push(ye,Le,oe),l.push(Le,te,oe),q+=6}o.addGroup(f,q,g),f+=q,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=gr(n[t]);for(let s in i)e[s]=i[s]}return e}function Xp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function td(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var qp={clone:gr,merge:pn},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends ts{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=Xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Po=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new W,af=new Pe,of=new Pe,Rn=class extends Po{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,af,of),t.subVectors(of,af)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},er=-90,tr=1,zc=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(er,tr,e,t);r.layers=this.layers,this.add(r);let a=new Rn(er,tr,e,t);a.layers=this.layers,this.add(a);let o=new Rn(er,tr,e,t);o.layers=this.layers,this.add(o);let l=new Rn(er,tr,e,t);l.layers=this.layers,this.add(l);let h=new Rn(er,tr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===So)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(d,u,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Lo=class extends Dn{constructor(e,t,i,s,r,a,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:fr,super(e,t,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vc=class extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Lo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:di}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:$i});r.uniforms.tEquirect.value=t;let a=new In(s,r),o=t.minFilter;return t.minFilter===Ls&&(t.minFilter=di),new zc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},zl=new W,Jp=new W,jp=new et,ii=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=zl.subVectors(i,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jp.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new Us,co=new W,pa=class{constructor(e=new ii,t=new ii,i=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],d=s[6],u=s[7],f=s[8],_=s[9],y=s[10],m=s[11],p=s[12],T=s[13],A=s[14],E=s[15];if(i[0].setComponents(l-r,u-h,m-f,E-p).normalize(),i[1].setComponents(l+r,u+h,m+f,E+p).normalize(),i[2].setComponents(l+a,u+c,m+_,E+T).normalize(),i[3].setComponents(l-a,u-c,m-_,E-T).normalize(),i[4].setComponents(l-o,u-d,m-y,E-A).normalize(),t===Ci)i[5].setComponents(l+o,u+d,m+y,E+A).normalize();else if(t===So)i[5].setComponents(o,d,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(co.x=s.normal.x>0?e.max.x:e.min.x,co.y=s.normal.y>0?e.max.y:e.min.y,co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $p(n){let e=new WeakMap;function t(o,l){let h=o.array,c=o.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let c=l.array,d=l.updateRanges;if(n.bindBuffer(h,o),d.length===0)n.bufferSubData(h,0,c);else{d.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<d.length;f++){let _=d[u],y=d[f];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,_=d.length;f<_;f++){let y=d[f];n.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Do=class n extends Nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,d=e/o,u=t/l,f=[],_=[],y=[],m=[];for(let p=0;p<c;p++){let T=p*u-a;for(let A=0;A<h;A++){let E=A*d-r;_.push(E,-T,0),y.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let A=T+h*p,E=T+h*(p+1),N=T+1+h*(p+1),I=T+1+h*p;f.push(A,E,I),f.push(E,N,I)}this.setIndex(f),this.setAttribute("position",new Ft(_,3)),this.setAttribute("normal",new Ft(y,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mm=`#define PI 3.141592653589793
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
} // validated`,bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,jm=`struct PhysicalMaterial {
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
}`,$m=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,v1=`#define PHONG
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
}`,y1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,w1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Kp,alphahash_pars_fragment:Qp,alphamap_fragment:em,alphamap_pars_fragment:tm,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:am,batching_vertex:om,begin_vertex:lm,beginnormal_vertex:cm,bsdfs:hm,iridescence_fragment:um,bumpmap_pars_fragment:fm,clipping_planes_fragment:dm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:xm,color_pars_fragment:_m,color_pars_vertex:vm,color_vertex:ym,common:Mm,cube_uv_reflection_fragment:bm,defaultnormal_vertex:Sm,displacementmap_pars_vertex:wm,displacementmap_vertex:Tm,emissivemap_fragment:Em,emissivemap_pars_fragment:Am,colorspace_fragment:Cm,colorspace_pars_fragment:Rm,envmap_fragment:Im,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Wm,envmap_vertex:Um,fog_vertex:Nm,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:km,lightmap_pars_fragment:zm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Gm,lights_toon_fragment:Xm,lights_toon_pars_fragment:qm,lights_phong_fragment:Ym,lights_phong_pars_fragment:Zm,lights_physical_fragment:Jm,lights_physical_pars_fragment:jm,lights_fragment_begin:$m,lights_fragment_maps:Km,lights_fragment_end:Qm,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:ag,map_particle_pars_fragment:og,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:hg,morphcolor_vertex:ug,morphnormal_vertex:fg,morphtarget_pars_vertex:dg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:xg,normal_pars_vertex:_g,normal_vertex:vg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:wg,opaque_fragment:Tg,packing:Eg,premultiplied_alpha_fragment:Ag,project_vertex:Cg,dithering_fragment:Rg,dithering_pars_fragment:Ig,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ug,shadowmap_vertex:Ng,shadowmask_pars_fragment:Fg,skinbase_vertex:Og,skinning_pars_vertex:Bg,skinning_vertex:kg,skinnormal_vertex:zg,specularmap_fragment:Vg,specularmap_pars_fragment:Hg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:qg,uv_pars_fragment:Yg,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:jg,background_vert:$g,background_frag:Kg,backgroundCube_vert:Qg,backgroundCube_frag:e1,cube_vert:t1,cube_frag:n1,depth_vert:i1,depth_frag:s1,distanceRGBA_vert:r1,distanceRGBA_frag:a1,equirect_vert:o1,equirect_frag:l1,linedashed_vert:c1,linedashed_frag:h1,meshbasic_vert:u1,meshbasic_frag:f1,meshlambert_vert:d1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:x1,meshnormal_frag:_1,meshphong_vert:v1,meshphong_frag:y1,meshphysical_vert:M1,meshphysical_frag:b1,meshtoon_vert:S1,meshtoon_frag:w1,points_vert:T1,points_frag:E1,shadow_vert:A1,shadow_frag:C1,sprite_vert:R1,sprite_frag:I1},Te={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},fi={basic:{uniforms:pn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:pn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new je(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:pn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:pn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:pn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new je(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:pn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:pn([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:pn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:pn([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:pn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:pn([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:pn([Te.common,Te.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:pn([Te.lights,Te.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};fi.physical={uniforms:pn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ho={r:0,b:0,g:0},Ts=new on,P1=new gt;function L1(n,e,t,i,s,r,a){let o=new je(0),l=r===!0?0:1,h,c,d=null,u=0,f=null;function _(T){let A=T.isScene===!0?T.background:null;return A&&A.isTexture&&(A=(T.backgroundBlurriness>0?t:e).get(A)),A}function y(T){let A=!1,E=_(T);E===null?p(o,l):E&&E.isColor&&(p(E,1),A=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,A){let E=_(A);E&&(E.isCubeTexture||E.mapping===qo)?(c===void 0&&(c=new In(new Ns(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:gr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ts.copy(A.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),c.material.uniforms.envMap.value=E,c.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(Ts)),c.material.toneMapped=dt.getTransfer(E.colorSpace)!==Mt,(d!==E||u!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,u=E.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new In(new Do(2,2),new mi({name:"BackgroundMaterial",uniforms:gr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=dt.getTransfer(E.colorSpace)!==Mt,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function p(T,A){T.getRGB(ho,td(n)),i.buffers.color.setClear(ho.r,ho.g,ho.b,A,a)}return{getClearColor:function(){return o},setClearColor:function(T,A=1){o.set(T),l=A,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:y,addToRenderList:m}}function D1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(v,b,P,D,k){let $=!1,F=d(D,P,b);r!==F&&(r=F,h(r.object)),$=f(v,D,P,k),$&&_(v,D,P,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,E(v,b,P,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function h(v){return n.bindVertexArray(v)}function c(v){return n.deleteVertexArray(v)}function d(v,b,P){let D=P.wireframe===!0,k=i[v.id];k===void 0&&(k={},i[v.id]=k);let $=k[b.id];$===void 0&&($={},k[b.id]=$);let F=$[D];return F===void 0&&(F=u(l()),$[D]=F),F}function u(v){let b=[],P=[],D=[];for(let k=0;k<t;k++)b[k]=0,P[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,b,P,D){let k=r.attributes,$=b.attributes,F=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let se=k[q],O=$[q];if(O===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),se===void 0||se.attribute!==O||O&&se.data!==O.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function _(v,b,P,D){let k={},$=b.attributes,F=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let se=$[q];se===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(se=v.instanceColor));let O={};O.attribute=se,se&&se.data&&(O.data=se.data),k[q]=O,F++}r.attributes=k,r.attributesNum=F,r.index=D}function y(){let v=r.newAttributes;for(let b=0,P=v.length;b<P;b++)v[b]=0}function m(v){p(v,0)}function p(v,b){let P=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;P[v]=1,D[v]===0&&(n.enableVertexAttribArray(v),D[v]=1),k[v]!==b&&(n.vertexAttribDivisor(v,b),k[v]=b)}function T(){let v=r.newAttributes,b=r.enabledAttributes;for(let P=0,D=b.length;P<D;P++)b[P]!==v[P]&&(n.disableVertexAttribArray(P),b[P]=0)}function A(v,b,P,D,k,$,F){F===!0?n.vertexAttribIPointer(v,b,P,k,$):n.vertexAttribPointer(v,b,P,D,k,$)}function E(v,b,P,D){y();let k=D.attributes,$=P.getAttributes(),F=b.defaultAttributeValues;for(let j in $){let q=$[j];if(q.location>=0){let J=k[j];if(J===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){let se=J.normalized,O=J.itemSize,ye=e.get(J);if(ye===void 0)continue;let Le=ye.buffer,te=ye.type,oe=ye.bytesPerElement,he=te===n.INT||te===n.UNSIGNED_INT||J.gpuType===vh;if(J.isInterleavedBufferAttribute){let ee=J.data,Ae=ee.stride,me=J.offset;if(ee.isInstancedInterleavedBuffer){for(let G=0;G<q.locationSize;G++)p(q.location+G,ee.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let G=0;G<q.locationSize;G++)m(q.location+G);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let G=0;G<q.locationSize;G++)A(q.location+G,O/q.locationSize,te,se,Ae*oe,(me+O/q.locationSize*G)*oe,he)}else{if(J.isInstancedBufferAttribute){for(let ee=0;ee<q.locationSize;ee++)p(q.location+ee,J.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ee=0;ee<q.locationSize;ee++)m(q.location+ee);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let ee=0;ee<q.locationSize;ee++)A(q.location+ee,O/q.locationSize,te,se,O*oe,O/q.locationSize*ee*oe,he)}}else if(F!==void 0){let se=F[j];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(q.location,se);break;case 3:n.vertexAttrib3fv(q.location,se);break;case 4:n.vertexAttrib4fv(q.location,se);break;default:n.vertexAttrib1fv(q.location,se)}}}}T()}function N(){w();for(let v in i){let b=i[v];for(let P in b){let D=b[P];for(let k in D)c(D[k].object),delete D[k];delete b[P]}delete i[v]}}function I(v){if(i[v.id]===void 0)return;let b=i[v.id];for(let P in b){let D=b[P];for(let k in D)c(D[k].object),delete D[k];delete b[P]}delete i[v.id]}function L(v){for(let b in i){let P=i[b];if(P[v.id]===void 0)continue;let D=P[v.id];for(let k in D)c(D[k].object),delete D[k];delete P[v.id]}}function w(){g(),a=!0,r!==s&&(r=s,h(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:g,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function U1(n,e,t){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),t.update(c,i,1)}function a(h,c,d){d!==0&&(n.drawArraysInstanced(i,h,c,d),t.update(c,i,d))}function o(h,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let f=0;for(let _=0;_<d;_++)f+=c[_];t.update(f,i,1)}function l(h,c,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<h.length;_++)a(h[_],c[_],u[_]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let _=0;for(let y=0;y<d;y++)_+=c[y]*u[y];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function N1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==si&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let w=L===ba&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ii&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==pi&&!w)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=_>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:N,maxSamples:I}}function F1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ii,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?c(null):h();else{let T=r?0:i,A=T*4,E=p.clippingState||null;l.value=E,E=c(_,u,A,f);for(let N=0;N!==A;++N)E[N]=t[N];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,u,f,_){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let p=f+y*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,E=f;A!==y;++A,E+=4)a.copy(d[A]).applyMatrix4(T,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function O1(n){let e=new WeakMap;function t(a,o){return o===ac?a.mapping=fr:o===oc&&(a.mapping=dr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ac||o===oc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Vc(l.height);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Di=class extends Po{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rr=4,lf=[.125,.215,.35,.446,.526,.582],Is=20,Vl=new Di,cf=new je,Hl=null,Gl=0,Wl=0,Xl=!1,As=(1+Math.sqrt(5))/2,nr=1/As,hf=[new W(-As,nr,0),new W(As,nr,0),new W(-nr,0,As),new W(nr,0,As),new W(0,As,-nr),new W(0,As,nr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,Gl,Wl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:ba,format:si,colorSpace:Er,depthBuffer:!1},s=uf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B1(r)),this._blurMaterial=k1(r,e,t)}return s}_compileMaterial(e){let t=new In(this._lodPlanes[0],e);this._renderer.compile(t,Vl)}_sceneToCubeUV(e,t,i,s){let o=new Rn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(cf),c.toneMapping=Ki,c.autoClear=!1;let f=new Co({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),_=new In(new Ns,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(cf),y=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):T===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let A=this._cubeSize;uo(s,T*A,p>2?A:0,A,A),c.setRenderTarget(s),y&&c.render(_,o),c.render(e,o)}_.geometry.dispose(),_.material.dispose(),c.toneMapping=u,c.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fr||e.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new In(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;uo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Vl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hf[(s-r-1)%hf.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new In(this._lodPlanes[s],h),u=h.uniforms,f=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Is-1),y=r/_,m=isFinite(r)?1+Math.floor(c*y):Is;m>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let p=[],T=0;for(let L=0;L<Is;++L){let w=L/y,g=Math.exp(-w*w/2);p.push(g),L===0?T+=g:L<m&&(T+=2*g)}for(let L=0;L<p.length;L++)p[L]=p[L]/T;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:A}=this;u.dTheta.value=_,u.mipInt.value=A-i;let E=this._sizeLods[s],N=3*E*(s>A-rr?s-A+rr:0),I=4*(this._cubeSize-E);uo(t,N,I,3*E,2*E),l.setRenderTarget(t),l.render(d,Vl)}};function B1(n){let e=[],t=[],i=[],s=n,r=n-rr+1+lf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-rr?l=lf[a-n+rr-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,_=6,y=3,m=2,p=1,T=new Float32Array(y*_*f),A=new Float32Array(m*_*f),E=new Float32Array(p*_*f);for(let I=0;I<f;I++){let L=I%3*2/3-1,w=I>2?0:-1,g=[L,w,0,L+2/3,w,0,L+2/3,w+1,0,L,w,0,L+2/3,w+1,0,L,w+1,0];T.set(g,y*_*I),A.set(u,m*_*I);let v=[I,I,I,I,I,I];E.set(v,p*_*I)}let N=new Nn;N.setAttribute("position",new Ln(T,y)),N.setAttribute("uv",new Ln(A,m)),N.setAttribute("faceIndex",new Ln(E,p)),e.push(N),s>rr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function uf(n,e,t){let i=new Pi(n,e,t);return i.texture.mapping=qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function k1(n,e,t){let i=new Float32Array(Is),s=new W(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function ff(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function df(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function z1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===ac||l===oc,c=l===fr||l===dr;if(h||c){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Uo(n)),d=h?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&s(f)?(t===null&&(t=new Uo(n)),d=h?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function V1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&sa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function H1(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let _ in u.attributes)e.remove(u.attributes[_]);for(let _ in u.morphAttributes){let y=u.morphAttributes[_];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let _ in u)e.update(u[_],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let _ in f){let y=f[_];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function h(d){let u=[],f=d.index,_=d.attributes.position,y=0;if(f!==null){let T=f.array;y=f.version;for(let A=0,E=T.length;A<E;A+=3){let N=T[A+0],I=T[A+1],L=T[A+2];u.push(N,I,I,L,L,N)}}else if(_!==void 0){let T=_.array;y=_.version;for(let A=0,E=T.length/3-1;A<E;A+=3){let N=A+0,I=A+1,L=A+2;u.push(N,I,I,L,L,N)}}else return;let m=new(Qf(u)?Io:Ro)(u,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function c(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function G1(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function h(u,f,_){_!==0&&(n.drawElementsInstanced(i,f,r,u*a,_),t.update(f,i,_))}function c(u,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,i,1)}function d(u,f,_,y){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)h(u[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,y,0,_);let p=0;for(let T=0;T<_;T++)p+=f[T]*y[T];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function W1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function X1(n,e,t){let i=new WeakMap,s=new kt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let g=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),y===!0&&(A=3);let E=o.attributes.position.count*A,N=1;E>e.maxTextureSize&&(N=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let I=new Float32Array(E*N*4*d),L=new Eo(I,E,N,d);L.type=pi,L.needsUpdate=!0;let w=A*4;for(let v=0;v<d;v++){let b=m[v],P=p[v],D=T[v],k=E*N*4*v;for(let $=0;$<b.count;$++){let F=$*w;f===!0&&(s.fromBufferAttribute(b,$),I[k+F+0]=s.x,I[k+F+1]=s.y,I[k+F+2]=s.z,I[k+F+3]=0),_===!0&&(s.fromBufferAttribute(P,$),I[k+F+4]=s.x,I[k+F+5]=s.y,I[k+F+6]=s.z,I[k+F+7]=0),y===!0&&(s.fromBufferAttribute(D,$),I[k+F+8]=s.x,I[k+F+9]=s.y,I[k+F+10]=s.z,I[k+F+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:L,size:new Pe(E,N)},i.set(o,u),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<h.length;y++)f+=h[y];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function q1(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,d=e.get(l,c);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return d}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var No=class extends Dn{constructor(e,t,i,s,r,a,o,l,h,c=lr){if(c!==lr&&c!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===lr&&(i=Ds),i===void 0&&c===mr&&(i=pr),super(null,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},id=new Dn,pf=new No(1,1),sd=new Eo,rd=new kc,ad=new Lo,mf=[],gf=[],xf=new Float32Array(16),_f=new Float32Array(9),vf=new Float32Array(4);function Cr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zo(n,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function $1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;vf.set(i),n.uniformMatrix2fv(this.addr,!1,vf),Yt(t,i)}}function K1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;_f.set(i),n.uniformMatrix3fv(this.addr,!1,_f),Yt(t,i)}}function Q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;xf.set(i),n.uniformMatrix4fv(this.addr,!1,xf),Yt(t,i)}}function ex(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function sx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function lx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pf.compareFunction=$f,r=pf):r=id,t.setTexture2D(e||r,s)}function cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||rd,s)}function hx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ad,s)}function ux(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||sd,s)}function fx(n){switch(n){case 5126:return Y1;case 35664:return Z1;case 35665:return J1;case 35666:return j1;case 35674:return $1;case 35675:return K1;case 35676:return Q1;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function dx(n,e){n.uniform1fv(this.addr,e)}function px(n,e){let t=Cr(e,this.size,2);n.uniform2fv(this.addr,t)}function mx(n,e){let t=Cr(e,this.size,3);n.uniform3fv(this.addr,t)}function gx(n,e){let t=Cr(e,this.size,4);n.uniform4fv(this.addr,t)}function xx(n,e){let t=Cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _x(n,e){let t=Cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vx(n,e){let t=Cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yx(n,e){n.uniform1iv(this.addr,e)}function Mx(n,e){n.uniform2iv(this.addr,e)}function bx(n,e){n.uniform3iv(this.addr,e)}function Sx(n,e){n.uniform4iv(this.addr,e)}function wx(n,e){n.uniform1uiv(this.addr,e)}function Tx(n,e){n.uniform2uiv(this.addr,e)}function Ex(n,e){n.uniform3uiv(this.addr,e)}function Ax(n,e){n.uniform4uiv(this.addr,e)}function Cx(n,e,t){let i=this.cache,s=e.length,r=Zo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||id,r[a])}function Rx(n,e,t){let i=this.cache,s=e.length,r=Zo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rd,r[a])}function Ix(n,e,t){let i=this.cache,s=e.length,r=Zo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ad,r[a])}function Px(n,e,t){let i=this.cache,s=e.length,r=Zo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sd,r[a])}function Lx(n){switch(n){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Tx;case 36295:return Ex;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}var Hc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fx(t.type)}},Gc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ql=/(\w+)(\])?(\[|\.)?/g;function yf(n,e){n.seq.push(e),n.map[e.id]=e}function Dx(n,e,t){let i=n.name,s=i.length;for(ql.lastIndex=0;;){let r=ql.exec(i),a=ql.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){yf(t,h===void 0?new Hc(o,n,e):new Gc(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Wc(o),yf(t,d)),t=d}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Dx(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Mf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ux=37297,Nx=0;function Fx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var bf=new et;function Ox(n){dt._getMatrix(bf,dt.workingColorSpace,n);let e=`mat3( ${bf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Yo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Fx(n.getShaderSource(e),a)}else return s}function Bx(n,e){let t=Ox(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kx(n,e){let t;switch(e){case j0:t="Linear";break;case $0:t="Reinhard";break;case K0:t="Cineon";break;case Q0:t="ACESFilmic";break;case tp:t="AgX";break;case np:t="Neutral";break;case ep:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fo=new W;function zx(){dt.getLuminanceCoefficients(fo);let n=fo.x.toFixed(4),e=fo.y.toFixed(4),t=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function Hx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ra(n){return n!==""}function wf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(n){return n.replace(Wx,qx)}var Xx=new Map;function qx(n,e){let t=tt[e];if(t===void 0){let i=Xx.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xc(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(n){return n.replace(Yx,Zx)}function Zx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Jx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===R0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function jx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fr:case dr:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $x(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===dr&&(e="ENVMAP_MODE_REFRACTION"),e}function Kx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xo:e="ENVMAP_BLENDING_MULTIPLY";break;case Z0:e="ENVMAP_BLENDING_MIX";break;case J0:e="ENVMAP_BLENDING_ADD";break}return e}function Qx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function e_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jx(t),h=jx(t),c=$x(t),d=Kx(t),u=Qx(t),f=Vx(t),_=Hx(r),y=s.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ra).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ra).join(`
`),p.length>0&&(p+=`
`)):(m=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),p=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Bx("linearToOutputTexel",t.outputColorSpace),zx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),a=Xc(a),a=wf(a,t),a=Tf(a,t),o=Xc(o),o=wf(o,t),o=Tf(o,t),a=Ef(a),o=Ef(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=T+m+a,E=T+p+o,N=Mf(s,s.VERTEX_SHADER,A),I=Mf(s,s.FRAGMENT_SHADER,E);s.attachShader(y,N),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function L(b){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(y).trim(),D=s.getShaderInfoLog(N).trim(),k=s.getShaderInfoLog(I).trim(),$=!0,F=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,N,I);else{let j=Sf(s,N,"vertex"),q=Sf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+j+`
`+q)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||k==="")&&(F=!1);F&&(b.diagnostics={runnable:$,programLog:P,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(N),s.deleteShader(I),w=new hr(s,y),g=Gx(s,y)}let w;this.getUniforms=function(){return w===void 0&&L(this),w};let g;this.getAttributes=function(){return g===void 0&&L(this),g};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Ux)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=I,this}var t_=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yc(e),t.set(e,i)),i}},Yc=class{constructor(e){this.id=t_++,this.code=e,this.usedTimes=0}};function n_(n,e,t,i,s,r,a){let o=new da,l=new qc,h=new Set,c=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return h.add(g),g===0?"uv":`uv${g}`}function m(g,v,b,P,D){let k=P.fog,$=D.geometry,F=g.isMeshStandardMaterial?P.environment:null,j=(g.isMeshStandardMaterial?t:e).get(g.envMap||F),q=j&&j.mapping===qo?j.image.height:null,J=_[g.type];g.precision!==null&&(f=s.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let se=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,O=se!==void 0?se.length:0,ye=0;$.morphAttributes.position!==void 0&&(ye=1),$.morphAttributes.normal!==void 0&&(ye=2),$.morphAttributes.color!==void 0&&(ye=3);let Le,te,oe,he;if(J){let vt=fi[J];Le=vt.vertexShader,te=vt.fragmentShader}else Le=g.vertexShader,te=g.fragmentShader,l.update(g),oe=l.getVertexShaderID(g),he=l.getFragmentShaderID(g);let ee=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),me=D.isInstancedMesh===!0,G=D.isBatchedMesh===!0,Ce=!!g.map,qe=!!g.matcap,lt=!!j,X=!!g.aoMap,Xt=!!g.lightMap,st=!!g.bumpMap,it=!!g.normalMap,Ge=!!g.displacementMap,U=!!g.emissiveMap,Q=!!g.metalnessMap,S=!!g.roughnessMap,x=g.anisotropy>0,M=g.clearcoat>0,H=g.dispersion>0,R=g.iridescence>0,z=g.sheen>0,ue=g.transmission>0,pe=x&&!!g.anisotropyMap,xe=M&&!!g.clearcoatMap,He=M&&!!g.clearcoatNormalMap,de=M&&!!g.clearcoatRoughnessMap,be=R&&!!g.iridescenceMap,ke=R&&!!g.iridescenceThicknessMap,Fe=z&&!!g.sheenColorMap,Ee=z&&!!g.sheenRoughnessMap,$e=!!g.specularMap,Ke=!!g.specularColorMap,fe=!!g.specularIntensityMap,B=ue&&!!g.transmissionMap,re=ue&&!!g.thicknessMap,K=!!g.gradientMap,ce=!!g.alphaMap,we=g.alphaTest>0,Me=!!g.alphaHash,Ye=!!g.extensions,Ct=Ki;g.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let sn={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:Le,fragmentShader:te,defines:g.defines,customVertexShaderID:oe,customFragmentShaderID:he,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:G,batchingColor:G&&D._colorsTexture!==null,instancing:me,instancingColor:me&&D.instanceColor!==null,instancingMorph:me&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Er,alphaToCoverage:!!g.alphaToCoverage,map:Ce,matcap:qe,envMap:lt,envMapMode:lt&&j.mapping,envMapCubeUVHeight:q,aoMap:X,lightMap:Xt,bumpMap:st,normalMap:it,displacementMap:u&&Ge,emissiveMap:U,normalMapObjectSpace:it&&g.normalMapType===rp,normalMapTangentSpace:it&&g.normalMapType===Ah,metalnessMap:Q,roughnessMap:S,anisotropy:x,anisotropyMap:pe,clearcoat:M,clearcoatMap:xe,clearcoatNormalMap:He,clearcoatRoughnessMap:de,dispersion:H,iridescence:R,iridescenceMap:be,iridescenceThicknessMap:ke,sheen:z,sheenColorMap:Fe,sheenRoughnessMap:Ee,specularMap:$e,specularColorMap:Ke,specularIntensityMap:fe,transmission:ue,transmissionMap:B,thicknessMap:re,gradientMap:K,opaque:g.transparent===!1&&g.blending===or&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:we,alphaHash:Me,combine:g.combine,mapUv:Ce&&y(g.map.channel),aoMapUv:X&&y(g.aoMap.channel),lightMapUv:Xt&&y(g.lightMap.channel),bumpMapUv:st&&y(g.bumpMap.channel),normalMapUv:it&&y(g.normalMap.channel),displacementMapUv:Ge&&y(g.displacementMap.channel),emissiveMapUv:U&&y(g.emissiveMap.channel),metalnessMapUv:Q&&y(g.metalnessMap.channel),roughnessMapUv:S&&y(g.roughnessMap.channel),anisotropyMapUv:pe&&y(g.anisotropyMap.channel),clearcoatMapUv:xe&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:He&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&y(g.sheenRoughnessMap.channel),specularMapUv:$e&&y(g.specularMap.channel),specularColorMapUv:Ke&&y(g.specularColorMap.channel),specularIntensityMapUv:fe&&y(g.specularIntensityMap.channel),transmissionMapUv:B&&y(g.transmissionMap.channel),thicknessMapUv:re&&y(g.thicknessMap.channel),alphaMapUv:ce&&y(g.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(it||x),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!$.attributes.uv&&(Ce||ce),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ae,skinning:D.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ye,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Ce&&g.map.isVideoTexture===!0&&dt.getTransfer(g.map.colorSpace)===Mt,decodeVideoTextureEmissive:U&&g.emissiveMap.isVideoTexture===!0&&dt.getTransfer(g.emissiveMap.colorSpace)===Mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Hn,flipSided:g.side===xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ye&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&g.extensions.multiDraw===!0||G)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return sn.vertexUv1s=h.has(1),sn.vertexUv2s=h.has(2),sn.vertexUv3s=h.has(3),h.clear(),sn}function p(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let b in g.defines)v.push(b),v.push(g.defines[b]);return g.isRawShaderMaterial===!1&&(T(v,g),A(v,g),v.push(n.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function T(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function A(g,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),g.push(o.mask)}function E(g){let v=_[g.type],b;if(v){let P=fi[v];b=qp.clone(P.uniforms)}else b=g.uniforms;return b}function N(g,v){let b;for(let P=0,D=c.length;P<D;P++){let k=c[P];if(k.cacheKey===v){b=k,++b.usedTimes;break}}return b===void 0&&(b=new e_(n,v,g,r),c.push(b)),b}function I(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),g.destroy()}}function L(g){l.remove(g)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:N,releaseProgram:I,releaseShaderCache:L,programs:c,dispose:w}}function i_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function s_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Cf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,u,f,_,y,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:_,renderOrder:d.renderOrder,z:y,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function o(d,u,f,_,y,m){let p=a(d,u,f,_,y,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,_,y,m){let p=a(d,u,f,_,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function h(d,u){t.length>1&&t.sort(d||s_),i.length>1&&i.sort(u||Cf),s.length>1&&s.sort(u||Cf)}function c(){for(let d=e,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function r_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Rf,n.set(i,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function a_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new je};break;case"SpotLight":t={position:new W,direction:new W,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function o_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var l_=0;function c_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function h_(n){let e=new a_,t=o_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new W);let s=new W,r=new gt,a=new gt;function o(h){let c=0,d=0,u=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let f=0,_=0,y=0,m=0,p=0,T=0,A=0,E=0,N=0,I=0,L=0;h.sort(c_);for(let g=0,v=h.length;g<v;g++){let b=h[g],P=b.color,D=b.intensity,k=b.distance,$=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)c+=P.r*D,d+=P.g*D,u+=P.b*D;else if(b.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(b.sh.coefficients[F],D);L++}else if(b.isDirectionalLight){let F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let j=b.shadow,q=t.get(b);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=$,i.directionalShadowMatrix[f]=b.shadow.matrix,T++}i.directional[f]=F,f++}else if(b.isSpotLight){let F=e.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(P).multiplyScalar(D),F.distance=k,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,i.spot[y]=F;let j=b.shadow;if(b.map&&(i.spotLightMap[N]=b.map,N++,j.updateMatrices(b),b.castShadow&&I++),i.spotLightMatrix[y]=j.matrix,b.castShadow){let q=t.get(b);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=$,E++}y++}else if(b.isRectAreaLight){let F=e.get(b);F.color.copy(P).multiplyScalar(D),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=F,m++}else if(b.isPointLight){let F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){let j=b.shadow,q=t.get(b);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,i.pointShadow[_]=q,i.pointShadowMap[_]=$,i.pointShadowMatrix[_]=b.shadow.matrix,A++}i.point[_]=F,_++}else if(b.isHemisphereLight){let F=e.get(b);F.skyColor.copy(b.color).multiplyScalar(D),F.groundColor.copy(b.groundColor).multiplyScalar(D),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let w=i.hash;(w.directionalLength!==f||w.pointLength!==_||w.spotLength!==y||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==T||w.numPointShadows!==A||w.numSpotShadows!==E||w.numSpotMaps!==N||w.numLightProbes!==L)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=E+N-I,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=L,w.directionalLength=f,w.pointLength=_,w.spotLength=y,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=T,w.numPointShadows=A,w.numSpotShadows=E,w.numSpotMaps=N,w.numLightProbes=L,i.version=l_++)}function l(h,c){let d=0,u=0,f=0,_=0,y=0,m=c.matrixWorldInverse;for(let p=0,T=h.length;p<T;p++){let A=h[p];if(A.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(A.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(A.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(m),u++}else if(A.isHemisphereLight){let E=i.hemi[y];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function If(n){let e=new h_(n),t=[],i=[];function s(c){h.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function a(c){i.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function u_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new If(n),e.set(s,[o])):r>=a.length?(o=new If(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ma=class extends ts{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zc=class extends ts{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`;function p_(n,e,t){let i=new pa,s=new Pe,r=new Pe,a=new kt,o=new ma({depthPacking:Eh}),l=new Zc,h={},c=t.maxTextureSize,d={[Qi]:xn,[xn]:Qi,[Hn]:Hn},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:f_,fragmentShader:d_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Nn;_.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new In(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let p=this.type;this.render=function(I,L,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let g=n.getRenderTarget(),v=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),P=n.state;P.setBlending($i),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==Ai&&this.type===Ai,k=p===Ai&&this.type!==Ai;for(let $=0,F=I.length;$<F;$++){let j=I[$],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let J=q.getFrameExtents();if(s.multiply(J),r.copy(q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/J.x),s.x=r.x*J.x,q.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/J.y),s.y=r.y*J.y,q.mapSize.y=r.y)),q.map===null||D===!0||k===!0){let O=this.type!==Ai?{minFilter:Pn,magFilter:Pn}:{};q.map!==null&&q.map.dispose(),q.map=new Pi(s.x,s.y,O),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let se=q.getViewportCount();for(let O=0;O<se;O++){let ye=q.getViewport(O);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),P.viewport(a),q.updateMatrices(j,O),i=q.getFrustum(),E(L,w,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Ai&&T(q,w),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(g,v,b)};function T(I,L){let w=e.update(y);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Pi(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(L,null,w,u,y,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(L,null,w,f,y,null)}function A(I,L,w,g){let v=null,b=w.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(b!==void 0)v=b;else if(v=w.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let P=v.uuid,D=L.uuid,k=h[P];k===void 0&&(k={},h[P]=k);let $=k[D];$===void 0&&($=v.clone(),k[D]=$,L.addEventListener("dispose",N)),v=$}if(v.visible=L.visible,v.wireframe=L.wireframe,g===Ai?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:d[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=n.properties.get(v);P.light=w}return v}function E(I,L,w,g,v){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&v===Ai)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,I.matrixWorld);let D=e.update(I),k=I.material;if(Array.isArray(k)){let $=D.groups;for(let F=0,j=$.length;F<j;F++){let q=$[F],J=k[q.materialIndex];if(J&&J.visible){let se=A(I,J,g,v);I.onBeforeShadow(n,I,L,w,D,se,q),n.renderBufferDirect(w,null,D,se,I,q),I.onAfterShadow(n,I,L,w,D,se,q)}}}else if(k.visible){let $=A(I,k,g,v);I.onBeforeShadow(n,I,L,w,D,$,null),n.renderBufferDirect(w,null,D,$,I,null),I.onAfterShadow(n,I,L,w,D,$,null)}}let P=I.children;for(let D=0,k=P.length;D<k;D++)E(P[D],L,w,g,v)}function N(I){I.target.removeEventListener("dispose",N);for(let w in h){let g=h[w],v=I.target.uuid;v in g&&(g[v].dispose(),delete g[v])}}}var m_={[Ql]:ec,[tc]:sc,[nc]:rc,[ur]:ic,[ec]:Ql,[sc]:tc,[rc]:nc,[ic]:ur};function g_(n,e){function t(){let B=!1,re=new kt,K=null,ce=new kt(0,0,0,0);return{setMask:function(we){K!==we&&!B&&(n.colorMask(we,we,we,we),K=we)},setLocked:function(we){B=we},setClear:function(we,Me,Ye,Ct,sn){sn===!0&&(we*=Ct,Me*=Ct,Ye*=Ct),re.set(we,Me,Ye,Ct),ce.equals(re)===!1&&(n.clearColor(we,Me,Ye,Ct),ce.copy(re))},reset:function(){B=!1,K=null,ce.set(-1,0,0,0)}}}function i(){let B=!1,re=!1,K=null,ce=null,we=null;return{setReversed:function(Me){if(re!==Me){let Ye=e.get("EXT_clip_control");re?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let Ct=we;we=null,this.setClear(Ct)}re=Me},getReversed:function(){return re},setTest:function(Me){Me?ee(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(Me){K!==Me&&!B&&(n.depthMask(Me),K=Me)},setFunc:function(Me){if(re&&(Me=m_[Me]),ce!==Me){switch(Me){case Ql:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case tc:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case nc:n.depthFunc(n.EQUAL);break;case ic:n.depthFunc(n.GEQUAL);break;case sc:n.depthFunc(n.GREATER);break;case rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Me}},setLocked:function(Me){B=Me},setClear:function(Me){we!==Me&&(re&&(Me=1-Me),n.clearDepth(Me),we=Me)},reset:function(){B=!1,K=null,ce=null,we=null,re=!1}}}function s(){let B=!1,re=null,K=null,ce=null,we=null,Me=null,Ye=null,Ct=null,sn=null;return{setTest:function(vt){B||(vt?ee(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(vt){re!==vt&&!B&&(n.stencilMask(vt),re=vt)},setFunc:function(vt,Kn,yi){(K!==vt||ce!==Kn||we!==yi)&&(n.stencilFunc(vt,Kn,yi),K=vt,ce=Kn,we=yi)},setOp:function(vt,Kn,yi){(Me!==vt||Ye!==Kn||Ct!==yi)&&(n.stencilOp(vt,Kn,yi),Me=vt,Ye=Kn,Ct=yi)},setLocked:function(vt){B=vt},setClear:function(vt){sn!==vt&&(n.clearStencil(vt),sn=vt)},reset:function(){B=!1,re=null,K=null,ce=null,we=null,Me=null,Ye=null,Ct=null,sn=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,h=new WeakMap,c={},d={},u=new WeakMap,f=[],_=null,y=!1,m=null,p=null,T=null,A=null,E=null,N=null,I=null,L=new je(0,0,0),w=0,g=!1,v=null,b=null,P=null,D=null,k=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,j=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=j>=2);let J=null,se={},O=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),Le=new kt().fromArray(O),te=new kt().fromArray(ye);function oe(B,re,K,ce){let we=new Uint8Array(4),Me=n.createTexture();n.bindTexture(B,Me),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<K;Ye++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(re+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Me}let he={};he[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(n.DEPTH_TEST),a.setFunc(ur),st(!1),it(Iu),ee(n.CULL_FACE),X($i);function ee(B){c[B]!==!0&&(n.enable(B),c[B]=!0)}function Ae(B){c[B]!==!1&&(n.disable(B),c[B]=!1)}function me(B,re){return d[B]!==re?(n.bindFramebuffer(B,re),d[B]=re,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=re),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=re),!0):!1}function G(B,re){let K=f,ce=!1;if(B){K=u.get(re),K===void 0&&(K=[],u.set(re,K));let we=B.textures;if(K.length!==we.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ye=we.length;Me<Ye;Me++)K[Me]=n.COLOR_ATTACHMENT0+Me;K.length=we.length,ce=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ce=!0);ce&&n.drawBuffers(K)}function Ce(B){return _!==B?(n.useProgram(B),_=B,!0):!1}let qe={[Cs]:n.FUNC_ADD,[P0]:n.FUNC_SUBTRACT,[L0]:n.FUNC_REVERSE_SUBTRACT};qe[D0]=n.MIN,qe[U0]=n.MAX;let lt={[N0]:n.ZERO,[F0]:n.ONE,[O0]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[G0]:n.SRC_ALPHA_SATURATE,[V0]:n.DST_COLOR,[k0]:n.DST_ALPHA,[B0]:n.ONE_MINUS_SRC_COLOR,[Kl]:n.ONE_MINUS_SRC_ALPHA,[H0]:n.ONE_MINUS_DST_COLOR,[z0]:n.ONE_MINUS_DST_ALPHA,[W0]:n.CONSTANT_COLOR,[X0]:n.ONE_MINUS_CONSTANT_COLOR,[q0]:n.CONSTANT_ALPHA,[Y0]:n.ONE_MINUS_CONSTANT_ALPHA};function X(B,re,K,ce,we,Me,Ye,Ct,sn,vt){if(B===$i){y===!0&&(Ae(n.BLEND),y=!1);return}if(y===!1&&(ee(n.BLEND),y=!0),B!==I0){if(B!==m||vt!==g){if((p!==Cs||E!==Cs)&&(n.blendEquation(n.FUNC_ADD),p=Cs,E=Cs),vt)switch(B){case or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pu:n.blendFunc(n.ONE,n.ONE);break;case Lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Du:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}T=null,A=null,N=null,I=null,L.set(0,0,0),w=0,m=B,g=vt}return}we=we||re,Me=Me||K,Ye=Ye||ce,(re!==p||we!==E)&&(n.blendEquationSeparate(qe[re],qe[we]),p=re,E=we),(K!==T||ce!==A||Me!==N||Ye!==I)&&(n.blendFuncSeparate(lt[K],lt[ce],lt[Me],lt[Ye]),T=K,A=ce,N=Me,I=Ye),(Ct.equals(L)===!1||sn!==w)&&(n.blendColor(Ct.r,Ct.g,Ct.b,sn),L.copy(Ct),w=sn),m=B,g=!1}function Xt(B,re){B.side===Hn?Ae(n.CULL_FACE):ee(n.CULL_FACE);let K=B.side===xn;re&&(K=!K),st(K),B.blending===or&&B.transparent===!1?X($i):X(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ce=B.stencilWrite;o.setTest(ce),ce&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),U(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(B){v!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),v=B)}function it(B){B!==A0?(ee(n.CULL_FACE),B!==b&&(B===Iu?n.cullFace(n.BACK):B===C0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),b=B}function Ge(B){B!==P&&(F&&n.lineWidth(B),P=B)}function U(B,re,K){B?(ee(n.POLYGON_OFFSET_FILL),(D!==re||k!==K)&&(n.polygonOffset(re,K),D=re,k=K)):Ae(n.POLYGON_OFFSET_FILL)}function Q(B){B?ee(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function S(B){B===void 0&&(B=n.TEXTURE0+$-1),J!==B&&(n.activeTexture(B),J=B)}function x(B,re,K){K===void 0&&(J===null?K=n.TEXTURE0+$-1:K=J);let ce=se[K];ce===void 0&&(ce={type:void 0,texture:void 0},se[K]=ce),(ce.type!==B||ce.texture!==re)&&(J!==K&&(n.activeTexture(K),J=K),n.bindTexture(B,re||he[B]),ce.type=B,ce.texture=re)}function M(){let B=se[J];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function H(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function R(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function He(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ke(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(B){Le.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Le.copy(B))}function Ee(B){te.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),te.copy(B))}function $e(B,re){let K=h.get(re);K===void 0&&(K=new WeakMap,h.set(re,K));let ce=K.get(B);ce===void 0&&(ce=n.getUniformBlockIndex(re,B.name),K.set(B,ce))}function Ke(B,re){let ce=h.get(re).get(B);l.get(re)!==ce&&(n.uniformBlockBinding(re,ce,B.__bindingPointIndex),l.set(re,ce))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},J=null,se={},d={},u=new WeakMap,f=[],_=null,y=!1,m=null,p=null,T=null,A=null,E=null,N=null,I=null,L=new je(0,0,0),w=0,g=!1,v=null,b=null,P=null,D=null,k=null,Le.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:Ae,bindFramebuffer:me,drawBuffers:G,useProgram:Ce,setBlending:X,setMaterial:Xt,setFlipSided:st,setCullFace:it,setLineWidth:Ge,setPolygonOffset:U,setScissorTest:Q,activeTexture:S,bindTexture:x,unbindTexture:M,compressedTexImage2D:H,compressedTexImage3D:R,texImage2D:be,texImage3D:ke,updateUBOMapping:$e,uniformBlockBinding:Ke,texStorage2D:He,texStorage3D:de,texSubImage2D:z,texSubImage3D:ue,compressedTexSubImage2D:pe,compressedTexSubImage3D:xe,scissor:Fe,viewport:Ee,reset:fe}}function Pf(n,e,t,i){let s=x_(i);switch(t){case Xf:return n*e;case Yf:return n*e;case Zf:return n*e*2;case bh:return n*e/s.components*s.byteLength;case Sh:return n*e/s.components*s.byteLength;case Jf:return n*e*2/s.components*s.byteLength;case wh:return n*e*2/s.components*s.byteLength;case qf:return n*e*3/s.components*s.byteLength;case si:return n*e*4/s.components*s.byteLength;case Th:return n*e*4/s.components*s.byteLength;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uc:case dc:return Math.max(n,16)*Math.max(e,8)/4;case hc:case fc:return Math.max(n,8)*Math.max(e,8)/2;case pc:case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mo:case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jf:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Uc:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x_(n){switch(n){case Ii:case Hf:return{byteLength:1,components:1};case ua:case Gf:case ba:return{byteLength:2,components:1};case yh:case Mh:return{byteLength:2,components:4};case Ds:case vh:case pi:return{byteLength:4,components:1};case Wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function __(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Pe,c=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(S,x){return f?new OffscreenCanvas(S,x):wo("canvas")}function y(S,x,M){let H=1,R=Q(S);if((R.width>M||R.height>M)&&(H=M/Math.max(R.width,R.height)),H<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let z=Math.floor(H*R.width),ue=Math.floor(H*R.height);d===void 0&&(d=_(z,ue));let pe=x?_(z,ue):d;return pe.width=z,pe.height=ue,pe.getContext("2d").drawImage(S,0,0,z,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+z+"x"+ue+")."),pe}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),S;return S}function m(S){return S.generateMipmaps}function p(S){n.generateMipmap(S)}function T(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(S,x,M,H,R=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let z=x;if(x===n.RED&&(M===n.FLOAT&&(z=n.R32F),M===n.HALF_FLOAT&&(z=n.R16F),M===n.UNSIGNED_BYTE&&(z=n.R8)),x===n.RED_INTEGER&&(M===n.UNSIGNED_BYTE&&(z=n.R8UI),M===n.UNSIGNED_SHORT&&(z=n.R16UI),M===n.UNSIGNED_INT&&(z=n.R32UI),M===n.BYTE&&(z=n.R8I),M===n.SHORT&&(z=n.R16I),M===n.INT&&(z=n.R32I)),x===n.RG&&(M===n.FLOAT&&(z=n.RG32F),M===n.HALF_FLOAT&&(z=n.RG16F),M===n.UNSIGNED_BYTE&&(z=n.RG8)),x===n.RG_INTEGER&&(M===n.UNSIGNED_BYTE&&(z=n.RG8UI),M===n.UNSIGNED_SHORT&&(z=n.RG16UI),M===n.UNSIGNED_INT&&(z=n.RG32UI),M===n.BYTE&&(z=n.RG8I),M===n.SHORT&&(z=n.RG16I),M===n.INT&&(z=n.RG32I)),x===n.RGB_INTEGER&&(M===n.UNSIGNED_BYTE&&(z=n.RGB8UI),M===n.UNSIGNED_SHORT&&(z=n.RGB16UI),M===n.UNSIGNED_INT&&(z=n.RGB32UI),M===n.BYTE&&(z=n.RGB8I),M===n.SHORT&&(z=n.RGB16I),M===n.INT&&(z=n.RGB32I)),x===n.RGBA_INTEGER&&(M===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),M===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),M===n.UNSIGNED_INT&&(z=n.RGBA32UI),M===n.BYTE&&(z=n.RGBA8I),M===n.SHORT&&(z=n.RGBA16I),M===n.INT&&(z=n.RGBA32I)),x===n.RGB&&M===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),x===n.RGBA){let ue=R?Yo:dt.getTransfer(H);M===n.FLOAT&&(z=n.RGBA32F),M===n.HALF_FLOAT&&(z=n.RGBA16F),M===n.UNSIGNED_BYTE&&(z=ue===Mt?n.SRGB8_ALPHA8:n.RGBA8),M===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),M===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function E(S,x){let M;return S?x===null||x===Ds||x===pr?M=n.DEPTH24_STENCIL8:x===pi?M=n.DEPTH32F_STENCIL8:x===ua&&(M=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ds||x===pr?M=n.DEPTH_COMPONENT24:x===pi?M=n.DEPTH_COMPONENT32F:x===ua&&(M=n.DEPTH_COMPONENT16),M}function N(S,x){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Pn&&S.minFilter!==di?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function I(S){let x=S.target;x.removeEventListener("dispose",I),w(x),x.isVideoTexture&&c.delete(x)}function L(S){let x=S.target;x.removeEventListener("dispose",L),v(x)}function w(S){let x=i.get(S);if(x.__webglInit===void 0)return;let M=S.source,H=u.get(M);if(H){let R=H[x.__cacheKey];R.usedTimes--,R.usedTimes===0&&g(S),Object.keys(H).length===0&&u.delete(M)}i.remove(S)}function g(S){let x=i.get(S);n.deleteTexture(x.__webglTexture);let M=S.source,H=u.get(M);delete H[x.__cacheKey],a.memory.textures--}function v(S){let x=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let R=0;R<x.__webglFramebuffer[H].length;R++)n.deleteFramebuffer(x.__webglFramebuffer[H][R]);else n.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)n.deleteFramebuffer(x.__webglFramebuffer[H]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let M=S.textures;for(let H=0,R=M.length;H<R;H++){let z=i.get(M[H]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),a.memory.textures--),i.remove(M[H])}i.remove(S)}let b=0;function P(){b=0}function D(){let S=b;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),b+=1,S}function k(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function $(S,x){let M=i.get(S);if(S.isVideoTexture&&Ge(S),S.isRenderTargetTexture===!1&&S.version>0&&M.__version!==S.version){let H=S.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(M,S,x);return}}t.bindTexture(n.TEXTURE_2D,M.__webglTexture,n.TEXTURE0+x)}function F(S,x){let M=i.get(S);if(S.version>0&&M.__version!==S.version){te(M,S,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,M.__webglTexture,n.TEXTURE0+x)}function j(S,x){let M=i.get(S);if(S.version>0&&M.__version!==S.version){te(M,S,x);return}t.bindTexture(n.TEXTURE_3D,M.__webglTexture,n.TEXTURE0+x)}function q(S,x){let M=i.get(S);if(S.version>0&&M.__version!==S.version){oe(M,S,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+x)}let J={[lc]:n.REPEAT,[Ps]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},se={[Pn]:n.NEAREST,[ip]:n.NEAREST_MIPMAP_NEAREST,[qa]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[vl]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},O={[ap]:n.NEVER,[fp]:n.ALWAYS,[op]:n.LESS,[$f]:n.LEQUAL,[lp]:n.EQUAL,[up]:n.GEQUAL,[cp]:n.GREATER,[hp]:n.NOTEQUAL};function ye(S,x){if(x.type===pi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===di||x.magFilter===vl||x.magFilter===qa||x.magFilter===Ls||x.minFilter===di||x.minFilter===vl||x.minFilter===qa||x.minFilter===Ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,J[x.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,J[x.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,J[x.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,se[x.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,se[x.minFilter]),x.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,O[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pn||x.minFilter!==qa&&x.minFilter!==Ls||x.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let M=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,M.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Le(S,x){let M=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",I));let H=x.source,R=u.get(H);R===void 0&&(R={},u.set(H,R));let z=k(x);if(z!==S.__cacheKey){R[z]===void 0&&(R[z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,M=!0),R[z].usedTimes++;let ue=R[S.__cacheKey];ue!==void 0&&(R[S.__cacheKey].usedTimes--,ue.usedTimes===0&&g(x)),S.__cacheKey=z,S.__webglTexture=R[z].texture}return M}function te(S,x,M){let H=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=n.TEXTURE_3D);let R=Le(S,x),z=x.source;t.bindTexture(H,S.__webglTexture,n.TEXTURE0+M);let ue=i.get(z);if(z.version!==ue.__version||R===!0){t.activeTexture(n.TEXTURE0+M);let pe=dt.getPrimaries(dt.workingColorSpace),xe=x.colorSpace===ji?null:dt.getPrimaries(x.colorSpace),He=x.colorSpace===ji||pe===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let de=y(x.image,!1,s.maxTextureSize);de=U(x,de);let be=r.convert(x.format,x.colorSpace),ke=r.convert(x.type),Fe=A(x.internalFormat,be,ke,x.colorSpace,x.isVideoTexture);ye(H,x);let Ee,$e=x.mipmaps,Ke=x.isVideoTexture!==!0,fe=ue.__version===void 0||R===!0,B=z.dataReady,re=N(x,de);if(x.isDepthTexture)Fe=E(x.format===mr,x.type),fe&&(Ke?t.texStorage2D(n.TEXTURE_2D,1,Fe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,be,ke,null));else if(x.isDataTexture)if($e.length>0){Ke&&fe&&t.texStorage2D(n.TEXTURE_2D,re,Fe,$e[0].width,$e[0].height);for(let K=0,ce=$e.length;K<ce;K++)Ee=$e[K],Ke?B&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ee.width,Ee.height,be,ke,Ee.data):t.texImage2D(n.TEXTURE_2D,K,Fe,Ee.width,Ee.height,0,be,ke,Ee.data);x.generateMipmaps=!1}else Ke?(fe&&t.texStorage2D(n.TEXTURE_2D,re,Fe,de.width,de.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de.width,de.height,be,ke,de.data)):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,be,ke,de.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ke&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,Fe,$e[0].width,$e[0].height,de.depth);for(let K=0,ce=$e.length;K<ce;K++)if(Ee=$e[K],x.format!==si)if(be!==null)if(Ke){if(B)if(x.layerUpdates.size>0){let we=Pf(Ee.width,Ee.height,x.format,x.type);for(let Me of x.layerUpdates){let Ye=Ee.data.subarray(Me*we/Ee.data.BYTES_PER_ELEMENT,(Me+1)*we/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Me,Ee.width,Ee.height,1,be,Ye)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,de.depth,be,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Fe,Ee.width,Ee.height,de.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,de.depth,be,ke,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,Fe,Ee.width,Ee.height,de.depth,0,be,ke,Ee.data)}else{Ke&&fe&&t.texStorage2D(n.TEXTURE_2D,re,Fe,$e[0].width,$e[0].height);for(let K=0,ce=$e.length;K<ce;K++)Ee=$e[K],x.format!==si?be!==null?Ke?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Ee.width,Ee.height,be,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,K,Fe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?B&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ee.width,Ee.height,be,ke,Ee.data):t.texImage2D(n.TEXTURE_2D,K,Fe,Ee.width,Ee.height,0,be,ke,Ee.data)}else if(x.isDataArrayTexture)if(Ke){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,Fe,de.width,de.height,de.depth),B)if(x.layerUpdates.size>0){let K=Pf(de.width,de.height,x.format,x.type);for(let ce of x.layerUpdates){let we=de.data.subarray(ce*K/de.data.BYTES_PER_ELEMENT,(ce+1)*K/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,de.width,de.height,1,be,ke,we)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,be,ke,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,de.width,de.height,de.depth,0,be,ke,de.data);else if(x.isData3DTexture)Ke?(fe&&t.texStorage3D(n.TEXTURE_3D,re,Fe,de.width,de.height,de.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,be,ke,de.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,de.width,de.height,de.depth,0,be,ke,de.data);else if(x.isFramebufferTexture){if(fe)if(Ke)t.texStorage2D(n.TEXTURE_2D,re,Fe,de.width,de.height);else{let K=de.width,ce=de.height;for(let we=0;we<re;we++)t.texImage2D(n.TEXTURE_2D,we,Fe,K,ce,0,be,ke,null),K>>=1,ce>>=1}}else if($e.length>0){if(Ke&&fe){let K=Q($e[0]);t.texStorage2D(n.TEXTURE_2D,re,Fe,K.width,K.height)}for(let K=0,ce=$e.length;K<ce;K++)Ee=$e[K],Ke?B&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,be,ke,Ee):t.texImage2D(n.TEXTURE_2D,K,Fe,be,ke,Ee);x.generateMipmaps=!1}else if(Ke){if(fe){let K=Q(de);t.texStorage2D(n.TEXTURE_2D,re,Fe,K.width,K.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,ke,de)}else t.texImage2D(n.TEXTURE_2D,0,Fe,be,ke,de);m(x)&&p(H),ue.__version=z.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function oe(S,x,M){if(x.image.length!==6)return;let H=Le(S,x),R=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+M);let z=i.get(R);if(R.version!==z.__version||H===!0){t.activeTexture(n.TEXTURE0+M);let ue=dt.getPrimaries(dt.workingColorSpace),pe=x.colorSpace===ji?null:dt.getPrimaries(x.colorSpace),xe=x.colorSpace===ji||ue===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let He=x.isCompressedTexture||x.image[0].isCompressedTexture,de=x.image[0]&&x.image[0].isDataTexture,be=[];for(let ce=0;ce<6;ce++)!He&&!de?be[ce]=y(x.image[ce],!0,s.maxCubemapSize):be[ce]=de?x.image[ce].image:x.image[ce],be[ce]=U(x,be[ce]);let ke=be[0],Fe=r.convert(x.format,x.colorSpace),Ee=r.convert(x.type),$e=A(x.internalFormat,Fe,Ee,x.colorSpace),Ke=x.isVideoTexture!==!0,fe=z.__version===void 0||H===!0,B=R.dataReady,re=N(x,ke);ye(n.TEXTURE_CUBE_MAP,x);let K;if(He){Ke&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,re,$e,ke.width,ke.height);for(let ce=0;ce<6;ce++){K=be[ce].mipmaps;for(let we=0;we<K.length;we++){let Me=K[we];x.format!==si?Fe!==null?Ke?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,0,0,Me.width,Me.height,Fe,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,$e,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,0,0,Me.width,Me.height,Fe,Ee,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we,$e,Me.width,Me.height,0,Fe,Ee,Me.data)}}}else{if(K=x.mipmaps,Ke&&fe){K.length>0&&re++;let ce=Q(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,re,$e,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(de){Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,be[ce].width,be[ce].height,Fe,Ee,be[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,be[ce].width,be[ce].height,0,Fe,Ee,be[ce].data);for(let we=0;we<K.length;we++){let Ye=K[we].image[ce].image;Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,0,0,Ye.width,Ye.height,Fe,Ee,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,$e,Ye.width,Ye.height,0,Fe,Ee,Ye.data)}}else{Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Fe,Ee,be[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,$e,Fe,Ee,be[ce]);for(let we=0;we<K.length;we++){let Me=K[we];Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,0,0,Fe,Ee,Me.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we+1,$e,Fe,Ee,Me.image[ce])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),z.__version=R.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function he(S,x,M,H,R,z){let ue=r.convert(M.format,M.colorSpace),pe=r.convert(M.type),xe=A(M.internalFormat,ue,pe,M.colorSpace),He=i.get(x),de=i.get(M);if(de.__renderTarget=x,!He.__hasExternalTextures){let be=Math.max(1,x.width>>z),ke=Math.max(1,x.height>>z);R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?t.texImage3D(R,z,xe,be,ke,x.depth,0,ue,pe,null):t.texImage2D(R,z,xe,be,ke,0,ue,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),it(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,R,de.__webglTexture,0,st(x)):(R===n.TEXTURE_2D||R>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,R,de.__webglTexture,z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(S,x,M){if(n.bindRenderbuffer(n.RENDERBUFFER,S),x.depthBuffer){let H=x.depthTexture,R=H&&H.isDepthTexture?H.type:null,z=E(x.stencilBuffer,R),ue=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=st(x);it(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,z,x.width,x.height):M?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,z,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,z,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,S)}else{let H=x.textures;for(let R=0;R<H.length;R++){let z=H[R],ue=r.convert(z.format,z.colorSpace),pe=r.convert(z.type),xe=A(z.internalFormat,ue,pe,z.colorSpace),He=st(x);M&&it(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,xe,x.width,x.height):it(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,xe,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,xe,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(x.depthTexture);H.__renderTarget=x,(!H.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);let R=H.__webglTexture,z=st(x);if(x.depthTexture.format===lr)it(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,R,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,R,0);else if(x.depthTexture.format===mr)it(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,R,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,R,0);else throw new Error("Unknown depthTexture format")}function me(S){let x=i.get(S),M=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let H=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){let R=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",R)};H.addEventListener("dispose",R),x.__depthDisposeCallback=R}x.__boundDepthTexture=H}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(M)throw new Error("target.depthTexture not supported in Cube render targets");Ae(x.__webglFramebuffer,S)}else if(M){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=n.createRenderbuffer(),ee(x.__webglDepthbuffer[H],S,!1);else{let R=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=x.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,R,n.RENDERBUFFER,z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ee(x.__webglDepthbuffer,S,!1);else{let H=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,R)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function G(S,x,M){let H=i.get(S);x!==void 0&&he(H.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),M!==void 0&&me(S)}function Ce(S){let x=S.texture,M=i.get(S),H=i.get(x);S.addEventListener("dispose",L);let R=S.textures,z=S.isWebGLCubeRenderTarget===!0,ue=R.length>1;if(ue||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=x.version,a.memory.textures++),z){M.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(x.mipmaps&&x.mipmaps.length>0){M.__webglFramebuffer[pe]=[];for(let xe=0;xe<x.mipmaps.length;xe++)M.__webglFramebuffer[pe][xe]=n.createFramebuffer()}else M.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){M.__webglFramebuffer=[];for(let pe=0;pe<x.mipmaps.length;pe++)M.__webglFramebuffer[pe]=n.createFramebuffer()}else M.__webglFramebuffer=n.createFramebuffer();if(ue)for(let pe=0,xe=R.length;pe<xe;pe++){let He=i.get(R[pe]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),a.memory.textures++)}if(S.samples>0&&it(S)===!1){M.__webglMultisampledFramebuffer=n.createFramebuffer(),M.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,M.__webglMultisampledFramebuffer);for(let pe=0;pe<R.length;pe++){let xe=R[pe];M.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,M.__webglColorRenderbuffer[pe]);let He=r.convert(xe.format,xe.colorSpace),de=r.convert(xe.type),be=A(xe.internalFormat,He,de,xe.colorSpace,S.isXRRenderTarget===!0),ke=st(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,be,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,M.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(M.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(M.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),ye(n.TEXTURE_CUBE_MAP,x);for(let pe=0;pe<6;pe++)if(x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)he(M.__webglFramebuffer[pe][xe],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe);else he(M.__webglFramebuffer[pe],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let pe=0,xe=R.length;pe<xe;pe++){let He=R[pe],de=i.get(He);t.bindTexture(n.TEXTURE_2D,de.__webglTexture),ye(n.TEXTURE_2D,He),he(M.__webglFramebuffer,S,He,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),m(He)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(pe=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,H.__webglTexture),ye(pe,x),x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)he(M.__webglFramebuffer[xe],S,x,n.COLOR_ATTACHMENT0,pe,xe);else he(M.__webglFramebuffer,S,x,n.COLOR_ATTACHMENT0,pe,0);m(x)&&p(pe),t.unbindTexture()}S.depthBuffer&&me(S)}function qe(S){let x=S.textures;for(let M=0,H=x.length;M<H;M++){let R=x[M];if(m(R)){let z=T(S),ue=i.get(R).__webglTexture;t.bindTexture(z,ue),p(z),t.unbindTexture()}}}let lt=[],X=[];function Xt(S){if(S.samples>0){if(it(S)===!1){let x=S.textures,M=S.width,H=S.height,R=n.COLOR_BUFFER_BIT,z=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(S),pe=x.length>1;if(pe)for(let xe=0;xe<x.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let xe=0;xe<x.length;xe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(R|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(R|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[xe]);let He=i.get(x[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,He,0)}n.blitFramebuffer(0,0,M,H,0,0,M,H,R,n.NEAREST),l===!0&&(lt.length=0,X.length=0,lt.push(n.COLOR_ATTACHMENT0+xe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(lt.push(z),X.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,X)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let xe=0;xe<x.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ue.__webglColorRenderbuffer[xe]);let He=i.get(x[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let x=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function st(S){return Math.min(s.maxSamples,S.samples)}function it(S){let x=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ge(S){let x=a.render.frame;c.get(S)!==x&&(c.set(S,x),S.update())}function U(S,x){let M=S.colorSpace,H=S.format,R=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||M!==Er&&M!==ji&&(dt.getTransfer(M)===Mt?(H!==si||R!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",M)),x}function Q(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=$,this.setTexture2DArray=F,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=G,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=he,this.useMultisampledRTT=it}function v_(n,e){function t(i,s=ji){let r,a=dt.getTransfer(s);if(i===Ii)return n.UNSIGNED_BYTE;if(i===yh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hf)return n.BYTE;if(i===Gf)return n.SHORT;if(i===ua)return n.UNSIGNED_SHORT;if(i===vh)return n.INT;if(i===Ds)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===ba)return n.HALF_FLOAT;if(i===Xf)return n.ALPHA;if(i===qf)return n.RGB;if(i===si)return n.RGBA;if(i===Yf)return n.LUMINANCE;if(i===Zf)return n.LUMINANCE_ALPHA;if(i===lr)return n.DEPTH_COMPONENT;if(i===mr)return n.DEPTH_STENCIL;if(i===bh)return n.RED;if(i===Sh)return n.RED_INTEGER;if(i===Jf)return n.RG;if(i===wh)return n.RG_INTEGER;if(i===Th)return n.RGBA_INTEGER;if(i===xo||i===_o||i===vo||i===yo)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hc||i===uc||i===fc||i===dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pc||i===mc||i===gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pc||i===mc)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xc||i===_c||i===vc||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ec)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ac)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mo||i===Pc||i===Lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mo)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jf||i===Dc||i===Uc||i===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Jc=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ar=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},y_={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(h,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,_=.005;h.inputState.pinching&&u>f+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ar;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Dn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mi({vertexShader:M_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new In(new Do(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends es{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,_=null,y=new jc,m=t.getContextAttributes(),p=null,T=null,A=[],E=[],N=new Pe,I=null,L=new Rn;L.viewport=new kt;let w=new Rn;w.viewport=new kt;let g=[L,w],v=new Jc,b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let oe=A[te];return oe===void 0&&(oe=new la,A[te]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(te){let oe=A[te];return oe===void 0&&(oe=new la,A[te]=oe),oe.getGripSpace()},this.getHand=function(te){let oe=A[te];return oe===void 0&&(oe=new la,A[te]=oe),oe.getHandSpace()};function D(te){let oe=E.indexOf(te.inputSource);if(oe===-1)return;let he=A[oe];he!==void 0&&(he.update(te.inputSource,te.frame,h||a),he.dispatchEvent({type:te.type,data:te.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let te=0;te<A.length;te++){let oe=E[te];oe!==null&&(E[te]=null,A[te].disconnect(oe))}b=null,P=null,y.reset(),e.setRenderTarget(p),f=null,u=null,d=null,s=null,T=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Pi(f.framebufferWidth,f.framebufferHeight,{format:si,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,he=null,ee=null;m.depth&&(ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?mr:lr,he=m.stencil?pr:Ds);let Ae={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(Ae),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Pi(u.textureWidth,u.textureHeight,{format:si,type:Ii,depthTexture:new No(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function $(te){for(let oe=0;oe<te.removed.length;oe++){let he=te.removed[oe],ee=E.indexOf(he);ee>=0&&(E[ee]=null,A[ee].disconnect(he))}for(let oe=0;oe<te.added.length;oe++){let he=te.added[oe],ee=E.indexOf(he);if(ee===-1){for(let me=0;me<A.length;me++)if(me>=E.length){E.push(he),ee=me;break}else if(E[me]===null){E[me]=he,ee=me;break}if(ee===-1)break}let Ae=A[ee];Ae&&Ae.connect(he)}}let F=new W,j=new W;function q(te,oe,he){F.setFromMatrixPosition(oe.matrixWorld),j.setFromMatrixPosition(he.matrixWorld);let ee=F.distanceTo(j),Ae=oe.projectionMatrix.elements,me=he.projectionMatrix.elements,G=Ae[14]/(Ae[10]-1),Ce=Ae[14]/(Ae[10]+1),qe=(Ae[9]+1)/Ae[5],lt=(Ae[9]-1)/Ae[5],X=(Ae[8]-1)/Ae[0],Xt=(me[8]+1)/me[0],st=G*X,it=G*Xt,Ge=ee/(-X+Xt),U=Ge*-X;if(oe.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(U),te.translateZ(Ge),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Ae[10]===-1)te.projectionMatrix.copy(oe.projectionMatrix),te.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Q=G+Ge,S=Ce+Ge,x=st-U,M=it+(ee-U),H=qe*Ce/S*Q,R=lt*Ce/S*Q;te.projectionMatrix.makePerspective(x,M,H,R,Q,S),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function J(te,oe){oe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(oe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let oe=te.near,he=te.far;y.texture!==null&&(y.depthNear>0&&(oe=y.depthNear),y.depthFar>0&&(he=y.depthFar)),v.near=w.near=L.near=oe,v.far=w.far=L.far=he,(b!==v.near||P!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,P=v.far),L.layers.mask=te.layers.mask|2,w.layers.mask=te.layers.mask|4,v.layers.mask=L.layers.mask|w.layers.mask;let ee=te.parent,Ae=v.cameras;J(v,ee);for(let me=0;me<Ae.length;me++)J(Ae[me],ee);Ae.length===2?q(v,L,w):v.projectionMatrix.copy(L.projectionMatrix),se(te,v,ee)};function se(te,oe,he){he===null?te.matrix.copy(oe.matrixWorld):(te.matrix.copy(he.matrixWorld),te.matrix.invert(),te.matrix.multiply(oe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(oe.projectionMatrix),te.projectionMatrixInverse.copy(oe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=fa*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let O=null;function ye(te,oe){if(c=oe.getViewerPose(h||a),_=oe,c!==null){let he=c.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let ee=!1;he.length!==v.cameras.length&&(v.cameras.length=0,ee=!0);for(let me=0;me<he.length;me++){let G=he[me],Ce=null;if(f!==null)Ce=f.getViewport(G);else{let lt=d.getViewSubImage(u,G);Ce=lt.viewport,me===0&&(e.setRenderTargetTextures(T,lt.colorTexture,u.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(T))}let qe=g[me];qe===void 0&&(qe=new Rn,qe.layers.enable(me),qe.viewport=new kt,g[me]=qe),qe.matrix.fromArray(G.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(G.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),me===0&&(v.matrix.copy(qe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ee===!0&&v.cameras.push(qe)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let me=d.getDepthInformation(he[0]);me&&me.isValid&&me.texture&&y.init(e,me,s.renderState)}}for(let he=0;he<A.length;he++){let ee=E[he],Ae=A[he];ee!==null&&Ae!==void 0&&Ae.update(ee,oe,h||a)}O&&O(te,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),_=null}let Le=new nd;Le.setAnimationLoop(ye),this.setAnimationLoop=function(te){O=te},this.dispose=function(){}}},Es=new on,S_=new gt;function w_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,td(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,A,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,T,A):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),A=T.envMap,E=T.envMapRotation;A&&(m.envMap.value=A,Es.copy(E),Es.x*=-1,Es.y*=-1,Es.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(Es)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,A){let E=A.program;i.uniformBlockBinding(T,E)}function h(T,A){let E=s[T.id];E===void 0&&(_(T),E=c(T),s[T.id]=E,T.addEventListener("dispose",m));let N=A.program;i.updateUBOMapping(T,N);let I=e.render.frame;r[T.id]!==I&&(u(T),r[T.id]=I)}function c(T){let A=d();T.__bindingPointIndex=A;let E=n.createBuffer(),N=T.__size,I=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,N,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,E),E}function d(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let A=s[T.id],E=T.uniforms,N=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let I=0,L=E.length;I<L;I++){let w=Array.isArray(E[I])?E[I]:[E[I]];for(let g=0,v=w.length;g<v;g++){let b=w[g];if(f(b,I,g,N)===!0){let P=b.__offset,D=Array.isArray(b.value)?b.value:[b.value],k=0;for(let $=0;$<D.length;$++){let F=D[$],j=y(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+k,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,A,E,N){let I=T.value,L=A+"_"+E;if(N[L]===void 0)return typeof I=="number"||typeof I=="boolean"?N[L]=I:N[L]=I.clone(),!0;{let w=N[L];if(typeof I=="number"||typeof I=="boolean"){if(w!==I)return N[L]=I,!0}else if(w.equals(I)===!1)return w.copy(I),!0}return!1}function _(T){let A=T.uniforms,E=0,N=16;for(let L=0,w=A.length;L<w;L++){let g=Array.isArray(A[L])?A[L]:[A[L]];for(let v=0,b=g.length;v<b;v++){let P=g[v],D=Array.isArray(P.value)?P.value:[P.value];for(let k=0,$=D.length;k<$;k++){let F=D[k],j=y(F),q=E%N,J=q%j.boundary,se=q+J;E+=J,se!==0&&N-se<j.storage&&(E+=N-se),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=E,E+=j.storage}}}let I=E%N;return I>0&&(E+=N-I),T.__size=E,T.__cache={},this}function y(T){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function m(T){let A=T.target;A.removeEventListener("dispose",m);let E=a.indexOf(A.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}var xr=class{constructor(e={}){let{canvas:t=Rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let _=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,T=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vn,this.toneMapping=Ki,this.toneMappingExposure=1;let E=this,N=!1,I=0,L=0,w=null,g=-1,v=null,b=new kt,P=new kt,D=null,k=new je(0),$=0,F=t.width,j=t.height,q=1,J=null,se=null,O=new kt(0,0,F,j),ye=new kt(0,0,F,j),Le=!1,te=new pa,oe=!1,he=!1,ee=new gt,Ae=new gt,me=new W,G=new kt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function lt(){return w===null?q:1}let X=i;function Xt(C,Y){return t.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Me,!1),X===null){let Y="webgl2";if(X=Xt(Y,C),X===null)throw Xt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let st,it,Ge,U,Q,S,x,M,H,R,z,ue,pe,xe,He,de,be,ke,Fe,Ee,$e,Ke,fe,B;function re(){st=new V1(X),st.init(),Ke=new v_(X,st),it=new N1(X,st,e,Ke),Ge=new g_(X,st),it.reverseDepthBuffer&&u&&Ge.buffers.depth.setReversed(!0),U=new W1(X),Q=new i_,S=new __(X,st,Ge,Q,it,Ke,U),x=new O1(E),M=new z1(E),H=new $p(X),fe=new D1(X,H),R=new H1(X,H,U,fe),z=new q1(X,R,H,U),Fe=new X1(X,it,S),de=new F1(Q),ue=new n_(E,x,M,st,it,fe,de),pe=new w_(E,Q),xe=new r_,He=new u_(st),ke=new L1(E,x,M,Ge,z,f,l),be=new p_(E,z,it),B=new T_(X,U,it,Ge),Ee=new U1(X,st,U),$e=new G1(X,st,U),U.programs=ue.programs,E.capabilities=it,E.extensions=st,E.properties=Q,E.renderLists=xe,E.shadowMap=be,E.state=Ge,E.info=U}re();let K=new $c(E,X);this.xr=K,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let C=st.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=st.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(F,j,!1))},this.getSize=function(C){return C.set(F,j)},this.setSize=function(C,Y,ne=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,j=Y,t.width=Math.floor(C*q),t.height=Math.floor(Y*q),ne===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(F*q,j*q).floor()},this.setDrawingBufferSize=function(C,Y,ne){F=C,j=Y,q=ne,t.width=Math.floor(C*ne),t.height=Math.floor(Y*ne),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(O)},this.setViewport=function(C,Y,ne,ie){C.isVector4?O.set(C.x,C.y,C.z,C.w):O.set(C,Y,ne,ie),Ge.viewport(b.copy(O).multiplyScalar(q).round())},this.getScissor=function(C){return C.copy(ye)},this.setScissor=function(C,Y,ne,ie){C.isVector4?ye.set(C.x,C.y,C.z,C.w):ye.set(C,Y,ne,ie),Ge.scissor(P.copy(ye).multiplyScalar(q).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(C){Ge.setScissorTest(Le=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){se=C},this.getClearColor=function(C){return C.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(C=!0,Y=!0,ne=!0){let ie=0;if(C){let Z=!1;if(w!==null){let _e=w.texture.format;Z=_e===Th||_e===wh||_e===Sh}if(Z){let _e=w.texture.type,Re=_e===Ii||_e===Ds||_e===ua||_e===pr||_e===yh||_e===Mh,De=ke.getClearColor(),Ue=ke.getClearAlpha(),Je=De.r,Qe=De.g,Ne=De.b;Re?(_[0]=Je,_[1]=Qe,_[2]=Ne,_[3]=Ue,X.clearBufferuiv(X.COLOR,0,_)):(y[0]=Je,y[1]=Qe,y[2]=Ne,y[3]=Ue,X.clearBufferiv(X.COLOR,0,y))}else ie|=X.COLOR_BUFFER_BIT}Y&&(ie|=X.DEPTH_BUFFER_BIT),ne&&(ie|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),xe.dispose(),He.dispose(),Q.dispose(),x.dispose(),M.dispose(),z.dispose(),fe.dispose(),B.dispose(),ue.dispose(),K.dispose(),K.removeEventListener("sessionstart",bu),K.removeEventListener("sessionend",Su),ys.stop()};function ce(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let C=U.autoReset,Y=be.enabled,ne=be.autoUpdate,ie=be.needsUpdate,Z=be.type;re(),U.autoReset=C,be.enabled=Y,be.autoUpdate=ne,be.needsUpdate=ie,be.type=Z}function Me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ye(C){let Y=C.target;Y.removeEventListener("dispose",Ye),Ct(Y)}function Ct(C){sn(C),Q.remove(C)}function sn(C){let Y=Q.get(C).programs;Y!==void 0&&(Y.forEach(function(ne){ue.releaseProgram(ne)}),C.isShaderMaterial&&ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ne,ie,Z,_e){Y===null&&(Y=Ce);let Re=Z.isMesh&&Z.matrixWorld.determinant()<0,De=w0(C,Y,ne,ie,Z);Ge.setMaterial(ie,Re);let Ue=ne.index,Je=1;if(ie.wireframe===!0){if(Ue=R.getWireframeAttribute(ne),Ue===void 0)return;Je=2}let Qe=ne.drawRange,Ne=ne.attributes.position,mt=Qe.start*Je,Rt=(Qe.start+Qe.count)*Je;_e!==null&&(mt=Math.max(mt,_e.start*Je),Rt=Math.min(Rt,(_e.start+_e.count)*Je)),Ue!==null?(mt=Math.max(mt,0),Rt=Math.min(Rt,Ue.count)):Ne!=null&&(mt=Math.max(mt,0),Rt=Math.min(Rt,Ne.count));let Lt=Rt-mt;if(Lt<0||Lt===1/0)return;fe.setup(Z,ie,De,ne,Ue);let gn,xt=Ee;if(Ue!==null&&(gn=H.get(Ue),xt=$e,xt.setIndex(gn)),Z.isMesh)ie.wireframe===!0?(Ge.setLineWidth(ie.wireframeLinewidth*lt()),xt.setMode(X.LINES)):xt.setMode(X.TRIANGLES);else if(Z.isLine){let Oe=ie.linewidth;Oe===void 0&&(Oe=1),Ge.setLineWidth(Oe*lt()),Z.isLineSegments?xt.setMode(X.LINES):Z.isLineLoop?xt.setMode(X.LINE_LOOP):xt.setMode(X.LINE_STRIP)}else Z.isPoints?xt.setMode(X.POINTS):Z.isSprite&&xt.setMode(X.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)xt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))xt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Oe=Z._multiDrawStarts,Mi=Z._multiDrawCounts,_t=Z._multiDrawCount,Qn=Ue?H.get(Ue).bytesPerElement:1,Hs=Q.get(ie).currentProgram.getUniforms();for(let En=0;En<_t;En++)Hs.setValue(X,"_gl_DrawID",En),xt.render(Oe[En]/Qn,Mi[En])}else if(Z.isInstancedMesh)xt.renderInstances(mt,Lt,Z.count);else if(ne.isInstancedBufferGeometry){let Oe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Mi=Math.min(ne.instanceCount,Oe);xt.renderInstances(mt,Lt,Mi)}else xt.render(mt,Lt)};function vt(C,Y,ne){C.transparent===!0&&C.side===Hn&&C.forceSinglePass===!1?(C.side=xn,C.needsUpdate=!0,Xa(C,Y,ne),C.side=Qi,C.needsUpdate=!0,Xa(C,Y,ne),C.side=Hn):Xa(C,Y,ne)}this.compile=function(C,Y,ne=null){ne===null&&(ne=C),p=He.get(ne),p.init(Y),A.push(p),ne.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),C!==ne&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let ie=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _e=Z.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let De=_e[Re];vt(De,ne,Z),ie.add(De)}else vt(_e,ne,Z),ie.add(_e)}),A.pop(),p=null,ie},this.compileAsync=function(C,Y,ne=null){let ie=this.compile(C,Y,ne);return new Promise(Z=>{function _e(){if(ie.forEach(function(Re){Q.get(Re).currentProgram.isReady()&&ie.delete(Re)}),ie.size===0){Z(C);return}setTimeout(_e,10)}st.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Kn=null;function yi(C){Kn&&Kn(C)}function bu(){ys.stop()}function Su(){ys.start()}let ys=new nd;ys.setAnimationLoop(yi),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(C){Kn=C,K.setAnimationLoop(C),C===null?ys.stop():ys.start()},K.addEventListener("sessionstart",bu),K.addEventListener("sessionend",Su),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(Y),Y=K.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,Y,w),p=He.get(C,A.length),p.init(Y),A.push(p),Ae.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),te.setFromProjectionMatrix(Ae),he=this.localClippingEnabled,oe=de.init(this.clippingPlanes,he),m=xe.get(C,T.length),m.init(),T.push(m),K.enabled===!0&&K.isPresenting===!0){let _e=E.xr.getDepthSensingMesh();_e!==null&&_l(_e,Y,-1/0,E.sortObjects)}_l(C,Y,0,E.sortObjects),m.finish(),E.sortObjects===!0&&m.sort(J,se),qe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,qe&&ke.addToRenderList(m,C),this.info.render.frame++,oe===!0&&de.beginShadows();let ne=p.state.shadowsArray;be.render(ne,C,Y),oe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let _e=Y.cameras;if(Z.length>0)for(let Re=0,De=_e.length;Re<De;Re++){let Ue=_e[Re];Tu(ie,Z,C,Ue)}qe&&ke.render(C);for(let Re=0,De=_e.length;Re<De;Re++){let Ue=_e[Re];wu(m,C,Ue,Ue.viewport)}}else Z.length>0&&Tu(ie,Z,C,Y),qe&&ke.render(C),wu(m,C,Y);w!==null&&(S.updateMultisampleRenderTarget(w),S.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(E,C,Y),fe.resetDefaultState(),g=-1,v=null,A.pop(),A.length>0?(p=A[A.length-1],oe===!0&&de.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function _l(C,Y,ne,ie){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){ie&&G.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ae);let Re=z.update(C),De=C.material;De.visible&&m.push(C,Re,De,ne,G.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){let Re=z.update(C),De=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),G.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),G.copy(Re.boundingSphere.center)),G.applyMatrix4(C.matrixWorld).applyMatrix4(Ae)),Array.isArray(De)){let Ue=Re.groups;for(let Je=0,Qe=Ue.length;Je<Qe;Je++){let Ne=Ue[Je],mt=De[Ne.materialIndex];mt&&mt.visible&&m.push(C,Re,mt,ne,G.z,Ne)}}else De.visible&&m.push(C,Re,De,ne,G.z,null)}}let _e=C.children;for(let Re=0,De=_e.length;Re<De;Re++)_l(_e[Re],Y,ne,ie)}function wu(C,Y,ne,ie){let Z=C.opaque,_e=C.transmissive,Re=C.transparent;p.setupLightsView(ne),oe===!0&&de.setGlobalState(E.clippingPlanes,ne),ie&&Ge.viewport(b.copy(ie)),Z.length>0&&Wa(Z,Y,ne),_e.length>0&&Wa(_e,Y,ne),Re.length>0&&Wa(Re,Y,ne),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function Tu(C,Y,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new Pi(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?ba:Ii,minFilter:Ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let _e=p.state.transmissionRenderTarget[ie.id],Re=ie.viewport||b;_e.setSize(Re.z,Re.w);let De=E.getRenderTarget();E.setRenderTarget(_e),E.getClearColor(k),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear(),qe&&ke.render(ne);let Ue=E.toneMapping;E.toneMapping=Ki;let Je=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),oe===!0&&de.setGlobalState(E.clippingPlanes,ie),Wa(C,ne,ie),S.updateMultisampleRenderTarget(_e),S.updateRenderTargetMipmap(_e),st.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ne=0,mt=Y.length;Ne<mt;Ne++){let Rt=Y[Ne],Lt=Rt.object,gn=Rt.geometry,xt=Rt.material,Oe=Rt.group;if(xt.side===Hn&&Lt.layers.test(ie.layers)){let Mi=xt.side;xt.side=xn,xt.needsUpdate=!0,Eu(Lt,ne,ie,gn,xt,Oe),xt.side=Mi,xt.needsUpdate=!0,Qe=!0}}Qe===!0&&(S.updateMultisampleRenderTarget(_e),S.updateRenderTargetMipmap(_e))}E.setRenderTarget(De),E.setClearColor(k,$),Je!==void 0&&(ie.viewport=Je),E.toneMapping=Ue}function Wa(C,Y,ne){let ie=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,_e=C.length;Z<_e;Z++){let Re=C[Z],De=Re.object,Ue=Re.geometry,Je=ie===null?Re.material:ie,Qe=Re.group;De.layers.test(ne.layers)&&Eu(De,Y,ne,Ue,Je,Qe)}}function Eu(C,Y,ne,ie,Z,_e){C.onBeforeRender(E,Y,ne,ie,Z,_e),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(E,Y,ne,ie,C,_e),Z.transparent===!0&&Z.side===Hn&&Z.forceSinglePass===!1?(Z.side=xn,Z.needsUpdate=!0,E.renderBufferDirect(ne,Y,ie,Z,C,_e),Z.side=Qi,Z.needsUpdate=!0,E.renderBufferDirect(ne,Y,ie,Z,C,_e),Z.side=Hn):E.renderBufferDirect(ne,Y,ie,Z,C,_e),C.onAfterRender(E,Y,ne,ie,Z,_e)}function Xa(C,Y,ne){Y.isScene!==!0&&(Y=Ce);let ie=Q.get(C),Z=p.state.lights,_e=p.state.shadowsArray,Re=Z.state.version,De=ue.getParameters(C,Z.state,_e,Y,ne),Ue=ue.getProgramCacheKey(De),Je=ie.programs;ie.environment=C.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(C.isMeshStandardMaterial?M:x).get(C.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Je===void 0&&(C.addEventListener("dispose",Ye),Je=new Map,ie.programs=Je);let Qe=Je.get(Ue);if(Qe!==void 0){if(ie.currentProgram===Qe&&ie.lightsStateVersion===Re)return Cu(C,De),Qe}else De.uniforms=ue.getUniforms(C),C.onBeforeCompile(De,E),Qe=ue.acquireProgram(De,Ue),Je.set(Ue,Qe),ie.uniforms=De.uniforms;let Ne=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ne.clippingPlanes=de.uniform),Cu(C,De),ie.needsLights=E0(C),ie.lightsStateVersion=Re,ie.needsLights&&(Ne.ambientLightColor.value=Z.state.ambient,Ne.lightProbe.value=Z.state.probe,Ne.directionalLights.value=Z.state.directional,Ne.directionalLightShadows.value=Z.state.directionalShadow,Ne.spotLights.value=Z.state.spot,Ne.spotLightShadows.value=Z.state.spotShadow,Ne.rectAreaLights.value=Z.state.rectArea,Ne.ltc_1.value=Z.state.rectAreaLTC1,Ne.ltc_2.value=Z.state.rectAreaLTC2,Ne.pointLights.value=Z.state.point,Ne.pointLightShadows.value=Z.state.pointShadow,Ne.hemisphereLights.value=Z.state.hemi,Ne.directionalShadowMap.value=Z.state.directionalShadowMap,Ne.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ne.spotShadowMap.value=Z.state.spotShadowMap,Ne.spotLightMatrix.value=Z.state.spotLightMatrix,Ne.spotLightMap.value=Z.state.spotLightMap,Ne.pointShadowMap.value=Z.state.pointShadowMap,Ne.pointShadowMatrix.value=Z.state.pointShadowMatrix),ie.currentProgram=Qe,ie.uniformsList=null,Qe}function Au(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=hr.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Cu(C,Y){let ne=Q.get(C);ne.outputColorSpace=Y.outputColorSpace,ne.batching=Y.batching,ne.batchingColor=Y.batchingColor,ne.instancing=Y.instancing,ne.instancingColor=Y.instancingColor,ne.instancingMorph=Y.instancingMorph,ne.skinning=Y.skinning,ne.morphTargets=Y.morphTargets,ne.morphNormals=Y.morphNormals,ne.morphColors=Y.morphColors,ne.morphTargetsCount=Y.morphTargetsCount,ne.numClippingPlanes=Y.numClippingPlanes,ne.numIntersection=Y.numClipIntersection,ne.vertexAlphas=Y.vertexAlphas,ne.vertexTangents=Y.vertexTangents,ne.toneMapping=Y.toneMapping}function w0(C,Y,ne,ie,Z){Y.isScene!==!0&&(Y=Ce),S.resetTextureUnits();let _e=Y.fog,Re=ie.isMeshStandardMaterial?Y.environment:null,De=w===null?E.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Er,Ue=(ie.isMeshStandardMaterial?M:x).get(ie.envMap||Re),Je=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Qe=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ne=!!ne.morphAttributes.position,mt=!!ne.morphAttributes.normal,Rt=!!ne.morphAttributes.color,Lt=Ki;ie.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Lt=E.toneMapping);let gn=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,xt=gn!==void 0?gn.length:0,Oe=Q.get(ie),Mi=p.state.lights;if(oe===!0&&(he===!0||C!==v)){let kn=C===v&&ie.id===g;de.setState(ie,C,kn)}let _t=!1;ie.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Mi.state.version||Oe.outputColorSpace!==De||Z.isBatchedMesh&&Oe.batching===!1||!Z.isBatchedMesh&&Oe.batching===!0||Z.isBatchedMesh&&Oe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Oe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Oe.instancing===!1||!Z.isInstancedMesh&&Oe.instancing===!0||Z.isSkinnedMesh&&Oe.skinning===!1||!Z.isSkinnedMesh&&Oe.skinning===!0||Z.isInstancedMesh&&Oe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Oe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Oe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Oe.instancingMorph===!1&&Z.morphTexture!==null||Oe.envMap!==Ue||ie.fog===!0&&Oe.fog!==_e||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==de.numPlanes||Oe.numIntersection!==de.numIntersection)||Oe.vertexAlphas!==Je||Oe.vertexTangents!==Qe||Oe.morphTargets!==Ne||Oe.morphNormals!==mt||Oe.morphColors!==Rt||Oe.toneMapping!==Lt||Oe.morphTargetsCount!==xt)&&(_t=!0):(_t=!0,Oe.__version=ie.version);let Qn=Oe.currentProgram;_t===!0&&(Qn=Xa(ie,Y,Z));let Hs=!1,En=!1,jr=!1,Dt=Qn.getUniforms(),ui=Oe.uniforms;if(Ge.useProgram(Qn.program)&&(Hs=!0,En=!0,jr=!0),ie.id!==g&&(g=ie.id,En=!0),Hs||v!==C){Ge.buffers.depth.getReversed()?(ee.copy(C.projectionMatrix),Pp(ee),Lp(ee),Dt.setValue(X,"projectionMatrix",ee)):Dt.setValue(X,"projectionMatrix",C.projectionMatrix),Dt.setValue(X,"viewMatrix",C.matrixWorldInverse);let Hi=Dt.map.cameraPosition;Hi!==void 0&&Hi.setValue(X,me.setFromMatrixPosition(C.matrixWorld)),it.logarithmicDepthBuffer&&Dt.setValue(X,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Dt.setValue(X,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,En=!0,jr=!0)}if(Z.isSkinnedMesh){Dt.setOptional(X,Z,"bindMatrix"),Dt.setOptional(X,Z,"bindMatrixInverse");let kn=Z.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Dt.setValue(X,"boneTexture",kn.boneTexture,S))}Z.isBatchedMesh&&(Dt.setOptional(X,Z,"batchingTexture"),Dt.setValue(X,"batchingTexture",Z._matricesTexture,S),Dt.setOptional(X,Z,"batchingIdTexture"),Dt.setValue(X,"batchingIdTexture",Z._indirectTexture,S),Dt.setOptional(X,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Dt.setValue(X,"batchingColorTexture",Z._colorsTexture,S));let $r=ne.morphAttributes;if(($r.position!==void 0||$r.normal!==void 0||$r.color!==void 0)&&Fe.update(Z,ne,Qn),(En||Oe.receiveShadow!==Z.receiveShadow)&&(Oe.receiveShadow=Z.receiveShadow,Dt.setValue(X,"receiveShadow",Z.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(ui.envMap.value=Ue,ui.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&Y.environment!==null&&(ui.envMapIntensity.value=Y.environmentIntensity),En&&(Dt.setValue(X,"toneMappingExposure",E.toneMappingExposure),Oe.needsLights&&T0(ui,jr),_e&&ie.fog===!0&&pe.refreshFogUniforms(ui,_e),pe.refreshMaterialUniforms(ui,ie,q,j,p.state.transmissionRenderTarget[C.id]),hr.upload(X,Au(Oe),ui,S)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(hr.upload(X,Au(Oe),ui,S),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Dt.setValue(X,"center",Z.center),Dt.setValue(X,"modelViewMatrix",Z.modelViewMatrix),Dt.setValue(X,"normalMatrix",Z.normalMatrix),Dt.setValue(X,"modelMatrix",Z.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let kn=ie.uniformsGroups;for(let Hi=0,Gi=kn.length;Hi<Gi;Hi++){let Ru=kn[Hi];B.update(Ru,Qn),B.bind(Ru,Qn)}}return Qn}function T0(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function E0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,Y,ne){Q.get(C.texture).__webglTexture=Y,Q.get(C.depthTexture).__webglTexture=ne;let ie=Q.get(C);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=ne===void 0,ie.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){let ne=Q.get(C);ne.__webglFramebuffer=Y,ne.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,ne=0){w=C,I=Y,L=ne;let ie=!0,Z=null,_e=!1,Re=!1;if(C){let Ue=Q.get(C);if(Ue.__useDefaultFramebuffer!==void 0)Ge.bindFramebuffer(X.FRAMEBUFFER,null),ie=!1;else if(Ue.__webglFramebuffer===void 0)S.setupRenderTarget(C);else if(Ue.__hasExternalTextures)S.rebindTextures(C,Q.get(C.texture).__webglTexture,Q.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ne=C.depthTexture;if(Ue.__boundDepthTexture!==Ne){if(Ne!==null&&Q.has(Ne)&&(C.width!==Ne.image.width||C.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(C)}}let Je=C.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Re=!0);let Qe=Q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[Y])?Z=Qe[Y][ne]:Z=Qe[Y],_e=!0):C.samples>0&&S.useMultisampledRTT(C)===!1?Z=Q.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?Z=Qe[ne]:Z=Qe,b.copy(C.viewport),P.copy(C.scissor),D=C.scissorTest}else b.copy(O).multiplyScalar(q).floor(),P.copy(ye).multiplyScalar(q).floor(),D=Le;if(Ge.bindFramebuffer(X.FRAMEBUFFER,Z)&&ie&&Ge.drawBuffers(C,Z),Ge.viewport(b),Ge.scissor(P),Ge.setScissorTest(D),_e){let Ue=Q.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ue.__webglTexture,ne)}else if(Re){let Ue=Q.get(C.texture),Je=Y||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ue.__webglTexture,ne||0,Je)}g=-1},this.readRenderTargetPixels=function(C,Y,ne,ie,Z,_e,Re){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){Ge.bindFramebuffer(X.FRAMEBUFFER,De);try{let Ue=C.texture,Je=Ue.format,Qe=Ue.type;if(!it.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ie&&ne>=0&&ne<=C.height-Z&&X.readPixels(Y,ne,ie,Z,Ke.convert(Je),Ke.convert(Qe),_e)}finally{let Ue=w!==null?Q.get(w).__webglFramebuffer:null;Ge.bindFramebuffer(X.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ne,ie,Z,_e,Re){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){let Ue=C.texture,Je=Ue.format,Qe=Ue.type;if(!it.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-ie&&ne>=0&&ne<=C.height-Z){Ge.bindFramebuffer(X.FRAMEBUFFER,De);let Ne=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ne),X.bufferData(X.PIXEL_PACK_BUFFER,_e.byteLength,X.STREAM_READ),X.readPixels(Y,ne,ie,Z,Ke.convert(Je),Ke.convert(Qe),0);let mt=w!==null?Q.get(w).__webglFramebuffer:null;Ge.bindFramebuffer(X.FRAMEBUFFER,mt);let Rt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Ip(X,Rt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ne),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,_e),X.deleteBuffer(Ne),X.deleteSync(Rt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,ne=0){C.isTexture!==!0&&(sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);let ie=Math.pow(2,-ne),Z=Math.floor(C.image.width*ie),_e=Math.floor(C.image.height*ie),Re=Y!==null?Y.x:0,De=Y!==null?Y.y:0;S.setTexture2D(C,0),X.copyTexSubImage2D(X.TEXTURE_2D,ne,0,0,Re,De,Z,_e),Ge.unbindTexture()},this.copyTextureToTexture=function(C,Y,ne=null,ie=null,Z=0){C.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,C=arguments[1],Y=arguments[2],Z=arguments[3]||0,ne=null);let _e,Re,De,Ue,Je,Qe,Ne,mt,Rt,Lt=C.isCompressedTexture?C.mipmaps[Z]:C.image;ne!==null?(_e=ne.max.x-ne.min.x,Re=ne.max.y-ne.min.y,De=ne.isBox3?ne.max.z-ne.min.z:1,Ue=ne.min.x,Je=ne.min.y,Qe=ne.isBox3?ne.min.z:0):(_e=Lt.width,Re=Lt.height,De=Lt.depth||1,Ue=0,Je=0,Qe=0),ie!==null?(Ne=ie.x,mt=ie.y,Rt=ie.z):(Ne=0,mt=0,Rt=0);let gn=Ke.convert(Y.format),xt=Ke.convert(Y.type),Oe;Y.isData3DTexture?(S.setTexture3D(Y,0),Oe=X.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(S.setTexture2DArray(Y,0),Oe=X.TEXTURE_2D_ARRAY):(S.setTexture2D(Y,0),Oe=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Y.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Y.unpackAlignment);let Mi=X.getParameter(X.UNPACK_ROW_LENGTH),_t=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Qn=X.getParameter(X.UNPACK_SKIP_PIXELS),Hs=X.getParameter(X.UNPACK_SKIP_ROWS),En=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Lt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Lt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ue),X.pixelStorei(X.UNPACK_SKIP_ROWS,Je),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Qe);let jr=C.isDataArrayTexture||C.isData3DTexture,Dt=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ui=Q.get(C),$r=Q.get(Y),kn=Q.get(ui.__renderTarget),Hi=Q.get($r.__renderTarget);Ge.bindFramebuffer(X.READ_FRAMEBUFFER,kn.__webglFramebuffer),Ge.bindFramebuffer(X.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Gi=0;Gi<De;Gi++)jr&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Q.get(C).__webglTexture,Z,Qe+Gi),C.isDepthTexture?(Dt&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Q.get(Y).__webglTexture,Z,Rt+Gi),X.blitFramebuffer(Ue,Je,_e,Re,Ne,mt,_e,Re,X.DEPTH_BUFFER_BIT,X.NEAREST)):Dt?X.copyTexSubImage3D(Oe,Z,Ne,mt,Rt+Gi,Ue,Je,_e,Re):X.copyTexSubImage2D(Oe,Z,Ne,mt,Rt+Gi,Ue,Je,_e,Re);Ge.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Dt?C.isDataTexture||C.isData3DTexture?X.texSubImage3D(Oe,Z,Ne,mt,Rt,_e,Re,De,gn,xt,Lt.data):Y.isCompressedArrayTexture?X.compressedTexSubImage3D(Oe,Z,Ne,mt,Rt,_e,Re,De,gn,Lt.data):X.texSubImage3D(Oe,Z,Ne,mt,Rt,_e,Re,De,gn,xt,Lt):C.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Z,Ne,mt,_e,Re,gn,xt,Lt.data):C.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Z,Ne,mt,Lt.width,Lt.height,gn,Lt.data):X.texSubImage2D(X.TEXTURE_2D,Z,Ne,mt,_e,Re,gn,xt,Lt);X.pixelStorei(X.UNPACK_ROW_LENGTH,Mi),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,_t),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Qn),X.pixelStorei(X.UNPACK_SKIP_ROWS,Hs),X.pixelStorei(X.UNPACK_SKIP_IMAGES,En),Z===0&&Y.generateMipmaps&&X.generateMipmap(Oe),Ge.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,ne=null,ie=null,Z=0){return C.isTexture!==!0&&(sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,ie=arguments[1]||null,C=arguments[2],Y=arguments[3],Z=arguments[4]||0),sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,ne,ie,Z)},this.initRenderTarget=function(C){Q.get(C).__webglFramebuffer===void 0&&S.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?S.setTextureCube(C,0):C.isData3DTexture?S.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?S.setTexture2DArray(C,0):S.setTexture2D(C,0),Ge.unbindTexture()},this.resetState=function(){I=0,L=0,w=null,Ge.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var _r=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Kc=class extends Dn{constructor(e=null,t=1,i=1,s,r,a,o,l,h=Pn,c=Pn,d,u){super(null,a,o,l,h,c,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class extends Ln{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new gt,Lf=new gt,po=[],Df=new Li,E_=new gt,na=new In,ia=new Us,vr=class extends In{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,E_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ir),Df.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(Df)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ir),ia.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Lf.multiplyMatrices(i,ir),na.matrixWorld=Lf,na.raycast(e,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,t.push(l)}po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kc(new Float32Array(s*this.count),s,this.count,bh,pi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let c=i[s],u=i[s+1]-c,f=(a-c)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new W,s=[],r=[],a=[],o=new W,l=new gt;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new W)}r[0]=new W,a[0]=new W;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Kt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ga=class extends Gn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*d+this.aX,h=u*d+f*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qc=class extends ga{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,d){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+d)+(l-o)/d;u*=c,f*=c,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var mo=new W,Yl=new Ih,Zl=new Ih,Jl=new Ih,xa=class extends Gn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),h=mo);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=mo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(c),f);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Yl.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,_,y,m),Zl.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,_,y,m),Jl.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,_,y,m)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),Zl.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),Jl.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return i.set(Yl.calc(l),Zl.calc(l),Jl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function A_(n,e){let t=1-n;return t*t*e}function C_(n,e){return 2*(1-n)*n*e}function R_(n,e){return n*n*e}function ca(n,e,t,i){return A_(n,e)+C_(n,t)+R_(n,i)}function I_(n,e){let t=1-n;return t*t*t*e}function P_(n,e){let t=1-n;return 3*t*t*n*e}function L_(n,e){return 3*(1-n)*n*n*e}function D_(n,e){return n*n*n*e}function ha(n,e,t,i,s){return I_(n,e)+P_(n,t)+L_(n,i)+D_(n,s)}var Fo=class extends Gn{constructor(e=new Pe,t=new Pe,i=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ha(e,s.x,r.x,a.x,o.x),ha(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eh=class extends Gn{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ha(e,s.x,r.x,a.x,o.x),ha(e,s.y,r.y,a.y,o.y),ha(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends Gn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},th=class extends Gn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends Gn{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ca(e,s.x,r.x,a.x),ca(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nh=class extends Gn{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ca(e,s.x,r.x,a.x),ca(e,s.y,r.y,a.y),ca(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Uf(o,l.x,h.x,c.x,d.x),Uf(o,l.y,h.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},Nf=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:xa,CubicBezierCurve:Fo,CubicBezierCurve3:eh,EllipseCurve:ga,LineCurve:Oo,LineCurve3:th,QuadraticBezierCurve:Bo,QuadraticBezierCurve3:nh,SplineCurve:ko}),ih=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Nf[s.type]().fromJSON(s))}return this}},sh=class extends ih{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Oo(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Bo(this.currentPoint.clone(),new Pe(e,t),new Pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Fo(this.currentPoint.clone(),new Pe(e,t),new Pe(i,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ko(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let h=new ga(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rh=class n extends Nn{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Kt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/t,d=new W,u=new Pe,f=new W,_=new W,y=new W,m=0,p=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:m=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(_)}for(let T=0;T<=t;T++){let A=i+T*c*s,E=Math.sin(A),N=Math.cos(A);for(let I=0;I<=e.length-1;I++){d.x=e[I].x*E,d.y=e[I].y,d.z=e[I].x*N,a.push(d.x,d.y,d.z),u.x=T/t,u.y=I/(e.length-1),o.push(u.x,u.y);let L=l[3*I+0]*E,w=l[3*I+1],g=l[3*I+0]*N;h.push(L,w,g)}}for(let T=0;T<t;T++)for(let A=0;A<e.length-1;A++){let E=A+T*e.length,N=E,I=E+e.length,L=E+e.length+1,w=E+1;r.push(N,I,w),r.push(L,w,I)}this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},yr=class n extends rh{constructor(e=1,t=1,i=4,s=8){let r=new sh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var Mr=class n extends Nn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],u=[],f=[],_=0,y=[],m=i/2,p=0;T(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(f,2));function T(){let E=new W,N=new W,I=0,L=(t-e)/i;for(let w=0;w<=r;w++){let g=[],v=w/r,b=v*(t-e)+e;for(let P=0;P<=s;P++){let D=P/s,k=D*l+o,$=Math.sin(k),F=Math.cos(k);N.x=b*$,N.y=-v*i+m,N.z=b*F,d.push(N.x,N.y,N.z),E.set($,L,F).normalize(),u.push(E.x,E.y,E.z),f.push(D,1-v),g.push(_++)}y.push(g)}for(let w=0;w<s;w++)for(let g=0;g<r;g++){let v=y[g][w],b=y[g+1][w],P=y[g+1][w+1],D=y[g][w+1];(e>0||g!==0)&&(c.push(v,b,D),I+=3),(t>0||g!==r-1)&&(c.push(b,P,D),I+=3)}h.addGroup(p,I,0),p+=I}function A(E){let N=_,I=new Pe,L=new W,w=0,g=E===!0?e:t,v=E===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),_++;let b=_;for(let P=0;P<=s;P++){let k=P/s*l+o,$=Math.cos(k),F=Math.sin(k);L.x=g*F,L.y=m*v,L.z=g*$,d.push(L.x,L.y,L.z),u.push(0,v,0),I.x=$*.5+.5,I.y=F*.5*v+.5,f.push(I.x,I.y),_++}for(let P=0;P<s;P++){let D=N+P,k=b+P;E===!0?c.push(k,k+1,D):c.push(k+1,k,D),w+=3}h.addGroup(p,w,E===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_a=class n extends Mr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zo=class n extends Nn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),c(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let A=new W,E=new W,N=new W;for(let I=0;I<t.length;I+=3)f(t[I+0],A),f(t[I+1],E),f(t[I+2],N),l(A,E,N,T)}function l(T,A,E,N){let I=N+1,L=[];for(let w=0;w<=I;w++){L[w]=[];let g=T.clone().lerp(E,w/I),v=A.clone().lerp(E,w/I),b=I-w;for(let P=0;P<=b;P++)P===0&&w===I?L[w][P]=g:L[w][P]=g.clone().lerp(v,P/b)}for(let w=0;w<I;w++)for(let g=0;g<2*(I-w)-1;g++){let v=Math.floor(g/2);g%2===0?(u(L[w][v+1]),u(L[w+1][v]),u(L[w][v])):(u(L[w][v+1]),u(L[w+1][v+1]),u(L[w+1][v]))}}function h(T){let A=new W;for(let E=0;E<r.length;E+=3)A.x=r[E+0],A.y=r[E+1],A.z=r[E+2],A.normalize().multiplyScalar(T),r[E+0]=A.x,r[E+1]=A.y,r[E+2]=A.z}function c(){let T=new W;for(let A=0;A<r.length;A+=3){T.x=r[A+0],T.y=r[A+1],T.z=r[A+2];let E=m(T)/2/Math.PI+.5,N=p(T)/Math.PI+.5;a.push(E,1-N)}_(),d()}function d(){for(let T=0;T<a.length;T+=6){let A=a[T+0],E=a[T+2],N=a[T+4],I=Math.max(A,E,N),L=Math.min(A,E,N);I>.9&&L<.1&&(A<.2&&(a[T+0]+=1),E<.2&&(a[T+2]+=1),N<.2&&(a[T+4]+=1))}}function u(T){r.push(T.x,T.y,T.z)}function f(T,A){let E=T*3;A.x=e[E+0],A.y=e[E+1],A.z=e[E+2]}function _(){let T=new W,A=new W,E=new W,N=new W,I=new Pe,L=new Pe,w=new Pe;for(let g=0,v=0;g<r.length;g+=9,v+=6){T.set(r[g+0],r[g+1],r[g+2]),A.set(r[g+3],r[g+4],r[g+5]),E.set(r[g+6],r[g+7],r[g+8]),I.set(a[v+0],a[v+1]),L.set(a[v+2],a[v+3]),w.set(a[v+4],a[v+5]),N.copy(T).add(A).add(E).divideScalar(3);let b=m(N);y(I,v+0,T,b),y(L,v+2,A,b),y(w,v+4,E,b)}}function y(T,A,E,N){N<0&&T.x===1&&(a[A]=T.x-1),E.x===0&&E.z===0&&(a[A]=N/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},va=class n extends zo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var br=class n extends zo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ya=class n extends Nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new W,d=new W,u=new W;for(let f=0;f<=i;f++)for(let _=0;_<=s;_++){let y=_/s*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),u.subVectors(d,c).normalize(),l.push(u.x,u.y,u.z),h.push(_/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=s;_++){let y=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,T=(s+1)*f+_;a.push(y,m,T),a.push(m,p,T)}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vo=class extends ts{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new je(16777215),this.specular=new je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ma=class extends ts{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function go(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function U_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Sr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ah=class extends Sr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nu:r=e,o=2*t-i;break;case Fu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nu:a=e,l=2*i-t;break;case Fu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(i-t)/(s-t),y=_*_,m=y*_,p=-u*m+2*u*y-u*_,T=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*_+1,A=(-1-f)*m+(1.5+f)*y+.5*_,E=f*m-f*y;for(let N=0;N!==o;++N)r[N]=p*a[c+N]+T*a[h+N]+A*a[l+N]+E*a[d+N];return r}},oh=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(s-t),d=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[l+u]*c;return r}},lh=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=go(t,this.TimeBufferType),this.values=go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:go(e.times,Array),values:go(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ah(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case Fc:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&U_(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let _=0;_!==i;++_){let y=t[d+_];if(y!==t[u+_]||y!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Fc;var Fs=class extends ri{constructor(e,t,i){super(e,t,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=bo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends ri{};ch.prototype.ValueTypeName="color";var hh=class extends ri{};hh.prototype.ValueTypeName="number";var uh=class extends Sr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)Un.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ho=class extends ri{InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends ri{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=bo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends ri{};fh.prototype.ValueTypeName="vector";var dh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],_=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return _}return null}}},N_=new dh,ph=class{constructor(e){this.manager=e!==void 0?e:N_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wr=class extends Go{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new gt,Ff=new W,Of=new W,mh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pa,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),Of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Of),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var gh=class extends mh{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends Go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ph="\\[\\]\\.:\\/",F_=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",O_="[^"+Ph.replace("\\.","")+"]",B_=/((?:WC+[\/:])*)/.source.replace("WC",Lh),k_=/(WCOD+)?/.source.replace("WCOD",O_),z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),V_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),H_=new RegExp("^"+B_+k_+z_+V_+"$"),G_=["material","materials","bones","map"],xh=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F_,"")}static parseTrackName(e){let t=H_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=xh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ky=new Float32Array(1);var Bf=new gt,Wo=class{constructor(e,t,i=0,s=1/0){this.ray=new Ao(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(e,t=!0,i=[]){return _h(e,this,i,t),i.sort(kf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)_h(e[s],this,i,t);return i.sort(kf),i}};function kf(n,e){return n.distance-e.distance}function _h(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)_h(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Se=-1,Uh=Math.PI*2,Ui=W;function od(n=1){let e=[],t=[],i=[],s=[],r=[],a=new je,o=[0,0,0,0],l,h,c=n===2?20:n?10:6;function d(I){h=+(I===Se),l=a.set(h?16777215:I)}function u(I,L=1){e.push(I.x,I.y,I.z),i.push(l.r*L,l.g*L,l.b*L),r.push(h),s.push(...o)}function f(I=0,L=0,w=0,g=0){o=[L,w,g,I]}function _(I,L,w,g,v=!1){d(I);let b=e.length/3;for(let P=0;P<=L;P++)for(let D=0;D<w;D++)if(g(P/L,D*Uh/w,P),P<L){let k=b+P*w+D,$=b+P*w+(D+1)%w;v?t.push(k,$,k+w,$,$+w,k+w):t.push(k,k+w,$,$,k+w,$+w)}}let y=(I,L)=>Math.sign(I)*Math.abs(I)**L;function m(I,L,w,g,v,b=v,P=v,D=0,k=0,$=0,F=1,j=0){let q=new Un().setFromEuler(new on(D,k,$)),J=new Ui,se=new Ui(L,w,g),O=Math.max(5,Math.round(c*(Math.max(v,b,P)<.115?.68:1)));F<.8&&(O=Math.ceil(O/4)*4),_(I,Math.max(4,Math.ceil(O*.62)),O,(ye,Le)=>{let te=(ye-.5)*3.14,oe=y(Math.cos(te),F),he=y(Math.sin(te),F);J.set(v*oe*y(Math.cos(Le),F)*(1+j*he),b*he,P*oe*y(Math.sin(Le),F)).applyQuaternion(q).add(se),u(J,.76+.24*ye)})}function p(I,L,w,g,v,b,P,D=0,k=0,$=0){m(I,L,w,g,v,b,P,D,k,$,.34)}function T(I,L,w=0,g=0){let v=new Ui;_(I,L.length-1,c,(b,P,D)=>{let[k,$,F=$,j=0]=L[D];u(v.set(w+Math.cos(P)*$,k,g+Math.sin(P)*F+j),.7+.3*b)})}function A(I,...L){let w=new xa(L.map(j=>new Ui(...j.slice(0,3)))),g=L.length-1,v=Math.max(4,Math.round(c*.58)),b,P=new Ui,D=new Ui,k,$,F=new Ui;_(I,g*(n===2?4:n?2:1),v,(j,q)=>{if(!q){k=w.getPoint(j),b=w.getTangent(j),j===0&&P.set(0,1,0),Math.abs(P.dot(b))>.998&&P.set(1,0,0),P.addScaledVector(b,-b.dot(P)).normalize(),D.crossVectors(b,P);let J=Math.min(g-1,Math.floor(j*g));$=Kf.lerp(L[J][3],L[J+1][3],j*g-J)}u(F.copy(k).addScaledVector(P,Math.cos(q)*$).addScaledVector(D,Math.sin(q)*$),.88+.12*Math.cos(q))},!0)}function E(I,L,w,g,v,b,P=0,D=0){let k=new Un().setFromEuler(new on(P,D,0)),$=new Ui,F=new Ui(L,w,g);_(I,n===2?28:14,n?8:4,(j,q)=>{let J=v+b*Math.cos(q);u($.set(J*Math.cos(j*Uh),Math.sin(q)*b,J*Math.sin(j*Uh)).applyQuaternion(k).add(F))},!0)}function N(){let I=new Nn;for(let[L,w,g]of[["position",e,3],["color",i,3],["badge",r,1],["hinge",s,4]])I.setAttribute(L,new Ft(w,g));return I.setIndex(t),I.computeVertexNormals(),I.computeBoundingBox(),I}return{pivot:f,oval:m,block:p,arc:A,hoop:E,loft:T,finish:N,detail:n}}function W_(n){n.vertexShader=`attribute vec4 joints; attribute vec4 hinge; attribute vec4 motion; attribute float eyelid; attribute float badge;
`+n.vertexShader.replace("#include <color_vertex>","vColor = mix(color.rgb,instanceColor.rgb*color.rgb,badge); vColor = motion.w<0.?vColor*.42:mix(vColor,vec3(1.),motion.w);").replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=rig()*objectNormal;`).replace("#include <begin_vertex>","vec3 transformed=rig()*(position-hinge.xyz)+hinge.xyz;").replace("void main() {",`
 mat3 rig(){
   float k=abs(hinge.w),s=sign(hinge.w),a=0.;
   vec3 axis=vec3(1.,0.,0.);
   if(k==1.)a=s*motion.x+(s<0.?joints.x:joints.y);
   if(k==2.)a=-s*motion.x*.7-motion.y+(s<0.?joints.z:joints.w);
   if(k==3.){a=s*motion.z;axis=vec3(0.,0.,1.);}
   if(k==4.){a=s*motion.z*.64;axis=vec3(0.,1.,0.);}
   if(k==5.)a=-motion.y*.55+motion.z*.14;
   if(k==6.){a=s*motion.z*.16;axis=vec3(0.,0.,1.);}
   if(k==7.)return mat3(1.,0.,0.,0.,eyelid,0.,0.,0.,1.);
   float c=cos(a),b=sin(a);
   return mat3(c)+outerProduct(axis,axis)*(1.-c)+mat3(0.,axis.z,-axis.y,-axis.z,0.,axis.x,axis.y,-axis.x,0.)*b;
 }
 void main() {`)}function Jo(n,e){let t=new Vo({vertexColors:!0,shininess:24,specular:3223616,side:Hn}),i=new ma({depthPacking:Eh,side:Hn});t.onBeforeCompile=i.onBeforeCompile=W_;let s=new Map,r=new je,a=0;function o(){a++;for(let c of s.values())c.count=0}function l(c,d,u,f,_,y){let m=c*3+d,p=s.get(m);if(!p){let g=e(c,d);g.setAttribute("motion",new ns(new Float32Array(256*4),4)),g.setAttribute("eyelid",new ns(new Float32Array(256),1)),g.setAttribute("joints",new ns(new Float32Array(256*4),4)),p=new vr(g,t,256),p.frustumCulled=!1,p.customDepthMaterial=i,p.castShadow=p.receiveShadow=!0,p.count=0,n.add(p),s.set(m,p)}p.used=a;let T=p.count++,A=(_.t||0)*.008+y;p.setMatrixAt(T,u),p.setColorAt(T,r.set(f)),p.geometry.attributes.eyelid.setX(T,_.corpse?.06:Math.max(.06,1-.52*(_.hit||0)-.24*(_.swing||0)-.94*Math.pow(Math.max(0,Math.cos(A*.2+y+2)),256)));let E=_.move?.71*Math.sin(_.phase):.025*Math.sin(A),N=_.swing||0,I=c===9&&_.move?.8*Math.abs(Math.sin(_.phase*.47)):0,L=_.party?2.55:N*(1.06+c%5*.1),w=p.geometry.attributes.joints;_.joints?w.setXYZW(T,..._.joints):w.setXYZW(T,I,I,_.party?0:L*.43,-(_.hit||0)*.4),p.geometry.attributes.motion.setXYZW(T,_.joints?0:_.air>.15?Math.sin(A*2.4+c)*1.25:c===9?0:E,_.joints?0:L+(_.air>.15?.85+.55*Math.cos(A*2):0),_.corpse?0:.65*Math.sin(A),_.corpse?-1:_.flash?1:0)}function h(){for(let[c,d]of s)if(d.visible=d.count>0,d.visible)for(let u of[d.instanceMatrix,d.instanceColor,d.geometry.attributes.eyelid,d.geometry.attributes.motion,d.geometry.attributes.joints])u.clearUpdateRanges(),u.addUpdateRange(0,d.count*u.itemSize),u.needsUpdate=!0;else a-d.used>32&&(n.remove(d),d.geometry.dispose(),d.dispose(),s.delete(c))}return{start:o,render:l,flush:h}}var Ie=1447467,is=3425638,ld=1577512,ct=16772559,It=16776175,ze=16759090,bt=14956355,Zt=7421235,gi=12085560,ai=5109710,ss=10087423,ln=3183709,_n=10136521,Ni=16737940,X_=7749329,Nh=8487829,Fh=9327418,Ve=[-1,1],Rr=Math.PI;function jo(n,e){let{oval:t,arc:i,hoop:s,loft:r,pivot:a,block:o,finish:l}=od(e);function h(w,g,v=.13,b=.064,P=It,D=0){a(7,0,w,0);for(let k of Ve)t(Ie,k*v,w,g,b*1.18,b*1.45,b*.77,0,0,k*D),t(P,k*v,w+.002,g+b*.22,b,b*1.2,b*.76,0,0,k*D),t(Ie,k*v,w,g+b*.77,b*.52,b*.82,b*.45),e&&t(It,k*v-.014,w+b*.38,g+b*1.18,b*.23);a()}function c(w,g,v,b,P,D,k,$){i(w,[g,v,b,$],[(g+P)/2,(v+D)/2,(b+k)/2,$*.62],[P,D,k,.002])}function d(w,g,v=.3){for(let b=-2;b<=2;b++)c(ze,b*v*.38,w,g,b*v*.47,w+.18+.045*Math.cos(b*Rr),g+.04,v*.26)}function u(w,g,v,b,P=!1){for(let D of Ve){if(a(D*3,D*.19,w,g),P){for(let k=0;k<4;k++){let $=(.42+k*.135)*v;t(k===3?b:X_,D*$,w+(.02+k*.086)*v,g-.09,.18*v,.34*v,.044,0,0,-D*(.24+k*.17)),c(b,D*$,w+.14*v,g,D*($-.1),w-.32*v+k*.05,g-.08,.085*v)}i(b,[D*.17,w,g,.085],[D*.69*v,w+.55*v,g,.063],[D*1.08*v,w+.46*v,g,.004])}else for(let k=0;k<6;k++)t(k<2?Se:b,D*(.32+.073*k)*v,w+(.085*k-.1)*v,g-.04*k,.125*v,(.25+.027*k)*v,.09,0,0,-D*(1.4-k*.13));a()}}function f(w,g,v,b=.07,P=Ie){for(let D=-1;D<=1;D++)t(P,g+D*.064,b,v+.062,.046,.039,.13,0,D*.19)}function _(w,g,v,b,P,D=w){a(4,0,g,v),i(w,[0,g,v,.15],[.08,g-.13,v-b*.52,.104],[.32,g+.1,v-b,.065],[.39,g+P,v-b*.91,.02]),t(D,.39,g+P,v-b*.91,.085,.13,.085,0,0,-.4),a()}function y(){let w=2691918,g=7947199,v=12255043;u(.98,-.15,1.02,w,!0),a(4,0,.78,-.08),i(w,[0,.87,-.12,.31],[0,.54,-.22,.21],[.14,.29,-.22,.105],[.49,.32,-.32,.054],[.64,.67,-.35,.036],[.57,.82,-.28,.025]),c(v,.57,.79,-.28,.46,.89,-.23,.082),a(),r(w,[[.51,.01],[.62,.23,.22],[.83,.41,.34],[1.12,.51,.414],[1.31,.46,.37],[1.48,.28,.26],[1.53,.002]]);for(let b of Ve){i(g,[b*.31,1.14,0,.16],[b*.61,1.29,-.045,.129],[b*.87,1.52,-.18,.002]),i(Ni,[b*.43,1.155,.13,.072],[b*.64,1.32,.06,.056],[b*.8,1.45,-.05,.001]),i(w,[b*.26,1.34,-.01,.177],[b*.39,1.49,-.035,.14],[b*.42,1.59,-.04,.112]),i(Se,[b*.42,1.56,-.04,.121],[b*.43,1.65,-.033,.097],[b*.37,1.79,0,.067],[b*.24,1.91,.12,.001]),t(Se,b*.36,1.31,.177,.123,.17,.09,0,0,-.5*b);for(let P=0;P<3;P++)t(ai,b*(.29+P*.043),.99+P*.034,.325-P*.028,.021);c(ct,b*.145,.855,.34,b*.13,.705,.357,.041),a(b*2,b*.265,.73,0),t(w,b*.39,.66,.045,.11,.13,.124);for(let P=-1;P<2;P++)c(g,b*(.39+P*.064),.654,.114,b*(.39+P*.088),.519,.213,.047);a()}a(7,0,1.135,0),t(Ie,0,1.13,.33,.286,.282,.124),t(v,0,1.13,.37,.256,.244,.126),t(3791743,0,1.13,.432,.139,.19,.089),t(ld,0,1.13,.48,.041,.171,.055),t(It,-.058,1.216,.527,.046),t(It,.062,1.065,.52,.021),a(),i(Ni,[-.22,.9,.307,.01],[-.07,.81,.35,.022],[.102,.812,.35,.016],[.222,.925,.32,.003]),t(Se,0,.647,.213,.12,.078,.075)}function m(w){let g=w===8,v=w===10,b=w===33,P=w===56,D=w===95,k=g||v,$=v?9459522:b?bt:P?16763672:It,F=k?.79:.57,j=P?.23:.19,q=v?1.59:g?1.33:b?1.21:P?.995:1.13,J=k?.39:.25;if(t($,0,F,0,P?.49:.415,k?.35:.463,k?.58:.51,-.17),k&&i(v?3440265:It,[0,.73,.18,.26],[0,1.05,.225,.16],[0,q-.08,.29,.1],[0,q,J,.142]),v)for(let se=0;se<9;se++)t(se%2?Zt:12026962,Math.sin(se*2.5)*.28,F+.19,-.19+se*.012,.11,.13,.37,-.35);if(!P)for(let se=-2;se<=2;se++)t(se%2?Se:b?ln:Ie,se*.077,F+.16,-.43,.105,.12,b?.48:.29,b?-.57:.68,se*.18);if(t(k?Ie:$,0,q,J,k?.18:.332,k?.164:.346,k?.211:.318),g?i(Ie,[0,1.34,.53,.09],[0,1.31,.76,.06],[0,1.19,1,.034],[0,1.03,1.1,.002]):P?(t(16742169,0,.94,.587,.276,.077,.271),t(14900247,0,.894,.57,.22,.073,.216)):i(v?Ie:ze,[0,q,J+(k?.1:.214),k?.064:.156],[0,q-.035,J+(k?.27:.42),k?.051:.091],[0,q-(b?.28:.101),J+(k?.37:.55),.003]),!k&&!P&&!b){for(let se=0;se<4;se++)t(bt,0,1.43,.41-se*.13,.099,.13+se*.022,.098,-.34);for(let se of Ve)t(bt,se*.073,.905,.529,.081,.128,.064)}D&&(d(1.54,.22,.49),s(ze,0,.7,0,.445,.053)),P&&s(Se,0,.376,0,.469,.075),h(q+.045,J+(k?.15:.237),k?.09:.166,k?.042:.079,b?ct:It);for(let se of Ve){P||(a(se,0,F-.1,0),i(k?Ie:ze,[se*.127,F,0,.069],[se*.15,F*.46,-.065,.048],[se*.15,.083,.021,.038]),f(se,se*.15,.028,.06,k?Ie:ze),a()),a(se*3,se*.3,F+.15,0),t(Se,se*.357,F,.025,.13,.275,.421,-.3);for(let O=0;O<3;O++)t(b?[ze,ln,ss][O]:$,se*.447,F+.129-.1*O,-.141,.055,.071,.241,-.34);a()}if(g&&t(bt,0,1.21,.256,.081,.108,.079),b)for(let se=0;se<3;se++)t([Se,ze,ln][se],0,1.482,.18-se*.089,.047,.168,.07,-.78)}function p(w){let g=w===39,v=w===47,b=w===45,P=w===69,D=w===46,k=g?7880747:v?7833003:b?16365629:P?11956291:3681608,$=b?.53:D?.77:.68,F=D?.18:.51;t(k,0,$,0,b?.22:D?.48:.4,b?.234:D?.54:.406,.61),(b||P)&&_(k,$,-.39,b?.97:.53,b?.3:-.35,Ie);for(let j of Ve)for(let q of Ve){let J=j*(D&&q>0?.54:b?.156:.231),se=q*.342;a(j*q,J,$,se),i(k,[J,$,se,b?.11:D?.22:.16],[J*1.06,$*.53,se-q*.1,b?.071:.137],[J,.11,se+.013,b?.036:.117]),t(D||P?Ie:k,J,.101,se+.046,b?.073:.151,.103,b?.119:.18),P||f(j,J,se+.085,.07,g||D?Ie:ct),a()}if(v||g){t(k,0,.944,F,.411,.444,.37);for(let j of Ve)if(a(j*4,j*.3,1,F),t(k,j*.399,1,.432,g?.18:.306,.339,.105,.11,.31*j,.3*j),t(g?Zt:13141394,j*.446,1,.508,g?.117:.181,.221,.064,.11,.31*j,.3*j),a(),i(ct,[j*.212,.79,.73,.082],[j*.3,.601,.94,.067],[j*.38,.65,1.11,.036],[j*.37,g?1.17:.859,1.16,.002]),g)for(let q=0;q<6;q++)c(q%2?Zt:gi,j*.368,.71,.44-q*.17,j*.42,.315-q%3*.06,.41-q*.17,.106);a(5,0,.97,.8),i(k,[0,.96,.743,.177],[0,.71,.846,.115],[0,.39,.921,.087],[.02,.282,1.08,.067],[.085,.413,1.17,.057]),t(Ie,.085,.413,1.17,.04,.021,.04),a(),h(1.022,.802,.209,.052,ct,-.26),t(Se,0,.999,-.165,.41,.124,.382);for(let j of Ve)o(Se,j*.394,.722,-.11,.029,.24,.28);if(t(Se,0,1.221,.68,.261,.075,.108),g)for(let j=-2;j<=2;j++)t(gi,j*.09,1.26,.772,.07,.161,.067,.3)}else if(b){t(k,0,.707,.554,.255,.255,.254),t(ct,0,.614,.731,.157,.123,.131),t(Ie,0,.677,.86,.064,.038,.038),h(.759,.753,.109,.048,ze);for(let j of Ve){t(Ie,j*.163,.909,.5,.087,.084,.045),i(Ie,[j*.121,.74,.773,.024],[j*.147,.633,.73,.019],[j*.118,.567,.731,.007]);for(let q=0;q<15;q++){let J=q*2.4;t(Ie,j*.193*Math.sin(J),.53+.219*Math.cos(J),-.39+q*.057,.039)}}s(Se,0,.603,.424,.238,.057,.89),o(Se,0,.746,-.08,.171,.035,.216)}else if(D){t(8151409,0,.692,.41,.357,.313,.158),t(k,0,1.22,F,.312,.35,.296),t(8937556,0,1.145,.432,.233,.171,.177),t(Ie,0,1.19,.58,.119,.067,.041),h(1.314,.423,.116,.051,ze,.25);for(let j of Ve)t(Se,j*.538,.985,.222,.277,.262,.259),t(Ie,j*.136,1.38,.453,.168,.052,.065,0,0,.25*j)}else{i(k,[0,$,.23,.236],[0,1.031,.429,.18],[0,1.164,.615,.157]),t(k,0,1.093,.697,.159,.177,.293,.58),h(1.188,.78,.106,.039);for(let j of Ve)c(Zt,j*.086,1.235,.569,j*.115,1.48,.5,.062);o(Se,0,.971,-.137,.428,.119,.317),t(_n,0,1.37,-.102,.229,.319,.195),t(Se,0,1.73,-.08,.212,.232,.221),o(Ie,0,1.75,.106,.188,.045,.066),t(bt,0,1.972,-.198,.068,.131,.233,-.25)}}function T(w){let g=w===9,v=w===27,b=g?12613699:v?2386022:5280578;t(b,0,.696,0,.312,.525,.33,g?.24:.89),t(g?ct:ze,0,.705,.184,.215,.394,.143,.44),a(4,0,.55,-.112),i(b,[0,.57,-.14,.229],[0,.363,-.6,.138],[0,g?.074:.45,-1.03,.068],[.204,g?.06:.82,-1.363,.004]),a();for(let P of Ve)a(P,0,.59,0),t(b,P*.22,.458,0,.168,.322,.245,-.37),i(b,[P*.263,.4,.1,.103],[P*.246,.207,-.193,.081],[P*.211,.079,-.177,.062]),t(g?Zt:b,P*.218,.092,.049,.087,.083,.311),g||f(P,P*.21,.27,.089,ct),a(),a(2*P,P*.2,.89,.22),i(Se,[P*.225,.922,.229,.094],[P*.32,.703,.184,.074],[P*.254,.708,.49,.065]),t(Ie,P*.25,.685,.504,.069,.084,.092),a();i(b,[0,.933,.162,.202],[0,1.18,.266,.14],[0,1.267,.431,.167]),a(5,0,1.216,.345),t(b,0,1.301,.441,.244,.235,.236),t(b,0,1.245,.657,.193,.131,g?.203:.309),t(g?ct:15779172,0,1.138,.689,.163,.062,g?.142:.236);for(let P of Ve)if(g)t(b,P*.129,1.672,.354,.073,.233,.082,-.32,0,-P*.27),t(Ni,P*.13,1.679,.393,.042,.18,.057,-.32,0,-P*.27),t(Ie,0,1.278,.85,.081,.059,.036);else{for(let D=0;D<4;D++)c(ct,P*.159,1.201,.544+.083*D,P*.16,1.12,.552+.083*D,.026);c(v?ct:Se,P*.117,1.456,.372,P*.223,1.681,.018,.087),t(Ie,P*.077,1.288,.931,.026)}if(a(),h(1.36,.573,.158,.052,g?It:ze,.23),v&&u(.891,-.25,1.03,Se,!0),!g)for(let P=0;P<8;P++)c(Se,0,1.32-P*.123,.279-P*.148,0,1.561-P*.134,.084-P*.15,.081);g&&(t(Se,0,.56,.322,.23,.192,.112),t(b,0,.755,.394,.122),h(.781,.494,.051,.022))}function A(w){if(w===35){t(Se,0,1,.01,.461,.62,.404,-.25);for(let g=0;g<8;g++){let v=Math.cos(g*Rr/4),b=Math.sin(g*Rr/4);a(g%2?-4:4,0,.62,0),i(g%2?3756171:Se,[0,.701,0,.181],[v*.451,.202,b*.391,.116],[v*.79,.136,b*.67,.083],[v*.88,.462,b*.8,.053],[v*.73,.62,b*.74,.003]);for(let P=0;P<3;P++)t(Ni,v*(.52+P*.124),.191,b*(.45+P*.1)+.068,.044);a()}h(.994,.358,.171,.107,ze,.25),t(Ie,0,.735,.406,.093,.112,.087)}else if(w===25||w===29)if(w===29){i(Se,[0,1.084,0,.427],[0,.76,-.02,.327],[.146,.408,-.134,.177],[.43,.267,-.221,.098],[.54,.496,-.21,.002]),t(Se,0,1.181,0,.46,.485,.407),t(Ie,0,1.171,.268,.353,.338,.186),t(ld,0,1.04,.447,.089,.11,.036);for(let v of Ve)t(ai,v*.153,1.243,.431,.044,.115,.034,0,0,v*.22),a(v*2,v*.267,.863,0),i(Se,[v*.271,.891,.01,.121],[v*.519,.858,.137,.072],[v*.471,.93,.421,.013]),a()}else{t(ln,0,.91,0,.289,.441,.26),t(ct,0,1.162,.174,.298,.253,.221);for(let v=0;v<9;v++){let b=v*.698;t(v%2?Ni:Se,Math.sin(b)*.353,1.199+Math.cos(b)*.35,.075,.142,.237,.119,0,0,-b)}for(let v of Ve)a(v*3,v*.16,.86,0),t(10344242,v*.46,.779,-.04,.147,.371,.06,0,0,-v*1.2),a();h(1.211,.341,.113,.064),i(ln,[0,1.47,0,.048],[0,1.763,0,.041],[.21,1.978,0,.003])}else if(w===28||w===31){let g=w===31;for(let v of Ve)a(v,v*.104,.55,0),i(ct,[v*.117,.595,0,.061],[v*.15,.292,.041,.047],[v*.16,.081,0,.039]),t(ct,v*.152,.072,.051,.088,.058,.149),a(),a(v*2,v*.27,.965,0),i(ct,[v*.243,.951,0,.059],[v*.385,.717,0,.052],[v*.39,.488,.102,.041]),t(ct,v*.385,.449,.114,.087),a(),g&&(t(Se,v*.28,1.015,0,.231,.19,.223),c(ct,v*.361,1.033,0,v*.585,1.476,0,.109));for(let v=0;v<4;v++)s(ct,0,.653+v*.09,0,.151+v*.021,.034);t(ct,0,.803,0,.049,.32,.054),t(Se,0,.521,0,.221,.1,.132),t(ct,0,1.287,0,.304,.299,.265),o(ct,0,1.106,.133,.201,.106,.133);for(let v of Ve)t(Ie,v*.128,1.281,.204,.109,.111,.065),t(g?bt:ai,v*.121,1.275,.268,.032);for(let v=-2;v<3;v++)t(Ie,v*.066,1.071,.261,.008,.041,.013);g?d(1.492,.08):s(Se,0,1.431,0,.268,.055)}else{t(Se,0,.544,0,.27,.387,.24),t(ln,0,1.112,.058,.428,.389,.356);for(let g of Ve)c(ln,g*.31,1.143,.058,g*.821,1.417,-.111,.174),a(g,0,.432,0),t(ln,g*.149,.28,0,.11,.218,.119),f(g,g*.144,.066,.079,ln),a(),a(g*2,g*.252,.746,0),t(ln,g*.334,.574,0,.088,.298,.113,0,0,g*.29),t(Zt,g*.421,.304,.087,.139),a(),c(ct,g*.149,.821,.323,g*.165,.964,.391,.045);t(7254093,0,1.003,.372,.108,.131,.177),h(1.162,.345,.174,.082,ze,.42),t(Se,0,1.419,0,.417,.151,.312);for(let g=0;g<3;g++)c(Ie,0,1.452,.209-g*.133,0,1.761-g*.034,.118-g*.188,.105)}}function E(w){if(w===41||w===51){t(Se,0,1,0,.356,.238,.328),t(Ie,0,.997,.255,.214,.177,.149),t(ai,0,.997,.362,.12);for(let v of Ve)for(let b of w===51?Ve:[0])o(_n,v*.34,1.022,.33*b,.278,.044,.06,0,-v*b*.63),s(Ie,.538*v,1.111,.429*b,w===51?.267:.314,.045),a(4,.538*v,1.111,.429*b),o(Se,.538*v,1.111,.429*b,.061,.026,.241,0,v*.63),a();w===51?o(It,0,.726,0,.203,.122,.151):(i(Ie,[0,1.13,0,.021],[0,1.46,0,.012]),t(bt,0,1.46,0,.069))}else if(w===57||w===92||w===58)if(w===58){o(Ie,0,.169,0,.336,.137,.759),o(_n,0,.315,0,.27,.037,.637),a(5,0,.43,-.48),o(Se,0,.648,0,.356,.189,.747,-.34),o(_n,0,.497,.07,.226,.086,.58,-.34),a();for(let v of Ve)t(ze,v*.315,.361,-.452,.084,.139,.143);h(.892,.667,.146,.063)}else{let v=w===92?.55:0;if(o(Ie,0,.154,0,.44,.113,.421),o(_n,0,.37+v/2,0,.437,.23+v/2,.409),o(Se,0,.731+v,0,.506,.292,.446),o(Ie,0,.708+v,.408,.366,.088,.081),a(5,0,.67,.44),o(It,0,.601+v,.591,.293,.017,.273,.275),a(),o(Ie,0,1.049+v,0,.446,.083,.419),t(ai,.314,.94+v,.391,.051),w===92){for(let b=0;b<3;b++)o(is,0,.289+b*.184,.401,.358,.065,.032);o(It,0,1.17+v,0,.473,.037,.39)}else for(let b=-1;b<2;b++)o(It,.194*b,1.284,-.129,.138,.31,.015,-.41,0,-b*.42)}else if(w===94){o(ze,0,.604,0,.5,.422,.986),o(Se,0,1.055,-.078,.494,.229,.838),o(Ie,0,1.022,.721,.432,.149,.066);for(let v=-1;v<=1;v++)o(Ie,0,1.033,v*.4-.12,.507,.154,.151);for(let v of Ve){t(It,v*.29,.658,.994,.099);for(let b of Ve)t(Ie,v*.501,.277,b*.601,.123,.269,.269),t(_n,v*.589,.277,b*.601,.069,.132,.132)}o(Ie,0,.435,.961,.246,.081,.071)}else{let v=w===40;o(Se,0,.809,0,v?.325:.428,.331,.29),o(v?ct:is,0,1.307,0,.324,.224,.256),o(Ie,0,1.302,.221,.282,.131,.083);for(let b of Ve)t(ai,b*.126,1.308,.299,.047,.071,.022),a(b,b*.171,.56,0),o(is,b*.176,.289,0,.138,.255,.131),o(Se,b*.184,.137,.039,.161,.121,.203),a(),a(2*b,b*.369,.991,0),t(_n,b*.399,.933,0,.134),v?(o(Ie,b*.408,.707,0,.082,.153,.098),o(Se,b*.413,.577,.062,.107,.086,.159)):(o(Se,b*.503,1.023,0,.211,.21,.27),o(is,b*.527,.647,.091,.179,.24,.218),o(Ie,b*.528,.424,.141,.207,.145,.249)),a();if(v)i(Ie,[0,1.452,0,.022],[.069,1.736,0,.014]),t(bt,.069,1.736,0,.067);else if(w===98){for(let b of Ve)for(let P=0;P<3;P++)i(ai,[0,.714,-.214,.046],[b*.711,.8+P*.241,-.481,.039],[b*.8,1.097+P*.217,-.201,.019]);d(1.473,.097)}else o(ze,0,.896,.298,.161,.109,.032)}}let N={0:[.32,1,2,"band","track","whistle"],1:[.245,1,1,"nurse","coat","bag"],2:[.32,1.04,3,"mortar","gown","scroll"],3:[.254,1,0,"beret","apron","palette"],4:[.236,.79,1,"puffs","short","nose"],5:[.246,.91,2,"part","blazer","sash"],6:[.221,.8,0,"phones","hood","tablet"],7:[.218,.91,3,"cap","short","pack"],11:[.367,1.02,2,"bush","vest","beard"],12:[.235,.89,0,"coif","mail","crest"],13:[.32,1.05,3,"plume","plate","guard"],14:[.205,.96,1,"bells","motley","balls"],15:[.241,1.02,2,"tiara","court","fan"],16:[.211,1,2,"laurel","short","sandals"],17:[.292,.96,1,"roman","mail","banner"],18:[.248,1,3,"veil","robe","sun"],19:[.38,1,5,"roman","plate","gear"],20:[.312,.92,0,"horn","fur","braid"],21:[.352,.85,2,"coif","fur","round"],22:[.265,1.05,4,"storm","robe","cloud"],23:[.415,.987,4,"ice","fur","icebeard"],26:[.22,1,"0","wizard","robe","stars"],30:[.238,1.09,6,"cowl","gown","skull"],32:[.246,.964,2,"wrap","stripe","rope"],34:[.322,1.02,1,"tricorn","coat","patch"],36:[.232,.935,3,"tuft","hide","basket"],38:[.303,.946,2,"antler","hide","rocks"],42:[.302,.97,3,"goggles","apron","cog"],48:[.222,.918,0,"helmet","track","parcel"],49:[.33,.99,2,"rescue","vest","buoy"],50:[.265,1.02,3,"scrub","coat","mask"],52:[.256,.734,1,"halo","short","angel"],53:[.306,1.03,5,"angel","plate","angel"],54:[.347,1.02,0,"storm","court","thunder"],55:[.44,.96,6,"eclipse","plate","planets"],59:[.292,1.14,3,"tower","gown","chain"],67:[.218,.909,2,"ninja","hood","scarf"],68:[.394,.94,1,"mohawk","hide","tattoo"],71:[.227,.77,2,"caldera","hood","lava"],72:[.24,1,0,"electric","coat","tesla"],75:[.214,1.08,4,"witch","court","crystal"],76:[.308,.827,2,"bald","robe","bubbles"],78:[.421,.952,7,"rock","plate","boulder"],79:[.208,.856,3,"tail","short","yo"],80:[.257,.788,0,"candy","hood","sweet"],81:[.26,.824,1,"filter","hood","gas"],82:[.226,.963,2,"visor","blazer","stop"],83:[.218,1.04,1,"mess","blazer","papers"],84:[.27,.96,3,"buns","apron","teddy"],85:[.312,.98,0,"phones","hood","laptop"],86:[.25,1.09,2,"bun","blazer","clock"],87:[.352,.91,1,"chef","apron","tray"],88:[.211,1.02,3,"bun","gown","books"],89:[.328,.992,2,"cap","vest","sign"],90:[.283,1.12,2,"mortar","court","chain"],91:[.229,1.072,0,"detective","coat","lens"],93:[.269,.98,3,"split","motley","masks"],96:[.236,1.01,1,"pages","court","orbit"],97:[.357,.989,2,"buns","apron","blocks"],99:[.317,1.108,0,"tower","blazer","case"]};function I([w,g,v,b,P,D]){let k=[16760980,15504740,11560001,7684405,7719913,14260564,5720442,8291727][v],$=[6761763,3743786,2103083,2299939,It,gi,Ie,is][v],F=[.78,1.12,.92,1.25,.87][n%5],j=(n%7-3)*.068;w*=.93+n%4*.05,g*=.96+n*3%5*.02;let q=g<.9,J=g*1.295,se=q?.314:.287,O=w+.062,ye=["coat","apron","court","short"].includes(P)?ct:["blazer","plate","gown","hood"].includes(P)?Ie:Se,Le=["robe","gown","court"].includes(P),te=P==="plate"||P==="mail",oe=te?_n:P==="hide"?gi:P==="fur"?Zt:Se;for(let G of Ve)a(G,G*w*.48,.541*g,0),i(q?k:is,[G*w*.47,.593*g,0,w*.41],[G*w*.53,.351*g,.016,w*.322],[G*w*.56,.128,0,w*.262]),t(te?_n:Ie,G*w*.58,.119,.04,w*.41,.106,.161),t(oe,G*w*.58,.063,.04,w*.42,.043,.167),Le||t(P==="short"?Se:ye,G*w*.48,.46*g,0,w*.47,.141*g,.123),D==="sandals"&&t(ze,G*w*.76,.184,-.068,.047,.124,.051,-.74),a();let he=P==="court"?w*1.66:w*1.21;if(Le){r(oe,[[.048,.01],[.08,he,he*.79],[.198,he*.94,he*.76],[.65*g,w*.75,w*.67]]),s(ze,0,.145,0,he*.845,.026);for(let G of Ve)t(ye,G*w*.53,.413*g,.128,.121,.358*g,.13,0,0,G*.31)}if(r(ye,[[.472*g,.087],[.502*g,w*.9,.179],[.61*g,w*.85,.205],[.763*g,w,.223],[.933*g,w*1.04,.182],[1.017*g,w*.65,.127],[1.053*g,.094]]),P==="coat"||P==="gown"||P==="blazer"){for(let G of Ve)t(Se,G*w*.513,.742*g,.167,w*.36,.326*g,.075,0,0,-G*.14);for(let G=0;G<3;G++)t(ze,0,(.655+G*.103)*g,.228,.021)}else if(P==="apron")o(Se,0,.718*g,.213,w*.651,.268*g,.038),o(Ie,0,.632*g,.258,w*.44,.068,.022);else if(P==="stripe"||P==="track")for(let G=0;G<3;G++)o(It,0,(.699+G*.09)*g,.216,w*.75,.02,.025);else(P==="vest"||P==="hide"||P==="motley")&&t(P==="vest"?ze:ct,0,.774*g,.199,w*.919,.059,.052,0,0,.64);if(te||P==="fur"||P==="court"||n>=90){for(let G of Ve)t(P==="fur"?ct:oe,G*w,.931*g,.005,w*.533,.156,.193,0,0,-G*.32),te&&o(ze,G*w,1.002*g,.103,w*.46,.021,.087,0,0,-G*.32);t(Se,0,.775*g,-.226,w*1.22,.449*g,.101,.234)}t(oe,0,.983*g,0,w*.859,.102,.206);for(let G of Ve)a(G*2,G*O,.933*g,0),i(oe,[G*w*.831,.94*g,0,w*.41],[G*(O+.048),.814*g,0,w*.336],[G*(O+.063),.631*g,.091,w*.299]),t(te?_n:k,G*(O+.059),.562*g,.141,.098,.121,.109),a();t(Se,0,.575*g,0,w*.945,.051,.214),e&&o(ze,0,.575*g,.22,.048,.046,.013),r(k,[[J-se,.01],[J-se*.89,se*.474*F,se*.56,.051],[J-se*.62,se*.817*(.58+.42*F),se*.804,.022],[J-se*.2,se,se*.96],[J+.069,se*.989,se*.96],[J+.183,se*.805,se*.782],[J+.25,se*.46,se*.46],[J+.28,.01]]);for(let G of Ve)t(k,G*se*.965,J-.05,0,.062,.09,.055);if(t(k,0,J-.085,se*.937,.051*F,.044,.03+n%4*.008),e&&i(Zt,[-.059,J-.138,se*.87,.006],[.014,J-.149,se*.884,.011],[.084,J-.125,se*.889,.004]),h(J-.012,se*.857,.105+n%5*.006,(q?.063:.052)*(1+j*.45),v===6?ai:It,te?.235:j),e&&b!=="ninja"){for(let G of Ve)if(t($,G*.119,J+.078,.259,.068,.014,.019,0,G*.36,G*j),n%4===1)for(let Ce=0;Ce<3;Ce++)t(Zt,G*(.129+Ce*.022),J-.098+Ce%2*.013,.239-Ce*.015,.008)}if(!["bald","ninja","rock"].includes(b)){t($,0,J+.112,-.056,se*1.055,.202,se);for(let G of Ve)t($,G*.218,J+.142,.114,.104,.119,.109,0,0,G*.42)}let ee=J+.234;switch(["cloak","wizard","witch","veil","cowl","ninja","coif"].includes(b)&&(t(Se,0,J,-.112,.341,.386,.325),(b==="wizard"||b==="witch")&&(t(b==="witch"?ss:Se,0,ee,0,.503,.073,.451,0,0,.087),i(Se,[0,ee,0,.321],[0,ee+.241,0,.213],[.131,ee+.474,-.01,.103],[.312,ee+.528,-.04,.004]),s(ze,0,ee+.106,0,.277,.027)),b==="ninja"&&(t(Ie,0,J-.168,.144,.281,.123,.16),o(bt,0,J+.124,.234,.289,.047,.061)),b==="cowl"&&t(Ie,0,J-.074,.246,.243,.181,.085)),b){case"part":case"mess":case"tuft":case"electric":case"candy":for(let G=-3;G<=3;G++)c(b==="candy"?Ni:b==="electric"?_n:$,G*.067,ee-.082,.095,G*.096+.073,ee+.066+(G%2?.1:0),.126,.08);break;case"band":case"wrap":case"scrub":case"visor":case"cap":case"helmet":case"rescue":case"detective":case"bush":case"beret":if(t(b==="rescue"?ze:b==="detective"?Zt:Se,0,ee-.047,0,.334,b==="band"?.065:.165,.328,0,0,b==="beret"?.24:0),["bush","detective","rescue"].includes(b)&&t(b==="rescue"?ze:Zt,0,ee-.105,0,.447,.047,.432),["visor","cap","helmet"].includes(b)&&t(Se,0,ee-.094,.245,.309,.031,.205),b==="wrap")for(let G of Ve)t(bt,.287,ee-.146,-.1,.066,.224,.045,0,0,.45*G);break;case"puffs":case"buns":case"bun":case"tail":for(let G of Ve)t(b==="puffs"?G<0?bt:ze:$,b==="bun"?0:G*.293,ee+(b==="bun"?.106:0),b==="tail"?-.258:-.059,.153,b==="tail"?.276:.157,.154);break;case"mortar":case"tower":o(Ie,0,ee+(b==="tower"?.179:.027),0,.291,b==="tower"?.249:.092,.276),o(Se,0,ee+(b==="tower"?.415:.104),0,.388,.046,.387,0,.69),i(ze,[.32,ee+.128,.091,.017],[.39,ee+.1,.087,.018],[.404,ee-.13,.083,.034]);break;case"nurse":case"chef":if(o(It,0,ee+.039,0,.249,.144,.195),b==="chef")for(let G=-2;G<=2;G++)t(It,G*.112,ee+.218,0,.154,.155,.213);else o(bt,0,ee+.054,.202,.074,.022,.02),o(bt,0,ee+.054,.205,.022,.075,.021);break;case"tiara":case"laurel":case"halo":case"eclipse":case"angel":s(ze,0,ee+(b==="halo"?.186:0),0,.291,.034),b==="eclipse"?s(ze,0,J,-.337,.559,.058,1.57):b!=="halo"&&d(ee,.173);break;case"plume":case"roman":case"mohawk":b!=="mohawk"&&t(_n,0,ee-.063,0,.327,.206,.313);for(let G=-2;G<3;G++)t(b==="mohawk"?Se:bt,0,ee+.188,.143*G,.067,.217,.098,.33*G);b==="plume"&&i(Se,[0,ee+.24,0,.129],[0,ee+.32,-.331,.097],[0,ee+.062,-.574,.031]);break;case"bells":case"horn":case"storm":case"ice":case"antler":case"rock":for(let G of Ve)if(i(b==="bells"?Se:b==="ice"?ss:ct,[G*.185,ee-.104,0,.119],[G*.398,ee+.043,0,.088],[G*.482,ee+(b==="bells"?-.176:.283),-.039,.003]),b==="bells"&&t(ze,G*.488,ee-.163,0,.071),b==="antler")for(let Ce=0;Ce<2;Ce++)c(ct,G*.414,ee+Ce*.123,0,G*(.321+Ce*.316),ee+.334,0,.044);break;case"phones":case"goggles":case"filter":for(let G of Ve)t(Se,G*.301,J,0,.102,.166,.157);i(Ie,[-.334,J,0,.033],[-.214,ee,.001,.033],[0,ee+.098,0,.044],[.214,ee,0,.033],[.334,J,0,.033]);break;case"tricorn":for(let G=0;G<3;G++)t(Ie,.209*Math.sin(G*2.094),ee,.209*Math.cos(G*2.094),.363,.16,.083,0,G*2.094);t(ct,0,ee,.296,.073);break;case"caldera":r(Zt,[[ee-.139,.356],[ee+.161,.16],[ee+.18,.101]]),s(bt,0,ee+.133,0,.153,.045);for(let G=-1;G<=1;G++)c(ze,G*.063,ee+.145,0,G*.147,ee+.373,0,.051);break;case"pages":case"split":for(let G of Ve)o(G<0?Se:It,G*.15,ee+.059,0,.191,.131,.234,0,0,G*.37)}let Ae=O+.064,me=.624*g;if(["books","clock","laptop","scroll","goggles","lens","papers","case","chain"].includes(D)||b==="goggles")for(let G of Ve)s(Ie,G*.118,J-.014,.298,.102,.016,Rr/2);switch(D){case"whistle":case"clock":case"chain":case"sun":i(ze,[-.163,.989*g,.146,.019],[0,.746*g,.276,.021],[.163,.989*g,.146,.019]),t(ze,0,.733*g,.281,D==="whistle"?.047:.115,.107,.038),D==="clock"&&t(It,0,.732*g,.318,.079,.079,.021),D==="sun"&&s(ze,0,J,-.3,.451,.034,Rr/2);break;case"sash":case"scarf":case"tattoo":case"braid":case"sandals":if(t(D==="tattoo"?Ie:bt,0,.825*g,.219,w*1.04,.05,.049,0,0,.714),D==="scarf"&&i(bt,[-.17,.955,-.129,.083],[-.379,.946,-.357,.066],[-.72,1.216,-.59,.01]),D==="braid")for(let G of Ve)for(let Ce=0;Ce<4;Ce++)t(gi,G*.231,J-.16-Ce*.078,.208,.063);break;case"beard":case"icebeard":case"thunder":for(let G=-3;G<=3;G++)c(D==="beard"?Zt:It,G*.06,J-.139,.214,G*.073,J-.568+.065*Math.abs(G),.34,.094);D==="thunder"&&u(.977,-.32,.93,ze);break;case"angel":u(.914,-.227,1.19,It);break;case"nose":t(bt,0,J-.069,.338,.083),t(ze,0,.778*g,.251,.069);break;case"patch":t(Ie,.123,J,.279,.096,.083,.048),i(Ie,[-.22,J+.148,.197,.018],[.116,J,.288,.018],[.27,J-.103,.105,.018]);break;case"mask":case"gas":if(o(D==="gas"?ln:ss,0,J-.135,.257,.169,.105,.047),D==="gas")for(let G of Ve)t(Ie,G*.144,J-.157,.328,.073);break;case"rock":case"boulder":case"blocks":case"guard":case"round":case"gear":for(let G of Ve)a(G*2,G*O,.933*g,0),o(D==="blocks"?G===1?bt:ze:te?_n:Nh,G*Ae,me,.141,.185,.211,.209),a();(D==="guard"||D==="round")&&(t(Se,-Ae,me+.112,.26,.289,.369,.092),s(ze,-Ae,me+.112,.319,.246,.024,1.57));break;case"planets":case"stars":case"rocks":case"bubbles":case"orbit":case"cloud":case"crystal":case"balls":case"tesla":for(let G=0;G<5;G++){let Ce=G*1.257;a(4,0,1,0);let qe=Math.sin(Ce)*.574,lt=1+Math.sin(Ce*2)*.22,X=Math.cos(Ce)*.495;D==="orbit"?o(ct,qe,lt,X,.097,.137,.025,0,Ce):D==="crystal"||D==="stars"?c(D==="stars"?ze:ss,qe,lt,X,qe,lt+.32,X,.091):t({planets:gi,rocks:Nh,balls:Ni,cloud:_n}[D]||ss,qe,lt,X,.09+G*.009),a()}if(D==="tesla")for(let G of Ve){o(Ie,G*.32,1,-.214,.067,.371,.071);for(let Ce=0;Ce<4;Ce++)s(ai,G*.32,1.171+Ce*.061,-.214,.086,.017)}break;case"pack":case"basket":case"parcel":if(o(gi,0,.834*g,-.321,.331,.349,.167),o(ze,0,.828*g,-.487,.056,.355,.021),D==="basket")for(let G=-1;G<=1;G++)t(ln,G*.179,1.174,-.32,.111);D==="parcel"&&o(Zt,0,me,.346,.296,.195,.194);break;case"tablet":case"laptop":case"papers":case"books":case"tray":if(o(D==="papers"?It:is,0,me,.376,.329,.026,.206),D==="tray"){for(let G=-1;G<2;G++)t(ze,G*.167,me+.084,.397,.078);break}if(D==="books")for(let G=0;G<3;G++)o([bt,ze,ln][G],0,me+.062+G*.083,.381,.245,.04,.154,0,G*.14);else o(Ie,0,me+.186,.48,.268,.193,.034),o(D==="papers"?ct:ai,0,me+.183,.51,.236,.161,.016);break;case"teddy":t(gi,0,me,.363,.174,.197,.124),t(gi,0,me+.181,.38,.164);for(let G of Ve)t(Zt,G*.136,me+.298,.387,.073);t(ct,0,me+.174,.519,.071);break;default:{let G=D==="sweet"?Ni:D==="case"?Zt:D==="bag"?It:D==="lava"?bt:ze;if(a(2,Ae,.94*g,0),D==="case"||D==="bag")o(G,Ae,me-.176,.106,.131,.163,.266),s(Ie,Ae,me,.106,.103,.023,0,1.57),D==="bag"&&(o(bt,Ae,me-.168,.371,.06,.019,.01),o(bt,Ae,me-.168,.372,.018,.062,.01));else if(["rope","cog","lens","buoy"].includes(D))s(D==="buoy"?bt:ze,Ae,me+.127,.299,.198,D==="lens"?.025:.059,1.57);else if(D==="sign"||D==="stop"||D==="banner")o(Fh,Ae,me+.314,.214,.026,.431,.029),o(D==="stop"?bt:Se,Ae,me+.789,.221,.252,.174,.042);else if(D==="scroll")t(ct,Ae,me,.248,.077,.307,.083,.442);else if(D==="fan"||D==="palette"){t(ct,Ae,me+.077,.257,.206,.241,.044);for(let Ce=0;Ce<4;Ce++)t([bt,Se,ze,ln][Ce],Ae+Math.cos(Ce*1.57)*.131,me+.077+Math.sin(Ce*1.57)*.15,.302,.044)}else if(D==="yo")i(It,[Ae,me,.17,.009],[Ae+.097,.164,.339,.009]),t(Se,Ae+.097,.152,.334,.096);else if(t(G,Ae,me+.051,.259,.143),D==="skull"||D==="masks")for(let Ce of Ve)t(Ie,Ae+Ce*.062,me+.079,.387,.039);a()}}}function L(w){if(w===60){for(let g=-2;g<=2;g++)o(g%2?Se:Zt,g*.181,.516,0,.091,.486,.119),c(ze,g*.181,.943,0,g*.181,1.147,0,.099);o(gi,0,.454,.127,.556,.072,.036,0,0,.277)}else if(w===63){t(Se,0,.093,0,.53,.089,.557);for(let g=0;g<8;g++)t(13495376,.328*Math.sin(g),.148,.28*Math.cos(g),.156,.103,.154)}else if(w===64){o(Se,0,.392,0,.535,.393,.41),o(Ie,0,.345,.401,.227,.346,.047);for(let g of Ve)o(It,g*.296,.997,0,.399,.071,.478,0,0,-g*.617);o(bt,0,1.353,0,.081,.181,.031),o(bt,0,1.373,0,.184,.071,.03)}else if(w===65||w===62){for(let g=0;g<3;g++)t(g===1?Se:is,0,.092+.137*g,0,.529-.061*g,.111,.529-.061*g);if(w===65){for(let g=0;g<3;g++)s(g===1?ai:Se,0,.92,0,.429,.034,Rr/2,g*1.047);t(ss,0,.92,0,.207)}else{for(let g of Ve)o(Se,g*.321,.764,0,.051,.469,.062);t(ze,0,.812,0,.184,.238,.184);for(let g=0;g<3;g++)o(Ie,0,1.224+g*.117,0,.593-g*.159,.069,.409-g*.103)}}else if(w===61){for(let g of Ve)o(Zt,g*.326,.87,0,.097,.893,.109);r(ze,[[.891,.287],[.95,.3],[1.067,.211],[1.38,.176],[1.456,.01]]),t(Ie,0,.902,0,.087),o(Se,0,1.543,0,.434,.105,.256),c(Se,0,1.604,0,0,2.157,0,.456)}else if(w===66){o(Zt,0,.359,0,.514,.312,.361),t(Se,0,.634,0,.524,.281,.37);for(let g of Ve)o(ze,g*.336,.491,0,.041,.384,.362);o(ze,0,.537,.364,.082,.115,.044);for(let g=0;g<5;g++)t(ze,.329,.032+g*.042,.466,.117,.034,.117)}else{o(w===73?ln:Se,0,.379,0,.419,.212,.651);for(let g of Ve)for(let v of Ve)t(Ie,g*.409,.219,v*.419,.121,.221,.218),t(ze,g*.509,.219,v*.419,.034,.11,.107);if(w===73)o(ln,0,.24,.613,.536,.087,.244),o(Ie,0,.737,.24,.301,.168,.281),t(Se,0,.851,-.28,.243,.322,.202),t(ct,0,1.294,-.259,.235),t(ze,0,1.427,-.225,.301,.125,.271),h(1.294,-.067,.105,.047);else if(w===74)for(let g=-1;g<=1;g++)i(Ie,[0,.41,0,.025],[g*.229,1.197,0,.021]),t([Ni,ss,ze][g+1],g*.29,1.161+Math.cos(g)*.3,0,.205,.262,.216);else{for(let g of Ve)for(let v of Ve)i(Fh,[g*.24,.441,v*.416,.061],[g*.24,1.134,0,.059]);a(5,0,1.11,0),i(Fh,[0,.601,.381,.067],[0,1.11,0,.069],[0,1.782,-.637,.044]),t(Nh,0,1.791,-.633,.166),o(ze,0,.597,.354,.174,.112,.136),a()}}}if(n===77)y();else if([8,10,33,44,56,95].includes(n))m(n);else if([39,45,46,47,69].includes(n))p(n);else if([9,27,37].includes(n))T(n);else if([24,25,28,29,31,35].includes(n))A(n);else if([40,41,43,51,57,58,92,94,98].includes(n))E(n);else if(n>=60&&n<=66||[70,73,74].includes(n))L(n);else if(N[n])I(N[n]);else throw Error("Missing sculpt "+n);return l()}var q_,Oh=new Map;function Y_(){let n=new xr({antialias:!0,alpha:!0}),e=new _r,t=new Di(-1.36,1.36,1.36,-1.36,.1,30);t.position.set(0,1.75,7),t.lookAt(0,.9,0);let i=new Tr(16773074,2.4);return i.position.set(-4,8,6),e.add(i,new wr(16775935,9866180,2)),{renderer:n,scene:e,camera:t,actors:Jo(e,jo)}}function cd(n,e,t,i,s){let{renderer:r,scene:a,camera:o,actors:l}=q_??=Y_(),h=n.width;r.domElement.width!==h&&r.setSize(h,h,!1),l.start(),l.render(e,s,new gt().makeRotationY(i),t?15550563:3844351,{t:0},0),l.flush(),r.render(a,o);let c=n.getContext("2d");c.clearRect(0,0,h,h),c.drawImage(r.domElement,0,0)}function hd(n,e){let t=[...n.querySelectorAll("[data-model]")];function i(){let s=t.shift();if(!s?.isConnected)return;let r=+s.dataset.model,a=r+100*e;if(!Oh.has(a)){let o=document.createElement("canvas");o.width=o.height=112,cd(o,r,e,.43,1),Oh.set(a,o)}s.getContext("2d").drawImage(Oh.get(a),0,0),t.length&&requestAnimationFrame(i)}requestAnimationFrame(i)}function ud(n,e,t){let i=.42,s,r=()=>cd(n,e,t,i,2);n.onpointerdown=a=>{s=a.clientX,n.setPointerCapture(a.pointerId)},n.onlostpointercapture=()=>s=void 0,n.onpointermove=a=>{s!==void 0&&(i+=(a.clientX-s)*.014,s=a.clientX,r())},n.onkeydown=a=>{["ArrowLeft","ArrowRight"].includes(a.key)&&(i+=a.key==="ArrowLeft"?-.2:.2,r())},r(),n.focus()}var Ot=(n,e=!1)=>e?n>=22?30:24:n>=22?18:14,Ht=n=>n?13:7,Bh=(n,e)=>e?n%80*.35-14:n%80*.2-8;function kh(n,e){return Math.max(1,n===17?17-e*.04:n-(n-1)*e/400)}var zh=(n,e)=>e?Math.ceil(Math.hypot(Ot(n,!0)+1,14)):17,Z_=["School Playground","Shopping Centre","School Hall","Rooftop Rumble","Beach Excursion","Giant Staffroom","School Camp","Australian Outback","Medieval Castle","Trampoline Park","Airport","School Car Park"],dd=["Swings knock passing units aside","Escalators pull units up the central aisles","The stage collapses after 12 seconds","Mind the gaps between roofs","Waves pull teams toward the sea","Coffee spills erupt around the tables","Tree falls scatter nearby squads","Emus stampede through the centre","The castle gate gives way after 10 seconds","Bounce pads launch units","Conveyors move units sideways","Traffic sweeps along the central lane"],J_=["Regional Director","Inspector","Infinite Photocopier","Relief Teacher","School Bus","Megachicken","Curriculum Coordinator","Giant Kindergarten Teacher","IT Overlord","Education Minister"],pd=["Calls principals","Silences abilities","Copies allies","Changes role","Ploughs through crowds","Hatches chicks","Scrambles rivals","Throws squads","Hijacks bots","Cuts next budget"],j_=["School Wars","King of the Hill","Protect the Principal","Mystery Army","Evolution","Boss Rush","Battle Royale","Auction","Defend the School","Sudden Death","Clone Wars","Underdog","Draft"],md=["Claim 54 districts. Take turns choosing a target. Save your formation for defence. A final showdown on day two decides the championship.","Hold the centre for 15 seconds or lead on time.","Keep your gold-crowned Principal alive.","Your roster is drawn at lock-in. Placement and orders stay yours.","Survivors earn health and power. Reuse their unit type and slot.","Boss waves join both sides every 12 seconds. Survive longer than your rival.","Two roaming computer patrols attack both schools.","Bid on four elite recruits. Only the winner can deploy each lot. Basic staff stay available.","Blue defends the school for 45 seconds. Red must knock down the keep.","The safe zone shrinks every second.","Choose one unit type and fill your ranks.","Each consecutive defeat grants an extra 350 credits.","Alternate picks from a shared pool. Deploy only your three chosen types."];function gd(n){return n.revision=0,n.picks=[[],[]],n.bids=[0,0],n.actor=(n.round-1)%2,n.phase="",n.mode===4&&(n.round===1&&(n.lands=Array.from({length:54},(e,t)=>t%9===0?0:t%9===8?1:-1),n.build=[[],[]],n.garrisons={},n.started=Date.now(),n.last=n.started),n.phase="attack",n.target=-1),(n.mode===16||n.mode===11)&&(n.phase=n.mode===16?"draft":"bid",n.pool=Array.from({length:10},(e,t)=>n.mode===16?(n.round*13+t*7)%60:90+(n.round+t)%10),n.offer=0,n.lot=0),n}function xd(n,e,t,i=Date.now()){let s=structuredClone(n);if(!s.phase||e!==s.actor||!Number.isInteger(t))throw Error("Wait for the other school.");if(s.phase==="attack"){if(t===54){if(i-s.started<864e5)throw Error("Championship opens after 24 hours.");s.final=!0,s.map=30}else{if(t<0||t>=54||s.lands[t]===e)throw Error("Choose a neutral or rival district.");s.target=t,s.map=(t+22)%oi.length}for(let r of[0,1])s.bank[r]=Math.min(2400,s.bank[r]+Math.max(0,Math.floor((i-s.last)/6e5))*(25+s.build[r].length*5));s.last=i,s.phase=""}else if(s.phase==="draft"){if(!s.pool.includes(t))throw Error("Pick from the pool.");s.pool.splice(s.pool.indexOf(t),1),s.picks[e].push(t),s.pool.length===4&&(s.phase="")}else if(t===0)s.offer&&(s.picks[1-e].push(s.pool[s.lot]),s.bids[1-e]+=s.offer),s.offer=0,++s.lot===4&&(s.phase="");else if(t===1&&s.bids[e]+s.offer+50<=s.budget-200)s.offer+=50;else throw Error("Pass or keep 200 for deployment.");return s.actor=1-e,s.revision++,s}function Dr(n,e,t){return n.edition!==13&&t>=90?!1:n.mode===16||n.mode===11&&t>=90?n.picks[e].includes(t):!0}var Ta=["School staff","Students","Australia","Medieval","Ancient","Nordic","Fantasy","Undead","Pirates","Prehistoric","Future","Animals","Modern","Divine","Secret","Buildings","Custom","Warband","Science Fair","Mythic","Playground","Staffroom","Legends"],Pr=[[82,15,1.05,2.4,9,.85,70,"Front line"],[172,19,1.25,1.53,12,1.06,145,"Guard"],[58,18,5.5,1.82,15,.9,130,"Long range"],[76,12,4.6,1.8,13,.95,160,"Heals allies"],[315,40,1.7,1.35,17,1.48,315,"Heavy push"],[80,23,1.1,3.65,9,.88,125,"Rush"],[85,24,4.7,1.6,20,1,215,"Area burst"],[160,15,3.1,1.42,14,1.1,250,"Summons allies"],[245,0,0,0,20,1,65,"Blocks movement"],[165,18,6,0,15,1,190,"Watch tower"],[120,13,4,0,16,1,145,"Healing shrine"],[60,55,1,0,1,1,60,"One-use trap"],[220,0,0,0,60,1,245,"Recruitment hall"],[550,16,5,0,16,1.5,0,"Keep"],[185,0,0,0,20,1,110,"Protective field"],[95,0,0,0,20,1,95,"Income next round"],[74,21,1.1,2.7,10,.86,150,"Leaps to back line"],[160,26,1.35,2.25,14,1.28,235,"Charges & tramples"],[120,30,10,.75,30,1.38,230,"Siege lob"],[130,14,1.25,2.5,8,1.05,180,"Whirlwind"],[76,18,5,1.6,15,.98,175,"Chain zap"],[62,72,.9,3.1,1,.92,120,"Explodes"],[78,17,5,1.6,14,.95,155,"Freezes"],[110,8,4.5,1.6,15,1,160,"Shields allies"],[80,24,1,2.2,9,.8,140,"Teleports"],[84,17,4.2,1.8,13,.92,150,"Pulls enemies"],[95,16,1.1,2.4,10,.9,140,"Rages when hurt"],[72,10,4.4,1.7,26,.95,165,"Poison cloud"],[380,34,1.5,1.1,18,1.6,340,"Ground stomp"],[120,15,3.6,1.9,14,1,150,"Whistle stun"]],$_=[["PE Coach","School Nurse","Principal","Art Teacher"],["Class Clown","Prefect","Tablet Kid","Exchange Student"],["Bin Chicken","Kangaroo","Emu","Outback Giant"],["Squire","Royal Guard","Court Jester","Queen"],["Runner","Legionnaire","Oracle","Colossus"],["Raider","Shield Bearer","Storm Caller","Frost Giant"],["Goblin","Forest Sprite","Wizard","Dragon"],["Skeleton","Spectre","Necromancer","Bone Giant"],["Deckhand","Parrot","Captain","Sea Monster"],["Gatherer","Raptor","Stone Caller","Mammoth"],["Mini Bot","Hover Drone","Mechanic","Mech"],["Chicken","Cheetah","Gorilla","Elephant"],["Courier","Rescuer","Medic","Sky Drone"],["Cherub","Guardian","Thunder God","Titan"],["Rubber Duck","Printer Jam","Giant Stapler","The Superintendent"],["Barricade","Bell Tower","Shrine","Glue Trap","Staff Tent","Force Field","Treasury"]],K_=[[5,3,4,6],[0,1,2,5],[0,5,2,4],[0,1,2,7],[5,1,3,4],[0,1,6,4],[0,3,6,4],[0,5,7,4],[0,5,2,6],[0,5,6,4],[0,2,3,4],[0,5,1,4],[5,1,3,2],[3,1,6,4],[0,6,4,7],[8,9,10,11,12,14,15]];function wa(n,e,t,i,s,r,a,o=0){let[,,,,l,,h,c]=Pr[t];return{name:n,f:e,r:t,hp:i,dmg:s,speed:r,size:a,cd:l,cost:h,trait:c,range:Pr[t][2],look:o}}var nt=[...$_.flatMap((n,e)=>n.map((t,i)=>{let s=K_[e][i],[r,a,,o,,,]=Pr[s],l=Pr[s][5],h=wa(t,e,s,r+e%3*5,a+(s<8?e%3:0),o,l,i);return h.cost+=5*(e%3),h})),...[["Ninja",17,16,74,21,2.7,.86,140],["Berserker",17,19,130,14,2.5,1.05,195],["Jousting Knight",17,17,190,28,2.25,1.3,205],["Trebuchet",17,18,150,40,.7,1.42,200],["Volcano Kid",18,21,55,58,3,.92,150],["Tesla Teacher",18,20,76,17,1.6,.98,185],["Ride-on Mower",18,17,185,26,2.5,1.25,180],["Balloon Launcher",18,18,120,32,.85,1.3,170],["Frost Witch",19,22,85,21,1.6,.95,140],["Bubble Monk",19,23,110,8,1.6,1,160],["Blink Imp",19,24,85,24,2.2,.8,145],["Stone Giant",19,28,380,34,1.1,1.6,310],["Yo-yo Kid",20,25,84,17,1.8,.92,150],["Sugar Rush Kid",20,26,95,16,2.4,.9,140],["Stink Bomber",20,27,72,10,1.7,.95,155],["Hall Monitor",20,29,120,15,1.9,1,150],...["Substitute Teacher","Kindergarten Teacher","IT Technician","Deputy Principal","Canteen Lady","Librarian","Union Rep"].map((n,e)=>[n,21,[0,7,2,1,2,4,1][e],e===0?85:140,16,2,.98,[65,245,180,185,155,190,175][e]])].map(([n,e,t,i,s,r,a,o],l)=>{let h=wa(n,e,t,i,s,r,a,l%4);return h.cost=o,h})];nt.push(...J_.map((n,e)=>({...wa(n,22,[4,2,1,4,17,7,2,28,20,4][e],510+e*12,39,1.55,1.85,e%4),boss:e+1,cost:750+25*e,trait:pd[e]})));var _d=67,fd=wa("Keep",15,13,550,16,0,1.5),$o=["Advance","Hold","Left flank","Right flank","Weakest","Largest","Guard","Retreat","Delay 5s"],Vh=["None","Healing rain","Speed surge","Reinforcements","Duck drop"],oi=["Green Commons","Old Town","Glacier Gap","Sun Temple","Lava Run","Pine Hollow","Sky Islands","Grand Arena","Port Royale","Neon Plaza","Westside High","The Arcade","Red Centre","Staffroom","Twin Castles","Frozen Lake","Lava Crater","Muddy Oval","Cliffside Bridge","Thunder Plains","Jungle Ruins","Moon Base",...Z_],Lr=15,Q_=[{zones:[[0,0,4.3,"ice"],[-7,-4.5,1.6,"ice"],[7,4.5,1.6,"ice"]],blocks:[[-2.6,-5.8,.7],[2.6,5.8,.7]]},{zones:[[0,-4.3,1.7,"lava"],[0,4.3,1.7,"lava"],[-5.5,.6,1.15,"lava"],[5.5,-.6,1.15,"lava"]],blocks:[[0,0,.9]]},{zones:[[-2.5,-3,1.9,"mud"],[2.5,3,1.9,"mud"],[0,0,1.5,"mud"],[-7,4,1.4,"mud"],[7,-4,1.4,"mud"]],blocks:[]},{zones:[[0,-5.3,2.3,"pit"],[0,5.3,2.3,"pit"]],blocks:[],wind:!0},{zones:[],blocks:[[-2,-4,.8],[2,4,.8],[0,0,.6]],storm:!0},{zones:[[-3,4.6,1.5,"mud"],[3,-4.6,1.5,"mud"]],blocks:[[-1.8,-1.6,.6],[1.8,1.6,.6],[-1.8,3,.6],[1.8,-3,.6],[0,-6,.75],[0,6,.75]]},{zones:[],blocks:[[-2.5,-2.2,.9],[2.5,2.2,.9]],moon:!0}],Fi=["Skirmish","League","Siege","Conquest",...j_],Hh=["No upgrade","Research","Fortify","Supply"],vd=["Crown","Headband","Horns","Wizard hat"];function Ur(n){if(!n||!Number.isInteger(n.r)||n.r<0||n.r>7||![0,1,2,3].includes(n.look))throw Error("Choose a valid custom role.");for(let[t,i,s]of[["hp",40,360],["dmg",8,48],["speed",1,4],["size",.7,1.6]])if(!Number.isFinite(n[t])||n[t]<i||n[t]>s)throw Error("Invalid recruit stats");let e=wa(String(n.name||"Recruit").slice(0,20),16,n.r,n.hp,n.dmg,n.speed,n.size,n.look);e.cost=Math.ceil((40+n.hp*.49+n.dmg*3+n.speed*15+n.size*15+[0,26,60,80,50,15,95,140][n.r])/5)*5;for(let t of["tint","hair","gear","build","gait","mind","gift","bonus","eyes"])e[t]=Number.isInteger(n[t])&&n[t]>=0&&n[t]<=3?n[t]:0;return e.cost+=(e.gift?80:0)+(e.bonus?65:0)+(e.mind?25:0),e}function Ea(n,e=!1){let t=ev(n);return e&&(t.lanes=t.lanes.map(i=>i*2),t.blocks.forEach(i=>i.z*=1.7),t.zones.forEach(i=>{i.x*=1.65,i.z*=1.65,i.r*=1.45})),t}function ev(n){if(n>=22){let s=n-22,r=[],a=[];for(let o of[-1,1]){for(let l of[-4,4])r.push({x:o*(s===8?1:2.7),z:l,r:s===8?1.28:.74});[3,7,9,5].includes(s)&&a.push({x:o*4,z:o*2,r:1.42,k:s===3?"pit":s===9?"ice":"mud"})}return{blocks:r,zones:a,river:s===8,lanes:[0],wind:s===3}}if(n>=Lr){let s=Q_[n-Lr];return{river:!1,lanes:[-5,0,5],blocks:s.blocks.map(([r,a,o])=>({x:r,z:a,r:o})),zones:s.zones.map(([r,a,o,l])=>({x:r,z:a,r:o,k:l})),storm:!!s.storm,wind:!!s.wind,moon:!!s.moon}}let e=[],t=[2,4,6,8,14].includes(n),i=n===14?[0]:n===6?[-5,5]:[-5,0,5];for(let s of[-1,1])if(!t)for(let r=0;r<(n===7?1:3);r++)e.push({x:s*(1.6+(n+r)%3*.42),z:s*([-5,-1,4][r]+n%3-1),r:n===1||n===10?1.02:.72});return{river:t,lanes:i,blocks:e,zones:[]}}function Sa(n,e,t,i=!1){if(i&&[0,2,3,4,5,6,8,12,14,15,16,18,19,20,21,22,26,29].includes(n)){let s=1.68-Math.abs(Math.abs(e)-14-n%4)*.23-Math.abs(Math.abs(t)-9)*.29;if(s>0)return s}return n===23||n===24?Math.abs(e)<4&&Math.abs(t)<4?.54:0:[0,3,5,12,20].includes(n)?Math.max(0,1.25-Math.abs(Math.abs(e)-6)*.28-Math.abs(t-3)*.17):0}var Aa=["Standard","Low gravity","Everyone is enormous","Tiny armies","10\xD7 knockback","Explosive eliminations","Double speed","Random mutations","Zombie infection","Unlimited budget","Mystery modifier","One giant vs army","Reinforcement waves"],tv=["Tornado","Runaway bus","Volcano","Chicken invasion","Flash flood","UFO abduction","Lunch bell","Departmental inspection"];function Gh(n=0,e=0,t=1800,i=!0,s=0,r=!1,a=!0,o=!0){if(!Number.isInteger(s)||!Aa[s])throw Error("Invalid modifier");if(!Fi[n]||!oi[e]||![1e3,1800,3e3,5e3].includes(t))throw Error("Invalid rules");return gd({mode:n,careers:[{},{}],cuts:[0,0],streak:[0,0],map:e,budget:t,manual:!!i,rule:s,chaos:!!r,edition:13,tactics:o===!0,large:a===!0,surprise:n===7||r||s===10||s===7?crypto.getRandomValues(new Uint32Array(1))[0]:0,round:1,score:[0,0],bank:[0,0],tech:[0,0],fort:[0,0],lands:Array.from({length:24},(l,h)=>h%6===0?0:h%6===5?1:-1),target:8,done:!1})}var as=(n,e)=>n.rule===9?1e6:n.budget+n.bank[e]-(n.bids?.[e]||0)-(n.cuts?.[e]||0)+(n.mode===4?n.lands.filter(t=>t===e).length*35:0)+(n.mode===3?n.lands.filter(t=>t===e).length*45:0),Jt=(n,e)=>e===-1?Ur(n.custom):nt[e],Bs=n=>n.list.reduce((e,[t])=>e+Jt(n,t).cost,0)+(n.perk?200:0);function Wh(n,e,t){if(!n||!Array.isArray(n.list)||!n.list.length||n.list.length>(e.edition===13?96:80)||!Number.isInteger(n.power)||!Number.isInteger(n.perk)||!Vh[n.power]||!Hh[n.perk]||!Number.isInteger(n.at)||n.at<1||n.at>40)throw Error("Choose 1\u201396 units and valid orders.");if(e.rule===11&&!t&&(!Array.isArray(n.list[0])||n.list.length!==1||!Jt(n,n.list[0]?.[0])?.speed))throw Error("Deploy one mobile giant on Blue.");if(!e.manual&&n.power||n.perk&&![1,3,4].includes(e.mode))throw Error("That upgrade is disabled.");if(e.phase)throw Error("Complete the pre-battle choices first.");if(e.mode===14&&new Set(n.list.map(s=>s[0])).size!==1)throw Error("Choose only one unit type.");let i=new Set;for(let s of n.list){if(!Array.isArray(s)||s.length!==4||!s.every(Number.isInteger))throw Error("Invalid formation.");let[r,a,o,l]=s,h=a*100+o;if(!Dr(e,t,r)||!Jt(n,r)||!$o[l]||a<4||a>Ot(e.map,e.large)||o<-Ht(e.large)||o>Ht(e.large)||i.has(h)||(e.mode===2||e.mode===6||e.mode===12&&!t)&&a===Ot(e.map,e.large)&&!o)throw Error("Check placement and remove overlaps.");i.add(h)}if(Bs(n)>as(e,t))throw Error("Over budget.");return{school:String(n.school||"").slice(0,24),logo:String(n.logo||"").slice(0,4),taunt:String(n.taunt||"").slice(0,90),squads:n.list.map((s,r)=>[0,1,2,3].includes(n.squads?.[r])?n.squads[r]:0),list:n.list,custom:n.list.some(s=>s[0]===-1)?Ur(n.custom):null,power:n.power,at:n.at,perk:n.perk}}function yd(n,e,t,i={}){let s=JSON.parse(JSON.stringify(n));if(s.round++,t>=0&&s.score[t]++,[1,3,4].includes(n.mode))for(let r of[0,1]){let a=e[r],o=as(n,r)-Bs(a);s.bank[r]=Math.min(850,Math.floor(o*.25)+a.list.filter(l=>Jt(a,l[0]).r===15).length*125+(a.perk===3?300:0)+(t===r?75:125)),a.perk===1&&(s.tech[r]=Math.min(5,s.tech[r]+1)),a.perk===2&&(s.fort[r]=Math.min(5,s.fort[r]+1))}if(n.mode===1&&(s.done=Math.max(...s.score)>=3),n.mode===3){t>=0&&(s.lands[n.target]=t),s.done=[0,1].some(o=>s.lands.filter(l=>l===o).length>=13)||s.round>24;let r=s.lands.map((o,l)=>({t:o,i:l})).filter(o=>o.t===-1),a=r.length?r:s.lands.map((o,l)=>({t:o,i:l})).filter(o=>o.t!==(t<0?n.round%2:t));s.target=a[n.round*7%a.length].i,s.map=s.target%Lr}if(n.edition===13){for(let r of[0,1])s.cuts[r]=e[1-r].list.some(a=>a[0]===99)?150:0,s.streak[r]=t===1-r?n.streak[r]+1:0,n.mode===15&&(s.bank[r]=Math.min(1750,s.streak[r]*350)),n.mode===4&&(t===r&&n.target>=0&&(s.garrisons[n.target]=e[r].list.filter(a=>a[0]>=0&&a[0]<60).slice(0,4).map(a=>a[0]),s.lands[n.target]=r,s.build[1-r]=s.build[1-r].filter(a=>a!==n.target),s.build[r].push(n.target)),s.bank[r]+=s.build[r].reduce((a,o)=>a+[80,55,35][o%3],0),s.done=!!n.final||s.lands.filter(a=>a===r).length>=48||!!s.done);for(let r of i.roster||[]){let a=s.careers[r.i][r.key]??={name:r.name,kos:0,played:0,alive:0,deaths:0};a.played++,a.kos+=r.kills,a.alive=r.hp?a.alive+1:0,r.hp||a.deaths++,r.rival&&(a.rival=r.rival)}n.final&&(s.champion=t),s.done||gd(s)}return s}var Ir=(n,e)=>Math.max(-e,Math.min(e,n)),rs=n=>Math.round(n*1e3)/1e3;function Md(n,e,t=!0){let i=Ht(n.large),s=i+.6,r=n.large?Ot(n.map,!0)-1:13,a=zh(n.map,n.large),o=(n.surprise||0)+9931+n.round*397+n.map*31,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,{river:h,lanes:c,blocks:d,zones:u,storm:f,wind:_,moon:y}=Ea(n.map,n.large),m=[],p=[],T=[],A=[],E=[],N=[],I=[],L=[0,0],w=U=>U?1:-1,g=n.rule===10?[1,2,3,4,5,6,7,8,11,12][Math.floor(l()*10)]:n.rule||0,v=[],b=[],P=[],D=[],k=[],$=n.edition===13,F=[0,0],j=[],q=n.edition>=8,J=(U,Q,S=2,x=-1)=>{t&&v.push({tick:O,label:U,id:Q.id,x:Q.x,z:Q.z,rank:S,kind:x})},se=0,O=0,ye=-1,Le="Time limit",te=0;function oe(U,Q,S,x,M=0){let H=Math.round(Q.hp*(1+n.fort[U]*.06));if(Q.speed){let R=g===2?1.65:g===3?.55:g===7?.55+l()*1.25:1;Q={...Q,size:Q.size*R,speed:Q.speed*(g===6?2:g===7?.6+l()*1.4:1),dmg:g===7?Math.round(Q.dmg*R):Q.dmg},g===11&&!U&&!O&&(H*=12,Q.size*=2.6,Q.dmg*=5,Q.range+=2)}T.push({...Q,i:U,id:T.length,x:S,z:x,start:S,order:M,hp:H,max:H,next:O+Math.floor(l()*6),vx:0,vz:0,damage:0,kills:0,born:O,dir:U?-1:1,face:U?-1.571:1.571,y:0,vy:0,skill:0,rush:0,jump:null})}for(let U=0;U<2;U++){if(n.mode===4&&n.lands[n.target]===U)for(let[S,x]of(n.garrisons[n.target]||[]).entries())oe(U,nt[x],w(U)*r,-6+S*4,6);n.mode===6&&oe(U,{...nt[2],leader:!0,hp:410,speed:.55},w(U)*Ot(n.map,n.large),0,1),n.mode===12&&!U&&oe(U,{...fd,hp:850},-Ot(n.map,n.large),0),n.mode===2&&oe(U,fd,w(U)*Ot(n.map,n.large),0);let Q={};for(let[S,[x,M,H,R]]of e[U].list.entries()){if(!$){oe(U,Jt(e[U],x),w(U)*M,H,R);continue}n.mode===7&&(x=Math.floor(l()*60));let z=Jt(e[U],x),ue=Q[x]=(Q[x]||0)+1,pe=x+"."+ue,xe=n.careers[U][pe],He=xe?.alive||0,de=["Darren","Jules","Bev","Kiran","Val","Lee","Kim","Sam","Jess","Gus","Mel","Jo","Ash","Rory","Kit","Ali"][(x*11+ue*5+U*3+n.map%2+32)%16],be=1+Math.min(5,He)*(n.mode===8?.16:n.mode===4?.045:0),ke=z.mind||(ue+x+U)%4;oe(U,{...z,key:pe,title:xe?.name||de+" the "+z.name,veteran:He,mind:ke,squad:e[U].squads?.[S]||0,hp:Math.round(z.hp*be),dmg:Math.round(z.dmg*be)},w(U)*M,H,R),z.boss&&J(z.name+" enters the arena",T.at(-1),6)}}let he=(U,Q)=>(U.x-Q.x)**2+(U.z-Q.z)**2;function ee(U,Q,S,x=4){t&&N.push([O,U.x,U.z,Q.x,Q.z,U.i,S,x])}function Ae(U,Q){if(n.mode===9&&O%120===1&&T.length<220)for(let S of[0,1]){let x=nt[90+(n.round+Math.floor(O/120)+S)%10];oe(S,x,w(S)*8,0),J("Boss wave \xB7 "+x.name,T.at(-1),7)}if(n.mode===10)for(let S of[-1,1]){let x={x:Math.sin(O*.04)*6*S,z:S*(6-O%120*.1)};if(t&&j.push({...x,side:S,tick:O}),O%8===0)for(let M of G(Q,x,6))Ce(M,24),M.vz-=S*.4}n.map===30&&O===100&&J("Gates open",{x:0,z:0},6),n.map===24&&O===120&&J("Stage collapse",{x:0,z:0},7);for(let S of Q){if(!S.hp)continue;if(n.mode===13&&O%5===0&&Math.hypot(S.x,S.z)>kh(a,O)&&Ce(S,14),S.speed){if(S.mind&&O%4===0&&I.some(([z,ue,pe])=>z-O<7&&he(S,{x:ue,z:pe})<3)&&(S.vz+=S.z>0?-.45:.45),(S.leader||S.boss||S.veteran>=3)&&O%65===0)for(let z of G(U[S.i],S,9))z.rush=O+9;let R=Math.abs(S.x)<2;n.map===22&&R&&Math.abs(S.z-3*Math.sin(O*.15))<.7&&(S.vx+=.33*Math.sign(S.x||1)),n.map===23&&R&&(S.vz+=.07*Math.sign(S.x||1)),n.map===24&&O===120&&Math.abs(S.x)<4&&(S.vy=.65,Ce(S,32)),n.map===26&&O%80<14&&(S.vz+=.105),n.map===27&&O%60===0&&Math.abs(S.x)<4&&(Ce(S,19),S.vy=.48,ee(S,S,7)),n.map===28&&O%65===0&&R&&(S.stun=O+13,Ce(S,13)),(n.map===29||n.map===33)&&Math.abs(S.z-Bh(O,n.large))<.4&&R&&(S.vx+=.6,S.vy=.38,Ce(S,10)),n.map===30&&R&&O<100&&(S.x=w(S.i)*2),n.map===31&&!S.y&&O%20===0&&(S.vy=.69,S.vx+=S.dir*.48),n.map===32&&Math.abs(S.z)<2&&(S.vx+=.1*Math.sign(S.z||1))}if(S.gift&&O%56===1&&(S.gift===1&&(S.shield=35),S.gift===2&&(S.rush=O+18),S.gift===3))for(let R of G(U[S.i],S,6))R.hp=Math.min(R.max,R.hp+15);if(S.bonus&&O%74===4)for(let R of G(U[1-S.i],S,10))S.bonus===1&&(R.slow=O+20),S.bonus===2&&(R.stun=O+6),S.bonus===3&&(R.vy=.45);if(!S.boss||S.quiet>O||S.stun>O||O%65!==16)continue;let x=U[1-S.i].filter(R=>R.hp&&R.speed).sort((R,z)=>he(S,R)-he(S,z));if(!x[0])continue;let H=R=>{T.length<222&&oe(S.i,R,S.x,S.z)};switch(J(S.name+" \xB7 "+pd[S.boss-1],S,5),ee(S,S,8),S.boss){case 1:H(nt[2]);break;case 2:for(let R of x.slice(0,8))R.skill=R.quiet=O+32;break;case 3:{let R=G(U[S.i],S,36).find(z=>!z.boss&&z.speed);R&&H({...R,key:null,hp:R.max,threat:null,target:null,dead:null});break}case 4:{let R=nt[Math.floor(l()*60)];S.r=R.r,S.range=R.range,S.dmg=R.dmg*2,S.speed=R.speed,S.f=R.f;break}case 5:S.rush=O+34,S.vx=-w(S.i)*2;break;case 6:for(let R=0;R<4;R++)H(nt[44]);break;case 7:for(let R=0;R+1<Math.min(10,x.length);R+=2){let z=x[R],ue=x[R+1];[z.x,ue.x]=[ue.x,z.x],[z.z,ue.z]=[ue.z,z.z]}break;case 8:for(let R of G(x,S,9))me(R,S,22,2.4);break;case 9:{let R=x.find(z=>z.f===10);R&&T.length<222&&(H(nt.find(z=>z.name===R.name)||nt[40]),Ce(R,R.hp));break}}}}function me(U,Q,S,x=0,M=Q){if(U.hp<=0)return;(y||g===1)&&(x*=1.5),g===4&&(x*=10),q&&Q.size>=1.45&&Q.speed&&U.speed&&he(Q,U)<7&&O>=(Q.toss||0)&&(Q.toss=O+50,x+=2.3,t&&(U.throws??=[]).push({tick:O,k:Q.id}),J(Q.name+" throws "+U.name,U,6));let H=Math.max(1,Math.round(S*(1+n.tech[Q.i]*.065)*(U.guard?.65:1)*(U.r===1?.84:1)));if(U.shield>0){let z=Math.min(U.shield,H);if(U.shield-=z,H-=z,!H){U.hit=O;return}}t&&b.push([O,Q.id,U.id,Math.min(H,U.hp)]),$&&U.i!==Q.i&&(U.threat=Q.id),Q.damage+=Math.min(H,U.hp),U.hp=Math.max(0,U.hp-H),U.hit=O;let R=Math.sqrt(he(U,M))||1;if(U.speed&&(U.vx+=x*(U.x-M.x)/R/U.size,U.vz+=x*(U.z-M.z)/R/U.size,x>.3&&(U.vy=Math.min(g===1||g===4?.95:y?.8:.55,Math.max(U.vy,x*.3/U.size)))),!U.hp){if($&&(U.leader||U.boss||U.name==="Principal"))for(let z of T)z.i===U.i&&z.hp&&z.speed&&he(z,U)<15&&(z.vx+=w(z.i)*.6,z.stun=O+6);Q.kills++,U.dead=O,E.push([O,Q.id,U.id]),te++}}let G=(U,Q,S)=>U.filter(x=>x.hp>0&&he(x,Q)<S);function Ce(U,Q,S=-2){U.hp<=0||(t&&b.push([O,S,U.id,Math.min(U.hp,Q)]),U.hp=Math.max(0,U.hp-Q),U.hit=O,U.hp||(U.dead=O,E.push([O,S,U.id]),te++))}let qe=U=>u.find(Q=>he(U,Q)<Q.r*Q.r),lt=U=>{let Q=qe(U);return Q?.k==="mud"?.5:Q?.k==="ice"?1.15:1};function X(U,Q,S,x){if(U.r===17)if(U.rush>O){U.rush=0,ee(U,Q,9,6);for(let M of G(S,Q,1.8))M!==Q&&me(M,U,Math.round(U.dmg*.8),1.3);me(Q,U,U.dmg*2+Math.floor(l()*6),2.3)}else me(Q,U,U.dmg+Math.floor(l()*4),.35);else if(U.r===18){let M=O+6+Math.round(Math.sqrt(he(U,Q))*.9);I.push([M,Q.x,Q.z,U]),ee(U,Q,5,M-O)}else if(U.r===19){ee(U,U,10);for(let M of G(S,U,(x+.35)**2))me(M,U,U.dmg+Math.floor(l()*3),.4)}else if(U.r===20){let M=[Q],H=Q,R=U.dmg;ee(U,Q,6,3),me(Q,U,R,.12);for(let z=0;z<2;z++){let ue=null,pe=10.3;for(let xe of S)xe.hp>0&&!M.includes(xe)&&he(H,xe)<pe&&(pe=he(H,xe),ue=xe);if(!ue)break;R=Math.round(R*.7),ee(H,ue,6,3),me(ue,U,R,.12,H),M.push(ue),H=ue}}else if(U.r===21){ee(U,U,7,7);for(let M of G(S,U,6.5))me(M,U,U.dmg,1.7);U.hp=0,U.dead=O}else if(U.r===22)ee(U,Q,14,4),me(Q,U,U.dmg+Math.floor(l()*3),.1),Q.slow=O+45;else if(U.r===25){if(ee(U,Q,17,5),me(Q,U,U.dmg+Math.floor(l()*3),0),Q.speed&&Q.hp>0){let M=Math.sqrt(he(U,Q))||1;Q.vx+=(U.x-Q.x)/M*.75/Q.size,Q.vz+=(U.z-Q.z)/M*.75/Q.size}}else U.r===26?(me(Q,U,Math.round((U.dmg+Math.floor(l()*4))*(U.rage?1.6:1)),.2),U.rage&&(U.next=O+(U.cd>>1))):U.r===27?(m.push([O+60,Q.x,Q.z,U]),ee(U,Q,19,5),ee(Q,Q,24,65)):U.r===28?me(Q,U,U.dmg+Math.floor(l()*5),.6):me(Q,U,U.dmg+Math.floor(l()*4),.16)}let Xt=U=>Math.round(U*100)/100;function st(){t&&A.push(T.map(U=>[U.x,U.z,U.hp,U.dir,U.hit??-10,U.strike??-10,Xt(U.face),Xt(U.y),(U.jump?1:U.rush>O?2:0)|(U.rage?4:0)|(U.stun>O?8:0)|(U.slow>O?16:0)|(U.shield>0?32:0)]))}for(st(),O=1;O<=600;O++){let U=[[],[]];for(let x of T)x.hp>0&&U[x.i].push(x);if(g===12&&O%85===0&&O<360)for(let x of[0,1])for(let M=-2;M<=2&&T.length<($?222:194);M++)oe(x,nt[(O+M+7)%60],w(x)*r,M*2),M||J("Reinforcements arrive",T.at(-1),4);if(n.chaos&&O%68===28){let x=(Math.floor(l()*8)+n.round)%8,M=T.filter(H=>H.hp&&H.speed);if(M.length){let H=M[Math.floor(l()*M.length)];if(J(tv[x],H,8,x),x===3)for(let R=0;R<20&&T.length<($?222:194);R++)oe(R%2,nt[44],w(R%2)*7,R%10-5);for(let R of M){let z=he(H,R)<16;x===0&&z&&(R.vx+=(H.z-R.z)*.36+.3,R.vz+=(R.x-H.x)*.36,R.vy=.78,R.stun=O+9),x===1&&Math.abs(R.z-H.z)<1.6&&(R.vx+=2,R.vy=.65,Ce(R,25)),x===2&&z&&(ee(R,R,8,8),Ce(R,38)),x===4&&(R.vz+=1,R.slow=O+26),x===5&&R===H&&(R.vy=1,R.hide=O+28,R.stun=O+28),x===6&&[1,20].includes(R.f)&&(R.vx=w(R.i)*2,R.rush=O+24,R.order=0),x===7&&[0,21].includes(R.f)&&(R.stun=O+22)}}}if(f){if(O%50===40){let x=U[0].concat(U[1]);if(x.length){let M=x[Math.floor(l()*x.length)];p.push([O+12,M.x,M.z]),ee(M,M,22,12)}}for(let x=p.length;x--;){let[M,H,R]=p[x];if(M!==O)continue;p.splice(x,1);let z={x:H,z:R,i:0};ee(z,z,23,6);for(let ue of T)if(ue.hp>0&&he(ue,z)<3){let pe=Math.sqrt(he(ue,z))||1;ue.speed&&(ue.vx+=(ue.x-H)/pe*.6,ue.vz+=(ue.z-R)/pe*.6,ue.vy=.45),Ce(ue,35)}}}for(let x of[0,1]){let M=e[x];if(M.at*10===O){if(M.power===1)for(let R of U[x])R.hp=Math.min(R.max,R.hp+43),ee(R,R,3);if(M.power===2&&(L[x]=O+70),M.power===3)for(let R of[-2,0,2])oe(x,nt[4],w(x)*r,R);if(M.power===4&&U[1-x].length&&U[x].length){let R=U[1-x][Math.floor(l()*U[1-x].length)],z=U[x][0];ee(z,R,4);for(let ue of U[1-x])he(R,ue)<12&&me(ue,z,68,1.05)}}for(let R=I.length;R--;){let[z,ue,pe,xe]=I[R];if(z!==O||xe.i!==x)continue;I.splice(R,1);let He={x:ue,z:pe,i:x};ee(He,He,7,6);for(let de of G(U[1-x],He,4))me(de,xe,xe.dmg,.95,He)}for(let R=m.length;R--;){let[z,ue,pe,xe]=m[R];if(xe.i===x){if(O>=z)m.splice(R,1);else if(O%5===0)for(let He of G(U[1-x],{x:ue,z:pe},2.6))me(He,xe,4,0,{x:ue,z:pe})}}let H=U[x].filter(R=>R.r===14);for(let R of U[x])R.guard=H.some(z=>he(R,z)<12&&z!==R)}let Q=U.flat();$&&Ae(U,Q);for(let x=0;x<Q.length;x++){let M=Q[O%2?x:Q.length-x-1];if(!M.hp)continue;if((M.r===7||M.r===12)&&O%66===0&&O<=330&&T.length<($?222:194)&&oe(M.i,nt[M.r===7?28:4],M.x,M.z+.4),M.jump){let[fe,B,re,K,ce,we]=M.jump,Me=(O-fe)/B;if(Me>=1){M.x=rs(ce),M.z=rs(we),M.jump=null,M.y=M.vy=0,M.next=O+3,ee(M,M,8,5);for(let Ye of G(U[1-M.i],M,2.6))me(Ye,M,Math.round(M.dmg*1.5),.55)}else M.x=rs(re+(ce-re)*Me),M.z=rs(K+(we-K)*Me),M.y=6.4*Me*(1-Me);continue}if(M.stun>O)continue;if(q&&M.f!==16&&O%72===18&&!(M.quiet>O)){let fe=U[1-M.i].filter(re=>re.hp&&re.speed).sort((re,K)=>he(M,re)-he(M,K)),B=fe[0];if(B)switch(M.name){case"Principal":M.strike=O;for(let re of G(U[M.i],M,30))re.rush=O+16;J("Principal \xB7 Motivational speech",M);break;case"PE Coach":M.rush=O+18;break;case"Class Clown":for(let re of G(fe,M,14))re.stun=O+9;J("Class Clown \xB7 Look over here!",M);break;case"Substitute Teacher":l()<.45&&(M.vx=w(M.i)*1.6,J("Wrong classroom!",M));break;case"Kindergarten Teacher":for(let re=-1;re<=1&&T.length<($?222:194);re++)oe(M.i,{...nt[4],name:"Tiny helper",size:.52,hp:28,dmg:7},M.x,M.z+re*.5);break;case"IT Technician":{let re=T.find(K=>!K.hp&&K.i===M.i&&K.f===10&&!K.reboot);re&&T.length<($?222:194)&&(re.reboot=!0,oe(M.i,nt.find(K=>K.name===re.name),M.x,M.z),J("IT \xB7 Reboot complete",M,4))}break;case"Deputy Principal":B.stun=O+19,B.hide=O+19,J(B.name+" sent to detention",B,4);break;case"Canteen Lady":k.push({x:B.x,z:B.z,tick:O}),J("Slippery lunch!",B,3,8);break;case"Librarian":for(let re of fe.slice(0,4))re.skill=O+36,re.quiet=O+36;J("Quiet in the library",M);break;case"Union Rep":for(let re of G(U[0].concat(U[1]),M,25))re.stun=O+12;J("Stop work meeting",M);break}}if(M.r===26&&!M.rage&&M.hp<M.max*.5&&(M.rage=!0,ee(M,M,18,8)),!M.dmg)continue;let H=null,R=1/0,z=U[1-M.i];if(M.r===3||M.r===10)for(let fe of U[M.i])fe.hp>0&&fe.hp<fe.max&&he(M,fe)<M.range**2&&fe.hp/fe.max<R&&(H=fe,R=fe.hp/fe.max);if(!H&&M.r!==10)for(let fe of z){if(!fe.hp||fe.hide>O)continue;let B=he(M,fe),re=B*(M.order===4?.3+fe.hp/160:M.order===5?1/fe.size**2:1);if($&&(fe.id===M.threat&&(re*=.56),M.mind===1&&fe.range>3&&(re*=.55),M.mind===2&&T[fe.target]?.hp&&T[fe.target].range>3&&(re*=.35),M.mind===3&&U[M.i][0]?.target===fe.id&&(re*=.65)),n.tactics&&M.speed&&M.i!==fe.i){let K=T[fe.target];M.range<3&&K?.hp&&K.i===M.i&&K.id!==M.id&&(K.range>3||K.hp<K.max*.4)&&he(M,K)<36&&(re*=.42),(M.order===2||M.order===3||M.r===16)&&fe.range>3&&(re*=.57),M.range>3&&fe.hp<=M.dmg&&B<M.range*M.range&&(re*=.45),fe.id===M.target&&(re*=.89)}re<R&&(R=re,H=fe)}if(!H)continue;$&&(M.target=H.id);let pe=M.order===1&&O<200||M.order===8&&O<50;if(M.r===16&&O>=M.skill&&!pe){let fe=null,B=6.25;for(let re of z){let K=re.hp>0?he(M,re):0;K>B&&K<49&&(B=K,fe=re)}if(fe){let re=Math.sqrt(B),K=Ir(fe.x-(fe.x-M.x)/re*.7,Ot(n.map,n.large)+.6),ce=Ir(fe.z-(fe.z-M.z)/re*.7,s);M.jump=[O,9,M.x,M.z,K,ce],M.skill=O+75,M.face=Math.atan2(K-M.x,ce-M.z),M.dir=K>M.x?1:-1;continue}}if(M.r===24&&O>=M.skill&&!pe){let fe=H;for(let re of z)re.hp>0&&he(M,re)<81&&re.hp<fe.hp&&(fe=re);H=fe;let B=Math.sqrt(he(M,H));B>2.2&&B<9&&(M.hide=O+12,ee(M,M,16,5),M.x=rs(Ir(H.x+(H.x-M.x)/B*.8,Ot(n.map,n.large)+.6)),M.z=rs(Ir(H.z+(H.z-M.z)/B*.8,s)),M.face=Math.atan2(H.x-M.x,H.z-M.z),M.skill=O+60,M.next=O+M.cd,M.strike=O,ee(M,M,16,5),me(H,M,Math.round(M.dmg*1.6),.5))}if(M.r===23&&O>=M.skill){let fe=U[M.i].filter(B=>B.hp>0&&B!==M&&!(B.shield>0)&&he(M,B)<20&&B.dmg).sort((B,re)=>B.hp/B.max-re.hp/re.max||B.id-re.id).slice(0,3);for(let B of fe)B.shield=60,ee(M,B,15,5);fe.length&&(M.skill=O+60)}if(M.r===28&&O>=M.skill){let fe=G(z,M,7);if(fe.length){M.skill=O+50,M.strike=O,ee(M,M,20,7);for(let B of fe)me(B,M,Math.round(M.dmg*.8),1.4),B.stun=O+10}}if(M.r===29&&O>=M.skill){let fe=G(z,M,13);if(fe.length>=2){M.skill=O+70,ee(M,M,21,8);for(let B of fe)B.stun=O+22}}if(M.r===17&&O>=M.skill&&!pe){let fe=Math.sqrt(he(M,H));fe>2.6&&fe<9&&(M.rush=O+30,M.skill=O+95)}let xe=Math.sqrt(he(M,H)),He=M.range+.18*H.size+Math.max(0,Sa(n.map,M.x,M.z,n.tactics)-Sa(n.map,H.x,H.z,n.tactics))*.6;if(xe<=He&&O>=M.next)if(M.next=O+M.cd,M.strike=O,M.i===H.i)H.hp=Math.min(H.max,H.hp+M.dmg*2),ee(M,H,3);else if(M.r>=16)X(M,H,z,He);else if(ee(M,H,M.r===6?2:1),M.r===11||M.r===6){for(let fe of z)he(fe,H)<(M.r===11?5:3)&&me(fe,M,M.dmg,.44);M.r===11&&(M.hp=0,M.dead=O)}else me(H,M,M.dmg+Math.floor(l()*4),M.r===4?1.05:.16);if(!M.speed)continue;let de=H.x,be=H.z;if((M.order===2||M.order===3)&&M.x*w(M.i)>1.3&&O<110&&(de=0,be=(M.order===2?-1:1)*(n.tactics?i-1-M.id%3*.6:6)),$){if(M.mind===1&&Math.abs(M.x)>4&&M.order===0&&(be=M.id%2?4:-4),M.mind===2&&M.range>3&&M.hp<M.max*.45&&d.length){let fe=d[M.id%d.length];fe.gone||(de=fe.x+w(M.i),be=fe.z)}M.mind===3&&M.hp<M.max*.24&&O<140&&(de=w(M.i)*10),n.mode===5&&Math.hypot(M.x,M.z)>2&&(de=0,be=0),M.order===6&&O<90&&(de=w(M.i)*4,be=M.id%(i*2+1)-i)}M.order===7&&M.hp<M.max*.3&&O<170&&(de=w(M.i)*r);let ke=n.tactics&&M.i!==H.i&&M.range>3&&xe<He*.49&&!(M.rush>O)&&M.order===0&&n.mode!==5&&O<275&&(!h||Math.abs(M.x)>3);if(ke&&(de=M.x+(M.x-H.x),be=M.z+(M.z-H.z),Math.abs(de)>Ot(n.map,n.large)&&(de=M.x,be=M.z+(M.z>0?-3:3))),h&&Math.abs(M.x)>1.1&&M.x*de<=0){let fe=c.reduce((B,re)=>Math.abs(re-M.z)<Math.abs(B-M.z)?re:B);be=fe,Math.abs(M.z-fe)>1&&(de=w(M.x>0?1:0)*1.35)}else h&&Math.abs(M.x)<=1.1&&(be=c.reduce((fe,B)=>Math.abs(B-M.z)<Math.abs(fe-M.z)?B:fe));let Fe=de-M.x,Ee=be-M.z,$e=Math.sqrt(Fe*Fe+Ee*Ee)||1;if(n.tactics&&$e>.5&&(!h||Math.abs(M.x)>3)){let fe=Fe/$e,B=Ee/$e,re=0;for(let K of d){if(K.gone)continue;let ce=K.x-M.x,we=K.z-M.z,Me=ce*fe+we*B,Ye=ce*B-we*fe,Ct=K.r+.5;Me<=0||Me>Math.min($e,Ct+1.2)||Math.abs(Ye)>Ct||(re+=(Ye>=0?1:-1)*(Ct-Math.abs(Ye))*1.35)}re&&(Fe=fe-B*re,Ee=B+fe*re,$e=Math.hypot(Fe,Ee))}let Ke=M.order===1&&O<200||M.order===8&&O<50||M.order===6&&Math.abs(M.x-M.start)>3&&O<140;if((ke||xe>He||n.mode===5&&Math.hypot(M.x,M.z)>2.6)&&!Ke){let fe=M.speed*.1*(L[M.i]>O?1.55:1)*(M.rush>O?2.6:1)*(M.slow>O?.4:1)*(M.rage?1.5:1)*(u.length?lt(M):1);ke&&(fe*=.56),n.tactics&&M.name==="Mammoth"&&xe>3&&xe<8&&(fe*=1.28),M.x+=Fe/$e*fe,M.z+=Ee/$e*fe}ke&&(Fe=H.x-M.x,Ee=H.z-M.z),Math.abs(Fe)>.08&&(M.dir=Fe>0?1:-1),t&&(Fe||Ee)&&(M.face=Math.atan2(Fe,Ee))}for(let x of Q){if(!x.hp||!x.speed||x.jump)continue;(x.vy||x.y)&&(x.y=Math.max(0,x.y+x.vy),x.vy=x.y?x.vy-(g===1?.035:.07):0),_&&x.speed&&(x.vz+=O%240<120?.012:-.012);let M=Math.abs(x.vx)+Math.abs(x.vz);q&&(O%4===0&&!(x.trip>O)&&!x.y&&T.some(R=>R.i===x.i&&R.dead&&O-R.dead<32&&he(x,R)<.4)&&(x.trip=O+50,x.stun=O+6,x.vy=.25,x.vx=x.dir*.47,J(x.name+" trips over a teammate",x,3)),k.some(R=>O-R.tick<42&&he(R,x)<3)&&(x.vx+=.21*x.dir,x.vz+=.11),x.y===0&&M>.16&&Sa(n.map,x.x,x.z,n.tactics)>.2&&(x.vx+=Math.sign(Math.abs(x.x)-6)*Math.sign(x.x)*.13,x.vz+=Math.sign(x.z-3)*.1),M>.55&&(x.flight=Math.max(x.flight||0,M),x.stun=Math.max(x.stun||0,O+4)),Math.abs(x.x+x.vx)>Ot(n.map,n.large)+.6&&(x.vx*=-.75),Math.abs(x.z+x.vz)>s&&(x.vz*=-.75)),x.x+=x.vx,x.z+=x.vz;let H=y?.72:u.length&&qe(x)?.k==="ice"?.86:.55;x.vx*=H,x.vz*=H;for(let R of Q){if(x===R||!R.hp||Math.abs(x.x-R.x)>1.7||Math.abs(x.z-R.z)>1.7)continue;let z=(x.size+R.size)*.32,ue=he(x,R);if(n.tactics&&x.i===R.i&&R.speed&&M<.25&&ue>z*z&&ue<(z+.36)**2){let He=.032*(z+.36-Math.sqrt(ue));x.x+=(x.x-R.x)*He,x.z+=(x.z-R.z)*He}if(ue>=z*z)continue;let pe=Math.sqrt(ue)||.01,xe=(z-pe)*(R.speed?.36:.88);q&&M>.65&&R.speed&&!(R.chain>O)&&(R.vx+=x.vx*.85,R.vz+=x.vz*.85,R.vy=.38,R.chain=O+8,Ce(R,7)),x.x+=xe*(x.x-R.x)/pe,x.z+=xe*((x.z-R.z)/pe||.09)}for(let R of d)if(!R.gone&&he(x,R)<(R.r+.28)**2){q&&M>.38&&(x.vx*=-1.4,x.vz*=-1.4,x.vy=.32);let z=x.x-R.x,ue=x.z-R.z+(x.z>=R.z?.18:-.18),pe=Math.sqrt(z*z+ue*ue)||1;x.x=R.x+z/pe*(R.r+.29),x.z=R.z+ue/pe*(R.r+.29)}for(let R of u)if(!(he(x,R)>=R.r*R.r)&&(R.k==="lava"&&O%5===0&&Ce(x,5),R.k==="pit"))if(M>.26)Ce(x,x.hp,-1);else{let z=x.x-R.x,ue=x.z-R.z,pe=Math.sqrt(z*z+ue*ue)||1;x.x=R.x+z/pe*(R.r+.02),x.z=R.z+ue/pe*(R.r+.02)}x.hp&&(h&&Math.abs(x.x)<1&&!c.some(R=>Math.abs(x.z-R)<1.35)&&(M>.33?(x.hp=0,x.dead=O,E.push([O,-1,x.id]),te++):x.x=Math.sign(x.x||1)*1.02),x.x=rs(Ir(x.x,Ot(n.map,n.large)+.6)),x.z=rs(Ir(x.z,s)))}for(;se<E.length;){let[x,M,H]=E[se++],R=T[H];if(g===5){ee(R,R,8,6);for(let z of G(T,R,5))z.vy=.5,z.vx+=(z.x-R.x)*.5,z.vz+=(z.z-R.z)*.5,Ce(z,32)}if(g===8&&M>=0&&R.speed&&T.length<($?222:194)&&(oe(T[M].i,nt[28],R.x,R.z),J("Infection spreads",R)),q){for(let z of d)!z.gone&&he(z,R)<5&&(z.gone=!0,P.push({tick:O,x:z.x,z:z.z}),J("Property damage!",z,4));for(let z of[...c])h&&c.length>1&&Math.abs(R.x)<2&&Math.abs(z-R.z)<1.7&&(c.splice(c.indexOf(z),1),D.push({tick:O,z}),J("Bridge down!",{x:0,z},6))}}let S=U.map(x=>x.reduce((M,H)=>M+(H.hp>0&&(n.mode===2?H.r===13:H.dmg||H.r===12)?H.hp:0),0));if(q)for(let x of T)x.born===O&&x.hp&&n.mode!==2&&x.dmg&&(S[x.i]+=x.hp);if(n.mode===5){let x=U.map(M=>M.filter(H=>H.hp&&H.speed&&he(H,{x:0,z:0})<9).length);x[0]!==x[1]&&F[+(x[1]>x[0])]++,t&&j.push([...F]),(Math.max(...F)>=150||O===600||(!S[0]||!S[1])&&F[0]!==F[1])&&(S=[...F],O<600&&(S[+(F[0]>F[1])]=0))}if(n.mode===6&&(S=U.map(x=>x.find(M=>M.leader)?.hp||0)),n.mode===12&&(S[0]=T[0].hp,O===450&&S[0]&&(S[1]=0)),O%2===0&&st(),!S[0]||!S[1]||O===600){ye=S[0]===S[1]?-1:S[0]>S[1]?0:1,(!S[0]||!S[1])&&(Le=n.mode===2?"Keep fell":"Last squad standing"),n.mode===5&&(Le="Hill control \xB7 "+F.map(x=>x/10+"s").join(" \u2013 ")),n.mode===6&&(Le="Principal protection"),n.mode===12&&(Le=S[0]?"School defended":"School fell"),O%2&&st();break}}let it=T.reduce((U,Q)=>U.damage>=Q.damage?U:Q);return{result:{...$?{roster:T.filter(U=>U.key).map(U=>({key:U.key,i:U.i,name:U.title,hp:U.hp,kills:U.kills,rival:T[U.threat]?.title||""}))}:{},winner:ye,reason:Le,tick:O,fallen:te,mvp:it.name,star:it.i,damage:it.damage,kills:it.kills,alive:[0,1].map(U=>T.filter(Q=>Q.i===U&&Q.hp>0).length)},all:T,frames:A,timeline:j,events:E,bursts:N,show:v,hits:b,broken:D,wreck:P,rule:g}}var cs=document.querySelector("canvas"),ks=new xr({canvas:cs,alpha:!0,antialias:!0,powerPreference:"low-power"}),ds=new _r,vn=new Di(-17,17,11,-11,.1,180);ds.add(new wr(16775661,9012155,1.9));var Bn=new Tr(16772040,2.2);Bn.position.set(-16,35.2,16);ds.add(Bn);Bn.castShadow=!0;Object.assign(Bn.shadow.camera,{left:-36,right:36,bottom:-29,top:29,near:1,far:84});Bn.shadow.camera.updateProjectionMatrix();Bn.shadow.mapSize.set(1024,1024);Bn.shadow.normalBias=.048;Bn.shadow.bias=-45e-5;var Da=2791423,fs=16730208,at=2433861,Oi=16773317,Be=16761912,ut=16776698,Or=[Da,fs],nv=new yr(.5,1,4,12).scale(1,.5,1),Yh=new va(1,1),iv=new yr(.5,.6,2,8).scale(1,.62,1);{let n=Yh.attributes.position;for(let e=0;e<n.count;e++){let t=1+.13*Math.sin(e*12.9898)*Math.cos(e*4.1414);n.setXYZ(e,n.getX(e)*t,n.getY(e)*t,n.getZ(e)*t)}Yh.computeVertexNormals()}var Ud=[new Ns,new br(1,0),new br(1,2),new _a(1,1,14),new Mr(1,1,1,18),new ya(.8,.2,8,24).rotateX(Math.PI/2),nv,Yh,iv],bd=new Ma({flatShading:!0}),sv=new Ma({transparent:!0,opacity:.38,depthWrite:!1}),Ca=new Qt,Sd=new je;function jh(n,e=bd,t=Ud){let i=t.map(s=>{let r=new vr(s,e,n);return r.castShadow=r.receiveShadow=e===bd,r.count=0,r.frustumCulled=!1,ds.add(r),r});return{collection:i,clear(){for(let s of i)s.count=0},flush(){for(let s of i)if(s.count)for(let r of[s.instanceMatrix,s.instanceColor])r.clearUpdateRanges(),r.addUpdateRange(0,s.count*r.itemSize),r.needsUpdate=!0},putM(s,r,a=0){let o=i[a];o.count>=n||(o.setMatrixAt(o.count,r),o.setColorAt(o.count++,Sd.set(s)))},put(s,r,a,o,l,h,c,d=0,u=0,f=0,_=0){let y=i[d];y.count>=n||(Ca.position.set(r,a,o),Ca.scale.set(l,h,c),Ca.rotation.set(_,f,u),Ca.updateMatrix(),y.setMatrixAt(y.count,Ca.matrix),y.setColorAt(y.count++,Sd.set(s)))}}}var Ua=Jo(ds,jo),rv=new Map(nt.map((n,e)=>[n.name,e])),Zh=1,On=jh(6400),St=jh(16e3),zs=jh(600,sv),wt,cn,yn="home",li=0,Qo=0,tn=0,nn=.73,Mn=1,hn=[0,0];var av=null,en=1,ov=[8767828,13086328,11919093,16039014,7359334,6662229,9620884,15052136,13674349,5273493,8896374,11511002,14584148,14269068,9553265,15135480,5588815,7323466,9225834,6262618,4168266,12105412],Nd={15:["radial-gradient(ellipse at 60% 80%,#f4fbff 0%,#bfe3f5 40%,#7aa6d6)",15398655,2.3],16:["radial-gradient(ellipse at 60% 85%,#ff9a3c 0%,#a3324a 38%,#2b1630)",16751196,2.4],17:["linear-gradient(#6f7c96,#aab7c9 60%,#c7d1dc)",14673648,1.6],18:["radial-gradient(ellipse at 60% 80%,#ffe7b0 0%,#9fd3f0 45%,#5aa0d8)",16773328,2.3],19:["radial-gradient(ellipse at 50% 70%,#6b6f9a 0%,#3a3d63 45%,#1b1c35)",12043007,1.5],20:["radial-gradient(ellipse at 60% 80%,#f6ffb0 0%,#77c08a 40%,#2d6b56)",16774082,2.1],21:["radial-gradient(ellipse at 50% 60%,#3a3f74 0%,#15173a 50%,#07081a)",14542591,2.5]};function Xh(n,e,t,i){let s=On.put,r=i===16?3812143:7819331;if(i===16){s(r,n,.7*t,e,.14*t,1.4*t,.14*t,4);for(let h of[-1,1])s(r,n+h*.22*t,1.15*t,e,.07*t,.6*t,.07*t,4,-h*.7),s(16742959,n+h*.42*t,1.36*t,e,.06*t,.06*t,.06*t,2);return}if(i===20){for(let h=0;h<5;h++)s(h%2?9071173:7755834,n+h*.04*t,(.3+h*.42)*t,e,.15*t,.44*t,.15*t,4,-.08);for(let h=0;h<7;h++){let c=h/7*Math.PI*2;s(h%2?3116874:4630618,n+.2*t+Math.cos(c)*.45*t,2.15*t,e+Math.sin(c)*.45*t,.9*t,.06*t,.22*t,8,.45,-c)}s(7031338,n+.2*t,2.05*t,e,.12*t,.12*t,.12*t,2);return}let a=i===2||i===15,o=a?2977370:i===12?16756532:i===19?2775624:2589282,l=a?4164204:i===12?16761694:i===19?3633498:4957018;s(r,n,.45*t,e,.14*t,.9*t,.14*t,4),s(Fn(r,.2,at),n,.05*t,e,.24*t,.1*t,.24*t,4),[[1.05,.78,1.05,o],[1.55,.64,.95,l],[2,.48,.85,o]].forEach(([h,c,d,u],f)=>{a||el.push([On.collection[3].count*16+12,n,h*t]),s(u,n,h*t,e,c*t,d*t,c*t,3,0,f*.4),a&&s(ut,n,(h+.2)*t,e,c*.55*t,d*.45*t,c*.55*t,3,0,f*.4)})}function wd(n,e,t,i,s=.24){On.put(i,n,s,e,t,t*1.15,t,7,.2,n*3.1+e),On.put(Fn(i,.25,at),n+t*.55,.08,e+t*.3,t*.35,t*.3,t*.35,7,0,e)}function Td(n,e,t,i){let s=On.put;s(Oi,n,t*.5,e,1.55,t,1.5),s(i,n,t+.38,e,1.38,1.2,1.38,3,0,.4),s(at,n,t*.34,e+.76,.44,t*.68,.04),s(Be,n+.5,t*.64,e+.76,.29,.38,.05)}function lv(n,e){let t=On.put,{x:i,z:s,r,k:a}=n;if(a==="ice"){t(12577275,i,.012,s,r,.02,r,4),t(15268095,i-r*.2,.024,s-r*.15,r*.55,.01,r*.4,4);for(let o=0;o<7;o++){let l=o*.9+i;t(9422045,i+Math.cos(l)*r*.45,.03,s+Math.sin(l)*r*.45,r*.7,.006,.03,0,0,l)}}if(a==="lava"){t(2958896,i,.03,s,r*1.12,.06,r*1.12,4),t(16734751,i,.045,s,r,.06,r,4),t(16758858,i,.06,s,r*.6,.05,r*.6,4);for(let o=0;o<10;o++){let l=o/10*Math.PI*2;t(2958896,i+Math.cos(l)*r*1.05,.12,s+Math.sin(l)*r*1.05,.22,.2,.22,7,o)}for(let o=0;o<4;o++)t(3877675,i+Math.cos(o*1.9)*r*.5,.08,s+Math.sin(o*1.9)*r*.5,.25,.04,.18,8,0,o)}if(a==="mud"){t(7228466,i,.012,s,r,.02,r*.85,4);for(let o=0;o<5;o++)t(o%2?5913638:8675391,i+Math.cos(o*1.3)*r*.5,.028,s+Math.sin(o*1.3)*r*.45,r*.3,.012,r*.24,4);t(9287625,i+r*.2,.034,s-r*.2,r*.22,.005,r*.16,4)}if(a==="pit"){[[1,5918790],[.93,3813954],[.8,2235699],[.62,1380906],[.4,723224]].forEach(([o,l],h)=>t(l,i,.012+h*.004,s,r*o,.02,r*o,4));for(let o=0;o<22;o++){let l=o/22*Math.PI*2,h=i+Math.cos(l)*r,c=s+Math.sin(l)*r;t(o%2?9076076:7234391,h,.08,c,.3,.22,.3,7,o)}for(let o=0;o<9;o++){let l=Math.PI*(Math.sign(s)>0?1.15:.15)+o*.09,h=i+Math.cos(l)*(r+.4)*(Math.sign(s)>0,1),c=s+Math.sin(l)*(r+.4);Math.abs(c)>7.8||t(La,h,.35,c,.05,.7,.05,4)}}}var $h=!1,Gt=(n,e,t)=>Sa(n,e,t,$h),el=[],Nt=!1,rt=14,Bt=7;function Bi(n,e,t=0,i=0,s=!1,r=[],a=[],o=!1){$h=o,el.length=0,Nt=s,rt=Ot(n,Nt),Bt=Ht(Nt);let l=Bt-7;Jh=0,os=-1,ds.children[0].intensity=1.9,ks.shadowMap.enabled=en===1&&e!=="home";let h=Nd[n];document.body.style.background=h&&e!=="home"?h[0]:"",Bn.color.set(h&&e!=="home"?h[1]:16772040),Bn.intensity=h&&e!=="home"?h[2]:2.2,wt=n,cn=Ea(n,Nt),yn=e,Qo=t,li=i,Mn=1,nn=e==="deploy"?.71:.74,tn=e==="deploy"?.14:0,hn=[0,0],On.clear();let c=On.put,d=ov[n]??[9555558,11516620,14001011,9015471,16768146,13799528,6665582,14983513,7777896,8871914,11647438,8489112][n-22];if(e==="home"){for(let u of[-1,1]){let f=u*2.02,_=u<0?4901631:16732265;for(let[y,m,p,T]of[[-.72,1.66,.22,_],[-.42,1.83,.48,1516356],[-.18,1.86,.1,_],[-.08,1.84,.13,3360374],[0,1.58,.04,5268881]])c(T,f,y,0,m,p,m,4);for(let y=0;y<24;y++){let m=y*Math.PI/12;c(y%3?9017534:_,f+1.7*Math.sin(m),.01,1.7*Math.cos(m),.16,.04,.063,0,0,m)}}On.flush();return}for(let u=0;u<=rt;u++)for(let f=0;f<=Bt;f++){let _=u*2-rt,y=f*2-Bt,m=cn.river&&_===0,p=Gt(n,_,y);c(m?n===4?16737079:n===6?8945349:3520732:d+(u+f)%2*197122,_,p-.36-(m?.26:0),y,2.005,.71,2.005),c(7754858,_,p-1.13,y,2,1.02+(u*13+f*11)%6*.14,2)}if(cn.river){for(let u of cn.lanes)if(!a.some(f=>f.z===u)){for(let f=-3;f<=3;f++)c(f%2?13010264:14855016,f*.44,.025,u,.4,.15,2.7);for(let f of[-1,1])for(let _ of[-1,1])c(7623242,f*1.31,.28,u+_*1.35,.2,.6,.2)}}if(e!=="home"){for(let u of cn.blocks)if(!r.some(f=>f.x===u.x&&f.z===u.z)){if([23,24,25,30,32].includes(n)){c(15448708,u.x,.63,u.z,1.3,1.28,.45),c(4083817,u.x,1.49,u.z,1.56,.2,.56);for(let f of[-1,1])c(8905727,u.x+f*.32,.89,u.z+.24,.5,.66,.08);continue}if(n===0){for(let f of[-1,1])c(9458989,u.x+f*.46,.39,u.z,.14,.77,.17);c(16234343,u.x,.78,u.z,1.29,.14,.74),c(4351875,u.x,.96,u.z,.57,.23,.4);continue}if(n===7){for(let f=-1;f<=1;f++)c(16767378,u.x,.55,u.z+f*.53,.17,1.1,.41);c(9458989,u.x,.64,u.z,.25,.2,1.65);continue}if([1,10,11].includes(n))Td(u.x,u.z,1.6,14769489);else if(n===5)Xh(u.x,u.z,1.4,n);else if(n===20){c(12037524,u.x,.75,u.z,u.r*.8,1.5,u.r*.8,4),c(13616554,u.x,.05,u.z,u.r*1.1,.12,u.r*1.1,8),c(13616554,u.x+.1,1.6,u.z,u.r*.95,.2,u.r*.95,0,.18);for(let f=0;f<4;f++)c(4168266,u.x+Math.cos(f*1.6)*u.r*.82,.3+f*.32,u.z+Math.sin(f*1.6)*u.r*.82,.14,.22,.14,2)}else n===21?(c(14672878,u.x,0,u.z,u.r,u.r*.9,u.r,2),c(8378111,u.x,.4,u.z,u.r*1.01,.12,u.r*1.01,4),c(at,u.x,1.2,u.z,.04,.8,.04,4),c(16730208,u.x,1.62,u.z,.08,.08,.08,2)):n===19?(wd(u.x,u.z,u.r,6119283),c(13224406,u.x,1.5,u.z,.04,1.6,.04,4),c(Be,u.x,2.32,u.z,.08,.08,.08,2)):wd(u.x,u.z,u.r,n===3?11302982:n===15?12575474:n===16?2958896:7830917);n===16&&c(16738858,u.x,.5,u.z+u.r*.6,.05,.6,.04,0,.4)}for(let u of cn.zones||[])lv(u,n);if(n<15||![16,21].includes(n))for(let u=0;u<70;u++){let f=u*9.73%(2*rt)-rt,_=u*5.17%(2*Bt+1)-Bt-.5;if([...cn.zones||[],...cn.blocks].some(m=>(f-m.x)**2+(_-m.z)**2<(m.r+.3)**2))continue;let y=Gt(n,f,_);c(Fn(d,.22,at),f,y+.08,_,.07,.2,.07,3,.2,u),c(Fn(d,.12,at),f+.09,y+.06,_+.03,.05,.14,.05,3,-.3,u),u%6===0&&c([16773544,16752578,ut][u%3],f-.05,y+.17,_,.05,.05,.05,2)}if(n===16||n===21)for(let u=0;u<24;u++){let f=u*9.73%26-13,_=u*5.17%14-7;n===21?c(9999784,f,.01,_,.35+u%3*.15,.08,.35+u%3*.15,5):c(2958896,f,.06,_,.12,.1,.12,7,u)}if(n===17)for(let u of[-1,1]){for(let f of[-1.2,1.2])c(ut,u*(rt+.4),1.6,f,.07,3.2,.07,4);c(ut,u*(rt+.4),1.2,0,.07,2.4,.07,4,Math.PI/2)}}for(let u of[-1,1]){for(let f=0;f<rt;f++){let _=2*f-rt+1,y=u*(Bt+1.4);if(u===-1&&[1,9,10,11,13].includes(n))Td(_,y,1.2+f%3*.54,f%2?fs:Da);else if(n===21)f%3===0?(c(14672878,_,0,y,.8,.75,.8,2),c(8378111,_,.35,y+.5,.25,.18,.08,2)):c(9999784,_,.1,y,.45,.35,.45,7,f);else if(n===17&&u>0&&f>1&&f<12)for(let m=0;m<3;m++)c(m%2?14278118:12633812,_,.2+m*.3,y+m*.35,1.9,.3,.4);else u<0||f<2||f>11?Xh(_,y,.58+f*17%7*.12,n):c(n===15?15135480:5016934,_,.15,y,.5,.38,.53,7,0,f)}for(let f of[1-Bt,0,Bt-1])c(at,u*(rt+1),1.3,f,.1,3,.11),c(u<0?Da:fs,u*(rt+1)+.62,2.39,f,1.2,.78,.08),c(Be,u*(rt+1),2.9,f,.14,.14,.14,1)}if(n>=22)for(let u of[-11,-5,5,11])if([23,24,25,27,30,32,33].includes(n)){let f=n===25?6:n===30?4:3;c(n===30?9737884:14269607,u,f/2,-10-l,5,f,3),c(5257301,u,f,-10-l,5.3,.3,3.2);for(let _=-2;_<=2;_++)for(let y=.7;y<f;y+=1.3)c(7130850,u+_*.89,y,-8.47-l,.63,.89,.09);if(n===30)for(let _=-2;_<=2;_++)c(8817047,u+_,f+.4,-9-l,.61,.65,.66)}else n===22?(c(Be,u,1,-8-l,1.45,.16,4,0,0,0,.46),c(fs,u,1.14,-9-l,.21,2.28,.22)):n===26&&Xh(u,-9-l,1.6,20);for(let u=-rt;u<=rt;u+=3){let f=1.8+Math.sin(u*1.77+n)*.8+Math.cos(u*.43)*.55,_=[15,21,31].includes(n);[1,9,10,11,13,23,24,25,27,30,32,33].includes(n)||(c(_?9219274:4806266,u,.1,-Bt-5,3,f,2.1,7,0,u*.27),c(_?15925247:Fn(d,.45),u,f*.61,-Bt-5,2.14,f*.5,1.66,7,0,u*.27)),(!cn.river||Math.abs(u)>2)&&c(6440282,u,-1.41,Bt+.42,1.56,.7+f*.14,.66,7,0,0,u*.07)}if(e==="deploy"){for(let u of[-1,1])for(let f=-Bt;f<=Bt;f++)for(let _=4;_<=rt;_++){let y=us(u*_,f);c(u<0?2188171:10043736,u*_,(y-.12)/2,f,.995,y+.24,.995),c(u<0?5881323:15761536,u*_,y+.07,f,.89,.025,.89)}for(let u=-Bt;u<=Bt;u++)c(ut,0,.18,u,.08,.08,.55)}On.flush()}var tl=new gt,Ed=new gt,Ad=new gt,Fd=new Un,nl=new on,Od=new W,Bd=new W,hs=new W,Cd=[Be,Oi,9563581,16750933,ut,9559549,14584575,9625762,15706187,16499821,6356978,Be,13500277,16764738,16360918,16763972,16497407,14212582,8257456,13220095,16769126],Ra=14673646,La=9067068,il=8386303,Br=12578815,Na=10132134,Ia=Oi,Rd=16757672,cv={22:3,23:6,24:2,25:1,26:7,27:8,28:9,29:5},hv=new Set([0,1,4,5,16,17,19,24,26,28]),uv=new Set([2,6,7,20,22,23]),fv=new Set([25,27,29]),dv=new Set([0,1,4,17,28]),pv=new Set([3,6,7,22]);function mv(n,e,t,i,s,r,a){tl.compose(Od.set(n,e,t),Fd.setFromEuler(nl.set(s,i,r,"YXZ")),Bd.set(a,a,a))}function le(n,e,t,i,s,r,a,o=0,l=0,h=0,c=0,d=St){Ed.compose(Od.set(e,t,i),Fd.setFromEuler(nl.set(l,h,c,"XYZ")),Bd.set(s,r,a)),Ad.multiplyMatrices(tl,Ed),d.putM(n,Ad,o)}function Ko(n,e,t,i,s,r,a,o,l=0,h=6,c=0){hs.set(0,-1,0).applyEuler(nl.set(o,0,l,"XYZ"));let d=hs.x,u=hs.y,f=hs.z,_=c+r/2;return le(n,e+d*_,t+u*_,i+f*_,s,r,a,h,o,0,l),[e+d*(c+r),t+u*(c+r),i+f*(c+r)]}var zt=(n,e,t,i,s,r,a=r,o=0,l=0)=>Ko(n,e[0],e[1],e[2],r,s,a,t-Math.PI/2,i,o,l);function Fr(n,e,t,i,s,r){let a=t-Math.PI/2;hs.set(0,-1,0).applyEuler(nl.set(a,0,i,"XYZ"));let o=s/2,l=e[0]+hs.x*o,h=e[1]+hs.y*o,c=e[2]+hs.z*o;le(n,l,h,c,r,s,r,3,a+Math.PI,0,-i)}var Id=(n,e,t,i=2)=>le(n,e[0],e[1],e[2],t,t,t,i);function qh(n,e,t,i,s,r,a,o=!1){let l=n.r,h=a.t;if(l===0||l===1){zt(at,e,t,i,.12,.07,.07,4),zt(Be,e,t,i,.05,.3,.08,8,.1);let c=zt(Ra,e,t,i,.46,.1,.035,0,.12);Fr(Ra,c,t,i,.12,.07),Id(Be,e,.06)}else if(l===2){let c=zt(at,e,t,i,.42,.13,.13,4,-.06);le(r,c[0],c[1],c[2],.1,.1,.1,2),zt(s,e,t,i,.18,.2,.22,8,.02),zt(r,e,t,i,.04,.22,.24,0,.12)}else if([3,6,7,20,22,23].includes(l)){zt(La,e,t+.2,i,1,.055,.055,4,-.32),zt(Be,e,t+.2,i,.06,.09,.09,4,.58);let c=zt(La,e,t+.2,i,.001,.01,.01,0,.7);if(l===22){Fr(Br,c,t+.2,i,.34,.12);for(let d of[-1,1])le(Br,c[0]+d*.08,c[1]-.02,c[2],.05,.18,.05,3,0,0,d*.6)}else l===23?(le(10479871,c[0],c[1]+.08,c[2],.18,.18,.18,2),le(Be,c[0],c[1]+.08,c[2],.17,.17,.17,5,.3+h*.003)):(Id(l===3?6946718:l===6?Be:l===7?13073919:il,[c[0],c[1]+.05,c[2]],.17),le(r,c[0],c[1]+.05,c[2],.16,.16,.16,5,h*.004))}else if(l===4){zt(La,e,t,i,.78,.06,.06,4,-.1);let c=zt(at,e,t,i,.001,.01,.01,0,.62);le(7172736,c[0],c[1],c[2],.44,.28,.28,8,t,0,Math.PI/2),le(r,c[0],c[1],c[2],.46,.08,.3,0,t)}else if(l===5||l===24){zt(at,e,t,i,.1,.06,.06,4);let c=zt(l===24?14137599:Ra,e,t,i,.26,.07,.03,0,.08);Fr(l===24?14137599:Ra,c,t,i,.1,.05)}else if(l===16){zt(at,e,t,i,.16,.06,.06,4),zt(Be,e,t,i,.03,.17,.12,4,.14);let c=zt(16054527,e,t,i,.66,.06,.025,0,.16);Fr(16054527,c,t,i,.1,.045)}else if(l===19){zt(La,e,t,i,.55,.05,.05,4,-.05);let c=zt(at,e,t,i,.001,.01,.01,0,.42);le(Ra,c[0],c[1],c[2],.05,.32,.24,8,t,0,i)}else if(l===25){if(a.swing>.05)return;for(let c of[-1,1])le(c<0?r:s,e[0]+c*.04,e[1]-.12,e[2],.13,.04,.13,4,0,0,Math.PI/2)}else if(l===26){let c=zt(ut,e,t,i,.5,.04,.04,4,-.05);le(16736162,c[0],c[1],c[2],.26,.05,.26,4,Math.PI/2+t),le(ut,c[0],c[1],c[2]+.03,.17,.17,.17,5,Math.PI/2+t+h*.01)}else if(l===27){if(a.swing>.2)return;le(7061306,e[0],e[1]-.05,e[2],.22,.22,.22,2),le(at,e[0],e[1]+.08,e[2],.06,.06,.06,4),le(11992954,e[0],e[1]+.16,e[2],.05,.05,.05,1,h*.05)}else if(l===28)le(Na,e[0],e[1],e[2],.32,.3,.32,7,h*2e-4);else if(l===29&&o){le(11039807,e[0],e[1]+.08,e[2]+.06,.3,.38,.03,8),le(ut,e[0],e[1]+.06,e[2]+.08,.24,.28,.02);for(let c=0;c<3;c++)le(8029864,e[0],e[1]+.13-c*.07,e[2]+.095,.16,.015,.01)}}function gv(n,e,t,i,s,r){let a=s.t;if(n===0)for(let o of[-1,0,1])le(Be,.21*o,e+.5,0,.135,.34,.135,3);if(n===1){le(i,0,e+.2,0,.42,.09,.38,4);for(let o=0;o<2;o++)le(i,.04*o,e+.18-o*.05,-.32-o*.12,.1,.08,.3,8,-.5-o*.3)}if(n===2)for(let o of[-1,1])le(ut,o*.3,e+.4,0,.13,.28,.13,3,0,0,-o*.6),le(ut,o*.42,e+.56,0,.08,.22,.08,3,0,0,-o*1.05);if(n===3&&(le(t,0,e+.25,0,.47,.05,.47,4),le(t,0,e+.58,-.02,.37,.69,.37,3,-.19),le(i,0,e+.31,0,.42,.08,.42,4),le(Be,0,e+.34,.2,.08,.08,.03,1)),n===4){le(at,0,e+.06,.05,.42,.07,.36,4);for(let o of[-1,1])le(4936035,o*.12,e+.06,.2,.15,.13,.08,4,Math.PI/2),le(il,o*.12,e+.06,.24,.11,.09,.03,4,Math.PI/2)}if(n===5&&(le(2502746,0,e+.25,-.02,.44,.16,.42,4),le(2502746,0,e+.17,.2,.36,.04,.22,8),le(Be,0,e+.29,.21,.1,.1,.03,2)),n===6&&le(Be,0,e+.5+Math.sin(a*.004)*.04,0,.3,.3,.3,5),n===7)for(let o=0;o<7;o++){let l=o/7*Math.PI*2;le([16736162,8250367,16769126][o%3],Math.cos(l)*.15,e+.32,Math.sin(l)*.15-.03,.1,.3,.1,3,Math.sin(l)*.6,0,-Math.cos(l)*.6)}if(n===8){le(6120560,0,e-.06,.16,.34,.24,.16,2),le(at,0,e-.12,.3,.1,.1,.12,4,Math.PI/2);for(let o of[-1,1])le(10479792,o*.11,e+.05,.24,.1,.1,.04,4,Math.PI/2)}n===9&&(le(Na,0,e+.17,.05,.46,.2,.38,7,.2),le(Na,-.12,e+.34,-.06,.18,.16,.16,7))}function xv(n,e,t,i,s=0){let r=n.r,a=i.seat?0:Math.sin(i.phase)*(i.move?.75:0),o=i.move&&!i.seat?Math.abs(Math.sin(i.phase))*.06:0,l=Math.sin(i.t*.004+n.id)*.012,h=(n.build===1?1.34:1.16)+o+l+s,c=i.swing,d=i.air>.15?Math.sin(i.t*.04)*.9:0,u=i.act&8,f=s+o,_=Fn(e,.35,at);if(r===23)le(e,0,.42+f,0,.5,.84,.46,3),le(t,0,.12+f,0,.5,.05,.46,4);else for(let F of[-1,1]){let j=i.seat?-1.35:i.act&1?-.6+F*.4:F*a+d*F,q=i.seat?F*.35:0,J=Ko(at,F*.145,.44+f,0,.17,.34,.2,j,q);le(e,J[0],J[1]+.03,J[2]+.05,.22,.15,.32,2),le(_,J[0],J[1]-.02,J[2]+.05,.23,.04,.33,8)}if(le(at,0,.5+f,0,.36,.2,.28,2),le(e,0,.7+f,0,.35,.46,.28,2),le(at,0,.52+f,0,.5,.1,.37,8),le(Be,0,.52+f,.18,.09,.07,.03,0),le(t,0,.94+f,0,.17,.17,.17,5),le(t,0,.82+f,.13,.26,.08,.06,8),dv.has(r))for(let F of[-1,1])le(r===28?Na:t,F*.3,.92+f,0,.22,.14,.24,r===28?7:2),le(Be,F*.3,.98+f,0,.06,.06,.06,1);if(pv.has(r)||r===23){let F=.15+(i.move?.25:0)+Math.sin(i.t*.005+n.id)*.06;le(_,0,.66+f,-.2-F*.15,.46,.64,.05,8,F)}if((r===3||r===23)&&(le(ut,0,.7+f,.15,.08,.24,.04),le(ut,0,.72+f,.15,.24,.08,.04)),r===29&&le(16742959,0,.72+f,.02,.08,.58,.32,0,0,0,.75),r===20){le(4936035,0,.78+f,-.2,.3,.36,.16,8),le(14060090,0,1.08+f,-.22,.07,.42,.07,4);let F=.16+.05*Math.sin(i.t*.05);le(il,0,1.32+f,-.22,F,F,F,1,i.t*.01);for(let j=0;j<3;j++)le(14060090,0,.95+j*.11+f,-.22,.2,.2,.2,5)}if(r===24){for(let F=0;F<4;F++)le(e,Math.sin(i.t*.006+F)*.06,.55+f+F*.06,-.2-F*.1,.06,.06,.12,6,.8);Fr(e,[0,.8+f,-.6],-.3,0,.14,.1)}let y=r!==21,m=hv.has(r),p=uv.has(r),T=fv.has(r),A=m?-.35-2.2*c*c:p?-1.45+.35*c:T?c>0?-2.6+1.7*(1-c):-.6:-.4,E=.86+f,N=u?-.2+Math.sin(i.t*.02)*.4:i.seat?-1.1:r===21?-2.9:r===19&&c>0?-1.5:i.act&1?-2.6:y?A+(i.move&&!p?a*.3:0):-a,I=u?-.2-Math.sin(i.t*.02)*.4:i.seat?-1.1:r===21?-2.9:r===4||r===28?A:r===1||r===29?-.9:r===19&&c>0?-1.5:i.act&1?-2.6:r===5||r===24?A*.7:a*.8-(p?.6:0)+d,L=r===19&&c>0?1.15:u?.9:.29,w=r===28?.2:.15,g=Ko(e,-.3,E,.02,w,.42,w+.04,N,-L),v=Ko(e,.3,E,.02,w,.42,w+.04,I,L);if(le(t,...g,.15,.15,.15,2),le(t,...v,.15,.15,.15,2),qh(n,g,N,-L,e,t,i),(r===5||r===19||r===24||r===28)&&qh(n,v,I,L,e,t,i),r===29&&qh(n,v,I,L,e,t,i,!0),r===1&&(le(t,v[0]+.04,v[1]+.06,v[2]+.12,.46,.54,.1,8),le(e,v[0]+.04,v[1]+.06,v[2]+.17,.3,.32,.04,2),le(Be,v[0]+.04,v[1]+.06,v[2]+.2,.1,.1,.05,2)),r===17){let F=-1+.25*c;zt(Be,g,F,-.1,.12,.2,.2,3,-.05);let j=zt(n.f===18?14277081:Be,g,F,-.1,1.7,.08,.08,4,-.4);Fr(n.f===18?3645514:e,j,F,-.1,.42,.14)}if(r===21){let F=.08+.05*Math.abs(Math.sin(i.t*.07+n.id));le(3947080,0,h+.68,.05,.5,.5,.5,2),le(16742959,0,h+.96,.05,.22,.2,.22,3),le(Be,0,h+1.12,.05,F,F,F,1,i.t*.02)}le(Ia,0,h-.2,0,.12,.12,.12,4),le(Ia,0,h,.01,.36,.355,.33,2);for(let F of[-1,1])le(Ia,F*.18,h+.01,-.01,.07,.11,.06,2),le(Rd,F*.12,h-.09,.27,.07,.04,.03,2);if(le(Fn(Ia,.15,Rd),0,h-.04,.33,.06,.06,.06,2),n.gear===1||n.boss)for(let F=0;F<4;F++)le(t,0,.83-F*.18,-.27-F*.06+Math.sin(i.t*.009-F)*.055,.55+F*.055,.23,.09);if(n.gear===2&&le(t,0,.63,-.33,.48,.58,.25,8),n.gear===3)for(let F of[-1,1])le(at,F*.38,h,0,.19,.29,.3,2);if(n.eyes)for(let F of[-1,1])(F===1||n.eyes!==3)&&le(at,F*.142,h+.035,.37,.12,.12,.025,n.eyes===2?0:5);if(n.hair)for(let F=-2;F<=2;F++)le(6043691,F*.112,h+.25,n.hair===3?.27:-.19,.16,.27,.17,n.hair===1?3:2);n.build===3&&le(Ia,0,h,-.14,.49,.44,.46,2),n.build===2&&le(e,0,.68,0,.76,.58,.48,8);let b=cv[r]??(n.f===16?n.look:n.f===18?4:n.f%4),P=b===6||b===9;P||le(e,0,h+.19,-.035,.406,.288,.36,2),r!==16&&!P&&b!==5&&b!==3&&le(t,0,h+.22,.19,.6,.08,.34,8);let D=(i.t*.001+n.id*.37)%4<.08?.03:1,k=i.hit>.3||u,$=c>.3||i.act&4;for(let F of[-1,1])le(ut,F*.142,h+.035,.27,.137,.15*D,.111,2),le(at,F*.13,h+.045,.33,k?.09:.055,k?.02:.071*D,.035,k?0:2,0,0,k?F*.6:0),k||le(ut,F*.12,h+.07,.345,.02,.02,.01,1),le(at,F*.14,h+.14,.3,.13,.028,.03,0,0,0,$?-F*.35:F*.1);if(le(at,0,h-.13,.29,k||c>.5?.12:.1,k||c>.5?.07:.03,.04,k||c>.5?2:0),r===29&&le(14277081,.03,h-.13,.36,.05,.05,.12,4,Math.PI/2),r===16){le(at,0,h-.07,.16,.38,.14,.12,8);for(let F=0;F<3;F++)le(t,Math.sin(i.t*.012+F)*.05,h+.2-F*.04,-.28-F*.2,.12,.07,.22,8)}if(gv(b,h,e,t,i,r),u)for(let F=0;F<3;F++){let j=i.t*.008+F*Math.PI*2/3;le(Be,Math.cos(j)*.32,h+.55,Math.sin(j)*.32,.1,.1,.1,1,j)}if(i.act&4)for(let F=0;F<2;F++){let j=(i.t*.002+F*.5+n.id*.3)%1;le(ut,(F-.5)*.25,h+.4+j*.6,-.05,.12*(1-j),.12*(1-j),.12*(1-j),2)}}function _v(n,e,t){let i=n.r,s=[1,2.3,1.55,.18,1.6,3,1.2,1.35][i-8];if(le(at,0,s*.45,0,.92,s*.9,.9,8),le(e,0,s*.51,0,.96,s*.57,.94),le(Be,0,s*.8,0,.98,.09,.96),le(Fn(e,.3,at),0,.06,0,1.04,.12,1.02,8),s>1)for(let r of[-1,1])le(at,r*.25,s*.55,.48,.16,.22,.03),le(16770977,r*.25,s*.55,.49,.11,.16,.02);if(i===13||i===9||i===12){le(e,0,s+.17,0,.8,.89,.8,3);for(let r of[-1,1])for(let a of[-1,1])le(Be,r*.4,s*.92,a*.4,.14,.18,.14,0);le(Be,0,s+.7,0,.08,.08,.08,2)}else le(Oi,0,s,0,.38,.24,.38,2);if(i===9&&le(Be,0,s*.72,0,.3,.3,.3,3,Math.PI),i===10&&(le(ut,0,.85,.5,.58,.15,.08),le(ut,0,.85,.5,.15,.58,.08),le(6946718,0,s+.4+Math.sin(t.t*.004)*.08,0,.2,.2,.2,2)),i===14&&le(10479871,0,s+.3,0,.25,.25,.25,5,t.t*.003),i===15)for(let r=0;r<3;r++)le(Be,0,.22+r*.09,.62,.22,.06,.22,4)}var vv=new je,yv=new je;function Fn(n,e,t=5985896){return vv.set(n).lerp(yv.set(t),e).getHex()}function ls(n,e,t,i,s){let r=(s.size??1)*n.size,a=s.team,o=s.act??0,l=s.flash?ut:s.corpse?Fn(Or[a],.45):Or[a],h=s.corpse?Fn(Cd[n.f]??Be,.45):Cd[n.f]??Be;if(n.tint&&!s.flash&&(l=[l,16747298,9694531,12547327][n.tint]),n.squad&&(h=[h,Be,5238971,12478463][n.squad]),n.veteran>=3&&(h=Be),n.gait===1&&(t+=Math.abs(Math.sin(s.phase||0))*.22),n.gait===2&&(s.roll=Math.sin(s.phase||0)*.31),n.gait===3&&(t+=.28,s.move=!1),n.boss&&yn==="play"&&!s.corpse){let d=Math.max(0,1-(s.t/100-n.born)/10);t+=d*d*4,s.yaw+=d*6.28}!s.flash&&o&16&&(l=Fn(l,.55,Br)),!s.flash&&o&4&&(l=Fn(l,.3+.2*Math.sin((s.t??0)*.02),16722474)),mv(e,t,i,s.yaw??0,s.pitch??0,s.roll??0,r),(n.leader||n.boss||n.veteran>=3)&&le(Be,0,2,0,.34,.34,.34,1,0,(s.t||0)*.004),n.squad&&le(h,0,1.92,0,.26,.24,.26,1);let c=n.f===16?void 0:n.name==="Tiny helper"?4:rv.get(n.name);if(c!==void 0){if(!s.corpse&&[25,29,35,41,51,77].includes(c)){let f=(c===77?.16:.075)+.07*Math.sin((s.t||0)*.005+(n.id||0));tl.elements[13]+=f*r}let d=Math.hypot(e-hn[0],i-hn[1]),u=yn==="play"&&d>18/Mn?Math.max(0,Zh-1):Zh;if(s.hp<.42&&u>0&&!s.corpse&&n.speed&&n.f!==15)for(let f of[-1,1])le(5518146,.06*f,.85+.06*f,.216,.12,.022,.016,0,.62*f);s.hp<.5&&!s.flash&&(l=Fn(l,(.5-s.hp)*.82,5322566)),Ua.render(c,u,tl,l,s,n.id||0)}else{let d={phase:s.phase??0,move:!!s.move,swing:s.swing??0,hit:s.hit??0,air:s.air??0,act:o,t:s.t??0,seat:!1};n.r===13?_v(n,l,d):xv(n,l,h,d)}if(o&16)for(let d=0;d<4;d++){let u=d*1.57+n.id;le(Br,Math.cos(u)*.32,.12,Math.sin(u)*.32,.12,.3,.12,3,0,0,Math.cos(u)*.3)}if(o&32&&le(8382719,0,.85,0,.85,1.05,.85,2,0,(s.t??0)*.001,0,zs),s.show&&s.hp>0){let d=t+(n.r>=8&&n.r<16?3:n.r===17?2.7:2.18)*r;St.put(at,e,d,i,.92,.105,.12),St.put(l,e-.44*(1-s.hp),d+.038,i+.05,.88*s.hp,.08,.115)}}function Mv(){let n=cs.clientWidth,e=cs.clientHeight;if(!n||!e)return;let t=en*Math.min(1,1460/n);(cs.width!==Math.floor(n*t)||cs.height!==Math.floor(e*t))&&ks.setSize(Math.floor(n*t),Math.floor(e*t),!1);let i=(yn==="home"?Math.max(9.8,6.9*n/e):Math.max(rt*2+5,(yn==="deploy"?Math.max(20,(Bt*2+2)*Math.sin(nn)+rt*2*Math.abs(Math.sin(tn))*Math.sin(nn)+4):Bt*2+5)*n/e))/Mn,s=i*e/n/2;vn.left=-i/2,vn.right=i/2,vn.top=s,vn.bottom=-s,vn.updateProjectionMatrix();let[r,a]=hn,o=48*Math.cos(nn);if(vn.position.set(r+Math.sin(tn)*o,48*Math.sin(nn),a+Math.cos(tn)*o),vn.lookAt(r,0,a),Wn>.01){let l=performance.now();vn.translateX(Math.sin(l*.091)*Wn*.35),vn.translateY(Math.cos(l*.077)*Wn*.35)}vn.updateMatrixWorld()}var Pd=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},bv={4:1.1,6:.9,11:1.4,17:1.7,18:1.3,19:.85,21:1.9};function Sv(n,e,t){if(!n.fall){let i=[0,0,0,0],s=[4,-3,-9,6].map((r,a)=>r*t+Math.sin(n.id*9+a)*2);n.fall=[i.slice()];for(let r=1;r<=108;r++){for(let a=0;a<4;a++){let o=a>=2,l=r<60?2:7;r===60&&(s[a]+=t*(o?-5:3)),s[a]-=(Math.sin(i[a])*(o?24:38)+l*s[a])/60,i[a]+=s[a]/60;let h=o?1.7:1.06;Math.abs(i[a])>h&&(i[a]=Math.sign(i[a])*h,s[a]*=-.32)}n.fall.push(i.slice())}}return n.fall[Math.min(108,Math.round(e*6))]}function wv(n){if(n.fling)return n.fling;let e={},t=(i,s)=>n.frames[Math.min(n.frames.length-1,Math.floor(s/2))][i];for(let[i,s,r]of n.events){let a=t(r,i);if(!a)continue;if(s===-2){e[r]={dx:Math.cos(r*2.4),dz:Math.sin(r*2.4),power:1.3};continue}if(s<0){e[r]={drown:!0,pit:s===-1&&!cn.river};continue}let o=t(s,i)||[n.all[s].x,n.all[s].z],l=a[0]-o[0],h=a[1]-o[1],c=Math.hypot(l,h)||1,d=bv[n.all[s].r]??.6;c>6&&(d=Math.max(d,1.1)),e[r]={dx:l/c,dz:h/c,power:d}}return n.fling=e}var Wn=0,Nr=null;function us(n,e){let t=2*Math.floor(n/2),i=2*Math.ceil(n/2),s=2*Math.floor((e-1)/2)+1,r=2*Math.ceil((e-1)/2)+1;return Math.max(Gt(wt,t,s),Gt(wt,i,s),Gt(wt,t,r),Gt(wt,i,r))}function Ld(n,e,t,i){for(let[s,r,a,o]of n)ls({...s,id:o},r,us(r,a)+.11,a,{team:e,yaw:(e?-1:1)*.95,phase:0,t:t+o*97,swing:0,flash:i})}function Tv(n,e){Wn=0;for(let[t,i,s,r,a,o,l,h=4]of n.bursts){let c=e-t,d=c/h;if(d<0||d>1)continue;let u=St.put;if(l===4)u(Be,r,1+7*(1-d),a,1,.9,1,2),u(16745271,r+.64,1+7*(1-d),a+.67,.65,.23,.6),Wn+=d>.8?.3:0;else if(l===5||l===11){let f=i+(r-i)*d,_=s+(a-s)*d,y=1.8+Math.hypot(r-i,a-s)*.38,m=1.6*(1-d)+.3+Math.sin(d*Math.PI)*y;l===11?u(5687551,f,m,_,.3,.3,.3,2):u(8089446,f,m,_,.34,.34,.34,1,e*.3,e*.2),u(4345944,f,.03+Gt(wt,f,_),_,.2,.01,.2,4)}else if(l===6){if(Math.floor(e)%2&&d>.5)continue;let f=6,_=i,y=s,m=1.3;for(let p=1;p<=f;p++){let T=p/f,A=p===f?0:Math.sin(t*13.7+p*7.1+Math.floor(e))*.35,E=i+(r-i)*T+A,N=s+(a-s)*T-A*.5,I=1.3-.4*T+Math.cos(t+p*3.3)*.25,L=Math.hypot(E-_,N-y,I-m),w=Math.atan2(-(N-y),E-_),g=Math.asin((I-m)/(L||1));u(p%2?il:ut,(_+E)/2,(m+I)/2,(y+N)/2,L,.07,.07,0,g,w),_=E,y=N,m=I}u(ut,r,1,a,.4*(1-d),.4*(1-d),.4*(1-d),1,e)}else if(l===7||l===12){let f=l===12,_=Gt(wt,r,a);Wn+=(1-d)*(f?.18:.45);let y=.4+1.5*Math.sqrt(d);if(!f&&d<.55){let m=y*(1-d)*.9;u(d<.25?16773544:16747052,r,_+.45+d*.6,a,m,m,m,2,e*.1)}if(!f)for(let m=0;m<4;m++){let p=m*1.57+t,T=.35*Math.sin(d*Math.PI);u(m%2?9406358:11775160,r+Math.cos(p)*y*.45,_+.5+d*1.8+m*.15,a+Math.sin(p)*y*.45,T,T,T,2,p)}u(f?8378111:6051168,r,_+.012,a,y*.7,.006,y*.7,4);for(let m=0;m<12;m++){let p=m*.5236+t,T=y*(.8+m%3*.2),A=Math.sin(d*Math.PI)*(f?1.6:1.2)*(1+m%2);u(f?m%2?ut:5687551:m%3?16738858:Be,r+Math.cos(p)*T,_+.2+A,a+Math.sin(p)*T,.16*(1-d*.6),.16*(1-d*.6),.16*(1-d*.6),1,e*.4+m)}}else if(l===8||l===9||l===10){let f=Gt(wt,i,s),_=l===10?1.15:.4+(l===9?2.2:1.8)*d,y=l===10?10:16;l===9&&(Wn+=(1-d)*.35);for(let m=0;m<y;m++){let p=m/y*Math.PI*2+(l===10?-d*6:0);u(l===9?m%2?Be:ut:l===10?ut:15918793,i+Math.cos(p)*_,f+(l===10?.9:.12),s+Math.sin(p)*_,.15*(1-d),(l===10?.06:.15)*(1-d)+.01,.15*(1-d)+(l===10?.25:0),l===10?0:1,0,-p)}if(l===9)for(let m=0;m<6;m++){let p=m*1.047+t;u(Be,r+Math.cos(p)*.6*d,1.2+d*.4,a+Math.sin(p)*.6*d,.14,.5*(1-d),.14,3,0,-p,Math.PI/2)}}else if(l>=14)Ev(l,t,i,s,r,a,d,c,e);else{let f=i+(r-i)*d,_=s+(a-s)*d;u(l===3?6946718:l===2?Be:Or[o],f,1.1+Math.sin(d*Math.PI)+Gt(wt,f,_),_,.15,.15,.15,1)}}Wn=Math.min(.7,Wn)}function Ev(n,e,t,i,s,r,a,o,l){let h=St.put,c=zs.put,d=Gt(wt,t,i),u=(f,_)=>f+(_-f)*a;if(n===14){let f=u(t,s),_=u(i,r),y=Math.atan2(-(r-i),s-t);h(Br,f,1.1+d,_,.12,.42,.12,3,-Math.PI/2,y);for(let m=1;m<4;m++){let p=Math.max(0,a-m*.08);h(ut,u(t,s)-(s-t)*m*.08,1.1+d,u(i,r)-(r-i)*m*.08,.07*(1-m/4),.07*(1-m/4),.07*(1-m/4),1,l+m)}if(a>.85)for(let m=0;m<6;m++)h(Br,s+Math.cos(m)*.4,.2,r+Math.sin(m)*.4,.08,.3,.08,3)}else if(n===15){for(let f=0;f<6;f++){let _=f/6;h(Be,t+(s-t)*_,1.2+Math.sin(_*Math.PI)*.6,i+(r-i)*_,.08,.08,.08,2)}c(8382719,s,.9,r,.4+a*.6,.4+a*.7,.4+a*.6,2)}else if(n===16){for(let f=0;f<10;f++){let _=f*.628+e,y=.2+a*.8;h(f%2?11563519:4922490,t+Math.cos(_)*y,.3+a*1.2+f%3*.2,i+Math.sin(_)*y,.2*(1-a),.2*(1-a),.2*(1-a),2)}c(11563519,t,.8,i,.6*(1-a)+.1,1.2*(1-a)+.1,.6*(1-a)+.1,4)}else if(n===17){let f=a<.5?a*2:2-a*2,_=t+(s-t)*f,y=i+(r-i)*f,m=Math.hypot(_-t,y-i),p=Math.atan2(-(y-i),_-t);m>.05&&h(ut,(t+_)/2,.95,(i+y)/2,m,.02,.02,0,0,p),h(16736162,_,.95,y,.16,.16,.06,4,0,p,Math.PI/2),h(Be,_,.95,y,.17,.17,.17,5,l,p)}else if(n===18)for(let f=0;f<12;f++){let _=f*.5236,y=.4+a*1.4;h([16736162,8250367,16769126][f%3],t+Math.cos(_)*y,1+Math.sin(a*Math.PI)*.8,i+Math.sin(_)*y,.12,.12,.12,0,l,_)}else if(n===19){let f=u(t,s),_=u(i,r);h(7061306,f,.9+Math.sin(a*Math.PI)*1.8,_,.2,.2,.2,2,l)}else if(n===24){if(o<5)return;let f=Math.min(1,(o-5)/6)*Math.min(1,(65-o)/10);for(let _=0;_<5;_++){let y=_*1.256+l*.03,m=.7+.25*Math.sin(l*.05+_);c(_%2?9296974:6270510,t+Math.cos(y)*m*.8,.35+_%3*.25,i+Math.sin(y)*m*.8,m*f,m*.7*f,m*f,2)}Math.floor(l)%3===0&&h(11992954,t+Math.sin(l)*.8,.3+l%10*.12,i+Math.cos(l)*.8,.06,.06,.06,1)}else if(n===20){Wn+=(1-a)*.5;for(let f=0;f<14;f++){let _=f/14*Math.PI*2,y=.5+a*2.6;h(Na,t+Math.cos(_)*y,d+.1+Math.sin(a*Math.PI)*.9*(f%3/2+.3),i+Math.sin(_)*y,.2*(1-a*.5),.18*(1-a*.5),.2*(1-a*.5),7,l*.2+f)}h(6051168,t,d+.012,i,.8+a*2,.006,.8+a*2,4)}else if(n===21)for(let f=0;f<3;f++){let _=(a+f*.25)%1,y=.4+_*3.4;h(f%2?16742959:ut,t,1.25,i,y,1-_,y,5)}else if(n===22){let f=1.7-a*.9;h(Be,t,d+.04,i,f,.25,f,5),Math.floor(l)%2&&h(ut,t,d+.03,i,f*.6,.02,f*.6,4)}else if(n===23){Wn+=(1-a)*.6;let f=t,_=i,y=12;for(let m=1;m<=7;m++){let p=12-12*m/7,T=t+(m===7?0:Math.sin(e*3.1+m*2.3)*.5),A=i+(m===7?0:Math.cos(e*1.7+m*1.9)*.4),E=Math.hypot(T-f,p-y,A-_);Pa.set(T-f,p-y,A-_).normalize(),h(a<.5?ut:14087935,(f+T)/2,(y+p)/2,(_+A)/2,.14*(1-a*.6),E,.14*(1-a*.6),0,Math.atan2(-Pa.x,Pa.y),0,Math.atan2(Pa.z,Pa.y)),f=T,y=p,_=A}h(3879744,t,d+.012,i,1.3,.006,1.3,4);for(let m=0;m<8;m++){let p=m*.785;h(Be,t+Math.cos(p)*a*1.6,d+.2+Math.sin(a*Math.PI),i+Math.sin(p)*a*1.6,.1,.1,.1,1)}}}var Pa=new W;function Av(n){let e=St.put,t=wt;if(t===15)for(let i=0;i<140;i++){let s=i*7.31%32-16+Math.sin(n*6e-4+i)*.6,r=i*3.77%18-9,a=9-(n*.0012+i*.37)%9;e(ut,s,a,r,.07,.07,.07,1,i)}if(t===17||t===19||yn==="play"&&t<15&&n>13500&&n<23500&&en===1)for(let i=0;i<170;i++){let s=i*7.31%32-16,r=i*3.77%18-9,a=10-(n*.012+i*.53)%10;e(11131135,s+a*.05,a,r,.025,.45,.025,0,.1)}if(t===16)for(let i=0;i<90;i++){let s=i*7.31%30-15,r=i*3.77%16-8,a=(n*.0015+i*.29)%6,o=1-a/6;e(i%3?16742959:Be,s+Math.sin(n*.002+i)*.3,a,r,.07*o,.07*o,.07*o,1,i)}if(t===20)for(let i=0;i<40;i++){let s=Math.max(0,Math.sin(n*.003+i*1.7));s<.2||e(15400811,i*7.31%28-14+Math.sin(n*7e-4+i)*.8,.6+i*1.3%2.4+Math.sin(n*.001+i)*.3,i*3.77%15-7.5,.06*s,.06*s,.06*s,2)}if(t===18)for(let i=0;i<30;i++){let s=(n*.006*(i%2?1:-1)+i*3.1)%34-17,r=i*5.3%18-9;e(ut,s,.5+i*.7%3,r,.9,.015,.015)}if(t===21)for(let i=0;i<30;i++){let s=.5+.5*Math.sin(n*.004+i);e(ut,i*7.31%36-18,7+i*1.7%4,-10-i*2.3%5,.06*s,.06*s,.06*s,1)}}var Jh="",os=-1;function Cv(n,e){let t=St.put,i=wt-22;if(li===5||li===13){let s=li===5?3:kh(zh(wt,Nt),e);for(let r=0;r<72;r++){let a=s*Math.cos(r*Math.PI/36),o=s*Math.sin(r*Math.PI/36);t(li===5?Be:16730946,a,Gt(wt,a,o)+.1,o,.18,.15,.18,1)}}if(li===10)for(let{x:s,z:r,side:a}of n.timeline.slice(Math.max(0,Math.floor(e-1)*2),Math.floor(e)*2))for(let o=-1;o<=1;o++)ls({...nt[28],id:o+2},s+o*.65,.1,r,{team:a>0?0:1,t:e*100,move:!0,phase:e,yaw:a>0?3:0,flash:!0});if(en===1)for(let s=0;s<26;s++){let r=(s-13)*rt/14,a=.62+Math.abs(Math.sin(e*.36+s))*.27;t(s<13?Da:fs,r,a,-Ht(Nt)-1,.38,.56,.36,8),t(Oi,r,a+.42,-Ht(Nt)-1,.24,.26,.24,2);for(let o of[-1,1])t(Be,r+o*.26,a+.32,-Ht(Nt)-1,.1,.45,.1,0,o*Math.sin(e+s))}if(!(i<0)){if(i===0){for(let r of[-1,1])t(fs,r,1.85,0,.13,3.7,.17);t(Be,0,3.6,0,2.2,.16,.17);let s=Math.sin(e*.15)*1.2;for(let r of[-.52,.52])t(at,r,3.6-1.55*Math.cos(s),1.55*Math.sin(s),.05,3.1,.05,0,0,0,-s);t(Da,0,3.6-3.1*Math.cos(s),3.1*Math.sin(s),1.3,.17,.6,0,0,0,-s)}if(i===1)for(let s=-10;s<=10;s++)for(let r of[-1,1])t(s%2?3426149:5531784,r,.15+Math.max(0,4-Math.abs(s*.5))*.13,s*.5+r*(e*.12%.5),1.85,.16,.49);if(i===2){let s=Math.min(1,Math.max(0,(e-120)/9));for(let r=-4;r<=4;r++)t(r%2?13463619:14850151,r,.52-s*.42,0,.99,.12,7,0,s*Math.sin(r));for(let r=-2;r<=2;r++)t(15045704,r*1.5,.94+Math.sin(s*3.14)*2,-3+s*7,.58,.7,.6,8,s*6)}if(i===4)for(let s=-rt;s<=rt;s++)t(5295342,s,.39,Ht(Nt)+1-e%80*(Nt?.49:.28),1.1,.8,1.2,8);if(i===5)for(let s of[-3,3])t(Oi,s,1,-4,1.2,2,1.2,4),t(5715234,s,2,-4,1.12,.09,1.12,4),t(Oi,s+1,1,-4,.78,.78,.15,5);if(i===6)for(let s of[-1,1])t(9462585,s,1.1,0,.4,4,.4,4,Math.min(1,e%65/9)*1.5*s);if(i===7||i===11)for(let s=0;s<(i===7?5:1);s++){let r=Bh(e,Nt),a=(s-2)*.8;if(i===7)ls({...nt[10],id:s},a,.08,r,{team:s%2,move:!0,phase:e,t:e*100});else{t(fs,0,.49,r,2.1,.8,3,8),t(at,0,1,r,1.8,.6,1.8,8);for(let o of[-1,1])for(let l of[-1,1])t(at,o,.4,r+l,.41,.33,.41,4,1.57)}}if(i===8&&e<106)for(let s=-3;s<=3;s++)t(9855031,0,1.45+Math.max(0,e-100)*.65,s*.45,.35,3,.39);if(i===9)for(let s of[-1,1])t(2697539,s*(Nt?6.6:4),.07,s*(Nt?3.3:2),1.55,.09,1.55,4),t(2350810,s*(Nt?6.6:4),.17,s*(Nt?3.3:2),1.19,.1,1.19,4);if(i===10)for(let s=0;s<2*rt;s++)t(s%2?at:6712196,(s+e*.15)%(rt*2)-rt,.05,0,.97,.12,4)}}function Rv(n,e,t,i){let s=Ht(Nt)+1;if(cn.river)for(let c=0;c<(en===1?15:6);c++){let d=Math.sin(c*4.1)*.88,u=(e*.086+c*.37)%1;St.put(wt===4?16751154:6142700,d,-.42-u*1.4,s+.18*u,.095,.7,.14,4),St.put(Oi,d,-.25,s-(c*4+e*.12)%(s*2),.1,.02,.28,2),St.put(ut,d,-2.1+u*.14,s+.18,.17,.11,.21,2)}if(en===1)for(let c=0;c<36;c++){let d=c*7.91%(2*rt)-rt,u=c*3.33%(s*2)-s;cn.river&&Math.abs(d)<1.5||St.put(7904835,d,us(d,u)+.12,u,.06,.35,.08,3,.4*Math.sin(e*.24+d))}if(en===1&&el.length){let c=On.collection[3].instanceMatrix;for(let[d,u,f]of el)c.array[d]=u+Math.sin(e*.18+u*.46)*f*(cn.wind?.092:.036);c.clearUpdateRanges(),c.addUpdateRange(0,On.collection[3].count*16),c.needsUpdate=!0}Cv(n,e);let r=St.put,a=e*.28,o=n.wreck.filter(c=>c.tick<=e),l=n.broken.filter(c=>c.tick<=e),h=100*o.length+l.length;if(h!==Jh){let c=[tn,nn,Mn,hn];Bi(wt,"play",Qo,li,Nt,o,l,$h),[tn,nn,Mn,hn]=c,Jh=h}for(let c of o){let d=e-c.tick;St.put(6769237,c.x,Gt(wt,c.x,c.z)+.04,c.z,.93,.032,.86,4),d<8&&St.put(16764535,c.x,.16,c.z,.3+d*.19,.025,.3+d*.19,5)}if(t.light!==os){os=t.light;let c=Nd[wt];document.body.style.background=[c?.[0]||"","linear-gradient(#5b3d86,#ff8c66,#ffda85)","radial-gradient(ellipse at bottom,#475d9b,#0a102b)"][os],Bn.color.set([c?.[1]||16772040,16748890,10079231][os]),Bn.intensity=[c?.[2]||2.2,2.5,1.25][os],!os&&!c&&Bn.color.setHSL((wt*43+25)%360/360,.76,.91),ds.children[0].intensity=[1.9,1.5,.92][os]}for(let c of[...o,...l])for(let d=0;d<13;d++){let u=Math.min(1,(e-c.tick)/9),f=d*.14*u;r(d%2?11167043:16764288,(c.x||0)+Math.cos(d*4)*f,.15+Math.sin(u*Math.PI)*(1+d%3),c.z+Math.sin(d*4)*f,.16,.12,.21,7,u*d)}for(let c of[-1,1])for(let d=0;d<9;d++)r(Or[+(c>0)],c*(rt+1+d*.19),2.35,Math.sin(a-d*.55)*.22,.21,1.22,.06),d===4&&r(Be,c*(rt+1+d*.19),2.35,Math.sin(a-d*.55)*.22+.05,.34,.34,.08,0,.78);if(en===1){for(let c=0;c<46;c++){let d=c*7.87%(2*rt+1)-rt-.5,u=(c%2?1:-1)*(Ht(Nt)+.66);r(7640135,d,.16,u,.09,.33,.1,3,Math.sin(c+a*.45)*.4),cn.river&&r(11597306,Math.sin(c*42)*.96,-.22,(c*.97+e*.06)%(2*Ht(Nt)+2)-Ht(Nt)-1,.16,.025,.055),c<14&&wt!==21&&wt!==16&&r(6526808,d+Math.sin(a*.4+c)*.08,1.95,-8.5,.22,.41,.22,1,a*.4+c)}for(let[c,,,d,u,,f]of n.bursts)e>=c&&e-c<42&&[7,8,9,23].includes(f)&&r(6309176,d,Gt(wt,d,u)+.027,u,.65,.019,.65,4);for(let c of[4,8,12])n.frames[Math.floor((e-c)/2)]?.forEach(([d,u,f,,,,_],y)=>{f&&y%2===0&&i[y]?.[0]!==d&&r(8942678,d,Gt(wt,d,u)+.022,u,.087,.018,.17,0,0,_)})}for(let c of n.show){let d=e-c.tick;if(d<0||d>42||c.kind<0||c.kind===void 0)continue;let u=c.x,f=c.z,_=d/24;if(c.kind===0)for(let y=0;y<48;y++){let m=.25+y*.038,p=a*2+y*.93;r(y%3?12900579:7897513,u+m*Math.sin(p),y*.09,f+m*Math.cos(p),.34,.17,.33,1,p)}if(c.kind===1){u+=d*1.4-3,r(Be,u,.85,f,4,1.4,1.65,8);for(let y=-1;y<=1;y++)r(at,u+y,1.1,f,.77,.54,1.69);for(let y of[-1,1])r(at,u+y,.39,f,.48,1.86,.48,4,0,0,1.57)}if(c.kind===2)for(let y=0;y<38;y++)r(y%2?Be:16730418,u+Math.sin(y)*_*4,6*_*(1-_)+y%3*.4,f+Math.cos(y)*_*4,.22,.22,.22,1,a);if(c.kind===3&&en===1)for(let y=0;y<104;y++){let m=(y*5.73+d*.54)%30-15,p=y*4.57%15-7.5,T=.19+Math.abs(Math.sin(d+y))*.18;r(ut,m,T,p,.19,.18,.16,2),r(fs,m+.08,T+.17,p,.062,.068,.062,1),r(Be,m+.18,T+.04,p,.07,.05,.05,1)}if(c.kind===4)for(let y=-rt;y<=rt;y++)r(5491439,y,.38+.27*Math.sin(a+y),d*(Nt?1.29:.74)-Ht(Nt)-1,1.12,1.1,1.43,8);if(c.kind===5&&(r(9107965,u,4.5,f,1.3,.65,1.3,2),r(at,u,4,f,1.8,.3,1.8,2),zs.put(10353842,u,2,f,1.6,4,1.6,3)),c.kind===8&&r(16758840,u,Gt(wt,u,f)+.045,f,1.7,.025,1.7,4),(c.kind===6||c.kind===7)&&d<15)for(let y=0;y<24;y++)r(Be,u+_*9*Math.sin(y*6.283/24),1,f+_*9*Math.cos(y*6.283/24),.12,.12,.12,2)}}function kd(n,e){Bi(n,"preview",0,0,!0,[],[],!0),Ua.start(),Ua.flush(),St.clear(),zs.clear();let t=e.width/e.height,i=Math.max(rt+3,11*t),s=new Di(-i,i,i/t,-i/t,.1,160);s.position.set(0,38,42),s.lookAt(0,0,0),ks.setSize(e.width,e.height,!1),ks.shadowMap.enabled=!1,ks.render(ds,s),e.getContext("2d").drawImage(cs,0,0),Bi(0,"home"),Kh(performance.now(),null,null,0)}function Kh(n,e,t,i,s={}){if(Ua.start(),Zh=en<.5?0:en<1?1:yn==="play"&&t?.all.length>75?Mn>1.75?1:0:yn==="home"||Mn>1.75?2:1,St.clear(),zs.clear(),Wn=0,yn==="home"){hn=[0,0],nn=.29,tn=.045*Math.sin(n*5e-4),hn[1]=-3.85;for(let r of[-1,1])ls({...nt[(s.homePair||[2,77])[r<0?0:1]],id:r},r*2.02,r<0?.04:.08+.12*Math.sin(n*.002),0,{team:r<0?0:1,yaw:-r*.53+.09*Math.sin(n*.001),phase:n*.002,swing:Math.max(0,Math.sin(n*.002+r))**4,size:s.homePair?.[0]===2?r<0?1.55:2.05:1.84/nt[s.homePair?.[r<0?0:1]??2].size,t:n})}else if(yn==="deploy"){for(let{army:r,team:a}of s.teams||[{army:e,team:Qo}]){let o=r.list.map(([l,h,c],d)=>[{...Jt(r,l),squad:r.squads?.[d]},h*(a?1:-1),c,d+a*100]);(li===2||li===6||li===12&&!a)&&o.push([li===6?{...nt[2],leader:!0}:{r:13,f:15,size:1.5,id:0},(a?1:-1)*rt,0,900+a]),Ld(o,a,n,!1)}if(s.box){let[[r,a],[o,l]]=s.box;for(let h=Math.min(r,o);h<=Math.max(r,o);h++)for(let c=Math.min(a,l);c<=Math.max(a,l);c++)Math.abs(h)<=rt&&Math.abs(c)<=Bt&&St.put(Be,h,us(h,c)+.14,c,.93,.04,.93)}if(s.hover){let[r,a]=s.hover;if(St.put(Be,r,us(r,a)+.145,a,.94,.06,.94),s.ghost&&!s.taken&&Ld([[s.ghost,r,a,999]],s.side??Qo,n,Math.floor(n/300)%2===0),s.ghost?.speed&&!s.taken&&![1,8].includes(s.order)){let o=s.order===2?-Bt+1:s.order===3?Bt-1:a,l=cn.river?cn.lanes.reduce((h,c)=>Math.abs(o-c)<Math.abs(o-h)?c:h):o;for(let h=1;h<17;h++){let c=r*(1-h/17),d=a+(l-a)*h/17;St.put(Be,c,us(c,d)+.18,d,.109,.05,.109,2)}}if(s.reach)for(let o=0;o<36;o++){let l=o*Math.PI/18+n*4e-4;St.put(Oi,r+s.reach*Math.cos(l),.35+us(r+s.reach*Math.cos(l),a+s.reach*Math.sin(l)),a+s.reach*Math.sin(l),.064,.064,.064,1)}}}else if(t){let r=i>=t.result.tick?t.frames.length-1:i/2,a=Math.min(t.frames.length-1,Math.floor(r)),o=t.frames[a],l=t.frames[a+1]||o,h=r-a,c=wv(t);if(av=o,n=i*100,Rv(t,i,s,o),o.forEach(([d,u,f,_,y,m,p,T,A],E)=>{let N=t.all[E],I=l[E]||o[E];d+=(I[0]-d)*h,u+=(I[1]-u)*h,T+=(I[7]-T)*h,p+=Pd(p,I[6])*h;let L=N.throws?.find(ye=>i>=ye.tick-4&&i<ye.tick+2);if(L&&o[L.k]){let[ye,Le,,,,,te]=o[L.k],oe=Math.min(1,(i-L.tick+4)/3,(L.tick+2-i)/2);d+=(ye+Math.sin(te)*.7-d)*oe,u+=(Le+Math.cos(te)*.7-u)*oe,T+=oe*1.15*t.all[L.k].size}let w=Gt(wt,d,u),g=I[0]!==o[E][0]||I[1]!==o[E][1],v=Math.max(0,1-(i-y)/3),b=Math.max(0,1-(i-m)/(N.r===18?10:4)),P=N.speed*(A&2?2.4:1)*(A&16?.4:1)*(A&4?1.5:1);if(!f){let ye=Math.max(0,i-(N.dead??i)),Le=c[E];if(N.r===21)return;if(N.r>=8&&N.r<16||Le?.drown){if(!Le?.drown){let qe=Math.min(ye/10,1);for(let lt=0;lt<(en===1?9:3);lt++){let X=qe*(.43+lt*.12),Xt=lt*2.4+E;St.put(lt%2?9925718:Or[N.i],d+Math.cos(Xt)*X,w+.1+Math.sin(qe*Math.PI)*(1+lt*.11),u+Math.sin(Xt)*X,.26,.21,.22,7,Xt*qe,6*qe)}}if(ye>10)return;if(Le?.pit){if(ye>16)return;let qe=Math.sign(u)||1;ls(N,d,w-ye*ye*.05,u+qe*ye*.08,{team:N.i,yaw:p,pitch:ye*.4,roll:ye*.2,t:n,air:1,hit:1});return}ls(N,d,w+.08-ye*.14,u,{team:N.i,yaw:p,pitch:Le?.drown?.4:0,size:1-ye*.06,t:n,corpse:!0});return}let te=Math.min(1,ye/12),oe=1-(1-te)**2,he=Le?.power??.6,ee=Le?.dx??-Math.sin(p),Ae=Le?.dz??-Math.cos(p),me=he>1.25?Math.PI*2:0,G=Gt(wt,d,u);G>.1&&(u+=Math.sign(u-3||1)*G*2*te,me+=6),d+=ee*he*1.9*oe,u+=Ae*he*1.9*oe;let Ce=Gt(wt,d,u)+Math.sin(Math.min(1,ye/10)*Math.PI)*he*1.5+Math.max(0,1-Math.abs(ye-12)/2)*he*.22;St.put(4345944,d,Gt(wt,d,u)+.025,u,.42*N.size,.018,.33*N.size,4),ls(N,d,Ce+.08+.2*oe*N.size,u,{team:N.i,yaw:Math.atan2(-ee,-Ae),pitch:-(Math.PI/2+me)*oe,roll:Math.sin(E*1.7)*.5*oe,air:te<1?1:0,t:te<1?n:0,corpse:te>=1,joints:Sv(N,ye,he),hit:1});return}let D=N.cheers?.some(ye=>i>=ye&&i<ye+9)||i>t.result.tick-6&&t.result.winner===N.i;!D&&f<N.max*.22&&N.speed&&(b=.65+.3*Math.sin(i+E),p+=.28*Math.sin(i*1.7)),D&&(b=.85+.15*Math.cos(i));let k=i*P*.62+E,$=N.name==="Kangaroo"&&g?Math.abs(Math.sin(k*.47)):0,F=N.name==="Dragon"?1.16+.19*Math.sin(i*.34+E):0,j=N.name==="Mammoth"&&g,q=Math.max(0,T)+F+$*.69;if(v>.1&&en===1)for(let ye=0;ye<4;ye++){let Le=1-v,te=E+ye*1.57;St.put(Be,d+Le*Math.cos(te),w+q+.6+Le*(1+ye*.2),u+Le*Math.sin(te),.045,.19*v,.045,0,te,Le,te)}if(St.put(4345944,d,w+.025,u,.33*N.size*(N.r===17||N.r===18?1.8:1)/(1+q*.4),.018,.29*N.size*(N.r===17||N.r===18?2.4:1)/(1+q*.4),4),g&&!q&&(A&2||A&4||N.speed>=2.5||N.r===17))for(let ye=0;ye<2;ye++){let Le=(i*.12*P+E*.37+ye*.5)%1,te=.35+Le*.9;St.put(N.f===18&&N.r===17?7327578:15392711,d-Math.sin(p)*te*N.size,w+.12+Le*.3,u-Math.cos(p)*te*N.size,.2*(1-Le)*N.size,.2*(1-Le)*N.size,.2*(1-Le)*N.size,1,Le*4)}let J=N.r===19&&b>0?(1-b)*Math.PI*2:0,se=!(A&1)&&T>.15,O=A&8?Math.sin(n*.012+E)*.18:0;ls(N,d,w+.08+q+(D?.41*Math.abs(Math.sin(i*.59)):0)+v*.12,u,{team:N.i,yaw:p+J+(D?.55*Math.sin(i):0),pitch:(A&1?.35:se?-Math.min(1.4,q*1.1):0)+(g?j?.29:A&2?.32:.1:0)+$*.28-F*.09+([0,1,4,5,16,17].includes(N.r)?b*.22:-b*.1)-v*.22,roll:(D?.27*Math.sin(i):0)+(se?.7*Math.sin(i):0)+(g?.07*Math.sin(i*P*.62+E):0)+O,phase:g?k*(j?.68:1+E%5*.025):0,move:g,swing:b,party:D,hit:v,air:se?q:0,act:A,t:n,hp:f/N.max,show:s.bars,flash:i-y<1.5})}),Tv(t,i),i>t.result.tick-8&&t.result.winner>=0&&en===1){let d=(i-t.result.tick+8)/8,u=t.all.find(f=>f.i===t.result.winner&&o[f.id]?.[2]>0);if(u)for(let f=0;f<38;f++){let[_,y]=o[u.id],m=d*(2+f%5);St.put(f%2?Be:Or[u.i],_+m*Math.cos(f*2.4),.4+d*(5+f%7)-5*d**2,y+m*Math.sin(f*2.4),.1,.23,.04,0,f+i,f)}}if(s.camera==="Cinema"){let d=s.shot,u=o[d?.id],f=d?Math.min(1,(14-Math.abs(i-d.tick))/6):0;f=f*f*(3-2*f);let _=Math.max(0,1-i/20),y=0;if(!d&&i>20){let p=o.map((T,A)=>T[2]>0?A:-1).filter(T=>T!==-1);if(s.duel&&p.length===2){let[T,A]=p.map(N=>o[N]),E=Math.hypot(T[0]-A[0],T[1]-A[1]);u=[(T[0]+A[0])/2,(T[1]+A[1])/2],f=1,y=Math.min(3.8,Math.max(.85,rt*1.3/(E+5)))}else p.length<=4&&p.length&&(u=o[p[0]],f=.45)}tn=Math.sin(i*.013)*.36+_*.55,nn=.75-f*.31-_*.36;let m=Math.min(1,Math.max(0,(o.length-35)/85));Mn=1.06+f*(1.48-m*1.1)+_*.21,y&&(Mn=y),nn+=m*.28,hn=[(1-.45*m)*f*(u?.[0]??d?.x??0),(1-.45*m)*f*((u?.[1]??d?.z??0)-(u?.[7]||0)*.8)]}if(s.camera==="Follow"||s.camera==="POV"){let d=o[s.follow]||o[0],u=(d[6]??0)+Math.PI;hn=[d[0],d[1]-(d[7]||0)*.9],Mn=(Nt?1.64:1)*(s.camera==="POV"?4.2:2.6),nn=s.camera==="POV"?.22:.62,Nr=Nr===null?u:Nr+Pd(Nr,u)*.06,tn=Nr}else Nr=null}yn!=="home"&&en>.5&&Av(n),Mv(),St.flush(),zs.flush(),Ua.flush(),ks.render(ds,vn)}function Oa(n){let e=cs.getBoundingClientRect(),t=new Wo;t.setFromCamera(new Pe((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2),vn);let i=new W,s=new ii(new W(0,1,0),-.1);t.ray.intersectPlane(s,i);let r=[Math.round(i.x),Math.round(i.z)],a=0,o=r;for(let l=r[0]-3;l<=r[0]+3;l++)for(let h=r[1]-3;h<=r[1]+3;h++){let c=us(l,h);c<=a||(s.constant=-c-.1,t.ray.intersectPlane(s,i),Math.abs(i.x-l)<=.5&&Math.abs(i.z-h)<=.5&&(o=[l,h],a=c))}return o}function zd(n){n==="reset"&&(Fa(),tn=.14),n==="top"&&(Fa(),nn=Math.PI/2-.001),(n==="left"||n==="right")&&(hn=[(n==="left"?-1:1)*(rt+4)/2,0],Mn=1.09,nn=.72,tn=0)}function sl(n,e,t=!1){if(t){let i=(vn.right-vn.left)/cs.clientWidth;e/=Math.sin(nn),hn[0]=Math.max(-rt,Math.min(rt,hn[0]-i*(n*Math.cos(tn)+e*Math.sin(tn)))),hn[1]=Math.max(-Bt,Math.min(Bt,hn[1]-i*(e*Math.cos(tn)-n*Math.sin(tn))))}else tn+=n*.009,nn=Math.min(1.52,Math.max(yn==="deploy"?.49:.16,nn+e*.007))}function Vd(n){Mn=Math.min(Nt?8:5,Math.max(.65,Mn*n))}function Fa(){Mn=1,tn=0,nn=yn==="deploy"?.71:.74,hn=[0,0]}var Dd={2:new br(1,1),3:new _a(1,1,8),4:new Mr(1,1,1,10),5:new ya(.8,.2,5,12).rotateX(Math.PI/2),6:new yr(.5,1,2,6).scale(1,.5,1),7:new va(1,0)};function ps(n,e=!1){en=e?.48:n?.65:1,ks.shadowMap.enabled=en===1&&yn!=="home";for(let t of[On,St,zs])for(let i in Dd)t.collection[i].geometry=n?Dd[i]:Ud[i]}function Hd(n,e=["Blue","Red"]){let{all:t,events:i,frames:s,show:r}=n,a=y=>(y.dead||n.result.tick)-y.born,o=i[0]?.[2],l,h=-1/0;for(let[y,m,p]of i){let T=t[m],A=t[p],E=T&&i.filter(([I,L])=>L===m&&I<=y&&I>y-12).length;T&&(T.cheers??=[],T.cheers.push(y),A.cost-T.cost>h&&(h=A.cost-T.cost,l=T));let N=T?E>1?E+"\xD7 KO \xB7 "+e[T.i]+"\u2019s "+T.name:T.name+" retires "+A.name:m===-1?A.name+" takes an unscheduled swim":A.name+" vs nature \xB7 nature wins";r.push({tick:y,id:p,label:N,rank:E>1?5+E:2})}let c=0,d,u=[!1,!1];s.forEach((y,m)=>{let p=[[],[]];y.forEach(([T,A,E,,,,,N],I)=>{let L=t[I];if(E&&p[L.i].push(I),N>.15){let w=s[m-1]?.[I]||y[I];L.airMiles=(L.airMiles||0)+Math.hypot(T-w[0],A-w[1]),N>c&&(c=N,d={tick:m*2,id:I,label:"Cleared for takeoff \xB7 "+L.name,rank:7})}});for(let T of[0,1])if(!u[T]&&p[T].length===1&&p[1-T].length>=2){u[T]=!0;let A=p[T][0];r.push({tick:m*2,id:A,label:"Against the odds \xB7 "+t[A].name+" vs "+p[1-T].length,rank:7})}}),d&&r.push(d);for(let[y,,,m,p,,T]of n.bursts)[7,8,9,23].includes(T)&&r.push({tick:y,x:m,z:p,label:{7:"Unscheduled fire drill",8:"Mind the landing",9:"Clear the corridor!",23:"Lightning interrupts PD"}[T],rank:4});r.sort((y,m)=>y.tick-m.tick||y.rank-m.rank),r.length||r.push({tick:Math.floor(n.result.tick/2),label:"The showdown",rank:1,id:0});let f=[];for(let y of[...r].sort((m,p)=>p.rank-m.rank))f.length<5&&!f.some(m=>Math.abs(m.tick-y.tick)<25)&&f.push(y);n.best=f[0],n.cuts=f.sort((y,m)=>y.tick-m.tick);let _=y=>t.reduce((m,p)=>y(p)>y(m)?p:m);n.awards=[["Employee of the Month",_(y=>y.kills)],["Frequent Flyer",d&&_(y=>y.airMiles||0)],["Paid to Do Nothing",_(y=>-y.damage)],["Workplace Incident",t[n.best.id]||t[o]],["Above My Pay Grade",h>0&&l],["Early Retirement",t[o]],["Outstanding Attendance",_(a)],["Budget Mismanagement",_(y=>y.cost/(1+y.damage))],["Needs More PD",_(y=>-y.kills*1e4-y.damage+1/(a(y)+1))]].filter(([,y])=>y)}var Qh="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3eG1naWluZHpsd3Rnb3h0eGR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg3ODMxMTgsImV4cCI6MjA5NDM1OTExOH0.Vr9dGi-m0uFA4aUiWwqLmUYoSZ7wIUkBD9epBUqmmhk";var Iv="https://awxmgiindzlwtgoxtxdt.supabase.co";async function eu(n,e,t={}){let i=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n)),s=Array.from(new Uint8Array(i),l=>l.toString(16).padStart(2,"0")).join(""),r=["getUser","new"].includes(e),a=await fetch(Iv+(r?"/rest/v1/rpc/pd_play":"/functions/v1/pd-battles"),{method:"POST",headers:{apikey:Qh,authorization:"Bearer "+Qh,"content-type":"application/json"},body:JSON.stringify(r?{keyhash:s,op:e==="new"?"new":"get",arg:t}:{keyhash:s,op:e,...t})}),o=await a.json();if(!a.ok||o.error)throw Error(o.error||o.message||"Network error");return r?o.me:o}var ge=n=>document.getElementById(n),Zr=ge("ui"),mn=ge("modal"),Zn=ge("stage"),Et=localStorage,Ze=n=>String(n).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),ae=(n,e,t="",i=!1)=>"<button "+(i?"disabled":"")+' class="'+t+'" onclick="'+e+'">'+n+"</button>",Pt=(n,e,t,i="")=>'<select aria-label="'+n+'" id="'+n+'" onchange="'+i+'">'+e.map((s,r)=>'<option value="'+r+'" '+(t===r?"selected":"")+">"+Ze(s)+"</option>").join("")+"</select>",_i,V,ve,Xe,ft,yt=!0,Gd,al,ms=0,nu,Tt,qn,jn=!1,xs=[],Wr=[],un=0,Yn=0,za=0,bn=0,gs=1,Vr=0,ka=!1,Va,Ba,ot=0,Sn=!1,Xr=1,We={},iu=0,tu=0,xi=Et.lowSim==="true",fn=!1,ht=0,wn=null,zr={mode:0,map:0,budget:1800,manual:!0},Pv=["\u2726","\u2B1F","\u25CE","\u271A","\u265B","\u27A4","\u2739","\u265F","\u25A6","\u265C","\u271A","\u2715","\u2302","\u265C","\u25C8","\u25C6","\u2934","\u265E","\u2604","\u273A","\u21AF","\u2738","\u2744","\u25CD","\u2727","\u229A","\u2668","\u2601","\u26F0","\u266A"],su=!0,ru={16:"Leaps onto enemies 2.5\u20137 m away every 7.5 s and slams on landing.",17:"Charges targets 2.6\u20139 m away, trampling and launching them.",18:"Lobs slow area shells from 10 m. Moving targets can dodge.",19:"Spins to hit every enemy within reach.",20:"Zaps a target, then chains to two more nearby.",21:"Sprints in and explodes, launching everything nearby.",22:"Ice bolts slow the target to a crawl for 4.5 s.",23:"Bubbles up to three nearby allies with a 60-point shield.",24:"Teleports behind the frailest enemy, backstabs, then vanishes for a moment.",25:"Yo-yo yanks enemies towards your lines.",26:"Below half health, flies into a sugar rage: faster and harder hitting.",27:"Lobs stink bombs that leave a poison cloud for 6 s.",28:"Stomps the ground, knocking back and stunning everyone nearby.",29:"Blows the whistle to stun two or more nearby enemies."},Lv={ice:"slippery ice",lava:"lava pools",mud:"slowing mud",pit:"bottomless drops"};function rl(n){if(n>=22)return dd[n-22];let e=Ea(n),t=[...new Set((e.zones||[]).map(i=>Lv[i.k]))];return e.wind&&t.push("gusting wind"),e.storm&&t.push("lightning strikes"),e.moon&&t.push("low gravity"),t.length?"Hazards: "+t.join(", ")+".":""}var lu=()=>V?.solo||su,Dv=["Single","Line of 5","Wedge","Square 3\xD73","Column of 4","Copied squad"],Zd=["One independent battle at a time. Mix factions freely.","First to three wins. Bank spare credits and invest in upgrades between rounds.","Defend your keep and destroy theirs. Both keeps start in the back row.","Win districts across a 24-territory campaign. Own 13 or lead after 24 rounds.",...md],Uv=["Keep the credits","+6.5% team power next round","+6% team health next round","Earn 300 credits next round"],Tn=(n,e)=>eu(Et.pdToken,n,e);function pt(n){if(mn.open){ge("error").textContent=n;return}clearTimeout(Gd),ge("toast").textContent=n,Gd=setTimeout(()=>ge("toast").textContent="",3300)}window.onunhandledrejection=n=>{pt(n.reason?.message||"Connection lost. Try again."),fn=!1};function At(n,e){ge("toast").textContent="",mn.innerHTML=ae("\u2715","closeBox()","close")+"<small>Professional Destructions</small><h2>"+n+"</h2>"+e+"<p id=error class=err></p>",mn.open||mn.showModal()}function Wt(){mn.close()}function Ha(n){ms++,clearTimeout(nu),Wt(),ft=n,Zn.style.cursor="",document.body.className=n,yt=!0,Tt=qn=null,Zr.innerHTML="",Sn=!1}var Jd=()=>"<div class=brand><span class=crest>PD</span> Staffroom league</div>",Nv=()=>_i?.id||"local",vs=n=>"war5."+Nv()+"."+n,cu=()=>vs("draft."+V.code+"."+V.turn),jd={name:"Deputy Duck",r:4,hp:205,dmg:22,speed:2,size:1.3,look:0},Hr=()=>({...$n("school",{}),list:[],power:0,at:8,perk:0,custom:JSON.parse(Et[vs("custom")]||"null")||jd});function Ga(){!zi&&location.hash.startsWith("#watch-")&&window.history.replaceState(null,"",location.pathname+location.search),Ha("home"),V=null,Xe=null,al=null,Bi(0,"home"),ps(xi||ci,ci),Zr.innerHTML="<header>"+Jd()+"<div class=row>"+ae("Standings","ladder()","plain")+ae("How to play","guide()","plain")+ae(_i?Ze(_i.name):"Sign in","account()")+"</div></header><div class=splash><main><span class=kicker>1V1 &nbsp; / &nbsp; TACTICAL AUTO BATTLER</span><h1><span>Professional</span><em>Destructions</em></h1><p>Build your army in secret. Watch the clash unfold.</p><div class=launch>"+ae("Host a battle <span>\u2192</span>","configure(false)","primary")+ae("Join a room","joinBox()")+ae("Solo sandbox","configure(true)")+ae("My battles <small>Resume or replay \u2197</small>","rooms()","quiet")+"</div></main><div class=matchup><b>Principal</b><strong>VS</strong><b>Blink Imp</b></div></div><footer><div class=row>"+ae("School","school()")+ae("Report","archive()")+ae("Unit creator","creator()")+ae("Settings","preferences()")+'<a class=link href="./paintball.html">Play paintball \u2197</a></div><span class=muted>Silent play &nbsp; \xB7 &nbsp; No planning timer</span></footer>'}function Fv(){At("Your first battle","<p>Try Chaos Mode for surprise events, or pick one modifier. Watch in Cinema for slow-motion close-ups. Use \u2039 and \u203A to step through the action, Studio to inspect or bookmark, and Highlights for the best moments.</p><div class=mode><b>1 &nbsp; Enter a room</b><p>Sign in with your paintball key or create a profile. Host a room and share its code privately. Either teacher can deploy first.</p><b>2 &nbsp; Build an army</b><p>Your half is highlighted by your team colour. Pick a faction, then click or drag to place a squad. Drag a placed unit in Single mode to move it. Right-click removes pieces. Use WASD to pan, R to rotate a formation and Roster to collapse the tray. The dotted line estimates the opening route. Try Auto-fill for a starter army.</p><b>3 &nbsp; Lock in</b><p>Each submission is final. Wait for confirmation before closing. The second submission triggers the battle. Open My battles anytime to watch it.</p></div><p>Hold position lasts 20 seconds. Guard stays near its starting point for 14 seconds. Command powers trigger at your chosen time. If time expires, surviving combat health breaks ties. Buildings other than keeps and recruitment halls need active fighters to stay in play.</p>"+ae("Try the sandbox","configure(true)","primary"))}function $d(){At("Settings","<p>Sound is always off. Laptop mode lowers the 3D resolution while keeping the menus sharp.</p>"+ae("Laptop mode \xB7 "+(xi?"On":"Off"),"qualityToggle()",xi?"active":"")+" <div class=form><label>Frame limit"+Pt("fps",[24,40,60],[24,40,60].indexOf(vu),"graphics()")+"</label><label>Potato mode"+Pt("potato",["Off","On"],+ci,"graphics()")+"</label><label>Auto optimise"+Pt("auto",["Off","On"],+yu,"graphics()")+"</label></div>"+ae("Fullscreen","document.documentElement.requestFullscreen()"))}function Ov(){xi=!xi,Et.lowSim=xi,ps(xi||ci,ci),yt=!0,$d()}function qr(n){return _i?!1:(al=n,hu(),!0)}function hu(){if(_i)return At("Player profile","<p>Signed in as <strong>"+Ze(_i.name)+"</strong>. This private key restores your account on another laptop. Save it somewhere safe.</p><details><summary>Show recovery key</summary><code>"+Ze(Et.pdToken)+"</code>"+ae("Copy key","copyKey()")+"</details><p></p>"+ae("Sign out","logout()")+" "+ae(al?"Continue \u2192":"Back to lobby","continueLogin()","primary"));At("Sign in or register",'<p>Already played paintball here? Use the same recovery key. Your original account still works.</p><form onsubmit="event.preventDefault();login(false)" class=row><input id=token autocomplete=off type=password placeholder="Recovery key" required>'+ae("Sign in","void 0","primary")+'</form><div class=mode><b>New player</b><p>Create a permanent profile and save your key.</p><form class=row onsubmit="event.preventDefault();login(true)"><input id=name maxlength=16 required placeholder="Nickname">'+ae("Create account","void 0")+"</form></div>")}async function Bv(n){if(fn)return;let e=ge("name").value.trim(),t=n?crypto.randomUUID():ge("token").value.trim();if(n&&!e)return pt("Enter a name.");fn=!0;try{_i=await eu(t,n?"new":"getUser",{name:e}),Et.pdToken=t}finally{fn=!1}n?hu():Kd()}function Kd(){let n=al;Ga(),n?.()}function kv(){delete Et.pdToken,delete Et.pdRoom,_i=null,Ga()}async function zv(){await navigator.clipboard.writeText(Et.pdToken),ge("error").textContent="Key copied."}async function Qd(){if(qr(Qd))return;At("48-hour standings","Loading\u2026");let n=await Tn("board");if(!mn.open)return;let e=n.find(t=>t.mine);At("48-hour standings","<p>Battle simulator wins over the last two days. Paintball has a separate table.</p>"+(e?"<div class=mode>Career &nbsp; "+e.totalwins+" W \xB7 "+e.losses+" L \xB7 "+e.career+" games</div>":"")+(n.filter(t=>t.games).map((t,i)=>'<div class="room mode"><b>'+(i+1)+" &nbsp; "+Ze(t.name)+(t.mine?" (you)":"")+"</b><em>"+t.wins+" wins / "+t.games+" games</em></div>").join("")||"No duels yet."))}async function e0(){if(qr(e0))return;At("My battles","Checking your rooms\u2026");let n=await Tn("list");mn.open&&At("My battles",n.map(e=>ae("<span>"+Fi[e.mode]+" \xB7 "+Ze(e.rival||"Awaiting rival")+"<small>"+Ze(e.code)+" &nbsp; / &nbsp; Round "+e.turn+"</small></span><em>"+e.status+" \u2192</em>","openRoom('"+e.code+"')","room")).join("")||"<p>No rooms yet. Host a private battle or enter a friend\u2019s code.</p>")}function t0(){qr(t0)||At("Join a room",'<p>Enter your co-teacher\u2019s eight-character room code.</p><div class=row><input id=code maxlength=8 placeholder="Room code">'+ae("Join \u2192","openRoom(document.getElementById('code').value.trim().toUpperCase(),true)","primary")+"</div>")}async function ol(n,e=!1,t){if(!/^[A-F0-9]{8}$/.test(n))return pt("Check the eight-character code.");let i=await Tn(e?"join":"get",{code:n,turn:t});Jn(i)}function uu(n){if(!n&&qr(()=>uu(!1)))return;let e=zr;!n&&!su&&e.map>=Lr&&(e.map=0),At(n?"Solo sandbox":"Host a battle","<div class=form><label>Mode"+Pt("mode",Fi,e.mode,"changeMode("+n+")")+"</label><label>Map"+Pt("map",n||su?oi:oi.slice(0,Lr),e.map,"changeMode("+n+")")+"</label><label>Base budget"+Pt("budget",[1e3,1800,3e3,5e3],[1e3,1800,3e3,5e3].indexOf(e.budget))+"</label><label>Command"+Pt("manual",["Hands off","Scheduled powers"],+e.manual)+"</label><label>Modifier"+Pt("rule",Aa,e.rule||0,"changeMode("+n+")")+"</label><label>Battle events"+Pt("chaos",["Off","Chaos Mode"],+!!e.chaos,"changeMode("+n+")")+' </label></div><canvas id="terrainCard" width="720" height="258" aria-label="Arena preview"></canvas><div class=mode><b>'+(e.rule===11?"Blue\u2019s first mobile unit becomes a giant. Red brings a full army.<br>":"")+(e.chaos?"A surprise event every 6.8 seconds.<br>":"")+Fi[e.mode]+"</b><p>"+Zd[e.mode]+"</p>"+(rl(e.map)?"<p><b>"+oi[e.map]+"</b> \xB7 "+rl(e.map)+"</p>":"")+"</div><p>"+(n?"Experiment against a computer opponent. Results stay on this device for this session.":"There\u2019s no deployment deadline. You\u2019ll get a code to share.")+"</p>"+ae(n?"Plan army \u2192":"Create room \u2192","createRoom("+n+")","primary full")),ge("terrainCard")&&kd(e.map,ge("terrainCard"))}function n0(){zr={mode:+ge("mode").value,map:+ge("map").value,budget:[1e3,1800,3e3,5e3][+ge("budget").value],rule:+ge("rule").value,chaos:!!+ge("chaos").value,manual:!!+ge("manual").value}}function Vv(n){n0(),uu(n)}async function Hv(n){if(!fn){if(n0(),n){let{mode:e,map:t,budget:i,manual:s}=zr;Jn({solo:!0,run:crypto.randomUUID(),state:Gh(e,t,i,s,zr.rule,zr.chaos),turn:1,latest:1,code:"SOLO",names:[_i?.name||"You","Coach Byte"],side:0,locked:[!1,!1],armies:[null,null]});return}fn=!0;try{Jn(await Tn("host",{settings:{...zr,large:!0,tactics:!0}}))}finally{fn=!1}}}function Jn(n){if(ps(xi||ci,ci),V=n,jt=[],Vs=null,_s=null,Gr=!1,kr=0,n.state.phase)return Ty();if(n.result)return d0();if(n.locked[n.side])return Xv();n.solo?(n.teams||=[Hr(),Hr()],wn=n.teams,ht=0,ve=wn[0]):(wn=null,ht=n.side,ve=JSON.parse(Et[cu()]||"null")||Hr()),xs=[],Wr=[],un=0,Yn=0,jn=!1,za=0,bn=0,Va=null,ka=!1,gs=1,Vr=0,Ha("deploy"),Bi(n.state.map,"deploy",n.side,n.state.mode,n.state.large,[],[],n.state.tactics),n.state.mode===16&&(un=n.state.picks[ht][0],Yn=nt[un].f),i0(),n.state.mode===16&&pt("Your picks \xB7 "+n.state.picks[ht].map(e=>nt[e].name).join(", ")+" \xB7 Open Find for your pool"),n.state.mode===4&&n.state.garrisons[n.state.target]&&pt("Defending garrison \xB7 "+n.state.garrisons[n.state.target].map(e=>nt[e].name).join(", ")),n.solo||ll()}function ll(){let n=ms;clearTimeout(nu),nu=setTimeout(async()=>{if(n===ms){try{let e=await Tn("get",{code:V.code,turn:V.turn});if(n!==ms)return;if(ft==="prep"&&e.state.revision!==V.state.revision||e.result||e.locked[e.side]&&ft==="deploy"){Jn(e);return}V=e,ge("rival")&&(ge("rival").textContent=cl())}catch{n===ms&&pt("Reconnecting to your room\u2026")}n===ms&&ll()}},ft==="prep"?4e3:ft==="wait"?6e3:13e3)}function cl(){return(V.state.rule?Aa[V.state.rule]+" \xB7 ":"")+(V.state.chaos?"Chaos \xB7 ":"")+Gv()}function Gv(){if(V.solo)return wn?.[1].list.length?"Red \xB7 "+wn[1].list.length+" placed by you":"Red \xB7 Coach Byte auto-fills";let n=1-V.side;return V.names[n]?V.names[n]+(V.locked[n]?" \xB7 Locked":" \xB7 Planning"):"Waiting for rival"}function hl(){return V.viewer?"<b>Screening</b>":V.solo?"<b>Sandbox</b>":ae("Room <em>"+V.code+"</em> \u29C9","copyRoom()")}async function Wv(){await navigator.clipboard.writeText(V.code),pt("Room code copied")}function Xv(){Ha("wait"),Bi(V.state.map,"deploy",V.side,V.state.mode,V.state.large,[],[],V.state.tactics),ve=V.armies[V.side],Zr.innerHTML="<header>"+Jd()+ae("Lobby","home()")+"</header><div class=waitbox><small>Orders received</small><h2>Army locked in</h2>"+hl()+"<p id=rival>"+Ze(cl())+"</p><p>You can close this tab. Come back to <strong>My battles</strong> for the replay when both sides are ready.</p>"+ae("Back to lobby","home()","primary")+"</div>",ll()}var Xn="";function fu(n){Xn=n==="pan"||n==="orbit"?Xn===n?"":n:"",!Xn&&!["orbit","pan"].includes(n)&&zd(n==="side"?ht?"right":"left":n),Zn.style.cursor=Xn?"grab":"";let e=document.querySelector(".float .status:last-child");e&&(e.textContent=Xn?"Drag to "+Xn+" \xB7 Click again to place":"Drag to place \xB7 Right-click to remove"),qn=null,yt=!0,document.querySelectorAll(".views button").forEach((t,i)=>t.classList.toggle("active",["reset","top","side","orbit","pan"][i]===(Xn||n)&&(!["orbit","pan"].includes(n)||!!Xn)))}function i0(){let n=document.querySelector(".views .active")?.textContent==="My side";Xn="",Zn.style.cursor="";let e=V.state,t=V.side;Zr.innerHTML="<header><div class=row>"+ae("\u2190 Lobby","home()")+hl()+(V.solo?"<div class=teams role=group aria-label='Team to place'>"+ae("Blue \xB7 left","switchTeam(0)",ht?"":"on blue")+ae("Red \xB7 right","switchTeam(1)",ht?"on red":"")+"</div>":'<b class="'+(t?"red":"blue")+'">'+(t?"RED \xB7 RIGHT":"BLUE \xB7 LEFT")+"</b>")+"</div><div class=row><span id=rival class=muted>"+Ze(cl())+"</span>"+ae("Inspect","showModel()")+ae("Find","catalogue()")+ae("Round "+V.turn+" \xB7 "+Fi[e.mode],"worldMap()")+'</div></header><div class="strip between"><div class=row>'+Pt("faction",lu()?Ta:Ta.slice(0,17),Yn,"chooseFaction()")+Pt("formation",Dv,bn,"formationChange()")+Pt("order",$o,za,"orderChange()")+"</div><div class=row>"+ae("\u21B6 Undo","undoArmy()")+ae("Redo","redoArmy()")+ae("Erase","eraseMode()")+(V.solo?ae(ht?"Copy blue \u2192 red":"Copy red \u2192 blue","mirrorTeam()")+ae("Clear "+(ht?"red":"blue"),"clearArmy()"):"")+ae("Formation","toolsBox()")+ae("Command","commandPanel()")+"</div></div><div class=float><span class=status>"+oi[e.map]+" \xB7 "+(ht?"Deploy on red \u2192":"\u2190 Deploy on blue")+"</span>"+(rl(e.map)?"<span class=status>"+rl(e.map):"<span hidden>")+"</span><span class=status>Drag to place \xB7 Right-click to remove</span></div><div class=views><small>View</small>"+ae("3D","cameraPlan('reset')","active")+ae("Top","cameraPlan('top')")+ae("My side","cameraPlan('side')")+ae("Orbit","cameraPlan('orbit')")+ae("Pan","cameraPlan('pan')")+ae("Roster","focusMode()")+"<small>Scroll to zoom</small></div><div class=dock><nav id=nav></nav><div id=cards class=cards></div><div class=action><div><span class=total id=budget></span><small id=count></small></div><p id=detail></p><div class=row>"+ae("Auto-fill","autoFill()")+ae("Orders","ordersBox()")+ae(V.solo?"Start battle \u2192":"Lock in \u2192","confirmBattle()","primary")+"</div></div></div>",fu(n?"side":"reset"),Vi()}function qv(){let n=[["Staff",0],["Students",1],["Australia",2],["Medieval",3],["Fantasy",6],["Undead",7],["Animals",11],["Buildings",15],["Custom",16]];lu()&&n.splice(0,0,["Legends",22],["Staffroom",21],["Mythic",19],["Playground",20],["Warband",17],["Science Fair",18]),ge("nav").innerHTML=n.map(([e,t])=>ae(e,"switchFac("+t+")",Yn===t?"tab on":"tab")).join("")+ae("Unit creator +","creator()")}function Vi(){ge("cards").classList.toggle("many",Yn===22||Yn===21),ge("faction").value=Yn,qv();let n=Yn===16?[-1]:nt.map((e,t)=>e.f===Yn?t:-2).filter(e=>e!==-2);ge("cards").innerHTML=n.map(e=>{let t=Jt(ve,e);return ae((e<0?"<i class=glyph>"+Pv[t.r]+"</i>":'<canvas class=portrait width=112 height=112 data-model="'+e+'"></canvas>')+"<span>"+Ze(t.name)+"<small>"+t.trait+"</small><b>\u25C6 "+t.cost+"</b></span>","chooseUnit("+e+")",un===e&&!jn?"active":"",!Dr(V.state,ht,e))}).join("");for(let e of ge("cards").children)e.title=e.innerText+" \xB7 "+du(Jt(ve,n[[...ge("cards").children].indexOf(e)]));hd(ge("cards"),ht),ge("cards").querySelector(".active")?.scrollIntoView({block:"nearest",inline:"nearest"}),vi()}function Yv(){let n=Jt(ve,un);if(un<0)return pt("Custom units can be viewed on the battlefield.");At(Ze(n.name),'<canvas tabindex=0 aria-label="Rotate model" id=turntable width=720 height=720></canvas><small>Drag or use \u2190 \u2192 to rotate</small><p>'+du(n)+"</p><p>"+Ze(ru[n.r]||n.trait)+"</p>"),ud(ge("turntable"),un,ht)}function du(n){return n.hp+" HP \xB7 "+n.dmg+" power \xB7 "+n.range+" reach \xB7 "+n.speed+" speed"}function pu(n){Yn=n,un=n===16?-1:nt.findIndex(e=>e.f===n),jn=!1,Vi()}function Zv(){pu(+ge("faction").value)}function s0(n){un=n,jn=!1,Vi()}function Jv(){bn=+ge("formation").value,bn===5&&!Va&&(bn=0,ge("formation").value=0,pt("Copy a squad in Army tools first."))}function jv(){za=+ge("order").value}function $v(){jn=!jn,Vi()}function vi(){let n=V.state,e=as(n,ht)-Bs(ve);ge("budget").textContent=n.rule===9?"\u25C6 Unlimited":"\u25C6 "+e+" left",ve.squads=ve.list.map(i=>ve.tags?.[i.slice(1,3)]||0),ge("count").textContent=ve.list.length+(n.rule===11&&!ht?" / 1 giant":n.rule===9?" / 96 pieces":" / 96 pieces \xB7 "+as(n,ht)+" budget");let t=Jt(ve,un);ge("detail").textContent=jn?"Erase mode \xB7 select a unit to return":({"Substitute Teacher":"Occasionally runs the wrong way","Kindergarten Teacher":"Summons tiny helpers","IT Technician":"Reboots fallen Future units","Deputy Principal":"Sends one rival to detention","Canteen Lady":"Leaves slippery lunch spills",Librarian:"Delays nearby abilities","Union Rep":"Stops nearby teams for a meeting","PE Coach":"Sprints and celebrates KOs",Principal:"Rallies nearby staff","Class Clown":"Distracts nearby rivals"}[t.name]||du(t))+(ru[t.r]?" \xB7 "+ru[t.r]:""),ge("rival")&&(ge("rival").textContent=cl()),V.solo||(Et[cu()]=JSON.stringify(ve)),yt=!0}function hi(){xs.push(structuredClone(ve)),xs.length>60&&xs.shift(),Wr=[]}function ul(n){ve=n,wn&&(wn[ht]=n)}function r0(){xs.length&&(Wr.push(ve),ul(xs.pop()),Vi())}function a0(){Wr.length&&(xs.push(ve),ul(Wr.pop()),Vi())}function o0(n){!wn||ht===n||(ht=n,ve=wn[n],V.state.mode===16&&(un=V.state.picks[n][0],Yn=nt[un].f),xs=[],Wr=[],jn=!1,i0())}function Kv(){if(V.state.rule===11&&!ht)return pt("Choose a single mobile giant for Blue.");let n=wn[1-ht];if(!n.list.length)return pt("Place the other team first.");hi(),ve.custom=n.custom,ve.list=[];for(let e of n.list)Bs({...ve,list:[...ve.list,e]})<=as(V.state,ht)&&ve.list.push([...e]);vi(),pt("Copied "+ve.list.length+" units")}function au(n,e,t,i,s,r){return V.state.rule===11&&!r&&(n.list.length||!Jt(n,e).speed)||!Dr(V.state,r,e)||V.state.mode===14&&n.list.length&&n.list[0][0]!==e||n.list.length>=(V.state.edition===13?96:80)||t<4||t>Ot(V.state.map,V.state.large)||Math.abs(i)>Ht(V.state.large)||(V.state.mode===2||V.state.mode===6||V.state.mode===12&&!r)&&t===Ot(V.state.map,V.state.large)&&!i||n.list.some(a=>a[1]===t&&a[2]===i)||Bs(n)+Jt(n,e).cost>as(V.state,r)?!1:(n.list.push([e,t,i,s]),!0)}function Wd(n,e,t){let i=ht;if(n*=i?1:-1,n<4||n>Ot(V.state.map,V.state.large)||Math.abs(e)>Ht(V.state.large))return;if(t||jn){ve.list=ve.list.filter(r=>r[1]!==n||r[2]!==e),vi();return}let s=bn===5?Va:[[0,0]];bn===1&&(s=[-2,-1,0,1,2].map(r=>[0,r])),bn===2&&(s=[[0,0],[1,1],[1,-1],[2,2],[2,-2]]),bn===3&&(s=Array.from({length:9},(r,a)=>[a%3-1,Math.floor(a/3)-1])),bn===4&&(s=[[0,0],[1,0],[2,0],[3,0]]);for(let[r,a,o=un,l=za]of s){for(let h=0;h<Vr;h++)[r,a]=[-a,r];au(ve,o,n+r*gs,e+a*gs,l,i),ka&&au(ve,o,n+r*gs,-e-a*gs,l,i)}vi()}function l0(n,e){let t=Array.from({length:60},(s,r)=>r);if(lu())for(let s=_d;s<nt.length;s++)t.push(s);t=t.filter(s=>Dr(V.state,e,s)),V.state.mode===14&&(t=[n.list[0]?.[0]??(e===ht?un:4)]);let i=(V.turn*11+e*19+V.state.map)%t.length;for(let s=0;s<160;s++){let r=t[(s*7+i)%t.length];au(n,r,V.state.large?6+s%9+9*Math.floor(s/135):5+s%5+Math.floor(s/75)*5,V.state.large?(s*11+Math.floor(s/27))%27-13:(s*7+Math.floor(s/15))%15-7,s%3?0:4,e)}}function Qv(){hi(),l0(ve,ht),vi()}function fl(){At("Army tools","<div class=row>"+ae("Rotate "+Vr*90+"\xB0","turnGroup()")+ae("Mirror "+(ka?"on":"off"),"mirrorGroup()")+ae("Spacing "+gs,"gapGroup()")+"</div><p>Copy the current formation and click a new origin to stamp it. Only legal, affordable cells are filled.</p><div class=row>"+ae("Copy squad","copySquad()")+ae("Clear army","clearArmy()")+ae("Reset camera","resetView()")+"</div><div class=mode><small>Saved on this device</small><p class=row>"+Pt("slot",["Slot 1","Slot 2","Slot 3"],0)+ae("Save army","saveArmy()")+ae("Load army","loadArmy()")+"</p></div><p>Press R to rotate. Scroll to zoom. Select a unit and click Inspect. Ctrl+Z undoes the last stroke.</p>")}function c0(){Vr=(Vr+1)%4,mn.open?fl():pt("Rotation "+Vr*90+"\xB0")}function ey(){gs=3-gs,fl()}function ty(){ka=!ka,fl()}function ny(){if(!ve.list.length)return pt("Place units first.");let[,n,e]=ve.list[0];Va=ve.list.map(([t,i,s,r])=>[i-n,s-e,t,r]),bn=5,ge("formation").value=5,Wt()}function iy(){hi(),ve.list=[],vi(),Wt()}function sy(){Fa(),yt=!0,Wt()}function ry(){Et[vs("slot"+ge("slot").value)]=JSON.stringify(ve),Wt(),pt("Army saved")}function ay(){let n=Et[vs("slot"+ge("slot").value)];if(!n)return pt("Empty slot");hi(),ul(JSON.parse(n)),V.state.manual||(ve.power=0),[1,3,4].includes(V.state.mode)||(ve.perk=0),Vi(),Wt()}function oy(){let n=V.state;At("Commander orders",(n.manual?"<div class=form><label>Power"+Pt("power",Vh,ve.power)+'</label><label>Trigger after (seconds)<input id=delay type=number min=1 max=40 value="'+ve.at+'"></label></div>':"<p>Hands-off match. Powers are disabled.</p>")+"<p>Schedule a single intervention before deployment. Both players can leave while the battle resolves.</p>"+([1,3,4].includes(n.mode)?"<label>Investment \xB7 200 credits"+Pt("perk",Hh,ve.perk)+"</label><p>"+Uv.slice(1).join(" \xB7 ")+"</p>":"")+ae("Save orders","saveOrders()","primary"))}function ly(){hi(),ve.power=+(ge("power")?.value||0),ve.at=Math.max(1,Math.min(40,Math.round(+ge("delay")?.value||8))),ve.perk=+(ge("perk")?.value||0),vi(),Wt()}function mu(){let n=ft==="deploy"?ve.custom:JSON.parse(Et[vs("custom")]||"null")||jd;At("Unit creator",'<div class=form><label>Name<input id=unitName maxlength=20 value="'+Ze(n.name)+'"></label><label>Specialty'+Pt("role",Pr.slice(0,8).map(t=>t[7]),n.r)+"</label><label>Appearance"+Pt("look",vd,n.look)+"</label>"+[["hp",40,360,5],["dmg",8,48,1],["speed",1,4,.1],["size",.7,1.6,.1]].map(([t,i,s,r])=>"<label>"+{hp:"Health",dmg:"Power",speed:"Speed",size:"Size"}[t]+' <em id="'+t+'val"></em><input type=range id="'+t+'" value="'+n[t]+'" min='+i+" max="+s+" step="+r+"></label>").join("")+Object.entries(S0).map(([t,i])=>"<label>"+t+Pt(t,i,n[t]||0)+"</label>").join("")+"</div><div class=between><strong id=quote class=total></strong>"+ae("Save recruit","saveRecruit()","primary")+'</div><div class="row wrap">'+ae("Training","trial()")+ae("Copy design","shareUnit()")+Pt("closet",["Saved designs",...$n("closet").map(t=>t.name)],0,"dress()")+'</div><div class=row><input id=blueprint placeholder="Paste design">'+ae("Import","importUnit()")+"</div><p>One custom design per army. Editing updates all copies.</p>");function e(){let t=dl();ge("quote").textContent="\u25C6 "+Ur(t).cost+" each";for(let i of["hp","dmg","speed","size"])ge(i+"val").textContent=t[i]}mn.querySelector(".form").oninput=e,e()}function dl(){return{...Object.fromEntries(Object.keys(S0).map(n=>[n,+ge(n).value])),name:ge("unitName").value.trim()||"Recruit",look:+ge("look").value,r:+ge("role").value,hp:+ge("hp").value,dmg:+ge("dmg").value,speed:+ge("speed").value,size:+ge("size").value}}function cy(){let n=dl();xl(n),Wt(),pt("Recruit saved in Custom")}function h0(){if(!V.solo)try{Wh(ve,V.state,V.side)}catch(n){return pt(n.message)}if(V.solo){let n=wn[1];n.list.length||(n=Hr(),l0(n,1),V.state.manual&&(n.power=1));let e=0;try{V.armies=[wn[0],n].map((t,i)=>(e=i,Wh(t,V.state,i)))}catch(t){return o0(e),pt((e?"Red: ":"Blue: ")+t.message)}return d0()}At("Lock in "+ve.list.length+" units?","<p>Your placement is final for this round. You can leave after confirmation and watch later from My battles.</p>"+ae("Lock in army","submitArmy()","primary"))}async function hy(){if(fn)return;fn=!0;let n=ms,e=cu();try{let t=await Tn("submit",{code:V.code,turn:V.turn,army:ve});delete Et[e],n===ms&&Jn(t)}finally{fn=!1}}async function uy(){if(V.solo)return Jn({...V,state:V.next,teams:[11,16].includes(V.state.mode)?null:V.teams,turn:V.turn+1,latest:V.turn+1,result:null,next:null,armies:[null,null]});if(V.turn<V.latest)return ol(V.code);if(!fn){fn=!0;try{Jn(await Tn("next",{code:V.code,turn:V.turn}))}catch(n){let e=await Tn("get",{code:V.code});if(e.turn===V.turn)throw n;Jn(e)}finally{fn=!1}}}function gu(n){let e=[3,4].includes(n.mode)?[0,1].map(t=>n.lands.filter(i=>i===t).length):n.score;return"<p>"+([3,4].includes(n.mode)?"Districts":"Wins")+" &nbsp; "+e.join(" \u2013 ")+(n.champion!==void 0?n.champion<0?" \xB7 Championship drawn":" \xB7 Champion "+Ze(V.names[n.champion]):n.done?" \xB7 "+(e[0]===e[1]?"Series drawn":Ze(V.names[+(e[1]>e[0])])+" wins the series"):"")+"</p>"}function fy(){let n=V.next||V.state;At(Fi[n.mode],gu(n)+"<p>"+Zd[n.mode]+"</p>"+(n.mode===4&&n.target>=0?"District "+(n.target+1)+" \xB7 "+(n.garrisons[n.target]||[]).map(e=>nt[e].name).join(", "):"")+(n.mode===4?v0(n,!1):n.mode===3?"<div class=world>"+n.lands.map((e,t)=>'<div class="side'+e+(t===n.target&&!n.done?" target":"")+'">'+(t+1)+"</div>").join("")+"</div>"+(n.done?"":"Contested district "+(n.target+1)+" \xB7 "+oi[n.map]):"")+V.names.map((e,t)=>'<p class="'+(t?"red":"blue")+'">'+Ze(e||"Open seat")+([1,3,4].includes(n.mode)?" \xB7 Bank "+n.bank[t]+" \xB7 Power level "+n.tech[t]+" \xB7 Health level "+n.fort[t]:"")+"</p>").join("")+(!V.solo&&!V.viewer?'<div class="row wrap">'+Array.from({length:V.latest},(e,t)=>ae("R"+(t+1),"openRoom('"+V.code+"',false,"+(t+1)+")","",V.turn===t+1)).join("")+"</div>":"")+(V.result?ae("Results","results()"):""))}var u0=["Free","Cinema","Follow","POV"],f0=[.25,.5,1,2,5,10];function d0(){Ha("play"),Xe=Md(V.state,V.armies),V.result=Xe.result,V.next=yd(V.state,V.armies,Xe.result.winner,Xe.result),Wy(),Bi(V.state.map,"play",V.side,V.state.mode,V.state.large,[],[],V.state.tactics),ot=0,Sn=!0,iu=performance.now(),Xr=1,gl(),Hd(Xe,V.names);let n=vs("marks."+V.code+"."+V.turn);We={camera:"Cinema",follow:0,bars:!1,light:0,key:n,marks:V.solo?[]:JSON.parse(Et[n]||"[]")},Zr.innerHTML="<header><div class=row>"+ae("\u2190 Lobby","home()")+hl()+"</div>"+ae(Fi[V.state.mode]+" \xB7 Round "+V.turn,"worldMap()")+"<div class=row>"+(!V.solo&&!V.viewer?ae("Room chat","social()"):"")+ae("Studio","desk()")+ae("Highlights","cuts()")+'<button id=light onclick="light()">Day</button>'+ae("Results \u2192","results()","primary")+"</div></header><div id=legends></div><div id=callout></div><div class=score><span class=blue>"+Ze(V.names[0])+"</span><b id=alive></b><span class=red>"+Ze(V.names[1])+"</span></div><div class=feed id=feed></div><div class=toolbar><div class=row>"+ae("\u21BA","restart()")+ae("\u2039","step(-1)")+ae("\u203A","step(1)")+'<button id=toggle onclick="toggle()">Pause</button><b id=time></b><input aria-label="Replay time" type=range min=0 step=0.1 max='+Xe.result.tick+' id=seek oninput="seekTo(+this.value)">'+Pt("speed",f0.map(e=>e+"\xD7"),2,"setSpeed()")+Pt("camera",u0,1,"setCamera()")+Pt("follow",Xe.all.map((e,t)=>(e.i?"Red":"Blue")+" "+(t+1)+" \xB7 "+e.name),0,"followUnit()")+ae("Health","bars()")+ae("Reset","freeView()")+"</div></div>",V.viewer&&(ml(),ot=Math.min(V.elapsed*10,Xe.result.tick),Sn=ot<Xe.result.tick),zi&&zi[1]===V.code&&+zi[2]===V.turn&&(Jr(+zi[3]),zi=null)}function dy(){Xr=f0[+ge("speed").value]}function pl(){We.camera=u0[+ge("camera").value],Fa(),yt=!0}function ml(){ge("camera").value=0,pl()}function py(){We.follow=+ge("follow").value,We.camera!=="POV"&&(ge("camera").value=2),pl()}function my(){We.bars=!We.bars,yt=!0}function Jr(n){We.queue=null,Sn=!1,ot=Math.max(0,Math.min(n,Xe.result.tick)),yt=!0}function p0(){ot>=Xe.result.tick&&(ot=0),Sn=!Sn,yt=!0}function m0(){We.queue=null,Wt(),ot=0,Sn=!0,yt=!0}function xu(){Jr(Xe.result.tick);let n=Xe.result;At(n.winner<0?"Draw":V.names[n.winner]==="You"?"You win!":Ze(V.names[n.winner])+" wins!","<p>"+Ze(n.reason)+" \xB7 "+n.tick/10+" seconds \xB7 "+n.alive.join(" \u2013 ")+" remaining</p><div class=mode><small>Most valuable unit</small><h2>"+Ze(n.mvp)+"</h2>"+Ze(V.names[n.star])+" \xB7 "+n.damage+" damage \xB7 "+n.kills+" KOs</div><details class=breakdown><summary>Unit performance</summary><table><thead><tr><th>Unit</th><th>Damage</th><th>KOs</th><th>HP left</th></tr></thead><tbody>"+Xe.all.slice().sort((e,t)=>t.damage-e.damage).map(e=>'<tr><td class="'+(e.i?"red":"blue")+'">'+Ze(e.name)+"</td><td>"+Math.round(e.damage)+"</td><td>"+e.kills+"</td><td>"+Math.max(0,Math.round(e.hp))+"</td></tr>").join("")+"</tbody></table></details>"+gu(V.next)+'<div class="row wrap">'+ae("Newspaper","headline()")+ae("Awards","awards()")+ae("Best moment","cuts(true)")+ae("Highlights","cuts()")+ae("Replay","restart()")+ae("Series","worldMap()")+ae("Lobby","home()")+(V.viewer||V.next.done?"":ae(V.turn<V.latest?"Latest round":"Next round \u2192","nextRound()","primary"))+"</div>")}function gy(){wy();let n=[0,0];Xe.frames[ot>=Xe.result.tick?Xe.frames.length-1:Math.min(Xe.frames.length-1,Math.floor(ot/2))].forEach((i,s)=>{i[2]>0&&n[Xe.all[s].i]++}),We.duel=n[0]===1&&n[1]===1,We.duel&&We.duelStart===void 0&&(We.duelStart=ot),ge("alive").textContent=V.state.mode===5?"Hill "+(Xe.timeline[Math.max(0,Math.floor(ot)-1)]||[0,0]).map(i=>(i/10).toFixed(1)).join(" / "):We.duel?"FINAL DUEL":n.join(" : ");let e=Xe.frames[Math.min(Xe.frames.length-1,Math.floor(ot/2))];ge("legends")&&We.lastRows!==e&&(We.lastRows=e,ge("legends").innerHTML=Xe.all.filter(i=>(i.boss||i.leader)&&e[i.id]?.[2]).slice(0,4).map(i=>'<div class="'+(i.i?"red":"blue")+'">'+Ze(i.name)+'<progress max="'+i.max+'" value="'+e[i.id][2]+'"></progress></div>').join("")),ge("seek").value=ot,ge("time").textContent=(ot/10).toFixed(1)+"s",ge("toggle").textContent=Sn?"Pause":"Play";let t=Xe.events.filter(i=>i[0]<=ot&&i[0]>ot-36).slice(-4).map(([,i,s])=>"<div>"+Ze(Xe.all[i]?.name||(i===-2?"Hazard":"Fall"))+" \u203A "+Ze(Xe.all[s].name)+"</div>").join("");We.feed!==t&&(ge("feed").innerHTML=t,We.feed=t)}var Xd=[2,77];function g0(n){requestAnimationFrame(g0);let e=Math.max(0,Math.min(n-iu,250));if(iu=n,(ft!=="deploy"||mn.open)&&ki.clear(),ki.size&&!Tt){let t=Math.min(e,42)*.47;sl((+ki.has("KeyA")-ki.has("KeyD"))*t,(+ki.has("KeyW")-ki.has("KeyS"))*t,!0),qn=null,yt=!0}if(!(document.hidden||mn.open&&!yt)){if(ft==="play"&&Sn&&!mn.open){if(ot+=e*Xr/100*(We.camera==="Cinema"&&Xr===1&&(We.shot&&Math.abs(ot-We.shot.tick)<4||We.duel&&ot>=We.duelStart&&ot-We.duelStart<4)?.38:1),We.queue&&ot>=We.stop){x0();return}ot>=Xe.result.tick&&xu(),yt=!0}if(!(ft==="play"&&Sn&&n-tu<1e3/vu)&&(ft==="play"&&Sn&&yu&&!ci&&(kr=Math.max(0,kr+(e>57?2:-.1)),kr>=16&&!We.reduced&&(ps(!0,!1),We.reduced=1),kr>=38&&We.reduced===1&&(ps(!0,!0),We.reduced=2),kr===0&&We.reduced&&(ps(xi,!1),We.reduced=0)),!(!yt&&(ft!=="home"||n-tu<45)))){if(tu=n,yt=!1,ft==="play"&&gy(),ft==="home"){let t=Math.floor(n/1e4)%4,i=[[2,77],[39,27],[43,46],[44,95]][t];document.querySelectorAll(".matchup b").forEach((s,r)=>{let a=nt[i[r]].name;s.textContent!==a&&(s.textContent=a)}),Xd=i}Kh(n,ve,Xe,ot,ft==="deploy"?{hover:qn,box:Vs,order:Tt?.unit?.[3]??za,reach:jn?0:Jt(ve,Tt?.unit?.[0]??un).range,ghost:jn?null:Jt(ve,Tt?.unit?.[0]??un),side:ht,taken:qn&&ve.list.some(t=>t[1]===qn[0]*(ht?1:-1)&&t[2]===qn[1]),teams:wn?wn.map((t,i)=>({army:t,team:i})):[{army:ve,team:V.side}]}:ft==="play"?We:{homePair:Xd})}}}window.onresize=()=>yt=!0;Zn.oncontextmenu=n=>n.preventDefault();Zn.onpointerdown=n=>{if(["deploy","play"].includes(ft)&&(Zn.setPointerCapture(n.pointerId),Tt={x:n.clientX,y:n.clientY,right:n.button===2},ft==="deploy")){if(Xn||n.altKey||n.button===1){Tt.nav=n.shiftKey||Xn==="pan"?"pan":"orbit",qn=null;return}if(Gr||n.shiftKey){_s=Oa(n),Vs=[_s,_s];return}let[e,t]=Oa(n);if(!jn&&!Tt.right&&bn===0){let i=ve.list.find(s=>s[1]===e*(ht?1:-1)&&s[2]===t);if(i){Tt.unit=i;return}}hi(),Ba=null,Zn.onpointermove(n)}};Zn.onpointermove=n=>{if(ft==="deploy"){if(Tt?.nav){sl(n.clientX-Tt.x,n.clientY-Tt.y,Tt.nav==="pan"),Tt.x=n.clientX,Tt.y=n.clientY,yt=!0;return}if(Xn)return;let e=Oa(n);if(_s){Vs=[_s,e],yt=!0;return}if(qn=e[0]*(ht?1:-1)>=4&&Math.abs(e[0])<=Ot(V.state.map,V.state.large)&&Math.abs(e[1])<=Ht(V.state.large)?e:null,yt=!0,Tt?.unit)return;if(Tt&&qn&&String(e)!==Ba){if(Ba&&bn===0){let[t,i]=Ba.split(",").map(Number),s=e[0]-t,r=e[1]-i,a=Math.max(Math.abs(s),Math.abs(r));for(let o=1;o<a;o++)Wd(Math.round(t+o*s/a),Math.round(i+o*r/a),Tt.right)}Ba=String(e),Wd(...e,Tt.right)}}else ft==="play"&&Tt&&(We.camera!=="Free"&&ml(),sl(n.clientX-Tt.x,n.clientY-Tt.y,n.shiftKey||Tt.right),Tt.x=n.clientX,Tt.y=n.clientY,yt=!0)};Zn.onpointerup=n=>{if(!Tt?.unit||ft!=="deploy")return;let e=Tt.unit,[t,i]=Oa(n),s=t*(ht?1:-1);if(e[1]===s&&e[2]===i||!ve.list.includes(e)||s<4||s>Ot(V.state.map,V.state.large)||Math.abs(i)>Ht(V.state.large))return;if(ve.list.some(o=>o[1]===s&&o[2]===i)||([2,6].includes(V.state.mode)||V.state.mode===12&&!ht)&&s===Ot(V.state.map,V.state.large)&&!i)return pt("That square is occupied");hi();let r=e.slice(1,3);ve.tags??={};let a=ve.tags[r];delete ve.tags[r],e[1]=s,e[2]=i,ve.tags[[s,i]]=a||0,vi()};Zn.onlostpointercapture=()=>{if(Tt=null,!_s)return;let[[n,e],[t,i]]=Vs;_s=Vs=null,Gr=!1,yt=!0,jt=ve.list.filter(([,s,r])=>(s*(ht?1:-1)-n)*(s*(ht?1:-1)-t)<=0&&(r-e)*(r-i)<=0),jt.length?y0():pt("No units selected")};Zn.onpointerleave=()=>{qn=null,yt=!0};Zn.onwheel=n=>{(ft==="deploy"||ft==="play")&&(n.preventDefault(),qn=null,Vd(Math.exp(-n.deltaY*.001)),yt=!0)};var ki=new Set;window.addEventListener("keyup",n=>ki.delete(n.code));window.addEventListener("blur",()=>ki.clear());var qd;function gl(){document.body.classList.remove("watching"),clearTimeout(qd),ft==="play"&&(qd=setTimeout(()=>{ft==="play"&&Sn&&!mn.open&&document.body.classList.add("watching")},3600))}window.addEventListener("pointermove",gl);window.addEventListener("pointerdown",gl);window.onkeydown=n=>{gl(),!(mn.open||/INPUT|SELECT/.test(n.target.tagName))&&(ft==="deploy"&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&(["KeyW","KeyA","KeyS","KeyD"].includes(n.code)&&ki.add(n.code),n.code==="KeyR"&&!n.repeat&&c0(),n.code==="Escape"&&fu("reset")),ft==="deploy"&&n.ctrlKey&&n.key==="z"&&(n.preventDefault(),n.shiftKey?a0():r0()),ft==="play"&&((n.key===","||n.key===".")&&_0(n.key===","?-1:1),n.code==="Space"&&(n.preventDefault(),p0()),(n.key==="ArrowLeft"||n.key==="ArrowRight")&&Jr(ot+(n.key==="ArrowLeft"?-30:30))))};var zi=/^#watch-([A-F0-9]{8})-(\d+)-(\d+)$/.exec(location.hash);function Yd(){let n=/^#screen-([a-f0-9-]{36})$/.exec(location.hash);if(n){let t=()=>Tn("spectate",{invite:n[1]}).then(Jn);qr(t)||t();return}if(!zi)return;let e=()=>ol(zi[1],!1,+zi[2]);qr(e)||e()}function xy(n=!1){Wt(),ge("camera").value=1,pl(),Xr=1,ge("speed").value=2,We.queue=n?[Xe.best]:[...Xe.cuts],x0()}function x0(){let n=We.queue.shift();if(!n){xu();return}ot=Math.max(0,n.tick-14),We.stop=Math.min(Xe.result.tick,n.tick+13),Sn=!0,yt=!0}function _y(n){Wt(),Jr(n)}function _0(n){Jr((n<0?Math.ceil(ot/2)-1:Math.floor(ot/2)+1)*2)}function _u(){Sn=!1,yt=!0;let n=Xe.all[We.follow],e=n.id,t=r=>ae((r/10).toFixed(1)+"s","jump("+r+")"),i=Xe.frames[Math.min(Xe.frames.length-1,Math.floor(ot/2))],s=Xe.hits.filter(([,r,a])=>r===e||a===e).map(([r,a,o,l])=>[r,(a===e?"+"+l+" to ":"\u2212"+l+" from ")+(Xe.all[a===e?o:a]?.name||"the arena")]);for(let[r,a,o]of Xe.events)(a===e||o===e)&&s.push([r,a===e?"KO \xB7 "+Xe.all[o].name:"Eliminated by "+(Xe.all[a]?.name||"the arena")]);At("Replay studio",'<div class="row wrap">'+ae("\u2605 Bookmark","markTime()")+(V.solo||V.viewer?"":ae("Copy timestamp link","shareTime()"))+ae("Highlights","cuts()")+ae("Best moment","cuts(true)")+"</div><p>"+We.marks.map(t).join(" ")+'</p><div class="mode">'+Pt("inspect",Xe.all.map((r,a)=>(r.i?"Red ":"Blue ")+(a+1)+" \xB7 "+r.name),e,"inspectUnit()")+" "+ae("Follow","closeBox();followUnit()")+"<p>At "+(ot/10).toFixed(1)+"s \xB7 "+(i[e]?.[2]??"Off field")+" HP<br>"+Ze(n.title||n.name)+" \xB7 "+(["Independent","Flanker","Protector","Tactician"][n.mind]||"Independent")+" \xB7 "+(n.veteran||0)+" survival streak<br>Full battle \xB7 "+n.damage+" damage \xB7 "+n.kills+" KOs \xB7 "+(n.airMiles||0).toFixed(1)+" m airborne</p></div><div class=history>"+s.sort((r,a)=>r[0]-a[0]).map(([r,a])=>"<div>"+t(r)+" "+Ze(a)+"</div>").join("")+"</div>"+ae("Awards","awards()"))}function vy(){We.follow=+ge("inspect").value,ge("follow").value=We.follow,_u()}function yy(){We.marks=[...new Set([...We.marks,Math.round(ot)])].slice(-20),V.solo||(Et[We.key]=JSON.stringify(We.marks)),_u()}async function My(){await navigator.clipboard.writeText(location.origin+location.pathname+"#watch-"+V.code+"-"+V.turn+"-"+Math.round(ot)),pt("Link copied for your opponent. Sign in to open it.")}function by(){At("Staff awards",Xe.awards.map(([n,e])=>'<div class="prize"><b>'+n+'</b><span class="'+(e.i?"red":"blue")+'">'+Ze(e.name)+" #"+(e.id+1)+"</span></div>").join("")+ae("Results","results()")+" "+ae("Highlights","cuts()","primary"))}function Sy(){We.light=(We.light+1)%3,ge("light").textContent=["Day","Sunset","Night"][We.light],yt=!0}function wy(){let n=Xe.cuts.find(i=>Math.abs(ot-i.tick)<14);We.shot=n;let e=n&&ot>=n.tick?n:Xe.show.findLast(i=>ot>=i.tick&&ot-i.tick<15),t=ot<15?oi[V.state.map]+" \xB7 "+Aa[Xe.rule]+(V.state.chaos?" \xB7 CHAOS":""):e?.label||"";We.line!==t&&(ge("callout").textContent=t,We.line=t)}var Gr=!1,_s=null,Vs=null,jt=[],vu=+Et.rate||40,ci=Et.potato==="1",yu=Et.optimise!=="0",kr=0,$n=(n,e=[])=>JSON.parse(Et[vs(n)]||JSON.stringify(e)),Yr=(n,e)=>Et[vs(n)]=JSON.stringify(e);function v0(n,e){return"<div class=district>"+n.lands.map((t,i)=>ae(i+1+"<small>"+["Lab","Gym","Cafe"][i%3]+"</small>","act("+i+")","own"+t+(n.target===i?" chosen":""),!e||n.actor===t)).join("")+"</div>"}function Ty(){let n=V.state,e=V.solo||V.side===n.actor;Ha("prep"),Bi(n.map,"home");let t=n.phase==="attack"?"Choose a district":n.phase==="draft"?"Draft a recruit":"Staff auction",i=n.phase==="attack"?v0(n,e)+"<p>Captures earn 80 per lab, 55 per gym and 35 per cafe each round. Every ten minutes adds bank credits. Captured districts keep your first four standard fighters as permanent defenders. Lab, gym and cafe payouts stack.</p>"+ae("Day two championship","act(54)","primary",!e||Date.now()-n.started<864e5):n.phase==="draft"?"<div class=lots>"+n.pool.map(s=>ae(Ze(nt[s].name)+" \xB7 "+nt[s].cost,"act("+s+")","",!e)).join("")+"</div>":"<h2>"+nt[n.pool[n.lot]].name+"</h2><p>"+tricks[n.pool[n.lot]-90]+" \xB7 Lot "+(n.lot+1)+" of 4 \xB7 Current bid "+n.offer+"</p>"+ae("Bid "+(n.offer+50),"act(1)","primary",!e)+" "+ae("Pass","act(0)","",!e)+"<p>Bids buy exclusive recruitment rights. Deployment costs still apply. Unaffordable lots can be skipped.</p>";Zr.innerHTML="<header>"+ae("Lobby","home()")+hl()+(V.solo?"":ae("Refresh","refreshPrep()"))+"</header><main class=board><small>"+Fi[n.mode]+" / Round "+V.turn+"</small><h2>"+t+'</h2><p class="'+(n.actor?"red":"blue")+'">'+(n.actor?"Red":"Blue")+" to choose \xB7 "+(e?"Your turn":"Waiting for rival")+"</p>"+i+[0,1].map(s=>'<p class="'+(s?"red":"blue")+'">'+Ze(V.names[s]||"Open seat")+" \xB7 "+as(n,s)+" credits \xB7 "+n.picks[s].map(r=>nt[r].name).join(" / ")+"</p>").join("")+"</main>",V.solo||ll()}function Ey(){ol(V.code)}async function Ay(n){if(fn||ft!=="prep")return;let e=V;fn=!0;try{if(e.solo)e.state=xd(e.state,e.state.actor,n),Jn(e);else{let t=await Tn("decide",{code:e.code,turn:e.turn,choice:n,revision:e.state.revision});V?.code===e.code&&ft==="prep"&&Jn(t)}}finally{fn=!1}}function Cy(){At("Recruitment",'<div class=row><input id=query placeholder="Find a unit or faction" oninput="filterUnits()">'+ae("\u2605 Favourites","filterUnits(true)")+"</div><p id=summary></p><div class=lots id=lots></div>"),Mu(),ge("query").focus()}function Mu(n=!1){let e=$n("stars"),t=ge("query").value.toLowerCase(),i=ve.list.map(a=>Jt(ve,a[0])),s=i.filter(a=>a.range>=3).length,r=i.filter(a=>a.r===3).length;ge("summary").textContent=i.length+" deployed \xB7 "+s+" ranged \xB7 "+r+" healers \xB7 "+(i.length?s?r?s>i.length*.7?"Add a front line":"Mixed formation":"No healing support":"Add range":"Try a balanced line"),ge("lots").innerHTML=nt.map((a,o)=>Dr(V.state,ht,o)&&(!n||e.includes(o))&&(a.name+" "+Ta[a.f]+" "+a.trait).toLowerCase().includes(t)?"<div class=row>"+ae(e.includes(o)?"\u2605":"\u2606","starUnit("+o+")")+ae(a.name+" \xB7 "+a.cost+"<small>"+a.trait+" \xB7 "+a.speed+" speed \xB7 "+a.range+" reach</small>","recruit("+o+")")+"</div>":"").join("")}function Ry(n){let e=$n("stars");Yr("stars",e.includes(n)?e.filter(t=>t!==n):[...e,n]),Mu()}function Iy(n){Yn=nt[n].f,Wt(),s0(n)}function Py(){Wt(),Gr=!Gr,jt=[],Vs=null,yt=!0,pt(Gr?"Drag a box around your squad":"Placement active")}function y0(){if(jt=jt.filter(n=>ve.list.includes(n)),jt.length||(jt=ve.list.slice()),!jt.length)return pt("Place a squad first");At("Squad \xB7 "+jt.length,"<div class=form><label>Orders"+Pt("orders2",$o,jt[0][3])+"</label><label>Marker"+Pt("colour",["Team","Gold","Mint","Violet"],ve.tags?.[jt[0].slice(1,3)]||0)+'</label></div><div class="row wrap">'+ae("Apply","editSquad(0)","primary")+ae("Rotate","editSquad(1)")+ae("Duplicate","editSquad(2)")+ae("Remove","editSquad(3)")+"</div>")}function Ly(n){let e=jt.map(a=>a.slice(1,3)),t=a=>Math.min(...e.map(o=>o[a])),i=a=>Math.max(...e.map(o=>o[a]));if(n===2){Va=jt.map(([a,o,l,h])=>[o-t(0),l-t(1),a,h]),bn=5,ge("formation").value=5,Wt(),pt("Click a free space to paste");return}let s=e.map(([a,o])=>[t(0)+i(1)-o,t(1)+a-t(0)]);if(n===1&&s.some(([a,o])=>a>Ot(V.state.map,V.state.large)||o>Ht(V.state.large)||V.state.mode===2&&a===Ot(V.state.map,V.state.large)&&!o||ve.list.some(l=>!jt.includes(l)&&l[1]===a&&l[2]===o)))return pt("No room to rotate here");hi(),ve.tags??={};let r=e.map(a=>ve.tags[a]||0);e.forEach(a=>delete ve.tags[a]),jt.forEach((a,o)=>{n===1&&([a[1],a[2]]=s[o]),n||(a[3]=+ge("orders2").value),n!==3&&(ve.tags[a.slice(1,3)]=n?r[o]:+ge("colour").value)}),n===3&&(ve.list=ve.list.filter(a=>!jt.includes(a))),jt=[],Wt(),vi()}function M0(){let n=$n("presets");At("Formation library",'<div class=row><input id=preset placeholder="Name your formation" maxlength=40>'+ae("Save","keepArmy()","primary")+"</div><p>Presets stay in this browser. Online formations can also be recalled from earlier rounds.</p>"+(!V.solo&&V.turn>1?ae("Recall previous defence","recall()"):"")+"<div class=lots>"+n.map(([e,t],i)=>ae(Ze(e)+" \xB7 "+t.list.length,"restore("+i+")")).join("")+"</div>")}function Dy(){let n=ge("preset").value.trim();if(!n)return pt("Choose a name");Yr("presets",[[n,ve],...$n("presets").filter(e=>e[0]!==n)]),M0()}function Uy(n){hi(),ul($n("presets")[n][1]),V.state.manual||(ve.power=0),[1,3,4].includes(V.state.mode)||(ve.perk=0),Vi(),Wt()}async function Ny(){let n=await Tn("get",{code:V.code,turn:V.turn-1}),e=n.armies[ht];if(!e)return pt("No previous army");hi(),ve.list=e.list,ve.custom=e.custom||ve.custom,ve.tags=Object.fromEntries(e.list.map((t,i)=>[t.slice(1,3),e.squads?.[i]||0])),Vi(),Wt()}function Fy(){At("Command centre","<div class=lots>"+ae("Select squad","selectBox()")+ae("Edit entire army","subsetAll()")+ae("Formation library","library()")+ae("School identity","school()")+ae("Full screen","document.documentElement.requestFullscreen();closeBox()")+ae("Focus view","focusMode()")+ae("Careers","careers()")+ae("Formation tools","toolsBox()")+"</div><p>Drag to draw troops. Shift-drag selects a rectangle. Use two fingers to zoom, or right-click to erase.</p>")}function Oy(){document.body.classList.toggle("focus"),Wt(),yt=!0}function By(){jt=[],y0()}function ky(){let n=ft==="deploy"?ve:$n("school",{});At("Your school",'<div class=form><label>School name<input maxlength=24 id=schoolName value="'+Ze(n.school||"")+'"></label><label>Crest'+Pt("crest",ou,Math.max(0,ou.indexOf(n.logo)))+'</label></div><label>Match message<input id=quip maxlength=90 value="'+Ze(n.taunt||"")+'"></label><p>Your opponent sees this after both armies lock in.</p>'+ae("Save school","setSchool()","primary"))}var ou=["\u{1F989}","\u{1F413}","\u{1F409}","\u{1F3EB}","\u{1F34E}","\u{1F428}","\u26A1","\u{1F986}"];function zy(){let n={school:ge("schoolName").value.trim(),logo:ou[+ge("crest").value],taunt:ge("quip").value};Yr("school",n),ft==="deploy"&&(Object.assign(ve,n),vi()),Wt()}function Vy(){let n=V.next||V.state;if(!n.careers)return pt("Start a new series for careers");At("Hall of fame",[0,1].map(e=>{let t=Object.values(n.careers[e]).sort((i,s)=>s.kos-i.kos);return'<h3 class="'+(e?"red":"blue")+'">'+Ze(V.names[e]||"Open seat")+"</h3>"+t.slice(0,12).map(i=>"<p>"+Ze(i.name)+" \xB7 "+i.kos+" KOs \xB7 "+i.played+" matches \xB7 "+(i.alive>=3?"Legend":i.alive?"Veteran":"Rookie")+(i.rival?" \xB7 Rival "+Ze(i.rival):"")+"</p>").join("")+"<small>Memorial wall</small><p>"+t.filter(i=>i.deaths).slice(0,10).map(i=>Ze(i.name)+" \xD7"+i.deaths).join(", ")+"</p>"}).join(""))}function Hy(){let n=Xe.result,e=V.armies.map((t,i)=>Ze((t.logo||"")+" "+(t.school||V.names[i])));At("The Staffroom Times","<div class=paper><small>Sport / Round "+V.turn+" \xB7 "+oi[V.state.map]+"</small><h2>"+(n.winner<0?"Staff meeting ends in stalemate":e[n.winner]+" claims victory")+"</h2><p>"+Ze(n.mvp)+" earned employee of the match with "+n.damage+" damage. "+n.fallen+" absences have been referred to administration.</p>"+e.map((t,i)=>"<p><b>"+t+"</b> \xB7 "+Bs(V.armies[i])+" credits \xB7 "+(i===n.winner?"A+":n.winner<0?"B":"Requires improvement")+"<br>"+Ze(V.armies[i].taunt||"No comment.")+"</p>").join("")+"</div>"+gu(V.next)+ae("Careers","careers()")+" "+ae("Results","results()"))}function Gy(){let n=$n("records"),e=new Date().toLocaleDateString(),t=n.filter(s=>s.day===e),i=t.filter(s=>s.win).length;At("School report","<small>"+Ze(e)+"</small><h2>"+i+" wins from "+t.length+" matches</h2><p>Daily challenge \xB7 Win with at least one "+Ta[new Date().getDate()%15]+" unit. "+(t.some(s=>s.challenge)?"\u2713 Complete":"In progress")+"</p><div class=mode>Achievements \xB7 "+[n.length&&"First bell",n.some(s=>s.win)&&"First win",n.some(s=>s.sweep)&&"Clean sweep",n.length>=10&&"Perfect attendance"].filter(Boolean).join(" \xB7 ")+"</div><p>Head to head on this browser</p>"+[...new Set(n.map(s=>s.rival))].map(s=>"<p>"+Ze(s)+" \xB7 "+n.filter(r=>r.rival===s&&r.win).length+" W / "+n.filter(r=>r.rival===s&&!r.win&&!r.draw).length+" L</p>").join("")+n.slice(0,40).map(s=>"<div class=prize>"+Ze(s.day+" \xB7 "+s.rival)+"<b>"+(s.win?"W":s.draw?"D":"L")+" \xB7 "+Ze(s.map)+"</b></div>").join(""))}function Wy(){if(V.viewer)return;let n=$n("records"),e=(V.solo?V.run:V.code)+"-"+V.turn;if(n.some(a=>a.id===e))return;let t=V.side,i=V.armies[t],s=Xe.result.winner===t,r=new Date;Yr("records",[{id:e,win:s,draw:Xe.result.winner<0,day:r.toLocaleDateString(),challenge:s&&i.list.some(a=>Jt(i,a[0]).f===r.getDate()%15),sweep:s&&Xe.result.alive[t]>=i.list.length,rival:V.names[1-t],map:oi[V.state.map]},...n])}function b0(){At("Match room","<p>"+[0,1].map(n=>Ze(V.names[n])+" \xB7 "+Ze(V.reactions?.[n]||"No reaction")).join("<br>")+'</p><div class="row wrap">'+["\u{1F602}","\u{1F44F}","\u{1F92F}","Rematch!"].map((n,e)=>ae(n,"react("+e+")")).join("")+ae("Refresh","react(-1)")+"</div><p>Start a synchronised replay. Anyone signed in with your invite can view both armies and match messages for 15 minutes.</p>"+ae("Start screening and copy link","screening()","primary"))}async function Xy(n){let e=await Tn(n<0?"get":"react",{code:V.code,turn:V.turn,reaction:["\u{1F602}","\u{1F44F}","\u{1F92F}","Rematch!"][n]});V.reactions=e.reactions,b0()}async function qy(){let n=await Tn("screen",{code:V.code,turn:V.turn});await navigator.clipboard.writeText(location.origin+location.pathname+"#screen-"+n.invite),ml(),ge("speed").value=2,Xr=1,m0(),pt("Invite copied \xB7 15 minutes")}var S0={tint:["Team","Sunset","Lime","Purple"],hair:["Plain","Spikes","Bun","Fringe"],eyes:["Plain","Glasses","Visor","Monocle"],gear:["Basic","Cape","Backpack","Headphones"],build:["Regular","Tall","Stocky","Big head"],gait:["Walk","Skip","Waddle","Glide"],mind:["Adaptive","Flanker","Protector","Tactician"],gift:["None","Shield","Sprint","Heal"],bonus:["None","Slow","Stun","Launch"]};async function Yy(){await navigator.clipboard.writeText(JSON.stringify(dl())),pt("Design copied. Paste it into Import on another laptop.")}function Zy(){try{let n=Ur(JSON.parse(ge("blueprint").value));xl(n),mu()}catch{pt("Paste a valid design")}}function xl(n){Yr("custom",n),Yr("closet",[n,...$n("closet").filter(e=>e.name!==n.name)]),ft==="deploy"&&(hi(),ve.custom=n,pu(16))}function Jy(){let n=$n("closet")[+ge("closet").value-1];n&&(xl(n),mu())}function jy(){let n=dl();if(Ur(n),xl(n),ft==="deploy"){pt("Saved. Use Training in the lobby creator to keep this formation.");return}let e=Hr(),t=Hr();e.list=[[-1,5,0,0]],t.list=[[4,5,0,0],[1,7,2,0]],Jn({solo:!0,run:crypto.randomUUID(),state:Gh(0,7,5e3),turn:1,latest:1,code:"SOLO",names:["Training","Practice"],side:0,teams:[e,t],locked:[!1,!1],armies:[null,null]}),h0()}function $y(){Et.rate=vu=+ge("fps").value==0?24:+ge("fps").value==1?40:60,Et.potato=+ge("potato").value,ci=Et.potato==="1",Et.optimise=+ge("auto").value,yu=Et.optimise!=="0",ps(xi||ci,ci),yt=!0}Object.assign(window,{cameraPlan:fu,showModel:Yv,act:Ay,refreshPrep:Ey,catalogue:Cy,filterUnits:Mu,starUnit:Ry,recruit:Iy,commandPanel:Fy,selectBox:Py,subsetAll:By,editSquad:Ly,library:M0,restore:Uy,keepArmy:Dy,recall:Ny,focusMode:Oy,school:ky,setSchool:zy,careers:Vy,archive:Gy,headline:Hy,social:b0,react:Xy,screening:qy,shareUnit:Yy,importUnit:Zy,dress:Jy,trial:jy,graphics:$y,desk:_u,inspectUnit:vy,markTime:yy,shareTime:My,step:_0,light:Sy,cuts:xy,jump:_y,awards:by,closeBox:Wt,home:Ga,account:hu,ladder:Qd,guide:Fv,joinBox:t0,rooms:e0,creator:mu,preferences:$d,qualityToggle:Ov,configure:uu,createRoom:Hv,changeMode:Vv,openRoom:ol,copyRoom:Wv,login:Bv,continueLogin:Kd,copyKey:zv,logout:kv,chooseFaction:Zv,formationChange:Jv,orderChange:jv,undoArmy:r0,redoArmy:a0,eraseMode:$v,toolsBox:fl,switchFac:pu,switchTeam:o0,mirrorTeam:Kv,chooseUnit:s0,autoFill:Qv,ordersBox:oy,confirmBattle:h0,turnGroup:c0,mirrorGroup:ty,gapGroup:ey,copySquad:ny,clearArmy:iy,resetView:sy,saveArmy:ry,loadArmy:ay,saveOrders:ly,saveRecruit:cy,worldMap:fy,submitArmy:hy,nextRound:uy,results:xu,restart:m0,toggle:p0,seekTo:Jr,setSpeed:dy,setCamera:pl,followUnit:py,bars:my,freeView:ml});Ga();requestAnimationFrame(g0);Et.pdToken?Tn("getUser").then(n=>{_i=n,ft==="home"&&!mn.open&&(Ga(),Yd())}):Yd();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
