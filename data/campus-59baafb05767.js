window.__gameModule=true;if(!window.__campusNet.stopped){
(()=>{var un={west:-85.44,span:8.74,crossWidth:4.56,plantWidth:1.16,pondLeft:-91.185,sideRail:3.751,carPark:[-97.101,12.391],carTurn:37.4,pondBack:26.61,bridgeBack:29.84,bankCone:-83.46,bankDrain:-78.974,ballX:-82.63,ballOffset:1.924,bankSpot:-81.02,westStairY:20.89,stairRun:4.8,stairSplit:15,front:3.746,back:10.981,end:-89.1,outer:.33,rear:14.385,pass:-38.95,lastSeat:2.46,westDrive:[[-95.152,21.65],[-95.123,25.739],[-94.917,28.336],[-94.383,31.058],[-93.36,36.74],[-91.059,43.71],[-88.96,49.88],[-86.7,55.991],[-84.48,61.38],[-81.603,66.573],[-78.07,71.317],[-74.49,74.462],[-69.142,77.741],[-64.913,80.086],[-59.91,82.08],[-48.41,85.31],[-28.72,90.403],[-16.15,91.62],[-1.87,90.37],[10.29,90.627],[18,91.4]],hallShift:-7.26,westCourt:[-127.33,39.403,33.46,17.68]};var il=un.west+un.span,sl=un.span-un.crossWidth/4,Y={...un,east:un.west+5*un.span,mid:(un.front+un.back)/2,gap:il,stride:sl,three:il+un.crossWidth,flow:il+(un.crossWidth-un.plantWidth)/2},Fs=s=>s===4?Y.span:sl,Ns=s=>s===4?Y.west+Y.span/2:Y.east-(s+.5)*sl,Li=([s,e])=>s>Y.west&&s<Y.east&&(s<Y.gap||s>Y.three)&&e>Y.front&&e<Y.back,Ua=Math.cos(Math.PI*.06),Fa=Math.sin(Math.PI*.06);function Ne(s,e){return[38.4+s*Ua+e*Fa,138.3-s*Fa+e*Ua]}function rl(s,e){return[(s-38.4)*Ua-(e-138.3)*Fa,(s-38.4)*Fa+(e-138.3)*Ua]}var om={west:[-77.2,10.9,-71.9,30.03,.044,.194],east:[11,32,79,45.65,.047,.194],dorm3:[-.8,193,34,235,.039,.165],world:[-159,-81,208,363,.18,.218],dorm:[-6,-5.76,6,6.55,.032,.157],classroom:[-6.44,-14.85,3.815,14.85,.028,.158],gym:[-28.134,-13,17,13,.066,.192],hall:[-29.85,-22.5,18.9,22.5,.075,.22],canteen:[-15.11,-12.1,15.11,10.14,.055,.188]},X_=[[-153,-24],[-120,-36],[-101,-71],[-34,-72],[-24.5,-80.1],[24,-80.1],[37,-71.6],[97,-61.2],[107,-6.66],[110,34.11],...[[93.2,-75.1],[94,-14.9],[94.8,69],[93.1,197],[84.9,219.1],[-56,218.96],[-63.1,195],[-63.21,49.27],[-69,30.1],[-99.56,21],[-100.4,-23]].map(s=>Ne(...s)),[-89.2,90.32],[-109.55,66.08],[-138.8,51.9],[-149.9,50.73],[-157.54,19]];function Wu(s){let[e,t,n,i,r,a]=om[s];return{x:e,y:t,x1:n,y1:i,d:r,r:a,w:Math.ceil((n-e)/r)+1,h:Math.ceil((i-t)/r)+1}}var Na=Math.cos(.56),ka=Math.sin(.56),Oa=3.06,Rr=(s,e)=>Ne(-39.52+s*Na-(e-Oa)*ka,-20.995+s*ka+(e-Oa)*Na);function al(s,e){let[t,n]=rl(s,e);return[(t+39.52)*Na+(n+20.995)*ka,Oa-(t+39.52)*ka+(n+20.995)*Na]}function Xu(s,e){if(s<-19||s>3||e<114||e>147)return null;let[t,n]=al(s,e);return Math.abs(t)<3.27&&n>0&&n<12.98+Oa?.119+4.57*Math.min(1,n/11.16):null}var ri=[1.79,26.75,9.16];function ol(s,e,t){return s==="hall"?[e+ri[0],t+ri[1]]:[e,t]}function qu(s,e){let t=s==="hall",n=Math.max(0,Math.min(1,(-e-(t?1.79:0)-17.665)/7.696));return(t?-4.58:4.58)*n}var ju=s=>s==="gym"?[-15.09,6.705]:[-17.302,-17.431],cl=s=>s==="gym"?[-26.512,8.302]:[-28.302,-19.052],_n=s=>s==="gym"||s==="hall";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var If=0,Xl=1,Pf=2;var ql=1,Io=2,Zn=3,Dn=0,zt=1,At=2,vi=0,cs=1,fr=2,jl=3,Yl=4,Lf=5,zi=100,Df=101,Uf=102,Ff=103,Nf=104,kf=200,Of=201,Bf=202,zf=203,lo=204,ho=205,Hf=206,Gf=207,Vf=208,Wf=209,Xf=210,qf=211,jf=212,Yf=213,Kf=214,Po=0,Lo=1,Do=2,ls=3,Uo=4,Fo=5,No=6,ko=7,Kl=0,$f=1,Jf=2,xi=0,Zf=1,Qf=2,ed=3,td=4,nd=5,id=6,sd=7,Nl="attached",rd="detached",$l=300,ys=301,Ms=302,Oo=303,Bo=304,fa=306,Xn=1e3,Vn=1001,Zs=1002,Ot=1003,zo=1004;var ws=1005;var Jt=1006,dr=1007;var Nn=1008;var pn=1009,Jl=1010,Zl=1011,pr=1012,Ho=1013,Qn=1014,wn=1015,Xi=1016,Go=1017,Vo=1018,mr=1020,Ql=35902,eh=35899,th=1021,nh=1022,mn=1023,Qs=1026,gr=1027,Wo=1028,Xo=1029,ih=1030,qo=1031;var jo=1033,da=33776,pa=33777,ma=33778,ga=33779,Yo=35840,Ko=35841,$o=35842,Jo=35843,Zo=36196,Qo=37492,ec=37496,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,cc=37815,lc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,bc=36495,vc=36283,xc=36284,_c=36285,yc=36286,ad=2200,od=2201,cd=2202,hs=2300,us=2301,co=2302,rs=2400,as=2401,Br=2402,Mc=2500,sh=2501,rh=0,ba=1,br=2,ld=3200,hd=3201;var ah=0,ud=1,_i="",wt="srgb",Bt="srgb-linear",zr="linear",at="srgb";var ss=7680;var kl=519,fd=512,dd=513,pd=514,oh=515,md=516,gd=517,bd=518,vd=519,uo=35044;var ch="300 es",Pn=2e3,Hr=2001;var qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,kr=Math.PI/180,fs=180/Math.PI;function Ln(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[s&255]+Ht[s>>8&255]+Ht[s>>16&255]+Ht[s>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function lh(s,e){return(s%e+e)%e}function cm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function lm(s,e,t){return s!==e?(t-s)/(e-s):0}function Or(s,e,t){return(1-t)*s+t*e}function hm(s,e,t,n){return Or(s,e,1-Math.exp(-t*n))}function um(s,e=1){return e-Math.abs(lh(s,e*2)-e)}function fm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function dm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function pm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function mm(s,e){return s+Math.random()*(e-s)}function gm(s){return s*(.5-Math.random())}function bm(s){s!==void 0&&(Yu=s);let e=Yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vm(s){return s*kr}function xm(s){return s*fs}function _m(s){return(s&s-1)===0&&s!==0}function ym(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Mm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wm(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),f=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*f,c*u,c*h,o*l);break;case"YZY":s.set(c*h,o*f,c*u,o*l);break;case"ZXZ":s.set(c*u,c*h,o*f,o*l);break;case"XZX":s.set(o*f,c*g,c*p,o*l);break;case"YXY":s.set(c*p,o*f,c*g,o*l);break;case"ZYZ":s.set(c*g,c*p,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function In(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var kn={DEG2RAD:kr,RAD2DEG:fs,generateUUID:Ln,clamp:qe,euclideanModulo:lh,mapLinear:cm,inverseLerp:lm,lerp:Or,damp:hm,pingpong:um,smoothstep:fm,smootherstep:dm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:bm,degToRad:vm,radToDeg:xm,isPowerOfTwo:_m,ceilPowerOfTwo:ym,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:wm,normalize:rt,denormalize:In},We=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],f=n[i+2],u=n[i+3],h=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==h||l!==p||f!==g){let m=1-o,d=c*h+l*p+f*g+u*v,_=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let T=Math.sqrt(x),w=Math.atan2(T,d*_);m=Math.sin(m*w)/T,o=Math.sin(o*w)/T}let b=o*_;if(c=c*m+h*b,l=l*m+p*b,f=f*m+g*b,u=u*m+v*b,m===1-o){let T=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=T,l*=T,f*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],f=n[i+3],u=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+f*u+c*p-l*h,e[t+1]=c*g+f*h+l*u-o*p,e[t+2]=l*g+f*p+o*h-c*u,e[t+3]=f*g-o*u-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(i/2),u=o(r/2),h=c(n/2),p=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*p*g,this._y=l*p*u-h*f*g,this._z=l*f*g+h*p*u,this._w=l*f*u-h*p*g;break;case"YXZ":this._x=h*f*u+l*p*g,this._y=l*p*u-h*f*g,this._z=l*f*g-h*p*u,this._w=l*f*u+h*p*g;break;case"ZXY":this._x=h*f*u-l*p*g,this._y=l*p*u+h*f*g,this._z=l*f*g+h*p*u,this._w=l*f*u-h*p*g;break;case"ZYX":this._x=h*f*u-l*p*g,this._y=l*p*u+h*f*g,this._z=l*f*g-h*p*u,this._w=l*f*u+h*p*g;break;case"YZX":this._x=h*f*u+l*p*g,this._y=l*p*u+h*f*g,this._z=l*f*g-h*p*u,this._w=l*f*u-h*p*g;break;case"XZY":this._x=h*f*u-l*p*g,this._y=l*p*u-h*f*g,this._z=l*f*g+h*p*u,this._w=l*f*u+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(f-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+i*l-r*c,this._y=i*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-i*o,this._w=a*f-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,o),u=Math.sin((1-t)*f)/l,h=Math.sin(t*f)/l;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),f=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*f,this.y=n+c*f+o*l-r*u,this.z=i+c*u+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new L,Ku=new St,Be=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],p=n[5],g=n[8],v=i[0],m=i[3],d=i[6],_=i[1],x=i[4],b=i[7],T=i[2],w=i[5],E=i[8];return r[0]=a*v+o*_+c*T,r[3]=a*m+o*x+c*w,r[6]=a*d+o*b+c*E,r[1]=l*v+f*_+u*T,r[4]=l*m+f*x+u*w,r[7]=l*d+f*b+u*E,r[2]=h*v+p*_+g*T,r[5]=h*m+p*x+g*w,r[8]=h*d+p*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=f*a-o*l,h=o*c-f*r,p=l*r-a*c,g=t*u+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(i*l-f*n)*v,e[2]=(o*n-i*a)*v,e[3]=h*v,e[4]=(f*t-i*c)*v,e[5]=(i*r-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new Be;function hh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xd(){let s=er("canvas");return s.style.display="block",s}var $u={};function tr(s){s in $u||($u[s]=!0,console.warn(s))}function _d(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ju=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let s={enabled:!0,workingColorSpace:Bt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===at&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bt]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:Ju,fromXYZ:Zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Ju,fromXYZ:Zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),s}var Ze=Sm();function fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=er("canvas")),ks.width=e.width,ks.height=e.height;let i=ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tm=0,nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ul(i[a].image)):r.push(ul(i[a]))}else r=ul(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Am=0,fl=new L,Ct=class s extends qn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Vn,i=Vn,r=Jt,a=Nn,o=mn,c=pn,l=s.DEFAULT_ANISOTROPY,f=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ln(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=$l;Ct.DEFAULT_ANISOTROPY=1;var Qe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],f=c[4],u=c[8],h=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,b=(p+1)/2,T=(d+1)/2,w=(f+h)/4,E=(u+v)/4,R=(g+m)/4;return x>b&&x>T?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=E/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=E/r,i=R/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(h-f)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ct(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),za.subVectors(this.max,Cr),Os.subVectors(e.a,Cr),Bs.subVectors(e.b,Cr),zs.subVectors(e.c,Cr),Di.subVectors(Bs,Os),Ui.subVectors(zs,Bs),es.subVectors(Os,zs);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return!dl(t,Os,Bs,zs,za)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,Os,Bs,zs,za))?!1:(Ha.crossVectors(Di,Ui),t=[Ha.x,Ha.y,Ha.z],dl(t,Os,Bs,zs,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new L,new L,new L,new L,new L,new L,new L,new L],En=new L,Ba=new Zt,Os=new L,Bs=new L,zs=new L,Di=new L,Ui=new L,es=new L,Cr=new L,za=new L,Ha=new L,ts=new L;function dl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ts.fromArray(s,r);let o=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),f=n.dot(ts);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Em=new Zt,Ir=new L,pl=new L,nn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Em.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ir,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(pl)),this.expandByPoint(Ir.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oi=new L,ml=new L,Ga=new L,Fi=new L,gl=new L,Va=new L,bl=new L,ds=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ml.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ga),o=Fi.dot(this.direction),c=-Fi.dot(Ga),l=Fi.lengthSq(),f=Math.abs(1-a*a),u,h,p,g;if(f>0)if(u=a*c-o,h=a*o-c,g=r*f,u>=0)if(h>=-g)if(h<=g){let v=1/f;u*=v,h*=v,p=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ml).addScaledVector(Ga,h),p}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),i=oi.dot(oi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,i,r){gl.subVectors(t,e),Va.subVectors(n,e),bl.crossVectors(gl,Va);let a=this.direction.dot(bl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,e);let c=o*this.direction.dot(Va.crossVectors(Fi,Va));if(c<0)return null;let l=o*this.direction.dot(gl.cross(Fi));if(l<0||c+l>a)return null;let f=-o*Fi.dot(bl);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class s{constructor(e,t,n,i,r,a,o,c,l,f,u,h,p,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,f,u,h,p,g,v,m)}set(e,t,n,i,r,a,o,c,l,f,u,h,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=f,d[10]=u,d[14]=h,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*f,p=a*u,g=o*f,v=o*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*f,p=c*u,g=l*f,v=l*u;t[0]=h+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*f,p=c*u,g=l*f,v=l*u;t[0]=h-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*f,p=a*u,g=o*f,v=o*u;t[0]=c*f,t[4]=g*l-p,t[8]=h*l+v,t[1]=c*u,t[5]=v*l+h,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*f,t[4]=v-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*u+g,t[10]=h-v*u}else if(e.order==="XZY"){let h=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=h*u+v,t[5]=a*f,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*f,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Cm)}lookAt(e,t,n){let i=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ni.crossVectors(n,fn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ni.crossVectors(n,fn)),Ni.normalize(),Wa.crossVectors(fn,Ni),i[0]=Ni.x,i[4]=Wa.x,i[8]=fn.x,i[1]=Ni.y,i[5]=Wa.y,i[9]=fn.y,i[2]=Ni.z,i[6]=Wa.z,i[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],x=n[7],b=n[11],T=n[15],w=i[0],E=i[4],R=i[8],A=i[12],M=i[1],I=i[5],O=i[9],U=i[13],G=i[2],F=i[6],B=i[10],K=i[14],z=i[3],Q=i[7],re=i[11],le=i[15];return r[0]=a*w+o*M+c*G+l*z,r[4]=a*E+o*I+c*F+l*Q,r[8]=a*R+o*O+c*B+l*re,r[12]=a*A+o*U+c*K+l*le,r[1]=f*w+u*M+h*G+p*z,r[5]=f*E+u*I+h*F+p*Q,r[9]=f*R+u*O+h*B+p*re,r[13]=f*A+u*U+h*K+p*le,r[2]=g*w+v*M+m*G+d*z,r[6]=g*E+v*I+m*F+d*Q,r[10]=g*R+v*O+m*B+d*re,r[14]=g*A+v*U+m*K+d*le,r[3]=_*w+x*M+b*G+T*z,r[7]=_*E+x*I+b*F+T*Q,r[11]=_*R+x*O+b*B+T*re,r[15]=_*A+x*U+b*K+T*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],u=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*c*u-i*l*u-r*o*h+n*l*h+i*o*p-n*c*p)+v*(+t*c*p-t*l*h+r*a*h-i*a*p+i*l*f-r*c*f)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*f-n*l*f)+d*(-i*o*f-t*c*u+t*o*h+i*a*u-n*a*h+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],u=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],_=u*m*l-v*h*l+v*c*p-o*m*p-u*c*d+o*h*d,x=g*h*l-f*m*l-g*c*p+a*m*p+f*c*d-a*h*d,b=f*v*l-g*u*l+g*o*p-a*v*p-f*o*d+a*u*d,T=g*u*c-f*v*c-g*o*h+a*v*h+f*o*m-a*u*m,w=t*_+n*x+i*b+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=_*E,e[1]=(v*h*r-u*m*r-v*i*p+n*m*p+u*i*d-n*h*d)*E,e[2]=(o*m*r-v*c*r+v*i*l-n*m*l-o*i*d+n*c*d)*E,e[3]=(u*c*r-o*h*r-u*i*l+n*h*l+o*i*p-n*c*p)*E,e[4]=x*E,e[5]=(f*m*r-g*h*r+g*i*p-t*m*p-f*i*d+t*h*d)*E,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*d-t*c*d)*E,e[7]=(a*h*r-f*c*r+f*i*l-t*h*l-a*i*p+t*c*p)*E,e[8]=b*E,e[9]=(g*u*r-f*v*r-g*n*p+t*v*p+f*n*d-t*u*d)*E,e[10]=(a*v*r-g*o*r+g*n*l-t*v*l-a*n*d+t*o*d)*E,e[11]=(f*o*r-a*u*r-f*n*l+t*u*l+a*n*p-t*o*p)*E,e[12]=T*E,e[13]=(f*v*i-g*u*i+g*n*h-t*v*h-f*n*m+t*u*m)*E,e[14]=(g*o*i-a*v*i-g*n*c+t*v*c+a*n*m-t*o*m)*E,e[15]=(a*u*i-f*o*i+f*n*c-t*u*c-a*n*h+t*o*h)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,f*o+n,f*c-i*a,0,l*c-i*o,f*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,u=o+o,h=r*l,p=r*f,g=r*u,v=a*f,m=a*u,d=o*u,_=c*l,x=c*f,b=c*u,T=n.x,w=n.y,E=n.z;return i[0]=(1-(v+d))*T,i[1]=(p+b)*T,i[2]=(g-x)*T,i[3]=0,i[4]=(p-b)*w,i[5]=(1-(h+d))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(g+x)*E,i[9]=(m-_)*E,i[10]=(1-(h+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Hs.set(i[0],i[1],i[2]).length(),a=Hs.set(i[4],i[5],i[6]).length(),o=Hs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Rn.copy(this);let l=1/r,f=1/a,u=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=f,Rn.elements[5]*=f,Rn.elements[6]*=f,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Pn,c=!1){let l=this.elements,f=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),p=(n+i)/(n-i),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Pn,c=!1){let l=this.elements,f=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),p=-(n+i)/(n-i),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Pn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new L,Rn=new Ue,Rm=new L(0,0,0),Cm=new L(1,1,1),Ni=new L,Wa=new L,fn=new L,Qu=new Ue,ef=new St,Un=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],f=i[9],u=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Im=0,tf=new L,Gs=new St,ci=new Ue,Xa=new L,Pr=new L,Pm=new L,Lm=new St,nf=new L(1,0,0),sf=new L(0,1,0),rf=new L(0,0,1),af={type:"added"},Dm={type:"removed"},Vs={type:"childadded",child:null},vl={type:"childremoved",child:null},mt=class s extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Un,n=new St,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Be}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(sf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(sf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Pr,Xa,this.up):ci.lookAt(Xa,Pr,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),Gs.setFromRotationMatrix(ci),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(af),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(af),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mt.DEFAULT_UP=new L(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new L,li=new L,xl=new L,hi=new L,Ws=new L,Xs=new L,of=new L,_l=new L,yl=new L,Ml=new L,wl=new Qe,Sl=new Qe,Tl=new Qe,Bi=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Cn.subVectors(e,t),i.cross(Cn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Cn.subVectors(i,t),li.subVectors(n,t),xl.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(li),c=Cn.dot(xl),l=li.dot(li),f=li.dot(xl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,p=(l*c-o*f)*h,g=(a*f-o*c)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return wl.setScalar(0),Sl.setScalar(0),Tl.setScalar(0),wl.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(wl,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(e,t,n,i){return Cn.subVectors(n,t),li.subVectors(e,t),Cn.cross(li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Cn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ws.subVectors(i,n),Xs.subVectors(r,n),_l.subVectors(e,n);let c=Ws.dot(_l),l=Xs.dot(_l);if(c<=0&&l<=0)return t.copy(n);yl.subVectors(e,i);let f=Ws.dot(yl),u=Xs.dot(yl);if(f>=0&&u<=f)return t.copy(i);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Ws,a);Ml.subVectors(e,r);let p=Ws.dot(Ml),g=Xs.dot(Ml);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Xs,o);let m=f*g-p*u;if(m<=0&&u-f>=0&&p-g>=0)return of.subVectors(r,i),o=(u-f)/(u-f+(p-g)),t.copy(i).addScaledVector(of,o);let d=1/(m+v+h);return a=v*d,o=h*d,t.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Al(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=lh(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Al(a,r,e+1/3),this.g=Al(a,r,e),this.b=Al(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,i),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return Ze.workingToColorSpace(Gt.copy(this),e),Math.round(qe(Gt.r*255,0,255))*65536+Math.round(qe(Gt.g*255,0,255))*256+Math.round(qe(Gt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,i=Gt.g,r=Gt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=wt){Ze.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,i=Gt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(qa);let n=Or(ki.h,qa.h,t),i=Or(ki.s,qa.s,t),r=Or(ki.l,qa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new de;de.NAMES=yd;var Um=0,sn=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=cs,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=ho,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qt=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new L,ja=new We,Fm=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uo,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uo&&(e.usage=this.usage),e}};var Wr=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nm=0,yn=new Ue,El=new mt,qs=new L,dn=new Zt,Lr=new Zt,Ut=new L,Nt=class s extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?Xr:Wr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(dn.min,Lr.min),dn.expandByPoint(Ut),Ut.addVectors(dn.max,Lr.max),dn.expandByPoint(Ut)):(dn.expandByPoint(Lr.min),dn.expandByPoint(Lr.max))}dn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Ut.fromBufferAttribute(o,l),c&&(qs.fromBufferAttribute(e,l),Ut.add(qs)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new L,c[R]=new L;let l=new L,f=new L,u=new L,h=new We,p=new We,g=new We,v=new L,m=new L;function d(R,A,M){l.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),h.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,M),f.sub(l),u.sub(l),p.sub(h),g.sub(h);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(I),o[R].add(v),o[A].add(v),o[M].add(v),c[R].add(m),c[A].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,A=_.length;R<A;++R){let M=_[R],I=M.start,O=M.count;for(let U=I,G=I+O;U<G;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new L,b=new L,T=new L,w=new L;function E(R){T.fromBufferAttribute(i,R),w.copy(T);let A=o[R];x.copy(A),x.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(w,A);let I=b.dot(c[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,I)}for(let R=0,A=_.length;R<A;++R){let M=_[R],I=M.start,O=M.count;for(let U=I,G=I+O;U<G;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,f=new L,u=new L;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),f.subVectors(a,r),u.subVectors(i,r),f.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(f),c.add(f),l.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),u.subVectors(i,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f),p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*f;for(let d=0;d<f;d++)h[g++]=l[p++]}return new yt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){let h=l[f],p=e(h,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let p=l[u];f.push(p.toJSON(e.data))}f.length>0&&(i[c]=f,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let f=i[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],u=r[l];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cf=new Ue,ns=new ds,Ya=new nn,lf=new L,Ka=new L,$a=new L,Ja=new L,Rl=new L,Za=new L,hf=new L,Qa=new L,gt=class extends mt{constructor(e=new Nt,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],u=r[c];f!==0&&(Rl.fromBufferAttribute(u,e),a?Za.addScaledVector(Rl,f):Za.addScaledVector(Rl.sub(t),f))}t.add(Za)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Ya.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Ya,lf)===null||ns.origin.distanceToSquared(lf)>(e.far-e.near)**2))&&(cf.copy(r).invert(),ns.copy(e.ray).applyMatrix4(cf),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,T=x;b<T;b+=3){let w=o.getX(b),E=o.getX(b+1),R=o.getX(b+2);i=eo(this,d,e,n,l,f,u,w,E,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);i=eo(this,a,e,n,l,f,u,_,x,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,T=x;b<T;b+=3){let w=b,E=b+1,R=b+2;i=eo(this,d,e,n,l,f,u,w,E,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=m,x=m+1,b=m+2;i=eo(this,a,e,n,l,f,u,_,x,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function km(s,e,t,n,i,r,a,o){let c;if(e.side===zt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Dn,o),c===null)return null;Qa.copy(o),Qa.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Qa);return l<t.near||l>t.far?null:{distance:l,point:Qa.clone(),object:s}}function eo(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Ka),s.getVertexPosition(c,$a),s.getVertexPosition(l,Ja);let f=km(s,e,t,n,Ka,$a,Ja,hf);if(f){let u=new L;Bi.getBarycoord(hf,Ka,$a,Ja,u),i&&(f.uv=Bi.getInterpolatedAttribute(i,o,c,l,u,new We)),r&&(f.uv1=Bi.getInterpolatedAttribute(r,o,c,l,u,new We)),a&&(f.normal=Bi.getInterpolatedAttribute(a,o,c,l,u,new L),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new L,materialIndex:0};Bi.getNormal(Ka,$a,Ja,h.normal),f.face=h,f.barycoord=u}return f}var ir=class s extends Nt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],u=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(u,2));function g(v,m,d,_,x,b,T,w,E,R,A){let M=b/E,I=T/R,O=b/2,U=T/2,G=w/2,F=E+1,B=R+1,K=0,z=0,Q=new L;for(let re=0;re<B;re++){let le=re*I-U;for(let ye=0;ye<F;ye++){let Re=ye*M-O;Q[v]=Re*_,Q[m]=le*x,Q[d]=G,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[d]=w>0?1:-1,f.push(Q.x,Q.y,Q.z),u.push(ye/E),u.push(1-re/R),K+=1}}for(let re=0;re<R;re++)for(let le=0;le<E;le++){let ye=h+le+F*re,Re=h+le+F*(re+1),$e=h+(le+1)+F*(re+1),Ve=h+(le+1)+F*re;c.push(ye,Re,Ve),c.push(Re,$e,Ve),z+=6}o.addGroup(p,z,A),p+=z,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(s){let e={};for(let t=0;t<s.length;t++){let n=Ss(s[t]);for(let i in n)e[i]=n[i]}return e}function Om(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function uh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Md={clone:Ss,merge:Xt},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new L,uf=new We,ff=new We,_t=class extends qr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,uf,ff),t.subVectors(ff,uf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Ys=1,go=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(js,Ys,e,t);i.layers=this.layers,this.add(i);let r=new _t(js,Ys,e,t);r.layers=this.layers,this.add(r);let a=new _t(js,Ys,e,t);a.layers=this.layers,this.add(a);let o=new _t(js,Ys,e,t);o.layers=this.layers,this.add(o);let c=new _t(js,Ys,e,t);c.layers=this.layers,this.add(c);let l=new _t(js,Ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(u,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jr=class extends Ct{constructor(e=[],t=ys,n,i,r,a,o,c,l,f){super(e,t,n,i,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bo=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new jr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ir(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:vi});r.uniforms.tEquirect.value=t;let a=new gt(i,r),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=Jt),new go(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Vt=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rr=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uo,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new L,or=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var df=new L,pf=new Qe,mf=new Qe,Gm=new L,gf=new Ue,to=new L,Cl=new nn,bf=new Ue,Il=new ds,Kr=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nl,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(i),e.ray.intersectsSphere(Cl)!==!1&&(bf.copy(i).invert(),Il.copy(e.ray).applyMatrix4(bf),!(this.boundingBox!==null&&Il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;pf.fromBufferAttribute(i.attributes.skinIndex,e),mf.fromBufferAttribute(i.attributes.skinWeight,e),df.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=mf.getComponent(r);if(a!==0){let o=pf.getComponent(r);gf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Gm.copy(df).applyMatrix4(gf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},cr=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},$r=class extends Ct{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Ot,f=Ot,u,h){super(null,a,o,c,l,f,i,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vf=new Ue,Vm=new Ue,Jr=class s{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Vm;vf.multiplyMatrices(o,t[r]),vf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $r(t,e,e,mn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new cr),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Hi=class extends yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new Ue,xf=new Ue,no=[],_f=new Zt,Wm=new Ue,Dr=new gt,Ur=new nn,ps=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),_f.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Ur.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),e.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ks),xf.multiplyMatrices(n,Ks),Dr.matrixWorld=xf,Dr.raycast(e,no);for(let a=0,o=no.length;a<o;a++){let c=no[a];c.instanceId=r,c.object=this,t.push(c)}no.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(i*this.count),i,this.count,Wo,wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pl=new L,Xm=new L,qm=new Be,Mn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Pl.subVectors(n,t).cross(Xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qm.getNormalMatrix(e),i=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new nn,jm=new We(.5,.5),io=new L,Gi=class{constructor(e=new Mn,t=new Mn,n=new Mn,i=new Mn,r=new Mn,a=new Mn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],_=r[12],x=r[13],b=r[14],T=r[15];if(i[0].setComponents(l-a,p-f,d-g,T-_).normalize(),i[1].setComponents(l+a,p+f,d+g,T+_).normalize(),i[2].setComponents(l+o,p+u,d+v,T+x).normalize(),i[3].setComponents(l-o,p-u,d-v,T-x).normalize(),n)i[4].setComponents(c,h,m,b).normalize(),i[5].setComponents(l-c,p-h,d-m,T-b).normalize();else if(i[4].setComponents(l-c,p-h,d-m,T-b).normalize(),t===Pn)i[5].setComponents(l+c,p+h,d+m,T+b).normalize();else if(t===Hr)i[5].setComponents(c,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=jm.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(io.x=i.normal.x>0?e.max.x:e.min.x,io.y=i.normal.y>0?e.max.y:e.min.y,io.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lr=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vo=new L,xo=new L,yf=new Ue,Fr=new ds,so=new nn,Ll=new L,Mf=new L,ms=class extends mt{constructor(e=new Nt,t=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)vo.fromBufferAttribute(t,i-1),xo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=vo.distanceTo(xo);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;yf.copy(i).invert(),Fr.copy(e.ray).applyMatrix4(yf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=l){let d=f.getX(v),_=f.getX(v+1),x=ro(this,e,Fr,c,d,_,v);x&&t.push(x)}if(this.isLineLoop){let v=f.getX(g-1),m=f.getX(p),d=ro(this,e,Fr,c,v,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=l){let d=ro(this,e,Fr,c,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=ro(this,e,Fr,c,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ro(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(vo.fromBufferAttribute(o,i),xo.fromBufferAttribute(o,r),t.distanceSqToSegment(vo,xo,Ll,Mf)>n)return;Ll.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ll);if(!(l<e.near||l>e.far))return{distance:l,point:Mf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var wf=new L,Sf=new L,Zr=class extends ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)wf.fromBufferAttribute(t,i),Sf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wf.distanceTo(Sf);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qr=class extends ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hr=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tf=new Ue,Ol=new ds,ao=new nn,oo=new L,gs=class extends mt{constructor(e=new Nt,t=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(i),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Tf.copy(i).invert(),Ol.copy(e.ray).applyMatrix4(Tf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=h,v=p;g<v;g++){let m=l.getX(g);oo.fromBufferAttribute(u,m),Af(oo,m,c,i,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=h,v=p;g<v;g++)oo.fromBufferAttribute(u,g),Af(oo,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Af(s,e,t,n,i,r,a){let o=Ol.distanceSqToPoint(s);if(o<t){let c=new L;Ol.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var bs=class extends Ct{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vs=class extends Ct{constructor(e,t,n=Qn,i,r,a,o=Ot,c=Ot,l,f=Qs,u=1){if(f!==Qs&&f!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,i,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ea=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Fn=class s extends Nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,f=c+1,u=e/o,h=t/c,p=[],g=[],v=[],m=[];for(let d=0;d<f;d++){let _=d*h-a;for(let x=0;x<l;x++){let b=x*u-r;g.push(b,-_,0),v.push(0,0,1),m.push(x/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<o;_++){let x=_+l*d,b=_+l*(d+1),T=_+1+l*(d+1),w=_+1+l*d;p.push(x,b,w),p.push(b,T,w)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ta=class s extends Nt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,f=[],u=new L,h=new L,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let _=[],x=d/n,b=0;d===0&&a===0?b=.5/t:d===n&&c===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let w=T/t;u.x=-e*Math.cos(i+w*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+w*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(w+b,1-x),_.push(l++)}f.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let x=f[d][_+1],b=f[d][_],T=f[d+1][_],w=f[d+1][_+1];(d!==0||a>0)&&p.push(x,b,w),(d!==n-1||c<Math.PI)&&p.push(b,T,w)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jn=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends jn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _o=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function os(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Sd(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Bl(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function fh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function Ym(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],f=l.getValueSize(),u=[],h=[];for(let p=0;p<l.times.length;++p){let g=l.times[p]*i;if(!(g<t||g>=n)){u.push(l.times[p]);for(let v=0;v<f;++v)h.push(l.values[p*f+v])}}u.length!==0&&(l.times=os(u,l.times.constructor),l.values=os(h,l.values.constructor),a.push(l))}r.tracks=a;let o=1/0;for(let c=0;c<r.tracks.length;++c)o>r.tracks[c].times[0]&&(o=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*o);return r.resetDuration(),r}function Km(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],c=o.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(d){return d.name===o.name&&d.ValueTypeName===c});if(l===void 0)continue;let f=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=u/3);let h=0,p=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=p/3);let g=o.times.length-1,v;if(r<=o.times[0]){let d=f,_=u-f;v=o.values.slice(d,_)}else if(r>=o.times[g]){let d=g*u+f,_=d+u-f;v=o.values.slice(d,_)}else{let d=o.createInterpolant(),_=f,x=u-f;d.evaluate(r),v=d.resultBuffer.slice(_,x)}c==="quaternion"&&new St().fromArray(v).normalize().conjugate().toArray(v);let m=l.times.length;for(let d=0;d<m;++d){let _=d*p+h;if(c==="quaternion")St.multiplyQuaternionsFlat(l.values,_,v,0,l.values,_);else{let x=p-h*2;for(let b=0;b<x;++b)l.values[_+b]-=v[b]}}}return s.blendMode=sh,s}var na=class{static convertArray(e,t){return os(e,t)}static isTypedArray(e){return wd(e)}static getKeyframeOrder(e){return Sd(e)}static sortedArray(e,t,n){return Bl(e,t,n)}static flattenJSON(e,t,n,i){fh(e,t,n,i)}static subclip(e,t,n,i,r=30){return Ym(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Km(e,t,n,i)}},di=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends di{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rs,endingEnd:rs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case as:r=e,o=2*t-n;break;case Br:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case as:a=e,c=2*n-t;break;case Br:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,d=-h*m+2*h*v-h*g,_=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,x=(-1-p)*m+(1.5+p)*v+.5*g,b=p*m-p*v;for(let T=0;T!==o;++T)r[T]=d*a[f+T]+_*a[l+T]+x*a[c+T]+b*a[u+T];return r}},ia=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(i-t),u=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*f;return r}},wo=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=os(t,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:os(e.times,Array),values:os(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case us:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&wd(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===co,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,h=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[h+g]||v!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=us;var pi=class extends an{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=hs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends an{constructor(e,t,n,i){super(e,t,n,i)}};sa.prototype.ValueTypeName="color";var Yn=class extends an{constructor(e,t,n,i){super(e,t,n,i)}};Yn.prototype.ValueTypeName="number";var So=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let f=l+o;l!==f;l+=4)St.slerpFlat(r,0,a,l-o,a,l,c);return r}},Kn=class extends an{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};Kn.prototype.ValueTypeName="quaternion";Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends an{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=hs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends an{constructor(e,t,n,i){super(e,t,n,i)}};$n.prototype.ValueTypeName="vector";var xs=class{constructor(e="",t=-1,n=[],i=Mc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ln(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Jm(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(an.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let f=Sd(c);c=Bl(c,1,f),l=Bl(l,1,f),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Yn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],f=l.name.match(r);if(f&&f.length>1){let u=f[1],h=i[u];h||(i[u]=h=[]),h.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,h,p,g,v){if(p.length!==0){let m=[],d=[];fh(p,m,d,g),m.length!==0&&v.push(new u(h,m,d))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let p={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)p[h[g].morphTargets[v]]=-1;for(let v in p){let m=[],d=[];for(let _=0;_!==h[g].morphTargets.length;++_){let x=h[g];m.push(x.time),d.push(x.morphTarget===v?1:0)}i.push(new Yn(".morphTargetInfluence["+v+"]",m,d))}c=p.length*a}else{let p=".bones["+t[u].name+"]";n($n,p+".position",h,"pos",i),n(Kn,p+".quaternion",h,"rot",i),n($n,p+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $m(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yn;case"vector":case"vector2":case"vector3":case"vector4":return $n;case"color":return sa;case"quaternion":return Kn;case"bool":case"boolean":return pi;case"string":return mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$m(s.type);if(s.times===void 0){let t=[],n=[];fh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Wn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},To=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&i.onStart!==void 0&&i.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,i.onProgress!==void 0&&i.onProgress(f,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Td=new To,Jn=class{constructor(e){this.manager=e!==void 0?e:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},zl=class extends Error{constructor(e,t){super(e),this.response=t}},ur=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Wn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let f=ui[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0,v=0,m=new ReadableStream({start(d){_();function _(){u.read().then(({done:x,value:b})=>{if(x)d.close();else{v+=b.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let w=0,E=f.length;w<E;w++){let R=f[w];R.onProgress&&R.onProgress(T)}d.enqueue(b),_()}},x=>{d.error(x)})}}});return new Response(m)}else throw new zl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Wn.add(`file:${e}`,l);let f=ui[e];delete ui[e];for(let u=0,h=f.length;u<h;u++){let p=f[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let f=ui[e];if(f===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let u=0,h=f.length;u<h;u++){let p=f[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $s=new WeakMap,Ao=class extends Jn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Wn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=$s.get(a);u===void 0&&(u=[],$s.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=er("img");function c(){f(),t&&t(this);let u=$s.get(this)||[];for(let h=0;h<u.length;h++){let p=u[h];p.onLoad&&p.onLoad(this)}$s.delete(this),r.manager.itemEnd(e)}function l(u){f(),i&&i(u),Wn.remove(`image:${e}`);let h=$s.get(this)||[];for(let p=0;p<h.length;p++){let g=h[p];g.onError&&g.onError(u)}$s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var _s=class extends Jn{constructor(e){super(e)}load(e,t,n,i){let r=new Ct,a=new Ao(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Vi=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ra=class extends Vi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dl=new Ue,Ef=new L,Rf=new L,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rf),t.updateMatrixWorld(),Dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hl=class extends aa{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},oa=class extends Vi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cf=new Ue,Nr=new L,Ul=new L,Gl=class extends aa{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Nr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Nr),Ul.copy(n.position),Ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ul),n.updateMatrixWorld(),i.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf,n.coordinateSystem,n.reversedDepth)}},ca=class extends Vi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gi=class extends qr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vl=class extends aa{constructor(){super(new gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends Vi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},la=class extends Vi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fl=new WeakMap,ha=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Wn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Fl.has(a)===!0)i&&i(Fl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Wn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Fl.set(c,l),Wn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Wn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Eo=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ro=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){St.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;St.multiplyQuaternionsFlat(e,a,e,t,e,n),St.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},dh="\\[\\]\\.:\\/",Zm=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Qm="[^"+dh.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",ph),tg=/(WCOD+)?/.source.replace("WCOD",Qm),ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),sg=new RegExp("^"+eg+tg+ng+ig+"$"),rg=["material","materials","bones","map"],Wl=class{constructor(e,t,n){let i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Wl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Co=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:rs,endingEnd:rs};for(let l=0;l!==a;++l){let f=r[l].createInterpolant(null);o[l]=f,f.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=od,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case sh:for(let f=0,u=c.length;f!==u;++f)c[f].evaluate(a),l[f].accumulateAdditive(o);break;case Mc:default:for(let f=0,u=c.length;f!==u;++f)c[f].evaluate(a),l[f].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===cd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===ad){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=as,i.endingEnd=as):(e?i.endingStart=this.zeroSlopeAtStart?as:rs:i.endingStart=Br,t?i.endingEnd=this.zeroSlopeAtEnd?as:rs:i.endingEnd=Br)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},ag=new Float32Array(1),ua=class extends qn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,f=l[c];f===void 0&&(f={},l[c]=f);for(let u=0;u!==r;++u){let h=i[u],p=h.name,g=f[p];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,p));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;g=new Ro(ct.create(n,p,v),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,p),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],f=e._byClipCacheIndex;l._byClipCacheIndex=f,c[f]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete u[h],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ia(new Float32Array(2),new Float32Array(2),1,ag),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?xs.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Mc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let f=new Co(this,a,t,n);return this._bindAction(f,l),this._addInactiveAction(f,o,r),f}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?xs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let f=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=f,t[f]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function mh(s,e,t,n){let i=og(n);switch(t){case th:return s*e;case Wo:return s*e/i.components*i.byteLength;case Xo:return s*e/i.components*i.byteLength;case ih:return s*e*2/i.components*i.byteLength;case qo:return s*e*2/i.components*i.byteLength;case nh:return s*e*3/i.components*i.byteLength;case mn:return s*e*4/i.components*i.byteLength;case jo:return s*e*4/i.components*i.byteLength;case da:case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ko:case Jo:return Math.max(s,16)*Math.max(e,8)/4;case Yo:case $o:return Math.max(s,8)*Math.max(e,8)/2;case Zo:case Qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case bc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case vc:case xc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _c:case yc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function og(s){switch(s){case pn:case Jl:return{byteLength:1,components:1};case pr:case Zl:case Xi:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case Qn:case Ho:case wn:return{byteLength:4,components:1};case Ql:case eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function lg(s){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,u=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let f=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,f);else{u.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<u.length;p++){let g=u[h],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];s.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,c0=`struct PhysicalMaterial {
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
}`,l0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ib=`#ifdef USE_TRANSMISSION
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
#endif`,sb=`#ifdef USE_TRANSMISSION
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
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hb=`uniform sampler2D t2D;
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
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`#include <common>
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
}`,gb=`#if DEPTH_PACKING == 3200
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
}`,bb=`#define DISTANCE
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
}`,vb=`#define DISTANCE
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_b=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`uniform float scale;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,wb=`#include <common>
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
}`,Sb=`uniform vec3 diffuse;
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
}`,Tb=`#define LAMBERT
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
}`,Ab=`#define LAMBERT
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
}`,Eb=`#define MATCAP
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
}`,Rb=`#define MATCAP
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
}`,Cb=`#define NORMAL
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
}`,Ib=`#define NORMAL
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
}`,Pb=`#define PHONG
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
}`,Lb=`#define PHONG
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
}`,Db=`#define STANDARD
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
}`,Ub=`#define STANDARD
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
}`,Fb=`#define TOON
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
}`,Nb=`#define TOON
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
}`,kb=`uniform float size;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,Bb=`#include <common>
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
}`,zb=`uniform vec3 color;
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
}`,Hb=`uniform float rotation;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:fg,alphamap_pars_fragment:dg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:bg,batching_pars_vertex:vg,batching_vertex:xg,begin_vertex:_g,beginnormal_vertex:yg,bsdfs:Mg,iridescence_fragment:wg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Rg,color_fragment:Cg,color_pars_fragment:Ig,color_pars_vertex:Pg,color_vertex:Lg,common:Dg,cube_uv_reflection_fragment:Ug,defaultnormal_vertex:Fg,displacementmap_pars_vertex:Ng,displacementmap_vertex:kg,emissivemap_fragment:Og,emissivemap_pars_fragment:Bg,colorspace_fragment:zg,colorspace_pars_fragment:Hg,envmap_fragment:Gg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Wg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:n0,envmap_vertex:qg,fog_vertex:jg,fog_pars_vertex:Yg,fog_fragment:Kg,fog_pars_fragment:$g,gradientmap_pars_fragment:Jg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:e0,lights_pars_begin:t0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:c0,lights_fragment_begin:l0,lights_fragment_maps:h0,lights_fragment_end:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:b0,map_particle_fragment:v0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:y0,morphinstance_vertex:M0,morphcolor_vertex:w0,morphnormal_vertex:S0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:E0,normal_fragment_maps:R0,normal_pars_fragment:C0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:N0,opaque_fragment:k0,packing:O0,premultiplied_alpha_fragment:B0,project_vertex:z0,dithering_fragment:H0,dithering_pars_fragment:G0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:j0,shadowmask_pars_fragment:Y0,skinbase_vertex:K0,skinning_pars_vertex:$0,skinning_vertex:J0,skinnormal_vertex:Z0,specularmap_fragment:Q0,specularmap_pars_fragment:eb,tonemapping_fragment:tb,tonemapping_pars_fragment:nb,transmission_fragment:ib,transmission_pars_fragment:sb,uv_pars_fragment:rb,uv_pars_vertex:ab,uv_vertex:ob,worldpos_vertex:cb,background_vert:lb,background_frag:hb,backgroundCube_vert:ub,backgroundCube_frag:fb,cube_vert:db,cube_frag:pb,depth_vert:mb,depth_frag:gb,distanceRGBA_vert:bb,distanceRGBA_frag:vb,equirect_vert:xb,equirect_frag:_b,linedashed_vert:yb,linedashed_frag:Mb,meshbasic_vert:wb,meshbasic_frag:Sb,meshlambert_vert:Tb,meshlambert_frag:Ab,meshmatcap_vert:Eb,meshmatcap_frag:Rb,meshnormal_vert:Cb,meshnormal_frag:Ib,meshphong_vert:Pb,meshphong_frag:Lb,meshphysical_vert:Db,meshphysical_frag:Ub,meshtoon_vert:Fb,meshtoon_frag:Nb,points_vert:kb,points_frag:Ob,shadow_vert:Bb,shadow_frag:zb,sprite_vert:Hb,sprite_frag:Gb},oe={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ei={basic:{uniforms:Xt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Xt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new de(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Xt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Xt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Xt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new de(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Xt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Xt([oe.points,oe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Xt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Xt([oe.common,oe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Xt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Xt([oe.sprite,oe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Xt([oe.common,oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Xt([oe.lights,oe.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ei.physical={uniforms:Xt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var wc={r:0,b:0,g:0},Ts=new Un,Vb=new Ue;function Wb(s,e,t,n,i,r,a){let o=new de(0),c=r===!0?0:1,l,f,u=null,h=0,p=null;function g(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?t:e).get(b)),b}function v(x){let b=!1,T=g(x);T===null?d(o,c):T&&T.isColor&&(d(T,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,b){let T=g(b);T&&(T.isCubeTexture||T.mapping===fa)?(f===void 0&&(f=new gt(new ir(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ss(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Ts.copy(b.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(Ts)),f.material.toneMapped=Ze.getTransfer(T.colorSpace)!==at,(u!==T||h!==T.version||p!==s.toneMapping)&&(f.material.needsUpdate=!0,u=T,h=T.version,p=s.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new gt(new Fn(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ss(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(T.colorSpace)!==at,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||h!==T.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,h=T.version,p=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,b){x.getRGB(wc,uh(s)),n.buffers.color.setClear(wc.r,wc.g,wc.b,b,a)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),c=b,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:v,addToRenderList:m,dispose:_}}function Xb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(M,I,O,U,G){let F=!1,B=u(U,O,I);r!==B&&(r=B,l(r.object)),F=p(M,U,O,G),F&&g(M,U,O,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,b(M,I,O,U),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function f(M){return s.deleteVertexArray(M)}function u(M,I,O){let U=O.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let F=G[I.id];F===void 0&&(F={},G[I.id]=F);let B=F[U];return B===void 0&&(B=h(c()),F[U]=B),B}function h(M){let I=[],O=[],U=[];for(let G=0;G<t;G++)I[G]=0,O[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:U,object:M,attributes:{},index:null}}function p(M,I,O,U){let G=r.attributes,F=I.attributes,B=0,K=O.getAttributes();for(let z in K)if(K[z].location>=0){let re=G[z],le=F[z];if(le===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),re===void 0||re.attribute!==le||le&&re.data!==le.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function g(M,I,O,U){let G={},F=I.attributes,B=0,K=O.getAttributes();for(let z in K)if(K[z].location>=0){let re=F[z];re===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(re=M.instanceColor));let le={};le.attribute=re,re&&re.data&&(le.data=re.data),G[z]=le,B++}r.attributes=G,r.attributesNum=B,r.index=U}function v(){let M=r.newAttributes;for(let I=0,O=M.length;I<O;I++)M[I]=0}function m(M){d(M,0)}function d(M,I){let O=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;O[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),G[M]!==I&&(s.vertexAttribDivisor(M,I),G[M]=I)}function _(){let M=r.newAttributes,I=r.enabledAttributes;for(let O=0,U=I.length;O<U;O++)I[O]!==M[O]&&(s.disableVertexAttribArray(O),I[O]=0)}function x(M,I,O,U,G,F,B){B===!0?s.vertexAttribIPointer(M,I,O,G,F):s.vertexAttribPointer(M,I,O,U,G,F)}function b(M,I,O,U){v();let G=U.attributes,F=O.getAttributes(),B=I.defaultAttributeValues;for(let K in F){let z=F[K];if(z.location>=0){let Q=G[K];if(Q===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let re=Q.normalized,le=Q.itemSize,ye=e.get(Q);if(ye===void 0)continue;let Re=ye.buffer,$e=ye.type,Ve=ye.bytesPerElement,q=$e===s.INT||$e===s.UNSIGNED_INT||Q.gpuType===Ho;if(Q.isInterleavedBufferAttribute){let J=Q.data,pe=J.stride,Ie=Q.offset;if(J.isInstancedInterleavedBuffer){for(let Me=0;Me<z.locationSize;Me++)d(z.location+Me,J.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<z.locationSize;Me++)m(z.location+Me);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let Me=0;Me<z.locationSize;Me++)x(z.location+Me,le/z.locationSize,$e,re,pe*Ve,(Ie+le/z.locationSize*Me)*Ve,q)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)d(z.location+J,Q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let J=0;J<z.locationSize;J++)x(z.location+J,le/z.locationSize,$e,re,le*Ve,le/z.locationSize*J*Ve,q)}}else if(B!==void 0){let re=B[K];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(z.location,re);break;case 3:s.vertexAttrib3fv(z.location,re);break;case 4:s.vertexAttrib4fv(z.location,re);break;default:s.vertexAttrib1fv(z.location,re)}}}}_()}function T(){R();for(let M in n){let I=n[M];for(let O in I){let U=I[O];for(let G in U)f(U[G].object),delete U[G];delete I[O]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let O in I){let U=I[O];for(let G in U)f(U[G].object),delete U[G];delete I[O]}delete n[M.id]}function E(M){for(let I in n){let O=n[I];if(O[M.id]===void 0)continue;let U=O[M.id];for(let G in U)f(U[G].object),delete U[G];delete O[M.id]}}function R(){A(),a=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function qb(s,e,t){let n;function i(l){n=l}function r(l,f){s.drawArrays(n,l,f),t.update(f,n,1)}function a(l,f,u){u!==0&&(s.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function o(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=f[g];t.update(p,n,1)}function c(l,f,u,h){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],f[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*h[v];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function jb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==mn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==pn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==wn&&!R)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:T,maxSamples:w}}function Yb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Mn,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||i;return i=h,n=u.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?f(null):l();else{let _=r?0:n,x=_*4,b=d.clippingState||null;c.value=b,b=f(g,h,x,p);for(let T=0;T!==x;++T)b[T]=t[T];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=p+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,b=p;x!==v;++x,b+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Kb(s){let e=new WeakMap;function t(a,o){return o===Oo?a.mapping=ys:o===Bo&&(a.mapping=Ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oo||o===Bo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new bo(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var xr=4,Ad=[.125,.215,.35,.446,.526,.582],Rs=20,gh=new gi,Ed=new de,bh=null,vh=0,xh=0,_h=!1,Es=(1+Math.sqrt(5))/2,vr=1/Es,Rd=[new L(-Es,vr,0),new L(Es,vr,0),new L(-vr,0,Es),new L(vr,0,Es),new L(0,Es,-vr),new L(0,Es,vr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],$b=new L,Ac=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=$b}=r;bh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,vh,xh),this._renderer.xr.enabled=_h,e.scissorTest=!1,Sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Xi,format:mn,colorSpace:Bt,depthBuffer:!1},i=Cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jb(r)),this._blurMaterial=Zb(r,e,t)}return i}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,gh)}_sceneToCubeUV(e,t,n,i,r){let c=new _t(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Ed),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let v=new Qt({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),m=new gt(new ir,v),d=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,d=!0):(v.color.copy(Ed),d=!0);for(let x=0;x<6;x++){let b=x%3;b===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[x],r.y,r.z)):b===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[x]));let T=this._cubeSize;Sc(i,b*T,x>2?T:0,T,T),u.setRenderTarget(i),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ys||e.mapping===Ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Sc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,gh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Rd[(i-r-1)%Rd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new gt(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Rs-1),v=r/g,m=isFinite(r)?1+Math.floor(f*v):Rs;m>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rs}`);let d=[],_=0;for(let E=0;E<Rs;++E){let R=E/v,A=Math.exp(-R*R/2);d.push(A),E===0?_+=A:E<m&&(_+=2*A)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;let b=this._sizeLods[i],T=3*b*(i>x-xr?i-x+xr:0),w=4*(this._cubeSize-b);Sc(t,T,w,3*b,2*b),c.setRenderTarget(t),c.render(u,gh)}};function Jb(s){let e=[],t=[],n=[],i=s,r=s-xr+1+Ad.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-xr?c=Ad[a-s+xr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,g=6,v=3,m=2,d=1,_=new Float32Array(v*g*p),x=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let w=0;w<p;w++){let E=w%3*2/3-1,R=w>2?0:-1,A=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(A,v*g*w),x.set(h,m*g*w);let M=[w,w,w,w,w,w];b.set(M,d*g*w)}let T=new Nt;T.setAttribute("position",new yt(_,v)),T.setAttribute("uv",new yt(x,m)),T.setAttribute("faceIndex",new yt(b,d)),e.push(T),i>xr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cd(s,e,t){let n=new tn(s,e,t);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Zb(s,e,t){let n=new Float32Array(Rs),i=new L(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Id(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Pd(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function Qb(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Oo||c===Bo,f=c===ys||c===Ms;if(l||f){let u=e.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Ac(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||f&&p&&i(p)?(t===null&&(t=new Ac(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ev(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tv(s,e,t,n){let i={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete i[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,t.memory.geometries++),h}function c(u){let h=u.attributes;for(let p in h)e.update(h[p],s.ARRAY_BUFFER)}function l(u){let h=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let x=0,b=_.length;x<b;x+=3){let T=_[x+0],w=_[x+1],E=_[x+2];h.push(T,w,w,E,E,T)}}else if(g!==void 0){let _=g.array;v=g.version;for(let x=0,b=_.length/3-1;x<b;x+=3){let T=x+0,w=x+1,E=x+2;h.push(T,w,w,E,E,T)}}else return;let m=new(hh(h)?Xr:Wr)(h,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function f(u){let h=r.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function nv(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,p){s.drawElements(n,p,r,h*a),t.update(p,n,1)}function l(h,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,h*a,g),t.update(p,n,g))}function f(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(h,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*v[_];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function iv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function sv(s,e,t){let n=new WeakMap,i=new Qe;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let A=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let b=o.attributes.position.count*x,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*T*4*u),E=new Gr(w,b,T,u);E.type=wn,E.needsUpdate=!0;let R=x*4;for(let M=0;M<u;M++){let I=m[M],O=d[M],U=_[M],G=b*T*4*M;for(let F=0;F<I.count;F++){let B=F*R;p===!0&&(i.fromBufferAttribute(I,F),w[G+B+0]=i.x,w[G+B+1]=i.y,w[G+B+2]=i.z,w[G+B+3]=0),g===!0&&(i.fromBufferAttribute(O,F),w[G+B+4]=i.x,w[G+B+5]=i.y,w[G+B+6]=i.z,w[G+B+7]=0),v===!0&&(i.fromBufferAttribute(U,F),w[G+B+8]=i.x,w[G+B+9]=i.y,w[G+B+10]=i.z,w[G+B+11]=U.itemSize===4?i.w:1)}}h={count:u,texture:E,size:new We(b,T)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function rv(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,u=e.get(c,f);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var $d=new Ct,Ld=new vs(1,1),Jd=new Gr,Zd=new mo,Qd=new jr,Dd=[],Ud=[],Fd=new Float32Array(16),Nd=new Float32Array(9),kd=new Float32Array(4);function yr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Dd[i];if(r===void 0&&(r=new Float32Array(i),Dd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Rc(s,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function av(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function lv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function hv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;kd.set(n),s.uniformMatrix2fv(this.addr,!1,kd),Pt(t,n)}}function uv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Nd.set(n),s.uniformMatrix3fv(this.addr,!1,Nd),Pt(t,n)}}function fv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Fd.set(n),s.uniformMatrix4fv(this.addr,!1,Fd),Pt(t,n)}}function dv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function pv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function mv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function bv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function _v(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function yv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ld.compareFunction=oh,r=Ld):r=$d,t.setTexture2D(e||r,i)}function Mv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Zd,i)}function wv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Qd,i)}function Sv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jd,i)}function Tv(s){switch(s){case 5126:return av;case 35664:return ov;case 35665:return cv;case 35666:return lv;case 35674:return hv;case 35675:return uv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return bv;case 36294:return vv;case 36295:return xv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Av(s,e){s.uniform1fv(this.addr,e)}function Ev(s,e){let t=yr(e,this.size,2);s.uniform2fv(this.addr,t)}function Rv(s,e){let t=yr(e,this.size,3);s.uniform3fv(this.addr,t)}function Cv(s,e){let t=yr(e,this.size,4);s.uniform4fv(this.addr,t)}function Iv(s,e){let t=yr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Pv(s,e){let t=yr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Lv(s,e){let t=yr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Dv(s,e){s.uniform1iv(this.addr,e)}function Uv(s,e){s.uniform2iv(this.addr,e)}function Fv(s,e){s.uniform3iv(this.addr,e)}function Nv(s,e){s.uniform4iv(this.addr,e)}function kv(s,e){s.uniform1uiv(this.addr,e)}function Ov(s,e){s.uniform2uiv(this.addr,e)}function Bv(s,e){s.uniform3uiv(this.addr,e)}function zv(s,e){s.uniform4uiv(this.addr,e)}function Hv(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||$d,r[a])}function Gv(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Zd,r[a])}function Vv(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Qd,r[a])}function Wv(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Jd,r[a])}function Xv(s){switch(s){case 5126:return Av;case 35664:return Ev;case 35665:return Rv;case 35666:return Cv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return Nv;case 5125:return kv;case 36294:return Ov;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}var Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tv(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xv(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Od(s,e){s.seq.push(e),s.map[e.id]=e}function qv(s,e,t){let n=s.name,i=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),a=yh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Od(t,l===void 0?new Mh(o,s,e):new wh(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Sh(o),Od(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);qv(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Bd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var jv=37297,Yv=0;function Kv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zd=new Be;function $v(s){Ze._getMatrix(zd,Ze.workingColorSpace,s);let e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case zr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Kv(s.getShaderSource(e),o)}else return r}function Jv(s,e){let t=$v(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zv(s,e){let t;switch(e){case Zf:t="Linear";break;case Qf:t="Reinhard";break;case ed:t="Cineon";break;case td:t="ACESFilmic";break;case id:t="AgX";break;case sd:t="Neutral";break;case nd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new L;function Qv(){Ze.getLuminanceCoefficients(Tc);let s=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ex(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function tx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function va(s){return s!==""}function Gd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(s){return s.replace(ix,rx)}var sx=new Map;function rx(s,e){let t=Ge[e];if(t===void 0){let n=sx.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Th(t)}var ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(s){return s.replace(ax,ox)}function ox(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function cx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ql?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Io?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function lx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ys:case Ms:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hx(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ms&&(e="ENVMAP_MODE_REFRACTION"),e}function ux(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Kl:e="ENVMAP_BLENDING_MULTIPLY";break;case $f:e="ENVMAP_BLENDING_MIX";break;case Jf:e="ENVMAP_BLENDING_ADD";break}return e}function fx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function dx(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=cx(t),l=lx(t),f=hx(t),u=ux(t),h=fx(t),p=ex(t),g=tx(r),v=i.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(va).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(va).join(`
`),d.length>0&&(d+=`
`)):(m=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),d=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==xi?Zv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Jv("linearToOutputTexel",t.outputColorSpace),Qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),a=Th(a),a=Gd(a,t),a=Vd(a,t),o=Th(o),o=Gd(o,t),o=Vd(o,t),a=Wd(a),o=Wd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=_+m+a,b=_+d+o,T=Bd(i,i.VERTEX_SHADER,x),w=Bd(i,i.FRAGMENT_SHADER,b);i.attachShader(v,T),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(I){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(v)||"",U=i.getShaderInfoLog(T)||"",G=i.getShaderInfoLog(w)||"",F=O.trim(),B=U.trim(),K=G.trim(),z=!0,Q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,w);else{let re=Hd(i,T,"vertex"),le=Hd(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+re+`
`+le)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||K==="")&&(Q=!1);Q&&(I.diagnostics={runnable:z,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:K,prefix:d}})}i.deleteShader(T),i.deleteShader(w),R=new _r(i,v),A=nx(i,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,jv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}var px=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eh(e),t.set(e,n)),n}},Eh=class{constructor(e){this.id=px++,this.code=e,this.usedTimes=0}};function mx(s,e,t,n,i,r,a){let o=new Vr,c=new Ah,l=new Set,f=[],u=i.logarithmicDepthBuffer,h=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,M,I,O,U){let G=O.fog,F=U.geometry,B=A.isMeshStandardMaterial?O.environment:null,K=(A.isMeshStandardMaterial?t:e).get(A.envMap||B),z=K&&K.mapping===fa?K.image.height:null,Q=g[A.type];A.precision!==null&&(p=i.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let re=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,le=re!==void 0?re.length:0,ye=0;F.morphAttributes.position!==void 0&&(ye=1),F.morphAttributes.normal!==void 0&&(ye=2),F.morphAttributes.color!==void 0&&(ye=3);let Re,$e,Ve,q;if(Q){let st=ei[Q];Re=st.vertexShader,$e=st.fragmentShader}else Re=A.vertexShader,$e=A.fragmentShader,c.update(A),Ve=c.getVertexShaderID(A),q=c.getFragmentShaderID(A);let J=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,Me=U.isBatchedMesh===!0,Xe=!!A.map,Rt=!!A.matcap,P=!!K,dt=!!A.aoMap,Oe=!!A.lightMap,Le=!!A.bumpMap,ve=!!A.normalMap,pt=!!A.displacementMap,xe=!!A.emissiveMap,He=!!A.metalnessMap,Dt=!!A.roughnessMap,Mt=A.anisotropy>0,C=A.clearcoat>0,y=A.dispersion>0,H=A.iridescence>0,j=A.sheen>0,Z=A.transmission>0,X=Mt&&!!A.anisotropyMap,Te=C&&!!A.clearcoatMap,se=C&&!!A.clearcoatNormalMap,_e=C&&!!A.clearcoatRoughnessMap,we=H&&!!A.iridescenceMap,ne=H&&!!A.iridescenceThicknessMap,ue=j&&!!A.sheenColorMap,Pe=j&&!!A.sheenRoughnessMap,Se=!!A.specularMap,ce=!!A.specularColorMap,ze=!!A.specularIntensityMap,D=Z&&!!A.transmissionMap,ie=Z&&!!A.thicknessMap,ae=!!A.gradientMap,me=!!A.alphaMap,ee=A.alphaTest>0,$=!!A.alphaHash,be=!!A.extensions,ke=xi;A.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ke=s.toneMapping);let ht={shaderID:Q,shaderType:A.type,shaderName:A.name,vertexShader:Re,fragmentShader:$e,defines:A.defines,customVertexShaderID:Ve,customFragmentShaderID:q,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Me,batchingColor:Me&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Bt,alphaToCoverage:!!A.alphaToCoverage,map:Xe,matcap:Rt,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:z,aoMap:dt,lightMap:Oe,bumpMap:Le,normalMap:ve,displacementMap:h&&pt,emissiveMap:xe,normalMapObjectSpace:ve&&A.normalMapType===ud,normalMapTangentSpace:ve&&A.normalMapType===ah,metalnessMap:He,roughnessMap:Dt,anisotropy:Mt,anisotropyMap:X,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:se,clearcoatRoughnessMap:_e,dispersion:y,iridescence:H,iridescenceMap:we,iridescenceThicknessMap:ne,sheen:j,sheenColorMap:ue,sheenRoughnessMap:Pe,specularMap:Se,specularColorMap:ce,specularIntensityMap:ze,transmission:Z,transmissionMap:D,thicknessMap:ie,gradientMap:ae,opaque:A.transparent===!1&&A.blending===cs&&A.alphaToCoverage===!1,alphaMap:me,alphaTest:ee,alphaHash:$,combine:A.combine,mapUv:Xe&&v(A.map.channel),aoMapUv:dt&&v(A.aoMap.channel),lightMapUv:Oe&&v(A.lightMap.channel),bumpMapUv:Le&&v(A.bumpMap.channel),normalMapUv:ve&&v(A.normalMap.channel),displacementMapUv:pt&&v(A.displacementMap.channel),emissiveMapUv:xe&&v(A.emissiveMap.channel),metalnessMapUv:He&&v(A.metalnessMap.channel),roughnessMapUv:Dt&&v(A.roughnessMap.channel),anisotropyMapUv:X&&v(A.anisotropyMap.channel),clearcoatMapUv:Te&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&v(A.sheenRoughnessMap.channel),specularMapUv:Se&&v(A.specularMap.channel),specularColorMapUv:ce&&v(A.specularColorMap.channel),specularIntensityMapUv:ze&&v(A.specularIntensityMap.channel),transmissionMapUv:D&&v(A.transmissionMap.channel),thicknessMapUv:ie&&v(A.thicknessMap.channel),alphaMapUv:me&&v(A.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||Mt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Xe||me),fog:!!G,useFog:A.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ye,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ke,decodeVideoTexture:Xe&&A.map.isVideoTexture===!0&&Ze.getTransfer(A.map.colorSpace)===at,decodeVideoTextureEmissive:xe&&A.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(A.emissiveMap.colorSpace)===at,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===At,flipSided:A.side===zt,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:be&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&A.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function d(A){let M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(let I in A.defines)M.push(I),M.push(A.defines[I]);return A.isRawShaderMaterial===!1&&(_(M,A),x(M,A),M.push(s.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function _(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function x(A,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),A.push(o.mask)}function b(A){let M=g[A.type],I;if(M){let O=ei[M];I=Md.clone(O.uniforms)}else I=A.uniforms;return I}function T(A,M){let I;for(let O=0,U=f.length;O<U;O++){let G=f[O];if(G.cacheKey===M){I=G,++I.usedTimes;break}}return I===void 0&&(I=new dx(s,M,A,r),f.push(I)),I}function w(A){if(--A.usedTimes===0){let M=f.indexOf(A);f[M]=f[f.length-1],f.pop(),A.destroy()}}function E(A){c.remove(A)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:f,dispose:R}}function gx(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function bx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function qd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,h,p,g,v,m){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:h,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[e]=d):(d.id=u.id,d.object=u,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function o(u,h,p,g,v,m){let d=a(u,h,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function c(u,h,p,g,v,m){let d=a(u,h,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function l(u,h){t.length>1&&t.sort(u||bx),n.length>1&&n.sort(h||qd),i.length>1&&i.sort(h||qd)}function f(){for(let u=e,h=s.length;u<h;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:f,sort:l}}function vx(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new jd,s.set(n,[a])):i>=r.length?(a=new jd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function xx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new de};break;case"SpotLight":t={position:new L,direction:new L,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function _x(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var yx=0;function Mx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wx(s){let e=new xx,t=_x(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new Ue,a=new Ue;function o(l){let f=0,u=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,_=0,x=0,b=0,T=0,w=0,E=0;l.sort(Mx);for(let A=0,M=l.length;A<M;A++){let I=l[A],O=I.color,U=I.intensity,G=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=O.r*U,u+=O.g*U,h+=O.b*U;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],U);E++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,z=t.get(I);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=I.shadow.matrix,_++}n.directional[p]=B,p++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(O).multiplyScalar(U),B.distance=G,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[v]=B;let K=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,K.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[v]=K.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=F,b++}v++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(O).multiplyScalar(U),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=B,m++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let K=I.shadow,z=t.get(I);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=I.shadow.matrix,x++}n.point[g]=B,g++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(U),B.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[d]=B,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==_||R.numPointShadows!==x||R.numSpotShadows!==b||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=_,R.numPointShadows=x,R.numSpotShadows=b,R.numSpotMaps=T,R.numLightProbes=E,n.version=yx++)}function c(l,f){let u=0,h=0,p=0,g=0,v=0,m=f.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let x=l[d];if(x.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(x.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Yd(s){let e=new wx(s),t=[],n=[];function i(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Sx(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Yd(s),e.set(i,[o])):r>=a.length?(o=new Yd(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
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
}`;function Ex(s,e,t){let n=new Gi,i=new We,r=new We,a=new Qe,o=new _o({depthPacking:hd}),c=new yo,l={},f=t.maxTextureSize,u={[Dn]:zt,[zt]:Dn,[At]:At},h=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Tx,fragmentShader:Ax}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let d=this.type;this.render=function(w,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let A=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(vi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=d!==Zn&&this.type===Zn,G=d===Zn&&this.type!==Zn;for(let F=0,B=w.length;F<B;F++){let K=w[F],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let Q=z.getFrameExtents();if(i.multiply(Q),r.copy(z.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/Q.x),i.x=r.x*Q.x,z.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/Q.y),i.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||U===!0||G===!0){let le=this.type!==Zn?{minFilter:Ot,magFilter:Ot}:{};z.map!==null&&z.map.dispose(),z.map=new tn(i.x,i.y,le),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let re=z.getViewportCount();for(let le=0;le<re;le++){let ye=z.getViewport(le);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),O.viewport(a),z.updateMatrices(K,le),n=z.getFrustum(),b(E,R,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===Zn&&_(z,R),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(A,M,I)};function _(w,E){let R=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new tn(i.x,i.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,R,h,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,R,p,v,null)}function x(w,E,R,A){let M=null,I=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let O=M.uuid,U=E.uuid,G=l[O];G===void 0&&(G={},l[O]=G);let F=G[U];F===void 0&&(F=M.clone(),G[U]=F,E.addEventListener("dispose",T)),M=F}if(M.visible=E.visible,M.wireframe=E.wireframe,A===Zn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=s.properties.get(M);O.light=R}return M}function b(w,E,R,A,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Zn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let U=e.update(w),G=w.material;if(Array.isArray(G)){let F=U.groups;for(let B=0,K=F.length;B<K;B++){let z=F[B],Q=G[z.materialIndex];if(Q&&Q.visible){let re=x(w,Q,A,M);w.onBeforeShadow(s,w,E,R,U,re,z),s.renderBufferDirect(R,null,U,re,w,z),w.onAfterShadow(s,w,E,R,U,re,z)}}}else if(G.visible){let F=x(w,G,A,M);w.onBeforeShadow(s,w,E,R,U,F,null),s.renderBufferDirect(R,null,U,F,w,null),w.onAfterShadow(s,w,E,R,U,F,null)}}let O=w.children;for(let U=0,G=O.length;U<G;U++)b(O[U],E,R,A,M)}function T(w){w.target.removeEventListener("dispose",T);for(let R in l){let A=l[R],M=w.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}var Rx={[Po]:Lo,[Do]:No,[Uo]:ko,[ls]:Fo,[Lo]:Po,[No]:Do,[ko]:Uo,[Fo]:ls};function Cx(s,e){function t(){let D=!1,ie=new Qe,ae=null,me=new Qe(0,0,0,0);return{setMask:function(ee){ae!==ee&&!D&&(s.colorMask(ee,ee,ee,ee),ae=ee)},setLocked:function(ee){D=ee},setClear:function(ee,$,be,ke,ht){ht===!0&&(ee*=ke,$*=ke,be*=ke),ie.set(ee,$,be,ke),me.equals(ie)===!1&&(s.clearColor(ee,$,be,ke),me.copy(ie))},reset:function(){D=!1,ae=null,me.set(-1,0,0,0)}}}function n(){let D=!1,ie=!1,ae=null,me=null,ee=null;return{setReversed:function($){if(ie!==$){let be=e.get("EXT_clip_control");$?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ie=$;let ke=ee;ee=null,this.setClear(ke)}},getReversed:function(){return ie},setTest:function($){$?J(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function($){ae!==$&&!D&&(s.depthMask($),ae=$)},setFunc:function($){if(ie&&($=Rx[$]),me!==$){switch($){case Po:s.depthFunc(s.NEVER);break;case Lo:s.depthFunc(s.ALWAYS);break;case Do:s.depthFunc(s.LESS);break;case ls:s.depthFunc(s.LEQUAL);break;case Uo:s.depthFunc(s.EQUAL);break;case Fo:s.depthFunc(s.GEQUAL);break;case No:s.depthFunc(s.GREATER);break;case ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=$}},setLocked:function($){D=$},setClear:function($){ee!==$&&(ie&&($=1-$),s.clearDepth($),ee=$)},reset:function(){D=!1,ae=null,me=null,ee=null,ie=!1}}}function i(){let D=!1,ie=null,ae=null,me=null,ee=null,$=null,be=null,ke=null,ht=null;return{setTest:function(st){D||(st?J(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(st){ie!==st&&!D&&(s.stencilMask(st),ie=st)},setFunc:function(st,si,Gn){(ae!==st||me!==si||ee!==Gn)&&(s.stencilFunc(st,si,Gn),ae=st,me=si,ee=Gn)},setOp:function(st,si,Gn){($!==st||be!==si||ke!==Gn)&&(s.stencilOp(st,si,Gn),$=st,be=si,ke=Gn)},setLocked:function(st){D=st},setClear:function(st){ht!==st&&(s.clearStencil(st),ht=st)},reset:function(){D=!1,ie=null,ae=null,me=null,ee=null,$=null,be=null,ke=null,ht=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,f={},u={},h=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,x=null,b=null,T=null,w=null,E=new de(0,0,0),R=0,A=!1,M=null,I=null,O=null,U=null,G=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=K>=2);let Q=null,re={},le=s.getParameter(s.SCISSOR_BOX),ye=s.getParameter(s.VIEWPORT),Re=new Qe().fromArray(le),$e=new Qe().fromArray(ye);function Ve(D,ie,ae,me){let ee=new Uint8Array(4),$=s.createTexture();s.bindTexture(D,$),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let be=0;be<ae;be++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,ee):s.texImage2D(ie+be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ee);return $}let q={};q[s.TEXTURE_2D]=Ve(s.TEXTURE_2D,s.TEXTURE_2D,1),q[s.TEXTURE_CUBE_MAP]=Ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[s.TEXTURE_2D_ARRAY]=Ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),q[s.TEXTURE_3D]=Ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(ls),Le(!1),ve(Xl),J(s.CULL_FACE),dt(vi);function J(D){f[D]!==!0&&(s.enable(D),f[D]=!0)}function pe(D){f[D]!==!1&&(s.disable(D),f[D]=!1)}function Ie(D,ie){return u[D]!==ie?(s.bindFramebuffer(D,ie),u[D]=ie,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ie),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function Me(D,ie){let ae=p,me=!1;if(D){ae=h.get(ie),ae===void 0&&(ae=[],h.set(ie,ae));let ee=D.textures;if(ae.length!==ee.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let $=0,be=ee.length;$<be;$++)ae[$]=s.COLOR_ATTACHMENT0+$;ae.length=ee.length,me=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,me=!0);me&&s.drawBuffers(ae)}function Xe(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let Rt={[zi]:s.FUNC_ADD,[Df]:s.FUNC_SUBTRACT,[Uf]:s.FUNC_REVERSE_SUBTRACT};Rt[Ff]=s.MIN,Rt[Nf]=s.MAX;let P={[kf]:s.ZERO,[Of]:s.ONE,[Bf]:s.SRC_COLOR,[lo]:s.SRC_ALPHA,[Xf]:s.SRC_ALPHA_SATURATE,[Vf]:s.DST_COLOR,[Hf]:s.DST_ALPHA,[zf]:s.ONE_MINUS_SRC_COLOR,[ho]:s.ONE_MINUS_SRC_ALPHA,[Wf]:s.ONE_MINUS_DST_COLOR,[Gf]:s.ONE_MINUS_DST_ALPHA,[qf]:s.CONSTANT_COLOR,[jf]:s.ONE_MINUS_CONSTANT_COLOR,[Yf]:s.CONSTANT_ALPHA,[Kf]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(D,ie,ae,me,ee,$,be,ke,ht,st){if(D===vi){v===!0&&(pe(s.BLEND),v=!1);return}if(v===!1&&(J(s.BLEND),v=!0),D!==Lf){if(D!==m||st!==A){if((d!==zi||b!==zi)&&(s.blendEquation(s.FUNC_ADD),d=zi,b=zi),st)switch(D){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fr:s.blendFunc(s.ONE,s.ONE);break;case jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,x=null,T=null,w=null,E.set(0,0,0),R=0,m=D,A=st}return}ee=ee||ie,$=$||ae,be=be||me,(ie!==d||ee!==b)&&(s.blendEquationSeparate(Rt[ie],Rt[ee]),d=ie,b=ee),(ae!==_||me!==x||$!==T||be!==w)&&(s.blendFuncSeparate(P[ae],P[me],P[$],P[be]),_=ae,x=me,T=$,w=be),(ke.equals(E)===!1||ht!==R)&&(s.blendColor(ke.r,ke.g,ke.b,ht),E.copy(ke),R=ht),m=D,A=!1}function Oe(D,ie){D.side===At?pe(s.CULL_FACE):J(s.CULL_FACE);let ae=D.side===zt;ie&&(ae=!ae),Le(ae),D.blending===cs&&D.transparent===!1?dt(vi):dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let me=D.stencilWrite;o.setTest(me),me&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),xe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Le(D){M!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),M=D)}function ve(D){D!==If?(J(s.CULL_FACE),D!==I&&(D===Xl?s.cullFace(s.BACK):D===Pf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),I=D}function pt(D){D!==O&&(B&&s.lineWidth(D),O=D)}function xe(D,ie,ae){D?(J(s.POLYGON_OFFSET_FILL),(U!==ie||G!==ae)&&(s.polygonOffset(ie,ae),U=ie,G=ae)):pe(s.POLYGON_OFFSET_FILL)}function He(D){D?J(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function Dt(D){D===void 0&&(D=s.TEXTURE0+F-1),Q!==D&&(s.activeTexture(D),Q=D)}function Mt(D,ie,ae){ae===void 0&&(Q===null?ae=s.TEXTURE0+F-1:ae=Q);let me=re[ae];me===void 0&&(me={type:void 0,texture:void 0},re[ae]=me),(me.type!==D||me.texture!==ie)&&(Q!==ae&&(s.activeTexture(ae),Q=ae),s.bindTexture(D,ie||q[D]),me.type=D,me.texture=ie)}function C(){let D=re[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(D){Re.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Re.copy(D))}function Pe(D){$e.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),$e.copy(D))}function Se(D,ie){let ae=l.get(ie);ae===void 0&&(ae=new WeakMap,l.set(ie,ae));let me=ae.get(D);me===void 0&&(me=s.getUniformBlockIndex(ie,D.name),ae.set(D,me))}function ce(D,ie){let me=l.get(ie).get(D);c.get(ie)!==me&&(s.uniformBlockBinding(ie,me,D.__bindingPointIndex),c.set(ie,me))}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},Q=null,re={},u={},h=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,x=null,b=null,T=null,w=null,E=new de(0,0,0),R=0,A=!1,M=null,I=null,O=null,U=null,G=null,Re.set(0,0,s.canvas.width,s.canvas.height),$e.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:pe,bindFramebuffer:Ie,drawBuffers:Me,useProgram:Xe,setBlending:dt,setMaterial:Oe,setFlipSided:Le,setCullFace:ve,setLineWidth:pt,setPolygonOffset:xe,setScissorTest:He,activeTexture:Dt,bindTexture:Mt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:H,texImage2D:we,texImage3D:ne,updateUBOMapping:Se,uniformBlockBinding:ce,texStorage2D:se,texStorage3D:_e,texSubImage2D:j,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:Te,scissor:ue,viewport:Pe,reset:ze}}function Ix(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,f=new WeakMap,u,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return p?new OffscreenCanvas(C,y):er("canvas")}function v(C,y,H){let j=1,Z=Mt(C);if((Z.width>H||Z.height>H)&&(j=H/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let X=Math.floor(j*Z.width),Te=Math.floor(j*Z.height);u===void 0&&(u=g(X,Te));let se=y?g(X,Te):u;return se.width=X,se.height=Te,se.getContext("2d").drawImage(C,0,0,X,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+Te+")."),se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){s.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,y,H,j,Z=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=y;if(y===s.RED&&(H===s.FLOAT&&(X=s.R32F),H===s.HALF_FLOAT&&(X=s.R16F),H===s.UNSIGNED_BYTE&&(X=s.R8)),y===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.R8UI),H===s.UNSIGNED_SHORT&&(X=s.R16UI),H===s.UNSIGNED_INT&&(X=s.R32UI),H===s.BYTE&&(X=s.R8I),H===s.SHORT&&(X=s.R16I),H===s.INT&&(X=s.R32I)),y===s.RG&&(H===s.FLOAT&&(X=s.RG32F),H===s.HALF_FLOAT&&(X=s.RG16F),H===s.UNSIGNED_BYTE&&(X=s.RG8)),y===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.RG8UI),H===s.UNSIGNED_SHORT&&(X=s.RG16UI),H===s.UNSIGNED_INT&&(X=s.RG32UI),H===s.BYTE&&(X=s.RG8I),H===s.SHORT&&(X=s.RG16I),H===s.INT&&(X=s.RG32I)),y===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.RGB8UI),H===s.UNSIGNED_SHORT&&(X=s.RGB16UI),H===s.UNSIGNED_INT&&(X=s.RGB32UI),H===s.BYTE&&(X=s.RGB8I),H===s.SHORT&&(X=s.RGB16I),H===s.INT&&(X=s.RGB32I)),y===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),H===s.UNSIGNED_INT&&(X=s.RGBA32UI),H===s.BYTE&&(X=s.RGBA8I),H===s.SHORT&&(X=s.RGBA16I),H===s.INT&&(X=s.RGBA32I)),y===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),y===s.RGBA){let Te=Z?zr:Ze.getTransfer(j);H===s.FLOAT&&(X=s.RGBA32F),H===s.HALF_FLOAT&&(X=s.RGBA16F),H===s.UNSIGNED_BYTE&&(X=Te===at?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function b(C,y){let H;return C?y===null||y===Qn||y===mr?H=s.DEPTH24_STENCIL8:y===wn?H=s.DEPTH32F_STENCIL8:y===pr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Qn||y===mr?H=s.DEPTH_COMPONENT24:y===wn?H=s.DEPTH_COMPONENT32F:y===pr&&(H=s.DEPTH_COMPONENT16),H}function T(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==Jt?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function w(C){let y=C.target;y.removeEventListener("dispose",w),R(y),y.isVideoTexture&&f.delete(y)}function E(C){let y=C.target;y.removeEventListener("dispose",E),M(y)}function R(C){let y=n.get(C);if(y.__webglInit===void 0)return;let H=C.source,j=h.get(H);if(j){let Z=j[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(C),Object.keys(j).length===0&&h.delete(H)}n.remove(C)}function A(C){let y=n.get(C);s.deleteTexture(y.__webglTexture);let H=C.source,j=h.get(H);delete j[y.__cacheKey],a.memory.textures--}function M(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let Z=0;Z<y.__webglFramebuffer[j].length;Z++)s.deleteFramebuffer(y.__webglFramebuffer[j][Z]);else s.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)s.deleteFramebuffer(y.__webglFramebuffer[j]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=C.textures;for(let j=0,Z=H.length;j<Z;j++){let X=n.get(H[j]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(C)}let I=0;function O(){I=0}function U(){let C=I;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),I+=1,C}function G(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function F(C,y){let H=n.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,C,y);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+y)}function B(C,y){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){q(H,C,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+y)}function K(C,y){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){q(H,C,y);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+y)}function z(C,y){let H=n.get(C);if(C.version>0&&H.__version!==C.version){J(H,C,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+y)}let Q={[Xn]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[Zs]:s.MIRRORED_REPEAT},re={[Ot]:s.NEAREST,[zo]:s.NEAREST_MIPMAP_NEAREST,[ws]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[dr]:s.LINEAR_MIPMAP_NEAREST,[Nn]:s.LINEAR_MIPMAP_LINEAR},le={[fd]:s.NEVER,[vd]:s.ALWAYS,[dd]:s.LESS,[oh]:s.LEQUAL,[pd]:s.EQUAL,[bd]:s.GEQUAL,[md]:s.GREATER,[gd]:s.NOTEQUAL};function ye(C,y){if(y.type===wn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Jt||y.magFilter===dr||y.magFilter===ws||y.magFilter===Nn||y.minFilter===Jt||y.minFilter===dr||y.minFilter===ws||y.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Q[y.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Q[y.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Q[y.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,re[y.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,re[y.minFilter]),y.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,le[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ot||y.minFilter!==ws&&y.minFilter!==Nn||y.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Re(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",w));let j=y.source,Z=h.get(j);Z===void 0&&(Z={},h.set(j,Z));let X=G(y);if(X!==C.__cacheKey){Z[X]===void 0&&(Z[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Z[X].usedTimes++;let Te=Z[C.__cacheKey];Te!==void 0&&(Z[C.__cacheKey].usedTimes--,Te.usedTimes===0&&A(y)),C.__cacheKey=X,C.__webglTexture=Z[X].texture}return H}function $e(C,y,H){return Math.floor(Math.floor(C/H)/y)}function Ve(C,y,H,j){let X=C.updateRanges;if(X.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,H,j,y.data);else{X.sort((ne,ue)=>ne.start-ue.start);let Te=0;for(let ne=1;ne<X.length;ne++){let ue=X[Te],Pe=X[ne],Se=ue.start+ue.count,ce=$e(Pe.start,y.width,4),ze=$e(ue.start,y.width,4);Pe.start<=Se+1&&ce===ze&&$e(Pe.start+Pe.count-1,y.width,4)===ce?ue.count=Math.max(ue.count,Pe.start+Pe.count-ue.start):(++Te,X[Te]=Pe)}X.length=Te+1;let se=s.getParameter(s.UNPACK_ROW_LENGTH),_e=s.getParameter(s.UNPACK_SKIP_PIXELS),we=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let ne=0,ue=X.length;ne<ue;ne++){let Pe=X[ne],Se=Math.floor(Pe.start/4),ce=Math.ceil(Pe.count/4),ze=Se%y.width,D=Math.floor(Se/y.width),ie=ce,ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,ze,D,ie,ae,H,j,y.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),s.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function q(C,y,H){let j=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=s.TEXTURE_3D);let Z=Re(C,y),X=y.source;t.bindTexture(j,C.__webglTexture,s.TEXTURE0+H);let Te=n.get(X);if(X.version!==Te.__version||Z===!0){t.activeTexture(s.TEXTURE0+H);let se=Ze.getPrimaries(Ze.workingColorSpace),_e=y.colorSpace===_i?null:Ze.getPrimaries(y.colorSpace),we=y.colorSpace===_i||se===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ne=v(y.image,!1,i.maxTextureSize);ne=Dt(y,ne);let ue=r.convert(y.format,y.colorSpace),Pe=r.convert(y.type),Se=x(y.internalFormat,ue,Pe,y.colorSpace,y.isVideoTexture);ye(j,y);let ce,ze=y.mipmaps,D=y.isVideoTexture!==!0,ie=Te.__version===void 0||Z===!0,ae=X.dataReady,me=T(y,ne);if(y.isDepthTexture)Se=b(y.format===gr,y.type),ie&&(D?t.texStorage2D(s.TEXTURE_2D,1,Se,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Se,ne.width,ne.height,0,ue,Pe,null));else if(y.isDataTexture)if(ze.length>0){D&&ie&&t.texStorage2D(s.TEXTURE_2D,me,Se,ze[0].width,ze[0].height);for(let ee=0,$=ze.length;ee<$;ee++)ce=ze[ee],D?ae&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,ce.width,ce.height,ue,Pe,ce.data):t.texImage2D(s.TEXTURE_2D,ee,Se,ce.width,ce.height,0,ue,Pe,ce.data);y.generateMipmaps=!1}else D?(ie&&t.texStorage2D(s.TEXTURE_2D,me,Se,ne.width,ne.height),ae&&Ve(y,ne,ue,Pe)):t.texImage2D(s.TEXTURE_2D,0,Se,ne.width,ne.height,0,ue,Pe,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,Se,ze[0].width,ze[0].height,ne.depth);for(let ee=0,$=ze.length;ee<$;ee++)if(ce=ze[ee],y.format!==mn)if(ue!==null)if(D){if(ae)if(y.layerUpdates.size>0){let be=mh(ce.width,ce.height,y.format,y.type);for(let ke of y.layerUpdates){let ht=ce.data.subarray(ke*be/ce.data.BYTES_PER_ELEMENT,(ke+1)*be/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,ke,ce.width,ce.height,1,ue,ht)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ne.depth,ue,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ee,Se,ce.width,ce.height,ne.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ne.depth,ue,Pe,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ee,Se,ce.width,ce.height,ne.depth,0,ue,Pe,ce.data)}else{D&&ie&&t.texStorage2D(s.TEXTURE_2D,me,Se,ze[0].width,ze[0].height);for(let ee=0,$=ze.length;ee<$;ee++)ce=ze[ee],y.format!==mn?ue!==null?D?ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,ee,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,ee,Se,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ae&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,ce.width,ce.height,ue,Pe,ce.data):t.texImage2D(s.TEXTURE_2D,ee,Se,ce.width,ce.height,0,ue,Pe,ce.data)}else if(y.isDataArrayTexture)if(D){if(ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,me,Se,ne.width,ne.height,ne.depth),ae)if(y.layerUpdates.size>0){let ee=mh(ne.width,ne.height,y.format,y.type);for(let $ of y.layerUpdates){let be=ne.data.subarray($*ee/ne.data.BYTES_PER_ELEMENT,($+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,ne.width,ne.height,1,ue,Pe,be)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ue,Pe,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,ne.width,ne.height,ne.depth,0,ue,Pe,ne.data);else if(y.isData3DTexture)D?(ie&&t.texStorage3D(s.TEXTURE_3D,me,Se,ne.width,ne.height,ne.depth),ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ue,Pe,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Se,ne.width,ne.height,ne.depth,0,ue,Pe,ne.data);else if(y.isFramebufferTexture){if(ie)if(D)t.texStorage2D(s.TEXTURE_2D,me,Se,ne.width,ne.height);else{let ee=ne.width,$=ne.height;for(let be=0;be<me;be++)t.texImage2D(s.TEXTURE_2D,be,Se,ee,$,0,ue,Pe,null),ee>>=1,$>>=1}}else if(ze.length>0){if(D&&ie){let ee=Mt(ze[0]);t.texStorage2D(s.TEXTURE_2D,me,Se,ee.width,ee.height)}for(let ee=0,$=ze.length;ee<$;ee++)ce=ze[ee],D?ae&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,ue,Pe,ce):t.texImage2D(s.TEXTURE_2D,ee,Se,ue,Pe,ce);y.generateMipmaps=!1}else if(D){if(ie){let ee=Mt(ne);t.texStorage2D(s.TEXTURE_2D,me,Se,ee.width,ee.height)}ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Pe,ne)}else t.texImage2D(s.TEXTURE_2D,0,Se,ue,Pe,ne);m(y)&&d(j),Te.__version=X.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function J(C,y,H){if(y.image.length!==6)return;let j=Re(C,y),Z=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let X=n.get(Z);if(Z.version!==X.__version||j===!0){t.activeTexture(s.TEXTURE0+H);let Te=Ze.getPrimaries(Ze.workingColorSpace),se=y.colorSpace===_i?null:Ze.getPrimaries(y.colorSpace),_e=y.colorSpace===_i||Te===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let we=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let $=0;$<6;$++)!we&&!ne?ue[$]=v(y.image[$],!0,i.maxCubemapSize):ue[$]=ne?y.image[$].image:y.image[$],ue[$]=Dt(y,ue[$]);let Pe=ue[0],Se=r.convert(y.format,y.colorSpace),ce=r.convert(y.type),ze=x(y.internalFormat,Se,ce,y.colorSpace),D=y.isVideoTexture!==!0,ie=X.__version===void 0||j===!0,ae=Z.dataReady,me=T(y,Pe);ye(s.TEXTURE_CUBE_MAP,y);let ee;if(we){D&&ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,me,ze,Pe.width,Pe.height);for(let $=0;$<6;$++){ee=ue[$].mipmaps;for(let be=0;be<ee.length;be++){let ke=ee[be];y.format!==mn?Se!==null?D?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,0,0,ke.width,ke.height,Se,ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,ze,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,0,0,ke.width,ke.height,Se,ce,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,be,ze,ke.width,ke.height,0,Se,ce,ke.data)}}}else{if(ee=y.mipmaps,D&&ie){ee.length>0&&me++;let $=Mt(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,me,ze,$.width,$.height)}for(let $=0;$<6;$++)if(ne){D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ue[$].width,ue[$].height,Se,ce,ue[$].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,ue[$].width,ue[$].height,0,Se,ce,ue[$].data);for(let be=0;be<ee.length;be++){let ht=ee[be].image[$].image;D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,0,0,ht.width,ht.height,Se,ce,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,ze,ht.width,ht.height,0,Se,ce,ht.data)}}else{D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Se,ce,ue[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,Se,ce,ue[$]);for(let be=0;be<ee.length;be++){let ke=ee[be];D?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,0,0,Se,ce,ke.image[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,be+1,ze,Se,ce,ke.image[$])}}}m(y)&&d(s.TEXTURE_CUBE_MAP),X.__version=Z.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function pe(C,y,H,j,Z,X){let Te=r.convert(H.format,H.colorSpace),se=r.convert(H.type),_e=x(H.internalFormat,Te,se,H.colorSpace),we=n.get(y),ne=n.get(H);if(ne.__renderTarget=y,!we.__hasExternalTextures){let ue=Math.max(1,y.width>>X),Pe=Math.max(1,y.height>>X);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,X,_e,ue,Pe,y.depth,0,Te,se,null):t.texImage2D(Z,X,_e,ue,Pe,0,Te,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),xe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,ne.__webglTexture,0,pt(y)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,ne.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(C,y,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),y.depthBuffer){let j=y.depthTexture,Z=j&&j.isDepthTexture?j.type:null,X=b(y.stencilBuffer,Z),Te=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=pt(y);xe(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,X,y.width,y.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,X,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,X,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,C)}else{let j=y.textures;for(let Z=0;Z<j.length;Z++){let X=j[Z],Te=r.convert(X.format,X.colorSpace),se=r.convert(X.type),_e=x(X.internalFormat,Te,se,X.colorSpace),we=pt(y);H&&xe(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,_e,y.width,y.height):xe(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,_e,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,_e,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),F(y.depthTexture,0);let Z=j.__webglTexture,X=pt(y);if(y.depthTexture.format===Qs)xe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(y.depthTexture.format===gr)xe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Xe(C){let y=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=j}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let j=C.texture.mipmaps;j&&j.length>0?Me(y.__webglFramebuffer[0],C):Me(y.__webglFramebuffer,C)}else if(H){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=s.createRenderbuffer(),Ie(y.__webglDepthbuffer[j],C,!1);else{let Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,X)}}else{let j=C.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ie(y.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,X)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(C,y,H){let j=n.get(C);y!==void 0&&pe(j.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Xe(C)}function P(C){let y=C.texture,H=n.get(C),j=n.get(y);C.addEventListener("dispose",E);let Z=C.textures,X=C.isWebGLCubeRenderTarget===!0,Te=Z.length>1;if(Te||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=y.version,a.memory.textures++),X){H.__webglFramebuffer=[];for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[se]=[];for(let _e=0;_e<y.mipmaps.length;_e++)H.__webglFramebuffer[se][_e]=s.createFramebuffer()}else H.__webglFramebuffer[se]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let se=0;se<y.mipmaps.length;se++)H.__webglFramebuffer[se]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Te)for(let se=0,_e=Z.length;se<_e;se++){let we=n.get(Z[se]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let se=0;se<Z.length;se++){let _e=Z[se];H.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[se]);let we=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),ue=x(_e.internalFormat,we,ne,_e.colorSpace,C.isXRRenderTarget===!0),Pe=pt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ue,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,H.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),ye(s.TEXTURE_CUBE_MAP,y);for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)pe(H.__webglFramebuffer[se][_e],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,_e);else pe(H.__webglFramebuffer[se],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(y)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let se=0,_e=Z.length;se<_e;se++){let we=Z[se],ne=n.get(we),ue=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),ye(ue,we),pe(H.__webglFramebuffer,C,we,s.COLOR_ATTACHMENT0+se,ue,0),m(we)&&d(ue)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,j.__webglTexture),ye(se,y),y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)pe(H.__webglFramebuffer[_e],C,y,s.COLOR_ATTACHMENT0,se,_e);else pe(H.__webglFramebuffer,C,y,s.COLOR_ATTACHMENT0,se,0);m(y)&&d(se),t.unbindTexture()}C.depthBuffer&&Xe(C)}function dt(C){let y=C.textures;for(let H=0,j=y.length;H<j;H++){let Z=y[H];if(m(Z)){let X=_(C),Te=n.get(Z).__webglTexture;t.bindTexture(X,Te),d(X),t.unbindTexture()}}}let Oe=[],Le=[];function ve(C){if(C.samples>0){if(xe(C)===!1){let y=C.textures,H=C.width,j=C.height,Z=s.COLOR_BUFFER_BIT,X=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(C),se=y.length>1;if(se)for(let we=0;we<y.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let _e=C.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<y.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let ne=n.get(y[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ne,0)}s.blitFramebuffer(0,0,H,j,0,0,H,j,Z,s.NEAREST),c===!0&&(Oe.length=0,Le.length=0,Oe.push(s.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Oe.push(X),Le.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Le)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<y.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let ne=n.get(y[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function pt(C){return Math.min(i.maxSamples,C.samples)}function xe(C){let y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function He(C){let y=a.render.frame;f.get(C)!==y&&(f.set(C,y),C.update())}function Dt(C,y){let H=C.colorSpace,j=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Bt&&H!==_i&&(Ze.getTransfer(H)===at?(j!==mn||Z!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=z,this.rebindTextures=Rt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe}function Px(s,e){function t(n,i=_i){let r,a=Ze.getTransfer(i);if(n===pn)return s.UNSIGNED_BYTE;if(n===Go)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return s.BYTE;if(n===Zl)return s.SHORT;if(n===pr)return s.UNSIGNED_SHORT;if(n===Ho)return s.INT;if(n===Qn)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===Xi)return s.HALF_FLOAT;if(n===th)return s.ALPHA;if(n===nh)return s.RGB;if(n===mn)return s.RGBA;if(n===Qs)return s.DEPTH_COMPONENT;if(n===gr)return s.DEPTH_STENCIL;if(n===Wo)return s.RED;if(n===Xo)return s.RED_INTEGER;if(n===ih)return s.RG;if(n===qo)return s.RG_INTEGER;if(n===jo)return s.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Ko||n===$o||n===Jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Qo||n===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Qo)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===xc||n===_c||n===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:Lx,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends qn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Rh,d={},_=t.getContextAttributes(),x=null,b=null,T=[],w=[],E=new We,R=null,A=new _t;A.viewport=new Qe;let M=new _t;M.viewport=new Qe;let I=[A,M],O=new Eo,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=T[q];return J===void 0&&(J=new sr,T[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=T[q];return J===void 0&&(J=new sr,T[q]=J),J.getGripSpace()},this.getHand=function(q){let J=T[q];return J===void 0&&(J=new sr,T[q]=J),J.getHandSpace()};function F(q){let J=w.indexOf(q.inputSource);if(J===-1)return;let pe=T[J];pe!==void 0&&(pe.update(q.inputSource,q.frame,l||a),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",K);for(let q=0;q<T.length;q++){let J=w[q];J!==null&&(w[q]=null,T[q].disconnect(J))}U=null,G=null,m.reset();for(let q in d)delete d[q];e.setRenderTarget(x),p=null,h=null,u=null,i=null,b=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",B),i.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ie=null,Me=null;_.depth&&(Me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?gr:Qs,Ie=_.stencil?mr:Qn);let Xe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Xe),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new tn(h.textureWidth,h.textureHeight,{format:mn,type:pn,depthTexture:new vs(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new tn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ve.setContext(i),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(q){for(let J=0;J<q.removed.length;J++){let pe=q.removed[J],Ie=w.indexOf(pe);Ie>=0&&(w[Ie]=null,T[Ie].disconnect(pe))}for(let J=0;J<q.added.length;J++){let pe=q.added[J],Ie=w.indexOf(pe);if(Ie===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=w.length){w.push(pe),Ie=Xe;break}else if(w[Xe]===null){w[Xe]=pe,Ie=Xe;break}if(Ie===-1)break}let Me=T[Ie];Me&&Me.connect(pe)}}let z=new L,Q=new L;function re(q,J,pe){z.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(pe.matrixWorld);let Ie=z.distanceTo(Q),Me=J.projectionMatrix.elements,Xe=pe.projectionMatrix.elements,Rt=Me[14]/(Me[10]-1),P=Me[14]/(Me[10]+1),dt=(Me[9]+1)/Me[5],Oe=(Me[9]-1)/Me[5],Le=(Me[8]-1)/Me[0],ve=(Xe[8]+1)/Xe[0],pt=Rt*Le,xe=Rt*ve,He=Ie/(-Le+ve),Dt=He*-Le;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Dt),q.translateZ(He),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Me[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Mt=Rt+He,C=P+He,y=pt-Dt,H=xe+(Ie-Dt),j=dt*P/C*Mt,Z=Oe*P/C*Mt;q.projectionMatrix.makePerspective(y,H,j,Z,Mt,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function le(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let J=q.near,pe=q.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),O.near=M.near=A.near=J,O.far=M.far=A.far=pe,(U!==O.near||G!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,G=O.far),O.layers.mask=q.layers.mask|6,A.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let Ie=q.parent,Me=O.cameras;le(O,Ie);for(let Xe=0;Xe<Me.length;Xe++)le(Me[Xe],Ie);Me.length===2?re(O,A,M):O.projectionMatrix.copy(A.projectionMatrix),ye(q,O,Ie)};function ye(q,J,pe){pe===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=fs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(q){return d[q]};let Re=null;function $e(q,J){if(f=J.getViewerPose(l||a),g=J,f!==null){let pe=f.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ie=!1;pe.length!==O.cameras.length&&(O.cameras.length=0,Ie=!0);for(let P=0;P<pe.length;P++){let dt=pe[P],Oe=null;if(p!==null)Oe=p.getViewport(dt);else{let ve=u.getViewSubImage(h,dt);Oe=ve.viewport,P===0&&(e.setRenderTargetTextures(b,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(b))}let Le=I[P];Le===void 0&&(Le=new _t,Le.layers.enable(P),Le.viewport=new Qe,I[P]=Le),Le.matrix.fromArray(dt.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(dt.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),P===0&&(O.matrix.copy(Le.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ie===!0&&O.cameras.push(Le)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let P=u.getDepthInformation(pe[0]);P&&P.isValid&&P.texture&&m.init(P,i.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<pe.length;P++){let dt=pe[P].camera;if(dt){let Oe=d[dt];Oe||(Oe=new ea,d[dt]=Oe);let Le=u.getCameraImage(dt);Oe.sourceTexture=Le}}}}for(let pe=0;pe<T.length;pe++){let Ie=w[pe],Me=T[pe];Ie!==null&&Me!==void 0&&Me.update(Ie,J,l||a)}Re&&Re(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Ve=new Kd;Ve.setAnimationLoop($e),this.setAnimationLoop=function(q){Re=q},this.dispose=function(){}}},As=new Un,Ux=new Ue;function Fx(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,uh(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,_,x,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,_,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===zt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===zt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),x=_.envMap,b=_.envMapRotation;x&&(m.envMap.value=x,As.copy(b),As.x*=-1,As.y*=-1,As.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),m.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(As)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===zt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nx(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let b=x.program;n.uniformBlockBinding(_,b)}function l(_,x){let b=i[_.id];b===void 0&&(g(_),b=f(_),i[_.id]=b,_.addEventListener("dispose",m));let T=x.program;n.updateUBOMapping(_,T);let w=e.render.frame;r[_.id]!==w&&(h(_),r[_.id]=w)}function f(_){let x=u();_.__bindingPointIndex=x;let b=s.createBuffer(),T=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let x=i[_.id],b=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,E=b.length;w<E;w++){let R=Array.isArray(b[w])?b[w]:[b[w]];for(let A=0,M=R.length;A<M;A++){let I=R[A];if(p(I,w,A,T)===!0){let O=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],G=0;for(let F=0;F<U.length;F++){let B=U[F],K=v(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,O+G,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,x,b,T){let w=_.value,E=x+"_"+b;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{let R=T[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(_){let x=_.uniforms,b=0,T=16;for(let E=0,R=x.length;E<R;E++){let A=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,I=A.length;M<I;M++){let O=A[M],U=Array.isArray(O.value)?O.value:[O.value];for(let G=0,F=U.length;G<F;G++){let B=U[G],K=v(B),z=b%T,Q=z%K.boundary,re=z+Q;b+=Q,re!==0&&T-re<K.storage&&(b+=T-re),O.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=K.storage}}}let w=b%T;return w>0&&(b+=T-w),_.__size=b,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function d(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:c,update:l,dispose:d}}var Ec=class{constructor(e={}){let{canvas:t=xd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1;this._outputColorSpace=wt;let w=0,E=0,R=null,A=-1,M=null,I=new Qe,O=new Qe,U=null,G=new de(0),F=0,B=t.width,K=t.height,z=1,Q=null,re=null,le=new Qe(0,0,B,K),ye=new Qe(0,0,B,K),Re=!1,$e=new Gi,Ve=!1,q=!1,J=new Ue,pe=new L,Ie=new Qe,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Rt(){return R===null?z:1}let P=n;function dt(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ee,!1),P===null){let N="webgl2";if(P=dt(N,S),P===null)throw dt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Oe,Le,ve,pt,xe,He,Dt,Mt,C,y,H,j,Z,X,Te,se,_e,we,ne,ue,Pe,Se,ce,ze;function D(){Oe=new ev(P),Oe.init(),Se=new Px(P,Oe),Le=new jb(P,Oe,e,Se),ve=new Cx(P,Oe),Le.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),pt=new iv(P),xe=new gx,He=new Ix(P,Oe,ve,xe,Le,Se,pt),Dt=new Kb(b),Mt=new Qb(b),C=new lg(P),ce=new Xb(P,C),y=new tv(P,C,pt,ce),H=new rv(P,y,C,pt),ne=new sv(P,Le,He),se=new Yb(xe),j=new mx(b,Dt,Mt,Oe,Le,ce,se),Z=new Fx(b,xe),X=new vx,Te=new Sx(Oe),we=new Wb(b,Dt,Mt,ve,H,p,c),_e=new Ex(b,H,Le),ze=new Nx(P,pt,Le,ve),ue=new qb(P,Oe,pt),Pe=new nv(P,Oe,pt),pt.programs=j.programs,b.capabilities=Le,b.extensions=Oe,b.properties=xe,b.renderLists=X,b.shadowMap=_e,b.state=ve,b.info=pt}D();let ie=new Ch(b,P);this.xr=ie,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(S){S!==void 0&&(z=S,this.setSize(B,K,!1))},this.getSize=function(S){return S.set(B,K)},this.setSize=function(S,N,V=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,K=N,t.width=Math.floor(S*z),t.height=Math.floor(N*z),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(B*z,K*z).floor()},this.setDrawingBufferSize=function(S,N,V){B=S,K=N,z=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(le)},this.setViewport=function(S,N,V,W){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,N,V,W),ve.viewport(I.copy(le).multiplyScalar(z).round())},this.getScissor=function(S){return S.copy(ye)},this.setScissor=function(S,N,V,W){S.isVector4?ye.set(S.x,S.y,S.z,S.w):ye.set(S,N,V,W),ve.scissor(O.copy(ye).multiplyScalar(z).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(S){ve.setScissorTest(Re=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){re=S},this.getClearColor=function(S){return S.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,V=!0){let W=0;if(S){let k=!1;if(R!==null){let te=R.texture.format;k=te===jo||te===qo||te===Xo}if(k){let te=R.texture.type,he=te===pn||te===Qn||te===pr||te===mr||te===Go||te===Vo,ge=we.getClearColor(),fe=we.getClearAlpha(),Ce=ge.r,De=ge.g,Ae=ge.b;he?(g[0]=Ce,g[1]=De,g[2]=Ae,g[3]=fe,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Ce,v[1]=De,v[2]=Ae,v[3]=fe,P.clearBufferiv(P.COLOR,0,v))}else W|=P.COLOR_BUFFER_BIT}N&&(W|=P.DEPTH_BUFFER_BIT),V&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),we.dispose(),X.dispose(),Te.dispose(),xe.dispose(),Dt.dispose(),Mt.dispose(),H.dispose(),ce.dispose(),ze.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Gn),ie.removeEventListener("sessionend",Ou),Zi.stop()};function ae(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=pt.autoReset,N=_e.enabled,V=_e.autoUpdate,W=_e.needsUpdate,k=_e.type;D(),pt.autoReset=S,_e.enabled=N,_e.autoUpdate=V,_e.needsUpdate=W,_e.type=k}function ee(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $(S){let N=S.target;N.removeEventListener("dispose",$),be(N)}function be(S){ke(S),xe.remove(S)}function ke(S){let N=xe.get(S).programs;N!==void 0&&(N.forEach(function(V){j.releaseProgram(V)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,W,k,te){N===null&&(N=Me);let he=k.isMesh&&k.matrixWorld.determinant()<0,ge=em(S,N,V,W,k);ve.setMaterial(W,he);let fe=V.index,Ce=1;if(W.wireframe===!0){if(fe=y.getWireframeAttribute(V),fe===void 0)return;Ce=2}let De=V.drawRange,Ae=V.attributes.position,Je=De.start*Ce,ot=(De.start+De.count)*Ce;te!==null&&(Je=Math.max(Je,te.start*Ce),ot=Math.min(ot,(te.start+te.count)*Ce)),fe!==null?(Je=Math.max(Je,0),ot=Math.min(ot,fe.count)):Ae!=null&&(Je=Math.max(Je,0),ot=Math.min(ot,Ae.count));let xt=ot-Je;if(xt<0||xt===1/0)return;ce.setup(k,W,ge,V,fe);let ut,lt=ue;if(fe!==null&&(ut=C.get(fe),lt=Pe,lt.setIndex(ut)),k.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*Rt()),lt.setMode(P.LINES)):lt.setMode(P.TRIANGLES);else if(k.isLine){let Ee=W.linewidth;Ee===void 0&&(Ee=1),ve.setLineWidth(Ee*Rt()),k.isLineSegments?lt.setMode(P.LINES):k.isLineLoop?lt.setMode(P.LINE_LOOP):lt.setMode(P.LINE_STRIP)}else k.isPoints?lt.setMode(P.POINTS):k.isSprite&&lt.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))lt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ee=k._multiDrawStarts,bt=k._multiDrawCounts,nt=k._multiDrawCount,ln=fe?C.get(fe).bytesPerElement:1,Us=xe.get(W).currentProgram.getUniforms();for(let hn=0;hn<nt;hn++)Us.setValue(P,"_gl_DrawID",hn),lt.render(Ee[hn]/ln,bt[hn])}else if(k.isInstancedMesh)lt.renderInstances(Je,xt,k.count);else if(V.isInstancedBufferGeometry){let Ee=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,bt=Math.min(V.instanceCount,Ee);lt.renderInstances(Je,xt,bt)}else lt.render(Je,xt)};function ht(S,N,V){S.transparent===!0&&S.side===At&&S.forceSinglePass===!1?(S.side=zt,S.needsUpdate=!0,Da(S,N,V),S.side=Dn,S.needsUpdate=!0,Da(S,N,V),S.side=At):Da(S,N,V)}this.compile=function(S,N,V=null){V===null&&(V=S),d=Te.get(V),d.init(N),x.push(d),V.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),S!==V&&S.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let W=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let te=k.material;if(te)if(Array.isArray(te))for(let he=0;he<te.length;he++){let ge=te[he];ht(ge,V,k),W.add(ge)}else ht(te,V,k),W.add(te)}),d=x.pop(),W},this.compileAsync=function(S,N,V=null){let W=this.compile(S,N,V);return new Promise(k=>{function te(){if(W.forEach(function(he){xe.get(he).currentProgram.isReady()&&W.delete(he)}),W.size===0){k(S);return}setTimeout(te,10)}Oe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let st=null;function si(S){st&&st(S)}function Gn(){Zi.stop()}function Ou(){Zi.start()}let Zi=new Kd;Zi.setAnimationLoop(si),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(S){st=S,ie.setAnimationLoop(S),S===null?Zi.stop():Zi.start()},ie.addEventListener("sessionstart",Gn),ie.addEventListener("sessionend",Ou),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,N,R),d=Te.get(S,x.length),d.init(N),x.push(d),J.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$e.setFromProjectionMatrix(J,Pn,N.reversedDepth),q=this.localClippingEnabled,Ve=se.init(this.clippingPlanes,q),m=X.get(S,_.length),m.init(),_.push(m),ie.enabled===!0&&ie.isPresenting===!0){let te=b.xr.getDepthSensingMesh();te!==null&&tl(te,N,-1/0,b.sortObjects)}tl(S,N,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Q,re),Xe=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Xe&&we.addToRenderList(m,S),this.info.render.frame++,Ve===!0&&se.beginShadows();let V=d.state.shadowsArray;_e.render(V,S,N),Ve===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,k=m.transmissive;if(d.setupLights(),N.isArrayCamera){let te=N.cameras;if(k.length>0)for(let he=0,ge=te.length;he<ge;he++){let fe=te[he];zu(W,k,S,fe)}Xe&&we.render(S);for(let he=0,ge=te.length;he<ge;he++){let fe=te[he];Bu(m,S,fe,fe.viewport)}}else k.length>0&&zu(W,k,S,N),Xe&&we.render(S),Bu(m,S,N);R!==null&&E===0&&(He.updateMultisampleRenderTarget(R),He.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(b,S,N),ce.resetDefaultState(),A=-1,M=null,x.pop(),x.length>0?(d=x[x.length-1],Ve===!0&&se.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function tl(S,N,V,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$e.intersectsSprite(S)){W&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(J);let he=H.update(S),ge=S.material;ge.visible&&m.push(S,he,ge,V,Ie.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$e.intersectsObject(S))){let he=H.update(S),ge=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ie.copy(he.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(J)),Array.isArray(ge)){let fe=he.groups;for(let Ce=0,De=fe.length;Ce<De;Ce++){let Ae=fe[Ce],Je=ge[Ae.materialIndex];Je&&Je.visible&&m.push(S,he,Je,V,Ie.z,Ae)}}else ge.visible&&m.push(S,he,ge,V,Ie.z,null)}}let te=S.children;for(let he=0,ge=te.length;he<ge;he++)tl(te[he],N,V,W)}function Bu(S,N,V,W){let k=S.opaque,te=S.transmissive,he=S.transparent;d.setupLightsView(V),Ve===!0&&se.setGlobalState(b.clippingPlanes,V),W&&ve.viewport(I.copy(W)),k.length>0&&La(k,N,V),te.length>0&&La(te,N,V),he.length>0&&La(he,N,V),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function zu(S,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new tn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Xi:pn,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let te=d.state.transmissionRenderTarget[W.id],he=W.viewport||I;te.setSize(he.z*b.transmissionResolutionScale,he.w*b.transmissionResolutionScale);let ge=b.getRenderTarget(),fe=b.getActiveCubeFace(),Ce=b.getActiveMipmapLevel();b.setRenderTarget(te),b.getClearColor(G),F=b.getClearAlpha(),F<1&&b.setClearColor(16777215,.5),b.clear(),Xe&&we.render(V);let De=b.toneMapping;b.toneMapping=xi;let Ae=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),Ve===!0&&se.setGlobalState(b.clippingPlanes,W),La(S,V,W),He.updateMultisampleRenderTarget(te),He.updateRenderTargetMipmap(te),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ot=0,xt=N.length;ot<xt;ot++){let ut=N[ot],lt=ut.object,Ee=ut.geometry,bt=ut.material,nt=ut.group;if(bt.side===At&&lt.layers.test(W.layers)){let ln=bt.side;bt.side=zt,bt.needsUpdate=!0,Hu(lt,V,W,Ee,bt,nt),bt.side=ln,bt.needsUpdate=!0,Je=!0}}Je===!0&&(He.updateMultisampleRenderTarget(te),He.updateRenderTargetMipmap(te))}b.setRenderTarget(ge,fe,Ce),b.setClearColor(G,F),Ae!==void 0&&(W.viewport=Ae),b.toneMapping=De}function La(S,N,V){let W=N.isScene===!0?N.overrideMaterial:null;for(let k=0,te=S.length;k<te;k++){let he=S[k],ge=he.object,fe=he.geometry,Ce=he.group,De=he.material;De.allowOverride===!0&&W!==null&&(De=W),ge.layers.test(V.layers)&&Hu(ge,N,V,fe,De,Ce)}}function Hu(S,N,V,W,k,te){S.onBeforeRender(b,N,V,W,k,te),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(b,N,V,W,S,te),k.transparent===!0&&k.side===At&&k.forceSinglePass===!1?(k.side=zt,k.needsUpdate=!0,b.renderBufferDirect(V,N,W,k,S,te),k.side=Dn,k.needsUpdate=!0,b.renderBufferDirect(V,N,W,k,S,te),k.side=At):b.renderBufferDirect(V,N,W,k,S,te),S.onAfterRender(b,N,V,W,k,te)}function Da(S,N,V){N.isScene!==!0&&(N=Me);let W=xe.get(S),k=d.state.lights,te=d.state.shadowsArray,he=k.state.version,ge=j.getParameters(S,k.state,te,N,V),fe=j.getProgramCacheKey(ge),Ce=W.programs;W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?Mt:Dt).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ce===void 0&&(S.addEventListener("dispose",$),Ce=new Map,W.programs=Ce);let De=Ce.get(fe);if(De!==void 0){if(W.currentProgram===De&&W.lightsStateVersion===he)return Vu(S,ge),De}else ge.uniforms=j.getUniforms(S),S.onBeforeCompile(ge,b),De=j.acquireProgram(ge,fe),Ce.set(fe,De),W.uniforms=ge.uniforms;let Ae=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=se.uniform),Vu(S,ge),W.needsLights=nm(S),W.lightsStateVersion=he,W.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.lightProbe.value=k.state.probe,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.directionalShadowMap.value=k.state.directionalShadowMap,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotShadowMap.value=k.state.spotShadowMap,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMap.value=k.state.pointShadowMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=De,W.uniformsList=null,De}function Gu(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=_r.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Vu(S,N){let V=xe.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function em(S,N,V,W,k){N.isScene!==!0&&(N=Me),He.resetTextureUnits();let te=N.fog,he=W.isMeshStandardMaterial?N.environment:null,ge=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Bt,fe=(W.isMeshStandardMaterial?Mt:Dt).get(W.envMap||he),Ce=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,De=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!V.morphAttributes.position,Je=!!V.morphAttributes.normal,ot=!!V.morphAttributes.color,xt=xi;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(xt=b.toneMapping);let ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,lt=ut!==void 0?ut.length:0,Ee=xe.get(W),bt=d.state.lights;if(Ve===!0&&(q===!0||S!==M)){let Kt=S===M&&W.id===A;se.setState(W,S,Kt)}let nt=!1;W.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==bt.state.version||Ee.outputColorSpace!==ge||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null||Ee.envMap!==fe||W.fog===!0&&Ee.fog!==te||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==se.numPlanes||Ee.numIntersection!==se.numIntersection)||Ee.vertexAlphas!==Ce||Ee.vertexTangents!==De||Ee.morphTargets!==Ae||Ee.morphNormals!==Je||Ee.morphColors!==ot||Ee.toneMapping!==xt||Ee.morphTargetsCount!==lt)&&(nt=!0):(nt=!0,Ee.__version=W.version);let ln=Ee.currentProgram;nt===!0&&(ln=Da(W,N,k));let Us=!1,hn=!1,Er=!1,vt=ln.getUniforms(),vn=Ee.uniforms;if(ve.useProgram(ln.program)&&(Us=!0,hn=!0,Er=!0),W.id!==A&&(A=W.id,hn=!0),Us||M!==S){ve.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),vt.setValue(P,"projectionMatrix",S.projectionMatrix),vt.setValue(P,"viewMatrix",S.matrixWorldInverse);let en=vt.map.cameraPosition;en!==void 0&&en.setValue(P,pe.setFromMatrixPosition(S.matrixWorld)),Le.logarithmicDepthBuffer&&vt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&vt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,hn=!0,Er=!0)}if(k.isSkinnedMesh){vt.setOptional(P,k,"bindMatrix"),vt.setOptional(P,k,"bindMatrixInverse");let Kt=k.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),vt.setValue(P,"boneTexture",Kt.boneTexture,He))}k.isBatchedMesh&&(vt.setOptional(P,k,"batchingTexture"),vt.setValue(P,"batchingTexture",k._matricesTexture,He),vt.setOptional(P,k,"batchingIdTexture"),vt.setValue(P,"batchingIdTexture",k._indirectTexture,He),vt.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&vt.setValue(P,"batchingColorTexture",k._colorsTexture,He));let xn=V.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ne.update(k,V,ln),(hn||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,vt.setValue(P,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(vn.envMap.value=fe,vn.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(vn.envMapIntensity.value=N.environmentIntensity),hn&&(vt.setValue(P,"toneMappingExposure",b.toneMappingExposure),Ee.needsLights&&tm(vn,Er),te&&W.fog===!0&&Z.refreshFogUniforms(vn,te),Z.refreshMaterialUniforms(vn,W,z,K,d.state.transmissionRenderTarget[S.id]),_r.upload(P,Gu(Ee),vn,He)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_r.upload(P,Gu(Ee),vn,He),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&vt.setValue(P,"center",k.center),vt.setValue(P,"modelViewMatrix",k.modelViewMatrix),vt.setValue(P,"normalMatrix",k.normalMatrix),vt.setValue(P,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Kt=W.uniformsGroups;for(let en=0,nl=Kt.length;en<nl;en++){let Qi=Kt[en];ze.update(Qi,ln),ze.bind(Qi,ln)}}return ln}function tm(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function nm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,N,V){let W=xe.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),xe.get(S.texture).__webglTexture=N,xe.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let V=xe.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let im=P.createFramebuffer();this.setRenderTarget=function(S,N=0,V=0){R=S,w=N,E=V;let W=!0,k=null,te=!1,he=!1;if(S){let fe=xe.get(S);if(fe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(fe.__webglFramebuffer===void 0)He.setupRenderTarget(S);else if(fe.__hasExternalTextures)He.rebindTextures(S,xe.get(S.texture).__webglTexture,xe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ae=S.depthTexture;if(fe.__boundDepthTexture!==Ae){if(Ae!==null&&xe.has(Ae)&&(S.width!==Ae.image.width||S.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(S)}}let Ce=S.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(he=!0);let De=xe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(De[N])?k=De[N][V]:k=De[N],te=!0):S.samples>0&&He.useMultisampledRTT(S)===!1?k=xe.get(S).__webglMultisampledFramebuffer:Array.isArray(De)?k=De[V]:k=De,I.copy(S.viewport),O.copy(S.scissor),U=S.scissorTest}else I.copy(le).multiplyScalar(z).floor(),O.copy(ye).multiplyScalar(z).floor(),U=Re;if(V!==0&&(k=im),ve.bindFramebuffer(P.FRAMEBUFFER,k)&&W&&ve.drawBuffers(S,k),ve.viewport(I),ve.scissor(O),ve.setScissorTest(U),te){let fe=xe.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,V)}else if(he){let fe=N;for(let Ce=0;Ce<S.textures.length;Ce++){let De=xe.get(S.textures[Ce]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ce,De.__webglTexture,V,fe)}}else if(S!==null&&V!==0){let fe=xe.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fe.__webglTexture,V)}A=-1},this.readRenderTargetPixels=function(S,N,V,W,k,te,he,ge=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&he!==void 0&&(fe=fe[he]),fe){ve.bindFramebuffer(P.FRAMEBUFFER,fe);try{let Ce=S.textures[ge],De=Ce.format,Ae=Ce.type;if(!Le.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&V>=0&&V<=S.height-k&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(N,V,W,k,Se.convert(De),Se.convert(Ae),te))}finally{let Ce=R!==null?xe.get(R).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,W,k,te,he,ge=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&he!==void 0&&(fe=fe[he]),fe)if(N>=0&&N<=S.width-W&&V>=0&&V<=S.height-k){ve.bindFramebuffer(P.FRAMEBUFFER,fe);let Ce=S.textures[ge],De=Ce.format,Ae=Ce.type;if(!Le.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(N,V,W,k,Se.convert(De),Se.convert(Ae),0);let ot=R!==null?xe.get(R).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,ot);let xt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _d(P,xt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(Je),P.deleteSync(xt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,V=0){let W=Math.pow(2,-V),k=Math.floor(S.image.width*W),te=Math.floor(S.image.height*W),he=N!==null?N.x:0,ge=N!==null?N.y:0;He.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,he,ge,k,te),ve.unbindTexture()};let sm=P.createFramebuffer(),rm=P.createFramebuffer();this.copyTextureToTexture=function(S,N,V=null,W=null,k=0,te=null){te===null&&(k!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=k,k=0):te=0);let he,ge,fe,Ce,De,Ae,Je,ot,xt,ut=S.isCompressedTexture?S.mipmaps[te]:S.image;if(V!==null)he=V.max.x-V.min.x,ge=V.max.y-V.min.y,fe=V.isBox3?V.max.z-V.min.z:1,Ce=V.min.x,De=V.min.y,Ae=V.isBox3?V.min.z:0;else{let xn=Math.pow(2,-k);he=Math.floor(ut.width*xn),ge=Math.floor(ut.height*xn),S.isDataArrayTexture?fe=ut.depth:S.isData3DTexture?fe=Math.floor(ut.depth*xn):fe=1,Ce=0,De=0,Ae=0}W!==null?(Je=W.x,ot=W.y,xt=W.z):(Je=0,ot=0,xt=0);let lt=Se.convert(N.format),Ee=Se.convert(N.type),bt;N.isData3DTexture?(He.setTexture3D(N,0),bt=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(He.setTexture2DArray(N,0),bt=P.TEXTURE_2D_ARRAY):(He.setTexture2D(N,0),bt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let nt=P.getParameter(P.UNPACK_ROW_LENGTH),ln=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Us=P.getParameter(P.UNPACK_SKIP_PIXELS),hn=P.getParameter(P.UNPACK_SKIP_ROWS),Er=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ut.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ut.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ce),P.pixelStorei(P.UNPACK_SKIP_ROWS,De),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ae);let vt=S.isDataArrayTexture||S.isData3DTexture,vn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let xn=xe.get(S),Kt=xe.get(N),en=xe.get(xn.__renderTarget),nl=xe.get(Kt.__renderTarget);ve.bindFramebuffer(P.READ_FRAMEBUFFER,en.__webglFramebuffer),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let Qi=0;Qi<fe;Qi++)vt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(S).__webglTexture,k,Ae+Qi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(N).__webglTexture,te,xt+Qi)),P.blitFramebuffer(Ce,De,he,ge,Je,ot,he,ge,P.DEPTH_BUFFER_BIT,P.NEAREST);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||xe.has(S)){let xn=xe.get(S),Kt=xe.get(N);ve.bindFramebuffer(P.READ_FRAMEBUFFER,sm),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,rm);for(let en=0;en<fe;en++)vt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xn.__webglTexture,k,Ae+en):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xn.__webglTexture,k),vn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.__webglTexture,te,xt+en):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Kt.__webglTexture,te),k!==0?P.blitFramebuffer(Ce,De,he,ge,Je,ot,he,ge,P.COLOR_BUFFER_BIT,P.NEAREST):vn?P.copyTexSubImage3D(bt,te,Je,ot,xt+en,Ce,De,he,ge):P.copyTexSubImage2D(bt,te,Je,ot,Ce,De,he,ge);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else vn?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(bt,te,Je,ot,xt,he,ge,fe,lt,Ee,ut.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(bt,te,Je,ot,xt,he,ge,fe,lt,ut.data):P.texSubImage3D(bt,te,Je,ot,xt,he,ge,fe,lt,Ee,ut):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,te,Je,ot,he,ge,lt,Ee,ut.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,te,Je,ot,ut.width,ut.height,lt,ut.data):P.texSubImage2D(P.TEXTURE_2D,te,Je,ot,he,ge,lt,Ee,ut);P.pixelStorei(P.UNPACK_ROW_LENGTH,nt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ln),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Us),P.pixelStorei(P.UNPACK_SKIP_ROWS,hn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Er),te===0&&N.generateMipmaps&&P.generateMipmap(bt),ve.unbindTexture()},this.initRenderTarget=function(S){xe.get(S).__webglFramebuffer===void 0&&He.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?He.setTextureCube(S,0):S.isData3DTexture?He.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?He.setTexture2DArray(S,0):He.setTexture2D(S,0),ve.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,ve.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};function ep(s){var l;let e=[];for(let f of s.children){if(((l=f.material)==null?void 0:l.name)!=="LampGlow"||[11,14,18].includes(f.userData.tag))continue;let u=f.geometry.attributes.position.array;for(let h=0;h+719<u.length;h+=720){let p=0,g=0,v=0;for(let m=h;m<h+720;m+=3)p+=u[m],g+=u[m+1],v+=u[m+2];e.push(p/240,g/240,v/240)}}let t=new Nt;t.setAttribute("position",new Ft(e,3));let n=new gs(t,new Wt({uniforms:{scale:{value:660},glow:{value:0}},vertexShader:"uniform float scale;varying float vis;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;float d=-p.z;gl_PointSize=clamp(4.5*scale/d,7.,256.);vis=1.-smoothstep(60.,285.,d);}",fragmentShader:"varying float vis;uniform float glow;void main(){vec2 q=2.*gl_PointCoord-1.;float c=max(0.,1.-length(q));float h=pow(c,4.)*.27+pow(c,13.)*.96;gl_FragColor=vec4(1.,.671,.284,h*glow*vis);}",blending:fr,depthWrite:!1,transparent:!0}));n.frustumCulled=!1,n.userData.fx=!0,s.add(n);let i=document.createElement("canvas");i.width=i.height=128;let r=i.getContext("2d"),a=r.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.3,"rgba(255,255,255,.62)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,128,128);let o=new ps(new Fn(10.25,9.55),new Qt({map:new bs(i),color:16364630,transparent:!0,depthWrite:!1,blending:fr}),e.length/3),c=new St().setFromAxisAngle(new L(1,0,0),-Math.PI/2);for(let f=0;f<e.length;f+=3)o.setMatrixAt(f/3,new Ue().compose(new L(e[f],.116,e[f+2]),c,new L(1,1,1)));return o.userData.fx=!0,s.add(o),(f,u)=>{o.visible=n.visible=f>.01,o.material.opacity=f*.091,n.material.uniforms.glow.value=f,n.material.uniforms.scale.value=u}}var Cc=class{constructor(e){this.A=e,this.objects=[],this.t=0,this.buf=new tn(e.quality===2?896:486,e.quality===2?608:332,{type:e.rt.texture.type}),this.cam=new _t,this.mat=new Ue,this.uniforms={lakeRT:{value:this.buf.texture},lakeMat:{value:this.mat},lakeTime:{value:0},reflectHeight:{value:0},floorPass:{value:0},lakeOn:{value:0},lakeNight:e.u.night,lakeToy:e.u.vstyle,lakeGolden:e.u.golden},this.last=new Ue,this.frustum=new Gi}register(e,t){let n=new Zt().setFromObject(e),i=t.name==="PolishedTerrazzo",r={o:e,b:n,name:t.name,court:t.name==="CourtyardWater",lily:t.name==="LilyWater",h:i?.115:n.max.y,floor:i};this.objects.push(r),t.customProgramCacheKey=()=>"canal-"+t.name,t.onBeforeCompile=a=>{if(Object.assign(a.uniforms,this.uniforms),a.vertexShader=`varying vec3 lakeWp;
`+a.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
lakeWp=(modelMatrix*vec4(transformed,1.)).xyz;`),i){a.fragmentShader=`
    uniform sampler2D lakeRT;
    uniform mat4 lakeMat;
    uniform float lakeOn,floorPass;
    varying vec3 lakeWp;
    `+a.fragmentShader.replace("#include <opaque_fragment>",`
     vec4 q=lakeMat*vec4(lakeWp,1.);
     float f=1.-abs(normalize(cameraPosition-lakeWp).y);
     float k=lakeOn*floorPass*(.095+.32*f*f)*(1.-smoothstep(6.,14.,length(cameraPosition-lakeWp)));
     if(k>.001 && q.w>.01){
      vec2 st=q.xy/q.w*.5+.5;
      vec2 d=vec2(.0022,.0031);
      st.y+=.0012*(sin(353.*lakeWp.x)+sin(259.*lakeWp.z));
      vec3 reflected=texture2D(lakeRT,st).rgb*.4;
      reflected+=(texture2D(lakeRT,st+d).rgb+texture2D(lakeRT,st-d).rgb+texture2D(lakeRT,st+vec2(-d.x,d.y)).rgb+texture2D(lakeRT,st+vec2(d.x,-d.y)).rgb)*.15;
      outgoingLight=mix(outgoingLight,min(reflected,vec3(.98)),k);
     }
     #include <opaque_fragment>
    `);return}a.fragmentShader=`
   uniform float floorPass;
   uniform sampler2D lakeRT;
   uniform mat4 lakeMat;
   uniform float lakeTime,lakeOn,lakeNight,lakeToy,lakeGolden,reflectHeight;
   varying vec3 lakeWp;
   `+a.fragmentShader.replace("#include <opaque_fragment>",`
   vec2 p=lakeWp.xz;
   float ct=lakeTime*1.31;
   float q=sin(p.x*5.+p.y*2.25+ct*1.2)*.44+sin(p.x*2.34-p.y*3.+ct*.74)*.53;
   float r=sin(p.y*9.2+p.x*4.6-ct*1.5+q)*.64+sin(p.x*6.2-p.y*13.5-ct+q*.34)*.35;
   float m=sin(p.y*32.+cos(p.x*12.+p.y*7.+ct*.67)+ct*1.85+q*2.8)*.52+sin(p.x*15.8+ct*1.9+r)*.22;
   vec4 tex=lakeMat*vec4(lakeWp,1.);
   vec2 tuv=tex.xy/tex.w*.5+.5;
   float fall=1.-smoothstep(.0,57.,length(cameraPosition-lakeWp));
   float fresnel=1.-abs(normalize(cameraPosition-lakeWp).y);
   tuv+=vec2(.009*(r+.45*m),.013*(m*.76+q*.67+r*.43))*fall*(lakeToy>1.5?.57:1.);
   vec3 reflected=mix(vec3(.37,.696,.83)*(1.-lakeNight*.92),texture2D(lakeRT,tuv).rgb,lakeOn*(1.-floorPass));
   float sparkle=smoothstep(1.41,1.595,r*.68+m+q*.72)*.59*fall;
   vec3 tint=${t.name==="PondWater"?"vec3(.064,.242,.133)":t.name==="PoolWater"?"vec3(.072,.478,.483)":"vec3(.052,.315,.421)"};
   vec3 deep=mix(outgoingLight,tint*(1.-lakeNight*.91)*(.98+.133*q+.07*r),.62);
   outgoingLight=mix(deep,reflected*(lakeToy>1.5?vec3(.95,1.,.986):vec3(.827,.959,1.)),min(.78,.328+.46*fresnel*fresnel))+vec3(.94,.956,.86)*sparkle*(1.-lakeNight*.92);
   ${t.name==="LilyWater"?`
   // Sunlit shallow basin. Keep the classroom reflected in a quiet surface.
   vec2 lilyUV=tex.xy/tex.w*.5+.5+vec2(.00189*r+.001*m,.00219*m+.00119*q)*fall;
   float correctPlane=1.-smoothstep(.06,.17,abs(reflectHeight-lakeWp.y));
   vec3 still=mix(vec3(.141,.181,.111)*(1.-lakeNight*.946),texture2D(lakeRT,lilyUV).rgb,correctPlane*lakeOn*(1.-floorPass));
   vec3 silt=vec3(.057,.113,.016)*(1.-lakeNight*.935)*(.96+.048*q+.051*r);
   float sky=smoothstep(.03,.25,dot(outgoingLight,vec3(.21,.71,.08)));
   outgoingLight=mix(silt*(.74+sky*.36),still*vec3(.39,.534,.281),.101+.371*pow(fresnel,2.9))+vec3(.118,.151,.05)*sparkle*(1.-lakeNight*.901);
   `:""}
   ${t.name==="CourtyardWater"?`
   // Dark reflecting pool between classrooms. Keep the building legible in the small ripples.
   float shallows=smoothstep(-13.,-6.1,lakeWp.z);
   vec2 pondUv=tex.xy/tex.w*.5+.5+vec2(.00206*(r+.97*m),.00352*(m+q*.26+r*.69))*fall*(1.+1.46*shallows);
   vec3 still=mix(vec3(.083,.113,.086)*(1.-lakeNight*.97),texture2D(lakeRT,pondUv).rgb,lakeOn*(1.-floorPass)*(1.-smoothstep(.06,.17,abs(reflectHeight-lakeWp.y))));
   float greenLuma=dot(still,vec3(.20,.68,.12));
   still=mix(still,greenLuma*vec3(.86,.974,.81),.38);
   vec3 bottom=vec3(.022,.033,.015)*(1.-lakeNight*.92)*(.98+.069*q+.066*r);
   // The shallower, sunlit end below the tiled rail shares the pool's reflection.
   bottom+=shallows*vec3(.043,.052,.004)*(.97+.106*r+.097*m)*(1.-lakeNight*.92);
   outgoingLight=mix(bottom,still*mix(vec3(.606,.632,.574),vec3(.904,.837,.699),lakeGolden*(1.-lakeNight)),.139+.405*pow(fresnel,3.)+.208*shallows+lakeGolden*(1.-lakeNight)*.097)+vec3(.032,.048,.035)*sparkle*(1.-lakeNight*.92)*(1.+2.99*shallows);
   `:""}
   #include <opaque_fragment>
   `)}}reflect(e){let t=this.A,n=this.uniforms;if(n.lakeTime.value=e,!t.outdoor||!this.objects.length)return;let i=t.camera,r=t.renderer,a=this.cam;i.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(new Ue().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));let o=this.objects.filter(d=>d.o.visible&&this.frustum.intersectsBox(d.b)&&(!d.floor||d.b.distanceToPoint(i.position)<6&&i.position.y<5.2)),c=o.sort((d,_)=>d.b.distanceToPoint(i.position)-_.b.distanceToPoint(i.position))[0];if(c!=null&&c.floor){let d=o.find(x=>x.court&&x.b.distanceToPoint(i.position)<13),_=o.find(x=>x.lily&&x.b.distanceToPoint(i.position)<16);_&&i.position.x>-72.22&&i.position.z<-7.4?c=_:d&&(i.position.y>2.95||i.position.x<-86.5||i.position.z<-10.35&&i.position.x<-72.2||i.position.x<-85.18&&i.position.z>-3.79&&i.getWorldDirection(new L).z<-.42)?c=d:_&&i.position.z<-10.31&&(c=_)}if(!c||c.b.distanceToPoint(i.position)>53||t.quality===0){n.lakeOn.value=0;return}if(c!==this.best&&(n.lakeOn.value=0,this.best=c),!r.shadowMap.needsUpdate&&this.last.equals(i.matrixWorld)&&this.fov===i.fov&&this.aspect===i.aspect&&n.lakeOn.value>.5||!r.shadowMap.needsUpdate&&t.quality===1&&e-this.t<.102&&n.lakeOn.value>.5)return;this.last.copy(i.matrixWorld),this.fov=i.fov,this.aspect=i.aspect,this.t=e,n.floorPass.value=c.floor?1:0;let l=c.h;n.reflectHeight.value=l;let f=new L(0,1,0),u=i.getWorldDirection(new L).reflect(f);a.copy(i,!1),a.position.y=l*2-i.position.y,a.up.set(0,1,0).applyQuaternion(i.quaternion).reflect(f),a.lookAt(u.add(a.position)),a.updateMatrixWorld(),this.mat.multiplyMatrices(i.projectionMatrix,a.matrixWorldInverse);let h=new Mn(f,-l+.016).applyMatrix4(a.matrixWorldInverse),p=new Qe(...h.normal.toArray(),h.constant),g=a.projectionMatrix.elements,v=new Qe(Math.sign(p.x)/g[0],Math.sign(p.y)/g[5],-1,(1+g[10])/g[14]);p.multiplyScalar(2/p.dot(v)),g[2]=p.x,g[6]=p.y,g[10]=p.z+1,g[14]=p.w,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),n.lakeOn.value=1;let m=this.objects.filter(d=>d.o.visible);for(let d of m)d.o.visible=!1;r.setRenderTarget(this.buf),r.render(t.scene,a);for(let d of m)d.o.visible=!0}};var Ph=["晴日写实","青春动画","校园手办"],kx=`
varying vec3 vDir;
void main(){vDir=position;vec4 pos=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=pos.xyww;}
`,Ox=`
varying vec3 vDir;
uniform vec3 sun;uniform float vstyle;uniform float golden;uniform float night;
float hsh(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y);}
float fBm(vec2 p){float v=0., a=.51; for(int i=0;i<6;i++){v+=noise2(p)*a;p=mat2(1.71,1.22,-1.22,1.71)*p+23.;a*=.51;}return v;}
void main(){
 vec3 d=normalize(vDir);float pitch=max(0.,d.y);float nearSun=pow(max(dot(d,sun),0.),7.0);
 vec3 base=mix(vec3(.92,1.02,1.05),vec3(.067,.31,.71),pow(smoothstep(-.05,.77,pitch),.46));
 if(vstyle==1.) base=mix(vec3(1.15,1.38,1.32),vec3(.018,.19,.79),pow(smoothstep(-.06,.57,pitch),.40));
 if(vstyle>1.5)base=mix(vec3(1.16,.89,.699),vec3(.25,.68,.755),pow(smoothstep(-.06,.65,pitch),.52));
 vec2 p=d.xz/(pitch+.078)*1.55+vec2(-6.2,9.8);
 float a=fBm(p);
 float c=smoothstep(.47,.66,a)*smoothstep(.012,.10,d.y);
 vec3 clouds=mix(vec3(.91,1.04,1.25),vec3(2.5,2.4,2.15),smoothstep(.5,.78,a));
 if(vstyle==1.) {c=mix(smoothstep(.48,.545,a),smoothstep(.57,.595,a),.43)*smoothstep(.05,.16,pitch);clouds=mix(vec3(.7,1.13,1.67),vec3(2.65),smoothstep(.54,.56,a));}
 if(vstyle>1.5){c*=.35;clouds=vec3(1.7,1.55,1.36);}
 vec3 sky=mix(base,clouds,c)+nearSun*vec3(1.1,.77,.45)+pow(max(.0,dot(d,sun)),400.)*2.;
 vec3 twilight=mix(vec3(2.1,.88,.35),vec3(.12,.29,.63),smoothstep(.0,.48,pitch));
 sky=mix(sky,(twilight*(1.-.24*c)+c*vec3(1.3,.51,.28)+nearSun*vec3(2.7,1.8,.73)),golden);
 // In June, the low sun falls into the notch beyond the little west wing.
 float angle=length(d-sun);
 float amber=golden*smoothstep(.77,.998,dot(d,sun));
 vec3 haze=mix(vec3(2.24,.652,.135),vec3(1.568,1.43,1.178),smoothstep(.037,.30,pitch));
 haze+=vec3(1.25,.846,.404)*exp(-angle*3.5)+vec3(3.15,1.873,.519)*exp(-angle*18.);
 haze+=c*vec3(.603,.542,.456);
 sky=mix(sky,haze,golden*smoothstep(.475,.911,dot(d,sun)));
 sky+=amber*(1.-smoothstep(.009,.012,angle))*vec3(11.,8.,6.);
 float stars=step(.99972,hsh(floor(d.xz/(.24+pitch)*820.)))*smoothstep(.06,.4,pitch);
 sky=mix(sky,mix(vec3(.089,.14,.28),vec3(.004,.014,.062),smoothstep(0.,.45,pitch))+.05*c+vec3(stars),night);
 gl_FragColor=vec4(sky,1.);
}
`,Bx="varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",zx=`
varying vec2 uv0;
uniform sampler2D pic,dep;
uniform vec2 pixel;
uniform vec3 solar;
uniform float zNear,zFar,vstyle,focus,lens,golden,night,indoors,pw,raise,detail;
float depthAt(vec2 uv){float d=texture2D(dep,uv).x;return zNear/(1.-d*(1.-zNear/zFar));}
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 vibrance(vec3 c,float s){return mix(vec3(luma(c)),c,s);}
float hash(vec2 p){return fract(52.982*.5*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 tone(vec3 c){
 const float w=.73;
 float mx=max(max(c.r,c.g),c.b);
 if(mx<w)return c;
 float k=(1.-w)*(mx-w)/(mx-w+1.-w);
 float m=w+k;
 return mix(c*(m/mx),vec3(m),k*1.48);
}
void main(){
 vec2 p=uv0; vec2 q=p-.5;
 float z=depthAt(p);
 float sc=clamp(1./(pixel.y*850.),.8,2.);
 vec3 c=texture2D(pic,p).rgb;
 float oc=0., edge=0.;
 if(z<zFar*.93){
  float R=clamp(.018*z,.09,1.7);
  float radius=clamp(pw*R/z,4.,46.);
  float ar=hash(gl_FragCoord.xy)*6.283185;
  vec2 dir=vec2(cos(ar),sin(ar));
  if(detail>.0){
   for(int j=0;j<8;j++){
    float f=(float(j)+.6)/8.; vec2 r=dir*pixel*(1.+f*f*radius);
    float px=length(r/pixel)*z/pw;
    vec2 delta=vec2(z-depthAt(p+r),z-depthAt(p-r));
    vec2 k=delta*inversesqrt(vec2(px*px)+delta*delta);
    k*=vec2(1.)-smoothstep(vec2(R),vec2(2.3*R),abs(delta));
    oc+=clamp(k.x+k.y-.068,0.,1.);
    dir=mat2(-.737,.676,-.676,-.737)*dir;
   }
   oc*=.11*(1.-smoothstep(19.,121.,z));
  }
  if(vstyle==1.){
   vec2 k=pixel*.81*sc*1.44;
   vec4 r=vec4(depthAt(p+vec2(k.x,0)),depthAt(p-vec2(k.x,0)),depthAt(p+vec2(0,k.y)),depthAt(p-vec2(0,k.y)));
   vec2 e=abs(r.xz+r.yw-2.*z)/z;
   edge=smoothstep(.007,.036,max(e.x,e.y));
   edge*=1.-smoothstep(68.,270.,z)*.84;
  }
 }
 if(vstyle>1.5){
  float t=abs(z-focus)/(z+focus);
  float blur=sc*lens*smoothstep(.19,.63,t)*(indoors>.5?3.25:5.2);
  if(blur>.12){vec2 dir=vec2(0.,1.);vec3 s=c;for(int i=1;i<=14;i++){dir=mat2(-.737,.676,-.676,-.737)*dir; s+=texture2D(pic,p+pixel*dir*(blur*sqrt(float(i)/14.))).rgb;}c=s/15.;}
 }
 oc=min(oc,.58);c*=1.-(vstyle==2.?1.35:(vstyle==0.?1.09:.485))*oc;
 c*=raise;
 // Amber light grazes the pale stack of windows, without tinting the shadows green.
 c*=vec3(1.+.17*golden*(1.-night)*(1.-indoors),1.,1.);
 // The covered landing should not darken when the sun goes behind a pier.
 float disk=solar.z>0.?solar.z*smoothstep(zFar*.93,zFar*.99,depthAt(solar.xy)):0.;
 c*=1.-(.141+.421*disk)*golden*(1.-night)*(1.-indoors)*(1.-smoothstep(49.,286.,z));
 if(vstyle==1.){
  c=vibrance(c,1.46);
  float l=max(.01,luma(c));
  c*=mix(1.,(floor(sqrt(l)*5.+.29)+.2)/max(.01,sqrt(l)*5.),.66);
  c+=vec3(.009,.029,.071)*(1.-smoothstep(.035,.30,l));
  c=mix(c,vec3(.011,.022,.05),edge*.86);
 }else if(vstyle>1.5){
  c=vibrance(c,1.26)*vec3(1.07,1.056,1.014)+vec3(.016,.013,.014);
 }else{
  c=pow(max(vibrance(c,1.10),vec3(0.)),vec3(1.155))*vec3(1.023,1.016,1.03)+vec3(.002,.006,.013);
 }
 // Only bloom from the sun when the disk is in frame and unoccluded.
 if(solar.z>0.){
   float show=disk;
   vec2 sunDelta=(p-solar.xy)/(pw*pixel);
   float r=length(sunDelta);
   float shaft=abs(sunDelta.x-sunDelta.y*.165);
   c+=show*vec3(1.,.42,.083)*(.107*exp(-r*9.)+.029*exp(-r*3.)+.199*exp(-shaft*153.-r*6.))+show*vec3(2.,1.67,.92)*exp(-r*47.);
 }
 c=tone(max(vec3(0.),c));
 if(solar.z>0.){
  vec2 d=(p-solar.xy)/(pw*pixel);
  float power=disk;
  float r=length(d);float t=abs(d.x-.155*d.y);
  float streak=.294*exp(-122.*t-6.8*r)+.169*exp(-417.*t-4.*r);
  float scatter=1.21*exp(-34.*r)+.211*exp(-10.7*r)+.002*exp(-2.2*r);
  c+=power*(vec3(1.,.45,.079)*streak+scatter*vec3(.97,.666,.31));
 }
 // A small contrast boost when looking towards a clear low sun. Preserve
 // neutral shadows and the warm reflection of sky in the courtyard water.
 if(disk>0.){
  float amber=smoothstep(.024,.278,luma(c));
  vec3 tint=mix(vec3(.697,.734,.797),vec3(1.39,1.18,1.),amber);
  c=mix(c,c*tint,disk*(1.-smoothstep(.3,.884,luma(c))));
 }
 c*=1.-dot(q,q)*.27;
 c=clamp(c,0.,1.);
 c=mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
 c+=vec3((hash(gl_FragCoord.yx)-.5)*(vstyle==0.?.008:.004));
 gl_FragColor=vec4(c,1.);
}
`,Lt=s=>({value:s}),Ic=class{constructor(e,t=2){var f,u;this.canvas=e,this.quality=t;let n=this.renderer=new Ec({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.shadowMap.enabled=!0,n.shadowMap.type=Io,n.shadowMap.autoUpdate=!1,n.autoClear=!0;let i=this.camera=new _t(52,1,.12,1150),r=this.scene=new rr,a=this.rt=new tn(1,1,{depthTexture:new vs(1,1,Qn),type:!((f=window.__campusNet)!=null&&f.mobile)&&n.extensions.has("EXT_color_buffer_float")?Xi:pn,samples:t==2?4:0}),o=this.sky=new gt(new ta(1,32,16),new Wt({uniforms:{sun:Lt(new L(0,1,0)),vstyle:Lt(0),golden:Lt(0),night:Lt(0)},vertexShader:kx,fragmentShader:Ox,side:zt,depthWrite:!1}));o.frustumCulled=!1,o.renderOrder=999,r.add(o);let c=this.u={pic:Lt(a.texture),dep:Lt(a.depthTexture),solar:Lt(new L),pixel:Lt(new We),zNear:Lt(.12),zFar:Lt(1150),focus:Lt(32),lens:Lt(1),indoors:Lt(0),vstyle:Lt(0),golden:Lt(0),night:Lt(0),pw:Lt(1),raise:Lt(1),detail:Lt(t>0?1:0)},l=this.pass=new rr;this.canals=new Cc(this),this.passCam=new gi(-1,1,1,-1,0,1),l.add(new gt(new Fn(2,2),new Wt({uniforms:c,vertexShader:Bx,fragmentShader:zx,depthTest:!1,depthWrite:!1}))),this.sun=new Wi(16774353,2),this.amb=new ra(13363967,14202521,1.3),this.fill=new la(16774381,.35),this.bounce=new Wi(12835578,.61),this.bounce.position.set(-.4,.4,-.9),r.add(this.sun,this.sun.target,this.amb,this.fill,this.bounce),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(t==2?3072:t?2048:1024),this.sun.shadow.radius=2,this.sun.shadow.blurSamples=8,this.skyU=o.material.uniforms,this.materials=new Set,this.center=new L,this.mode=0,this.hour=15,this.outdoor=!0,(u=window.__campusNet)!=null&&u.mobile?this.resize(2,2):this.resize(1280,720),this.lights(0,15)}resize(e,t){let n=this.camera;this.renderer.setSize(e,t,!1),this.rt.setSize(e,t),n.aspect=e/t,n.updateProjectionMatrix(),this.u.pixel.value.set(1/e,1/t)}prepare(e){var t;e.updateMatrixWorld(),this.canals.objects=[],this.twilight=this.outdoor?(t=e.userData).evening||(t.evening=ep(e)):null,e.traverse(n=>{var i,r,a;if(!(!n.isMesh||n.userData.fx)){n.receiveShadow=!0,n.castShadow=!0;for(let o of Array.isArray(n.material)?n.material:[n.material]){let c=o.name;/^(Water|MirrorWater|PondWater|CourtyardWater|LilyWater|PoolWater|PolishedTerrazzo)$/.test(c)&&this.outdoor&&this.canals.register(n,o),/SquareMesh/.test(c)&&(o.transparent=!1,o.alphaTest=.26,o.opacity=1,o.shadowSide=At,o.depthWrite=!0,n.castShadow=!1),c==="WestSquareMesh"&&(o.side=At,o.transparent=!0,o.opacity=.811,o.alphaTest=.017,o.depthWrite=!1,o.forceSinglePass=!0),/PaneGlass/.test(c)&&(o.transparent=!0,o.opacity=c==="PondPaneGlass"?.52:.25,o.depthWrite=!1),/Leaf|Bloom|Foliage|Crown/.test(c)&&(o.transparent=!1,o.alphaTest=.49,o.opacity=1,o.side=At,o.shadowSide=At,o.depthWrite=!0),(o.transparent||/Hill|Misty|Distant|Water|Glass|LampGlow|Screen|Decal/.test(c))&&(n.castShadow=!1),this.materials.has(o)||(o.map&&(o.map.anisotropy=this.quality===2?8:4),/DarkGlass|WindowGlass|AzureGlass|MidGlass|Glaze/.test(c)&&o.color.set(4419203),/BronzeGold|SchoolGold/.test(c)&&o.color.set(13672774),c.startsWith("Goldfish")&&(n.castShadow=!1,o.onBeforeCompile=l=>{l.uniforms.swimClock=this.canals.uniforms.lakeTime,l.vertexShader=`uniform float swimClock;
`+l.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec2 pivot=uv-vec2(0.,1.);
        float bias=fract(dot(pivot,vec2(8.371,4.55)));
        float t=swimClock*(.291+.141*bias)+bias*6.2832;
        vec2 axis=vec2(.48+.135*bias,.364-.12*bias);
        vec2 delta=axis*vec2(sin(t),cos(t));
        vec2 f=normalize(axis*vec2(cos(t),-sin(t)));
        vec2 body=position.xz-pivot;
        body.y+=.031*sin(8.6*swimClock+23.*body.x+bias*19.)*(1.-smoothstep(-.16,-.015,body.x));
        transformed.xz=pivot+delta+mat2(f,vec2(-f.y,f.x))*body;
       `),l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
        outgoingLight=outgoingLight*vec3(.825,.737,.47)+vec3(.011,.033,.004);
        #include <opaque_fragment>
       `)}),c==="LaneGranite"&&(o.onBeforeCompile=l=>{l.vertexShader=`varying vec2 laneXY;
`+l.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        laneXY=(modelMatrix*vec4(position,1.)).xz;
       `),l.fragmentShader=`varying vec2 laneXY;
        float stoneSeed(vec2 p){
         vec3 q=fract(p.xyx*vec3(.12971,.1131,.14737));
         q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);
        }
        float mottled(vec2 p){
         vec2 q=floor(p), f=fract(p); f=f*f*(3.-2.*f);
         return mix(mix(stoneSeed(q),stoneSeed(q+vec2(1.,0.)),f.x),
          mix(stoneSeed(q+vec2(0.,1.)),stoneSeed(q+vec2(1.)),f.x),f.y)-.5;
        }
       `+l.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 p=laneXY+vec2(95.15,20.);
        float pixel=max(length(dFdx(p)),length(dFdy(p)));
        float stone=mottled(p*1.63)*.175+mottled(p*6.79)*.14;
        stone+=mottled(p*35.3)*.21*(1.-smoothstep(.012,.06,pixel));
        stone+=mottled(p*109.)*.29*(1.-smoothstep(.004,.021,pixel));
        diffuseColor.rgb*=vec3(1.008,1.,1.108)*(1.+stone);
       `)}),/WaterJet/.test(c)&&(o.opacity=.58),/BankGlass|ShadowGlass|DarkGlass|WindowGlass|AzureGlass|MidGlass|Glaze/.test(c)&&(o.onBeforeCompile=l=>{l.uniforms.bgStyle=this.u.vstyle,l.uniforms.bgNight=this.u.night,l.uniforms.bgGolden=this.u.golden,l.uniforms.bgSun=this.skyU.sun,l.fragmentShader=`uniform float bgStyle,bgNight,bgGolden;uniform vec3 bgSun;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 bn=inverseTransformDirection(normal,viewMatrix);
        vec3 vr=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
        vec3 refV=reflect(-vr,bn); vec3 vp=cameraPosition-inverseTransformDirection(vViewPosition,viewMatrix)*length(vViewPosition);
        float grain=fract(sin(dot(floor(vp.xyz*vec3(.72,.62,.72)),vec3(11.2,7.9,32.3)))*944.6);
        float g=smoothstep(-.055,.27,refV.y+.073*grain+.018*sin(vp.y*20.)); 
        vec3 refl=mix(vec3(.032,.077,.074),mix(vec3(.43,.63,.702),vec3(.097,.34,.57),smoothstep(.2,.64,refV.y)),g);
        if(bgStyle>1.5)refl=mix(vec3(.04,.118,.117),vec3(.148,.421,.504),g*.46+.1);
        float eveningWindow=smoothstep(.45,1.,bgGolden)*(1.-bgNight);
        float facingSun=clamp(dot(bn,bgSun),0.,1.);
        vec3 sunset=mix(vec3(.093,.024,.009),vec3(1.328,.584,.113),clamp(refV.y*1.53+.415,0.,1.));
        refl=mix(refl,sunset*(.39+facingSun*1.67)+vec3(.021,.036,.054),eveningWindow);
        float lightRow=floor((vp.y+.04)/3.83);
        float segment=floor(dot(vp.xz, vec2(.087,.104))+.23);
        float powered=fract(sin(dot(vec2(lightRow,segment),vec2(17.33,88.81)))*345.9);
        outgoingLight*=mix(1.,powered<.23?.17:.68+powered*.38,bgNight);
        outgoingLight=mix(outgoingLight,refl*(.57+grain*.24),.71*(1.-bgNight)); 
        #include <opaque_fragment>
       `)}),c==="Baluster"&&(o.onBeforeCompile=l=>{l.uniforms.metalNight=this.u.night,l.fragmentShader=`uniform float metalNight;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
           vec3 V=reflect(-normalize(vViewPosition),normal);
           float k=inverseTransformDirection(V,viewMatrix).y;
           vec3 strip=mix(vec3(.032,.035,.034),vec3(.39,.417,.463),smoothstep(.22,.64,k));
           strip+=vec3(.531)*exp(-pow(abs(k-.14)*11.,2.));
           strip+=vec3(.226)*exp(-pow(abs(k+.61)*5.7,2.));
           outgoingLight=mix(outgoingLight,strip*(1.-.85*metalNight),.76);
           #include <opaque_fragment>
         `)}),o.metalness>.42&&(o.metalness=.24),(a=(r=o.userData).base)!=null||(r.base={color:o.color.clone(),roughness:o.roughness,metalness:o.metalness,emissive:(i=o.emissive)==null?void 0:i.clone(),int:o.emissiveIntensity}),this.materials.add(o))}}})}lights(e=this.mode,t=this.hour){this.mode=e,this.hour=t;let n=Math.min(1,Math.max(0,(t-15.45)/2.25)),i=Math.min(1,Math.max(0,(t-18)/1.4)),r=!this.outdoor,a=e===2,o=e===1;for(let h of[this.skyU,this.u])h.vstyle.value=e,h.golden.value=n,h.night.value=i;let c=new de(16758637),l=new de(9484788);this.sun.color.set(a?16772558:16773329).lerp(c,n).lerp(l,i),this.sun.intensity=(r?a?2.46:4.65:a?2.33:o?3.15:2.9)*(1+n*(r?-.08:1.19)*(1-i))*(1-i*.88),this.amb.color.set(o?10998271:a?16775395:13821695).lerp(new de(16768705),n*.34).lerp(l,i),this.amb.groundColor.set(14797742).lerp(new de(4418719),i),this.amb.intensity=(r?1.49:a?1.46:1.23)*(1-(r?.26:.641)*n)*(1-i*(r?.25:.65)),this.fill.intensity=r?.49+.831*i:.205*(1-i*.45)*(1-.6*n),this.fill.color.set(r?16774629:13428991).lerp(new de(16770482),r?i:0),this.bounce.intensity=(r?.42:.45*(1-.783*n))*(1-.82*i);let f=this.skyU.sun.value,u=Math.max(.087,1-Math.pow((t-12.4)/6.57,2));if(f.set(r?1:.269*(t-12),r?.37-.17*n:.11+u*1.14,r?.38:.44+.08*n).normalize(),!r&&n>0){let h=kn.lerp(Math.atan2(f.x,-f.z),Math.PI*2-.99,n),p=kn.lerp(Math.asin(f.y),.077,n)-i*.068;f.set(Math.sin(h)*Math.cos(p),Math.sin(p),-Math.cos(h)*Math.cos(p))}this.exposure=(r?a?1.16:o?1.3:1.12:1.01)*(a?.93:1),this.u.indoors.value=r?1:0,this.scene.fog=new Yr(new de(13034741).lerp(new de(16767931),n).lerp(new de(4214905),i),r?.009:a?.001995:.001977);for(let h of this.materials){let p=h.userData.base;h.color.copy(p.color),h.roughness=a?.86:p.roughness,h.metalness=a?.02:p.metalness,a&&(h.color.lerp(new de(16773593),h.map?.21:.065),/LeafGreen/.test(h.name)&&h.color.setRGB(1.45,1.49,.76),/LeafGold/.test(h.name)&&h.color.setRGB(1.78,1.56,.67),/LeafDeep/.test(h.name)&&h.color.setRGB(.78,1.13,1.22),/LeafFlame/.test(h.name)&&h.color.setRGB(1.61,1.41,.88),/MosaicTile|DormTile/.test(h.name)&&h.color.setRGB(1.18,1.18,1.16),h.name==="WestTile"&&h.color.setRGB(1.066,1.159,1.343),h.name==="PolishedTerrazzo"&&h.color.setRGB(.717,.813,.949)),h.name==="LeafPrivet"&&h.color.setRGB(6.74,3.46,.638),h.name==="WestSquareMesh"&&h.color.setRGB(.052,.123,.089),h.name==="CarSilver"&&h.color.setRGB(.674,.818,1.017),h.name==="SillPorcelain"&&h.color.setRGB(.94,1.135,1.4),h.name==="LilyCoping"&&h.color.setRGB(.452,.864,.96),h.name==="LilyInlay"&&h.color.setRGB(.762,.882,1.06),h.name==="LilyPath"&&h.color.setRGB(1.11,1.066,1.051),(h.name==="LilyPath"||h.name==="LilyCoping")&&h.color.multiplyScalar(1.128),h.name==="ShadeTile"&&h.color.multiplyScalar(.282),h.name==="RailSill"&&h.color.multiplyScalar(.92),o&&h.color.offsetHSL(0,.055,0),r&&h.userData.beyondWindow&&h.color.multiply(new de().setRGB(1-.915*i,1-.92*i,1-.814*i)),h.emissive&&(h.emissive.copy(p.emissive),h.emissiveIntensity=p.int,/BankGlass|ShadowGlass|DarkGlass|WindowGlass|AzureGlass|MidGlass|Glaze/.test(h.name)&&(h.emissive.set(16763497),h.emissiveIntensity=i*.6),/LampGlow|WarmLight|Fluorescent/.test(h.name)&&(h.emissive.set(16770495),h.emissiveIntensity=(r?1.5:.21)+i*2.5),!r&&/SchoolGold|BronzeGold/.test(h.name)&&(h.emissive.set(16757844),h.emissiveIntensity=i*.6))}this.shadow(this.center,this.radius||(r?13:74))}shadow(e,t){this.center.copy(e),this.radius=t;let n=this.sun,i=n.shadow,r=this.skyU.sun.value;n.target.position.copy(e),n.position.copy(e).addScaledVector(r,Math.max(70,t*2.4)),Object.assign(i.camera,{near:.48,far:Math.max(140,t*5),left:-t,right:t,top:t,bottom:-t}),i.camera.updateProjectionMatrix(),i.bias=t>48?-94e-6:-55e-6,i.normalBias=Math.max(.006,t*55e-5),this.renderer.shadowMap.needsUpdate=!0}frame(e=0){var o,c,l;let t=this.camera,n=this.renderer,i=this.outdoor?1-kn.smoothstep(Math.hypot(t.position.x+86.52,t.position.z+1.87,2*(t.position.y-1.239)),1.63,5.44):0,r=i?kn.smoothstep(-t.getWorldDirection((o=this._dir)!=null?o:this._dir=new L).z,.12,.73):0;this.u.raise.value=this.exposure*(1+i*r*(this.mode===2?.682:.31)*(1-this.u.night.value));let a=this.u.solar.value;if(a.z=0,this.outdoor&&this.u.golden.value>.64&&this.u.night.value<.75)if(a.copy(this.skyU.sun.value).applyQuaternion(((c=this._rev)!=null?c:this._rev=new St).copy(t.quaternion).invert()),a.z<-.1){a.applyMatrix4(t.projectionMatrix);let f=kn.smoothstep(1-Math.max(Math.abs(a.x),Math.abs(a.y)),0,.15);a.set(.5+.5*a.x,.5+.5*a.y,f*kn.smoothstep(this.u.golden.value,.64,1)*(1-kn.smoothstep(this.u.night.value,0,.75)))}else a.z=0;(l=this.twilight)==null||l.call(this,this.u.night.value,.5*this.rt.height*t.projectionMatrix.elements[5]),this.canals.reflect(e),this.u.pw.value=.5*this.rt.height*t.projectionMatrix.elements[5],this.u.zNear.value=t.near,this.u.zFar.value=t.far,n.setRenderTarget(this.rt),n.render(this.scene,t),this.draw={...n.info.render},n.setRenderTarget(null),n.render(this.pass,this.passCam)}};var Cs={schoolLane:[-94.833,12.148,1.638,-2.48,-4.284,43.375,17],laneCourt:[-92.281,37.798,1.647,-96.88,6.212,38.521,24],laneWing:[-89.904,47.458,1.666,216.725,12.295,36.941,32],laneReturn:[-74.648,74.54,1.63,215.5,6.635,32.48,38],laneGym:[-78.587,71.944,1.65,62.538,5.475,37.559,43],laneDusk:[-76.128,11.913,6.177,-61.666,-6.135,43.111,21,17.75]};var _a=[{nook:"road",key:"schoolLane",title:"四班外的校道",caption:"走了三年的校道",pose:Cs.schoolLane,desc:"绿篱在右，树荫在左。顺着水池走，过了岔路就能看见围网球场。"},{nook:"fence",key:"laneCourt",title:"围网球场外",caption:"树影里的围网球场",pose:Cs.laneCourt,desc:"从四班往体育馆走，左手边的草地后面就是球场。沿支路从围网中间进去。"},{nook:"wing",key:"laneWing",title:"礼堂旁的白格架楼",caption:"礼堂旁的白格架楼",pose:Cs.laneWing,desc:"沿校道回头，白色格架下是一排排窗户。近处的矮房在水池对面。"},{nook:"bend",key:"laneReturn",title:"校道弯道 · 回望礼堂",caption:"弯道回望礼堂",pose:Cs.laneReturn,desc:"顺树荫回望，路旁的三球灯后面是白色屋顶格架。"},{nook:"fields",key:"laneGym",title:"校道弯道 · 望体育馆",caption:"沿校道望体育馆",pose:Cs.laneGym,desc:"过了左边的球场，拐弯就能看到体育馆的五环。"},{nook:"dusk",key:"laneDusk",title:"四班楼下 · 夕阳取景点",caption:"四班楼上的落日",pose:Cs.laneDusk,desc:"点「楼上看夕阳」，从二楼连廊看水池、岔路和山边的落日。"}],Pc=Object.fromEntries(_a.map(({key:s,pose:e})=>{let[t,n,i,r,a,o,c]=e,l=Math.PI/180,f=c*Math.cos(a*l);return[s,["world",[t,i,-n],[t+f*Math.sin(r*l),i+c*Math.sin(a*l),-n-f*Math.cos(r*l)],o,c,.011]]})),tp=s=>{var e;return(e=_a.find(t=>t.key===s))==null?void 0:e.pose[7]},Lh=[["road","校道"],["fence","场外"],["playground","场内"],["wing","格架楼"],["bend","回望"],["fields","前望"],["dusk","夕阳"]],Mr=s=>Lh.some(([e])=>(s==null?void 0:s.nook)===e);var Lc=Math.PI/180,qt=(s,e)=>Math.atan2(e[0]-s[0],e[1]-s[1]),np=s=>[Ns(s)+.89,Y.outer+1.463],Gx=[["front","双塔广场",[0,-44.9],[0,12],13.4,"main","抬头看弧廊上的六个金字，那里还写着宝安高级中学。"],["gate","学子路校门",[.21,-77.54],[0,-62],5.2,"gate","拉着箱子从这里走进来，回头看一眼，送你的人还站在路边。"],["lake","生物园湖心亭",[40.87,-24.68],[53.16,-26.97],-6,"liu","沿着木桥过来。站在亭子里，能看见垂到水面的柳枝。"],["red","红廊亭",[-23.24,53.58],[-31.4,53.7],6,"red","拐过柱子，课间坐一会儿。再往前就是连廊。"],["classroom","高二（12）班",[-15.81,44.25],[-12.18,42.49],6.85,"study","从红廊亭旁的绿门回到高二。靠窗、靠走廊，还是最后一排？"],["stairs","水庭折返梯",[27.6,63.66],[41.4,45.22],16,"pondview","隔水看半圆的楼梯平台。走到东头，还能从小桥上穿过去。"],["dome","天文台楼下",[1.24,103.2],[0,70.2],23,"dome","回头找银色穹顶。穿过底层，就能抄近路去教室。"],["shop","课间小卖部",Ne(-33.95,39.49),Ne(-33.95,47.79),4.9,"store","饭堂隔壁，第一栋宿舍的架空层。进门就是零食架，靠墙摆着一排饮料。"],["canteen","学生食堂",Ne(-48.259,-37.22),Ne(-49.7,-9.253),7.1,"dining","穿过扇形砖铺的前坪，左边柱廊下一楼打饭，右手边宽台阶通往二楼。"],["tennis","蓝网球场",Ne(-84.61,-4),Ne(-90,9),3,"net","在食堂背后找一圈蓝色围网，沿东面的门进去。"],["court","红绿篮球场",Ne(-9.27,-13.02),Ne(23.1,21.62),6.1,"shot","从教学区出来，球架后面是体育馆，再往前才是跑道。"],["gym","体育馆",Ne(29.53,-5),Ne(35.55,-1),16,"play","一楼打羽毛球，沿楼梯上二楼就是篮球主馆。"],["pool","露天游泳池",Ne(84.74,-73),Ne(59,-33),5.8,"pview","沿体育馆旁的小门去池边，水面上有一排白色张拉篷。"],["bar","沙地单双杠",Ne(-14.25,38.64),Ne(-20.4,40),.5,"fit","跑道和宿舍之间的沙地。有人练引体向上，有人在旁边数。"],["track","田径场",Ne(32.6,43.76),Ne(32.6,126.8),2.48,"endline","红跑道绕着足球场，红尖顶的钟塔在远处。"],["stand","操场看台",Ne(75.4,127.7),Ne(18.34,130),3.58,"sidefield","从看台一侧看过去，能看清操场对面的宿舍楼。"],["dorm","306 寝室",Ne(-35.22,69.12),Ne(-48.13,69),15,"bed","走进第一个院子，穿过门厅，上三楼回寝室。"],["lane","宿舍林荫道",Ne(-18.48,129.47),Ne(-39,128),14,"walk","一边是跑道，一边是挂着绿植的外廊。晚自习后，沿着这条路回去。"],["first","高一（4）班",np(4),[Ns(4)-3.29,Y.front-.263],10.5,"team","进校门左手边第一排，靠礼堂是四班。四班、三班之间有过道，穿过去是池边连廊。"],["passage","高一穿廊",[Y.pass,15.97],[Y.pass-2.13,5.62],-.5,"turn","从楼后穿过零班与西塔之间的过道，右转沿前廊走到四班。"],["auditorium","西侧礼堂",[-110.61,8.09],[-123.81,8.09+Y.hallShift],4.7,"stage","沿左侧教学楼的连廊进来，穿过门厅，往前就能看见舞台。"]],On={west:"四班池边连廊",east:"教学楼东廊",dorm3:"宿舍三楼外廊",classroom:"高二（12）班",dorm:"306 寝室",gym:"体育馆一楼 · 羽毛球馆",hall:"体育馆二楼 · 篮球主馆",canteen:"学生食堂"},gn=Gx.map(([s,e,t,n,i,r,a],o)=>({id:s,title:e,point:t,yaw:qt(t,n),pitch:i*Lc,shot:r,desc:a,num:(o+1+"").padStart(2,"0"),inside:!!On[s]})),ft=Object.fromEntries(gn.map(s=>[s.id,s])),Vx={west:[["半圆梯口",[-75.761,Y.westStairY+.997],[-81.49,Y.westStairY],-5],["从楼上看水池",[-75.748,17.889],[-86.24,24.97],-19],["回望四班后窗",[-75.947,13.93],[-81.135,11.28],-18],["连廊北端",[-75.39,27.91],[-82.06,19.69],-13]],east:[["半圆梯口",[38.11,43],[42.4,49],2],["东廊看水庭",[48.5,44.64],[37,56],-12],["花架下方",[29.63,38.32],[49.37,40.4],2],["望向双塔",[57,33.78],[28,9],7]],dorm3:[["306 门前",Ne(-46.705,66.465),Ne(-47.885,67.73),10],["沿三楼走廊",Ne(-47.07,61.37),Ne(-47.01,75.8),0],["南侧看跑道",Ne(-23.31,55.525),Ne(37,59),-6],["北侧看球场",Ne(-23.32,82.48),Ne(37,79),-6]],classroom:[["后门外廊",[-5.14,-4.65],[-5.11,3.4],0],["后排座位",[2.49,-4.51],[-.49,3.48],-2.5],["讲台旁",[1.487,3.9],[-.61,-4.06],-6],["前门",[-3.31,4.25],[0,3.91],-5],["水磨石长廊",[-5.066,-10.998],[-5.004,.36],-3],["饮水处",[-4.52,6.87],[-5.46,5.88],-16]],dorm:[["门厅",[.04,-4.67],[0,3.14],-2],["八人间",[.04,-2.95],[.06,2.94],-3],["阳台入口",[-.42,3.26],[-.42,5.9],-4],["长洗手台",[.19,5.74],[-1.7,4.84],-9],["两个隔间",[-1.2,3.99],[1.37,5.14],-12]],canteen:[["食堂入口",[-.12,-10.41],[-.255,7.31],.4],["打饭窗口",[-2.28,8.39],[.12,10.11],.5],["餐桌之间",[5.06,1.22],[-1.27,-4.41],-5]],gym:[["羽毛球馆入口",[-13.48,-8.17],[1.12,5.74],3],["场边长椅",[8.24,-9.51],[.4,8.21],1.2],["去二楼的梯口",[-15.09,6.705],[-20.137,6.705],15]],hall:[["二楼主馆入口",[-7.54,-18.79],[3.36,10.63],7.1],["中圈",[.23,.06],[4.3,19.1],17],["看台边",[-11.26,7.57],[3.43,-8.54],4],["下一楼的梯口",[-17.302,-17.431],[-24.74,-17.431],-19]]},Et={};for(let[s,e]of Object.entries(Vx))Et[s]=e.map(([t,n,i,r],a)=>({id:s+"-"+a,title:t,point:n,yaw:qt(n,i),pitch:r*Lc}));var ni=s=>s.startsWith("meal-")?"canteen":s.startsWith("first-")||s==="west"?"first":s==="dorm3"?"dorm":s==="east"?"stairs":s==="hall"?"gym":s,jt=[["main","双塔广场"],["gate","入校那天"],["liu","凤凰花与湖心亭"],["reflection","木桥晨光"],["stream","从树梢看木栈道"],["pondview","水庭对岸"],["weir","水庭折返梯"],["upward","半层回望"],["red","红廊亭"],["frombridge","中庭里的红格子"],["dome","天文台"],["team","高一（4）班"],["cls","教学楼外廊"],["study","倒数第二排"],["bak","站在讲台上"],["store","课间小卖部"],["rice","饭堂开餐"],["net","围网里的蓝"],["shot","下课去打球"],["pview","池畔的风"],["birds","泳池上空"],["play","羽毛球馆"],["big","主馆看台"],["fromdorm","宿舍楼上"],["walk","宿舍门前"],["upfloor","三楼外廊"],["bed","回到 306"],["bunk","靠窗的上铺"],["sink","阳台洗手台"],["wash","阳台尽头"],["fit","沙地单双杠"],["endline","运动会"],["cricket","弯道上的钟塔"],["sidefield","从看台望向宿舍"],["roof","俯瞰教学楼"],["all","全校鸟瞰"],["turn","花坛边的转角"],["oldclass","高一教室后排"],["lastDesk","四班外廊尽头"],["audAir","左翼连廊与礼堂"],["stage","礼堂的红幕"],["dining","饭堂门前"],["crossway","四班与三班之间"],["covered","四班池边连廊"],["poolArc","隔池望半圆梯"],["pondBack","四班背面"],["pondNear","柱脚与睡莲"],["schoolLane","走了三年的校道"],["fromLanding","转台上回望四班"],["lotusEast","零班楼后的睡莲池"],["lotusWest","池边白砖地"],["pondWalk","四班池边路"],["fishTiny","睡莲下的小鱼"],["railSeat","四班尽头 · 坐在栏边"],["railRoad","四班尽头 · 望向校道"],..._a.slice(1).map(s=>[s.key,s.caption])],yi=[["classroom",1,"夹在书里的课程表","星期五最后一格画了个篮球。旁边有人写了“下课别跑，等我”。","在教室后排找一张课程表。"],["dorm",3,"牙杯下的便签","“晒好的衣服记得收。” 落款画了八个歪歪扭扭的笑脸。","从寝室过道走到阳台洗手台。"],["canteen",1,"打饭的号码牌","塑料牌的背面有一行小字。“帮你占了靠窗的位置。”","看看食堂的打饭窗口。"],["gym",1,"掉了一根羽毛的球","握拍的时候手心都是汗。最后一个球落了地，谁也没记清比分。","走到羽毛球馆的场边长椅。"],["hall",2,"折过两次的入场券","有张纸条从座位底下滑出来。“散场去湖心亭，大家都来。”","主馆靠看台这一侧还剩一张票。"]],ti={classroom:[-12.615,43.22],dorm:Ne(-45.05,69.01),gym:Ne(35.55,-1.03),canteen:Ne(-57.933,-13.829)},ip=["gym","hall"].map((s,e)=>({...ft.gym,id:s+"-0",court:s,title:e?"二楼篮球主馆":"一楼羽毛球馆",point:ti.gym,inside:!1})),Wx=Object.keys(ti).map(s=>({...ft[s],point:ti[s],viaDoor:!0})),Dh=s=>Wx.find(e=>e.id===s),qi=[4,3,2,1,0].map(s=>{let e=Ns(s),t=Fs(s)/Y.span,n=[e-Fs(s)/2+1.47*t,Y.front+1.487],i=s===4?ft.first:{...ft.first,desc:"沿地面的分色带往前走，红边班牌就在门楣旁。",id:"first-"+s,title:"高一（"+s+"）班",point:np(s)};return Object.assign(i,{grade:s,center:e,span:Fs(s),plan:[e,Y.mid],walkIn:{id:"seat-"+s,title:"高一（"+s+"）班",point:n,yaw:qt(n,[e+3.18,Y.mid+1.12]),pitch:-.055}})});Object.assign(ft.shop,{walkIn:{id:"shelves",title:"小卖部",point:Ne(-33.95,49.6),yaw:qt(Ne(-33.95,49.6),Ne(-36.16,53.42)),pitch:-.045}});Object.assign(ft.auditorium,{walkIn:{id:"audience",title:"礼堂中间过道",point:[-123.81,8.09+Y.hallShift],yaw:-Math.PI/2,pitch:.081}});var sp={...ft.first,id:"first-end",grade:4,end:!0,shot:"lastDesk",title:"四班外廊尽头",point:[Y.end+3.61,Y.front-.453],yaw:qt([3.61,1.635],[0,0]),pitch:-.298,walkIn:null,desc:"正对着花坛和台阶，右手边的栏杆下就是水池。转向校道，点「坐在栏边」看看树荫下的银色小车。"},ji={...ft.canteen,id:"meal-left",title:"一楼饭堂门口",point:ti.canteen,yaw:qt(ti.canteen,Ne(-57.933,-7.48)),pitch:.149},Mi={...ft.canteen,id:"meal-right",title:"二楼饭堂门口",point:Rr(0,11.425),yaw:qt(Rr(0,0),Rr(0,9)),pitch:.208},rp={id:"foot-meal",title:"饭堂楼梯口",point:Rr(0,-1.687),yaw:Mi.yaw,pitch:.323},ap=[["cross","三四班过道",[Y.flow,1.79],0,0,"crossway","穿过四班和三班之间的过道，沿着花坛走到楼后。"],["bridge","四班池边连廊",[-74.837,16.281],-54.2,6.023,"covered","池面上方是半圆的楼梯平台。可以上楼，也能沿连廊绕到校道。"],["water","隔池望半圆梯",[-96.947,16.97],86.971,16.2,"poolArc","半圆梯左边，顺着红白路锥旁的栏杆，就能从校道走到连廊。"],["rear","四班背面",[-92.996,25.26],143.066,1.803,"pondBack","窗下挂着空调，窗里就是四班。"],["lily","柱脚与睡莲",[-92.891,29.679],141.989,-6.529,"pondNear","隔着绿篱，看看水里的窗影和睡莲。"],["lotus","零班楼后睡莲池",[-55.944,20.773],117.53,-13.2,"lotusEast","青瓷砖沿着水面拐弯。穿过睡莲，能看见零班的后窗。"],["tiles","池边白砖地",[-47.687,25.65],-139,-6.82,"lotusWest","沿球灯往西走，经过三班后窗就能到三四班之间的连廊。"],["bank","四班池边路",[Y.bankSpot,Y.pondBack+.557],-144,-26.1,"pondWalk","路锥旁的这一段栏杆，就是从校道望去半圆梯左边的路。"],["koi","睡莲下的小鱼",[-51.48,20.917],-139,-34,"fishTiny","低头看看浅绿色池水里游动的小鱼。"],["playground","校道旁的围网球场",[-117.616,39.403],-88.8,-3.7,"laneCourt","东边的入口正对小路。走出球场右转，就能回到四班。"],..._a.map(({nook:s,key:e,title:t,pose:[n,i,,r,a],desc:o})=>[s,t,[n,i],r,a,e,o])].map(([s,e,t,n,i,r,a])=>({id:"first-"+s,nook:s,title:e,point:t,yaw:n*Lc,pitch:i*Lc,shot:r,desc:a,num:ft.first.num})),je=Object.fromEntries(ap.map(s=>[s.nook,s])),Xx=[...gn,...qi.slice(1),sp,...ap,ji,Mi],Sn=s=>Xx.find(e=>e.id===s)||(s==="first-4"?ft.first:null);function Bn([s,e]){if(s<-69&&e>31.17&&e<79.37){let[t,n,i,r]=Y.westCourt;if(Math.abs(s-t)<i/2&&Math.abs(e-n)<r/2)return je.playground;if(s>=t+i/2&&s<-89.4&&e<43.3)return je.fence;if(s>-108&&s<-84&&e>=43.3&&e<55.8)return je.wing;if(s>-87.8&&s<-69&&e>=55.8)return Math.hypot(s+74.648,e-74.54)<3.04?je.bend:je.fields}if(s>Y.gap&&s<Y.gap+1.56&&e>11.46&&e<12.96)return je.dusk;if(s>Y.pondLeft+.05&&s<Y.gap&&e>=Y.pondBack-.06&&e<33.05)return je.bank;if(s>Y.three&&s<Y.east&&e>Y.back+.05&&e<26.14)return s>-52.7&&s<-49.4&&e<21.98?je.koi:e>=22.75||s>-48.75?je.tiles:je.lotus;if(s>=Y.gap&&s<=Y.three&&e>=Y.outer&&e<=Y.bridgeBack+.48)return e<Y.back?je.cross:je.bridge;if(s>Y.pondLeft-.55&&s<Y.three&&e>=Y.pondBack-.06&&e<=Y.bridgeBack+1.89)return je.bridge;if(s>Y.pondLeft-7.26&&s<Y.pondLeft&&e>Y.back-.4&&e<Y.bridgeBack+1.33)return e>=27.81?je.lily:e>=21.92?je.rear:e>=15.54?je.water:je.road;if(s<=Y.west&&s>=Y.end&&e<Y.front&&e>Y.outer)return sp;if(!(e<Y.outer-.22||e>Y.rear+.26||s<Y.west||s>Y.east))return qi.find(t=>Math.abs(t.center-s)<=t.span/2+.001)}var wa=s=>({id:"flight",point:[s>0?40.403:42.397,44.284],delta:s,yaw:0,pitch:s>0?.34:-.39,title:"水庭梯口"}),Dc=4.616,op=Math.PI*.997,Fc=2*Dc+op;function Uh(s,e){let t=Math.min(Fc,Math.max(0,s)),n,i,r,a;return t<Dc?(n=40.403,i=44.284+t,r=1.98*Math.max(0,(i-45)/3.9),a=0):t>Dc+op?(n=42.397,i=44.284+Fc-t,r=3.96-1.98*Math.max(0,(i-45)/3.9),a=Math.PI):(a=(t-Dc)/.997,n=41.4-.997*Math.cos(a),i=48.9+.997*Math.sin(a),r=1.98),{point:[n,i],z:.096+r+(e-1)*3.96,yaw:a}}function cp(s,e,t){let n=Fc*(s<.125?s*s*4:s>.875?.875-(1-s)*(1-s)*4:s-.0625)/.875,i=t>0?n:Fc-n,r=t>0?e:e-1,a=Uh(i,r),o=Uh(i+t*.877,r),c=Uh(i-t*.056,r);return a.yaw=qt(c.point,o.point),a.pitch=Math.atan2(o.z-c.z,1.482)-.064,a}var ya=Y.gap+.033,Ma=.906,wi=.997,Uc=3.96,kh=Y.stairRun,Fh=Y.stairSplit*Uc/24,qx=(24-Y.stairSplit)*.32,Nc=kh+Ma,lp=Nc+Math.PI*wi,Oh=lp+Nc,kc=s=>({id:"pond-flight",point:[ya+Ma,Y.westStairY+(s>0?-wi:wi)],delta:s,west:!0,yaw:-Math.PI/2,pitch:s>0?.27:-.24,title:"四班池边梯口"});function Nh(s,e){let t=Math.min(Oh,Math.max(0,s)),n=ya+Ma-t,i=Y.westStairY-wi,r=Fh;if(t<=Nc)r=Fh*Math.max(0,t-Ma)/kh;else if(t<=lp){let a=(t-Nc)/wi;n=ya-kh-wi*Math.sin(a),i+=wi-wi*Math.cos(a)}else n=ya+Ma-(Oh-t),i+=2*wi,r=Uc-(Uc-Fh)*Math.min(1,Math.max(0,ya-n)/qx);return{point:[n,i],z:.115+r+(e-1)*Uc}}function hp(s,e,t){let n=(s<.125?s*s*4:s>.875?.875-(1-s)*(1-s)*4:s-.0625)/.875,i=Oh*(t>0?n:1-n),r=t>0?e:e-1,a=Nh(i,r),o=Nh(i-t*.13,r),c=Nh(i+t*.83,r);return a.yaw=qt(o.point,c.point),a.pitch=Math.atan2(c.z-o.z,1.41)-.089,a}var Oc=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var _=new Uint8Array(d.length),x=0;x<d.length;++x){var b=d.charCodeAt(x);_[x]=b>96?b-97:b>64?b-39:b+4}for(var T=0,x=0;x<d.length;++x)_[T++]=_[x]<60?n[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,T)}function c(d,_,x,b,T,w,E){var R=d.exports.sbrk,A=b+3&-4,M=R(A*T),I=R(w.length),O=new Uint8Array(d.exports.memory.buffer);O.set(w,I);var U=_(M,b,T,I,w.length);if(U==0&&E&&E(M,A,T),x.set(O.subarray(M,M+b*T)),R(M-R(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],h=0;function p(d){var _={object:new Worker(d),pending:0,requests:{}};return _.object.onmessage=function(x){var b=x.data;_.pending-=b.count,_.requests[b.id][b.action](b.value),delete _.requests[b.id]},_}function g(d){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([_],{type:"text/javascript"}),b=URL.createObjectURL(x),T=u.length;T<d;++T)u[T]=p(b);for(var T=d;T<u.length;++T)u[T].object.postMessage({});u.length=d,URL.revokeObjectURL(b)}function v(d,_,x,b,T){for(var w=u[0],E=1;E<u.length;++E)u[E].pending<w.pending&&(w=u[E]);return new Promise(function(R,A){var M=new Uint8Array(x),I=++h;w.pending+=d,w.requests[I]={resolve:R,reject:A},w.object.postMessage({id:I,count:d,size:_,source:M,mode:b,filter:T},[M.buffer])})}function m(d){var _=d.data;if(!_.id)return self.close();self.ready.then(function(x){try{var b=new Uint8Array(_.count*_.size);c(x,x.exports[_.mode],b,_.count,_.size,_.source,x.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:b},[b.buffer])}catch(T){self.postMessage({id:_.id,count:_.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,_,x,b,T){c(r,r.exports.meshopt_decodeVertexBuffer,d,_,x,b,r.exports[l[T]])},decodeIndexBuffer:function(d,_,x,b){c(r,r.exports.meshopt_decodeIndexBuffer,d,_,x,b)},decodeIndexSequence:function(d,_,x,b){c(r,r.exports.meshopt_decodeIndexSequence,d,_,x,b)},decodeGltfBuffer:function(d,_,x,b,T,w){c(r,r.exports[f[T]],d,_,x,b,r.exports[l[w]])},decodeGltfBufferAsync:function(d,_,x,b,T){return u.length>0?v(d,_,x,f[b],l[T]):a.then(function(){var w=new Uint8Array(d*_);return c(r,r.exports[f[b]],w,d,_,x,r.exports[l[T]]),w})}}})();/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var bn=Uint8Array,wr=Uint16Array,jx=Int32Array,up=new bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),fp=new bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Yx=new bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),dp=function(s,e){for(var t=new wr(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new jx(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},pp=dp(up,2),mp=pp.b,Kx=pp.r;mp[28]=258,Kx[258]=28;var gp=dp(fp,0),$x=gp.b,JM=gp.r,Hh=new wr(32768);for(it=0;it<32768;++it)Si=(it&43690)>>1|(it&21845)<<1,Si=(Si&52428)>>2|(Si&13107)<<2,Si=(Si&61680)>>4|(Si&3855)<<4,Hh[it]=((Si&65280)>>8|(Si&255)<<8)>>1;var Si,it,Sa=(function(s,e,t){for(var n=s.length,i=0,r=new wr(e);i<n;++i)s[i]&&++r[s[i]-1];var a=new wr(e);for(i=1;i<e;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(t){o=new wr(1<<e);var c=15-e;for(i=0;i<n;++i)if(s[i])for(var l=i<<4|s[i],f=e-s[i],u=a[s[i]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[Hh[u]>>c]=l}else for(o=new wr(n),i=0;i<n;++i)s[i]&&(o[i]=Hh[a[s[i]-1]++]>>15-s[i]);return o}),Ta=new bn(288);for(it=0;it<144;++it)Ta[it]=8;var it;for(it=144;it<256;++it)Ta[it]=9;var it;for(it=256;it<280;++it)Ta[it]=7;var it;for(it=280;it<288;++it)Ta[it]=8;var it,bp=new bn(32);for(it=0;it<32;++it)bp[it]=5;var it;var Jx=Sa(Ta,9,1);var Zx=Sa(bp,5,1),Bh=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},zn=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},zh=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},Qx=function(s){return(s+7)/8|0},e_=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new bn(s.subarray(e,t))};var t_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Hn=function(s,e,t){var n=new Error(e||t_[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Hn),!t)throw n;return n},n_=function(s,e,t,n){var i=s.length,r=n?n.length:0;if(!i||e.f&&!e.l)return t||new bn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new bn(i*3));var l=function(Xe){var Rt=t.length;if(Xe>Rt){var P=new bn(Math.max(Rt*2,Xe));P.set(t),t=P}},f=e.f||0,u=e.p||0,h=e.b||0,p=e.l,g=e.d,v=e.m,m=e.n,d=i*8;do{if(!p){f=zn(s,u,1);var _=zn(s,u+1,3);if(u+=3,_)if(_==1)p=Jx,g=Zx,v=9,m=5;else if(_==2){var w=zn(s,u,31)+257,E=zn(s,u+10,15)+4,R=w+zn(s,u+5,31)+1;u+=14;for(var A=new bn(R),M=new bn(19),I=0;I<E;++I)M[Yx[I]]=zn(s,u+I*3,7);u+=E*3;for(var O=Bh(M),U=(1<<O)-1,G=Sa(M,O,1),I=0;I<R;){var F=G[zn(s,u,U)];u+=F&15;var x=F>>4;if(x<16)A[I++]=x;else{var B=0,K=0;for(x==16?(K=3+zn(s,u,3),u+=2,B=A[I-1]):x==17?(K=3+zn(s,u,7),u+=3):x==18&&(K=11+zn(s,u,127),u+=7);K--;)A[I++]=B}}var z=A.subarray(0,w),Q=A.subarray(w);v=Bh(z),m=Bh(Q),p=Sa(z,v,1),g=Sa(Q,m,1)}else Hn(1);else{var x=Qx(u)+4,b=s[x-4]|s[x-3]<<8,T=x+b;if(T>i){c&&Hn(0);break}o&&l(h+b),t.set(s.subarray(x,T),h),e.b=h+=b,e.p=u=T*8,e.f=f;continue}if(u>d){c&&Hn(0);break}}o&&l(h+131072);for(var re=(1<<v)-1,le=(1<<m)-1,ye=u;;ye=u){var B=p[zh(s,u)&re],Re=B>>4;if(u+=B&15,u>d){c&&Hn(0);break}if(B||Hn(2),Re<256)t[h++]=Re;else if(Re==256){ye=u,p=null;break}else{var $e=Re-254;if(Re>264){var I=Re-257,Ve=up[I];$e=zn(s,u,(1<<Ve)-1)+mp[I],u+=Ve}var q=g[zh(s,u)&le],J=q>>4;q||Hn(3),u+=q&15;var Q=$x[J];if(J>3){var Ve=fp[J];Q+=zh(s,u)&(1<<Ve)-1,u+=Ve}if(u>d){c&&Hn(0);break}o&&l(h+131072);var pe=h+$e;if(h<Q){var Ie=r-Q,Me=Math.min(Q,pe);for(Ie+h<0&&Hn(3);h<Me;++h)t[h]=n[Ie+h]}for(;h<pe;++h)t[h]=t[h-Q]}}e.l=p,e.p=ye,e.b=h,e.f=f,p&&(f=1,e.m=v,e.d=g,e.n=m)}while(!f);return h!=t.length&&a?e_(t,0,h):t.subarray(0,h)};var i_=new bn(0);var s_=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&Hn(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},r_=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function Aa(s,e){var t=s_(s);return t+8>s.length&&Hn(6,"invalid gzip data"),n_(s.subarray(t,-8),{i:2},e&&e.out||new bn(r_(s)),e&&e.dictionary)}var a_=typeof TextDecoder<"u"&&new TextDecoder,o_=0;try{a_.decode(i_,{stream:!0}),o_=1}catch{}function Gh(s,e){if(e===rh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===br||e===ba){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===br)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Bc=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=bi.extractUrlBase(e);a=bi.resolveURL(l,this.path)}else a=bi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ur(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(f){t(f),r.manager.itemEnd(e)},o)}catch(f){o(f)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Mp){try{a[Ye.KHR_BINARY_GLTF]=new hu(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new bu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){let u=r.extensionsUsed[f],h=r.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:a[u]=new jh;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[u]=new uu(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[u]=new fu;break;case Ye.KHR_MESH_QUANTIZATION:a[u]=new du;break;default:h.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function c_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qh=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,f=new de(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],Bt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Wi(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ca(f),l.distance=u;break;case"spot":l=new oa(f),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},jh=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){let i=[];e.color=new de(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Bt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(i)}},Yh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(o,o)}return Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Bt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,wt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(o[0],o[1],o[2],Bt),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nu=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(o[0],o[1],o[2],Bt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,wt)),Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},au=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ou=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},cu=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,f=i.count,u=i.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,u,h,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(f*u);return a.decodeGltfBuffer(new Uint8Array(p),f,u,h,i.mode,i.filter),p})})}else return null}},lu=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Tn.TRIANGLES&&l.mode!==Tn.TRIANGLE_STRIP&&l.mode!==Tn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(f=>(c[l]=f,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let f=l.pop(),u=f.isGroup?f.children:[f],h=l[0].count,p=[];for(let g of u){let v=new Ue,m=new L,d=new St,_=new L(1,1,1),x=new ps(g.geometry,g.material,h);for(let b=0;b<h;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),x.setMatrixAt(b,v.compose(m,d,_));for(let b in c)if(b==="_COLOR_0"){let T=c[b];x.instanceColor=new Hi(T.array,T.itemSize,T.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);mt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return f.isGroup?(f.clear(),f.add(...p),f):p[0]}))}},Mp="glTF",Ea=12,vp={JSON:1313821514,BIN:5130562},hu=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ea,r=new DataView(e,Ea),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===vp.JSON){let l=new Uint8Array(e,Ea+a,o);this.content=n.decode(l)}else if(c===vp.BIN){let l=Ea+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},uu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let f in a){let u=mu[f]||f.toLowerCase();o[u]=a[f]}for(let f in e.attributes){let u=mu[f]||f.toLowerCase();if(a[f]!==void 0){let h=n.accessors[e.attributes[f]],p=Sr[h.componentType];l[u]=p.name,c[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(u,h){i.decodeDracoFile(f,function(p){for(let g in p.attributes){let v=p.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(p)},o,l,Bt,h)})})}},fu=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},du=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},zc=class extends di{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,f=i-t,u=(n-t)/f,h=u*u,p=h*u,g=e*l,v=g-l,m=-2*p+3*h,d=p-h,_=1-m,x=d-h+u;for(let b=0;b!==o;b++){let T=a[v+b+o],w=a[v+b+c]*f,E=a[g+b+o],R=a[g+b]*f;r[b]=_*T+x*w+m*E+d*R}return r}},l_=new St,pu=class extends zc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return l_.fromArray(r).normalize().toArray(r),r}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xp={9728:Ot,9729:Jt,9984:zo,9985:dr,9986:ws,9987:Nn},_p={33071:Vn,33648:Zs,10497:Xn},Vh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h_={CUBICSPLINE:void 0,LINEAR:us,STEP:hs},Wh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function u_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new jn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),s.DefaultMaterial}function Is(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ii(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function f_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,f=e.length;l<f;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,f=e.length;l<f;l++){let u=e[l];if(n){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(h)}if(i){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(h)}if(r){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let f=l[0],u=l[1],h=l[2];return n&&(s.morphAttributes.position=f),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function d_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function p_(s){let e,t=s.extensions&&s.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xh(t.attributes):e=s.indices+":"+Xh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xh(s.targets[n]);return e}function Xh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function gu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function m_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var g_=new Ue,bu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new c_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new _s(this.options.manager):this.textureLoader=new ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ur(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Is(r,o,i),ii(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,f]of a.children.entries())r(f,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(bi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Vh[i.type],o=Sr[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new yt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Vh[i.type],l=Sr[i.componentType],f=l.BYTES_PER_ELEMENT,u=f*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(p&&p!==u){let d=Math.floor(h/p),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,x=t.cache.get(_);x||(v=new l(o,d*p,i.count*p/f),x=new ar(v,p/f),t.cache.add(_,x)),m=new or(x,c,h%p/f,g)}else o===null?v=new l(i.count*c):v=new l(o,h,i.count*c),m=new yt(v,c,g);if(i.sparse!==void 0){let d=Vh.SCALAR,_=Sr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,T=new _(a[1],x,i.sparse.count*d),w=new l(a[2],b,i.sparse.count*c);o!==null&&(m=new yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=T.length;E<R;E++){let A=T[E];if(m.setX(A,w[E*c]),c>=2&&m.setY(A,w[E*c+1]),c>=3&&m.setZ(A,w[E*c+2]),c>=4&&m.setW(A,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||o.name||"",f.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(f.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return f.magFilter=xp[h.magFilter]||Jt,f.minFilter=xp[h.minFilter]||Nn,f.wrapS=_p[h.wrapS]||Xn,f.wrapT=_p[h.wrapT]||Xn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Ot&&f.minFilter!==Jt,i.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let h=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(c).then(function(u){return new Promise(function(h,p){let g=h;t.isImageBitmapLoader===!0&&(g=function(v){let m=new Ct(v);m.needsUpdate=!0,h(m)}),t.load(bi.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),ii(u,a),u.userData.mimeType=a.mimeType||m_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new hr,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new lr,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return jn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ye.KHR_MATERIALS_UNLIT]){let u=i[Ye.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new de(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Bt),o.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,wt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=At);let f=r.alphaMode||Wh.OPAQUE;if(f===Wh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,f===Wh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Qt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Qt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Qt){let u=r.emissiveFactor;o.emissive=new de().setRGB(u[0],u[1],u[2],Bt)}return r.emissiveTexture!==void 0&&a!==Qt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,wt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ii(u,r),t.associations.set(u,{materials:e}),r.extensions&&Is(i,u,r),u})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return yp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],f=p_(l),u=i[f];if(u)a.push(u.promise);else{let h;l.extensions&&l.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=yp(new Nt,l,t),i[f]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let f=a[c].material===void 0?u_(this.cache):this.getDependency("material",a[c].material);o.push(f)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),f=c[c.length-1],u=[];for(let p=0,g=f.length;p<g;p++){let v=f[p],m=a[p],d,_=l[p];if(m.mode===Tn.TRIANGLES||m.mode===Tn.TRIANGLE_STRIP||m.mode===Tn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Kr(v,_):new gt(v,_),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Tn.TRIANGLE_STRIP?d.geometry=Gh(d.geometry,ba):m.mode===Tn.TRIANGLE_FAN&&(d.geometry=Gh(d.geometry,br));else if(m.mode===Tn.LINES)d=new Zr(v,_);else if(m.mode===Tn.LINE_STRIP)d=new ms(v,_);else if(m.mode===Tn.LINE_LOOP)d=new Qr(v,_);else if(m.mode===Tn.POINTS)d=new gs(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&d_(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),ii(d,r),m.extensions&&Is(i,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Is(i,u[0],r),u[0];let h=new Vt;r.extensions&&Is(i,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(kn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new gi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,f=a.length;l<f;l++){let u=a[l];if(u){o.push(u);let h=new Ue;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jr(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],f=[];for(let u=0,h=i.channels.length;u<h;u++){let p=i.channels[u],g=i.samplers[p.sampler],v=p.target,m=v.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",_)),l.push(g),f.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(u){let h=u[0],p=u[1],g=u[2],v=u[3],m=u[4],d=[];for(let x=0,b=h.length;x<b;x++){let T=h[x],w=p[x],E=g[x],R=v[x],A=m[x];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let M=n._createAnimationTracks(T,w,E,R,A);if(M)for(let I=0;I<M.length;I++)d.push(M[I])}let _=new xs(r,void 0,d);return ii(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,f=o.length;l<f;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let f=l[0],u=l[1],h=l[2];h!==null&&f.traverse(function(p){p.isSkinnedMesh&&p.bind(h,g_)});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let f;if(r.isBone===!0?f=new cr:l.length>1?f=new Vt:l.length===1?f=l[0]:f=new mt,f!==l[0])for(let u=0,h=l.length;u<h;u++)f.add(l[u]);if(r.name&&(f.userData.name=r.name,f.name=a),ii(f,r),r.extensions&&Is(n,f,r),r.matrix!==void 0){let u=new Ue;u.fromArray(r.matrix),f.applyMatrix4(u)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!i.associations.has(f))i.associations.set(f,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(f);i.associations.set(f,{...u})}return i.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Vt;n.name&&(r.name=i.createUniqueName(n.name)),ii(r,n),n.extensions&&Is(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let f=0,u=c.length;f<u;f++)r.add(c[f]);let l=f=>{let u=new Map;for(let[h,p]of i.associations)(h instanceof sn||h instanceof Ct)&&u.set(h,p);return f.traverse(h=>{let p=i.associations.get(h);p!=null&&u.set(h,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];Yi[r.path]===Yi.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(o);let l;switch(Yi[r.path]){case Yi.weights:l=Yn;break;case Yi.rotation:l=Kn;break;case Yi.translation:case Yi.scale:l=$n;break;default:n.itemSize===1?l=Yn:l=$n;break}let f=i.interpolation!==void 0?h_[i.interpolation]:us,u=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){let g=new l(c[h]+"."+Yi[r.path],t.array,u,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Kn?pu:zc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function b_(s,e,t){let n=e.attributes,i=new Zt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let f=gu(Sr[o.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,f=r.length;l<f;l++){let u=r[l];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){let v=gu(Sr[h.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new nn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function yp(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=mu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ze.workingColorSpace!==Bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),ii(s,e),b_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?f_(s,e.targets,t):s})}function v_(s){let e=["world.bin","world.nav","images.bin","player.bin","east.nav","west.nav","dorm3.nav"],t=new Map,n=e.reduce((c,l)=>c+s[l],0),i=0,r=0,a=!1;function o(c,l,f=!1){if(a||!e.includes(c))return;let u=document.getElementById("load"),h=document.getElementById("loading");if(!u||u.hidden||u.value>25||!h)return;t.set(c,l);let p=0;for(let g of t.values())p+=g;i=Math.max(i,p),!(!f&&p<n&&performance.now()-r<85)&&(r=performance.now(),u.value=Math.max(u.value,5+20*i/n),h.textContent=f?"网络有点慢，正在重连…":p===n?"正在展开校园…":"正在接收校园模型　"+(i/1e6).toFixed(1)+" / "+(n/1e6).toFixed(1)+" MB",p===n&&(a=!0))}return async function(l){var u;let f=s[l];if(!(f>0))throw new Error("未知场景");for(let h=0;h<3;h++){let p,g,v=new AbortController,m=()=>{clearTimeout(p),p=setTimeout(()=>v.abort(),2e4)};try{m();let d=await fetch("data/"+l,{signal:v.signal,cache:h?"reload":"default"});if(!d.ok)throw Error("HTTP "+d.status);let _;if((u=d.body)!=null&&u.getReader){let x=new Uint8Array(f);g=d.body.getReader();let b=0;for(;;){let{done:T,value:w}=await g.read();if(T)break;m(),x.set(w,b),b+=w.length,o(l,b)}if(b!==f)throw Error("资源不完整");_=x}else if(_=new Uint8Array(await d.arrayBuffer()),_.length!==f)throw Error("资源不完整");if(l!=="images.bin"&&(_[0]!==31||_[1]!==139))throw Error("场景数据格式错误");return o(l,f),_}catch(d){if(v.abort(),h===2)throw Error("校园模型下载中断，请检查网络后再试。",{cause:d});o(l,0,!0),await new Promise(_=>setTimeout(_,h?1550:500))}finally{clearTimeout(p);try{g==null||g.releaseLock()}catch{}}}}}var vu=window.__parts?v_(window.__parts):null;var Tp=[-90.843,44.287],Tr=[[-95.087,7.946],[-94.91,12.353],[-95.153,16.318],...Y.westDrive.slice(0,6),Tp,...Y.westDrive.slice(6),[16.418,97.565],[13.51,105.14],[14.229,107.511],...[[-16,-34.34],[17,-34.33],[26.95,-34.1],[27.794,-32.4],[28.002,-30.55],[29.588,-28.44],[30,-20.12],[30,-6.31],[29.1,-4.71]].map(s=>Ne(...s))],x_=[Tr[5],[-88.6,28.2],[-76.2,28.21],[-75.768,26.41],[-75.128,11.621]],__=[Tr[0],[-104.213,8.09],[-110.61,8.09]],Hc=[Tp,[-94.03,44.533],[-97.664,44.309],[-104.341,43.48],[-105.951,42.91],[-106.229,39.403],[-110.66,39.403],[-112.32,39.403]];var Ra=(s,e)=>Math.hypot(s[0]-e[0],s[1]-e[1]);function wp(s,e){let t=1/0,n,i;for(let r=1;r<s.length;r++){let a=s[r-1],o=s[r],c=o[0]-a[0],l=o[1]-a[1],f=Math.max(0,Math.min(1,((e[0]-a[0])*c+(e[1]-a[1])*l)/(c*c+l*l))),u=[a[0]+f*c,a[1]+f*l],h=Ra(u,e);h<t&&(n=r-1+f,t=h,i=u)}return{s:n,d:t,q:i}}function Sp(s){let[e,t]=s;if(t<-.1||t>136||e>74||e<-146)return;let n=wp(Tr,s);if(n.d<=3.12)return{s:n.s,path:[s,n.q]};let i,[r,a,o,c]=Y.westCourt;if(e>r-o/2&&e<r+o/2&&Math.abs(t-a)<c/2)i=Hc;else if(e<-97&&t>=36&&t<=49&&e>r+o/2)i=Hc;else if(e<=-97&&e>=-115.2&&t>5.69&&t<10.6)i=__;else if(e>=Y.pondLeft-.2&&e<Y.three+1&&t>Y.outer&&t<Y.bridgeBack+1.66)i=x_;else return;let l=wp(i,s);return{s:Tr.indexOf(i[0]),branch:i,path:[s,l.q,...i.slice(0,Math.ceil(l.s)).reverse()]}}function xu(s,e,t){var o;if(e[0]>-70&&t[0]>-70||Ra(e,t)<6.3)return;let n=Sp(e),i=Sp(t);if(!n||!i||n.branch&&n.branch===i.branch)return;if(n.s>i.s)return(o=xu(s,t,e))==null?void 0:o.reverse();if(i.s<=5||!n.branch&&!i.branch&&n.s>Tr.indexOf(Y.westDrive.at(-1))||(n.branch||i.branch)&&Ra(e,t)<14&&n.branch!==Hc&&i.branch!==Hc)return;let r=[e],a=[...n.path.slice(1),...Tr.slice(Math.floor(n.s)+1,Math.ceil(i.s)),...i.path.slice().reverse()];for(let c of a){let l=r.at(-1);if(!(Ra(l,c)<1e-5||c!==t&&Ra(l,c)<.29)){if(!s.open(c))return;if(s.clear(l,c))r.push(c);else{let f=s.route(l,c,!1);if(!f)return;r.push(...f.slice(1))}}}return r}var{abs:Ti,min:_u,max:Ca,floor:Ki,round:Ap,hypot:y_,ceil:yu}=Math,Fe=(s,e)=>y_(e[0]-s[0],e[1]-s[1]),Ai=s=>s.slice(1).reduce((e,t,n)=>e+Fe(t,s[n]),0),Tu=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t],Mu=[1,0,-1,0,1,-1,-1,1],wu=[0,1,0,-1,1,1,-1,-1],Su=class{constructor(){this.ps=[],this.fs=[]}get count(){return this.ps.length}push(e,t){let{ps:n,fs:i}=this,r=n.length;for(;r;){let a=r-1>>1;if(i[a]<=t)break;i[r]=i[a],n[r]=n[a],r=a}i[r]=t,n[r]=e}pop(){let{ps:e,fs:t}=this,n=e[0],i=e.pop(),r=t.pop(),a=e.length;if(a){let o=0;for(let c=1;c<a&&(c+1<a&&t[c+1]<t[c]&&c++,!(r<=t[c]));c=2*o+1)t[o]=t[c],e[o]=e[c],o=c;t[o]=r,e[o]=i}return n}},Ia=class{constructor(e,t){if(Object.assign(this,Wu(e)),t.length!==this.w*this.h)throw Error("Bad nav grid");this.id=e,this.out=e==="world",this.map=t}index(e,t){let n=Ap((e-this.x)/this.d),i=Ap((t-this.y)/this.d);return n>=0&&i>=0&&n<this.w&&i<this.h?i*this.w+n:-1}point(e){return[this.x+e%this.w*this.d,this.y+Ki(e/this.w)*this.d]}open([e,t]){return!!this.map[this.index(e,t)]}height([e,t]){var n;return this.id==="west"?.115+3.96*((this.story||2)-1):this.id==="east"?.096+3.96*((this.story||2)-1):this.id==="dorm3"?6.766:_n(this.id)?qu(this.id,e):this.out?(n=Xu(e,t))!=null?n:Ca(-.075,((this.map[this.index(e,t)]||12)-12)*.01):0}near([e,t],n=4){if(this.open([e,t]))return[e,t];let{x:i,y:r,w:a,h:o,d:c,map:l}=this,f=n*n,u=null;for(let h=Ca(0,yu((t-r-n)/c));h<=_u(o-1,Ki((t-r+n)/c));h++)for(let p=Ca(0,yu((e-i-n)/c));p<=_u(a-1,Ki((e-i+n)/c));p++){if(!l[h*a+p])continue;let g=(i+p*c-e)**2+(r+h*c-t)**2;g<=f&&(f=g,u=[i+p*c,r+h*c])}return u}clear(e,t,n=!0){let{map:i,w:r,d:a,x:o,y:c}=this,l=this.index(...e),f=this.index(...t);if(!i[l]||!i[f])return!1;if(l===f)return!0;let u=(t[0]-e[0])/a,h=(t[1]-e[1])/a,p=u<0?-1:1,g=h<0?-r:r,v=Ti(u),m=Ti(h),d=(.5+(l%r-(e[0]-o)/a)*p)*m,_=(.5+(Ki(l/r)-(e[1]-c)/a)*(g/r))*v,x=f%r,b=Ki(f/r);for(;l!==f;){let T=l%r!==x,w=Ki(l/r)!==b;if(T&&w&&Ti(d-_)<1e-7){if(!i[l+p]||!i[l+g])return!1;d+=m,_+=v,l+=p+g}else T&&(!w||d<_)?(d+=m,l+=p):(_+=v,l+=g);if(!i[l]||!n&&i[l]<11)return!1}return!0}move(e,t,n){let i=yu(Ca(Ti(t),Ti(n))/(this.d*.74));if(!i)return e;t/=i,n/=i;let r=e;for(let a=0;a<i;a++){let o=[r[0]+t,r[1]+n];if(this.clear(r,o)){r=o;continue}let c=[o[0],r[1]],l=[r[0],o[1]];if(Ti(t)>1e-7&&this.open(c))r=c;else if(Ti(n)>1e-7&&this.open(l))r=l;else break}return r}route(e,t,n=!0){if(!e||!t||!this.open(e)||!this.open(t))return null;if(this.out){if(n){let R=xu(this,e,t);if(R)return R}let w=R=>R[1]>Y.back&&R[1]<Y.rear+3.4&&Math.abs(R[0]-Y.pass)<1.46,E=R=>R[1]>Y.outer&&R[1]<Y.front&&R[0]>Y.end&&R[0]<Y.east;if(w(e)&&E(t)||w(t)&&E(e)){let R=[Y.pass,Y.outer+1.49];if(this.clear(e,R)&&this.clear(R,t))return[e,R,t]}}if(this.clear(e,t,!this.out))return[e,t];let{map:i,w:r,d:a}=this,o=this.index(...e),c=this.index(...t);if(o===c)return[e,t];let l=this.out&&!Li(e)&&!Li(t),f=this.out,u=c%r,h=Ki(c/r),p=Mu.map((w,E)=>w+r*wu[E]),g=new Su,v=[],m=[],d=w=>{v[w]=new Int32Array(8192),m[w]=new Uint8Array(8192)};d(o>>13),v[o>>13][o&8191]=1,g.push(o,0);let _=!1;for(;g.count;){let w=g.pop();if(w===c){_=!0;break}let E=v[w>>13][w&8191];if(E<0)continue;v[w>>13][w&8191]=-1;let R=w%r,A=Ki(w/r);for(let M=0;M<8;M++){let I=w+p[M],O=i[I];if(!O||M>3&&(!i[w+Mu[M]]||!i[w+r*wu[M]]))continue;let U=I>>13,G=I&8191;v[U]||d(U);let F=v[U][G];if(F<0)continue;let B=E+(M<4?10:14);if(f&&O<11&&(B+=6),l&&A>=(Y.front-this.y)/a-1&&A<=(Y.back-this.y)/a+1&&Li(this.point(I))&&(B+=186),(!i[I-1]||!i[I+1]||!i[I-r]||!i[I+r])&&(B+=4),F&&F<=B)continue;v[U][G]=B,m[U][G]=M;let K=Ti(u-R-Mu[M]),z=Ti(h-A-wu[M]);g.push(I,B+(10*Ca(K,z)+4*_u(K,z))*1.16)}}if(!_)return null;let x=[t];for(let w=c;w!==o;)x.push(this.point(w)),w-=p[m[w>>13][w&8191]];x.push(this.point(o),e),x.reverse();let b=[e],T=0;for(;T<x.length-1;){let w=T+1,E=!f||i[this.index(...x[T])]<11;for(let R=T+2;R<x.length&&!(!this.clear(x[T],x[R],E)||(w=R,E&&f&&i[this.index(...x[R])]>=11));R++);Fe(x[T],x[w])>1e-6&&b.push(x[w]),T=w}return b}};var Au={world:[6048060],classroom:[230197],dorm:[140641],gym:[150402],hall:[166910],canteen:[136004],images:[59933,36490,46687,35365,91178,19671,20001,218686,37376,31235,343102,307155,45866,164754,105332,22494,183520,16630,273851,48343,30580,73298,5632,32929,25711,64384,357810,26566,293216,29959,26923,29064,48210,51237,34130,55162,55883,130547,29966,17391,43415,48881,30531,21076,81116,19153,143706,40011,212352,206898,93956,36986,33187,55160,133285,27922,62836,19078,58638,12119,66607,43600,41452,22751,50868,71453,20457,35496],names:["bark","bulletin_board","garden_paver","gate_plaque_vert","plaza_granite","leaf_green","leaf_flame","boardwalk_planks","boardwalk_planks_bump","dorm_wall_tile","plaza_red_brick","plaza_red_brick_bump","banner_dream","facade_mosaic_tile","facade_mosaic_bump","ac_unit","corridor_terrazzo","corridor_terrazzo_bump","old_plaques","west_tiles","parterre0","west_floor","wire_squares","parterre1","parterre2","access","arc_walk","floorboard","soccer_turf","gym_banner","gym_sign","pool_banner","pool_water","tennis_court","dining_banner","fan_stones","track_rubber","track_rubber_bump","track_banner","desk_wood","clock_face","red_brick_school","drink_cooler","room306","period_sundries","railing_pine","old_backcloth","card_box","back_wall_motto","classchalk","classroom_front_board","ceiling_grid","class_sign_12","banner_sweat","times","card_diary","card_course","ac_indoor","bunk_pattern","escape_window_sign","oldfloor","card_hang","gym_interior_banner","gym_scoreboard","card_ticket","canteen_menu_strip","steel_tray","card_tag"]};var w_=()=>new Promise(s=>requestAnimationFrame(s)),S_=s=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s);let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t};async function Pa(s){var t;if(window.__campusNet)return window.__campusNet.read(s);if(vu)return vu(s);if((t=window.__atlas)!=null&&t[s])return S_(window.__atlas[s]);let e=await fetch("data/"+s);if(!e.ok)throw Error("缺少场景文件 "+s);return new Uint8Array(await e.arrayBuffer())}var Cp,Eu=[];async function T_(){var t;let s=await Pa("images.bin"),e=0;Cp=(((t=window.__campusNet)==null?void 0:t.sizes)||Au.images).map(n=>{let i=s.subarray(e,e+n);return e+=n,i})}var A_=Promise.all([Oc.ready,T_()]);async function Ep(s,e=!1){return s<0?null:(Eu[s]||(Eu[s]=new Promise((t,n)=>{let i=Cp[s],r=URL.createObjectURL(new Blob([i],{type:i[0]===137?"image/png":"image/jpeg"}));new _s().load(r,a=>{URL.revokeObjectURL(r),a.flipY=!1,a.wrapS=a.wrapT=Xn,e||(a.colorSpace=wt),a.name=Au.names[s],t(a)},void 0,()=>{URL.revokeObjectURL(r),n(Error("场景纹理加载失败 "+s))})})),Eu[s])}async function Ip(){return await new Bc().parseAsync(Aa(await Pa("player.bin")).buffer,"")}function E_(s,e,t,n){let[i,r,a,o,c,l,f]=t,u=new Uint8Array(a*c*4),h=new Int32Array(u.buffer),p=new Int8Array(u.buffer);n?n(u,a,c,s.subarray(e,e+l)):Oc.decodeVertexBuffer(u,a,c*4,s.subarray(e,e+l));let g=new Float32Array(a*3),v=new Int8Array(a*3),m=c>4?new Float32Array(a*2):null,d=r<0?new Uint8Array(a):null;for(let T=0;T<a;T++){let w=T*c,E=T*3;g[E]=h[w]/2048,g[E+1]=h[w+1]/2048,g[E+2]=h[w+2]/2048,v[E]=p[4*w+12],v[E+1]=p[4*w+13],v[E+2]=p[4*w+14],d&&(d[T]=u[w*4+15]),m&&(m[T*2]=h[w+4]/8192,m[T*2+1]=h[w+5]/8192)}let _=a<65536?new Uint16Array(o):new Uint32Array(o);Oc.decodeIndexBuffer(new Uint8Array(_.buffer),o,_.BYTES_PER_ELEMENT,s.subarray(e+l,e+l+f));let x=new Nt,b=yt;return x.setAttribute("position",new b(g,3)),x.setAttribute("normal",new b(v,3,!0)),m&&x.setAttribute("uv",new b(m,2)),d&&(x.setAttribute("color",new b(new Uint8Array(a*3),3,!0)),x.userData.palette=d),x.setIndex(new b(_,1)),x.computeBoundingBox(),x.computeBoundingSphere(),x}function R_(s,e,t){let n=new Uint8Array(s.length*3),i=new de(16773593);s.forEach(([r,a],o)=>{let c=new de().fromArray(a);t===2&&c.lerp(i,.065),t===1&&c.offsetHSL(0,.055,0);for(let l=0;l<3;l++)n[3*o+l]=Math.round(255*c.toArray()[l])});for(let r of e){let{attributes:a,userData:o}=r.geometry,c=o.palette,l=a.color.array;for(let f=0;f<c.length;f++){let u=c[f]*3;l[3*f]=n[u],l[3*f+1]=n[u+1],l[3*f+2]=n[u+2]}a.color.needsUpdate=!0}}async function Pp(s,e=()=>{}){if(!_n(s))return Rp(s,e);let t=[0,0],n=(u,h)=>Rp(u,p=>{t[h]=p,e((t[0]+t[1])*.5)}),[i,r]=await Promise.all([n("gym",0),n("hall",1)]),a=new Vt,[o,c,l]=ri;r.root.position.set(o,l,-c),a.add(i.root,r.root);let f=u=>{u==="hall"?a.position.set(-o,-l,c):a.position.set(0,0,0),a.updateMatrixWorld(!0)};return f(s),{root:a,levels:{gym:i.nav,hall:r.nav},nav:s==="gym"?i.nav:r.nav,selectCourt:f,relics:[...i.relics,...r.relics],color(u){i.color(u),r.color(u)},cull(){},dispose(){i.dispose(),r.dispose()}}}async function Rp(s,e){let t=s==="world"?["east","west","dorm3"]:[],[n,i,,...r]=await Promise.all([Pa(s+".bin"),Pa(s+".nav"),A_,...t.map(F=>Pa(F+".nav"))]);e(.22);let a=new Ia(s,Aa(i)),o={};t.forEach((F,B)=>{o[F]=new Ia(F,Aa(r[B]))});let c=Array.isArray(n),l=c?n:[n],f=c?window.__campusNet.unpack:null,u=F=>{let B=Aa(F),K=new DataView(B.buffer,B.byteOffset,4).getUint32(0,!0),{mats:z,manifest:Q}=JSON.parse(new TextDecoder().decode(B.subarray(4,4+K)));return{src:B,mats:z,manifest:Q,start:K+4}},h=u(l[0]),p=h.mats,g=[],v=Promise.all(p.map(async([F,B,K,z,Q,re,le,ye])=>{let Re=new jn({name:F,color:new de().fromArray(B),roughness:K,metalness:z,side:At,emissive:new de().fromArray(re),transparent:!!Q,opacity:B[3]});return le>=0&&(Re.map=await Ep(le)),ye>=0&&(Re.bumpMap=await Ep(ye,!0),Re.bumpScale=/Tile|Brick/.test(F)?.007:.0045),Re}));e(.46);let m=new Vt,d=[],_=[],x=[],b=[],T=[];m.name=s;let w=performance.now();for(let F=0;F<l.length;F++){F&&(h=u(l[F]));let{src:B,start:K,manifest:z}=h,Q=K;for(let re=0;re<z.length;re++){let le=z[re];g.push(le),d.push(E_(B,Q,le,f)),Q+=le[5]+le[6],re%3===0&&performance.now()-w>30&&(e(.46+.42*(F+re/z.length)/l.length),await w_(),w=performance.now())}if(Q!==B.length)throw Error("场景数据不完整");h=null,l[F]=null}let E=await v,R=new Map,A={classroom:[7,11,12],dorm:[5,11,12],canteen:[4,11,12],gym:[4,11,12],hall:[4,11,12]};function M(F,B){var K;if(!((K=A[s])!=null&&K.includes(F)))return E[B];if(!R.has(B)){let z=E[B].clone();z.userData.beyondWindow=!0,R.set(B,z)}return R.get(B)}for(let F=1;F<=3;F++)E[-F]=new jn({name:F===2?"Hill paint":"Paint "+F,vertexColors:!0,side:At,roughness:.73});for(let F=0;F<g.length;F++){let[B,K]=g[F],z=new gt(d[F],M(B,K));z.name=B+"__"+z.material.name,z.userData.tag=B,B===96&&(T.push(z),z.visible=!1),B===97&&b.push(z),K<0&&_.push(z),K===-3&&x.push(z),m.add(z),z.matrixAutoUpdate=!1}let I=-1;function O(F){F!==I&&(I=F,R_(p,_,F))}O(2),e(.92);function U(F,B=2){for(let K of x)K.visible=K.geometry.boundingBox.distanceToPoint(F)<(B===2?290:B===1?152:104)}function G(){m.traverse(F=>{F.geometry&&F.geometry.dispose(),F.material&&F.material.dispose()})}return{root:m,nav:a,color:O,cull:U,dispose:G,levels:o,relics:b,tableau:T}}var Lp=([s,e,t])=>[38.4+s*.982287+t*.187381,e,-138.3+s*.187381-t*.982287],tt=(s,e,t,n)=>["world",Lp(s),Lp(e),t,n],Gc={crossway:["world",[-77.483,1.67,-2.875],[-69.483,1.6854,-2.893],54.142,8,.014],covered:["world",[-74.837,1.714,-16.281],[-79.1418,2.4399,-24.1847],71.14,9,.014],poolArc:["world",[-96.947,2.001,-16.97],[-80.9694,6.6494,-17.8155],67.8,16,.014],lotusEast:["world",[-56.124,1.727,-20.313],[-47.269,-.481,-15.697],43.94,9,.014],lotusWest:["world",[-47.82,1.717,-25.823],[-54.526,.493,-18.141],54.25,13,.012],pondWalk:["world",[-80.778,1.575,-20.912],[-82.0725,-.836,-27.7913],57.13,6,.014],fishTiny:["world",[-52.262,1.624,-20.807],[-53.583,-.298,-18.697],36.42,3.1,.012],pondBack:["world",[-92.996,1.585,-25.26],[-83.1834,2.099,-12.207],45.023,16.33,.014],pondNear:["world",[-92.891,1.643,-29.679],[-82.5084,-.2866,-16.3951],37.792,16.86,.014],...Pc,fromLanding:["world",[-81.382,4.215,-19.723],[-79.8302,2.145,-10.8578],69.857,9,.014],oldclass:["world",[-77.81,1.68,-9.653],[-84.66,1.53,-6.473],71,6.531,.11],audAir:["world",[-51,46,53],[-124,6.3,-3],42,70,.325],stage:["world",[-123.81,1.708,-.83],[-139.6,3.274,-.83],53,13.21,.31],audDoor:["world",[-103.591,1.768,-7.218],[-115.64,2.167,-8.155],67,10.312,.2],railSeat:["world",[-85.748,.641,-2.345],[-89.6748,.2135,-6.9934],43.106,6.1,.009],railRoad:["world",[-86.311,1.533,-1.811],[-90.9965,.9748,-8.6392],34.168,8.3,.009],lastDesk:["world",[-85.49,1.628,-3.293],[-89.1,.525,-1.658],50,3.55,.075],turn:["world",[-38.95,1.683,-4.233],[-48.54,1.694,-.413],63,6.541,.09],cricket:tt([-4.09,1.856,61.482],[70.722,8.092,167.824],49,154),stream:["world",[65.3,30.24,1.14],[47.24,.726,30.1],52,41],birds:tt([66.4,14.36,-84.2],[54,7.14,-32.74],51,61),netOver:tt([-61.74,25.82,-26.4],[-86,1,6.87],48,39),hallroof:["hall",[-10.02,1.71,13.62],[3.81,6.6,-19.642],61,31],table:["canteen",[-11.79,1.744,10.89],[-8.66,1.246,-4.28],64,8.41],frombridge:["world",[-45.74,7.961,-48.91],[-30,6.571,-56.91],68,16],oncourt:tt([-21.9,1.725,-28.556],[33.1,7.84,8.68],57,36),memory_classroom:["classroom",[2.479,1.173,4.016],[2.586,.792,3.741],31,.511,.46],memory_dorm:["dorm",[-1.608,1.907,-4.482],[-1.946,1.545,-4.529],25,.47,.46],memory_canteen:["canteen",[.149,1.452,-9.861],[.128,1.106,-10.12],31,.441,.46],memory_hall:["hall",[-11.943,.893,-8.072],[-12.241,.446,-7.972],29,.54,.46],memory_gym:["gym",[8.871,.732,10.16],[9.018,.578,10.34],40,.257,.46],memory_lake:["world",[37.822,1.826,24.483],[37.103,1.204,24.27],32,.95,.46],landing:["world",[40.36,1.71,-43.9],[40.4,4.041,-49.32],62,4.1],upward:["world",[42.51,3.68,-49.4],[42.38,6,-42.23],65,4.27],deck:["world",[45.58,9.61,-44.16],[35.67,10.68,-44.04],64,7.71],weir:["world",[47.5,1.714,-63.86],[39.18,6.1,-46.6],68,14.24],weir2:["world",[48.7,1.61,-60.63],[40.123,5.61,-48.61],67,13.9],wan:["world",[29.23,1.646,-62.83],[41.4,7.833,-45.14],57,15.57],upfloor:tt([-47.122,8.39,64.4],[-47.45,8.35,71.01],70,4.65),window306:tt([-46.56,8.391,67.42],[-48.91,8.358,67.677],71,1.57),across:tt([-44.761,8.41,55.903],[-26.12,8.644,55.722],65,11.01),view3:tt([-23.31,8.38,55.525],[37,2,59],57,53),store:tt([-34.22,1.68,39.65],[-34.23,2.71,47.474],61,7.61),dining:tt([-48.259,1.708,-37.22],[-49.7,4.293,-9.253],51,26.73),net:tt([-82.46,1.74,-10.97],[-89,3.58,9.37],59,23),fit:tt([-13.51,1.54,33.16],[-20.4,2.7,40.26],61,10.13),big:["hall",[-10.21,1.88,16.2],[5.07,4.62,-9.81],59,19.4],play:["gym",[-12.4,1.872,9.47],[3.12,2.63,-5.3],62,13.3],rice:["canteen",[-2.73,1.85,10.79],[-.65,1.86,-8],54,12.6],bak:["classroom",[-2.28,1.74,-3.856],[.66,1.525,4.55],63,5.23],passage:["classroom",[-5.374,1.657,10.619],[-4.899,1.446,2.12],65,5.41],cls:["classroom",[-5.178,1.651,3.427],[-4.916,1.488,-5.224],63,6.15],out:["dorm",[2.33,1.59,5.24],[-1.23,1.55,3.67],67,3.01],wash:["dorm",[-.525,1.584,-3.676],[-.71,1.381,-6.32],80,2.275],sink:["dorm",[.32,1.56,-5.938],[-1.68,1.29,-4.644],73,2.1],main:["world",[.41,3.77,45.67],[0,13.76,-7.89],49,49],liu:["world",[52.7,1.644,35.61],[35,4.55,21.13],51,17.9],pondview:["world",[27,1.69,-62.21],[41.4,8.833,-45.43],67,17.82],fromdorm:tt([-18.1,17.22,61.1],[26,6,21.3],52,48),shot:tt([-13.68,1.634,-32.515],[23,5.72,26],52,35),score:tt([-22.617,2.18,-30.64],[30,7,15.81],50,49),pview:tt([83.48,1.74,-76.98],[50,7.24,-23.33],52,41),lm:["world",[52.7,1.644,35.61],[35,4.55,21.13],51,17.9],lake:["world",[54,1.713,36.73],[39.5,4.93,20.41],61,20],garden:["world",[62.14,1.789,31.97],[45,4.73,25],59,15.3],wbank:["world",[57.15,2.02,28],[39,3,24.8],49,16.35],reflection:["world",[45.2,1.63,33.36],[39,5.11,21.7],54,11.04],pier:["world",[53.31,2.15,27.98],[39.29,3.21,24.6],58,13.8],farpond:["world",[63.368,1.66,14.28],[49.23,2.92,29.81],58,18],pav:["world",[36,1.71,42.86],[56.3,2.24,43.36],61,13],walk:tt([-14.7,1.82,65],[-46,6.2,70],60,26),dormair:tt([36.1,9.31,65.11],[-27,9,112],52,89),dooryard:tt([-29.43,1.75,69.08],[-45.21,7.87,71.21],66,14),endline:tt([53.23,2.43,85],[-21,8.31,143],50,75),tourn:tt([28,1.68,41.5],[-49,11.67,73],46,77),court:tt([-11.2,1.63,-30.41],[4.5,4.3,7],61,33),rings:tt([-20.2,2.41,-11],[41,8,0],50,40),west:tt([23.22,1.65,-22],[-39.11,4.37,13],54,40),gs:tt([32.3,1.78,-21.87],[39.58,6,2.5],60,17),dive:tt([86.02,2.87,-78.13],[54.7,8.63,-26.72],53,30),shade:tt([49,1.84,-39.7],[78,3.53,-65.1],63,24),air:tt([-21,74,-91],[12,1.44,31],56,121),clock:tt([-6,1.82,11],[29,5.2,81.7],54,59),sidefield:tt([82.1,4.1,114],[3,9,117],49,80),football:tt([41,1.62,117.6],[45,8,241],60,92),tshirt:tt([30.7,1.94,102.6],[-4.2,5,18],48,73),lunch:tt([-26.7,1.7,-11.71],[-33,3.73,6.55],59,15),steps:["world",[28.7,1.63,-62.3],[42,7.37,-45.28],60,18],stair:["world",[49.1,1.69,-60.68],[40,8.18,-46],61,15],pondst:["world",[21.78,1.87,-56.68],[40,6.6,-47],57,17],red:["world",[-19.55,1.77,-55.06],[-34,3.31,-54],59,13.5],red2:["world",[-22,5.69,-45.38],[-34,3.7,-56],60,15],team:["world",[-80.18,1.74,-1.793],[-84.36,2.45,-3.483],57,3.66],dome:["world",[3.5,2.31,-102],[-.5,14.3,-71],54,32],gate:["world",[0,2.11,79.66],[0,10.034,7],49,42,.235],square:["world",[-1,3.25,41],[0,14.3,-6],53,47],foyer:["world",[-18,2.26,18],[4,10.62,-13],57,24],patio:["world",[2,2.02,-35.6],[2,7,-63.75],59,26],roof:["world",[-91,95,126],[2,7,-46],49,164],all:["world",[204,265,218],[25,7,-91],51,409],quad:["plaza",[.4,3.3,47],[0,15.1,-6],49,55],front:["plaza",[-7.2,2.4,24.1],[2.4,11.65,-14],52,37],leaf:["plaza",[-13.7,3.3,32.2],[1.6,13,-7],55,44],side:["plaza",[12.15,3.85,30.3],[-3,12.4,-10],50,42],school:["plaza",[0,3.1,40],[0,13,-12],46,54],room:["classroom",[-2.76,1.76,4.12],[.39,1.54,-2.3],59,6],study:["classroom",[2.61,1.61,3.95],[-.41,1.32,-3.65],58,5],tower:["plaza",[-16,2,29],[3,12,-9],53,45],bunk:["dorm",[-.487,2.162,-.141],[1.382,1.309,-2.051],61,2.639],bed:["dorm",[.03,1.59,3.32],[0,1.45,-2.3],66,4.5]};var{min:Ps,max:Ei,sin:Vc,cos:Wc,hypot:Dp,atan2:Xc,abs:Up,PI:Fp,sqrt:Np}=Math,Yt=(s,e,t)=>Ei(e,Ps(t,s)),Ls=s=>Xc(Vc(s),Wc(s)),Ri=(s,e)=>1-Math.exp(-s*e),kp=L,C_={dorm:5.5,classroom:8.6,gym:15,hall:19,canteen:12},I_={west:37,dorm3:38,east:39,world:61,dorm:7.1,classroom:10.6,gym:24,hall:31,canteen:20},Ru=class{constructor(e){this.model=e.scene;let t=this.object=new Vt;this.model.traverse(o=>{o.isMesh&&(o.receiveShadow=!0,o.castShadow=!1,o.frustumCulled=!1)});let n=document.createElement("canvas");n.width=n.height=96;let i=n.getContext("2d"),r=i.createRadialGradient(48,48,2,48,48,48);r.addColorStop(0,"#301f31b0"),r.addColorStop(.6,"#33263257"),r.addColorStop(1,"#33273100"),i.fillStyle=r,i.fillRect(0,0,96,96),this.shadow=new gt(new Fn(.91,.66),new Qt({map:new bs(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),this.shadow.rotation.x=-Fp/2,this.shadow.position.y=.035,t.add(this.model,this.shadow);let a=this.mixer=new ua(this.model);this.actions=[0,1,2,3,4].map(o=>a.clipAction(na.subclip(e.animations[0],"clip"+o,o*24,o*24+24,24))),this.i=-1,this.angle=0}step(e,t,n,i,r,a,o){let c=this.object;c.visible=a,a&&(this.angle+=Ls(i-this.angle)*Ri(e,15),this.shadow.visible=r!==3,c.position.set(t[0],n+.014,-t[1]),c.rotation.y=Fp-this.angle,r!==this.i&&(this.i!==-1&&this.actions[this.i].fadeOut(.16),this.i=r,this.actions[r].reset().setEffectiveTimeScale([.48,1.4,2.09,.6,1.1][r]).fadeIn(.15).play()),this.mixer.update(e))}},qc=class{constructor(e,t,n){this.settings=t,this.progress=n,this.zone="",this.p=[0,-44],this.yaw=0,this.pitch=0,this.photo=null,this.route=null,this.motion=0,this.mileage=0,this.shadowDist=0,this.moveYaw=0,this.viewDist=0,this.waveUntil=0,this.time=0,this.swap=0,this.A=new Ic(e,t.quality),this.A.camera.near=.09,this.target=new kp,this.gaze=new kp,this.resize()}get out(){return this.zone==="world"}get openAir(){return this.out||this.zone==="west"||this.zone==="east"||this.zone==="dorm3"}get level(){return this.zone==="east"||this.zone==="west"?this.nav.story||2:this.zone==="dorm3"?3:1}get nav(){return this.env.levels[this.zone]||this.env.nav}async boot(){let e=Ip();await this.load("world"),this.student=new Ru(await e),this.student.object.visible=!1,this.A.scene.add(this.student.object),this.place(ft.front),this.update(0,{})}async load(e){var r;if(this.zone===e)return;if(_n(e)&&((r=this.env)!=null&&r.selectCourt)){this.zone=e,this.env.selectCourt(e),this.shadowDist=0;return}let t=this.A,i=(e==="world"||e==="west"||e==="dorm3"||e==="east")&&this.world?this.world:await Pp(e,this.progress);if(this.env===i){this.zone=e,this.shadowDist=0;return}e==="world"&&(this.world=i),this.env&&(t.scene.remove(this.env.root),this.env!==this.world&&this.env.dispose()),this.env=i,this.zone=e,t.materials.clear(),t.outdoor=this.openAir,t.prepare(i.root),t.scene.add(i.root),this.light()}get viewHour(){var e,t;return(t=(e=this.photo)==null?void 0:e.hour)!=null?t:this.settings.hour}light(){if(this.env.color(this.settings.style),this.A.lights(this.settings.style,this.viewHour),this.zone==="canteen"&&this.mealFloor===2){let e={YellowTable:5944258,CounterOrange:4483203,PillarGreen:13755875};for(let t of this.A.materials)e[t.name]&&t.color.set(e[t.name])}this.shadowDist=0}resize(){let e=innerWidth||900,t=innerHeight||580,n=this.settings.quality,i=this.albumUI&&this.photo&&e/t<.84&&t>=520;if(this.showMount=!!(i&&this.mount!==!1),this.albumUI&&(document.body.classList.toggle("printMode",this.showMount),document.body.classList.toggle("canMount",!!i)),this.showMount){let c=Pc[this.photo.key]||["lastDesk","railSeat","railRoad","crossway","covered","poolArc","pondBack","pondNear","schoolLane","fromLanding","lotusEast","lotusWest","pondWalk","fishTiny"].includes(this.photo.key)?1.3333333333333333:1.65;e=Math.round(Math.min(innerWidth-29,innerHeight*.84-20,innerHeight*.516*c)),t=Math.round(e/c),document.body.style.setProperty("--frameW",e+"px"),document.body.style.setProperty("--frameH",t+"px")}let r=[516e3,107e4,245e4][n],a=Ps(Np(r/(e*t)),Ei(1,Ps(devicePixelRatio,2))*(n===0?.85:n===2?1.2:1)),o=this.showMount?Ps(Np(r/(e*t)),n===2?5:n===0?2:3.75):a;this.A.resize(Ei(2,Math.round(e*o)),Ei(2,Math.round(t*o))),this.aspect=e/t,this.shadowDist=0}quality(e){let t=this.A;this.settings.quality=t.quality=e,t.rt.samples=e===2?4:0,t.rt.dispose(),t.u.detail.value=e===0?0:1;let n=t.sun.shadow;n.mapSize.setScalar([1024,2048,3072][e]),n.map&&(n.map.dispose(),n.map=null),this.resize()}pose(){return{mealFloor:this.mealFloor,rest:this.rest,floor:this.level,point:this.p.slice(),yaw:this.yaw,pitch:this.pitch}}place(e){var n,i;(this.zone==="east"||this.zone==="west")&&e.floor&&(this.nav.story=e.floor),this.flight=null;let t=this.nav.near(e.point,1.7);if(!t)throw Error("落点不可用");this.rest=e.rest||null,this.route=null,this.p=t,this.shift=null,this.pitch=e.pitch,this.yaw=this.moveYaw=e.yaw,this.y=this.nav.height(t),this.student&&(this.student.angle=(i=(n=this.rest)==null?void 0:n.q.yaw)!=null?i:this.yaw),this.waveUntil=0,this.viewDist=3.6,this.motion=0,this.shadowDist=0,this.photo=null,this.A.hour!==this.viewHour&&this.light()}async visit(e,t){this.stop(),await this.load(e),e==="canteen"&&(this.mealFloor=(t==null?void 0:t.mealFloor)||1,this.light()),this.place(t||(e==="world"?ft.front:Et[e][0])),this.albumUI&&(this.showMount||document.body.classList.contains("canMount"))&&this.resize(),this.update(0,{})}async picture(e){let[t,n,i,r,a,o=1]=Gc[e];this.stop(),await this.load(t),t==="canteen"&&(this.mealFloor=1,this.light()),this.shadowDist=0,this.photo={key:e,pos:n,fov:r,focus:a,dest:i,lens:o,hour:tp(e)},this.A.hour!==this.viewHour&&this.light(),this.albumUI&&this.resize(),this.yaw=Xc(i[0]-n[0],n[2]-i[2]),this.pitch=Xc(i[1]-n[1],Dp(i[0]-n[0],i[2]-n[2])),this.update(0,{})}courtPath(e){if(!_n(this.zone))return null;let t=this.zone==="gym",n=t?"hall":"gym",i=t?-1:1,r=cl(this.zone),a=ju(this.zone),o=this.p[0]>a[0]?this.nav.route(this.p,a):null,c=o&&this.nav.route(a,r),l=c?[...o,...c.slice(1)]:this.nav.route(this.p,r),f=r.map((h,p)=>h+i*ri[p]),u=this.env.levels[n].route(f,e.point);return l&&u?{path:l,end:u,meters:Ai(l)+Ai(u)}:null}walkCourt(e){if(!_n(this.zone))return!1;let t=this.zone==="gym",n=e||(t?Et.hall[0]:Et.gym[0]),i=cl(this.zone),r=this.courtPath(n);return r?this.walkTo({id:"court-stairs",courtLink:n,finishPath:r.end,point:i,yaw:t?0:Math.PI,pitch:0,title:t?"上二楼篮球主馆":"下一楼羽毛球馆"},r.path):!1}crossCourt(){var n;let e=this.zone==="gym",t=e?-1:1;this.p=[this.p[0]+t*ri[0],this.p[1]+t*ri[1]],this.y+=t*ri[2],this.zone=e?"hall":"gym",this.env.selectCourt(this.zone),this.shadowDist=0,this.shift=null,(n=this.onCourt)==null||n.call(this,this.zone)}walkTo(e,t){let n=t||this.nav.route(this.p,e.point);return n?(this.stand(),this.shift=null,this.held=0,this.waveUntil=0,this.route={lines:n,at:1,pin:e,meters:Ai(n)+(e.finishPath?Ai(e.finishPath):0),distance:Ai(n)+(e.finishPath?Ai(e.finishPath):0)},!0):!1}sit(e){!e||this.photo||this.flight||(this.stop(),this.waveUntil=0,this.waving=!1,this.held=0,this.rest={q:e,yaw:this.yaw,pitch:this.pitch},this.student.angle=this.moveYaw=e.yaw,this.restView())}restView(){if(!this.rest)return;let{q:e}=this.rest;this.yaw=e.yaw+(this.settings.third?e.angle:0),this.pitch=this.settings.third?-.293:this.zone==="dorm"?-.306:this.zone==="hall"?.033:e.title==="坐在礼堂"?.134:-.012}stand(){this.rest&&(this.yaw=this.moveYaw=this.rest.yaw,this.pitch=this.rest.pitch,this.viewDist=3.2,this.rest=null,this.student.angle=this.yaw)}stop(){if(this.stand(),this.flight){let e=this.flight;this.flight=null,this.place(e.start)}this.shift=null,this.route=null}stairs(e,t=this.zone==="west"){let n=this.level,i=(t?kc:wa)(e);return this.zone!==(t?"west":"east")&&!this.out||n+e<1||n+e>4?!1:Fe(this.p,i.point)>.26?this.walkTo(i):(this.stop(),this.flight={step:0,level:n,delta:e,west:t,start:this.pose()},matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.flight.step=1),!0)}stepFlight(e){var i;let t=this.flight;t.step=Ps(1,t.step+e/((this.settings.run?3.73:5.7)*(t.west?1.19:1)));let n=(t.west?hp:cp)(t.step,t.level,t.delta);if(this.p=n.point,this.yaw+=Ls(n.yaw-this.yaw)*Ri(e,7.15),this.pitch+=(n.pitch-this.pitch)*Ri(e,9),this.moveYaw=this.yaw,this.y=n.z,t.step===1){this.flight=null;let r=t.level+t.delta;this.zone=r===1?"world":t.west?"west":"east",this.place({floor:r,point:this.p,yaw:t.west?Math.PI/2:Math.PI,pitch:-.04}),(i=this.onFloor)==null||i.call(this,r,t.west)}}turn(e,t){this.held=this.time+1.4,this.shift=null,this.yaw=Ls(this.yaw+e),this.pitch=Yt(this.pitch+t,-1.48,1.47)}guide(e){var o;let t=this.route,n=(this.out?this.settings.run?8.2:5.54:_n(this.zone)?this.settings.run?3.58:2.42:this.settings.run?2.42:1.84)*e;for(;n>0&&t.at<t.lines.length;){let c=t.lines[t.at],l=Fe(this.p,c);l<=n?(t.at++,n-=l,t.meters-=l,this.p=c):(this.p=Tu(this.p,c,n/l),t.meters-=n,n=0)}if(t.at>=t.lines.length){if(this.stop(),this.p=t.pin.point,this.shift=t.pin,this.moveYaw=t.pin.yaw,t.pin.courtLink){this.crossCourt(),this.walkTo(t.pin.courtLink,t.pin.finishPath);return}(o=this.onArrive)==null||o.call(this,t.pin);return}let i=this.p,r=t.at,a=this.out?4.76:.82;for(;r<t.lines.length;){let c=t.lines[r++],l=Fe(i,c);if(l>=a){i=Tu(i,c,a/l);break}i=c,a-=l}if(this.moveYaw=qt(this.p,i),this.time>this.held){this.yaw+=Ls(this.moveYaw-this.yaw)*Ri(e,5.85);let c=this.nav.height(i)-this.nav.height(this.p);this.pitch+=((this.out?Yt(.025+c*.161,-.302,.271):_n(this.zone)?Yt(-.027+c*.916,-.434,.421):-.047)-this.pitch)*Ri(e,4)}}update(e,{x:t=0,y:n=0,lr:i=0,ud:r=0,run:a=!1}){var h,p,g,v,m,d;let{A:o,settings:c}=this,l=o.camera;this.time+=e;let f=0,u=0;if((i||r)&&!this.flight&&this.turn(i*e*1.7,r*e*1.27),this.photo){let _=this.photo;this.student.object.visible=!1,l.position.fromArray(_.pos),l.rotation.set(this.pitch,-this.yaw,0,"YXZ"),l.fov=_.fov+(this.aspect<1?15*(1-this.aspect):0),l.near=this.out?.19:.08,l.far=this.out?1150:188,o.u.focus.value=_.focus,o.u.lens.value=_.lens*(c.quality===0?.67:1),this.shadowDist||(this.shadowDist=this.out?Ei(35,_.focus*1.2):Ei(10,_.focus*1.53),o.shadow(this.target.fromArray(_.dest),this.shadowDist))}else{let _=this.p,x=this.zone;if(this.flight)this.stepFlight(e);else if(t||n){this.stop(),this.waveUntil=0;let ye=(a||c.run?this.out?5.44:2.36:this.out?2.74:1.46)*e/Ei(1,Dp(t,n)),Re=Vc(this.yaw),$e=Wc(this.yaw),Ve=(Re*n+$e*t)*ye,q=($e*n-Re*t)*ye;this.p=this.nav.move(this.p,Ve,q),this.moveYaw=Xc(Ve,q)}else this.route?this.guide(e):this.shift&&(this.yaw+=Ls(this.shift.yaw-this.yaw)*Ri(e,7),this.pitch+=(this.shift.pitch-this.pitch)*Ri(e,7),Up(Ls(this.yaw-this.shift.yaw))+Up(this.pitch-this.shift.pitch)<.004&&(this.shift=null));let b=x===this.zone?Fe(_,this.p):0;if((t||n)&&!this.flight&&_n(this.zone)){let[le,ye]=ol(this.zone,...this.p);le<-25.665&&(this.zone==="gym"?ye>8.066:ye<7.934)&&this.crossCourt()}f=b/Ei(.001,e),this.mileage+=b,this.flight||(this.y+=(this.nav.height(this.p)-this.y)*Ri(e,19));let T=f>.044;this.motion=T?f>=3.8?2:1:this.time<this.waveUntil?4:0;let w=c.third&&!this.flight&&!(_n(this.zone)&&ol(this.zone,...this.p)[0]<-16.05),E=this.y+1.594,R=Vc(this.yaw),A=Wc(this.yaw),M=(h=this.rest)==null?void 0:h.q,I=0;if(w&&!M){let le=this.out?3.36:2.48,ye=0;for(let Re=.14;Re<=le;Re+=.14){let $e=[this.p[0]-R*Re,this.p[1]-A*Re];if(!this.nav.clear(this.p,$e))break;ye=Re}this.viewDist=Ps(ye,this.viewDist+(ye-this.viewDist)*Ri(e,6.2)),I=this.viewDist}let O=w&&(!!M||I>1.024);O||(I=0),this.follow=O;let U=O?Yt(this.pitch-.18,-.94,.53):this.pitch,G=this.p[0]-R*I,F=this.p[1]-A*I,K=this.out&&(F>30.9&&F<46.6&&G>-91&&G<83||G>-94&&G<-16&&F>.5&&F<18.1)?2.948:this.out?4.8:3.11;O&&I&&(U=Ei(U,Math.atan((1.13-K)/I)));let z=O?1.13-I*Math.tan(U):1.594;l.position.set(this.p[0]-R*I,this.y+(O?Yt(z,.32,K):1.594),-this.p[1]+A*I);let Q=this.motion===4;if(Q?this.moveYaw=this.yaw+Math.PI:!T&&this.time>this.waveUntil&&this.waving&&(this.moveYaw=this.yaw),this.waving=Q,M){this.motion=3,this.moveYaw=M.yaw;let le=M.yaw+(w?M.angle:0),ye=w?M.limit:2.188;this.yaw=le+Yt(Ls(this.yaw-le),-ye,ye);let Re=this.pitch=Yt(this.pitch,w?-.736:-1.11,w?.12:1.26),$e=w?M.gap:-.07;l.position.set(M.p[0]-Vc(this.yaw)*$e,M.h+(w?.535-$e*Math.tan(Re):.883),-M.p[1]+Wc(this.yaw)*$e),l.rotation.set(Re,-this.yaw,0,"YXZ"),(p=this.student)==null||p.step(e,M.p,M.h-.333,M.yaw,3,O)}else(g=this.student)==null||g.step(e,this.p,this.y,this.moveYaw,this.motion,O),l.rotation.set(U,-this.yaw,0,"YXZ");l.fov=Yt((this.out?55:67)+(this.aspect<1.3?14*(1.3-this.aspect):0)+(c.third?5:0),48,85),M&&O&&(l.fov=this.aspect<1?71:M.gap<2?63:54),l.near=this.out?.118:.061,l.far=this.openAir?1100:183,o.u.focus.value=M&&O?M.gap:O?4.74:this.out?28:C_[this.zone]||(this.openAir?13:5),o.u.lens.value=c.quality===0?0:O?.35:T?.21:.32;let re=I_[this.zone];this.target.set(this.p[0]+(this.out?R*13:0),this.openAir?this.y+4.8:2,-this.p[1]-(this.out?A*13:0)),(!this.shadowDist||this.openAir&&this.target.distanceTo(o.center)>19)&&(o.shadow(this.target,re),this.shadowDist=re)}if(this.openAir&&(o.scene.fog.density=(c.style===2?.001995:.001977)*(((v=this.photo)==null?void 0:v.focus)>89?Ps(1,116/this.photo.focus):1)),l.updateProjectionMatrix(),!this.openAir)for(let _ of this.env.relics)_.visible=!((m=c.found)!=null&&m.includes(this.zone));if(this.out){let _=this.memoryOn&&["poolArc","pondWalk"].includes((d=this.photo)==null?void 0:d.key);for(let x of this.env.tableau)x.visible=!!_}return this.env.cull(l.position,this.photo?2:c.quality),o.frame(this.time),f}nearest(){let e=null,t=1e5;for(let n of this.out?gn:Et[this.zone]){let i=Fe(n.point,this.p);i<t&&(e=n,t=i)}return[e,t]}snap(){return this.update(0,{}),this.A.canvas.toDataURL("image/jpeg",.957)}};var{cos:Cu,sin:Iu,PI:kt}=Math,jc={};function An(s,e,t,n,i,r,a={}){let o=jc[s]||(jc[s]=[]);o.push({id:s+"-"+o.length,z:s,p:[e,t],h:n,yaw:i,title:r,r:1.33,angle:kt+.65,gap:1.92,limit:1.32,...a})}for(let s of[-2.78,-2.13,-.98,-.33,.776,1.426,2.51])An("classroom",s,-4.006,.448,0,"坐到后排",{r:.932,angle:kt+(s>0?-.69:.69),gap:1.943,limit:.55});An("dorm",.548,.05,.451,Math.PI/2,"坐到桌前",{r:.914,angle:-.684,gap:1.64,limit:.54});for(let s of[-10,-3.5,3.5,9.96])An("gym",s,-10.364,.52,0,"坐上长椅",{gap:2.36,angle:kt-.693,limit:1.07});for(let s of[-1,1])for(let e=0;e<27;e++)[8,9,17,18,23].includes(e)||An("hall",s*12.232,(e-13)*.87-.74,.439,-s*kt*.5,"坐在看台",{angle:kt+.74,limit:.75,gap:2.17});for(let s of[-12,-7.2,-2.4,2.4,7.2,12])for(let e of[-8.2,-4.6,-1,2.6,6.2])if(![-9.6,-4.8,4.8,9.6].some(t=>[-6,0,6].some(n=>Math.hypot(s-t,e-n)<1.3)))for(let t of[-1,1])for(let n of[-.8,0,.8])An("canteen",s+n,e+t*.64,.471,t>0?kt:0,"坐在桌边",{r:.98,angle:kt+.55,gap:1.995,limit:2.6});for(let s=0;s<5;s++){let e=Ns(s);for(let t of[-2.38,-1.7,-.34,.34,1.7,2.38])An("world",e+Y.lastSeat*Fs(s)/Y.span,Y.mid+t,.578,-kt/2,"坐到后排",{r:1.15,gap:1.45,limit:.76,angle:kt+.57,behind:!0})}for(let s=0;s<16;s++)for(let e of[-1,1]){let t=-125.35-(8.251-s*1.046-(s>=8?1.146:0));An("world",t,8.09+Y.hallShift+e*1.736,.587+.011*s,-kt/2,"坐在礼堂",{gap:1.85,angle:e*.74,r:1.28,limit:1.43,behind:!0})}for(let s=0;s<8;s++){let e=s*kt/4+.36;An("world",18.495*Iu(e),18.495*Cu(e),.495,e+kt,"坐下看喷泉",{r:1.76,gap:2.68,limit:3.15})}for(let s of[1])for(let e=0;e<5;e++)An("world",s*(41+e*10),-3.6,.495,0,"坐上长椅",{r:1.63,gap:2.44,limit:3.15});for(let s of[-12.5,-6.942,-1.337,4.224])for(let e of[-12.451,-16.634])An("world",s+51,e-29,.495,e<-14?0:kt,"坐在红廊",{r:1.64,gap:2.22,limit:1.22});for(let s of[0,1,2,3]){let e=(s+1)*kt/3;An("world",39.5+2.4*Cu(e),-24.8+2.4*Iu(e),1.04,kt*1.5-e,"亭里坐坐",{r:1.688,gap:2.082,angle:kt+.543,limit:.94})}for(let s=0;s<3;s++)for(let e of[-1,1]){let[t,n]=Ne(-34.77,69+59*s+e*4.814);An("world",t,n,.495,(e>0?kt:0)+kt*.06,"坐在树下",{r:1.744,gap:2.37,limit:1.38})}function Pu(s){let e=null,t=1/0;for(let n of jc[s.zone]||[]){let i=Fe(n.p,s.p);if(i>n.r||i>=t)continue;let r=(s.p[0]-n.p[0])*Iu(n.yaw)+(s.p[1]-n.p[1])*Cu(n.yaw);!n.behind&&(s.out||s.zone==="hall")&&r<-.19||s.zone==="canteen"&&r>.271||(s.zone==="classroom"||s.zone==="dorm")&&r>.15||(e=n,t=i)}return e}function Op(s){let{campus:e}=s,t=document.querySelector("#joy"),n=t.firstElementChild,i=e.A.canvas,r=new Set,a={x:0,y:0},o=-1,c=null,l=h=>{if(h.pointerId!==o)return;let p=t.getBoundingClientRect(),g=p.width*.324,v=(h.clientX-p.left-p.width/2)/g,m=(p.top+p.height/2-h.clientY)/g,d=Math.hypot(v,m),_=d<.11?0:1/Math.max(1,d);a.x=v*_,a.y=m*_,n.style.transform=`translate(${a.x*g}px,${-a.y*g}px)`};function f(){r.clear(),c=null,o=-1,a.x=0,a.y=0,n.style.transform=""}t.onpointerdown=h=>{o>=0||(h.preventDefault(),s.learned(),o=h.pointerId,t.setPointerCapture(o),l(h))},t.onpointermove=l,t.onlostpointercapture=h=>{h.pointerId===o&&(o=-1,a.x=0,a.y=0,n.style.transform="")},i.onpointerdown=h=>{c||s.busy||!s.ready||(h.preventDefault(),s.learned(),c={x:h.clientX,y:h.clientY,p:h.pointerId},i.setPointerCapture(h.pointerId))},i.onpointermove=h=>{if(!c||c.p!==h.pointerId)return;let p=(h.pointerType==="mouse"?4.2:3.13)/Math.max(390,Math.min(innerWidth,innerHeight));e.turn((h.clientX-c.x)*p,(c.y-h.clientY)*p),c.x=h.clientX,c.y=h.clientY},i.onlostpointercapture=h=>{(c==null?void 0:c.p)===h.pointerId&&(c=null)},i.addEventListener("contextmenu",h=>h.preventDefault()),window.addEventListener("blur",f),document.addEventListener("visibilitychange",f),window.addEventListener("pointerdown",h=>{h.pointerType==="touch"&&document.body.classList.add("touch")},!0),(navigator.maxTouchPoints||matchMedia("(pointer:coarse)").matches)&&document.body.classList.add("touch");let u={KeyX:"sit",KeyM:"map",KeyE:"use",KeyV:"perspective",KeyC:"snap",KeyB:"book",KeyG:"album",KeyF:"greet",KeyT:"time",KeyP:"options",KeyR:"speed",KeyH:"help"};return window.addEventListener("keydown",h=>{if(!(s.busy||!s.ready||h.metaKey||h.altKey||h.ctrlKey)){if(h.key==="Escape"){h.preventDefault(),s.action("escape");return}if(s.popup){if(h.code==="Tab"){let p=[...document.querySelectorAll('#sheet button:not([disabled]),#sheet a[href],#sheet [tabindex="0"]')],g=p[0],v=p.at(-1);h.shiftKey&&[g,document.querySelector("#sheet")].includes(document.activeElement)?(h.preventDefault(),v==null||v.focus()):!h.shiftKey&&v===document.activeElement&&(h.preventDefault(),g==null||g.focus())}!h.repeat&&h.code==="KeyM"&&s.popup==="map"&&(h.preventDefault(),s.close());return}if(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"].includes(h.code)){if(h.preventDefault(),!h.repeat&&e.photo&&/ArrowRight|ArrowLeft/.test(h.code)){s.action(h.code==="ArrowLeft"?"prev":"next");return}r.add(h.code),s.learned()}if(!h.repeat&&h.code in u){if(e.photo&&!["KeyC","KeyT","KeyP","KeyG"].includes(h.code))return;h.preventDefault(),s.action(u[h.code])}}}),window.addEventListener("keyup",h=>r.delete(h.code)),{reset:f,read(){return{x:a.x+r.has("KeyD")-r.has("KeyA"),y:a.y+r.has("KeyW")-r.has("KeyS"),lr:r.has("ArrowRight")-r.has("ArrowLeft"),ud:r.has("ArrowUp")-r.has("ArrowDown"),run:r.has("ShiftLeft")||r.has("ShiftRight")}}}}var P_={grid:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",chair:"M5 13l.25-8A2 2 0 0 1 7.3 3h9.4a2 2 0 0 1 2 2L19 13M4 13h16v3H4zm2 3-1 5m13-5 1 5M12 3v10M8.5 3v10M15.5 3v10",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16m6-14v16",pin:"M19.4 10c0 5.33-7.4 11-7.4 11s-7.4-5.67-7.4-11a7.4 7.4 0 0 1 14.8 0z M14.6 10a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0z",book:"M12 6C9 4 5 3.4 2 4.5V19c3-1.1 7-.5 10 1.5C15 18.5 19 18 22 19V4.5C19 3.4 15 4 12 6v14.5 M5.5 9l3 .6M5.5 13l3 .6",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M19 10h.1",gear:"M3 6h6m5 0h7M3 12h11m5 0h2M3 18h3m5 0h10 M13 6a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0z M18.7 12a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0z M10.7 18a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0z",art:"M12 3a9 9 0 1 0 0 18c3.3 0 .3-4 2.6-5.5C16.4 14.4 21 17 21 11c0-4.8-4-8-9-8Z M7.1 10H7m4-3h.1m4.4 1.3h.1m1.5 3.4h.1M7 14h.1",sky:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0z M12 2v2m0 16v2M2 12h2m16 0h2 M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",moon:"M20.4 14.1A9 9 0 0 1 10 3.5a9 9 0 1 0 10.4 10.6 M17 3v5m-2.5-2.5h5M21 10h.1",back:"M10 4l-8 8 8 8M2 12h19",right:"M9 5l7 7-7 7",left:"M15 5l-7 7 7 7",close:"M5 5l14 14M5 19L19 5",pause:"M7 5v14M17 5v14",go:"M6 4l14 8-14 8z",bookPic:"M6 3h13a1 1 0 0 1 1 1v16H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z M4 18a2 2 0 0 1 2-2h14 M7.5 13l3.5-4 2.5 2 1.5-1 2.5 3zM15 6.5h.01",door:"M4 21h16M6 21V3h12v18M14 13h.1M9 20V7l6-3M3 21h1",sound:"M3 9h3l5-5v16l-5-5H3z M15 8a6 6 0 0 1 0 8M18 5a9.5 9.5 0 0 1 0 14",off:"M3 9h3l5-5v16l-5-5H3z M16 9l5 6m0-6-5 6",compass:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M16 8l-2.4 5.6L8 16l2.4-5.6z",walk:"M16 4.5a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0z M5 12l1.5-4 5-1 4 4H20M12 7l-2 6 5 3 1 5M10 13l-2 5-4 2",running:"M19 4a1.65 1.65 0 1 1-3.3 0A1.65 1.65 0 0 1 19 4z M6 9l3-3 5 1.7 2.35 4.3H21m-7-4.3L9.5 13l5 3.5-2.4 5M9.5 13l-3 4H2",person:"M16 7.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0zM4.5 21v-2c0-6.5 15-6.5 15 0v2z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0z",tick:"M4 13l5 5L20 6",plus:"M4 12h16M12 4v16",minus:"M4 12h16",fullscreen:"M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5",save:"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",star:"M12 2l2.66 6.68L22 10l-5.57 4.82L18 22l-6-3.8L6 22l1.57-7.18L2 10l7.34-1.32z",tag:"M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4zM10 7h4",help:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M9.5 9c0-3 5-3 5 0 0 2.8-2.5 2.4-2.5 4.6M12 17h.01",route:"M5 19h11a3.4 3.4 0 0 0 0-6.8H8a3.5 3.5 0 0 1 0-7h4 M7.1 19a2.1 2.1 0 1 1-4.2 0 2.1 2.1 0 1 1 4.2 0z M21 5c0 2.3-3 5.3-3 5.3s-3-3-3-5.3a3 3 0 0 1 6 0z"};function et(s,e=21){return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="'+e+'" height="'+e+'" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+P_[s]+'"/></svg>'}var Ci=390,Ds=470,Yc=-174,Kc=376,$c=([s,e])=>[(s-Yc)/Ci,(Kc-e)/Ds],L_=([s,e])=>"xy-"+Math.round((s-Yc)*1e3)+"-"+Math.round((Kc-e)*1e3);function Bp(s,e,t){let n=(e-s.left)/s.width,i=(t-s.top)/s.height;return n>=0&&n<=1&&i>=0&&i<=1?[n*Ci+Yc,Kc-i*Ds]:null}function zp(s,e){let t=/^xy-(\d{1,6})-(\d{1,6})$/.exec(s||"");return!t||+t[1]>Ci*1e3||+t[2]>Ds*1e3?null:Lu(e,[Yc+Number(t[1])/1e3,Kc-Number(t[2])/1e3])}function D_(s,e,t){let n=-1/0,i=t;for(let r=0;r<16;r++){let a=t+r*Math.PI/8,o=Math.sin(a),c=Math.cos(a),l=Math.cos(a-t)*1.235;for(let f of[.76,1.6,3.6,6.2]){let u=[e[0]+f*o,e[1]+f*c];if(!s.clear(e,u))break;l+=1}l>n&&(n=l,i=a)}return i}function Lu(s,e,t=null,n=0){if(!e||e.length!==2||!e.every(Number.isFinite))return null;let i=null;for(let u of[0,1.5,5,12,32,80,180,360,620])if(i=s.near(e,u))break;if(!i)return null;let r=Fe(e,i),a=t&&Fe(t,i)>1?qt(t,i):n,o=Bn(i),c=o||gn.reduce((u,h)=>Fe(i,u.point)<Fe(i,h.point)?u:h),l=o!=null&&o.nook||o!=null&&o.end?o.title:o?o.title+(Li(i)?"内":"外廊"):Fe(c.point,i)<37?c.title+"附近":"校园内",f=r>.01?"这里无法落脚，已移到 "+Math.max(.1,r).toFixed(r<10?1:0)+" 米外最近的可走位置。":l+"。可点别处重选，或让角色沿路线走过去。";return{point:i,requested:e,custom:!0,shifted:r,id:L_(i),yaw:D_(s,i,a),pitch:-.026,title:"自选地点",desc:f}}var on,Hp=0,Ii=null;function Gp(){on==null||on.terminate(),on=!1;let s=Ii;Ii=null,s==null||s.finish(s.fallback())}function Vp(s,e,t,n){if(!s.out||on===!1||typeof Worker>"u"){n(s.route(e,t));return}let i=!on;try{if(i){let r=URL.createObjectURL(new Blob([`(()=>{var m={west:-85.44,span:8.74,crossWidth:4.56,plantWidth:1.16,pondLeft:-91.185,sideRail:3.751,carPark:[-97.101,12.391],carTurn:37.4,pondBack:26.61,bridgeBack:29.84,bankCone:-83.46,bankDrain:-78.974,ballX:-82.63,ballOffset:1.924,bankSpot:-81.02,westStairY:20.89,stairRun:4.8,stairSplit:15,front:3.746,back:10.981,end:-89.1,outer:.33,rear:14.385,pass:-38.95,lastSeat:2.46,westDrive:[[-95.152,21.65],[-95.123,25.739],[-94.917,28.336],[-94.383,31.058],[-93.36,36.74],[-91.059,43.71],[-88.96,49.88],[-86.7,55.991],[-84.48,61.38],[-81.603,66.573],[-78.07,71.317],[-74.49,74.462],[-69.142,77.741],[-64.913,80.086],[-59.91,82.08],[-48.41,85.31],[-28.72,90.403],[-16.15,91.62],[-1.87,90.37],[10.29,90.627],[18,91.4]],hallShift:-7.26,westCourt:[-127.33,39.403,33.46,17.68]};var F=m.west+m.span,dt=m.span-m.crossWidth/4,u={...m,east:m.west+5*m.span,mid:(m.front+m.back)/2,gap:F,stride:dt,three:F+m.crossWidth,flow:F+(m.crossWidth-m.plantWidth)/2};var z=([i,t])=>i>u.west&&i<u.east&&(i<u.gap||i>u.three)&&t>u.front&&t<u.back,L=Math.cos(Math.PI*.06),X=Math.sin(Math.PI*.06);function G(i,t){return[38.4+i*L+t*X,138.3-i*X+t*L]}function xt(i,t){return[(i-38.4)*L-(t-138.3)*X,(i-38.4)*X+(t-138.3)*L]}var wt={west:[-77.2,10.9,-71.9,30.03,.044,.194],east:[11,32,79,45.65,.047,.194],dorm3:[-.8,193,34,235,.039,.165],world:[-159,-81,208,363,.18,.218],dorm:[-6,-5.76,6,6.55,.032,.157],classroom:[-6.44,-14.85,3.815,14.85,.028,.158],gym:[-28.134,-13,17,13,.066,.192],hall:[-29.85,-22.5,18.9,22.5,.075,.22],canteen:[-15.11,-12.1,15.11,10.14,.055,.188]},St=[[-153,-24],[-120,-36],[-101,-71],[-34,-72],[-24.5,-80.1],[24,-80.1],[37,-71.6],[97,-61.2],[107,-6.66],[110,34.11],...[[93.2,-75.1],[94,-14.9],[94.8,69],[93.1,197],[84.9,219.1],[-56,218.96],[-63.1,195],[-63.21,49.27],[-69,30.1],[-99.56,21],[-100.4,-23]].map(i=>G(...i)),[-89.2,90.32],[-109.55,66.08],[-138.8,51.9],[-149.9,50.73],[-157.54,19]];function rt(i){let[t,e,n,s,r,c]=wt[i];return{x:t,y:e,x1:n,y1:s,d:r,r:c,w:Math.ceil((n-t)/r)+1,h:Math.ceil((s-e)/r)+1}}var et=Math.cos(.56),st=Math.sin(.56),nt=3.06;function mt(i,t){let[e,n]=xt(i,t);return[(e+39.52)*et+(n+20.995)*st,nt-(e+39.52)*st+(n+20.995)*et]}function it(i,t){if(i<-19||i>3||t<114||t>147)return null;let[e,n]=mt(i,t);return Math.abs(e)<3.27&&n>0&&n<12.98+nt?.119+4.57*Math.min(1,n/11.16):null}function ot(i,t){let e=i==="hall",n=Math.max(0,Math.min(1,(-t-(e?1.79:0)-17.665)/7.696));return(e?-4.58:4.58)*n}var ct=i=>i==="gym"||i==="hall";var at=[-90.843,44.287],O=[[-95.087,7.946],[-94.91,12.353],[-95.153,16.318],...u.westDrive.slice(0,6),at,...u.westDrive.slice(6),[16.418,97.565],[13.51,105.14],[14.229,107.511],...[[-16,-34.34],[17,-34.33],[26.95,-34.1],[27.794,-32.4],[28.002,-30.55],[29.588,-28.44],[30,-20.12],[30,-6.31],[29.1,-4.71]].map(i=>G(...i))],gt=[O[5],[-88.6,28.2],[-76.2,28.21],[-75.768,26.41],[-75.128,11.621]],kt=[O[0],[-104.213,8.09],[-110.61,8.09]],H=[at,[-94.03,44.533],[-97.664,44.309],[-104.341,43.48],[-105.951,42.91],[-106.229,39.403],[-110.66,39.403],[-112.32,39.403]];var I=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]);function ht(i,t){let e=1/0,n,s;for(let r=1;r<i.length;r++){let c=i[r-1],l=i[r],o=l[0]-c[0],h=l[1]-c[1],p=Math.max(0,Math.min(1,((t[0]-c[0])*o+(t[1]-c[1])*h)/(o*o+h*h))),y=[c[0]+p*o,c[1]+p*h],x=I(y,t);x<e&&(n=r-1+p,e=x,s=y)}return{s:n,d:e,q:s}}function lt(i){let[t,e]=i;if(e<-.1||e>136||t>74||t<-146)return;let n=ht(O,i);if(n.d<=3.12)return{s:n.s,path:[i,n.q]};let s,[r,c,l,o]=u.westCourt;if(t>r-l/2&&t<r+l/2&&Math.abs(e-c)<o/2)s=H;else if(t<-97&&e>=36&&e<=49&&t>r+l/2)s=H;else if(t<=-97&&t>=-115.2&&e>5.69&&e<10.6)s=kt;else if(t>=u.pondLeft-.2&&t<u.three+1&&e>u.outer&&e<u.bridgeBack+1.66)s=gt;else return;let h=ht(s,i);return{s:O.indexOf(s[0]),branch:s,path:[i,h.q,...s.slice(0,Math.ceil(h.s)).reverse()]}}function T(i,t,e){var l;if(t[0]>-70&&e[0]>-70||I(t,e)<6.3)return;let n=lt(t),s=lt(e);if(!n||!s||n.branch&&n.branch===s.branch)return;if(n.s>s.s)return(l=T(i,e,t))==null?void 0:l.reverse();if(s.s<=5||!n.branch&&!s.branch&&n.s>O.indexOf(u.westDrive.at(-1))||(n.branch||s.branch)&&I(t,e)<14&&n.branch!==H&&s.branch!==H)return;let r=[t],c=[...n.path.slice(1),...O.slice(Math.floor(n.s)+1,Math.ceil(s.s)),...s.path.slice().reverse()];for(let o of c){let h=r.at(-1);if(!(I(h,o)<1e-5||o!==e&&I(h,o)<.29)){if(!i.open(o))return;if(i.clear(h,o))r.push(o);else{let p=i.route(h,o,!1);if(!p)return;r.push(...p.slice(1))}}}return r}var{abs:C,min:J,max:P,floor:W,round:ut,hypot:yt,ceil:K}=Math,Mt=(i,t)=>yt(t[0]-i[0],t[1]-i[1]);var N=[1,0,-1,0,1,-1,-1,1],Q=[0,1,0,-1,1,1,-1,-1],V=class{constructor(){this.ps=[],this.fs=[]}get count(){return this.ps.length}push(t,e){let{ps:n,fs:s}=this,r=n.length;for(;r;){let c=r-1>>1;if(s[c]<=e)break;s[r]=s[c],n[r]=n[c],r=c}s[r]=e,n[r]=t}pop(){let{ps:t,fs:e}=this,n=t[0],s=t.pop(),r=e.pop(),c=t.length;if(c){let l=0;for(let o=1;o<c&&(o+1<c&&e[o+1]<e[o]&&o++,!(r<=e[o]));o=2*l+1)e[l]=e[o],t[l]=t[o],l=o;e[l]=r,t[l]=s}return n}},U=class{constructor(t,e){if(Object.assign(this,rt(t)),e.length!==this.w*this.h)throw Error("Bad nav grid");this.id=t,this.out=t==="world",this.map=e}index(t,e){let n=ut((t-this.x)/this.d),s=ut((e-this.y)/this.d);return n>=0&&s>=0&&n<this.w&&s<this.h?s*this.w+n:-1}point(t){return[this.x+t%this.w*this.d,this.y+W(t/this.w)*this.d]}open([t,e]){return!!this.map[this.index(t,e)]}height([t,e]){var n;return this.id==="west"?.115+3.96*((this.story||2)-1):this.id==="east"?.096+3.96*((this.story||2)-1):this.id==="dorm3"?6.766:ct(this.id)?ot(this.id,t):this.out?(n=it(t,e))!=null?n:P(-.075,((this.map[this.index(t,e)]||12)-12)*.01):0}near([t,e],n=4){if(this.open([t,e]))return[t,e];let{x:s,y:r,w:c,h:l,d:o,map:h}=this,p=n*n,y=null;for(let x=P(0,K((e-r-n)/o));x<=J(l-1,W((e-r+n)/o));x++)for(let w=P(0,K((t-s-n)/o));w<=J(c-1,W((t-s+n)/o));w++){if(!h[x*c+w])continue;let g=(s+w*o-t)**2+(r+x*o-e)**2;g<=p&&(p=g,y=[s+w*o,r+x*o])}return y}clear(t,e,n=!0){let{map:s,w:r,d:c,x:l,y:o}=this,h=this.index(...t),p=this.index(...e);if(!s[h]||!s[p])return!1;if(h===p)return!0;let y=(e[0]-t[0])/c,x=(e[1]-t[1])/c,w=y<0?-1:1,g=x<0?-r:r,k=C(y),j=C(x),D=(.5+(h%r-(t[0]-l)/c)*w)*j,R=(.5+(W(h/r)-(t[1]-o)/c)*(g/r))*k,d=p%r,A=W(p/r);for(;h!==p;){let M=h%r!==d,a=W(h/r)!==A;if(M&&a&&C(D-R)<1e-7){if(!s[h+w]||!s[h+g])return!1;D+=j,R+=k,h+=w+g}else M&&(!a||D<R)?(D+=j,h+=w):(R+=k,h+=g);if(!s[h]||!n&&s[h]<11)return!1}return!0}move(t,e,n){let s=K(P(C(e),C(n))/(this.d*.74));if(!s)return t;e/=s,n/=s;let r=t;for(let c=0;c<s;c++){let l=[r[0]+e,r[1]+n];if(this.clear(r,l)){r=l;continue}let o=[l[0],r[1]],h=[r[0],l[1]];if(C(e)>1e-7&&this.open(o))r=o;else if(C(n)>1e-7&&this.open(h))r=h;else break}return r}route(t,e,n=!0){if(!t||!e||!this.open(t)||!this.open(e))return null;if(this.out){if(n){let f=T(this,t,e);if(f)return f}let a=f=>f[1]>u.back&&f[1]<u.rear+3.4&&Math.abs(f[0]-u.pass)<1.46,v=f=>f[1]>u.outer&&f[1]<u.front&&f[0]>u.end&&f[0]<u.east;if(a(t)&&v(e)||a(e)&&v(t)){let f=[u.pass,u.outer+1.49];if(this.clear(t,f)&&this.clear(f,e))return[t,f,e]}}if(this.clear(t,e,!this.out))return[t,e];let{map:s,w:r,d:c}=this,l=this.index(...t),o=this.index(...e);if(l===o)return[t,e];let h=this.out&&!z(t)&&!z(e),p=this.out,y=o%r,x=W(o/r),w=N.map((a,v)=>a+r*Q[v]),g=new V,k=[],j=[],D=a=>{k[a]=new Int32Array(8192),j[a]=new Uint8Array(8192)};D(l>>13),k[l>>13][l&8191]=1,g.push(l,0);let R=!1;for(;g.count;){let a=g.pop();if(a===o){R=!0;break}let v=k[a>>13][a&8191];if(v<0)continue;k[a>>13][a&8191]=-1;let f=a%r,Y=W(a/r);for(let b=0;b<8;b++){let S=a+w[b],_=s[S];if(!_||b>3&&(!s[a+N[b]]||!s[a+r*Q[b]]))continue;let B=S>>13,Z=S&8191;k[B]||D(B);let E=k[B][Z];if(E<0)continue;let q=v+(b<4?10:14);if(p&&_<11&&(q+=6),h&&Y>=(u.front-this.y)/c-1&&Y<=(u.back-this.y)/c+1&&z(this.point(S))&&(q+=186),(!s[S-1]||!s[S+1]||!s[S-r]||!s[S+r])&&(q+=4),E&&E<=q)continue;k[B][Z]=q,j[B][Z]=b;let $=C(y-f-N[b]),tt=C(x-Y-Q[b]);g.push(S,q+(10*P($,tt)+4*J($,tt))*1.16)}}if(!R)return null;let d=[e];for(let a=o;a!==l;)d.push(this.point(a)),a-=w[j[a>>13][a&8191]];d.push(this.point(l),t),d.reverse();let A=[t],M=0;for(;M<d.length-1;){let a=M+1,v=!p||s[this.index(...d[M])]<11;for(let f=M+2;f<d.length&&!(!this.clear(d[M],d[f],v)||(a=f,v&&p&&s[this.index(...d[f])]>=11));f++);Mt(d[M],d[a])>1e-6&&A.push(d[a]),M=a}return A}};var ft=null;self.onmessage=i=>{let{id:t,a:e,b:n,gridData:s}=i.data;s&&(ft=new U("world",s));try{self.postMessage({id:t,path:ft.route(e,n)})}catch{self.postMessage({id:t,failed:!0})}};})();
`],{type:"application/javascript"}));try{on=new Worker(r)}finally{URL.revokeObjectURL(r)}on.onmessage=({data:a})=>{if((Ii==null?void 0:Ii.id)!==a.id)return;if(a.failed){Gp();return}let o=Ii.finish;Ii=null,o(a.path)},on.onerror=a=>{a.preventDefault(),Gp()}}Ii={id:++Hp,finish:n,fallback:()=>s.route(e,t)},on.postMessage({id:Hp,gridData:i?s.map:void 0,a:e,b:t})}catch{on==null||on.terminate(),on=!1,Ii=null,n(s.route(e,t))}}function Wp(s){return window.__publicCampus?`<button type="button" id="placeLink" aria-label="复制 ${s.title} 的链接" title="复制地点链接"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10 13 4-4m-6 1-3 3a4.25 4.25 0 0 0 6 6l3-3m2-2 3-3a4.25 4.25 0 0 0-6-6l-3 3"/></svg><span aria-live="polite">复制链接</span></button><input readonly id="locationUrl" aria-label="地点链接，长按复制" hidden>`:""}function Xp(s,e,t){if(!window.__publicCampus)return;let n=s.querySelector("#placeLink"),i=n.querySelector("span");n.onclick=async()=>{let r=location.origin+location.pathname+"?visit="+encodeURIComponent(e),a=!1;try{await navigator.clipboard.writeText(r),a=!0}catch{}if(n.isConnected){if(!a){let o=s.querySelector("#locationUrl");o.value=r,o.hidden=!1;let c=()=>{o.focus(),o.select(),o.setSelectionRange(0,r.length)};c();try{a=document.execCommand("copy")}catch{}if(!a){i.textContent="长按复制",o.onclick=c;return}o.hidden=!0,n.focus({preventScroll:!0})}i.textContent="已复制",n.classList.add("copied"),n.setAttribute("aria-label","已复制 "+t+" 的链接"),clearTimeout(n.tick),n.tick=setTimeout(()=>{i.textContent="复制链接",n.classList.remove("copied"),n.setAttribute("aria-label","复制 "+t+" 的链接")},2100)}}}var Ji=s=>window.__atlas?"data:image/jpeg;base64,"+window.__atlas[s+".jpg"]:"data/"+s+".jpg",Ar=s=>{let[e,t]=$c(s);return`left:${100*e}%;top:${100*t}%`},qp={gate:[7,-4],red:[-14,-11],classroom:[9,8],passage:[-6,13],first:[-8,2],dome:[-12,8],shop:[-18,-4],canteen:[-16,3],court:[4,3],gym:[11,5],pool:[5,0],dorm:[-10,-3],bar:[10,-3],track:[3,-3],front:[-16,-3],lake:[6,0],stairs:[12,-6]},$i=s=>s.id==="canteen"||s.id.startsWith("meal-"),Du=s=>s.id==="gym"||!!s.court,Pi=s=>s.grade!=null||!!s.nook,U_=[["cross","过道",[Y.flow,Y.mid]],["bridge","连廊",[Y.flow,Y.westStairY+1.35]],["water","水池",[(Y.gap+Y.pondLeft)/2,Y.westStairY-.96]],["lotus","睡莲池",je.lotus.point],["tiles","白砖地",je.tiles.point],["bank","池边路",je.bank.point],["road","校道",[Y.pondLeft-4.24,Y.westStairY+.12]],["playground","围网球场",je.playground.point],["wing","格架楼",je.wing.point],["fields","校道弯道",je.fields.point]];function F_(s){if(Mr(s))return Lh.map(([t,n])=>[je[t].id,n,s.nook===t]);if(["bank","lotus","tiles","koi"].includes(s.nook))return["cross","bridge","bank","lotus","tiles","koi","road"].map((t,n)=>[je[t].id,["过道","连廊","池边路","睡莲池","白砖地","小鱼","校道"][n],s.nook===t]);if(s.nook)return[["first","四班"],...["cross","bridge","water","rear","lily","road"].map((t,n)=>[je[t].id,["过道","连廊","楼梯","后窗","睡莲","校道"][n]])].map(([t,n])=>[t,n,t===s.id]);let e=qi.map(t=>[t.id,t.grade+" 班",t.id===s.id]);return e.splice(1,0,["first-cross","过道",!1]),[["first-end","尽头",!!s.end],...e]}var N_=s=>Du(s)?[["gym","门前"],["gym-0","一楼羽毛球"],["hall-0","二楼篮球"]].map(([e,t])=>[e,t,e===s.id]):$i(s)?[["canteen","前坪"],["meal-left","一楼门口"],["meal-right","二楼门口"]].map(([e,t])=>[e,t,s.id===e]):Pi(s)?F_(s):null,Jc=class{constructor(e,t){this.game=e,this.prefer=t,this.world=e.campus.out||!!(t&&Sn(t)),this.zoom=1,this.x=0,this.y=0,this.job=0,this.travel=null,this.layer=null}show(){var f,u;let e=this.game,t=e.campus,n=this.world,i=!n&&!!t.env.selectCourt;this.items=n?gn:i?["gym","hall"].flatMap(h=>Et[h].map(p=>({...p,indoor:h}))):Et[t.zone];let r=e.visited,[a]=t.nearest();this.here=n&&!t.out?(t.zone==="west"?je.bridge:ft[ni(t.zone)]).point:t.p,this.nav=n?t.world.nav:t.nav;let o=n&&t.out&&((f=t.route)!=null&&f.pin.custom?t.route.pin:e.lastPin&&Fe(e.lastPin.point,t.p)<.45?e.lastPin:Bn(t.p)||(Fe(t.p,Mi.point)<3?Mi:Fe(t.p,ji.point)<7?ji:null)),c=n&&this.prefer&&Sn(this.prefer)||this.items.find(h=>h.id===(this.prefer||!n&&a.id))||o||(n?t.zone==="west"?je.bridge:ft[t.out?a.id:ni(t.zone)]||ft.front:a),l=n?`<div class="chart"><div id="mapWindow" aria-label="点地图选位置，滑动拖图，双指或滚轮缩放">
   <div id="mapSurface">
    <img draggable="false" alt="从校园模型俯瞰的导览图" src="${Ji("atlas")}">
    <img draggable="false" id="sectionPlan" alt="地面通道和一楼平面图">
    <svg id="course" width="100%" height="100%" viewBox="0 0 390 470" preserveAspectRatio="none"></svg>
    ${gn.map(h=>{var p,g;return`<button class="spot ${r.includes(h.id)?"been":""}" title="${h.title}" aria-label="${h.title}" data-marker="${h.id}" style="${Ar(h.point)};--u:${((p=qp[h.id])==null?void 0:p[0])||0}px;--v:${((g=qp[h.id])==null?void 0:g[1])||0}px">${h.num}</button>`}).join("")}
    ${qi.map(h=>`<button class="classDot" data-grade="${h.id}" aria-label="定位${h.title}" style="${Ar(h.plan)}">${h.grade}<span>班</span></button>`).join("")}
    ${U_.map(([h,p,g])=>`<button class="pondDot" data-grade="${je[h].id}" aria-label="定位${je[h].title}" style="${Ar(g)}">${p}</button>`).join("")}
    <div id="picked" hidden></div><div id="intended" hidden></div>
    <div id="me" style="${Ar(this.here)};--yaw:${t.out?t.yaw:0}rad"></div>
   </div></div>
   <div class="bearing"><b>北</b><span></span></div>
   <div class="mapTools">
    <button data-layer="1" aria-label="切换一楼平面图" aria-pressed="false">${et("grid",15)}<span>一楼</span></button>
    <button data-pick aria-label="隐藏地标，精确选点" aria-pressed="false">${et("pin",15)}<span>自由选点</span></button>
   </div>
   <div id="zoom"><button aria-label="回到我的位置" data-zoom="here">${et("compass",17)}</button><button aria-label="放大地图" data-zoom="1.63">${et("plus",16)}</button><button aria-label="缩小地图" data-zoom="0.61349">${et("minus",16)}</button></div>
   <div class="legend"><b></b>我在这里 <span>点地图任意位置选点</span></div></div>`:"";e.dialog("map",n?"校园地图":i?"体育馆 · 一二楼":t.zone==="canteen"?"学生食堂 · "+(t.mealFloor===2?"二楼":"一楼"):On[t.zone],"map",`<div class="mapGrid ${n?"":"interior"}">
   ${l}
   <div class="locList"><div class="placeList">${this.items.map((h,p)=>`<button class="loc" data-loc="${h.id}"><em>${h.indoor?h.indoor==="gym"?"1F":"2F":h.num||"0"+(p+1)}</em><span>${h.id==="first"?"高一（4—0）班":h.title}</span><b>${h.inside||h.walkIn?et("door",15):r.includes(h.id)?et("tick",15):""}</b></button>`).join("")}</div>
   <div id="details"></div>
   </div>
  </div>`,t.out?`<small>走过 ${r.length} / ${gn.length} 处</small>`:`<button class="tab" data-swap="1">${n?"室内导览":"全校地图"}</button>`),this.node=e.sheet,this.resize=null,this.center=null,(u=this.node.querySelector("[data-swap]"))==null||u.addEventListener("click",()=>{this.world=!this.world,this.prefer=null,this.show()}),this.node.querySelectorAll("[data-loc],[data-marker]").forEach(h=>h.onclick=()=>this.select(this.items.find(p=>p.id===(h.dataset.loc||h.dataset.marker)),h.dataset.loc===void 0)),n&&this.wire(),this.select(c,!0),n&&Mr(c)?this.showRoad(c):n&&(Pi(c)||c.id==="passage")&&this.showWing()}wire(){let e=this.node.querySelector("#mapWindow"),t=e.firstElementChild,n=t.querySelector("#sectionPlan"),i=this.node.querySelector("[data-layer]"),r=this.node.querySelector("[data-pick]"),a=new Map,o=!1,c=!1,l=!1,f=!1,u,h,p=[...t.querySelectorAll("[data-marker],[data-grade]")],g=[...e.parentElement.querySelectorAll(".bearing,.mapTools,#zoom,.legend")],v=0,m=()=>{if(v=0,!e.isConnected)return;let b=e.getBoundingClientRect(),T=g.map(E=>E.getBoundingClientRect()).filter(E=>E.width),w=p.map(E=>{if(this.pixelsPerMeter<2.2||o)return!1;let R=E.getBoundingClientRect();return R.width?R.right>b.right+.5||R.left<b.left-.5||R.top<b.top-.5||R.bottom>b.bottom+.5?!0:T.some(A=>R.right>A.left-1&&R.left<A.right+1&&R.bottom>A.top-1&&R.top<A.bottom+1):!1});p.forEach((E,R)=>E.classList.toggle("obscured",w[R]))},d=()=>{var U;let b=e.clientHeight,T=e.clientWidth;if(T<20||b<20)return;u=Math.min(T-5,(b-12)*Ci/Ds),h=u/Ci*Ds,t.style.width=u+"px",t.style.height=h+"px";let w=Math.max(0,(u*this.zoom-T)/2),E=Math.max(0,(h*this.zoom-b)/2);this.x=Yt(this.x,-w,w),this.y=Yt(this.y,-E,E),t.style.transform=`translate(calc(-50% + ${this.x}px),calc(-50% + ${this.y}px)) scale(${this.zoom})`,t.style.setProperty("--zi",1/this.zoom);let R=u*this.zoom/Ci,A=Mr(this.selected)&&R>=2.2,M=(U=this.layer)!=null?U:R>3.1||A;t.classList.toggle("roadOverview",A&&R<4.14),this.pixelsPerMeter=R,v||(v=requestAnimationFrame(m)),M&&!n.getAttribute("src")&&(n.src=Ji("ground"),n.onerror=()=>{n.hidden=!0,i.hidden=!0,this.layer=!1,d()}),t.classList.toggle("section",M),t.classList.toggle("closeup",R>=4.14),t.style.setProperty("--step",1/R),t.style.setProperty("--nudges",o?0:Yt((2.45-R)/1.45,0,1)),i.setAttribute("aria-pressed",M),i.querySelector("span").textContent=M?"航拍":"一楼",i.setAttribute("aria-label",M?"切换校园航拍图":"切换一楼平面图");let I=this.node.querySelector('[data-zoom="1.63"]'),O=this.node.querySelector('[data-zoom="0.61349"]');I.disabled=this.zoom>=22,O.disabled=this.zoom<=1};this.center=(b,T=0)=>{let[w,E]=$c(b);T>0&&(this.zoom=Yt(Math.max(T*Ci/u,this.zoom),1,22)),this.x=(.5-w)*this.zoom*u,this.y=(.5-E)*this.zoom*h,d()},this.showRoad=b=>{let T=e.clientWidth,w=e.clientHeight,E=je.playground.point[0],R=qi.at(-1).plan[0],A=qi[0].plan[1],M=je.bend.point[1],I=i.parentNode.offsetHeight+30,O=this.node.querySelector("#zoom").offsetHeight+36;if(f){this.center(b.point,2.45);return}this.zoom=1;let U=Math.min((T-60)/(R-E),(w-I-O)/(M-A),6.25);if(U>=4.3)this.center([(E+R)/2-10/U,(M+A)/2+(I-O)/(2*U)],U);else{let G=je.road.point[1],F=54,B=Yt(Math.min((T-84)/49,(w-I-F)/(M-G)),2.24,4);this.center([-93,(M+G)/2+(I-F)/(2*B)],B)}},this.showWing=()=>{let b=Yt(e.clientWidth/78,4.38,5.85),T=(Y.pondLeft-5.3+Y.pass)*.5,w=this.node.querySelector("#zoom"),E=qi.at(-1).plan[0],R=w.offsetWidth>w.offsetHeight?(Y.pondLeft-4.24+E)/2:Math.max(T,E-(e.clientWidth/2-w.offsetWidth-35)/b);this.center([R,Y.mid+8.03],b)};let _=(b,T=0,w=0)=>{f=!0;let E=this.zoom;this.zoom=Yt(this.zoom*b,1,22),this.x=T+(this.x-T)*this.zoom/E,this.y=w+(this.y-w)*this.zoom/E,d()},x=b=>{let T=e.getBoundingClientRect();return[b.clientX-T.left-T.width/2,b.clientY-T.top-T.height/2]};this.node.querySelectorAll("[data-zoom]").forEach(b=>b.onclick=()=>b.dataset.zoom==="here"?this.center(this.here,3):_(+b.dataset.zoom)),this.node.querySelectorAll("[data-grade]").forEach(b=>b.onclick=()=>this.select(Sn(b.dataset.grade),!0)),i.onclick=()=>{this.layer=!t.classList.contains("section"),d()},r.onclick=()=>{o=!o,r.setAttribute("aria-pressed",o),r.querySelector("span").textContent=o?"显示地标":"自由选点",r.setAttribute("aria-label",o?"显示校园地标":"隐藏地标，精确选点"),t.classList.toggle("pinless",o),v||(v=requestAnimationFrame(m)),this.node.querySelector(".legend span").textContent=o?"点选位置，双指放大":"点地图任意位置选点"},e.addEventListener("click",b=>{c&&(b.detail||b.pointerType==="touch")&&(b.preventDefault(),b.stopPropagation())},!0),e.onpointerdown=b=>{if(a.size>=2||b.button!==0){a.size&&(c=!0);return}c=a.size>0;let T=x(b),w=b.target.closest("button");l=!w,a.set(b.pointerId,{at:T,start:T}),(w||e).setPointerCapture(b.pointerId)},e.onpointermove=b=>{let T=a.get(b.pointerId);if(!T)return;let w=x(b),E=T.at;if(!(!c&&Fe(T.start,w)<(b.pointerType==="touch"?8:5))){if(c=!0,a.size===2){let R=[...a.values()].find(A=>A!==T).at;_(Fe(R,w)/Math.max(1,Fe(R,E)),...R)}else this.x+=w[0]-E[0],this.y+=w[1]-E[1],d();T.at=w}},e.onpointerup=b=>{let T=a.get(b.pointerId);if(!T||(a.delete(b.pointerId),Fe(T.start,x(b))>(b.pointerType==="touch"?8:5)&&(c=!0),!l||c||a.size))return;let w=Bp(t.getBoundingClientRect(),b.clientX,b.clientY);if(!w)return;let E=Lu(this.nav,w,this.here,this.game.campus.yaw);E&&this.select(E,!0)},e.onpointercancel=e.onlostpointercapture=b=>{a.delete(b.pointerId)&&(c=!0)},e.onwheel=b=>{b.preventDefault(),_(b.deltaY<0?1.24:1/1.24,...x(b))},this.resize=d,d()}select(e,t){if(!e)return;let n=this.game.campus,i=++this.job,r=this.world,{node:a}=this,o=a.querySelector("#details");this.selected=e,a.querySelectorAll(".spot,.loc,.classDot,.pondDot").forEach(d=>{let _=d.dataset.grade?d.dataset.grade===e.id:(Pi(e)?"first":$i(e)?"canteen":e.court?"gym":e.id)===(d.dataset.loc||d.dataset.marker);if(d.classList.toggle("selected",_),d.setAttribute("aria-pressed",_),_&&d.dataset.loc&&t){let x=d.parentElement;x.scrollHeight>x.clientHeight&&(x.scrollTop=d.offsetTop-x.offsetTop-x.clientHeight/2+d.offsetHeight/2),x.scrollWidth>x.clientWidth&&(x.scrollLeft=d.offsetLeft-x.offsetLeft-x.clientWidth/2+d.offsetWidth/2)}});let c=e.indoor&&e.indoor!==n.zone,l=!e.court&&!c&&Fe(this.here,e.point)<.35,f=e.inside||e.walkIn,u=N_(e);o.innerHTML=`<div class="detailTitle"><b>${e.title}</b><span class="meter" aria-live="polite">找路中…</span>${Wp(e)}</div>
   ${u?`<div class="classTabs ${$i(e)||Du(e)?"diningTabs":Pi(e)?"wingTabs":""}" role="group" aria-label="${$i(e)?"食堂入口":Du(e)?"体育馆楼层":Mr(e)?"校道和球场":e.nook?"教学楼后水池和校道":"高一教室"}">${u.map(([d,_,x])=>`<button data-class="${d}" aria-pressed="${x}">${_}</button>`).join("")}</div>`:e.desc?`<p>${e.desc}</p>`:""}
   <div class="btnbar">
    <button class="softBtn" id="jumpTo">${et("pin",16)}${l&&!e.custom?"看正面":"直接到达"}</button>
    ${!l||e.custom?`<button class="mainBtn" id="follow" disabled>${et("route",17)}带我走</button>`:""}
    ${f?`<button class="${l?"mainBtn":"thin"}" id="enterNow">${et("door",16)}${$i(e)?e.id==="meal-right"?"进二楼":"进一楼":e.id==="dorm"?"回寝室":e.id==="auditorium"?"入座区":e.id==="shop"?"进店":e.grade!=null?"进班":"进门"}</button>`:""}
   </div>`,o.querySelector("#locationUrl")&&o.querySelector("#placeLink").parentElement.after(o.querySelector("#locationUrl")),Xp(o,!r&&n.zone==="west"?e.id.replace("west-","west"+n.level+"-"):!r&&n.zone==="canteen"&&n.mealFloor===2?e.id.replace("canteen-","canteen2-"):e.id,e.title),o.querySelectorAll("[data-class]").forEach(d=>d.onclick=()=>this.select(Sn(d.dataset.class)||ip.find(_=>_.id===d.dataset.class),!1));let h=d=>this.game.navigate(e,d,this.travel,this.world);o.querySelector("#jumpTo").onclick=()=>h("now");let p=o.querySelector("#follow");p&&(p.onclick=()=>h("walk")),f&&(o.querySelector("#enterNow").onclick=()=>e.walkIn?this.game.navigate(e.walkIn,"now",null,!0):h("enter")),this.travel=null;let g=a.querySelector("#course");if(r){g.innerHTML="";let d=a.querySelector("#picked"),_=a.querySelector("#intended");d.hidden=!e.custom&&!Pi(e)&&!$i(e)&&!e.court&&!a.querySelector(".pinless"),d.setAttribute("style",Ar(e.point)),_.hidden=!(e.shifted>.33),_.hidden||_.setAttribute("style",Ar(e.requested)),this.resize(),!t&&Mr(e)?this.showRoad(e):!t&&(Pi(e)||e.id==="passage")&&this.zoom<=1.01?this.showWing():!t&&(this.zoom>1||Pi(e)||$i(e)||e.court)&&((Pi(e)||e.id==="passage")&&this.pixelsPerMeter<5.6?this.showWing():this.center(e.point,Pi(e)?4.7:$i(e)||e.court?3.4:0))}let v=()=>i===this.job&&this.game.map===this,m=(d,_)=>{if(!v())return;this.travel=d;let x=o.querySelector(".meter");if(d){if(p&&(p.disabled=!1),x.textContent=l?"就在这里":(e.court?"到馆门约 ":r&&!n.out?"出门后约 ":"约 ")+Math.max(r?1:.1,_!=null?_:Ai(d)).toFixed(r?0:1)+" 米",r&&!l){let b=w=>{let[E,R]=$c(w);return(Ci*E).toFixed(3)+","+(Ds*R).toFixed(3)},T=d.map(b).join(" ");g.innerHTML=`<polyline class="under" points="${T}"/><polyline class="steps" points="${T}"/>${e.shifted>.33?`<polyline class="adjusted" points="${b(e.requested)} ${b(e.point)}"/>`:""}`}}else x.textContent="可以直接到达"};if(r)setTimeout(()=>{v()&&Vp(this.nav,this.here,e.point,m)},26);else if(c){let d=n.courtPath(e);m(d==null?void 0:d.path,d==null?void 0:d.meters)}else m(this.nav.route(this.here,e.point))}};var k_=new L;function jp(s){let e=Gc["memory_"+s][2];return k_.set(e[0],e[1],e[2])}function Yp(s,e){let t=jp(e),n=[t.x,-t.z],i=s.point,r=Math.atan2(t.y-1.497,Math.hypot(n[0]-i[0],n[1]-i[1]));return{...s,yaw:qt(i,n),pitch:.83*r}}function Uu(s,e,t){var o;let n=(o=t.find(c=>c[0]==="find"||c[0]==="treasure"))==null?void 0:o[0];if(!n||e.route||e.photo||e.flight||e.motion===4||!s.parentElement){s.hidden=!0;return}let i=jp(n==="treasure"?"lake":e.zone);i.y+=.039,i.project(e.A.camera);let r=(i.x+1)*innerWidth*.5,a=(1-i.y)*innerHeight*.5;s.hidden=i.z<0||i.z>=1||r<30||r>innerWidth-30||a<122||a>innerHeight-69,s.hidden||(s.style.transform="translate3d("+Math.round(r-25)+"px,"+Math.round(a-48)+"px,0)",s.dataset.pick=n)}var Zc=class{constructor(){this.on=!1,this.nextSong=0,this.bird=1,this.tick=0,this.lastStep=0,this.song=0,this.note=0}init(){let e=this.audio=new(window.AudioContext||window.webkitAudioContext);this.out=e.createGain(),this.out.gain.value=1e-4,this.out.connect(e.destination);let t=e.createBuffer(1,3*e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;this.noise=t;let i=e.createBufferSource();i.buffer=t,i.loop=!0,this.eq=e.createBiquadFilter(),this.eq.type="lowpass",this.eq.frequency.value=630,this.water=e.createGain(),this.water.gain.value=.001,i.connect(this.eq),this.eq.connect(this.water),this.water.connect(this.out),i.start()}enable(e){!this.audio&&e&&this.init(),this.audio&&(this.on=e,e&&this.audio.resume().catch(()=>{}),this.out.gain.setTargetAtTime(e?.52:0,this.audio.currentTime,.053),e&&this.chime())}tone(e,t,n,i=0,r=e,a=.016,o="sine"){if(!this.on)return;let c=this.audio,l=c.currentTime+i,f=c.createOscillator(),u=c.createGain();f.type=o,f.frequency.setValueAtTime(e,l),f.frequency.exponentialRampToValueAtTime(r,l+t),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(n,l+a),u.gain.exponentialRampToValueAtTime(1e-4,l+t),u.connect(this.out),f.connect(u),f.start(l),f.stop(l+t+.04)}chime(){for(let[e,t]of[659.25,783.99,587.33,523.25].entries())this.tone(t,1.22,.109,e*.345),this.tone(t*2.002,.613,.032,e*.345);this.nextSong=2.32}collect(){this.tone(784,.59,.12),this.tone(1046.5,1.19,.098,.161)}update(e,t,n){if(!this.on||document.hidden)return;let i=this.audio,r=i.currentTime;this.tick+=n;let a=e.photo?[e.photo.pos[0],-e.photo.pos[2]]:e.p,o=e.out?Math.min(Fe(a,[42,-26]),Fe(a,[0,0]),Fe(a,[38,54])):100,c=Math.max(0,1-o/21);if(this.water.gain.setTargetAtTime(.01+c*.081,r,.36),this.eq.frequency.setTargetAtTime(340+c*1140,r,.53),this.lastStep-=n,!e.photo&&t>.22&&this.lastStep<=0){this.lastStep=t>3.25?.268:.435;let l=e.out?e.nav.height(a)>.35?198:138:168;this.tone(l,.117,.053,0,56,.011,"triangle")}if(this.bird-=n,e.out&&this.bird<0){let l=e.settings.hour>=18.8,f=1470+Math.random()*666;this.bird=(l?1.21:3.83)+Math.random()*3.94;for(let u=0;u<3;u++)this.tone(l?3224:f+u*74,l?.062:.148,l?.013:.031,u*(l?.094:.198),l?3133:f+300,.018)}if(this.nextSong-=n,this.nextSong<0){let l=[62,67,69,71,0,74,71,69,67,0,64,62,67,69,0,0,59,62,67,69,71,0,74,76,74,71,69,0,67,0,0,0],f=l[this.note],u=h=>440*2**((h-69)/12);f&&(this.tone(u(f),1.74,.058),this.tone(u(f)*2.001,.58,.013)),this.note%4===0&&this.tone(u([43,40,36,38,40,35,36,43][this.note/4]),2.62,.043),this.note=(this.note+1)%l.length,this.nextSong=this.note?.426:12.8}}};var Ke=s=>document.querySelector(s);var Jp="baogao.toy.album.v1",Kp={seat:"railSeat",road:"railRoad",rail:"railRoad"},O_={point:[-86.329,1.776],yaw:-.5952,pitch:-.118},B_={point:[-86.3295,.9502],yaw:-.3221,pitch:-.0984},Zp=s=>Math.cos(s.yaw)>.36,$p=(s,e)=>e!=null&&e.end&&Zp(s)?"railSeat":e==null?void 0:e.shot,Qc={schoolLane:["laneCourt","看左边球场"],laneCourt:["laneWing","回看格架楼"],laneWing:["laneReturn","走到弯道"],laneReturn:["laneGym","望体育馆"],laneGym:["laneReturn","回望礼堂"],laneDusk:["schoolLane","回到校道"],lastDesk:["railSeat","坐在栏边"],railSeat:["railRoad","站起来看"],railRoad:["lastDesk","转向台阶"],poolArc:["pondWalk","看池边路","近景"],pondWalk:["poolArc","看全景","全景"],lotusEast:["lotusWest","看白砖地"],lotusWest:["lotusEast","看睡莲池"],fishTiny:["lotusEast","看睡莲池"]},Nu=!!(navigator.maxTouchPoints||matchMedia("(pointer:coarse)").matches),el=[[8.08,"早读","08:05"],[15,"午后","15:00"],[17.75,"放学","17:45"],[20.5,"晚自习","20:30"]],cn=(s,e,t="",n="",i="")=>`<button type="button" class="${t?"pill":"round"} ${i}" data-do="${s}" aria-label="${n||t}" title="${n||t}">${e?et(e):""}${t?"<span>"+t+"</span>":""}</button>`,Fu=(s,e,t)=>s.map(([n,i],r)=>`<button class="${n===t?"chosen":""}" data-set="${e}" data-val="${n}" aria-pressed="${n===t}">${i}</button>`).join(""),z_=()=>`<button class="close" aria-label="关闭" data-do="close">${et("close",18)}</button>`;function H_(){let s={};try{s=JSON.parse(localStorage.getItem(Jp))||{}}catch{}let{style:e,quality:t,third:n,hour:i,visited:r,found:a,done:o,run:c}=s;return{style:[0,1,2].includes(e)?e:2,quality:[0,1,2].includes(t)?t:Nu?1:2,hour:el.some(l=>l[0]===i)?i:15,third:n===!0,run:c===!0,visited:gn.filter(l=>Array.isArray(r)&&r.includes(l.id)).map(l=>l.id),found:yi.filter(([l])=>Array.isArray(a)&&a.includes(l)).map(l=>l[0]),done:!!o}}var ku=class{constructor(){var e,t;this.settings=H_(),(e=window.__campusNet)!=null&&e.low?this.settings.quality=0:(t=window.__campusNet)!=null&&t.mobile&&(this.settings.quality=Math.min(this.settings.quality,1)),this.visited=this.settings.visited,this.found=this.settings.found,this.sheet=Ke("#sheet"),this.shade=Ke("#shade"),this.hud=Ke("#hud"),this.sound=new Zc,this.ready=!1,this.busy=!1,this.popup=null,this.map=null,this.cont=[],this.liveKey="",this.routePause=!1,this.vis="",this.albumIndex=-1}save(){try{localStorage.setItem(Jp,JSON.stringify(this.settings))}catch{this.warned||this.toast("当前浏览器无法写入记录，本次漫游仍可继续。",4300),this.warned=!0}}async start(){var h,p,g,v;let e=Ke("#load"),t=m=>{e.value=window.__campusNet?Math.max(e.value,70+26*m):8+m*88,m>.35&&(Ke("#loading").textContent=m>.8?"正在点亮场景…":"正在铺好回学校的路…")};e.value=5;let n=this.campus=new qc(Ke("#campus"),this.settings,t);if(n.albumUI=!0,this.controls=Op(this),await n.boot(),(h=window.__campusNet)!=null&&h.stopped)return;let i=m=>{let{hash:d,searchParams:_}=new URL(m),x=new URLSearchParams(d.slice(1)),b=T=>x.get(T)||_.get(T);return{request:b("visit"),to:b("to"),angle:b("angle"),frame:b("frame")==="1",memory:b("memory")==="1"}};window.addEventListener("hashchange",m=>{JSON.stringify(i(m.oldURL))!==JSON.stringify(i(m.newURL))&&location.reload()});let{request:r,to:a,frame:o,memory:c,angle:l}=i(location.href),f=r==="first-end"&&Object.hasOwn(Kp,l)?Kp[l]:null;if(r){let m=Sn(r)||zp(r,n.world.nav),d=f?{...m,...l==="rail"?B_:O_}:m,_=/^canteen2-[012]$/.test(r),x=/^west([234])-([0-3])$/.exec(r),b=x?"west-"+x[2]:_?r.replace("canteen2-","canteen-"):r,T=Object.entries(Et).find(([w,E])=>E.some(R=>R.id===b));if(d)await n.visit("world",d),(d.custom||d.id.startsWith("meal-"))&&(this.lastPin=d);else if(T){let[w,E]=T;await n.visit(w,{...E.find(R=>R.id===b),mealFloor:_?2:1,...x?{floor:Number(x[1])}:{}}),this.visited.includes(ni(w))||this.visited.push(ni(w)),this.save()}}if(n.onCourt=m=>{this.drawHUD(),this.nextHUD=0,this.stale=!0},n.onFloor=(m,d)=>{this.drawHUD(),this.toast((d?"四班池边连廊":"教学楼东廊")+" · "+m+" 楼"),this.nextHUD=0},n.onArrive=m=>{if(m.delta){n.stairs(m.delta,m.west);return}if(m.viaDoor){this.nextEntry=m.court?m:m.id;return}this.toast("已到达 · "+m.title)},(p=window.__campusNet)!=null&&p.stopped)return;this.install(),this.findBtn=Ke("#findspot"),this.findBtn.innerHTML=et("star",16),this.findBtn.onclick=()=>{this.findBtn.hidden||this.action(this.findBtn.dataset.pick)},this.drawHUD(),this.updateContext(),this.ready=!0,e.value=100,(g=window.__campusNet)==null||g.complete(),Ke("#cover").style.opacity="0",Ke("#cover").style.pointerEvents="none",setTimeout(()=>{Ke("#cover").hidden=!0},413),this.hud.hidden=!1,this.last=performance.now(),this.lastPaint=0,this.nextHUD=0,this.ticks=[],this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),Ke("#hint").innerHTML=Nu?"左手推摇杆走路　·　右手拖动画面转头":"W A S D 移动　·　拖动画面转头　·　按 M 打开地图",Ke("#hint").hidden=!1,setTimeout(()=>this.learned(),7650);let u=jt.findIndex(m=>{var d;return m[0]===((d=window.__campusNet)==null?void 0:d.shot)});if(u>=0)this.learned(),n.mount=!0,this.gallery(u);else if(r&&n.out&&Sn(r)&&Sn(a))this.showMap(Sn(a).id);else if(r&&o){let m=n.out?f||((v=Sn(r))==null?void 0:v.shot):n.zone==="west"?l==="dusk"?"laneDusk":"fromLanding":null,d=jt.findIndex(_=>_[0]===m);d>=0&&(this.learned(),n.mount=!0,n.memoryOn=c,this.gallery(d))}}loop(e){if(requestAnimationFrame(this.loop),document.hidden||this.busy||this.popup||!this.ready){this.last=e;return}let t=this.campus,n=this.settings,i=this.controls.read(),r=this.stale||t.route||t.flight||t.shift||this.lookBefore!==t.yaw||this.upBefore!==t.pitch||i.x||i.y||i.lr||i.ud||n.third,a=r?n.quality===2&&!Nu?13:29:t.A.canals.uniforms.lakeOn.value>.5?55:238;if(e-this.lastPaint<a)return;let o=Math.max(0,Math.min((e-this.last)*.001,r?.12:.275));this.lastPaint=e,this.last=e,this.lookBefore=t.yaw,this.upBefore=t.pitch,this.stale=!1;let c=t.update(o,i);if(t.photo||Uu(this.findBtn,t,this.cont),this.sound.update(t,c,o),this.nextEntry){let l=this.nextEntry;this.nextEntry=null,l.court?this.intoCourt(l.court,!0):this.openDoor(l)}else!t.photo&&e>this.nextHUD&&(this.updateContext(),this.nextHUD=e+126)}install(){var e;document.addEventListener("click",t=>{let n=t.target.closest("button");!n||this.busy||(n.dataset.do&&this.action(n.dataset.do),n.dataset.set&&this.set(n.dataset.set,Number(n.dataset.val)),n.dataset.look!==void 0&&this.set("style",Number(n.dataset.look)),n.dataset.visit&&this.toMark(n.dataset.visit),n.dataset.view!==void 0&&this.gallery(Number(n.dataset.view)))}),this.shade.onclick=t=>{t.target===this.shade&&this.close()},window.addEventListener("resize",()=>this.resize()),(e=window.visualViewport)==null||e.addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{let t=this.sound.audio;t&&(document.hidden?t.suspend().catch(()=>{}):this.sound.on&&t.resume().catch(()=>{}))}),Ke("#campus").addEventListener("webglcontextlost",t=>{t.preventDefault(),this.ready=!1,Qp("画面暂时中断，请重新载入。")})}resize(){var t,n;let e=this.campus;e.resize(),this.stale=!0,(n=(t=this.map)==null?void 0:t.resize)==null||n.call(t),this.popup&&!this.busy&&e.update(0,{})}learned(){Ke("#hint").hidden=!0}toast(e,t=2470){clearTimeout(this.notice);let n=Ke("#toast");n.hidden=!1,n.textContent=e,this.notice=setTimeout(()=>n.hidden=!0,t)}dialog(e,t,n,i,r=""){this.controls.reset(),this.learned(),Ke("#toast").hidden=!0,this.popup=e,this.shade.hidden=!1,this.sheet.className=e+(e==="map"&&!this.map.world?" inside":""),this.sheet.innerHTML=`<div class="shd"><h2 id="title">${et(n,22)}${t}</h2>${r}${z_()}</div>${i}`,this.sheet.scrollTop=0,this.sheet.focus({preventScroll:!0})}close(){var e;this.popup=null,this.map=null,this.shade.hidden=!0,this.sheet.innerHTML="",(e=this.controls)==null||e.reset(),this.stale=!0,this.last=performance.now()}async load(e,t="正在开门"){if(this.busy)return;let n=Ke("#busy");this.busy=!0,Ke("#toast").hidden=!0,this.close(),this.learned();let i=setTimeout(()=>{n.hidden=!1,n.querySelector("b").textContent=t},165);try{await e(),this.nextHUD=0,this.liveKey="",this.drawHUD(),this.updateContext()}catch(r){console.error(r),this.toast("没能进入这一处，请用地图回到广场。")}finally{clearTimeout(i),n.hidden=!0,this.busy=!1,this.stale=!0,this.last=performance.now()}}drawHUD(){let e=this.campus,t=this.settings;this.hud.hidden=!!e.photo,Ke("#glimpses").hidden=!e.photo;let n=t.third;Ke("#menu").innerHTML=cn("book","book","","纪念册与寻物（B）")+cn("album","bookPic","","校园取景（G）")+cn("options","art","","画风和设置（P）")+cn("map","map","地图","打开地图（M）","gold"),Ke("#quick").innerHTML=cn("speed",t.run?"running":"walk","",t.run?"切换为步行（R）":"切换为跑步（R）",t.run?"on":"")+cn("perspective",n?"eye":"person","",n?"切换到第一人称（V）":"跟随住校生（V）")+cn("snap","camera","","拍照（C）"),Ke("#sun").innerHTML=et(t.hour===20.5?"moon":"sky",24),Ke("#clock").textContent="宝安高级中学 · "+el.find(r=>r[0]===t.hour)[2];let i=Ke("#back");i.hidden=e.out||!!e.photo,i.innerHTML=et("back",16)+(e.zone==="hall"?"回羽毛球馆":e.zone==="dorm3"?"回到院子":e.zone==="east"||e.zone==="west"?"回到一楼":"回校园"),this.liveKey="",e.photo&&this.renderGallery()}updateContext(){var I,O;let e=this.campus;if(!e||e.photo)return;let[t,n]=e.nearest(),i=e.out&&Bn(e.p),r=i||t,[a,o]=e.p,c=e.out&&a>Y.east&&a<Y.pass+2.29&&o>-.454&&o<18.24,l=e.out&&a<-11.38&&a>-79.4&&o>31.22&&o<46.13&&!(r.id==="classroom"&&n<5.7),f=r.id==="first"||r.id==="passage",[u,h]=e.out?rl(...e.p):[0,0],p=u>-45.54&&u<-22.52&&h>45.81&&h<55.17,g=e.out&&e.p[0]<-104.5&&e.p[0]>-147.7&&e.p[1]>-3.79+Y.hallShift&&e.p[1]<20.25+Y.hallShift,[v,m]=al(...e.p),d=e.out&&Math.abs(v)<3.385&&m>-2.6&&m<15.89,_=e.out&&Fe(e.p,ft.canteen.point)<5.8,x=e.out&&Fe(e.p,ji.point)<8.6,b=e.out?i?r.title:c?ft.passage.title:l?"红廊亭旁教学楼":f?"西侧教学区":x?ji.title:d?m>10.87?"二楼饭堂门口":"饭堂外楼梯":g?"西侧礼堂":p?"宿舍楼下 · 小卖部":n>31?"校园漫步":r.title:e.zone==="canteen"?"学生食堂 · "+(e.mealFloor===2?"二楼":"一楼"):On[e.zone];Ke("#where").textContent=e.zone==="east"||e.zone==="west"?On[e.zone]+" · "+e.level+" 楼":b;let T=x||d?"canteen":c?"passage":ni(r.id);e.out&&(!f&&n<6||i||c||x||d)&&!this.visited.includes(T)&&(this.visited.push(T),this.save());let w=Ke("#prompt");if(w.hidden=!e.route&&!e.flight,e.flight){let U=e.flight;Ke("#guide").innerHTML=et("route",18)+"<b>"+(U.west?"池边半圆梯":"水庭楼梯")+"</b><span>"+U.level+" 楼 → "+(U.level+U.delta)+" 楼</span>"+et("close",14)}else if(e.route){let U=e.route;Ke("#guide").innerHTML=et("route",18)+`<b>${U.pin.viaDoor?"正走向门口":U.pin.title}</b><span>${Math.max(1,Math.ceil(U.meters))} 米</span>`+et("close",15),Ke("#guide").title="停止带路"}let E=[],R=(U,G,F)=>E.push([U,G,F]);if(!e.route&&!e.flight)if(e.out){Fe(e.p,wa(1).point)<3.37&&R("up","route","上二楼"),(d||_)&&(m>10.88&&d?(R("meal-in","door","进二楼饭堂"),R("meal-down","route","下楼")):(_&&R("enter-canteen","door","进一楼饭堂"),R("meal-up","route","上二楼"),d&&m>1.8&&R("meal-down","route","下楼")));for(let U of Object.keys(ti)){if(E.length)break;let G=ft[U],F=Fe(G.point,e.p),B=Fe(ti[G.id],e.p);if((F<2.85||B<(G.id==="classroom"?2.16:G.id==="canteen"?10.35:Fe(G.point,ti[G.id])+2.29))&&e.nav.clear(e.p,ti[G.id])){R("enter-"+G.id,"door",{classroom:"进教室",dorm:"回 306",gym:"进体育馆",canteen:"进食堂"}[G.id]);break}}if(n<5.3&&r.id==="stairs"&&R("up","route","去爬楼梯"),((I=E[0])==null?void 0:I[0])==="enter-dorm"&&R("dormfloor","eye","三楼外廊"),!E.length&&p&&R("outside-shop","route","出店"),!E.length&&g&&Fe(e.p,ft.auditorium.point)>6.6&&R("outside-auditorium","route","回门厅"),!E.length&&c)R("outside-first-end","route","沿前廊走到尽头"),R("frame","camera","看转角");else if(!E.length&&i)if(r.end)R("outside-first","route","回四班门口"),R("frame","camera",Zp(e)?"坐在栏边":"旧照角度");else if(r.nook)if(r.nook==="fields")R("outside-gym","route","沿路去体育馆"),R("frame","camera","看校道两头");else if(r.nook==="dusk")R("frame","camera","楼上看夕阳"),R("pondUp","route","上半圆梯");else if(r.nook==="bridge"&&o<Y.pondBack-.35)R("pondUp","route","上半圆梯"),R("outside-first-water","route","绕到对岸");else{let[U,G]={cross:o>Y.mid?["bridge","去池边连廊"]:["bridge","穿过过道"],bridge:["bank","走到栏杆边"],water:["rear","看四班后窗"],rear:["lily","去看睡莲"],lily:["water","看半圆梯"],road:["fields","沿校道走到弯道"],fence:["playground","走进球场"],playground:["fence","走回校道"],wing:["bend","去弯道"],bend:["road","走回四班"],lotus:["tiles","去白砖地"],tiles:["koi","去看小鱼"],koi:["bank","去池边路"],bank:["lotus","去睡莲池"]}[r.nook];R("outside-"+je[U].id,"route",G),R("frame","camera","旧照角度")}else Li(e.p)?R("outside-"+r.id,"route","走到前廊"):(R("inside-"+r.id,"door","进"+r.title),r.grade>=3&&o<Y.front&&R("outside-first-cross","route","去过道"),r.grade<=2&&o<Y.front&&R("outside-first-lotus","route","去睡莲池"));else!E.length&&!f&&n<5.29&&(r.id==="lake"&&this.found.length===yi.length&&!this.settings.done?R("treasure","star","打开铁盒"):r.inside?R("enter-"+r.id,"door","去门口"):r.walkIn?R("inside-"+r.id,"door",r.id==="shop"?"进小卖部":"走近舞台"):R("frame","camera",r.id==="front"?"校园取景":"看取景位"))}else{let U=Et[e.zone][0];e.zone==="dorm3"&&(Fe(e.p,U.point)<=2.408?R("door306","door","进 306"):R("to306","route","走回 306")),(e.zone==="east"||e.zone==="west")&&(e.zone==="west"&&e.level===2&&e.p[1]<16.87?R("laneDusk","camera","看夕阳"):e.level<4&&R("up","route","上一层"),R("down","route","下一层"));let G=yi.find(([F])=>F===e.zone);if(G&&!this.found.includes(e.zone)){let F=Et[e.zone][G[1]];Fe(e.p,F.point)<(e.zone==="dorm"?1.45:e.zone==="classroom"?1.32:2.95)&&e.nav.clear(e.p,F.point)&&R("find","tag","拾起旧物")}e.zone==="gym"&&R("hall","route","上二楼主馆"),e.zone==="hall"&&R("lowerCourt","route","下一楼"),e.zone==="hall"&&Fe(e.p,U.point)<4.1&&!E.length&&R("indoor","map","馆内导览"),e.zone==="dorm"&&Fe(e.p,U.point)<1.51&&R("dormfloor","eye","三楼外廊"),(e.zone==="dorm"||!E.length)&&Fe(e.p,U.point)<1.84&&R("indoor","map",e.zone==="classroom"?"去座位":e.zone==="dorm"?"去阳台":"室内导览")}if(!e.flight&&!e.route){let U=Pu(e);e.rest?E=[["stand","chair","起身"]]:U&&e.time>=e.waveUntil&&(E.length===2&&(e.out||((O=E[0])==null?void 0:O[0])==="find")&&E.pop(),E.length<2&&R("sit","chair",U.title))}this.cont=E,Uu(this.findBtn,e,E);let A=E.map(U=>U.join(".")).join();(A!==this.liveKey||!A&&Ke("#actions").childElementCount)&&(this.liveKey=A,Ke("#actions").innerHTML=E.map(([U,G,F],B)=>cn(U,G,F,F,B?"":"gold")).join(""));let M=Ke("#locationHint");M.hidden=!this.settings.third||e.follow||!!e.route||!!e.flight,M.hidden||(M.textContent=(e.zone==="gym"||e.zone==="hall")&&e.p[0]<-16?"楼梯间 · 第一人称":"靠近墙壁，暂用第一人称")}async action(e){var n,i,r,a,o;if(this.busy||!this.ready)return;this.learned();let t=this.campus;if(t.flight&&e!=="stop"&&e!=="snap"&&e!=="escape"){this.toast("正在上下楼。点路线末端的 × 可回到出发层。",1300);return}if(e==="escape"){this.popup?this.close():t.photo?this.action("exitAlbum"):t.route||t.flight?this.action("stop"):t.rest?this.action("stand"):t.out?this.options():this.action("back");return}if(e==="use"){this.cont.length?this.action(this.cont[0][0]):t.route||t.flight?this.action("stop"):this.action("map");return}if(e==="close"){this.close();return}if(e==="stop"){t.stop(),this.stale=!0,this.updateContext();return}if(e==="map"||e==="indoor"){if(e==="indoor"&&["dorm","classroom"].includes(t.zone)){let c=Et[t.zone][t.zone==="dorm"?3:1];t.walkTo(c),this.stale=!0,this.updateContext();return}this.showMap();return}if(e==="options"||e==="time"){this.options();return}if(e==="sit"||e==="stand"){let c=Pu(t);t.rest?t.stand():c&&e==="sit"?t.sit(c):this.toast("走到后排座位或长椅旁，就能坐下。"),t.update(0,{}),this.stale=!0,this.updateContext();return}if(e==="speed"){this.set("run",+!this.settings.run),this.toast(this.settings.run?"已切换为跑步":"已切换为步行");return}if(e==="perspective"){this.set("third",+!this.settings.third),this.toast(this.settings.third?"第三人称 · 跟随住校生":"第一人称 · 自由参观");return}if(e.startsWith("inside-")||e.startsWith("outside-")){let c=Sn(e.slice(e.indexOf("-")+1));c&&this.navigate(e.startsWith("inside-")?c.walkIn:c,"walk",null,!0);return}if(e==="meal-in"){this.openDoor("meal-right",!0);return}if(e==="meal-down"||e==="meal-up"){this.navigate(e==="meal-up"?Mi:rp,"walk",null,!0);return}if(e.startsWith("enter-")){this.openDoor(e.slice(6));return}if(e==="pondUp"){t.stairs(1,!0)||this.toast("请从四班池边连廊上楼。"),this.stale=!0,this.updateContext();return}if(e==="up"||e==="down"){t.stairs(e==="up"?1:-1)||this.toast("请从水庭一楼的楼梯口上楼。"),this.stale=!0,this.updateContext();return}if(e==="dormfloor"){this.visited.includes("dorm")||(this.visited.push("dorm"),this.save()),this.load(()=>t.visit("dorm3"),"正在上三楼");return}if(e==="door306"){this.openDoor("dorm",!0);return}if(e==="to306"){t.walkTo(Et.dorm3[0]),this.updateContext();return}if(e==="hall"||e==="lowerCourt"){t.walkCourt()||this.toast("请在馆内梯口重新选路。"),this.updateContext(),this.stale=!0;return}if(e==="back"){if(t.zone==="west"){this.load(()=>t.visit("world",{...kc(1),yaw:-Math.PI/2,pitch:.148}));return}if(t.zone==="east"){this.load(()=>t.visit("world",{...wa(1),yaw:Math.PI,pitch:-.025}));return}if(t.zone==="hall")this.load(()=>t.visit("gym",Et.gym[2]));else if(!t.out){let c=t.zone==="canteen"?t.mealFloor===2?Mi:ji:Dh(ni(t.zone));this.load(()=>t.visit("world",{...c,yaw:c.yaw+Math.PI,pitch:c===Mi?-.333:0}),"正在回到校园")}return}if(e==="sound"){try{this.sound.enable(!this.sound.on),this.options()}catch{this.toast("此浏览器没有可用的音频设备")}return}if(e==="book"){this.book();return}if(e==="help"){this.help();return}if(e==="mount"){t.mount=t.mount===!1,this.resize(),t.update(0,{}),this.renderGallery();return}if(e==="views"){this.dialog("viewgrid","校园取景","bookPic",`<div class="snaplist">${jt.map(([c,l],f)=>`<button data-view="${f}" aria-current="${f===this.albumIndex?"true":"false"}"><img src="${Ji("find-"+c)}" alt=""><b><small>${String(f+1).padStart(2,"0")}</small>${l}</b></button>`).join("")}</div>`),(n=this.sheet.querySelector("[aria-current=true]"))==null||n.scrollIntoView({block:"center"});return}if(e==="snap"){this.snap();return}if(e==="greet"){if(t.photo)return;t.stop(),this.close(),this.set("third",1),t.waveUntil=t.time+2.41;return}if(e==="find"){let c=yi.find(l=>l[0]===t.zone);c&&!this.found.includes(t.zone)&&Fe(t.p,Et[t.zone][c[1]].point)<3&&(this.found.push(t.zone),t.shadowDist=0,this.cont=[],this.save(),this.sound.collect(),this.dialog("find",c[2],"tag",`<div class="pad"><img class="notePhoto" src="${Ji("note-"+t.zone)}" alt="${c[2]}"><p class="memoryHead">${c[3]}</p><div class="pagebar"><span>旧物　${this.found.length} / 5</span><button class="thin" data-do="book">翻开纪念册</button></div><div class="btnbar"><button class="mainBtn" data-do="close">收好，继续走</button></div></div>`));return}if(e==="treasure"&&this.found.length===yi.length){this.settings.done=!0,this.save(),this.sound.collect(),this.dialog("find","留给下次回来的你","star",`<div class="pad"><img class="notePhoto" src="${Ji("note-lake")}" alt="湖心亭长椅上的铁盒"><div class="memoryHead"><strong>2012 年 6 月　晴</strong><p>“以为毕业那天会说很多话。结果你只是把校服递过来，说，签大一点啊，我怕以后找不到。”</p></div><p class="note">铁盒里有一张空白相纸。选一个记得最清楚的地方，替那年的自己拍下来。</p><div class="lightrow"><button class="mainBtn" data-do="album">去取景</button></div></div>`);return}if(e==="laneDusk"){t.photo||(t.mount=!0),this.gallery(jt.findIndex(c=>c[0]==="laneDusk"));return}if(e==="album"||e==="frame"){if(t.photo){this.action("exitAlbum");return}let c=0;if(e==="frame"){let l=Bn(t.p)||t.nearest()[0];(l.end||l.nook)&&(t.mount=!0),c=Math.max(0,jt.findIndex(f=>f[0]===$p(t,l)))}else t.out&&((i=Bn(t.p))!=null&&i.end||(r=Bn(t.p))!=null&&r.nook)?(t.mount=!0,c=jt.findIndex(l=>l[0]===$p(t,Bn(t.p)))):t.out||(c=jt.findIndex(l=>l[0]===(t.zone==="hall"?"big":t.zone==="dorm3"?"upfloor":t.zone==="west"?"fromLanding":t.zone==="east"?"upward":ft[t.zone].shot)));this.gallery(c);return}if(e==="otherView"&&t.photo){let c=Qc[t.photo.key];c&&this.gallery(jt.findIndex(l=>l[0]===c[0]));return}if(e==="byRail"&&((o=Qc[(a=t.photo)==null?void 0:a.key])!=null&&o[2])){t.memoryOn=!t.memoryOn,t.shadowDist=0,t.update(0,{}),this.renderGallery();return}if(e==="prev"||e==="next"){this.gallery((this.albumIndex+jt.length+(e==="prev"?-1:1))%jt.length);return}if(e==="exitAlbum"){let c=this.beforePhoto;if(!c)return;await this.load(()=>t.visit(c.zone,c.pose),"正在回到原位"),this.beforePhoto=null,this.albumIndex=-1,t.memoryOn=!1;return}if(e==="screen")try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen(),this.options()}catch{this.toast("浏览器未开启全屏")}}showMap(e=null){this.map=new Jc(this,e),this.map.show()}async openDoor(e,t=!1){let n=e==="meal-right";e=ni(e);let i=this.campus,r=Dh(e);if(!t&&i.out&&Fe(i.p,r.point)>1.45&&i.walkTo(r)){this.stale=!0,this.updateContext();return}return this.visited.includes(e)||(this.visited.push(e),this.save()),this.load(()=>i.visit(e,e==="canteen"?{...Et.canteen[0],mealFloor:n?2:1}:void 0),"正在进入"+On[e])}async intoCourt(e,t){let n=this.campus;return this.visited.includes("gym")||(this.visited.push("gym"),this.save()),this.load(async()=>{await n.visit(t?"gym":e),t&&e==="hall"&&!n.walkCourt()?this.toast("可以从一楼场边的楼梯上楼。"):n.route||this.toast("已到达 · "+On[e])},"正在进入体育馆")}async navigate(e,t,n,i){let r=this.campus;if(this.close(),i&&(this.lastPin=e.custom||e.id.startsWith("meal-")?e:null),e.indoor&&r.env.selectCourt&&e.indoor!==r.zone){t==="walk"?(r.walkCourt(e)||this.toast("请到梯口再试一次。"),this.stale=!0,this.updateContext()):await this.load(()=>r.visit(e.indoor,e),"正在前往"+e.title);return}if(e.court){if(t!=="walk")return this.intoCourt(e.court,!1);if(r.env.selectCourt)return this.navigate({...Et[e.court][0],indoor:e.court},t,null,!1);e={...e,viaDoor:!0}}if(t==="enter"){this.openDoor(e.id,!0);return}if(i&&!r.out){let a=r.zone==="west"?je.bridge:ft[ni(r.zone)];await this.load(()=>r.visit("world",a),"正在回到校园")}if(t==="walk"){if(!r.walkTo(e,n)){this.toast("未能找到连通的路，请选择直接到达。");return}}else r.place(e),r.update(0,{});this.stale=!0,this.updateContext()}set(e,t){var r;let n=this.campus,i=this.settings;(e==="style"||e==="hour")&&(e==="hour"&&((r=n.photo)==null?void 0:r.key)==="laneDusk"?n.photo.hour=t:i[e]=t,n.light()),e==="run"&&(i.run=!!t),e==="third"&&(i.third=!!t,n.moveYaw=n.yaw,n.restView(),n.waveUntil=0),e==="quality"&&n.quality(t),this.save(),this.drawHUD(),this.updateContext(),n.update(0,{}),this.stale=!0,this.popup==="options"&&this.options()}renderGallery(){let[e,t]=jt[this.albumIndex],n=Qc[e],i=!!this.campus.memoryOn,r=n!=null&&n[2]?`<button class="matchShot" data-do="byRail" aria-label="捞球那天" title="显示或隐藏栏杆旁的五位同学" aria-pressed="${i}"><span>${i?"只看风景":"捞球那天"}</span><b>${i?"空景":"捞球"}</b></button>`:"",o=e==="schoolLane"||e==="laneGym"?`<button class="matchShot sunsetJump" data-do="laneDusk" aria-label="楼上看落日">${et("sky",16)}<span>看落日</span><b>落日</b></button>`:r,c=e==="schoolLane"?"球场":e==="laneGym"?"回望":n==null?void 0:n[2],l=n?`<div class="matchPair ${o?"withMemory":""}"><button class="matchShot" data-do="otherView" aria-label="${n[1]}">${et("eye",17)}<span>${n[1]}</span><b>${c||n[1]}</b></button>${o}</div>`:"",f=this.settings,u=el.find(p=>p[0]===this.campus.viewHour),h=String(this.albumIndex+1).padStart(2,"0");Ke("#glimpses").innerHTML=`<div class="gtop">${cn("exitAlbum","back","回原位","回到漫游位置")}${l}<div>
  ${cn("mount","fullscreen",this.campus.mount===!1?"横幅":"满屏","切换横幅和满屏","fitBtn")}
  ${cn("options","art","","调整画风和时间")+cn("snap","camera","拍照","保存相片","gold")}</div></div>
  <div class="printExtras">
   <div class="studio"><small>宝安高级中学　·　2009 — 2012</small><b>${t}</b></div>
   <div class="stamp"><span>NO. ${h}</span><span>${u[2]}　${u[1]}</span></div>
   <div class="looks">${[2,1,0].map(p=>`<button data-look="${p}" aria-pressed="${p===f.style}">${Ph[p]}</button>`).join("")}</div>
  </div>
  <div class="gbottom">${cn("prev","left","","上一处")}<button class="counter dark" data-do="views" aria-label="打开全部取景位"><small>${h}　/　${jt.length}</small><b><span class="fullName">${t}</span><span class="printName">全部取景位</span>${et("grid",16)}</b></button>${cn("next","right","","下一处")}</div>`}gallery(e){var n;let t=this.campus;t.photo||(this.beforePhoto={pose:t.pose(),zone:t.zone}),(n=Qc[jt[e][0]])!=null&&n[2]||(t.memoryOn=!1),this.albumIndex=e,this.load(()=>t.picture(jt[e][0]),"正在换取景位")}snap(){let e=this.campus,t=e.snap(),n=e.photo?jt[this.albumIndex][1]:e.out?(Bn(e.p)||e.nearest()[0]).title:On[e.zone];this.dialog("snap",n,"camera",`<div><img alt="保存的校园画面" src="${t}"><div class="pad"><p class="note">画面已去除按钮。手机上也可以长按图片保存。</p><a class="mainBtn" download="宝高·${n}.jpg" href="${t}">${et("save",18)} 保存相片</a></div></div>`)}options(){let e=this.settings,t=this.sound.on,n=this.popup==="options"?this.sheet.scrollTop:0,i=(r,a)=>`<div class="group"><h3 class="label">${r}</h3><div class="choices">${a}</div></div>`;this.dialog("options","光影与画风","art",`<div class="pad">
  <div class="group"><div class="styleGrid">${[2,1,0].map(r=>`<button class="${e.style===r?"chosen":""}" data-set="style" data-val="${r}" aria-pressed="${e.style===r}"><img alt="" src="${Ji("thumb"+r)}">${Ph[r]}</button>`).join("")}</div></div>
  ${i("校园时光",Fu(el.map(([r,a,o])=>[r,a+"<small>"+o+"</small>"]),"hour",this.campus.viewHour))}
  ${this.campus.photo?"":i("视角",Fu([[0,"第一人称"],[1,"第三人称"]],"third",+e.third))}
  ${i("画面质量",Fu([[0,"省电"],[1,"均衡"],[2,"精细"]],"quality",e.quality))}
  <div class="lightrow"><button class="softBtn" data-do="sound">${et(t?"sound":"off",18)}声音${t?"开":"关"}</button>
  ${this.campus.photo?"":`<button class="softBtn" data-do="greet">${et("person",17)}挥挥手</button><button class="softBtn" data-do="album">${et("bookPic",17)}校园取景</button>`}</div>
  <div class="lightrow"><button class="thin" data-do="help">${et("help",17)}怎么玩</button>
  ${document.fullscreenEnabled?`<button class="thin" data-do="screen">${et("fullscreen",17)}${document.fullscreenElement?"退出全屏":"全屏"}</button>`:""}
  <button class="mainBtn" data-do="close">${et("tick",17)}完成</button></div></div>`),this.sheet.scrollTop=n}book(){let e=this.found.length===yi.length;this.dialog("book","青春纪念册","book",`<div class="pad">
   <div class="memoryHead"><strong>宝安高级中学　2009 — 2012</strong><p>走过 ${this.visited.length} / ${gn.length} 处　·　找到 ${this.found.length} / 5 件旧物</p></div>
   <div class="pagebar"><span>找到金色星标，轻点拾起旧物。</span><button data-do="album" class="tab">校园取景 ${et("right",13)}</button></div>
   ${yi.map(([t,n,i,r,a],o)=>{let c=this.found.includes(t);return`<div class="record ${c?"found":""}">${c?`<img class="noteSmall" alt="" src="${Ji("note-"+t)}">`:""}<div><h3>${et(c?"tick":"tag",16)}${c?i:On[t]}</h3><p class="note">${c?r:a}</p></div><button class="mini" data-visit="${t}">${c?"再去看看":"去寻找"}</button></div>`}).join("")}
   ${e?`<div class="record"><div><h3>${et("star",17)}湖心亭的铁盒</h3><p class="note">${this.settings.done?"“签大一点啊，我怕以后找不到。”":"五件旧物集齐了，去生物园的木亭看看。"}</p></div><button class="mini" data-visit="lake">去水亭</button></div>`:""}
   <p class="note">旧物和寄语是为游戏创作的故事，记录保存在当前浏览器。</p></div>`)}async toMark(e){let t=this.campus;if(e==="lake"){this.showMap("lake");return}let n=e==="hall"?"gym":e;this.visited.includes(n)||(this.visited.push(n),this.save());let i=Yp(Et[e][yi.find(r=>r[0]===e)[1]],e);e!==t.zone&&await this.load(()=>t.visit(e),"正在前往"+On[e]),this.close(),Fe(t.p,i.point)>.27?t.walkTo(i):t.place(i),this.updateContext()}help(){this.dialog("help","在宝高走一走","compass",`<div class="pad"><div class="tips">
  <p><b>手机</b>　推左下摇杆移动，拖动空白处转头。点小人切换第一或第三人称，点步行图标切换跑步。靠近教室后排或长椅可坐下，移动时起身。横屏能看到更宽的画面。</p>
  <p><b>电脑</b>　<kbd>WASD</kbd> 移动，按住 <kbd>Shift</kbd> 跑。拖动或方向键转头。<kbd>E</kbd> 互动，<kbd>X</kbd> 坐下或起身，<kbd>M</kbd> 地图，<kbd>V</kbd> 视角，<kbd>C</kbd> 拍照，<kbd>Esc</kbd> 返回。</p>
  <p><b>找路</b>　从地图点数字或地名，再选「带我走」或「直接到达」。双指缩放地图，拖动查看。自己走一步就能停止带路。靠近有门标记的地点可以进楼，在室内也有导览。</p>
  <p><b>拍照</b>　「校园取景」里，点下方片名选地点，拖动画面转头。竖屏可切换横幅和满屏，改画风或时间再拍照。点「回原位」继续走。</p>
  <p><b>关于这座校园</b>　复原 2009 至 2012 年的宝安高级中学，部分建筑参照后来的资料，尺寸与楼层关系为估算。可以从水庭沿折返梯到四楼，也可以去宿舍三楼看操场。外景和五处室内通过入口相连。这里是单人漫游，纪念册单独保存。</p>
  </div><div class="btnbar"><button class="softBtn" data-do="options">设置</button><button class="mainBtn" data-do="close">继续走</button></div></div>`)}};function Qp(s){if(window.__campusNet){window.__campusNet.fail(s);return}let e=Ke("#cover");e.hidden=!1,e.style.opacity="1",e.style.pointerEvents="auto",Ke("#load").hidden=!0,Ke("#loading").textContent=s;let t=document.createElement("button");t.textContent="重新打开",t.onclick=()=>location.reload(),Ke("#loading").append(t)}var G_=new ku;G_.start().catch(s=>{console.error(s),Qp(window.__campusNet?s:"场景没有载入成功。请用支持 WebGL 2 的 Safari 或 Chrome 打开，关闭省电模式后再试。")});})();

}