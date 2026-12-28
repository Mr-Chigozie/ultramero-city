(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Rl="179",cf=0,uc=1,hf=2,eu=1,nu=2,ei=3,Ti=0,tn=1,on=2,ri=0,ji=1,Ji=2,fc=3,dc=4,uf=5,Xi=100,ff=101,df=102,pf=103,mf=104,gf=200,vf=201,xf=202,_f=203,La=204,Da=205,yf=206,Mf=207,Sf=208,bf=209,wf=210,Ef=211,Tf=212,Af=213,Rf=214,Ia=0,Ua=1,Na=2,Ps=3,Fa=4,Oa=5,za=6,Ba=7,iu=0,Cf=1,Pf=2,bi=0,su=1,ru=2,ou=3,Cl=4,au=5,lu=6,cu=7,pc="attached",Lf="detached",hu=300,Ls=301,Ds=302,ka=303,Ha=304,Ro=306,Va=1e3,Yi=1001,Ga=1002,yn=1003,Df=1004,br=1005,Hn=1006,Oo=1007,$i=1008,qn=1009,uu=1010,fu=1011,ar=1012,Pl=1013,Qi=1014,Nn=1015,Wn=1016,Ll=1017,Dl=1018,lr=1020,du=35902,pu=1021,mu=1022,Tn=1023,cr=1026,hr=1027,Il=1028,Ul=1029,gu=1030,Nl=1031,Fl=1033,lo=33776,co=33777,ho=33778,uo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,$a=36196,ja=37492,Ka=37496,Za=37808,Ja=37809,Qa=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,fo=36492,ul=36494,fl=36495,vu=36283,dl=36284,pl=36285,ml=36286,If=3200,Uf=3201,xu=0,Nf=1,vi="",dn="srgb",Is="srgb-linear",vo="linear",ae="srgb",as=7680,mc=519,Ff=512,Of=513,zf=514,_u=515,Bf=516,kf=517,Hf=518,Vf=519,gc=35044,xo=35048,vc="300 es",Vn=2e3,_o=2001;class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zo=Math.PI/180,gl=180/Math.PI;function ss(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Gf(s,t){return(s%t+t)%t}function Bo(s,t,e){return(1-e)*s+e*t}function Gs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*v,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const T=Math.sqrt(_),b=Math.atan2(T,p*S);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const x=a*S;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new A,xc=new je;class Xt{constructor(t,e,n,i,r,o,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],S=i[1],_=i[4],x=i[7],T=i[2],b=i[5],R=i[8];return r[0]=o*v+a*S+l*T,r[3]=o*m+a*_+l*b,r[6]=o*p+a*x+l*R,r[1]=c*v+h*S+u*T,r[4]=c*m+h*_+u*b,r[7]=c*p+h*x+u*R,r[2]=f*v+d*S+g*T,r[5]=f*m+d*_+g*b,r[8]=f*p+d*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ho.makeScale(t,e)),this}rotate(t){return this.premultiply(Ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ho=new Xt;function yu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function yo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wf(){const s=yo("canvas");return s.style.display="block",s}const _c={};function Ts(s){s in _c||(_c[s]=!0,console.warn(s))}function Xf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const yc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){const s={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?vo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ts("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ts("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Is]:{primaries:t,whitePoint:n,transfer:vo,toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),s}const Jt=qf();function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ls;class Yf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=yo("canvas")),ls.width=t.width,ls.height=t.height;const i=ls.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $f=0;class Ol{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Vo(i[o].image)):r.push(Vo(i[o]))}else r=Vo(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Vo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jf=0;const Go=new A;class $e extends Bs{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Yi,i=Yi,r=Hn,o=$i,a=Tn,l=qn,c=$e.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=ss(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Va:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Va:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=hu;$e.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,i=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(d+1)/2,T=(p+1)/2,b=(h+f)/4,R=(u+v)/4,L=(g+m)/4;return _>x&&_>T?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=R/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=L/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=R/r,i=L/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kf extends Bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new $e(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ol(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends Kf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Mu extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zf extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Er.subVectors(this.max,Ws),cs.subVectors(t.a,Ws),hs.subVectors(t.b,Ws),us.subVectors(t.c,Ws),li.subVectors(hs,cs),ci.subVectors(us,hs),Ii.subVectors(cs,us);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ii.z,Ii.y,li.z,0,-li.x,ci.z,0,-ci.x,Ii.z,0,-Ii.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ii.y,Ii.x,0];return!Wo(e,cs,hs,us,Er)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,cs,hs,us,Er))?!1:(Tr.crossVectors(li,ci),e=[Tr.x,Tr.y,Tr.z],Wo(e,cs,hs,us,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const jn=[new A,new A,new A,new A,new A,new A,new A,new A],Rn=new A,wr=new Pi,cs=new A,hs=new A,us=new A,li=new A,ci=new A,Ii=new A,Ws=new A,Er=new A,Tr=new A,Ui=new A;function Wo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ui.fromArray(s,r);const a=i.x*Math.abs(Ui.x)+i.y*Math.abs(Ui.y)+i.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Jf=new Pi,Xs=new A,Xo=new A;class ai{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Jf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);const e=Xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Xo)),this.expandByPoint(Xs.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Kn=new A,qo=new A,Ar=new A,hi=new A,Yo=new A,Rr=new A,$o=new A;class Co{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){qo.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(qo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=hi.dot(this.direction),l=-hi.dot(Ar),c=hi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(qo).addScaledVector(Ar,f),d}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,r){Yo.subVectors(e,t),Rr.subVectors(n,t),$o.crossVectors(Yo,Rr);let o=this.direction.dot($o),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);const l=a*this.direction.dot(Rr.crossVectors(hi,Rr));if(l<0)return null;const c=a*this.direction.dot(Yo.cross(hi));if(c<0||l+c>o)return null;const h=-a*hi.dot($o);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,g,v,m){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,v,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qf,t,td)}lookAt(t,e,n){const i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ui.crossVectors(n,hn),ui.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ui.crossVectors(n,hn)),ui.normalize(),Cr.crossVectors(hn,ui),i[0]=ui.x,i[4]=Cr.x,i[8]=hn.x,i[1]=ui.y,i[5]=Cr.y,i[9]=hn.y,i[2]=ui.z,i[6]=Cr.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],_=n[7],x=n[11],T=n[15],b=i[0],R=i[4],L=i[8],w=i[12],y=i[1],P=i[5],U=i[9],z=i[13],B=i[2],q=i[6],V=i[10],Q=i[14],W=i[3],ft=i[7],vt=i[11],St=i[15];return r[0]=o*b+a*y+l*B+c*W,r[4]=o*R+a*P+l*q+c*ft,r[8]=o*L+a*U+l*V+c*vt,r[12]=o*w+a*z+l*Q+c*St,r[1]=h*b+u*y+f*B+d*W,r[5]=h*R+u*P+f*q+d*ft,r[9]=h*L+u*U+f*V+d*vt,r[13]=h*w+u*z+f*Q+d*St,r[2]=g*b+v*y+m*B+p*W,r[6]=g*R+v*P+m*q+p*ft,r[10]=g*L+v*U+m*V+p*vt,r[14]=g*w+v*z+m*Q+p*St,r[3]=S*b+_*y+x*B+T*W,r[7]=S*R+_*P+x*q+T*ft,r[11]=S*L+_*U+x*V+T*vt,r[15]=S*w+_*z+x*Q+T*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+v*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,T=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,b=e*S+n*_+i*x+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/b;return t[0]=S*R,t[1]=(v*f*r-u*m*r-v*i*d+n*m*d+u*i*p-n*f*p)*R,t[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*p+n*l*p)*R,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*R,t[4]=_*R,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*R,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*R,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*R,t[8]=x*R,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*R,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*R,t[12]=T*R,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*m+e*u*m)*R,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*R,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,v=o*h,m=o*u,p=a*u,S=l*c,_=l*h,x=l*u,T=n.x,b=n.y,R=n.z;return i[0]=(1-(v+p))*T,i[1]=(d+x)*T,i[2]=(g-_)*T,i[3]=0,i[4]=(d-x)*b,i[5]=(1-(f+p))*b,i[6]=(m+S)*b,i[7]=0,i[8]=(g+_)*R,i[9]=(m-S)*R,i[10]=(1-(f+v))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=fs.set(i[0],i[1],i[2]).length();const o=fs.set(i[4],i[5],i[6]).length(),a=fs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Cn.copy(this);const c=1/r,h=1/o,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Vn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===_o)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Vn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Vn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===_o)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const fs=new A,Cn=new Gt,Qf=new A(0,0,0),td=new A(1,1,1),ui=new A,Cr=new A,hn=new A,Sc=new Gt,bc=new je;class Mn{constructor(t=0,e=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bc.setFromEuler(this),this.setFromQuaternion(bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Su{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ed=0;const wc=new A,ds=new je,Zn=new Gt,Pr=new A,qs=new A,nd=new A,id=new je,Ec=new A(1,0,0),Tc=new A(0,1,0),Ac=new A(0,0,1),Rc={type:"added"},sd={type:"removed"},ps={type:"childadded",child:null},jo={type:"childremoved",child:null};class Ie extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new A,e=new Mn,n=new je,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Xt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(Ac,t)}translateOnAxis(t,e){return wc.copy(t).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(Ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(qs,Pr,this.up):Zn.lookAt(Pr,qs,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(Zn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sd),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ie.DEFAULT_UP=new A(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new A,Jn=new A,Ko=new A,Qn=new A,ms=new A,gs=new A,Cc=new A,Zo=new A,Jo=new A,Qo=new A,ta=new se,ea=new se,na=new se;class Un{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pn.subVectors(t,e),i.cross(Pn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Pn.subVectors(i,e),Jn.subVectors(n,e),Ko.subVectors(t,e);const o=Pn.dot(Pn),a=Pn.dot(Jn),l=Pn.dot(Ko),c=Jn.dot(Jn),h=Jn.dot(Ko),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ta.setScalar(0),ea.setScalar(0),na.setScalar(0),ta.fromBufferAttribute(t,e),ea.fromBufferAttribute(t,n),na.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ta,r.x),o.addScaledVector(ea,r.y),o.addScaledVector(na,r.z),o}static isFrontFacing(t,e,n,i){return Pn.subVectors(n,e),Jn.subVectors(t,e),Pn.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Pn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ms.subVectors(i,n),gs.subVectors(r,n),Zo.subVectors(t,n);const l=ms.dot(Zo),c=gs.dot(Zo);if(l<=0&&c<=0)return e.copy(n);Jo.subVectors(t,i);const h=ms.dot(Jo),u=gs.dot(Jo);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ms,o);Qo.subVectors(t,r);const d=ms.dot(Qo),g=gs.dot(Qo);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(gs,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Cc.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Cc,a);const p=1/(m+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function ia(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class _t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=Gf(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ia(o,r,t+1/3),this.g=ia(o,r,t),this.b=ia(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,i),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const n=bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Jt.workingToColorSpace(Ge.copy(this),t),Math.round($t(Ge.r*255,0,255))*65536+Math.round($t(Ge.g*255,0,255))*256+Math.round($t(Ge.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ge.copy(this),e);const n=Ge.r,i=Ge.g,r=Ge.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=dn){Jt.workingToColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,i=Ge.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Lr);const n=Bo(fi.h,Lr.h,e),i=Bo(fi.s,Lr.s,e),r=Bo(fi.l,Lr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new _t;_t.NAMES=bu;let rd=0;class rs extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=ji,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ai extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new A,Dr=new st;let od=0;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),i=nn(i,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gc&&(t.usage=this.usage),t}}class wu extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Eu extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ad=0;const wn=new Gt,sa=new Ie,vs=new A,un=new Pi,Ys=new Pi,Oe=new A;class xe extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yu(t)?Eu:wu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return sa.lookAt(t),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(un.min,Ys.min),un.expandByPoint(Oe),Oe.addVectors(un.max,Ys.max),un.expandByPoint(Oe)):(un.expandByPoint(Ys.min),un.expandByPoint(Ys.max))}un.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(t,c),Oe.add(vs)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new A,l[L]=new A;const c=new A,h=new A,u=new A,f=new st,d=new st,g=new st,v=new A,m=new A;function p(L,w,y){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(v),a[w].add(v),a[y].add(v),l[L].add(m),l[w].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,w=S.length;L<w;++L){const y=S[L],P=y.start,U=y.count;for(let z=P,B=P+U;z<B;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const _=new A,x=new A,T=new A,b=new A;function R(L){T.fromBufferAttribute(i,L),b.copy(T);const w=a[L];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(b,w);const P=x.dot(l[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,P)}for(let L=0,w=S.length;L<w;++L){const y=S[L],P=y.start,U=y.count;for(let z=P,B=P+U;z<B;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new we(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pc=new Gt,Ni=new Co,Ir=new ai,Lc=new A,Ur=new A,Nr=new A,Fr=new A,ra=new A,Or=new A,Dc=new A,zr=new A;class Yt extends Ie{constructor(t=new xe,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ra.fromBufferAttribute(u,t),o?Or.addScaledVector(ra,h):Or.addScaledVector(ra.sub(e),h))}e.add(Or)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Ir.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Ir,Lc)===null||Ni.origin.distanceToSquared(Lc)>(t.far-t.near)**2))&&(Pc.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,T=_;x<T;x+=3){const b=a.getX(x),R=a.getX(x+1),L=a.getX(x+2);i=Br(this,p,t,n,c,h,u,b,R,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const S=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);i=Br(this,o,t,n,c,h,u,S,_,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=S,T=_;x<T;x+=3){const b=x,R=x+1,L=x+2;i=Br(this,p,t,n,c,h,u,b,R,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const S=m,_=m+1,x=m+2;i=Br(this,o,t,n,c,h,u,S,_,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function ld(s,t,e,n,i,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ti,a),l===null)return null;zr.copy(a),zr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:s}}function Br(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ur),s.getVertexPosition(l,Nr),s.getVertexPosition(c,Fr);const h=ld(s,t,e,n,Ur,Nr,Fr,Dc);if(h){const u=new A;Un.getBarycoord(Dc,Ur,Nr,Fr,u),i&&(h.uv=Un.getInterpolatedAttribute(i,a,l,c,u,new st)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,l,c,u,new st)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new A,materialIndex:0};Un.getNormal(Ur,Nr,Fr,f.normal),h.face=f,h.barycoord=u}return h}class Ye extends xe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(v,m,p,S,_,x,T,b,R,L,w){const y=x/R,P=T/L,U=x/2,z=T/2,B=b/2,q=R+1,V=L+1;let Q=0,W=0;const ft=new A;for(let vt=0;vt<V;vt++){const St=vt*P-z;for(let zt=0;zt<q;zt++){const Qt=zt*y-U;ft[v]=Qt*S,ft[m]=St*_,ft[p]=B,c.push(ft.x,ft.y,ft.z),ft[v]=0,ft[m]=0,ft[p]=b>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(zt/R),u.push(1-vt/L),Q+=1}}for(let vt=0;vt<L;vt++)for(let St=0;St<R;St++){const zt=f+St+q*vt,Qt=f+St+q*(vt+1),te=f+(St+1)+q*(vt+1),Y=f+(St+1)+q*vt;l.push(zt,Qt,Y),l.push(Qt,te,Y),W+=6}a.addGroup(d,W,w),d+=W,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Us(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(s){const t={};for(let e=0;e<s.length;e++){const n=Us(s[e]);for(const i in n)t[i]=n[i]}return t}function cd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const ur={clone:Us,merge:Je};var hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class De extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Au extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new A,Ic=new st,Uc=new st;class mn extends Au{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Ic,Uc),e.subVectors(Uc,Ic)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xs=-90,_s=1;class fd extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new mn(xs,_s,t,e);i.layers=this.layers,this.add(i);const r=new mn(xs,_s,t,e);r.layers=this.layers,this.add(r);const o=new mn(xs,_s,t,e);o.layers=this.layers,this.add(o);const a=new mn(xs,_s,t,e);a.layers=this.layers,this.add(a);const l=new mn(xs,_s,t,e);l.layers=this.layers,this.add(l);const c=new mn(xs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ru extends $e{constructor(t=[],e=Ls,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dd extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ru(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ye(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ri});r.uniforms.tEquirect.value=e;const o=new Yt(i,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=Hn),new fd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Be extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pd={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class zl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new zl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cu extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Nc=new A,Fc=new se,Oc=new se,md=new A,zc=new Gt,kr=new A,aa=new ai,Bc=new Gt,la=new Co;class gd extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pc,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,kr),this.boundingBox.expandByPoint(kr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,kr),this.boundingSphere.expandByPoint(kr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),t.ray.intersectsSphere(aa)!==!1&&(Bc.copy(i).invert(),la.copy(t.ray).applyMatrix4(Bc),!(this.boundingBox!==null&&la.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,la)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Fc.fromBufferAttribute(i.attributes.skinIndex,t),Oc.fromBufferAttribute(i.attributes.skinWeight,t),Nc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Oc.getComponent(r);if(o!==0){const a=Fc.getComponent(r);zc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(md.copy(Nc).applyMatrix4(zc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Pu extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Lu extends $e{constructor(t=null,e=1,n=1,i,r,o,a,l,c=yn,h=yn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const kc=new Gt,vd=new Gt;class Bl{constructor(t=[],e=[]){this.uuid=ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:vd;kc.multiplyMatrices(a,e[r]),kc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Bl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Lu(e,t,t,Tn,Nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Pu),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ki extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new Gt,Hc=new Gt,Hr=[],Vc=new Pi,xd=new Gt,$s=new Yt,js=new ai;class Bn extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Vc.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Vc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),js.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ys),Hc.multiplyMatrices(n,ys),$s.matrixWorld=Hc,$s.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){const l=Hr[o];l.instanceId=r,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lu(new Float32Array(i*this.count),i,this.count,Il,Nn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ca=new A,_d=new A,yd=new Xt;class Vi{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ca.subVectors(n,e).cross(_d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ca),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yd.getNormalMatrix(t),i=this.coplanarPoint(ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new ai,Md=new st(.5,.5),Vr=new A;class kl{constructor(t=new Vi,e=new Vi,n=new Vi,i=new Vi,r=new Vi,o=new Vi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],S=r[12],_=r[13],x=r[14],T=r[15];if(i[0].setComponents(c-o,d-h,p-g,T-S).normalize(),i[1].setComponents(c+o,d+h,p+g,T+S).normalize(),i[2].setComponents(c+a,d+u,p+v,T+_).normalize(),i[3].setComponents(c-a,d-u,p-v,T-_).normalize(),n)i[4].setComponents(l,f,m,x).normalize(),i[5].setComponents(c-l,d-f,p-m,T-x).normalize();else if(i[4].setComponents(c-l,d-f,p-m,T-x).normalize(),e===Vn)i[5].setComponents(c+l,d+f,p+m,T+x).normalize();else if(e===_o)i[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){Fi.center.set(0,0,0);const e=Md.distanceTo(t.center);return Fi.radius=.7071067811865476+e,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Vr.x=i.normal.x>0?t.max.x:t.min.x,Vr.y=i.normal.y>0?t.max.y:t.min.y,Vr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Du extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mo=new A,So=new A,Gc=new Gt,Ks=new Co,Gr=new ai,ha=new A,Wc=new A;class Sd extends Ie{constructor(t=new xe,e=new Du){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Mo.fromBufferAttribute(e,i-1),So.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Mo.distanceTo(So);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;Gc.copy(i).invert(),Ks.copy(t.ray).applyMatrix4(Gc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),S=h.getX(v+1),_=Wr(this,t,Ks,l,p,S,v);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=Wr(this,t,Ks,l,v,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=Wr(this,t,Ks,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Wr(this,t,Ks,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wr(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(Mo.fromBufferAttribute(a,i),So.fromBufferAttribute(a,r),e.distanceSqToSegment(Mo,So,ha,Wc)>n)return;ha.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ha);if(!(c<t.near||c>t.far))return{distance:c,point:Wc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Xc=new A,qc=new A;class bd extends Sd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Xc.fromBufferAttribute(e,i),qc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xc.distanceTo(qc);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wd extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yc=new Gt,vl=new Co,Xr=new ai,qr=new A;class Ed extends Ie{constructor(t=new xe,e=new wd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Yc.copy(i).invert(),vl.copy(t.ray).applyMatrix4(Yc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);qr.fromBufferAttribute(u,m),$c(qr,m,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)qr.fromBufferAttribute(u,g),$c(qr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $c(s,t,e,n,i,r,o){const a=vl.distanceSqToPoint(s);if(a<e){const l=new A;vl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Hl extends $e{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Iu extends $e{constructor(t,e,n=Qi,i,r,o,a=yn,l=yn,c,h=cr,u=1){if(h!==cr&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Po extends xe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,v=i+1,m=new A,p=new A;for(let S=0;S<=g;S++){let _=0,x=0,T=0,b=0;if(S<=n){const w=S/n,y=w*Math.PI/2;x=-h-t*Math.cos(y),T=t*Math.sin(y),b=-t*Math.cos(y),_=w*u}else if(S<=n+r){const w=(S-n)/r;x=-h+w*e,T=t,b=0,_=u+w*f}else{const w=(S-n-r)/n,y=w*Math.PI/2;x=h+t*Math.sin(y),T=t*Math.cos(y),b=t*Math.sin(y),_=u+f+w*u}const R=Math.max(0,Math.min(1,_/d));let L=0;S===0?L=.5/i:S===g&&(L=-.5/i);for(let w=0;w<=i;w++){const y=w/i,P=y*Math.PI*2,U=Math.sin(P),z=Math.cos(P);p.x=-T*z,p.y=x,p.z=T*U,a.push(p.x,p.y,p.z),m.set(-T*z,b,T*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(y+L,R)}if(S>0){const w=(S-1)*v;for(let y=0;y<i;y++){const P=w+y,U=w+y+1,z=S*v+y,B=S*v+y+1;o.push(P,U,z),o.push(U,B,z)}}}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Vl extends xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new A,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qe extends xe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;S(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function S(){const x=new A,T=new A;let b=0;const R=(e-t)/n;for(let L=0;L<=r;L++){const w=[],y=L/r,P=y*(e-t)+t;for(let U=0;U<=i;U++){const z=U/i,B=z*l+a,q=Math.sin(B),V=Math.cos(B);T.x=P*q,T.y=-y*n+m,T.z=P*V,u.push(T.x,T.y,T.z),x.set(q,R,V).normalize(),f.push(x.x,x.y,x.z),d.push(z,1-y),w.push(g++)}v.push(w)}for(let L=0;L<i;L++)for(let w=0;w<r;w++){const y=v[w][L],P=v[w+1][L],U=v[w+1][L+1],z=v[w][L+1];(t>0||w!==0)&&(h.push(y,P,z),b+=3),(e>0||w!==r-1)&&(h.push(P,U,z),b+=3)}c.addGroup(p,b,0),p+=b}function _(x){const T=g,b=new st,R=new A;let L=0;const w=x===!0?t:e,y=x===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const P=g;for(let U=0;U<=i;U++){const B=U/i*l+a,q=Math.cos(B),V=Math.sin(B);R.x=w*V,R.y=m*y,R.z=w*q,u.push(R.x,R.y,R.z),f.push(0,y,0),b.x=q*.5+.5,b.y=V*.5*y+.5,d.push(b.x,b.y),g++}for(let U=0;U<i;U++){const z=T+U,B=P+U;x===!0?h.push(B,B+1,z):h.push(B+1,B,z),L+=3}c.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gl extends qe{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Gl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yr extends xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const _=new A,x=new A,T=new A;for(let b=0;b<e.length;b+=3)d(e[b+0],_),d(e[b+1],x),d(e[b+2],T),l(_,x,T,S)}function l(S,_,x,T){const b=T+1,R=[];for(let L=0;L<=b;L++){R[L]=[];const w=S.clone().lerp(x,L/b),y=_.clone().lerp(x,L/b),P=b-L;for(let U=0;U<=P;U++)U===0&&L===b?R[L][U]=w:R[L][U]=w.clone().lerp(y,U/P)}for(let L=0;L<b;L++)for(let w=0;w<2*(b-L)-1;w++){const y=Math.floor(w/2);w%2===0?(f(R[L][y+1]),f(R[L+1][y]),f(R[L][y])):(f(R[L][y+1]),f(R[L+1][y+1]),f(R[L+1][y]))}}function c(S){const _=new A;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(S),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const S=new A;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];const x=m(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;o.push(x,1-T)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const _=o[S+0],x=o[S+2],T=o[S+4],b=Math.max(_,x,T),R=Math.min(_,x,T);b>.9&&R<.1&&(_<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,_){const x=S*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const S=new A,_=new A,x=new A,T=new A,b=new st,R=new st,L=new st;for(let w=0,y=0;w<r.length;w+=9,y+=6){S.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),b.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),T.copy(S).add(_).add(x).divideScalar(3);const P=m(T);v(b,y+0,S,P),v(R,y+2,_,P),v(L,y+4,x,P)}}function v(S,_,x,T){T<0&&S.x===1&&(o[_]=S.x-1),x.x===0&&x.z===0&&(o[_]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.vertices,t.indices,t.radius,t.details)}}class Lo extends yr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lo(t.radius,t.detail)}}class Yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new st:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new A,i=[],r=[],o=[],a=new A,l=new Gt;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($t(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Wl extends Yn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Td extends Wl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xl(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Yr=new A,ua=new Xl,fa=new Xl,da=new Xl;class ql extends Yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Yr.subVectors(i[0],i[1]).add(i[0]),c=Yr);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Yr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ua.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),fa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),da.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ua.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),da.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ua.calc(l),fa.calc(l),da.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Ad(s,t){const e=1-s;return e*e*t}function Rd(s,t){return 2*(1-s)*s*t}function Cd(s,t){return s*s*t}function ir(s,t,e,n){return Ad(s,t)+Rd(s,e)+Cd(s,n)}function Pd(s,t){const e=1-s;return e*e*e*t}function Ld(s,t){const e=1-s;return 3*e*e*s*t}function Dd(s,t){return 3*(1-s)*s*s*t}function Id(s,t){return s*s*s*t}function sr(s,t,e,n,i){return Pd(s,t)+Ld(s,e)+Dd(s,n)+Id(s,i)}class Uu extends Yn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(t,i.x,r.x,o.x,a.x),sr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ud extends Yn{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(t,i.x,r.x,o.x,a.x),sr(t,i.y,r.y,o.y,a.y),sr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nu extends Yn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nd extends Yn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends Yn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ir(t,i.x,r.x,o.x),ir(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ou extends Yn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ir(t,i.x,r.x,o.x),ir(t,i.y,r.y,o.y),ir(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zu extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(jc(a,l.x,c.x,h.x,u.x),jc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new st().fromArray(i))}return this}}var bo=Object.freeze({__proto__:null,ArcCurve:Td,CatmullRomCurve3:ql,CubicBezierCurve:Uu,CubicBezierCurve3:Ud,EllipseCurve:Wl,LineCurve:Nu,LineCurve3:Nd,QuadraticBezierCurve:Fu,QuadraticBezierCurve3:Ou,SplineCurve:zu});class Fd extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new bo[i.type]().fromJSON(i))}return this}}class Kc extends Fd{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nu(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Fu(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Uu(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new zu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Wl(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bu extends Kc{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Kc().fromJSON(i))}return this}}function Od(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=ku(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Vd(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],g=s[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return fr(r,o,e,a,l,c,0),o}function ku(s,t,e,n,i){let r;if(i===Qd(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Zc(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Zc(o/n|0,s[o],s[o+1],r);return r&&Ns(r,r.next)&&(pr(r),r=r.next),r}function ts(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ns(e,e.next)||be(e.prev,e,e.next)===0)){if(pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Yd(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Bd(s,n,i,r):zd(s)){t.push(l.i,s.i,c.i),pr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=kd(ts(s),t),fr(s,t,e,n,i,r,2)):o===2&&Hd(s,t,e,n,i,r):fr(ts(s),t,e,n,i,r,1);break}}}function zd(s){const t=s.prev,e=s,n=s.next;if(be(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&tr(i,a,r,l,o,c,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bd(s,t,e,n){const i=s.prev,r=s,o=s.next;if(be(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=xl(d,g,t,e,n),S=xl(v,m,t,e,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=p&&x&&x.z<=S;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&tr(a,h,l,u,c,f,_.x,_.y)&&be(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&tr(a,h,l,u,c,f,x.x,x.y)&&be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&tr(a,h,l,u,c,f,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=S;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&tr(a,h,l,u,c,f,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function kd(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Ns(n,i)&&Vu(n,e,e.next,i)&&dr(n,i)&&dr(i,n)&&(t.push(n.i,e.i,i.i),pr(e),pr(e.next),e=s=i),e=e.next}while(e!==s);return ts(e)}function Hd(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kd(o,a)){let l=Gu(o,a);o=ts(o,o.next),l=ts(l,l.next),fr(o,t,e,n,i,r,0),fr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Vd(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=ku(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(jd(c))}i.sort(Gd);for(let r=0;r<i.length;r++)e=Wd(i[r],e);return e}function Gd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Wd(s,t){const e=Xd(s,t);if(!e)return t;const n=Gu(e,s);return ts(n,n.next),ts(e,e.next)}function Xd(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Ns(s,e))return e;do{if(Ns(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Hu(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);dr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&qd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function qd(s,t){return be(s.prev,s,t.prev)<0&&be(t.next,s,s.next)<0}function Yd(s,t,e,n){let i=s;do i.z===0&&(i.z=xl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,$d(i)}function $d(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function xl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function jd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Hu(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function tr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Hu(s,t,e,n,i,r,o,a)}function Kd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Zd(s,t)&&(dr(s,t)&&dr(t,s)&&Jd(s,t)&&(be(s.prev,s,t.prev)||be(s,t.prev,t))||Ns(s,t)&&be(s.prev,s,s.next)>0&&be(t.prev,t,t.next)>0)}function be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ns(s,t){return s.x===t.x&&s.y===t.y}function Vu(s,t,e,n){const i=jr(be(s,t,e)),r=jr(be(s,t,n)),o=jr(be(e,n,s)),a=jr(be(e,n,t));return!!(i!==r&&o!==a||i===0&&$r(s,e,t)||r===0&&$r(s,n,t)||o===0&&$r(e,s,n)||a===0&&$r(e,t,n))}function $r(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function jr(s){return s>0?1:s<0?-1:0}function Zd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function dr(s,t){return be(s.prev,s,s.next)<0?be(s,t,s.next)>=0&&be(s,s.prev,t)>=0:be(s,t,s.prev)<0||be(s,s.next,t)<0}function Jd(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Gu(s,t){const e=_l(s.i,s.x,s.y),n=_l(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zc(s,t,e,n){const i=_l(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function pr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _l(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qd(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class tp{static triangulate(t,e,n=2){return Od(t,e,n)}}class ws{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ws.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Jc(t),Qc(n,t);let o=t.length;e.forEach(Jc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Qc(n,e[l]);const a=tp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Jc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Qc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Yl extends xe{constructor(t=new Bu([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:ep;let _,x=!1,T,b,R,L;p&&(_=p.getSpacedPoints(h),x=!0,f=!1,T=p.computeFrenetFrames(h,!1),b=new A,R=new A,L=new A),f||(m=0,d=0,g=0,v=0);const w=a.extractPoints(c);let y=w.shape;const P=w.holes;if(!ws.isClockWise(y)){y=y.reverse();for(let Z=0,$=P.length;Z<$;Z++){const tt=P[Z];ws.isClockWise(tt)&&(P[Z]=tt.reverse())}}function z(Z){const tt=10000000000000001e-36;let j=Z[0];for(let ct=1;ct<=Z.length;ct++){const et=ct%Z.length,ht=Z[et],kt=ht.x-j.x,Ot=ht.y-j.y,C=kt*kt+Ot*Ot,M=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(j.x),Math.abs(j.y)),O=tt*M*M;if(C<=O){Z.splice(et,1),ct--;continue}j=ht}}z(y),P.forEach(z);const B=P.length,q=y;for(let Z=0;Z<B;Z++){const $=P[Z];y=y.concat($)}function V(Z,$,tt){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector($,tt)}const Q=y.length;function W(Z,$,tt){let j,ct,et;const ht=Z.x-$.x,kt=Z.y-$.y,Ot=tt.x-Z.x,C=tt.y-Z.y,M=ht*ht+kt*kt,O=ht*C-kt*Ot;if(Math.abs(O)>Number.EPSILON){const G=Math.sqrt(M),J=Math.sqrt(Ot*Ot+C*C),X=$.x-kt/G,Rt=$.y+ht/G,at=tt.x-C/J,wt=tt.y+Ot/J,Et=((at-X)*C-(wt-Rt)*Ot)/(ht*C-kt*Ot);j=X+ht*Et-Z.x,ct=Rt+kt*Et-Z.y;const nt=j*j+ct*ct;if(nt<=2)return new st(j,ct);et=Math.sqrt(nt/2)}else{let G=!1;ht>Number.EPSILON?Ot>Number.EPSILON&&(G=!0):ht<-Number.EPSILON?Ot<-Number.EPSILON&&(G=!0):Math.sign(kt)===Math.sign(C)&&(G=!0),G?(j=-kt,ct=ht,et=Math.sqrt(M)):(j=ht,ct=kt,et=Math.sqrt(M/2))}return new st(j/et,ct/et)}const ft=[];for(let Z=0,$=q.length,tt=$-1,j=Z+1;Z<$;Z++,tt++,j++)tt===$&&(tt=0),j===$&&(j=0),ft[Z]=W(q[Z],q[tt],q[j]);const vt=[];let St,zt=ft.concat();for(let Z=0,$=B;Z<$;Z++){const tt=P[Z];St=[];for(let j=0,ct=tt.length,et=ct-1,ht=j+1;j<ct;j++,et++,ht++)et===ct&&(et=0),ht===ct&&(ht=0),St[j]=W(tt[j],tt[et],tt[ht]);vt.push(St),zt=zt.concat(St)}let Qt;if(m===0)Qt=ws.triangulateShape(q,P);else{const Z=[],$=[];for(let tt=0;tt<m;tt++){const j=tt/m,ct=d*Math.cos(j*Math.PI/2),et=g*Math.sin(j*Math.PI/2)+v;for(let ht=0,kt=q.length;ht<kt;ht++){const Ot=V(q[ht],ft[ht],et);At(Ot.x,Ot.y,-ct),j===0&&Z.push(Ot)}for(let ht=0,kt=B;ht<kt;ht++){const Ot=P[ht];St=vt[ht];const C=[];for(let M=0,O=Ot.length;M<O;M++){const G=V(Ot[M],St[M],et);At(G.x,G.y,-ct),j===0&&C.push(G)}j===0&&$.push(C)}}Qt=ws.triangulateShape(Z,$)}const te=Qt.length,Y=g+v;for(let Z=0;Z<Q;Z++){const $=f?V(y[Z],zt[Z],Y):y[Z];x?(R.copy(T.normals[0]).multiplyScalar($.x),b.copy(T.binormals[0]).multiplyScalar($.y),L.copy(_[0]).add(R).add(b),At(L.x,L.y,L.z)):At($.x,$.y,0)}for(let Z=1;Z<=h;Z++)for(let $=0;$<Q;$++){const tt=f?V(y[$],zt[$],Y):y[$];x?(R.copy(T.normals[Z]).multiplyScalar(tt.x),b.copy(T.binormals[Z]).multiplyScalar(tt.y),L.copy(_[Z]).add(R).add(b),At(L.x,L.y,L.z)):At(tt.x,tt.y,u/h*Z)}for(let Z=m-1;Z>=0;Z--){const $=Z/m,tt=d*Math.cos($*Math.PI/2),j=g*Math.sin($*Math.PI/2)+v;for(let ct=0,et=q.length;ct<et;ct++){const ht=V(q[ct],ft[ct],j);At(ht.x,ht.y,u+tt)}for(let ct=0,et=P.length;ct<et;ct++){const ht=P[ct];St=vt[ct];for(let kt=0,Ot=ht.length;kt<Ot;kt++){const C=V(ht[kt],St[kt],j);x?At(C.x,C.y+_[h-1].y,_[h-1].x+tt):At(C.x,C.y,u+tt)}}}dt(),lt();function dt(){const Z=i.length/3;if(f){let $=0,tt=Q*$;for(let j=0;j<te;j++){const ct=Qt[j];Ut(ct[2]+tt,ct[1]+tt,ct[0]+tt)}$=h+m*2,tt=Q*$;for(let j=0;j<te;j++){const ct=Qt[j];Ut(ct[0]+tt,ct[1]+tt,ct[2]+tt)}}else{for(let $=0;$<te;$++){const tt=Qt[$];Ut(tt[2],tt[1],tt[0])}for(let $=0;$<te;$++){const tt=Qt[$];Ut(tt[0]+Q*h,tt[1]+Q*h,tt[2]+Q*h)}}n.addGroup(Z,i.length/3-Z,0)}function lt(){const Z=i.length/3;let $=0;Lt(q,$),$+=q.length;for(let tt=0,j=P.length;tt<j;tt++){const ct=P[tt];Lt(ct,$),$+=ct.length}n.addGroup(Z,i.length/3-Z,1)}function Lt(Z,$){let tt=Z.length;for(;--tt>=0;){const j=tt;let ct=tt-1;ct<0&&(ct=Z.length-1);for(let et=0,ht=h+m*2;et<ht;et++){const kt=Q*et,Ot=Q*(et+1),C=$+j+kt,M=$+ct+kt,O=$+ct+Ot,G=$+j+Ot;_e(C,M,O,G)}}}function At(Z,$,tt){l.push(Z),l.push($),l.push(tt)}function Ut(Z,$,tt){Bt(Z),Bt($),Bt(tt);const j=i.length/3,ct=S.generateTopUV(n,i,j-3,j-2,j-1);D(ct[0]),D(ct[1]),D(ct[2])}function _e(Z,$,tt,j){Bt(Z),Bt($),Bt(j),Bt($),Bt(tt),Bt(j);const ct=i.length/3,et=S.generateSideWallUV(n,i,ct-6,ct-3,ct-2,ct-1);D(et[0]),D(et[1]),D(et[3]),D(et[1]),D(et[2]),D(et[3])}function Bt(Z){i.push(l[Z*3+0]),i.push(l[Z*3+1]),i.push(l[Z*3+2])}function D(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return np(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new bo[i.type]().fromJSON(i)),new Yl(n,t.options)}}const ep={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new st(r,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-u),new st(f,1-g),new st(v,1-p)]:[new st(a,1-l),new st(h,1-u),new st(d,1-g),new st(m,1-p)]}};function np(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $l extends yr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $l(t.radius,t.detail)}}class jl extends yr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jl(t.radius,t.detail)}}class es extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const S=p*f-o;for(let _=0;_<c;_++){const x=_*u-r;g.push(x,-S,0),v.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const _=S+c*p,x=S+c*(p+1),T=S+1+c*(p+1),b=S+1+c*p;d.push(_,x,b),d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.width,t.height,t.widthSegments,t.heightSegments)}}class _n extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new A,f=new A,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const S=[],_=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const b=T/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(b+x,1-_),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const _=h[p][S+1],x=h[p][S],T=h[p+1][S],b=h[p+1][S+1];(p!==0||o>0)&&d.push(_,x,b),(p!==n-1||l<Math.PI)&&d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ns extends xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new A,u=new A,f=new A;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,S=(i+1)*d+g;o.push(v,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Do extends xe{constructor(t=new Ou(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new st;let h=new A;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),S(),p()}function m(_){h=t.getPointAt(_/e,h);const x=o.normals[_],T=o.binormals[_];for(let b=0;b<=i;b++){const R=b/i*Math.PI*2,L=Math.sin(R),w=-Math.cos(R);l.x=w*x.x+L*T.x,l.y=w*x.y+L*T.y,l.z=w*x.z+L*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let x=1;x<=i;x++){const T=(i+1)*(_-1)+(x-1),b=(i+1)*_+(x-1),R=(i+1)*_+x,L=(i+1)*(_-1)+x;g.push(T,b,L),g.push(b,R,L)}}function S(){for(let _=0;_<=e;_++)for(let x=0;x<=i;x++)c.x=_/e,c.y=x/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Do(new bo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ip extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ae extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xu,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yl extends Ae{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class sp extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rp extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Kl extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class op extends Kl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pa=new Gt,th=new A,eh=new A;class Wu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kl,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;th.setFromMatrixPosition(t.matrixWorld),e.position.copy(th),eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eh),e.updateMatrixWorld(),pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const nh=new Gt,Zs=new A,ma=new A;class ap extends Wu{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zs),ma.copy(n.position),ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ma),n.updateMatrixWorld(),i.makeTranslation(-Zs.x,-Zs.y,-Zs.z),nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,n.coordinateSystem,n.reversedDepth)}}class lp extends Kl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ap}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Zl extends Au{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cp extends Wu{constructor(){super(new Zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hp extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new cp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class up extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class fp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ih(s,t,e,n){const i=dp(n);switch(e){case pu:return s*t;case Il:return s*t/i.components*i.byteLength;case Ul:return s*t/i.components*i.byteLength;case gu:return s*t*2/i.components*i.byteLength;case Nl:return s*t*2/i.components*i.byteLength;case mu:return s*t*3/i.components*i.byteLength;case Tn:return s*t*4/i.components*i.byteLength;case Fl:return s*t*4/i.components*i.byteLength;case lo:case co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(s,16)*Math.max(t,8)/4;case Wa:case qa:return Math.max(s,8)*Math.max(t,8)/2;case $a:case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fo:case ul:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vu:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dp(s){switch(s){case qn:case uu:return{byteLength:1,components:1};case ar:case fu:case Wn:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Qi:case Pl:case Nn:return{byteLength:4,components:1};case du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);function Xu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function pp(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,S0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,H0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:vp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:yp,aomap_fragment:Mp,aomap_pars_fragment:Sp,batching_pars_vertex:bp,batching_vertex:wp,begin_vertex:Ep,beginnormal_vertex:Tp,bsdfs:Ap,iridescence_fragment:Rp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Ip,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:zp,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:$p,envmap_pars_fragment:jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:am,envmap_vertex:Zp,fog_vertex:Jp,fog_pars_vertex:Qp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:ym,map_fragment:Mm,map_pars_fragment:Sm,map_particle_fragment:bm,map_particle_pars_fragment:wm,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Im,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:$m,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Zm,shadowmap_vertex:Jm,shadowmask_pars_fragment:Qm,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:o0,tonemapping_pars_fragment:a0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:f0,worldpos_vertex:d0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:v0,cube_vert:x0,cube_frag:_0,depth_vert:y0,depth_frag:M0,distanceRGBA_vert:S0,distanceRGBA_frag:b0,equirect_vert:w0,equirect_frag:E0,linedashed_vert:T0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:P0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:I0,meshnormal_vert:U0,meshnormal_frag:N0,meshphong_vert:F0,meshphong_frag:O0,meshphysical_vert:z0,meshphysical_frag:B0,meshtoon_vert:k0,meshtoon_frag:H0,points_vert:V0,points_frag:G0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},pt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},kn={basic:{uniforms:Je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new _t(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Je([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Je([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new _t(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Je([pt.points,pt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Je([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Je([pt.common,pt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Je([pt.sprite,pt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Je([pt.common,pt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Je([pt.lights,pt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};kn.physical={uniforms:Je([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Kr={r:0,b:0,g:0},Oi=new Mn,$0=new Gt;function j0(s,t,e,n,i,r,o){const a=new _t(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const T=g(_);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Ro)?(h===void 0&&(h=new Yt(new Ye(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Us(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Oi.copy(x.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(Oi)),h.material.toneMapped=Jt.getTransfer(T.colorSpace)!==ae,(u!==T||f!==T.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Yt(new es(2,2),new De({name:"BackgroundMaterial",uniforms:Us(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(T.colorSpace)!==ae,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(Kr,Tu(s)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:m,dispose:S}}function K0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(y,P,U,z,B){let q=!1;const V=u(z,U,P);r!==V&&(r=V,c(r.object)),q=d(y,z,U,B),q&&g(y,z,U,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(y,P,U,z),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,U){const z=U.wireframe===!0;let B=n[y.id];B===void 0&&(B={},n[y.id]=B);let q=B[P.id];q===void 0&&(q={},B[P.id]=q);let V=q[z];return V===void 0&&(V=f(l()),q[z]=V),V}function f(y){const P=[],U=[],z=[];for(let B=0;B<e;B++)P[B]=0,U[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:z,object:y,attributes:{},index:null}}function d(y,P,U,z){const B=r.attributes,q=P.attributes;let V=0;const Q=U.getAttributes();for(const W in Q)if(Q[W].location>=0){const vt=B[W];let St=q[W];if(St===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),vt===void 0||vt.attribute!==St||St&&vt.data!==St.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function g(y,P,U,z){const B={},q=P.attributes;let V=0;const Q=U.getAttributes();for(const W in Q)if(Q[W].location>=0){let vt=q[W];vt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor));const St={};St.attribute=vt,vt&&vt.data&&(St.data=vt.data),B[W]=St,V++}r.attributes=B,r.attributesNum=V,r.index=z}function v(){const y=r.newAttributes;for(let P=0,U=y.length;P<U;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const U=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;U[y]=1,z[y]===0&&(s.enableVertexAttribArray(y),z[y]=1),B[y]!==P&&(s.vertexAttribDivisor(y,P),B[y]=P)}function S(){const y=r.newAttributes,P=r.enabledAttributes;for(let U=0,z=P.length;U<z;U++)P[U]!==y[U]&&(s.disableVertexAttribArray(U),P[U]=0)}function _(y,P,U,z,B,q,V){V===!0?s.vertexAttribIPointer(y,P,U,B,q):s.vertexAttribPointer(y,P,U,z,B,q)}function x(y,P,U,z){v();const B=z.attributes,q=U.getAttributes(),V=P.defaultAttributeValues;for(const Q in q){const W=q[Q];if(W.location>=0){let ft=B[Q];if(ft===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),ft!==void 0){const vt=ft.normalized,St=ft.itemSize,zt=t.get(ft);if(zt===void 0)continue;const Qt=zt.buffer,te=zt.type,Y=zt.bytesPerElement,dt=te===s.INT||te===s.UNSIGNED_INT||ft.gpuType===Pl;if(ft.isInterleavedBufferAttribute){const lt=ft.data,Lt=lt.stride,At=ft.offset;if(lt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<W.locationSize;Ut++)p(W.location+Ut,lt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)m(W.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let Ut=0;Ut<W.locationSize;Ut++)_(W.location+Ut,St/W.locationSize,te,vt,Lt*Y,(At+St/W.locationSize*Ut)*Y,dt)}else{if(ft.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)p(W.location+lt,ft.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let lt=0;lt<W.locationSize;lt++)_(W.location+lt,St/W.locationSize,te,vt,St*Y,St/W.locationSize*lt*Y,dt)}}else if(V!==void 0){const vt=V[Q];if(vt!==void 0)switch(vt.length){case 2:s.vertexAttrib2fv(W.location,vt);break;case 3:s.vertexAttrib3fv(W.location,vt);break;case 4:s.vertexAttrib4fv(W.location,vt);break;default:s.vertexAttrib1fv(W.location,vt)}}}}S()}function T(){L();for(const y in n){const P=n[y];for(const U in P){const z=P[U];for(const B in z)h(z[B].object),delete z[B];delete P[U]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const U in P){const z=P[U];for(const B in z)h(z[B].object),delete z[B];delete P[U]}delete n[y.id]}function R(y){for(const P in n){const U=n[P];if(U[y.id]===void 0)continue;const z=U[y.id];for(const B in z)h(z[B].object),delete z[B];delete U[y.id]}}function L(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Z0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function J0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Tn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==qn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!L)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function Q0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Vi,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,_=S*4;let x=p.clippingState||null;l.value=x,x=h(g,f,_,d);for(let T=0;T!==_;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function tg(s){let t=new WeakMap;function e(o,a){return a===ka?o.mapping=Ls:a===Ha&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ka||a===Ha)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new dd(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Es=4,sh=[.125,.215,.35,.446,.526,.582],qi=20,ga=new Zl,rh=new _t;let va=null,xa=0,_a=0,ya=!1;const Gi=(1+Math.sqrt(5))/2,Ms=1/Gi,oh=[new A(-Gi,Ms,0),new A(Gi,Ms,0),new A(-Ms,0,Gi),new A(Ms,0,Gi),new A(0,Gi,-Ms),new A(0,Gi,Ms),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],eg=new A;class Ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=eg}=r;va=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(va,xa,_a),this._renderer.xr.enabled=ya,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),va=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:Wn,format:Tn,colorSpace:Is,depthBuffer:!1},i=ah(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ah(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return i}_compileMaterial(t){const e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,ga)}_sceneToCubeUV(t,e,n,i,r){const l=new mn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(rh),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new Ai({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Yt(new Ye,v);let p=!1;const S=t.background;S?S.isColor&&(v.color.copy(S),t.background=null,p=!0):(v.color.copy(rh),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));const T=this._cubeSize;Zr(i,x*T,_>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ls||t.mapping===Ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Zr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ga)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=oh[(i-r-1)%oh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Yt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):qi;m>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);const p=[];let S=0;for(let R=0;R<qi;++R){const L=R/v,w=Math.exp(-L*L/2);p.push(w),R===0?S+=w:R<m&&(S+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;const x=this._sizeLods[i],T=3*x*(i>_-Es?i-_+Es:0),b=4*(this._cubeSize-x);Zr(e,T,b,3*x,2*x),l.setRenderTarget(e),l.render(u,ga)}}function ng(s){const t=[],e=[],n=[];let i=s;const r=s-Es+1+sh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Es?l=sh[o-s+Es-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let b=0;b<d;b++){const R=b%3*2/3-1,L=b>2?0:-1,w=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];S.set(w,v*g*b),_.set(f,m*g*b);const y=[b,b,b,b,b,b];x.set(y,p*g*b)}const T=new xe;T.setAttribute("position",new we(S,v)),T.setAttribute("uv",new we(_,m)),T.setAttribute("faceIndex",new we(x,p)),t.push(T),i>Es&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ah(s,t,e){const n=new An(s,t,e);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ig(s,t,e){const n=new Float32Array(qi),i=new A(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function lh(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ch(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function sg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ka||l===Ha,h=l===Ls||l===Ds;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ml(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Ml(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ts("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function og(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const S=d.array;v=d.version;for(let _=0,x=S.length;_<x;_+=3){const T=S[_+0],b=S[_+1],R=S[_+2];f.push(T,b,b,R,R,T)}}else if(g!==void 0){const S=g.array;v=g.version;for(let _=0,x=S.length/3-1;_<x;_+=3){const T=_+0,b=_+1,R=_+2;f.push(T,b,b,R,R,T)}}else return;const m=new(yu(f)?Eu:wu)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ag(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*v[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cg(s,t,e){const n=new WeakMap,i=new se;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const b=new Float32Array(x*T*4*u),R=new Mu(b,x,T,u);R.type=Nn,R.needsUpdate=!0;const L=_*4;for(let y=0;y<u;y++){const P=m[y],U=p[y],z=S[y],B=x*T*4*y;for(let q=0;q<P.count;q++){const V=q*L;d===!0&&(i.fromBufferAttribute(P,q),b[B+V+0]=i.x,b[B+V+1]=i.y,b[B+V+2]=i.z,b[B+V+3]=0),g===!0&&(i.fromBufferAttribute(U,q),b[B+V+4]=i.x,b[B+V+5]=i.y,b[B+V+6]=i.z,b[B+V+7]=0),v===!0&&(i.fromBufferAttribute(z,q),b[B+V+8]=i.x,b[B+V+9]=i.y,b[B+V+10]=i.z,b[B+V+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new st(x,T)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function hg(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const qu=new $e,hh=new Iu(1,1),Yu=new Mu,$u=new Zf,ju=new Ru,uh=[],fh=[],dh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function ks(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=uh[i];if(r===void 0&&(r=new Float32Array(i),uh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Io(s,t){let e=fh[t];e===void 0&&(e=new Int32Array(t),fh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ug(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function dg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function pg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function mg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;mh.set(n),s.uniformMatrix2fv(this.addr,!1,mh),Fe(e,n)}}function gg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;ph.set(n),s.uniformMatrix3fv(this.addr,!1,ph),Fe(e,n)}}function vg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;dh.set(n),s.uniformMatrix4fv(this.addr,!1,dh),Fe(e,n)}}function xg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _g(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function yg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function Mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function Sg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function bg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function wg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function Eg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function Tg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hh.compareFunction=_u,r=hh):r=qu,e.setTexture2D(t||r,i)}function Ag(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||$u,i)}function Rg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ju,i)}function Cg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yu,i)}function Pg(s){switch(s){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return wg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Lg(s,t){s.uniform1fv(this.addr,t)}function Dg(s,t){const e=ks(t,this.size,2);s.uniform2fv(this.addr,e)}function Ig(s,t){const e=ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Ug(s,t){const e=ks(t,this.size,4);s.uniform4fv(this.addr,e)}function Ng(s,t){const e=ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Fg(s,t){const e=ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Og(s,t){const e=ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zg(s,t){s.uniform1iv(this.addr,t)}function Bg(s,t){s.uniform2iv(this.addr,t)}function kg(s,t){s.uniform3iv(this.addr,t)}function Hg(s,t){s.uniform4iv(this.addr,t)}function Vg(s,t){s.uniform1uiv(this.addr,t)}function Gg(s,t){s.uniform2uiv(this.addr,t)}function Wg(s,t){s.uniform3uiv(this.addr,t)}function Xg(s,t){s.uniform4uiv(this.addr,t)}function qg(s,t,e){const n=this.cache,i=t.length,r=Io(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||qu,r[o])}function Yg(s,t,e){const n=this.cache,i=t.length,r=Io(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||$u,r[o])}function $g(s,t,e){const n=this.cache,i=t.length,r=Io(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ju,r[o])}function jg(s,t,e){const n=this.cache,i=t.length,r=Io(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Yu,r[o])}function Kg(s){switch(s){case 5126:return Lg;case 35664:return Dg;case 35665:return Ig;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return zg;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return jg}}class Zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function gh(s,t){s.seq.push(t),s.map[t.id]=t}function tv(s,t,e){const n=s.name,i=n.length;for(Ma.lastIndex=0;;){const r=Ma.exec(n),o=Ma.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){gh(e,c===void 0?new Zg(a,s,t):new Jg(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Qg(a),gh(e,u)),e=u}}}class po{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);tv(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function vh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const ev=37297;let nv=0;function iv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const xh=new Xt;function sv(s){Jt._getMatrix(xh,Jt.workingColorSpace,s);const t=`mat3( ${xh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case vo:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _h(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+iv(s.getShaderSource(t),a)}else return r}function rv(s,t){const e=sv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ov(s,t){let e;switch(t){case su:e="Linear";break;case ru:e="Reinhard";break;case ou:e="Cineon";break;case Cl:e="ACESFilmic";break;case lu:e="AgX";break;case cu:e="Neutral";break;case au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Jr=new A;function av(){Jt.getLuminanceCoefficients(Jr);const s=Jr.x.toFixed(4),t=Jr.y.toFixed(4),e=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function cv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function er(s){return s!==""}function yh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(s){return s.replace(uv,dv)}const fv=new Map;function dv(s,t){let e=qt[t];if(e===void 0){const n=fv.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sl(e)}const pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(s){return s.replace(pv,mv)}function mv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bh(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===eu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===nu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function vv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case Ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xv(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ds&&(t="ENVMAP_MODE_REFRACTION"),t}function _v(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case iu:t="ENVMAP_BLENDING_MULTIPLY";break;case Cf:t="ENVMAP_BLENDING_MIX";break;case Pf:t="ENVMAP_BLENDING_ADD";break}return t}function yv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mv(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=gv(e),c=vv(e),h=xv(e),u=_v(e),f=yv(e),d=lv(e),g=cv(r),v=i.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),p.length>0&&(p+=`
`)):(m=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?qt.tonemapping_pars_fragment:"",e.toneMapping!==bi?ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),o=Sl(o),o=yh(o,e),o=Mh(o,e),a=Sl(a),a=yh(a,e),a=Mh(a,e),o=Sh(o),a=Sh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=S+m+o,x=S+p+a,T=vh(i,i.VERTEX_SHADER,_),b=vh(i,i.FRAGMENT_SHADER,x);i.attachShader(v,T),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(P){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v)||"",z=i.getShaderInfoLog(T)||"",B=i.getShaderInfoLog(b)||"",q=U.trim(),V=z.trim(),Q=B.trim();let W=!0,ft=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,b);else{const vt=_h(i,T,"vertex"),St=_h(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+vt+`
`+St)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(V===""||Q==="")&&(ft=!1);ft&&(P.diagnostics={runnable:W,programLog:q,vertexShader:{log:V,prefix:m},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(T),i.deleteShader(b),L=new po(i,v),w=hv(i,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,ev)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}let Sv=0;class bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new wv(t),e.set(t,n)),n}}class wv{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}}function Ev(s,t,e,n,i,r,o){const a=new Su,l=new bv,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,P,U,z){const B=U.fog,q=z.geometry,V=w.isMeshStandardMaterial?U.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),W=Q&&Q.mapping===Ro?Q.image.height:null,ft=g[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=vt!==void 0?vt.length:0;let zt=0;q.morphAttributes.position!==void 0&&(zt=1),q.morphAttributes.normal!==void 0&&(zt=2),q.morphAttributes.color!==void 0&&(zt=3);let Qt,te,Y,dt;if(ft){const re=kn[ft];Qt=re.vertexShader,te=re.fragmentShader}else Qt=w.vertexShader,te=w.fragmentShader,l.update(w),Y=l.getVertexShaderID(w),dt=l.getFragmentShaderID(w);const lt=s.getRenderTarget(),Lt=s.state.buffers.depth.getReversed(),At=z.isInstancedMesh===!0,Ut=z.isBatchedMesh===!0,_e=!!w.map,Bt=!!w.matcap,D=!!Q,Z=!!w.aoMap,$=!!w.lightMap,tt=!!w.bumpMap,j=!!w.normalMap,ct=!!w.displacementMap,et=!!w.emissiveMap,ht=!!w.metalnessMap,kt=!!w.roughnessMap,Ot=w.anisotropy>0,C=w.clearcoat>0,M=w.dispersion>0,O=w.iridescence>0,G=w.sheen>0,J=w.transmission>0,X=Ot&&!!w.anisotropyMap,Rt=C&&!!w.clearcoatMap,at=C&&!!w.clearcoatNormalMap,wt=C&&!!w.clearcoatRoughnessMap,Et=O&&!!w.iridescenceMap,nt=O&&!!w.iridescenceThicknessMap,xt=G&&!!w.sheenColorMap,Nt=G&&!!w.sheenRoughnessMap,Ct=!!w.specularMap,mt=!!w.specularColorMap,Wt=!!w.specularIntensityMap,I=J&&!!w.transmissionMap,ot=J&&!!w.thicknessMap,ut=!!w.gradientMap,Mt=!!w.alphaMap,it=w.alphaTest>0,K=!!w.alphaHash,Tt=!!w.extensions;let Ht=bi;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ht=s.toneMapping);const he={shaderID:ft,shaderType:w.type,shaderName:w.name,vertexShader:Qt,fragmentShader:te,defines:w.defines,customVertexShaderID:Y,customFragmentShaderID:dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&z._colorsTexture!==null,instancing:At,instancingColor:At&&z.instanceColor!==null,instancingMorph:At&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Is,alphaToCoverage:!!w.alphaToCoverage,map:_e,matcap:Bt,envMap:D,envMapMode:D&&Q.mapping,envMapCubeUVHeight:W,aoMap:Z,lightMap:$,bumpMap:tt,normalMap:j,displacementMap:f&&ct,emissiveMap:et,normalMapObjectSpace:j&&w.normalMapType===Nf,normalMapTangentSpace:j&&w.normalMapType===xu,metalnessMap:ht,roughnessMap:kt,anisotropy:Ot,anisotropyMap:X,clearcoat:C,clearcoatMap:Rt,clearcoatNormalMap:at,clearcoatRoughnessMap:wt,dispersion:M,iridescence:O,iridescenceMap:Et,iridescenceThicknessMap:nt,sheen:G,sheenColorMap:xt,sheenRoughnessMap:Nt,specularMap:Ct,specularColorMap:mt,specularIntensityMap:Wt,transmission:J,transmissionMap:I,thicknessMap:ot,gradientMap:ut,opaque:w.transparent===!1&&w.blending===ji&&w.alphaToCoverage===!1,alphaMap:Mt,alphaTest:it,alphaHash:K,combine:w.combine,mapUv:_e&&v(w.map.channel),aoMapUv:Z&&v(w.aoMap.channel),lightMapUv:$&&v(w.lightMap.channel),bumpMapUv:tt&&v(w.bumpMap.channel),normalMapUv:j&&v(w.normalMap.channel),displacementMapUv:ct&&v(w.displacementMap.channel),emissiveMapUv:et&&v(w.emissiveMap.channel),metalnessMapUv:ht&&v(w.metalnessMap.channel),roughnessMapUv:kt&&v(w.roughnessMap.channel),anisotropyMapUv:X&&v(w.anisotropyMap.channel),clearcoatMapUv:Rt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:at&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&v(w.sheenRoughnessMap.channel),specularMapUv:Ct&&v(w.specularMap.channel),specularColorMapUv:mt&&v(w.specularColorMap.channel),specularIntensityMapUv:Wt&&v(w.specularIntensityMap.channel),transmissionMapUv:I&&v(w.transmissionMap.channel),thicknessMapUv:ot&&v(w.thicknessMap.channel),alphaMapUv:Mt&&v(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(j||Ot),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(_e||Mt),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Lt,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:zt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:_e&&w.map.isVideoTexture===!0&&Jt.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:et&&w.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===on,flipSided:w.side===tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Tt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&w.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(S(y,w),_(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function S(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function _(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const y=g[w.type];let P;if(y){const U=kn[y];P=ur.clone(U.uniforms)}else P=w.uniforms;return P}function T(w,y){let P;for(let U=0,z=h.length;U<z;U++){const B=h[U];if(B.cacheKey===y){P=B,++P.usedTimes;break}}return P===void 0&&(P=new Mv(s,y,w,r),h.push(P)),P}function b(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:L}}function Tv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Av(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function wh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Eh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Av),n.length>1&&n.sort(f||wh),i.length>1&&i.sort(f||wh)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Rv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Eh,s.set(n,[o])):i>=r.length?(o=new Eh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Cv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new _t};break;case"SpotLight":e={position:new A,direction:new A,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function Pv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Lv=0;function Dv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Iv(s){const t=new Cv,e=Pv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const i=new A,r=new Gt,o=new Gt;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,S=0,_=0,x=0,T=0,b=0,R=0;c.sort(Dv);for(let w=0,y=c.length;w<y;w++){const P=c[w],U=P.color,z=P.intensity,B=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*z,u+=U.g*z,f+=U.b*z;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],z);R++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,W=e.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=P.shadow.matrix,S++}n.directional[d]=V,d++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(U).multiplyScalar(z),V.distance=B,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[v]=V;const Q=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,Q.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=q,x++}v++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(U).multiplyScalar(z),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const Q=P.shadow,W=e.get(P);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(z),V.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==_||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,L.directionalLength=d,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=_,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=R,n.version=Lv++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const _=c[p];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Th(s){const t=new Iv(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Uv(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Th(s),t.set(i,[a])):r>=o.length?(a=new Th(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`;function Ov(s,t,e){let n=new kl;const i=new st,r=new st,o=new se,a=new sp({depthPacking:Uf}),l=new rp,c={},h=e.maxTextureSize,u={[Ti]:tn,[tn]:Ti,[on]:on},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Nv,fragmentShader:Fv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new xe;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Yt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let p=this.type;this.render=function(b,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ri),U.buffers.depth.getReversed()?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=p!==ei&&this.type===ei,B=p===ei&&this.type!==ei;for(let q=0,V=b.length;q<V;q++){const Q=b[q],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ft=W.getFrameExtents();if(i.multiply(ft),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ft.x),i.x=r.x*ft.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ft.y),i.y=r.y*ft.y,W.mapSize.y=r.y)),W.map===null||z===!0||B===!0){const St=this.type!==ei?{minFilter:yn,magFilter:yn}:{};W.map!==null&&W.map.dispose(),W.map=new An(i.x,i.y,St),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const vt=W.getViewportCount();for(let St=0;St<vt;St++){const zt=W.getViewport(St);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),U.viewport(o),W.updateMatrices(Q,St),n=W.getFrustum(),x(R,L,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===ei&&S(W,L),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,y,P)};function S(b,R){const L=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new An(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(R,null,L,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(R,null,L,d,v,null)}function _(b,R,L,w){let y=null;const P=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)y=P;else if(y=L.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=y.uuid,z=R.uuid;let B=c[U];B===void 0&&(B={},c[U]=B);let q=B[z];q===void 0&&(q=y.clone(),B[z]=q,R.addEventListener("dispose",T)),y=q}if(y.visible=R.visible,y.wireframe=R.wireframe,w===ei?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=s.properties.get(y);U.light=L}return y}function x(b,R,L,w,y){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===ei)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);const z=t.update(b),B=b.material;if(Array.isArray(B)){const q=z.groups;for(let V=0,Q=q.length;V<Q;V++){const W=q[V],ft=B[W.materialIndex];if(ft&&ft.visible){const vt=_(b,ft,w,y);b.onBeforeShadow(s,b,R,L,z,vt,W),s.renderBufferDirect(L,null,z,vt,b,W),b.onAfterShadow(s,b,R,L,z,vt,W)}}}else if(B.visible){const q=_(b,B,w,y);b.onBeforeShadow(s,b,R,L,z,q,null),s.renderBufferDirect(L,null,z,q,b,null),b.onAfterShadow(s,b,R,L,z,q,null)}}const U=b.children;for(let z=0,B=U.length;z<B;z++)x(U[z],R,L,w,y)}function T(b){b.target.removeEventListener("dispose",T);for(const L in c){const w=c[L],y=b.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const zv={[Ia]:Ua,[Na]:za,[Fa]:Ba,[Ps]:Oa,[Ua]:Ia,[za]:Na,[Ba]:Fa,[Oa]:Ps};function Bv(s,t){function e(){let I=!1;const ot=new se;let ut=null;const Mt=new se(0,0,0,0);return{setMask:function(it){ut!==it&&!I&&(s.colorMask(it,it,it,it),ut=it)},setLocked:function(it){I=it},setClear:function(it,K,Tt,Ht,he){he===!0&&(it*=Ht,K*=Ht,Tt*=Ht),ot.set(it,K,Tt,Ht),Mt.equals(ot)===!1&&(s.clearColor(it,K,Tt,Ht),Mt.copy(ot))},reset:function(){I=!1,ut=null,Mt.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,ut=null,Mt=null,it=null;return{setReversed:function(K){if(ot!==K){const Tt=t.get("EXT_clip_control");K?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ot=K;const Ht=it;it=null,this.setClear(Ht)}},getReversed:function(){return ot},setTest:function(K){K?lt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(K){ut!==K&&!I&&(s.depthMask(K),ut=K)},setFunc:function(K){if(ot&&(K=zv[K]),Mt!==K){switch(K){case Ia:s.depthFunc(s.NEVER);break;case Ua:s.depthFunc(s.ALWAYS);break;case Na:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case Fa:s.depthFunc(s.EQUAL);break;case Oa:s.depthFunc(s.GEQUAL);break;case za:s.depthFunc(s.GREATER);break;case Ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=K}},setLocked:function(K){I=K},setClear:function(K){it!==K&&(ot&&(K=1-K),s.clearDepth(K),it=K)},reset:function(){I=!1,ut=null,Mt=null,it=null,ot=!1}}}function i(){let I=!1,ot=null,ut=null,Mt=null,it=null,K=null,Tt=null,Ht=null,he=null;return{setTest:function(re){I||(re?lt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(re){ot!==re&&!I&&(s.stencilMask(re),ot=re)},setFunc:function(re,$n,Fn){(ut!==re||Mt!==$n||it!==Fn)&&(s.stencilFunc(re,$n,Fn),ut=re,Mt=$n,it=Fn)},setOp:function(re,$n,Fn){(K!==re||Tt!==$n||Ht!==Fn)&&(s.stencilOp(re,$n,Fn),K=re,Tt=$n,Ht=Fn)},setLocked:function(re){I=re},setClear:function(re){he!==re&&(s.clearStencil(re),he=re)},reset:function(){I=!1,ot=null,ut=null,Mt=null,it=null,K=null,Tt=null,Ht=null,he=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,S=null,_=null,x=null,T=null,b=null,R=new _t(0,0,0),L=0,w=!1,y=null,P=null,U=null,z=null,B=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Q=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Q>=2);let ft=null,vt={};const St=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),Qt=new se().fromArray(St),te=new se().fromArray(zt);function Y(I,ot,ut,Mt){const it=new Uint8Array(4),K=s.createTexture();s.bindTexture(I,K),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Tt=0;Tt<ut;Tt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,Mt,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(ot+Tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return K}const dt={};dt[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),dt[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),dt[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(Ps),tt(!1),j(uc),lt(s.CULL_FACE),Z(ri);function lt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Lt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function At(I,ot){return u[I]!==ot?(s.bindFramebuffer(I,ot),u[I]=ot,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ot),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function Ut(I,ot){let ut=d,Mt=!1;if(I){ut=f.get(ot),ut===void 0&&(ut=[],f.set(ot,ut));const it=I.textures;if(ut.length!==it.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let K=0,Tt=it.length;K<Tt;K++)ut[K]=s.COLOR_ATTACHMENT0+K;ut.length=it.length,Mt=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,Mt=!0);Mt&&s.drawBuffers(ut)}function _e(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const Bt={[Xi]:s.FUNC_ADD,[ff]:s.FUNC_SUBTRACT,[df]:s.FUNC_REVERSE_SUBTRACT};Bt[pf]=s.MIN,Bt[mf]=s.MAX;const D={[gf]:s.ZERO,[vf]:s.ONE,[xf]:s.SRC_COLOR,[La]:s.SRC_ALPHA,[wf]:s.SRC_ALPHA_SATURATE,[Sf]:s.DST_COLOR,[yf]:s.DST_ALPHA,[_f]:s.ONE_MINUS_SRC_COLOR,[Da]:s.ONE_MINUS_SRC_ALPHA,[bf]:s.ONE_MINUS_DST_COLOR,[Mf]:s.ONE_MINUS_DST_ALPHA,[Ef]:s.CONSTANT_COLOR,[Tf]:s.ONE_MINUS_CONSTANT_COLOR,[Af]:s.CONSTANT_ALPHA,[Rf]:s.ONE_MINUS_CONSTANT_ALPHA};function Z(I,ot,ut,Mt,it,K,Tt,Ht,he,re){if(I===ri){v===!0&&(Lt(s.BLEND),v=!1);return}if(v===!1&&(lt(s.BLEND),v=!0),I!==uf){if(I!==m||re!==w){if((p!==Xi||x!==Xi)&&(s.blendEquation(s.FUNC_ADD),p=Xi,x=Xi),re)switch(I){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFunc(s.ONE,s.ONE);break;case fc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}S=null,_=null,T=null,b=null,R.set(0,0,0),L=0,m=I,w=re}return}it=it||ot,K=K||ut,Tt=Tt||Mt,(ot!==p||it!==x)&&(s.blendEquationSeparate(Bt[ot],Bt[it]),p=ot,x=it),(ut!==S||Mt!==_||K!==T||Tt!==b)&&(s.blendFuncSeparate(D[ut],D[Mt],D[K],D[Tt]),S=ut,_=Mt,T=K,b=Tt),(Ht.equals(R)===!1||he!==L)&&(s.blendColor(Ht.r,Ht.g,Ht.b,he),R.copy(Ht),L=he),m=I,w=!1}function $(I,ot){I.side===on?Lt(s.CULL_FACE):lt(s.CULL_FACE);let ut=I.side===tn;ot&&(ut=!ut),tt(ut),I.blending===ji&&I.transparent===!1?Z(ri):Z(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const Mt=I.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),et(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(I){y!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),y=I)}function j(I){I!==cf?(lt(s.CULL_FACE),I!==P&&(I===uc?s.cullFace(s.BACK):I===hf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),P=I}function ct(I){I!==U&&(V&&s.lineWidth(I),U=I)}function et(I,ot,ut){I?(lt(s.POLYGON_OFFSET_FILL),(z!==ot||B!==ut)&&(s.polygonOffset(ot,ut),z=ot,B=ut)):Lt(s.POLYGON_OFFSET_FILL)}function ht(I){I?lt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function kt(I){I===void 0&&(I=s.TEXTURE0+q-1),ft!==I&&(s.activeTexture(I),ft=I)}function Ot(I,ot,ut){ut===void 0&&(ft===null?ut=s.TEXTURE0+q-1:ut=ft);let Mt=vt[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},vt[ut]=Mt),(Mt.type!==I||Mt.texture!==ot)&&(ft!==ut&&(s.activeTexture(ut),ft=ut),s.bindTexture(I,ot||dt[I]),Mt.type=I,Mt.texture=ot)}function C(){const I=vt[ft];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{s.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{s.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{s.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{s.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{s.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{s.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(I){Qt.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Qt.copy(I))}function Nt(I){te.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),te.copy(I))}function Ct(I,ot){let ut=c.get(ot);ut===void 0&&(ut=new WeakMap,c.set(ot,ut));let Mt=ut.get(I);Mt===void 0&&(Mt=s.getUniformBlockIndex(ot,I.name),ut.set(I,Mt))}function mt(I,ot){const Mt=c.get(ot).get(I);l.get(ot)!==Mt&&(s.uniformBlockBinding(ot,Mt,I.__bindingPointIndex),l.set(ot,Mt))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ft=null,vt={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,S=null,_=null,x=null,T=null,b=null,R=new _t(0,0,0),L=0,w=!1,y=null,P=null,U=null,z=null,B=null,Qt.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Lt,bindFramebuffer:At,drawBuffers:Ut,useProgram:_e,setBlending:Z,setMaterial:$,setFlipSided:tt,setCullFace:j,setLineWidth:ct,setPolygonOffset:et,setScissorTest:ht,activeTexture:kt,bindTexture:Ot,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:Et,texImage3D:nt,updateUBOMapping:Ct,uniformBlockBinding:mt,texStorage2D:at,texStorage3D:wt,texSubImage2D:G,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:Rt,scissor:xt,viewport:Nt,reset:Wt}}function kv(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return d?new OffscreenCanvas(C,M):yo("canvas")}function v(C,M,O){let G=1;const J=Ot(C);if((J.width>O||J.height>O)&&(G=O/Math.max(J.width,J.height)),G<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const X=Math.floor(G*J.width),Rt=Math.floor(G*J.height);u===void 0&&(u=g(X,Rt));const at=M?g(X,Rt):u;return at.width=X,at.height=Rt,at.getContext("2d").drawImage(C,0,0,X,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+Rt+")."),at}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(C,M,O,G,J=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=M;if(M===s.RED&&(O===s.FLOAT&&(X=s.R32F),O===s.HALF_FLOAT&&(X=s.R16F),O===s.UNSIGNED_BYTE&&(X=s.R8)),M===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.R8UI),O===s.UNSIGNED_SHORT&&(X=s.R16UI),O===s.UNSIGNED_INT&&(X=s.R32UI),O===s.BYTE&&(X=s.R8I),O===s.SHORT&&(X=s.R16I),O===s.INT&&(X=s.R32I)),M===s.RG&&(O===s.FLOAT&&(X=s.RG32F),O===s.HALF_FLOAT&&(X=s.RG16F),O===s.UNSIGNED_BYTE&&(X=s.RG8)),M===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RG8UI),O===s.UNSIGNED_SHORT&&(X=s.RG16UI),O===s.UNSIGNED_INT&&(X=s.RG32UI),O===s.BYTE&&(X=s.RG8I),O===s.SHORT&&(X=s.RG16I),O===s.INT&&(X=s.RG32I)),M===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGB8UI),O===s.UNSIGNED_SHORT&&(X=s.RGB16UI),O===s.UNSIGNED_INT&&(X=s.RGB32UI),O===s.BYTE&&(X=s.RGB8I),O===s.SHORT&&(X=s.RGB16I),O===s.INT&&(X=s.RGB32I)),M===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),O===s.UNSIGNED_INT&&(X=s.RGBA32UI),O===s.BYTE&&(X=s.RGBA8I),O===s.SHORT&&(X=s.RGBA16I),O===s.INT&&(X=s.RGBA32I)),M===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),M===s.RGBA){const Rt=J?vo:Jt.getTransfer(G);O===s.FLOAT&&(X=s.RGBA32F),O===s.HALF_FLOAT&&(X=s.RGBA16F),O===s.UNSIGNED_BYTE&&(X=Rt===ae?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(C,M){let O;return C?M===null||M===Qi||M===lr?O=s.DEPTH24_STENCIL8:M===Nn?O=s.DEPTH32F_STENCIL8:M===ar&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===lr?O=s.DEPTH_COMPONENT24:M===Nn?O=s.DEPTH_COMPONENT32F:M===ar&&(O=s.DEPTH_COMPONENT16),O}function T(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==Hn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function b(C){const M=C.target;M.removeEventListener("dispose",b),L(M),M.isVideoTexture&&h.delete(M)}function R(C){const M=C.target;M.removeEventListener("dispose",R),y(M)}function L(C){const M=n.get(C);if(M.__webglInit===void 0)return;const O=C.source,G=f.get(O);if(G){const J=G[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(C),Object.keys(G).length===0&&f.delete(O)}n.remove(C)}function w(C){const M=n.get(C);s.deleteTexture(M.__webglTexture);const O=C.source,G=f.get(O);delete G[M.__cacheKey],o.memory.textures--}function y(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let J=0;J<M.__webglFramebuffer[G].length;J++)s.deleteFramebuffer(M.__webglFramebuffer[G][J]);else s.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)s.deleteFramebuffer(M.__webglFramebuffer[G]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=C.textures;for(let G=0,J=O.length;G<J;G++){const X=n.get(O[G]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(O[G])}n.remove(C)}let P=0;function U(){P=0}function z(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function B(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function q(C,M){const O=n.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){const G=C.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{dt(O,C,M);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+M)}function V(C,M){const O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){dt(O,C,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+M)}function Q(C,M){const O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){dt(O,C,M);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+M)}function W(C,M){const O=n.get(C);if(C.version>0&&O.__version!==C.version){lt(O,C,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+M)}const ft={[Va]:s.REPEAT,[Yi]:s.CLAMP_TO_EDGE,[Ga]:s.MIRRORED_REPEAT},vt={[yn]:s.NEAREST,[Df]:s.NEAREST_MIPMAP_NEAREST,[br]:s.NEAREST_MIPMAP_LINEAR,[Hn]:s.LINEAR,[Oo]:s.LINEAR_MIPMAP_NEAREST,[$i]:s.LINEAR_MIPMAP_LINEAR},St={[Ff]:s.NEVER,[Vf]:s.ALWAYS,[Of]:s.LESS,[_u]:s.LEQUAL,[zf]:s.EQUAL,[Hf]:s.GEQUAL,[Bf]:s.GREATER,[kf]:s.NOTEQUAL};function zt(C,M){if(M.type===Nn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Hn||M.magFilter===Oo||M.magFilter===br||M.magFilter===$i||M.minFilter===Hn||M.minFilter===Oo||M.minFilter===br||M.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ft[M.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ft[M.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ft[M.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,vt[M.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,vt[M.minFilter]),M.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,St[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yn||M.minFilter!==br&&M.minFilter!==$i||M.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qt(C,M){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",b));const G=M.source;let J=f.get(G);J===void 0&&(J={},f.set(G,J));const X=B(M);if(X!==C.__cacheKey){J[X]===void 0&&(J[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[X].usedTimes++;const Rt=J[C.__cacheKey];Rt!==void 0&&(J[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&w(M)),C.__cacheKey=X,C.__webglTexture=J[X].texture}return O}function te(C,M,O){return Math.floor(Math.floor(C/O)/M)}function Y(C,M,O,G){const X=C.updateRanges;if(X.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,O,G,M.data);else{X.sort((nt,xt)=>nt.start-xt.start);let Rt=0;for(let nt=1;nt<X.length;nt++){const xt=X[Rt],Nt=X[nt],Ct=xt.start+xt.count,mt=te(Nt.start,M.width,4),Wt=te(xt.start,M.width,4);Nt.start<=Ct+1&&mt===Wt&&te(Nt.start+Nt.count-1,M.width,4)===mt?xt.count=Math.max(xt.count,Nt.start+Nt.count-xt.start):(++Rt,X[Rt]=Nt)}X.length=Rt+1;const at=s.getParameter(s.UNPACK_ROW_LENGTH),wt=s.getParameter(s.UNPACK_SKIP_PIXELS),Et=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let nt=0,xt=X.length;nt<xt;nt++){const Nt=X[nt],Ct=Math.floor(Nt.start/4),mt=Math.ceil(Nt.count/4),Wt=Ct%M.width,I=Math.floor(Ct/M.width),ot=mt,ut=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,I),e.texSubImage2D(s.TEXTURE_2D,0,Wt,I,ot,ut,O,G,M.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,at),s.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function dt(C,M,O){let G=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=s.TEXTURE_3D);const J=Qt(C,M),X=M.source;e.bindTexture(G,C.__webglTexture,s.TEXTURE0+O);const Rt=n.get(X);if(X.version!==Rt.__version||J===!0){e.activeTexture(s.TEXTURE0+O);const at=Jt.getPrimaries(Jt.workingColorSpace),wt=M.colorSpace===vi?null:Jt.getPrimaries(M.colorSpace),Et=M.colorSpace===vi||at===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let nt=v(M.image,!1,i.maxTextureSize);nt=kt(M,nt);const xt=r.convert(M.format,M.colorSpace),Nt=r.convert(M.type);let Ct=_(M.internalFormat,xt,Nt,M.colorSpace,M.isVideoTexture);zt(G,M);let mt;const Wt=M.mipmaps,I=M.isVideoTexture!==!0,ot=Rt.__version===void 0||J===!0,ut=X.dataReady,Mt=T(M,nt);if(M.isDepthTexture)Ct=x(M.format===hr,M.type),ot&&(I?e.texStorage2D(s.TEXTURE_2D,1,Ct,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Ct,nt.width,nt.height,0,xt,Nt,null));else if(M.isDataTexture)if(Wt.length>0){I&&ot&&e.texStorage2D(s.TEXTURE_2D,Mt,Ct,Wt[0].width,Wt[0].height);for(let it=0,K=Wt.length;it<K;it++)mt=Wt[it],I?ut&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,mt.width,mt.height,xt,Nt,mt.data):e.texImage2D(s.TEXTURE_2D,it,Ct,mt.width,mt.height,0,xt,Nt,mt.data);M.generateMipmaps=!1}else I?(ot&&e.texStorage2D(s.TEXTURE_2D,Mt,Ct,nt.width,nt.height),ut&&Y(M,nt,xt,Nt)):e.texImage2D(s.TEXTURE_2D,0,Ct,nt.width,nt.height,0,xt,Nt,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){I&&ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Ct,Wt[0].width,Wt[0].height,nt.depth);for(let it=0,K=Wt.length;it<K;it++)if(mt=Wt[it],M.format!==Tn)if(xt!==null)if(I){if(ut)if(M.layerUpdates.size>0){const Tt=ih(mt.width,mt.height,M.format,M.type);for(const Ht of M.layerUpdates){const he=mt.data.subarray(Ht*Tt/mt.data.BYTES_PER_ELEMENT,(Ht+1)*Tt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,Ht,mt.width,mt.height,1,xt,he)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,mt.width,mt.height,nt.depth,xt,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,Ct,mt.width,mt.height,nt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,mt.width,mt.height,nt.depth,xt,Nt,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,Ct,mt.width,mt.height,nt.depth,0,xt,Nt,mt.data)}else{I&&ot&&e.texStorage2D(s.TEXTURE_2D,Mt,Ct,Wt[0].width,Wt[0].height);for(let it=0,K=Wt.length;it<K;it++)mt=Wt[it],M.format!==Tn?xt!==null?I?ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,mt.width,mt.height,xt,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,it,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ut&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,mt.width,mt.height,xt,Nt,mt.data):e.texImage2D(s.TEXTURE_2D,it,Ct,mt.width,mt.height,0,xt,Nt,mt.data)}else if(M.isDataArrayTexture)if(I){if(ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Ct,nt.width,nt.height,nt.depth),ut)if(M.layerUpdates.size>0){const it=ih(nt.width,nt.height,M.format,M.type);for(const K of M.layerUpdates){const Tt=nt.data.subarray(K*it/nt.data.BYTES_PER_ELEMENT,(K+1)*it/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,xt,Nt,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Nt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,nt.width,nt.height,nt.depth,0,xt,Nt,nt.data);else if(M.isData3DTexture)I?(ot&&e.texStorage3D(s.TEXTURE_3D,Mt,Ct,nt.width,nt.height,nt.depth),ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Nt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,nt.width,nt.height,nt.depth,0,xt,Nt,nt.data);else if(M.isFramebufferTexture){if(ot)if(I)e.texStorage2D(s.TEXTURE_2D,Mt,Ct,nt.width,nt.height);else{let it=nt.width,K=nt.height;for(let Tt=0;Tt<Mt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,Ct,it,K,0,xt,Nt,null),it>>=1,K>>=1}}else if(Wt.length>0){if(I&&ot){const it=Ot(Wt[0]);e.texStorage2D(s.TEXTURE_2D,Mt,Ct,it.width,it.height)}for(let it=0,K=Wt.length;it<K;it++)mt=Wt[it],I?ut&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,xt,Nt,mt):e.texImage2D(s.TEXTURE_2D,it,Ct,xt,Nt,mt);M.generateMipmaps=!1}else if(I){if(ot){const it=Ot(nt);e.texStorage2D(s.TEXTURE_2D,Mt,Ct,it.width,it.height)}ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Nt,nt)}else e.texImage2D(s.TEXTURE_2D,0,Ct,xt,Nt,nt);m(M)&&p(G),Rt.__version=X.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function lt(C,M,O){if(M.image.length!==6)return;const G=Qt(C,M),J=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+O);const X=n.get(J);if(J.version!==X.__version||G===!0){e.activeTexture(s.TEXTURE0+O);const Rt=Jt.getPrimaries(Jt.workingColorSpace),at=M.colorSpace===vi?null:Jt.getPrimaries(M.colorSpace),wt=M.colorSpace===vi||Rt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Et=M.isCompressedTexture||M.image[0].isCompressedTexture,nt=M.image[0]&&M.image[0].isDataTexture,xt=[];for(let K=0;K<6;K++)!Et&&!nt?xt[K]=v(M.image[K],!0,i.maxCubemapSize):xt[K]=nt?M.image[K].image:M.image[K],xt[K]=kt(M,xt[K]);const Nt=xt[0],Ct=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),Wt=_(M.internalFormat,Ct,mt,M.colorSpace),I=M.isVideoTexture!==!0,ot=X.__version===void 0||G===!0,ut=J.dataReady;let Mt=T(M,Nt);zt(s.TEXTURE_CUBE_MAP,M);let it;if(Et){I&&ot&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Wt,Nt.width,Nt.height);for(let K=0;K<6;K++){it=xt[K].mipmaps;for(let Tt=0;Tt<it.length;Tt++){const Ht=it[Tt];M.format!==Tn?Ct!==null?I?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Tt,0,0,Ht.width,Ht.height,Ct,Ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Tt,Wt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Tt,0,0,Ht.width,Ht.height,Ct,mt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Tt,Wt,Ht.width,Ht.height,0,Ct,mt,Ht.data)}}}else{if(it=M.mipmaps,I&&ot){it.length>0&&Mt++;const K=Ot(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Wt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){I?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xt[K].width,xt[K].height,Ct,mt,xt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,xt[K].width,xt[K].height,0,Ct,mt,xt[K].data);for(let Tt=0;Tt<it.length;Tt++){const he=it[Tt].image[K].image;I?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Tt+1,0,0,he.width,he.height,Ct,mt,he.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Tt+1,Wt,he.width,he.height,0,Ct,mt,he.data)}}else{I?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,mt,xt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,Ct,mt,xt[K]);for(let Tt=0;Tt<it.length;Tt++){const Ht=it[Tt];I?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Tt+1,0,0,Ct,mt,Ht.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Tt+1,Wt,Ct,mt,Ht.image[K])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),X.__version=J.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Lt(C,M,O,G,J,X){const Rt=r.convert(O.format,O.colorSpace),at=r.convert(O.type),wt=_(O.internalFormat,Rt,at,O.colorSpace),Et=n.get(M),nt=n.get(O);if(nt.__renderTarget=M,!Et.__hasExternalTextures){const xt=Math.max(1,M.width>>X),Nt=Math.max(1,M.height>>X);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,X,wt,xt,Nt,M.depth,0,Rt,at,null):e.texImage2D(J,X,wt,xt,Nt,0,Rt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),et(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,J,nt.__webglTexture,0,ct(M)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,J,nt.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(C,M,O){if(s.bindRenderbuffer(s.RENDERBUFFER,C),M.depthBuffer){const G=M.depthTexture,J=G&&G.isDepthTexture?G.type:null,X=x(M.stencilBuffer,J),Rt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=ct(M);et(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,X,M.width,M.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,X,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,X,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,C)}else{const G=M.textures;for(let J=0;J<G.length;J++){const X=G[J],Rt=r.convert(X.format,X.colorSpace),at=r.convert(X.type),wt=_(X.internalFormat,Rt,at,X.colorSpace),Et=ct(M);O&&et(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,wt,M.width,M.height):et(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,wt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,wt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(M.depthTexture);G.__renderTarget=M,(!G.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);const J=G.__webglTexture,X=ct(M);if(M.depthTexture.format===cr)et(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(M.depthTexture.format===hr)et(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function _e(C){const M=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const G=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",J)};G.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=G}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const G=C.texture.mipmaps;G&&G.length>0?Ut(M.__webglFramebuffer[0],C):Ut(M.__webglFramebuffer,C)}else if(O){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=s.createRenderbuffer(),At(M.__webglDepthbuffer[G],C,!1);else{const J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,X)}}else{const G=C.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),At(M.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,X)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(C,M,O){const G=n.get(C);M!==void 0&&Lt(G.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&_e(C)}function D(C){const M=C.texture,O=n.get(C),G=n.get(M);C.addEventListener("dispose",R);const J=C.textures,X=C.isWebGLCubeRenderTarget===!0,Rt=J.length>1;if(Rt||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=M.version,o.memory.textures++),X){O.__webglFramebuffer=[];for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[at]=[];for(let wt=0;wt<M.mipmaps.length;wt++)O.__webglFramebuffer[at][wt]=s.createFramebuffer()}else O.__webglFramebuffer[at]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)O.__webglFramebuffer[at]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let at=0,wt=J.length;at<wt;at++){const Et=n.get(J[at]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&et(C)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){const wt=J[at];O.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[at]);const Et=r.convert(wt.format,wt.colorSpace),nt=r.convert(wt.type),xt=_(wt.internalFormat,Et,nt,wt.colorSpace,C.isXRRenderTarget===!0),Nt=ct(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,xt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,O.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),At(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),zt(s.TEXTURE_CUBE_MAP,M);for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0)for(let wt=0;wt<M.mipmaps.length;wt++)Lt(O.__webglFramebuffer[at][wt],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,wt);else Lt(O.__webglFramebuffer[at],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(M)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let at=0,wt=J.length;at<wt;at++){const Et=J[at],nt=n.get(Et);let xt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,nt.__webglTexture),zt(xt,Et),Lt(O.__webglFramebuffer,C,Et,s.COLOR_ATTACHMENT0+at,xt,0),m(Et)&&p(xt)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,G.__webglTexture),zt(at,M),M.mipmaps&&M.mipmaps.length>0)for(let wt=0;wt<M.mipmaps.length;wt++)Lt(O.__webglFramebuffer[wt],C,M,s.COLOR_ATTACHMENT0,at,wt);else Lt(O.__webglFramebuffer,C,M,s.COLOR_ATTACHMENT0,at,0);m(M)&&p(at),e.unbindTexture()}C.depthBuffer&&_e(C)}function Z(C){const M=C.textures;for(let O=0,G=M.length;O<G;O++){const J=M[O];if(m(J)){const X=S(C),Rt=n.get(J).__webglTexture;e.bindTexture(X,Rt),p(X),e.unbindTexture()}}}const $=[],tt=[];function j(C){if(C.samples>0){if(et(C)===!1){const M=C.textures,O=C.width,G=C.height;let J=s.COLOR_BUFFER_BIT;const X=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(C),at=M.length>1;if(at)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const wt=C.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const nt=n.get(M[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,O,G,0,0,O,G,J,s.NEAREST),l===!0&&($.length=0,tt.length=0,$.push(s.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&($.push(X),tt.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,tt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const nt=n.get(M[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const M=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function ct(C){return Math.min(i.maxSamples,C.samples)}function et(C){const M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(C){const M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function kt(C,M){const O=C.colorSpace,G=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Is&&O!==vi&&(Jt.getTransfer(O)===ae?(G!==Tn||J!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=Bt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=et}function Hv(s,t){function e(n,i=vi){let r;const o=Jt.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Ll)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===du)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return s.BYTE;if(n===fu)return s.SHORT;if(n===ar)return s.UNSIGNED_SHORT;if(n===Pl)return s.INT;if(n===Qi)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===Wn)return s.HALF_FLOAT;if(n===pu)return s.ALPHA;if(n===mu)return s.RGB;if(n===Tn)return s.RGBA;if(n===cr)return s.DEPTH_COMPONENT;if(n===hr)return s.DEPTH_STENCIL;if(n===Il)return s.RED;if(n===Ul)return s.RED_INTEGER;if(n===gu)return s.RG;if(n===Nl)return s.RG_INTEGER;if(n===Fl)return s.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===ja||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===ja)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===Ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===ul||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fo)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vu||n===dl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Ku extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`;class Wv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ku(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new De({vertexShader:Vv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xv extends Bs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new Wv,m={},p=e.getContextAttributes();let S=null,_=null;const x=[],T=[],b=new st;let R=null;const L=new mn;L.viewport=new se;const w=new mn;w.viewport=new se;const y=[L,w],P=new up;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let dt=x[Y];return dt===void 0&&(dt=new oa,x[Y]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Y){let dt=x[Y];return dt===void 0&&(dt=new oa,x[Y]=dt),dt.getGripSpace()},this.getHand=function(Y){let dt=x[Y];return dt===void 0&&(dt=new oa,x[Y]=dt),dt.getHandSpace()};function B(Y){const dt=T.indexOf(Y.inputSource);if(dt===-1)return;const lt=x[dt];lt!==void 0&&(lt.update(Y.inputSource,Y.frame,c||o),lt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<x.length;Y++){const dt=T[Y];dt!==null&&(T[Y]=null,x[Y].disconnect(dt))}U=null,z=null,v.reset();for(const Y in m)delete m[Y];t.setRenderTarget(S),d=null,f=null,u=null,i=null,_=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",q),i.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(i,e)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,Lt=null,At=null;p.depth&&(At=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=p.stencil?hr:cr,Lt=p.stencil?lr:Qi);const Ut={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=u.createProjectionLayer(Ut),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new An(f.textureWidth,f.textureHeight,{format:Tn,type:qn,depthTexture:new Iu(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const lt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,lt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new An(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Y){for(let dt=0;dt<Y.removed.length;dt++){const lt=Y.removed[dt],Lt=T.indexOf(lt);Lt>=0&&(T[Lt]=null,x[Lt].disconnect(lt))}for(let dt=0;dt<Y.added.length;dt++){const lt=Y.added[dt];let Lt=T.indexOf(lt);if(Lt===-1){for(let Ut=0;Ut<x.length;Ut++)if(Ut>=T.length){T.push(lt),Lt=Ut;break}else if(T[Ut]===null){T[Ut]=lt,Lt=Ut;break}if(Lt===-1)break}const At=x[Lt];At&&At.connect(lt)}}const Q=new A,W=new A;function ft(Y,dt,lt){Q.setFromMatrixPosition(dt.matrixWorld),W.setFromMatrixPosition(lt.matrixWorld);const Lt=Q.distanceTo(W),At=dt.projectionMatrix.elements,Ut=lt.projectionMatrix.elements,_e=At[14]/(At[10]-1),Bt=At[14]/(At[10]+1),D=(At[9]+1)/At[5],Z=(At[9]-1)/At[5],$=(At[8]-1)/At[0],tt=(Ut[8]+1)/Ut[0],j=_e*$,ct=_e*tt,et=Lt/(-$+tt),ht=et*-$;if(dt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ht),Y.translateZ(et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(dt.projectionMatrix),Y.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const kt=_e+et,Ot=Bt+et,C=j-ht,M=ct+(Lt-ht),O=D*Bt/Ot*kt,G=Z*Bt/Ot*kt;Y.projectionMatrix.makePerspective(C,M,O,G,kt,Ot),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function vt(Y,dt){dt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(dt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let dt=Y.near,lt=Y.far;v.texture!==null&&(v.depthNear>0&&(dt=v.depthNear),v.depthFar>0&&(lt=v.depthFar)),P.near=w.near=L.near=dt,P.far=w.far=L.far=lt,(U!==P.near||z!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,z=P.far),P.layers.mask=Y.layers.mask|6,L.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;const Lt=Y.parent,At=P.cameras;vt(P,Lt);for(let Ut=0;Ut<At.length;Ut++)vt(At[Ut],Lt);At.length===2?ft(P,L,w):P.projectionMatrix.copy(L.projectionMatrix),St(Y,P,Lt)};function St(Y,dt,lt){lt===null?Y.matrix.copy(dt.matrixWorld):(Y.matrix.copy(lt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(dt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(dt.projectionMatrix),Y.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=gl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)},this.getCameraTexture=function(Y){return m[Y]};let zt=null;function Qt(Y,dt){if(h=dt.getViewerPose(c||o),g=dt,h!==null){const lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Lt=!1;lt.length!==P.cameras.length&&(P.cameras.length=0,Lt=!0);for(let Bt=0;Bt<lt.length;Bt++){const D=lt[Bt];let Z=null;if(d!==null)Z=d.getViewport(D);else{const tt=u.getViewSubImage(f,D);Z=tt.viewport,Bt===0&&(t.setRenderTargetTextures(_,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(_))}let $=y[Bt];$===void 0&&($=new mn,$.layers.enable(Bt),$.viewport=new se,y[Bt]=$),$.matrix.fromArray(D.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(D.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Z.x,Z.y,Z.width,Z.height),Bt===0&&(P.matrix.copy($.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Lt===!0&&P.cameras.push($)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Bt=u.getDepthInformation(lt[0]);Bt&&Bt.isValid&&Bt.texture&&v.init(Bt,i.renderState)}if(At&&At.includes("camera-access")&&(t.state.unbindTexture(),u))for(let Bt=0;Bt<lt.length;Bt++){const D=lt[Bt].camera;if(D){let Z=m[D];Z||(Z=new Ku,m[D]=Z);const $=u.getCameraImage(D);Z.sourceTexture=$}}}for(let lt=0;lt<x.length;lt++){const Lt=T[lt],At=x[lt];Lt!==null&&At!==void 0&&At.update(Lt,dt,c||o)}zt&&zt(Y,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}const te=new Xu;te.setAnimationLoop(Qt),this.setAnimationLoop=function(Y){zt=Y},this.dispose=function(){}}}const zi=new Mn,qv=new Gt;function Yv(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Tu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),_=S.envMap,x=S.envMapRotation;_&&(m.envMap.value=_,zi.copy(x),zi.x*=-1,zi.y*=-1,zi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(zi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $v(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){const x=_.program;n.uniformBlockBinding(S,x)}function c(S,_){let x=i[S.id];x===void 0&&(g(S),x=h(S),i[S.id]=x,S.addEventListener("dispose",m));const T=_.program;n.updateUBOMapping(S,T);const b=t.render.frame;r[S.id]!==b&&(f(S),r[S.id]=b)}function h(S){const _=u();S.__bindingPointIndex=_;const x=s.createBuffer(),T=S.__size,b=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const _=i[S.id],x=S.uniforms,T=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,R=x.length;b<R;b++){const L=Array.isArray(x[b])?x[b]:[x[b]];for(let w=0,y=L.length;w<y;w++){const P=L[w];if(d(P,b,w,T)===!0){const U=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let q=0;q<z.length;q++){const V=z[q],Q=v(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,U+B,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(S,_,x,T){const b=S.value,R=_+"_"+x;if(T[R]===void 0)return typeof b=="number"||typeof b=="boolean"?T[R]=b:T[R]=b.clone(),!0;{const L=T[R];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return T[R]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function g(S){const _=S.uniforms;let x=0;const T=16;for(let R=0,L=_.length;R<L;R++){const w=Array.isArray(_[R])?_[R]:[_[R]];for(let y=0,P=w.length;y<P;y++){const U=w[y],z=Array.isArray(U.value)?U.value:[U.value];for(let B=0,q=z.length;B<q;B++){const V=z[B],Q=v(V),W=x%T,ft=W%Q.boundary,vt=W+ft;x+=ft,vt!==0&&T-vt<Q.storage&&(x+=T-vt),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=Q.storage}}}const b=x%T;return b>0&&(x+=T-b),S.__size=x,S.__cache={},this}function v(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){const _=S.target;_.removeEventListener("dispose",m);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class jv{constructor(t={}){const{canvas:e=Wf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=dn;let b=0,R=0,L=null,w=-1,y=null;const P=new se,U=new se;let z=null;const B=new _t(0);let q=0,V=e.width,Q=e.height,W=1,ft=null,vt=null;const St=new se(0,0,V,Q),zt=new se(0,0,V,Q);let Qt=!1;const te=new kl;let Y=!1,dt=!1;const lt=new Gt,Lt=new A,At=new se,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function Bt(){return L===null?W:1}let D=n;function Z(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rl}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",it,!1),D===null){const N="webgl2";if(D=Z(N,E),D===null)throw Z(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let $,tt,j,ct,et,ht,kt,Ot,C,M,O,G,J,X,Rt,at,wt,Et,nt,xt,Nt,Ct,mt,Wt;function I(){$=new rg(D),$.init(),Ct=new Hv(D,$),tt=new J0(D,$,t,Ct),j=new Bv(D,$),tt.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ct=new lg(D),et=new Tv,ht=new kv(D,$,j,et,tt,Ct,ct),kt=new tg(x),Ot=new sg(x),C=new pp(D),mt=new K0(D,C),M=new og(D,C,ct,mt),O=new hg(D,M,C,ct),nt=new cg(D,tt,ht),at=new Q0(et),G=new Ev(x,kt,Ot,$,tt,mt,at),J=new Yv(x,et),X=new Rv,Rt=new Uv($),Et=new j0(x,kt,Ot,j,O,d,l),wt=new Ov(x,O,tt),Wt=new $v(D,ct,tt,j),xt=new Z0(D,$,ct),Nt=new ag(D,$,ct),ct.programs=G.programs,x.capabilities=tt,x.extensions=$,x.properties=et,x.renderLists=X,x.shadowMap=wt,x.state=j,x.info=ct}I();const ot=new Xv(x,D);this.xr=ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=$.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=$.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(V,Q,!1))},this.getSize=function(E){return E.set(V,Q)},this.setSize=function(E,N,k=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,Q=N,e.width=Math.floor(E*W),e.height=Math.floor(N*W),k===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(V*W,Q*W).floor()},this.setDrawingBufferSize=function(E,N,k){V=E,Q=N,W=k,e.width=Math.floor(E*k),e.height=Math.floor(N*k),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,N,k,H){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,N,k,H),j.viewport(P.copy(St).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(zt)},this.setScissor=function(E,N,k,H){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,N,k,H),j.scissor(U.copy(zt).multiplyScalar(W).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(E){j.setScissorTest(Qt=E)},this.setOpaqueSort=function(E){ft=E},this.setTransparentSort=function(E){vt=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,k=!0){let H=0;if(E){let F=!1;if(L!==null){const rt=L.texture.format;F=rt===Fl||rt===Nl||rt===Ul}if(F){const rt=L.texture.type,gt=rt===qn||rt===Qi||rt===ar||rt===lr||rt===Ll||rt===Dl,bt=Et.getClearColor(),yt=Et.getClearAlpha(),It=bt.r,Ft=bt.g,Pt=bt.b;gt?(g[0]=It,g[1]=Ft,g[2]=Pt,g[3]=yt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=It,v[1]=Ft,v[2]=Pt,v[3]=yt,D.clearBufferiv(D.COLOR,0,v))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT),k&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Et.dispose(),X.dispose(),Rt.dispose(),et.dispose(),kt.dispose(),Ot.dispose(),O.dispose(),mt.dispose(),Wt.dispose(),G.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Fn),ot.removeEventListener("sessionend",rc),Li.stop()};function ut(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=ct.autoReset,N=wt.enabled,k=wt.autoUpdate,H=wt.needsUpdate,F=wt.type;I(),ct.autoReset=E,wt.enabled=N,wt.autoUpdate=k,wt.needsUpdate=H,wt.type=F}function it(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function K(E){const N=E.target;N.removeEventListener("dispose",K),Tt(N)}function Tt(E){Ht(E),et.remove(E)}function Ht(E){const N=et.get(E).programs;N!==void 0&&(N.forEach(function(k){G.releaseProgram(k)}),E.isShaderMaterial&&G.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,k,H,F,rt){N===null&&(N=Ut);const gt=F.isMesh&&F.matrixWorld.determinant()<0,bt=nf(E,N,k,H,F);j.setMaterial(H,gt);let yt=k.index,It=1;if(H.wireframe===!0){if(yt=M.getWireframeAttribute(k),yt===void 0)return;It=2}const Ft=k.drawRange,Pt=k.attributes.position;let jt=Ft.start*It,le=(Ft.start+Ft.count)*It;rt!==null&&(jt=Math.max(jt,rt.start*It),le=Math.min(le,(rt.start+rt.count)*It)),yt!==null?(jt=Math.max(jt,0),le=Math.min(le,yt.count)):Pt!=null&&(jt=Math.max(jt,0),le=Math.min(le,Pt.count));const Ee=le-jt;if(Ee<0||Ee===1/0)return;mt.setup(F,H,bt,k,yt);let de,ce=xt;if(yt!==null&&(de=C.get(yt),ce=Nt,ce.setIndex(de)),F.isMesh)H.wireframe===!0?(j.setLineWidth(H.wireframeLinewidth*Bt()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(F.isLine){let Dt=H.linewidth;Dt===void 0&&(Dt=1),j.setLineWidth(Dt*Bt()),F.isLineSegments?ce.setMode(D.LINES):F.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else F.isPoints?ce.setMode(D.POINTS):F.isSprite&&ce.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if($.get("WEBGL_multi_draw"))ce.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Dt=F._multiDrawStarts,ye=F._multiDrawCounts,ee=F._multiDrawCount,ln=yt?C.get(yt).bytesPerElement:1,os=et.get(H).currentProgram.getUniforms();for(let cn=0;cn<ee;cn++)os.setValue(D,"_gl_DrawID",cn),ce.render(Dt[cn]/ln,ye[cn])}else if(F.isInstancedMesh)ce.renderInstances(jt,Ee,F.count);else if(k.isInstancedBufferGeometry){const Dt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ye=Math.min(k.instanceCount,Dt);ce.renderInstances(jt,Ee,ye)}else ce.render(jt,Ee)};function he(E,N,k){E.transparent===!0&&E.side===on&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,Sr(E,N,k),E.side=Ti,E.needsUpdate=!0,Sr(E,N,k),E.side=on):Sr(E,N,k)}this.compile=function(E,N,k=null){k===null&&(k=E),p=Rt.get(k),p.init(N),_.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==k&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const H=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const rt=F.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){const bt=rt[gt];he(bt,k,F),H.add(bt)}else he(rt,k,F),H.add(rt)}),p=_.pop(),H},this.compileAsync=function(E,N,k=null){const H=this.compile(E,N,k);return new Promise(F=>{function rt(){if(H.forEach(function(gt){et.get(gt).currentProgram.isReady()&&H.delete(gt)}),H.size===0){F(E);return}setTimeout(rt,10)}$.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let re=null;function $n(E){re&&re(E)}function Fn(){Li.stop()}function rc(){Li.start()}const Li=new Xu;Li.setAnimationLoop($n),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(E){re=E,ot.setAnimationLoop(E),E===null?Li.stop():Li.start()},ot.addEventListener("sessionstart",Fn),ot.addEventListener("sessionend",rc),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,N,L),p=Rt.get(E,_.length),p.init(N),_.push(p),lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),te.setFromProjectionMatrix(lt,Vn,N.reversedDepth),dt=this.localClippingEnabled,Y=at.init(this.clippingPlanes,dt),m=X.get(E,S.length),m.init(),S.push(m),ot.enabled===!0&&ot.isPresenting===!0){const rt=x.xr.getDepthSensingMesh();rt!==null&&No(rt,N,-1/0,x.sortObjects)}No(E,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ft,vt),_e=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,_e&&Et.addToRenderList(m,E),this.info.render.frame++,Y===!0&&at.beginShadows();const k=p.state.shadowsArray;wt.render(k,E,N),Y===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const rt=N.cameras;if(F.length>0)for(let gt=0,bt=rt.length;gt<bt;gt++){const yt=rt[gt];ac(H,F,E,yt)}_e&&Et.render(E);for(let gt=0,bt=rt.length;gt<bt;gt++){const yt=rt[gt];oc(m,E,yt,yt.viewport)}}else F.length>0&&ac(H,F,E,N),_e&&Et.render(E),oc(m,E,N);L!==null&&R===0&&(ht.updateMultisampleRenderTarget(L),ht.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(x,E,N),mt.resetDefaultState(),w=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],Y===!0&&at.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function No(E,N,k,H){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||te.intersectsSprite(E)){H&&At.setFromMatrixPosition(E.matrixWorld).applyMatrix4(lt);const gt=O.update(E),bt=E.material;bt.visible&&m.push(E,gt,bt,k,At.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||te.intersectsObject(E))){const gt=O.update(E),bt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),At.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),At.copy(gt.boundingSphere.center)),At.applyMatrix4(E.matrixWorld).applyMatrix4(lt)),Array.isArray(bt)){const yt=gt.groups;for(let It=0,Ft=yt.length;It<Ft;It++){const Pt=yt[It],jt=bt[Pt.materialIndex];jt&&jt.visible&&m.push(E,gt,jt,k,At.z,Pt)}}else bt.visible&&m.push(E,gt,bt,k,At.z,null)}}const rt=E.children;for(let gt=0,bt=rt.length;gt<bt;gt++)No(rt[gt],N,k,H)}function oc(E,N,k,H){const F=E.opaque,rt=E.transmissive,gt=E.transparent;p.setupLightsView(k),Y===!0&&at.setGlobalState(x.clippingPlanes,k),H&&j.viewport(P.copy(H)),F.length>0&&Mr(F,N,k),rt.length>0&&Mr(rt,N,k),gt.length>0&&Mr(gt,N,k),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function ac(E,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new An(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Wn:qn,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const rt=p.state.transmissionRenderTarget[H.id],gt=H.viewport||P;rt.setSize(gt.z*x.transmissionResolutionScale,gt.w*x.transmissionResolutionScale);const bt=x.getRenderTarget(),yt=x.getActiveCubeFace(),It=x.getActiveMipmapLevel();x.setRenderTarget(rt),x.getClearColor(B),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),_e&&Et.render(k);const Ft=x.toneMapping;x.toneMapping=bi;const Pt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Y===!0&&at.setGlobalState(x.clippingPlanes,H),Mr(E,k,H),ht.updateMultisampleRenderTarget(rt),ht.updateRenderTargetMipmap(rt),$.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let le=0,Ee=N.length;le<Ee;le++){const de=N[le],ce=de.object,Dt=de.geometry,ye=de.material,ee=de.group;if(ye.side===on&&ce.layers.test(H.layers)){const ln=ye.side;ye.side=tn,ye.needsUpdate=!0,lc(ce,k,H,Dt,ye,ee),ye.side=ln,ye.needsUpdate=!0,jt=!0}}jt===!0&&(ht.updateMultisampleRenderTarget(rt),ht.updateRenderTargetMipmap(rt))}x.setRenderTarget(bt,yt,It),x.setClearColor(B,q),Pt!==void 0&&(H.viewport=Pt),x.toneMapping=Ft}function Mr(E,N,k){const H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,rt=E.length;F<rt;F++){const gt=E[F],bt=gt.object,yt=gt.geometry,It=gt.group;let Ft=gt.material;Ft.allowOverride===!0&&H!==null&&(Ft=H),bt.layers.test(k.layers)&&lc(bt,N,k,yt,Ft,It)}}function lc(E,N,k,H,F,rt){E.onBeforeRender(x,N,k,H,F,rt),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(x,N,k,H,E,rt),F.transparent===!0&&F.side===on&&F.forceSinglePass===!1?(F.side=tn,F.needsUpdate=!0,x.renderBufferDirect(k,N,H,F,E,rt),F.side=Ti,F.needsUpdate=!0,x.renderBufferDirect(k,N,H,F,E,rt),F.side=on):x.renderBufferDirect(k,N,H,F,E,rt),E.onAfterRender(x,N,k,H,F,rt)}function Sr(E,N,k){N.isScene!==!0&&(N=Ut);const H=et.get(E),F=p.state.lights,rt=p.state.shadowsArray,gt=F.state.version,bt=G.getParameters(E,F.state,rt,N,k),yt=G.getProgramCacheKey(bt);let It=H.programs;H.environment=E.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(E.isMeshStandardMaterial?Ot:kt).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",K),It=new Map,H.programs=It);let Ft=It.get(yt);if(Ft!==void 0){if(H.currentProgram===Ft&&H.lightsStateVersion===gt)return hc(E,bt),Ft}else bt.uniforms=G.getUniforms(E),E.onBeforeCompile(bt,x),Ft=G.acquireProgram(bt,yt),It.set(yt,Ft),H.uniforms=bt.uniforms;const Pt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=at.uniform),hc(E,bt),H.needsLights=rf(E),H.lightsStateVersion=gt,H.needsLights&&(Pt.ambientLightColor.value=F.state.ambient,Pt.lightProbe.value=F.state.probe,Pt.directionalLights.value=F.state.directional,Pt.directionalLightShadows.value=F.state.directionalShadow,Pt.spotLights.value=F.state.spot,Pt.spotLightShadows.value=F.state.spotShadow,Pt.rectAreaLights.value=F.state.rectArea,Pt.ltc_1.value=F.state.rectAreaLTC1,Pt.ltc_2.value=F.state.rectAreaLTC2,Pt.pointLights.value=F.state.point,Pt.pointLightShadows.value=F.state.pointShadow,Pt.hemisphereLights.value=F.state.hemi,Pt.directionalShadowMap.value=F.state.directionalShadowMap,Pt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pt.spotShadowMap.value=F.state.spotShadowMap,Pt.spotLightMatrix.value=F.state.spotLightMatrix,Pt.spotLightMap.value=F.state.spotLightMap,Pt.pointShadowMap.value=F.state.pointShadowMap,Pt.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ft,H.uniformsList=null,Ft}function cc(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=po.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function hc(E,N){const k=et.get(E);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function nf(E,N,k,H,F){N.isScene!==!0&&(N=Ut),ht.resetTextureUnits();const rt=N.fog,gt=H.isMeshStandardMaterial?N.environment:null,bt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Is,yt=(H.isMeshStandardMaterial?Ot:kt).get(H.envMap||gt),It=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ft=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!k.morphAttributes.position,jt=!!k.morphAttributes.normal,le=!!k.morphAttributes.color;let Ee=bi;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ee=x.toneMapping);const de=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ce=de!==void 0?de.length:0,Dt=et.get(H),ye=p.state.lights;if(Y===!0&&(dt===!0||E!==y)){const Ke=E===y&&H.id===w;at.setState(H,E,Ke)}let ee=!1;H.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==ye.state.version||Dt.outputColorSpace!==bt||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==yt||H.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==at.numPlanes||Dt.numIntersection!==at.numIntersection)||Dt.vertexAlphas!==It||Dt.vertexTangents!==Ft||Dt.morphTargets!==Pt||Dt.morphNormals!==jt||Dt.morphColors!==le||Dt.toneMapping!==Ee||Dt.morphTargetsCount!==ce)&&(ee=!0):(ee=!0,Dt.__version=H.version);let ln=Dt.currentProgram;ee===!0&&(ln=Sr(H,N,F));let os=!1,cn=!1,Vs=!1;const Me=ln.getUniforms(),Sn=Dt.uniforms;if(j.useProgram(ln.program)&&(os=!0,cn=!0,Vs=!0),H.id!==w&&(w=H.id,cn=!0),os||y!==E){j.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Me.setValue(D,"projectionMatrix",E.projectionMatrix),Me.setValue(D,"viewMatrix",E.matrixWorldInverse);const en=Me.map.cameraPosition;en!==void 0&&en.setValue(D,Lt.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Me.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,cn=!0,Vs=!0)}if(F.isSkinnedMesh){Me.setOptional(D,F,"bindMatrix"),Me.setOptional(D,F,"bindMatrixInverse");const Ke=F.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Me.setValue(D,"boneTexture",Ke.boneTexture,ht))}F.isBatchedMesh&&(Me.setOptional(D,F,"batchingTexture"),Me.setValue(D,"batchingTexture",F._matricesTexture,ht),Me.setOptional(D,F,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",F._indirectTexture,ht),Me.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",F._colorsTexture,ht));const bn=k.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&nt.update(F,k,ln),(cn||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,Me.setValue(D,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Sn.envMap.value=yt,Sn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),cn&&(Me.setValue(D,"toneMappingExposure",x.toneMappingExposure),Dt.needsLights&&sf(Sn,Vs),rt&&H.fog===!0&&J.refreshFogUniforms(Sn,rt),J.refreshMaterialUniforms(Sn,H,W,Q,p.state.transmissionRenderTarget[E.id]),po.upload(D,cc(Dt),Sn,ht)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(po.upload(D,cc(Dt),Sn,ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Me.setValue(D,"center",F.center),Me.setValue(D,"modelViewMatrix",F.modelViewMatrix),Me.setValue(D,"normalMatrix",F.normalMatrix),Me.setValue(D,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ke=H.uniformsGroups;for(let en=0,Fo=Ke.length;en<Fo;en++){const Di=Ke[en];Wt.update(Di,ln),Wt.bind(Di,ln)}}return ln}function sf(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function rf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,N,k){const H=et.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),et.get(E.texture).__webglTexture=N,et.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const k=et.get(E);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const of=D.createFramebuffer();this.setRenderTarget=function(E,N=0,k=0){L=E,b=N,R=k;let H=!0,F=null,rt=!1,gt=!1;if(E){const yt=et.get(E);if(yt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(yt.__webglFramebuffer===void 0)ht.setupRenderTarget(E);else if(yt.__hasExternalTextures)ht.rebindTextures(E,et.get(E.texture).__webglTexture,et.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pt=E.depthTexture;if(yt.__boundDepthTexture!==Pt){if(Pt!==null&&et.has(Pt)&&(E.width!==Pt.image.width||E.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(E)}}const It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(gt=!0);const Ft=et.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[N])?F=Ft[N][k]:F=Ft[N],rt=!0):E.samples>0&&ht.useMultisampledRTT(E)===!1?F=et.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?F=Ft[k]:F=Ft,P.copy(E.viewport),U.copy(E.scissor),z=E.scissorTest}else P.copy(St).multiplyScalar(W).floor(),U.copy(zt).multiplyScalar(W).floor(),z=Qt;if(k!==0&&(F=of),j.bindFramebuffer(D.FRAMEBUFFER,F)&&H&&j.drawBuffers(E,F),j.viewport(P),j.scissor(U),j.setScissorTest(z),rt){const yt=et.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,yt.__webglTexture,k)}else if(gt){const yt=N;for(let It=0;It<E.textures.length;It++){const Ft=et.get(E.textures[It]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+It,Ft.__webglTexture,k,yt)}}else if(E!==null&&k!==0){const yt=et.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yt.__webglTexture,k)}w=-1},this.readRenderTargetPixels=function(E,N,k,H,F,rt,gt,bt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){j.bindFramebuffer(D.FRAMEBUFFER,yt);try{const It=E.textures[bt],Ft=It.format,Pt=It.type;if(!tt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-H&&k>=0&&k<=E.height-F&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+bt),D.readPixels(N,k,H,F,Ct.convert(Ft),Ct.convert(Pt),rt))}finally{const It=L!==null?et.get(L).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,N,k,H,F,rt,gt,bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt)if(N>=0&&N<=E.width-H&&k>=0&&k<=E.height-F){j.bindFramebuffer(D.FRAMEBUFFER,yt);const It=E.textures[bt],Ft=It.format,Pt=It.type;if(!tt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const jt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,jt),D.bufferData(D.PIXEL_PACK_BUFFER,rt.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+bt),D.readPixels(N,k,H,F,Ct.convert(Ft),Ct.convert(Pt),0);const le=L!==null?et.get(L).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,le);const Ee=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xf(D,Ee,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,jt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,rt),D.deleteBuffer(jt),D.deleteSync(Ee),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,k=0){const H=Math.pow(2,-k),F=Math.floor(E.image.width*H),rt=Math.floor(E.image.height*H),gt=N!==null?N.x:0,bt=N!==null?N.y:0;ht.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,gt,bt,F,rt),j.unbindTexture()};const af=D.createFramebuffer(),lf=D.createFramebuffer();this.copyTextureToTexture=function(E,N,k=null,H=null,F=0,rt=null){rt===null&&(F!==0?(Ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=F,F=0):rt=0);let gt,bt,yt,It,Ft,Pt,jt,le,Ee;const de=E.isCompressedTexture?E.mipmaps[rt]:E.image;if(k!==null)gt=k.max.x-k.min.x,bt=k.max.y-k.min.y,yt=k.isBox3?k.max.z-k.min.z:1,It=k.min.x,Ft=k.min.y,Pt=k.isBox3?k.min.z:0;else{const bn=Math.pow(2,-F);gt=Math.floor(de.width*bn),bt=Math.floor(de.height*bn),E.isDataArrayTexture?yt=de.depth:E.isData3DTexture?yt=Math.floor(de.depth*bn):yt=1,It=0,Ft=0,Pt=0}H!==null?(jt=H.x,le=H.y,Ee=H.z):(jt=0,le=0,Ee=0);const ce=Ct.convert(N.format),Dt=Ct.convert(N.type);let ye;N.isData3DTexture?(ht.setTexture3D(N,0),ye=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ht.setTexture2DArray(N,0),ye=D.TEXTURE_2D_ARRAY):(ht.setTexture2D(N,0),ye=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const ee=D.getParameter(D.UNPACK_ROW_LENGTH),ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),os=D.getParameter(D.UNPACK_SKIP_PIXELS),cn=D.getParameter(D.UNPACK_SKIP_ROWS),Vs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,It),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ft),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pt);const Me=E.isDataArrayTexture||E.isData3DTexture,Sn=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const bn=et.get(E),Ke=et.get(N),en=et.get(bn.__renderTarget),Fo=et.get(Ke.__renderTarget);j.bindFramebuffer(D.READ_FRAMEBUFFER,en.__webglFramebuffer),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let Di=0;Di<yt;Di++)Me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,et.get(E).__webglTexture,F,Pt+Di),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,et.get(N).__webglTexture,rt,Ee+Di)),D.blitFramebuffer(It,Ft,gt,bt,jt,le,gt,bt,D.DEPTH_BUFFER_BIT,D.NEAREST);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||et.has(E)){const bn=et.get(E),Ke=et.get(N);j.bindFramebuffer(D.READ_FRAMEBUFFER,af),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,lf);for(let en=0;en<yt;en++)Me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bn.__webglTexture,F,Pt+en):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bn.__webglTexture,F),Sn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ke.__webglTexture,rt,Ee+en):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ke.__webglTexture,rt),F!==0?D.blitFramebuffer(It,Ft,gt,bt,jt,le,gt,bt,D.COLOR_BUFFER_BIT,D.NEAREST):Sn?D.copyTexSubImage3D(ye,rt,jt,le,Ee+en,It,Ft,gt,bt):D.copyTexSubImage2D(ye,rt,jt,le,It,Ft,gt,bt);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Sn?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(ye,rt,jt,le,Ee,gt,bt,yt,ce,Dt,de.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(ye,rt,jt,le,Ee,gt,bt,yt,ce,de.data):D.texSubImage3D(ye,rt,jt,le,Ee,gt,bt,yt,ce,Dt,de):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,rt,jt,le,gt,bt,ce,Dt,de.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,rt,jt,le,de.width,de.height,ce,de.data):D.texSubImage2D(D.TEXTURE_2D,rt,jt,le,gt,bt,ce,Dt,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,ee),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,os),D.pixelStorei(D.UNPACK_SKIP_ROWS,cn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vs),rt===0&&N.generateMipmaps&&D.generateMipmap(ye),j.unbindTexture()},this.copyTextureToTexture3D=function(E,N,k=null,H=null,F=0){return Ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,k,H,F)},this.initRenderTarget=function(E){et.get(E).__webglFramebuffer===void 0&&ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ht.setTextureCube(E,0):E.isData3DTexture?ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ht.setTexture2DArray(E,0):ht.setTexture2D(E,0),j.unbindTexture()},this.resetState=function(){b=0,R=0,L=null,j.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const mo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Hs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Kv=new Zl(-1,1,1,-1,0,1);class Zv extends xe{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}}const Jv=new Zv;class Ql{constructor(t){this._mesh=new Yt(Jv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Kv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Qv extends Hs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ur.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ql(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ah extends Hs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class tx extends Hs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ex{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qv(mo),this.copyPass.material.blending=ri,this.clock=new fp}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ah!==void 0&&(o instanceof Ah?n=!0:o instanceof tx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class nx extends Hs{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _t}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const ix={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Fs extends Hs{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new _t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new An(r,o,{type:Wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new An(r,o,{type:Wn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new An(r,o,{type:Wn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=ix;this.highPassUniforms=ur.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ur.clone(mo.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader,blending:Ji,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _t,this._oldClearAlpha=1,this._basic=new Ai,this._fsQuad=new Ql(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new De({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Fs.BlurDirectionX=new st(1,0);Fs.BlurDirectionY=new st(0,1);const Qr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class sx extends Hs{constructor(){super(),this.uniforms=ur.clone(Qr.uniforms),this.material=new ip({name:Qr.name,uniforms:this.uniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader}),this._fsQuad=new Ql(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===su?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ou?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===au&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const oe=Math.PI/180,Zu=180/Math.PI,ie=(s,t,e)=>Math.min(e,Math.max(t,s)),Kt=s=>ie(s,0,1),ue=(s,t,e)=>s+(t-s)*Kt(e),rx=(s,t,e)=>Kt((e-s)/(t-s)),ni=(s,t,e)=>{const n=rx(s,t,e);return n*n*(3-2*n)},rr=(s,t,e)=>Math.abs(t-s)<=e?t:s+Math.sign(t-s)*e,mr=s=>((s+180)%360+360)%360-180,pn=(s,t)=>1-Math.exp(-s*t);function gr(s){let t=s>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Rh=s=>{const t=Math.sin(s*127.1)*43758.5453;return(t-Math.floor(t))*2-1};function to(s){const t=Math.floor(s),e=s-t,n=e*e*(3-2*e);return Rh(t)*(1-n)+Rh(t+1)*n}const ge=110,fe=90,ke=20,rn=24,gn=24,vn=18,Sa=4.5,Zi=.18,Ju=-2.2,Le=ke*ge/2,He=rn*fe/2,Qe=34,ba={i:10,j:12},eo={i0:5,i1:7,j0:14,j1:17},gi={i:10,j:13},Ri=s=>s*ge-Le,Ci=s=>s*fe-He,Os=(s,t)=>({x:Ri(s)+ge/2,z:Ci(t)+fe/2}),Ln={glass:0,stone:1,brick:2,ribs:3};class ox{constructor(t=77){this.buildings=[],this.roofs=[],this.trees=[],this.cells=Array.from({length:ke*rn},()=>[]),this.anywhere=[];const e=gr(t);for(let n=0;n<rn;n++)for(let i=0;i<ke;i++)this.block(i,n,e);this.spire(),this.bridge()}isPark(t,e){return t>=eo.i0&&t<=eo.i1&&e>=eo.j0&&e<=eo.j1}solid(t,e,n){(e===void 0?this.anywhere:this.cells[n*ke+e]).push(t)}tower(t,e,n,i,r,o,a,l,c,h,u){this.buildings.push({x:n,z:i,w:r,d:o,y0:a,y1:l,style:c,seed:h,tone:u}),this.solid({x0:n-r/2,x1:n+r/2,z0:i-o/2,z1:i+o/2,y0:a,y1:l},t,e)}block(t,e,n){const i=Os(t,e),r=ge-gn-Sa*2,o=fe-vn-Sa*2;if(this.isPark(t,e)){for(let f=0;f<34;f++){const d=i.x+(n()-.5)*100,g=i.z+(n()-.5)*80;Math.abs(d-i.x)<42&&Math.abs(g-i.z)<34&&this.trees.push({x:d,z:g,s:.9+n()*1.1})}return}for(let f=-3;f<=3;f++)for(const d of[-1,1])n()<.6&&this.trees.push({x:i.x+f*12.5,z:i.z+d*(o/2+Sa-1),s:.55+n()*.3});if(t===ba.i&&e===ba.j||t===gi.i&&e===gi.j)return;const a=Math.hypot(i.x-40,i.z-20)/430,l=Math.hypot(i.x-640,i.z+560)/260,c=Math.exp(-a*a)+.6*Math.exp(-l*l),h=c>.65?n()<.55?1:2:n()<.5?2:3,u=c>.65&&n()<.4?1:2;for(let f=0;f<h;f++)for(let d=0;d<u;d++){if(n()<.05)continue;const g=r/h,v=o/u,m=g-1.5-n()*5,p=v-1.5-n()*5,S=i.x-r/2+g*(f+.5),_=i.z-o/2+v*(d+.5);let x=14+n()*22+c*(45+190*n()*n()+30*n());x=Math.round(x/3.6)*3.6+1.2;const T=n(),b=n(),R=n(),L=x>95?T<.55?Ln.glass:T<.82?Ln.ribs:Ln.stone:x>45?T<.3?Ln.glass:T<.6?Ln.stone:T<.8?Ln.ribs:Ln.brick:T<.55?Ln.brick:Ln.stone;this.raise(t,e,S,_,m,p,x,L,b,R,n)}}raise(t,e,n,i,r,o,a,l,c,h,u){const f=a>130?3:a>60&&u()<.7?2:1;let d=Zi,g=r,v=o;for(let p=0;p<f;p++){const S=p===f-1?a:Math.round(a*(f===3?[.35,.72][p]:.6)/3.6)*3.6+1.2;this.tower(t,e,n,i,g,v,d,S,l,c,h),d=S,p<f-1&&(g*=.8+u()*.08,v*=.8+u()*.08)}const m=()=>[n+(u()-.5)*g*.6,i+(u()-.5)*v*.6];for(let p=0;p<2+u()*3;p++){const[S,_]=m();this.roofs.push({x:S,z:_,y:a,w:2+u()*3,d:2+u()*3,h:1.2+u()*1.8,kind:"box"})}if(l===Ln.brick&&u()<.5){const[p,S]=m();this.roofs.push({x:p,z:S,y:a,w:3.4,d:3.4,h:5.5,kind:"tank"})}a>110&&u()<.6&&this.roofs.push({x:n,z:i,y:a,w:.5,d:.5,h:18+u()*26,kind:"mast"})}spire(){const{i:t,j:e}=ba,n=Os(t,e);let i=Zi;for(const[r,o]of[[62,22],[44,118],[37,212],[29,296],[20,352],[10,380]])this.tower(t,e,n.x,n.z,r,r,i,o,Ln.ribs,.42,2),i=o;this.roofs.push({x:n.x,z:n.z,y:380,w:1.4,d:1.4,h:60,kind:"mast"}),this.crown={x:n.x,y:330,z:n.z}}bridge(){const t=Ci(12),e=Le+Qe-8,n=e+900;this.bridgeAt={z:t,x0:e,x1:n,deck:14,towers:[e+220,e+680],top:92},this.solid({x0:e,x1:n,z0:t-11,z1:t+11,y0:12,y1:14});for(const i of this.bridgeAt.towers)for(const r of[-1,1])this.solid({x0:i-3,x1:i+3,z0:t+r*13-2,z1:t+r*13+2,y0:-8,y1:92});for(const i of this.bridgeAt.towers)this.solid({x0:i-2.5,x1:i+2.5,z0:t-13,z1:t+13,y0:80,y1:86})}onLand(t,e){return Math.abs(t)<Le+Qe&&Math.abs(e)<He+Qe}onKerb(t,e){if(Math.abs(t)>Le||Math.abs(e)>He)return!1;const n=((t+Le)%ge+ge)%ge,i=((e+He)%fe+fe)%fe;return n>gn/2&&n<ge-gn/2&&i>vn/2&&i<fe-vn/2}groundHeight(t,e){return this.onLand(t,e)?this.onKerb(t,e)?Zi:0:Ju}*near(t,e,n){const i=ie(Math.floor((t-n+Le)/ge),0,ke-1),r=ie(Math.floor((t+n+Le)/ge),0,ke-1),o=ie(Math.floor((e-n+He)/fe),0,rn-1),a=ie(Math.floor((e+n+He)/fe),0,rn-1);for(let l=o;l<=a;l++)for(let c=i;c<=r;c++)yield*this.cells[l*ke+c];t>Le-n&&(yield*this.anywhere)}surfaceBelow(t,e,n){let i=this.groundHeight(t,n);for(const r of this.near(t,n,0))r.y1<=e+.05&&r.y1>i&&t>r.x0&&t<r.x1&&n>r.z0&&n<r.z1&&(i=r.y1);return i}obstacle(t,e,n,i,r){r.depth=0;for(const o of this.near(t,n,i)){if(e-i>o.y1||e+i<o.y0||t+i<o.x0||t-i>o.x1||n+i<o.z0||n-i>o.z1)continue;const a=ie(t,o.x0,o.x1),l=ie(e,o.y0,o.y1),c=ie(n,o.z0,o.z1),h=t-a,u=e-l,f=n-c,d=h*h+u*u+f*f;if(d>1e-9){const m=Math.sqrt(d);i-m>r.depth&&(r.depth=i-m,r.nx=h/m,r.ny=u/m,r.nz=f/m);continue}const g=[[t-o.x0,-1,0,0],[o.x1-t,1,0,0],[n-o.z0,0,0,-1],[o.z1-n,0,0,1],[o.y1-e,0,1,0]];let v=g[0];for(const m of g)m[0]<v[0]&&(v=m);v[0]+i>r.depth&&(r.depth=v[0]+i,r.nx=v[1],r.ny=v[2],r.nz=v[3])}return r.depth>0}blocked(t,e,n,i){for(const r of this.near(t,n,i))if(t+i>r.x0&&t-i<r.x1&&e+i>r.y0&&e-i<r.y1&&n+i>r.z0&&n-i<r.z1)return!0;return!1}raycast(t,e,n,i,r,o,a,l){let c=a,h=null;if(r<-1e-6){const d=(0-e)/r;d>0&&d<c&&(c=d,h=[0,1,0])}const u=new Set,f=40;for(let d=0;d<c+f;d+=f){const g=t+i*d,v=n+o*d,m=Math.floor((g+Le)/ge),p=Math.floor((v+He)/fe);for(let S=m-1;S<=m+1;S++)for(let _=p-1;_<=p+1;_++){if(S<0||_<0||S>=ke||_>=rn)continue;const x=_*ke+S;if(!u.has(x)){u.add(x);for(const T of this.cells[x])[c,h]=Ch(T,t,e,n,i,r,o,c,h)}}}for(const d of this.anywhere)[c,h]=Ch(d,t,e,n,i,r,o,c,h);return l&&(l.solid=h!==null,h&&l.normal.set(h[0],h[1],h[2])),c}crossing(t,e){const n=ie(Math.round((t+Le)/ge),1,ke-1),i=ie(Math.round((e+He)/fe),1,rn-1);return{x:Ri(n),z:Ci(i)}}}function Ch(s,t,e,n,i,r,o,a,l){let c=0,h=a,u=-1;const f=[t,e,n],d=[i,r,o],g=[s.x0,s.y0,s.z0],v=[s.x1,s.y1,s.z1];for(let p=0;p<3;p++){if(Math.abs(d[p])<1e-9){if(f[p]<g[p]||f[p]>v[p])return[a,l];continue}let S=(g[p]-f[p])/d[p],_=(v[p]-f[p])/d[p];if(S>_&&([S,_]=[_,S]),S>c&&(c=S,u=p),_<h&&(h=_),c>h)return[a,l]}if(u<0||c>=a)return[a,l];const m=[0,0,0];return m[u]=-Math.sign(d[u]),[c,m]}function Gn(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new xe;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Ph(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const g=Ph(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ph(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new we(o,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function yi(s,{head:t="",vertexHead:e="",vertex:n="",body:i="",uniforms:r={}}){return s.onBeforeCompile=o=>{Object.assign(o.uniforms,r),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${e}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${n}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${Uo}
${t}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${i}`)},s.customProgramCacheKey=()=>t+e+n+i,s}const Uo=`
float hash1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash1(i), hash1(i+vec2(1,0)), f.x), mix(hash1(i+vec2(0,1)), hash1(i+vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float a = 0.; float s = .5; for(int i=0;i<4;i++){ a += s*noise2(p); p = p*2.03 + 17.1; s *= .5; } return a; }
`,ax=new Gt,lx=new je,cx=new A,hx=new A,ux=new _t,Ss=(s,t,e,n,i,r,o,a,l=lx)=>s.setMatrixAt(t,ax.compose(cx.set(e,n,i),l,hx.set(r,o,a))),We=(s,t)=>{const e=new _t(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new we(i,3)),s},bl={value:0};class fx{constructor(t,e){this.scene=t,this.plan=e,this.buildings(),this.ground(),this.roofs(),this.trees(),this.lamps(),this.bridge(),this.landmarks(),this.billboards(),this.hills()}buildings(){const t=this.plan.buildings,e=new Ye(1,1,1),n=t.length,i=new Float32Array(n*4),r=new Float32Array(n*3),o=yi(new Ae({color:16777215,roughness:.85}),{vertexHead:"attribute vec4 aLook; attribute vec3 aSize; flat varying vec4 vLook; varying vec3 vAt; flat varying vec3 vFace; flat varying vec3 vSize;",vertex:"vLook = aLook; vSize = aSize; vAt = (position + vec3(0., .5, 0.)) * aSize; vFace = normal;",head:`flat varying vec4 vLook; varying vec3 vAt; flat varying vec3 vFace; flat varying vec3 vSize;
        float pane(float x, float w, float aa){ return smoothstep(.5 - w*.5 - aa, .5 - w*.5 + aa, x) * (1. - smoothstep(.5 + w*.5 - aa, .5 + w*.5 + aa, x)); }`,body:`
        float style = vLook.x, seed = vLook.y, tone = vLook.z; float y = vAt.y + vLook.w;
        vec3 wall; vec3 glass = vec3(.16,.22,.26); float bay = 3.2, wide = .52, tall = .56;
        if (style < .5) { wall = mix(vec3(.20,.23,.26), vec3(.42,.42,.40), step(.6, tone)); glass = mix(vec3(.20,.30,.36), mix(vec3(.16,.32,.32), vec3(.36,.30,.22), step(.66, tone)), step(.33, tone)); bay = 1.8; wide = .93; tall = .86; }
        else if (style < 1.5) { wall = mix(vec3(.62,.57,.49), mix(vec3(.72,.68,.62), vec3(.56,.44,.34), step(.7, tone)), step(.35, tone)); bay = 3.4; wide = .46; tall = .58; }
        else if (style < 2.5) { wall = mix(vec3(.36,.15,.10), mix(vec3(.45,.26,.17), vec3(.62,.52,.40), step(.75, tone)), step(.4, tone)); bay = 3.; wide = .40; tall = .54; }
        else { wall = mix(vec3(.60,.55,.46), vec3(.34,.33,.33), step(.5, tone)); bay = 2.4; wide = .52; tall = .90; }
        if (tone > 1.5) { wall = vec3(.70,.64,.53); glass = vec3(.10,.26,.27); }
        if (abs(vFace.y) > .5) {
          float g = fbm2(vAt.xz * .6); diffuseColor.rgb = mix(vec3(.30,.29,.28), vec3(.44,.42,.39), g) * (.8 + .25 * noise2(vAt.xz * 7.));
          vec2 e = vSize.xz * .5 - abs(vAt.xz); float rim = 1. - smoothstep(.45, .55, min(e.x, e.y)); diffuseColor.rgb = mix(diffuseColor.rgb, wall * .9, rim); roughnessFactor = .95;
        } else {
          float along = abs(vFace.x) > .5 ? vAt.z : vAt.x, width = abs(vFace.x) > .5 ? vSize.z : vSize.x;
          float count = max(1., floor(width / bay)); float u = (along / width + .5) * count, v = (y - .2) / 3.6;
          vec2 cell = floor(vec2(u, v)), f = fract(vec2(u, v)); float side = vFace.x * 3. + vFace.z * 7.;
          float au = min(fwidth(u), 1.), av = min(fwidth(v), 1.); float far = smoothstep(.35, .95, max(au, av));
          float shop = step(y, 3.8) * step(vLook.w, 1.);
          if (shop > .5) { wide = .86; tall = .72; }
          float win = pane(f.x, wide, au * .7 + .012) * pane(f.y, tall, av * .7 + .012); win = mix(win, wide * tall * .9, far);
          float top = vSize.y + vLook.w - y; win *= smoothstep(1.0, 1.15, top);
          float r = hash1(cell + seed * 91. + side), r2 = hash1(cell * 1.7 + seed * 37. + side);
          // Walls: weather, courses, and a shadow line under each sill.
          float dirt = fbm2(vec2(along * .13, y * .05) + seed * 50.); vec3 c = wall * (.78 + .4 * dirt);
          if (style > 1.5 && style < 2.5) { float cw = fwidth(y * 13.); vec2 b = vec2(along * 4. + .5 * mod(floor(y * 13.), 2.), y * 13.); c *= mix(.86 + .28 * hash1(floor(b)), 1., smoothstep(.3, 1., cw)); }
          if (style > .5) c *= 1. - .35 * (1. - far) * pane(f.y, 1., .01) * smoothstep(.06, .0, abs(f.y - .02));
          c *= smoothstep(-6., 9., y) * .35 + .65;
          // Each window: glass, blinds, some lights already on.
          float blind = step(.55, r2) * step(1. - f.y, .22 + .5 * r) * (1. - far) * (1. - shop);
          vec3 gl = glass * (.65 + .7 * r); gl = mix(gl, vec3(.5,.47,.4), blind * .65);
          diffuseColor.rgb = mix(c, gl, win);
          float shine = win * (1. - blind * .8);
          roughnessFactor = mix(.86, .09 + .05 * r, shine); metalnessFactor = mix(0., style < .5 || tone > 1.5 ? .82 : .5, shine);
          float edge = (1. - far) * win * smoothstep(.5 + tall * .5 - .13, .5 + tall * .5, f.y); if (style > .5) diffuseColor.rgb *= 1. - .6 * edge;
          float on = step(.90, r2) * (1. - blind); float lit = win * mix(on, .10, far);
          totalEmissiveRadiance += vec3(1.,.66,.32) * lit * (.35 + .5 * r) * (1. - shop);
          if (shop > .5) { vec3 hue = .5 + .5 * cos(6.28 * (hash1(vec2(floor(u / 3.), seed)) + vec3(0.,.33,.67)));
            float shelf = step(fract(y * 1.1), .12) * step(1., y); float goods = step(.45, hash1(vec2(floor(u * 9.), floor(y * 1.1) + seed * 9.))) * step(fract(y * 1.1), .12 + .5 * hash1(vec2(floor(u * 9.), 4.))); vec3 inside = mix(vec3(.10,.085,.07), hue * .5 + .12, goods * (1. - far)) + .08 * shelf; diffuseColor.rgb = mix(diffuseColor.rgb, inside * .5, win); metalnessFactor *= .3; totalEmissiveRadiance += win * inside * vec3(1.,.8,.55) * (.7 + .5 * smoothstep(.8, 2.9, y));
            float awn = step(2.95, y) * step(y, 3.65); vec3 a = mix(hue * .55 + .1, vec3(.7), step(.5, fract(u * 2.)) * step(.5, r2)); diffuseColor.rgb = mix(diffuseColor.rgb, a, awn); roughnessFactor = mix(roughnessFactor, .9, awn); metalnessFactor *= 1. - awn; totalEmissiveRadiance *= 1. - awn; }
          // No two panes sit quite alike.
          normal = normalize(normal + (vec3(r, r2, hash1(cell + 3.)) - .5) * .045 * shine * (1. - far));
        }`}),a=this.mesh=new Bn(e,o,n);t.forEach((l,c)=>{Ss(a,c,l.x,(l.y0+l.y1)/2,l.z,l.w,l.y1-l.y0,l.d),i.set([l.style,l.seed,l.tone,l.y0],c*4),r.set([l.w,l.y1-l.y0,l.d],c*3)}),e.setAttribute("aLook",new Ki(i,4)),e.setAttribute("aSize",new Ki(r,3)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.scene.add(a)}ground(){const t="varying vec3 vW;",e="vW = (modelMatrix * vec4(position, 1.)).xyz;",n=yi(new Ae({color:16777215,roughness:.9}),{vertexHead:t,vertex:e,head:t+"float ln(float x, float w){ float a = fwidth(x); return 1. - smoothstep(w, w + a, abs(x)); }",body:`
        vec2 p = vW.xz; vec2 half_ = vec2(${Le}., ${He}.);
        vec2 q = p + half_; float ax = mod(q.x + ${ge/2}., ${ge}.) - ${ge/2}., sz = mod(q.y + ${fe/2}., ${fe}.) - ${fe/2}.;
        float g = fbm2(p * .35), fine = noise2(p * 9.); vec3 c = vec3(.17,.165,.16) * (.75 + .5 * g) * (.9 + .2 * fine);
        float crack = smoothstep(.015, .0, abs(noise2(p * .7) - .5)) * step(.55, noise2(p * .09)); c *= 1. - .35 * crack;
        bool inside = abs(p.x) < half_.x + 11. && abs(p.y) < half_.y + 9.;
        float onA = step(abs(ax), ${gn/2}.), onS = step(abs(sz), ${vn/2}.);
        if (inside) {
          float cross_ = onA * onS, mark = 0.; vec3 paintc = vec3(.72);
          if (cross_ < .5) {
            float dA = abs(sz) - ${vn/2}., dS = abs(ax) - ${gn/2}.;
            if (onA > .5) { float zebra = step(1., dA) * step(dA, 4.); mark = zebra * step(.5, fract(ax / 1.2)) ; if (dA > 6.) { mark = max(ln(ax - .16, .06), ln(ax + .16, .06)); if (mark > .3) paintc = vec3(.8,.55,.12); mark = max(mark, max(ln(ax - 5., .07), ln(ax + 5., .07)) * step(.55, fract(p.y / 6.))); mark = max(mark, max(ln(ax - 8.6, .05), ln(ax + 8.6, .05))); } else mark = max(mark, step(4.9, dA) * step(dA, 5.4) * step(0., ax * sign(sz))); }
            else if (onS > .5) { float zebra = step(1., dS) * step(dS, 4.); mark = zebra * step(.5, fract(sz / 1.2)); if (dS > 6.) { mark = max(ln(sz - .16, .06), ln(sz + .16, .06)); if (mark > .3) paintc = vec3(.8,.55,.12); mark = max(mark, max(ln(sz - 5.6, .05), ln(sz + 5.6, .05))); } }
          }
          c = mix(c, paintc * (.75 + .3 * fine), mark * (.85 - .4 * smoothstep(.45, .7, g)));
          roughnessFactor = mix(.92, .7, smoothstep(.55, .75, g));
        } else { c = mix(vec3(.30,.28,.24), vec3(.22,.28,.14), smoothstep(.42, .55, g)) * (.8 + .3 * fine); }
        diffuseColor.rgb = c;`}),i=new Yt(new Ye((Le+Qe)*2,8,(He+Qe)*2),n);i.position.y=-4,i.receiveShadow=!0,this.scene.add(i);const r=yi(new Ae({color:16777215,roughness:.92}),{vertexHead:t+"attribute float aKind; flat varying float vKind; varying vec3 vL;",vertex:"vW = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz; vKind = aKind; vL = position;",head:t+"flat varying float vKind; varying vec3 vL;",body:`vec2 p = vW.xz; float a = max(fwidth(p.x), fwidth(p.y)); float fade = 1. - smoothstep(.1, .6, a); vec2 t = fract(p / 1.5);
        float joint = max(step(t.x, .02), step(t.y, .02)) * fade; vec3 c = vec3(.46,.45,.43) * (.82 + .3 * fbm2(p * .4)) * (.94 + .12 * hash1(floor(p / 1.5))) * (1. - .3 * joint);
        if (vKind > .5 && vKind < 1.5) { float edge = max(abs(vL.x) * ${ge-gn}., abs(vL.z) * ${fe-vn}.); float g = fbm2(p * .5); 
          float path = smoothstep(1.7, 1.4, abs(vL.x * ${ge-gn}. + sin(p.y * .09) * 6.)) + smoothstep(1.7, 1.4, abs(vL.z * ${fe-vn}. + sin(p.x * .08) * 6.));
          vec3 grass = mix(vec3(.10,.17,.045), vec3(.19,.25,.07), g) * (.8 + .4 * noise2(p * 6.)); float lawn = step(abs(vL.x), .452) * step(abs(vL.z), .442); c = mix(c, mix(grass, vec3(.50,.42,.31), clamp(path, 0., 1.)), lawn); }
        if (vKind > 1.5) { float r = length(vL.xz * vec2(${ge-gn}., ${fe-vn}.)); float rings = step(.5, fract(r / 4.)); float ray = step(.5, fract(atan(vL.x, vL.z) * 3.8197)); c = mix(vec3(.55,.49,.40), vec3(.30,.27,.24), abs(rings - ray) * step(r, 30.)) * (.85 + .25 * fbm2(p)); c = mix(c, vec3(.05,.3,.29), step(abs(r - 30.6), .5)); }
        diffuseColor.rgb = c;`}),o=new Ye(1,1,1),a=ke*rn,l=new Float32Array(a),c=new Bn(o,r,a);for(let f=0,d=0;f<rn;f++)for(let g=0;g<ke;g++,d++){const v=Os(g,f);Ss(c,d,v.x,Zi-.5,v.z,ge-gn,1,fe-vn),l[d]=this.plan.isPark(g,f)?1:g===gi.i&&f===gi.j?2:0}o.setAttribute("aKind",new Ki(l,1)),c.receiveShadow=!0,c.frustumCulled=!1,this.scene.add(c);const h=yi(new Ae({color:866880,roughness:.16,metalness:.1}),{vertexHead:t,vertex:e,head:t+"uniform float uTime;",uniforms:{uTime:bl},body:`vec2 p = vW.xz; float d = length(cameraPosition - vW); float k = 1. / (1. + d * .004); float t = uTime;
        vec2 a = vec2(noise2(p * .16 + t * .5) - .5, noise2(p * .16 + 40. - t * .4) - .5) + .6 * vec2(noise2(p * .7 - t) - .5, noise2(p * .7 + 9. + t) - .5);
        normal = normalize(normal + (viewMatrix * vec4(a.x, 0., a.y, 0.)).xyz * .55 * k); roughnessFactor = mix(.32, .14, k);
        vec2 b = abs(p) - vec2(${Le+Qe}., ${He+Qe}.); float shore = length(max(b, 0.)); float foam = smoothstep(7., 0., shore + 5. * noise2(p * .25 + t * .3)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55,.62,.6), foam * .6);`}),u=new Yt(new es(16e3,16e3).rotateX(-Math.PI/2),h);u.position.y=Ju,this.scene.add(u)}roofs(){const t={box:[],tank:[],mast:[]};for(const i of this.plan.roofs)t[i.kind].push(i);const e=(i,r)=>We(new qe(.03,.03,.4,5).translate(i,.2,r),3354668),n={box:We(new Ye(1,1,1).translate(0,.5,0),9276294),mast:We(new qe(.25,1,1,6).translate(0,.5,0),9061942),tank:Gn([We(new qe(.46,.48,.48,14).translate(0,.62,0),6965809),We(new Gl(.52,.17,14).translate(0,.94,0),3814705),e(.3,.3),e(-.3,.3),e(.3,-.3),e(-.3,-.3)])};for(const i in t){const r=new Bn(n[i],new Ae({vertexColors:!0,roughness:.8,metalness:i==="box"?.25:0}),t[i].length);t[i].forEach((o,a)=>Ss(r,a,o.x,o.y,o.z,o.w,o.h,o.d)),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,this.scene.add(r)}}trees(){const t=gr(5),e=(c,h,u,f,d)=>{const g=new $l(c,1),v=g.attributes.position;for(let m=0;m<v.count;m++){const p=v.getX(m),S=v.getY(m),_=v.getZ(m),x=1+.16*Math.sin(p*5+S*3)*Math.cos(_*5-S*2);v.setXYZ(m,p*x+h,S*x*.85+u,_*x+f)}return g.deleteAttribute("uv"),g.computeVertexNormals(),We(g,d)},n=We(new qe(.12,.2,3,6).toNonIndexed().translate(0,1.5,0),4008992);n.deleteAttribute("uv");const i=Gn([n,e(1.7,0,4.3,0,4679210),e(1.25,1,3.5,.5,3889700),e(1.2,-.8,3.7,-.7,5535025)]),r=this.plan.trees,o=new Bn(i,new Ae({vertexColors:!0,roughness:.95}),r.length),a=new je,l=new A(0,1,0);r.forEach((c,h)=>{Ss(o,h,c.x,Zi,c.z,c.s,c.s*(.9+t()*.3),c.s,a.setFromAxisAngle(l,t()*6.3)),o.setColorAt(h,ux.setHSL(.24+t()*.06-(t()<.1?.13:0),.25,.75+t()*.2))}),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,this.scene.add(o)}lamps(){const t=[];for(let o=0;o<=ke;o++)for(let a=0;a<rn;a++)for(const l of[-1,1])for(const c of[.3,.7])Math.abs(Ri(o)+l*13)<Le&&t.push([Ri(o)+l*12.8,Ci(a)+fe*c,l]);const e=Gn([We(new qe(.06,.1,7,6).translate(0,3.5,0),2238506),We(new Ye(2.2,.08,.1).translate(-1,7,0),2238506),We(new Ye(.7,.1,.25).translate(-1.9,6.94,0),16773327)]),n=new Bn(e,new Ae({vertexColors:!0,roughness:.5,metalness:.4}),t.length),i=new je,r=new A(0,1,0);t.forEach(([o,a,l],c)=>Ss(n,c,o,Zi,a,1,1,1,i.setFromAxisAngle(r,l>0?0:Math.PI))),n.castShadow=!0,n.frustumCulled=!1,this.scene.add(n)}bridge(){const t=this.plan.bridgeAt,e=new Ae({color:11028511,roughness:.6,metalness:.2}),n=new Ae({color:4868684,roughness:.9}),i=new Be,r=(c,h,u,f,d,g,v=e)=>{const m=new Yt(new Ye(f,d,g),v);m.position.set(c,h,u),m.castShadow=m.receiveShadow=!0,i.add(m)};r((t.x0+t.x1)/2,13,t.z,t.x1-t.x0,2,22,n);for(const c of[-1,1])r((t.x0+t.x1)/2,14.7,t.z+c*10.6,t.x1-t.x0,.5,.5);for(const c of t.towers){for(const h of[-1,1])r(c,42,t.z+h*13,6,100,4);for(const h of[40,64,83])r(c,h,t.z,5,6,26)}const o=new Bn(new qe(.12,.12,1,5),e,200);let a=0;const l=[[t.x0,16,t.towers[0],91],[t.towers[0],91,t.towers[1],91],[t.towers[1],91,t.x1,16]];for(const c of[-1,1])for(const[h,u,f,d]of l){const g=u===d?70:14,v=S=>u+(d-u)*S-g*4*S*(1-S),m=Array.from({length:25},(S,_)=>new A(h+(f-h)*_/24,v(_/24),t.z+c*11.5)),p=new Yt(new Do(new ql(m),48,.45,6),e);i.add(p);for(let S=1;S<24&&a<200;S++)Ss(o,a++,m[S].x,(m[S].y+14)/2,m[S].z,1,Math.max(.1,m[S].y-14),1)}o.count=a,o.frustumCulled=!1,i.add(o),this.scene.add(i)}landmarks(){const t=this.plan.crown,e=new Ae({color:731946,emissive:new _t(.1,.95,.85),emissiveIntensity:1.6,roughness:.3}),n=new Ae({color:12159546,roughness:.28,metalness:.95});this.halo=new Be,this.halo.position.set(t.x,t.y,t.z);for(const[l,c,h,u]of[[34,1.1,n,.22],[31,.45,e,.22],[40,.6,n,-.3]]){const f=new Yt(new ns(l,c,10,90),h);f.rotation.x=Math.PI/2+u,f.castShadow=!0,this.halo.add(f)}this.scene.add(this.halo);const i=Os(gi.i,gi.j),r=new Yt(new ns(7,1.1,14,60,Math.PI*1.55),n);r.rotation.z=Math.PI*.725+0,r.position.set(i.x,9.5,i.z),r.castShadow=!0;const o=new Yt(new qe(.75,.95,12,18),e);o.position.set(i.x,13,i.z),o.castShadow=!0;const a=new Yt(new qe(6,7,2,40),new Ae({color:7037528,roughness:.6}));a.position.set(i.x,1.1,i.z),a.castShadow=a.receiveShadow=!0,this.scene.add(r,o,a),this.plan.solid({x0:i.x-5.5,x1:i.x+5.5,z0:i.z-5.5,z1:i.z+5.5,y0:0,y1:2.1},gi.i,gi.j)}billboards(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d");[["ULTRAMERO","the city that rises","#0f2e2c","#35e6cf"],["KOLA NOVA","crack one open","#7c1d14","#ffd27a"],["HARMATTAN AIR","fly with the wind","#d8c39a","#40291a"],["SUYA 24","hot. always.","#1b1310","#ff7a2b"],["LAGOON FM 98.6","sound of the shore","#152a5a","#f4e9cf"],["MAMA IFE'S","jollof & grill","#e0a020","#3b0f0a"],["BRASS & BONE","live tonight","#2a1330","#f0b050"],["VOLT TRANSIT","every 4 minutes","#e9e4d8","#0f5b57"]].forEach(([c,h,u,f],d)=>{const g=d%2*512,v=(d>>1)*256;e.fillStyle=u,e.fillRect(g,v,512,256),e.fillStyle=f,e.fillRect(g+28,v+196,90,7),e.textBaseline="middle";let m=92;do e.font=`900 ${m--}px "Arial Black", Impact, sans-serif`;while(e.measureText(c).width>455);e.fillText(c,g+26,v+100),e.font="600 30px Arial",e.fillText(h,g+132,v+199)});const i=new Hl(t);i.colorSpace=dn,i.anisotropy=8;const r=gr(31),o=this.plan.buildings.filter(c=>c.y0<1&&c.y1>22&&Math.min(c.w,c.d)>20&&Math.hypot(c.x,c.z)<760),a=new Ae({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:.55,roughness:.5}),l=[];for(let c=0;c<46&&o.length;c++){const h=o.splice(Math.floor(r()*o.length),1)[0],u=15,f=7.5,d=Math.floor(r()*4),g=12+r()*Math.min(26,h.y1-20),v=c%8,m=new es(u,f),p=m.attributes.uv;for(let _=0;_<4;_++)p.setXY(_,(p.getX(_)+v%2)/2,1-((v>>1)+1-p.getY(_))/4);m.rotateY(d*Math.PI/2);const S=.35;m.translate(h.x+[0,h.w/2+S,0,-h.w/2-S][d],g,h.z+[h.d/2+S,0,-h.d/2-S,0][d]),l.push(m)}this.scene.add(new Yt(Gn(l),a))}hills(){const t=[],e=[];[2600,3100,3700,4500].forEach((o,a)=>{for(let l=0;l<=180;l++){const c=l/180*Math.PI*2,h=a===0?-6:Math.max(0,Math.sin(c*5+a)*.5+Math.sin(c*11+a*2)*.3+Math.sin(c*23)*.15+.35)*[0,90,210,330][a];t.push(Math.cos(c)*o,h,Math.sin(c)*o*1.05)}});for(let o=0;o<3;o++)for(let a=0;a<180;a++){const l=o*181+a,c=l+180+1;e.push(l,l+1,c,l+1,c+1,c)}const r=new xe;r.setAttribute("position",new Zt(t,3)),r.setIndex(e),r.computeVertexNormals(),this.scene.add(new Yt(r,new Ae({color:4609327,roughness:1,side:on})))}update(t){bl.value+=t,this.halo.rotation.y+=t*.12}}const Qu=new A(-.6,.5,.55).normalize(),dx=new _t(.62,.62,.62),Lh=()=>new De({side:tn,depthWrite:!1,fog:!1,uniforms:{uSun:{value:Qu},uTime:{value:0},uDisc:{value:1}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vDir; uniform vec3 uSun; uniform float uTime, uDisc; ${Uo}
    void main(){ vec3 d = normalize(vDir); float h = max(d.y, 0.), s = max(dot(d, uSun), 0.);
      vec3 c = mix(vec3(.62,.62,.62), vec3(.22,.42,.70), smoothstep(0., .32, h)); c = mix(c, vec3(.07,.19,.46), smoothstep(.25, 1., h));
      float low = exp(-h * 7.); c += vec3(.85,.42,.13) * low * pow(s, 3.) * .8 + vec3(1.,.62,.3) * pow(s, 24.) * .55;
      if (d.y > .015) { vec2 q = d.xz / (d.y + .12) * 1.5 + uTime * .004;
        float f = fbm2(q + fbm2(q * 1.7) * .6), f2 = fbm2(q + uSun.xz * .16 + fbm2(q * 1.7) * .6);
        float cover = smoothstep(.50, .74, f) * smoothstep(.015, .16, d.y); float light = clamp(.62 + (f - f2) * 3.2, 0., 1.3);
        c = mix(c, mix(vec3(.42,.46,.56), vec3(1.05,.93,.80), light) + vec3(1.,.55,.2) * pow(s, 8.) * .5, cover * .88); }
      c += vec3(1.,.85,.6) * smoothstep(.9993, .9997, s) * 28. * uDisc;
      if (d.y < 0.) c = mix(c, vec3(.30,.36,.38), smoothstep(0., -.25, d.y));
      gl_FragColor = vec4(c, 1.); }`});class px{constructor(t,e){this.material=Lh(),this.mesh=new Yt(new _n(1,48,32),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,t.add(this.mesh);const n=new Cu,i=Lh();i.uniforms.uDisc.value=0,n.add(new Yt(this.mesh.geometry,i));const r=new Ml(e);t.environment=r.fromScene(n,0,.1,10).texture,t.environmentIntensity=.8,t.add(new op(16771535,12622456,.75)),r.dispose(),t.fog=new zl(dx,62e-5);const o=this.sun=new hp(16767400,3.6);o.castShadow=!0,o.shadow.mapSize.set(4096,4096),this.span=0,this.setSpan(130),o.shadow.bias=-4e-4,o.shadow.normalBias=.05,t.add(o,o.target)}setSpan(t){Math.abs(t-this.span)<1||(this.span=t,Object.assign(this.sun.shadow.camera,{left:-t,right:t,top:t,bottom:-t,near:1,far:1400}),this.sun.shadow.camera.updateProjectionMatrix())}follow(t,e){this.material.uniforms.uTime.value+=e,this.setSpan(t.y>160?420:t.y>60?240:110);const n=this.sun.target.position,i=this.span*2/4096*8;n.set(Math.round(t.x/i)*i,0,Math.round(t.z/i)*i),this.sun.position.copy(n).addScaledVector(Qu,900)}}function bs(s,t,e,n){const i=new Bu;s.forEach(([o,a],l)=>l?i.lineTo(o,a):i.moveTo(o,a));const r=new Yl(i,{depth:t-e*2,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2,steps:1});return r.translate(0,0,-(t-e*2)/2).rotateY(-Math.PI/2),r.deleteAttribute("uv"),We(r,n)}const Dn=(s,t,e,n,i,r,o)=>{const a=new Ye(s,t,e).toNonIndexed().translate(n,i,r);return a.deleteAttribute("uv"),We(a,o)},wa=(s,t,e)=>e.flatMap(n=>[-1,1].flatMap(i=>{const r=new qe(s,s,.24,14).toNonIndexed().rotateZ(Math.PI/2).translate(i*t,s,n),o=new qe(s*.55,s*.55,.26,10).toNonIndexed().rotateZ(Math.PI/2).translate(i*t,s,n);return r.deleteAttribute("uv"),o.deleteAttribute("uv"),[We(r,789517),We(o,9409174)]})),Bi={sedan:{len:4.6,mass:1,g:()=>Gn([bs([[-2.2,.38],[-2.2,.78],[-1.1,.95],[1.55,1],[2.2,.92],[2.2,.38]],1.84,.08,16777215),bs([[-1,.95],[-.25,1.42],[1,1.45],[1.75,1]],1.6,.07,1119770),bs([[-.2,1.4],[-.12,1.47],[.92,1.49],[1,1.42]],1.5,.03,16777215),Dn(1.5,.14,.05,0,.74,-2.29,15328466),Dn(1.5,.12,.05,0,.82,2.29,8129800),Dn(1.7,.2,.1,0,.42,-2.27,1710877),...wa(.34,.84,[-1.4,1.4])])},van:{len:5.4,mass:1.5,g:()=>Gn([bs([[-2.6,.42],[-2.6,1.05],[-2.1,1.2],[-1.35,2.15],[2.55,2.2],[2.6,.42]],2,.08,16777215),bs([[-2.02,1.3],[-1.42,2.02],[-.7,2.02],[-.7,1.3]],2.03,.02,1119770),Dn(1.6,.16,.05,0,.8,-2.69,15328466),Dn(1.8,.3,.05,0,1,2.69,8129800),...wa(.38,.9,[-1.7,1.6])])},bus:{len:11,mass:4,g:()=>Gn([bs([[-5.4,.45],[-5.4,2.9],[-5.2,3.1],[5.4,3.1],[5.4,.45]],2.5,.09,16777215),Dn(2.54,.95,9.6,0,2.1,.3,1119770),Dn(2.1,1.3,.06,0,2,-5.5,1119770),Dn(1.9,.3,.05,0,2.86,-5.51,16758861),Dn(2.53,.22,10.6,0,1.2,0,1350284),Dn(2,.2,.05,0,.8,-5.51,15328466),Dn(2,.25,.05,0,.95,5.51,8129800),...wa(.48,1.12,[-3.6,3.4])])}},Dh=[12172480,2829875,15262938,8134426,1849950,3955272,14262558,14262558,9146260,4860448],Ih=new Gt,Uh=new je,ti=new A,Nh=new A(1,1,1),Fh=new A(0,1,0),Oh=new Gt().makeScale(0,0,0),zh=new _t,mx=26;class gx{constructor(t){this.scene=t,this.clock=0,this.lanes=[],this.cars=[];const e=gr(9),n=(i,r,o,a)=>{const l=i==="z"?He:Le,c={axis:i,fixed:r,way:o,half:l,cars:[],parked:a};let h=e()*60;for(;h<l*2-12;){const u=a?e()<.85?"sedan":"van":e()<.74?"sedan":e()<.68?"van":"bus",f=i==="z"?fe:ge,d=h%f;if(!a||d>22&&d<f-22){const g={lane:c,s:h,v:a?0:11,top:10+e()*4,kind:u,paint:u==="bus"?15262938:Dh[Math.floor(e()*Dh.length)],away:0};c.cars.push(g),this.cars.push(g)}h+=a?7+e()*75:26+e()*150}this.lanes.push(c)};for(let i=1;i<ke;i++)for(const r of[1,-1])n("z",Ri(i)+r*(i%2?6.8:2.6),r),n("z",Ri(i)+r*10.2,r,!0);for(let i=1;i<rn;i++)for(const r of[1,-1])n("x",Ci(i)+r*2.9,r),i%2&&n("x",Ci(i)+r*7.3,r,!0);this.geometry={},this.meshes={},this.material=new Ae({vertexColors:!0,roughness:.32,metalness:.25});for(const i in Bi){const r=this.cars.filter(a=>a.kind===i),o=new Bn(this.geometry[i]=Bi[i].g(),this.material,r.length);r.forEach((a,l)=>{a.at=l,o.setColorAt(l,zh.set(a.paint))}),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,this.meshes[i]=o,t.add(o)}this.people(e)}place(t,e){const n=t.lane,i=n.way>0?n.half-t.s:t.s-n.half;return n.axis==="z"?(e.set(n.fixed,0,i),n.way>0?0:Math.PI):(e.set(-i,0,n.fixed),n.way>0?-Math.PI/2:Math.PI/2)}nearest(t,e){let n=null,i=e;for(const r of this.cars){if(r.away>0)continue;this.place(r,ti);const o=Math.hypot(ti.x-t.x,ti.y+.8-t.y,ti.z-t.z)-Bi[r.kind].len*.35;o<i&&(i=o,n=r)}return n}take(t){const e=this.place(t,ti),n=new Yt(this.geometry[t.kind],this.material.clone());return n.material.color.set(t.paint),n.position.copy(ti),n.rotation.y=e,n.castShadow=n.receiveShadow=!0,t.away=40+Math.random()*30,t.v=0,this.scene.add(n),{mesh:n,kind:t.kind,len:Bi[t.kind].len,mass:Bi[t.kind].mass}}update(t,e,n){this.clock+=t;const i=this.clock%mx,r={z:i<11,x:i>13&&i<24};for(const o of this.lanes){const a=o.axis==="z"?fe:ge,l=(o.axis==="z"?vn:gn)/2+6.5,c=o.cars.length,h=o.axis==="z"?o.way>0?o.half-e.z:e.z+o.half:o.way>0?o.half+e.x:o.half-e.x,u=Math.abs((o.axis==="z"?e.x:e.z)-o.fixed);for(let f=0;f<c;f++){const d=o.cars[f];if(d.away>0){d.away-=t;continue}if(o.parked)continue;let g=200;const v=Bi[d.kind].len/2;for(let S=1;S<c;S++){const _=o.cars[(f+S)%c];if(!(_.away>0)){g=(_.s-d.s+o.half*2)%(o.half*2)-v-Bi[_.kind].len/2-2.5;break}}const m=Math.ceil((d.s+v+l-1)/a)*a-l-v;!r[o.axis]&&m-d.s<40&&m-d.s>-1&&(g=Math.min(g,m-d.s)),e.y<2.6&&u<2.2&&h>d.s&&(g=Math.min(g,h-d.s-v-3));const p=ie(g*.9,0,d.top);d.v+=ie(p-d.v,-22*t,5*t),g<.3&&(d.v=0),d.s+=d.v*t,d.s>=o.half*2&&(d.s-=o.half*2)}}for(const o of this.cars){const a=this.meshes[o.kind];if(o.away>0){a.setMatrixAt(o.at,Oh);continue}const l=this.place(o,ti);a.setMatrixAt(o.at,Ih.compose(ti,Uh.setFromAxisAngle(Fh,l),Nh))}for(const o in this.meshes)this.meshes[o].instanceMatrix.needsUpdate=!0;this.walk(t,n)}people(t){const e=(h,u,f)=>(h=h.toNonIndexed(),h.deleteAttribute("uv"),We(h,u),h.setAttribute("aLimb",new we(new Float32Array(h.attributes.position.count).fill(f),1)),h),n=(h,u,f,d,g)=>new Po(h,u,3,8).translate(f,d,g),i=Gn([e(n(.15,.38,0,1.18,0).scale(1.15,1,.8),16777215,0),e(new _n(.115,10,8).scale(1,1.15,1).translate(0,1.66,0),16776960,0),e(new _n(.122,10,6,0,6.3,0,1.5).translate(0,1.69,.015),657932,0),e(n(.075,.66,.09,.47,0),2764088,1),e(n(.075,.66,-.09,.47,0),2764088,-1),e(n(.05,.46,.24,1.12,0),16777215,-2),e(n(.05,.46,-.24,1.12,0),16777215,2)]),r=260,o=new Float32Array(r*2),a=new Float32Array(r),l=yi(new Ae({vertexColors:!0,roughness:.85}),{vertexHead:"attribute float aLimb; attribute vec2 aWalk; attribute float aSkin; uniform float uTime; flat varying float vSkin;",uniforms:{uTime:bl},head:"flat varying float vSkin;",vertex:"vSkin = color.b < .01 && color.r > .5 ? aSkin : -1.; float top = abs(aLimb) > 1.5 ? 1.4 : .88; if (abs(aLimb) > .5) { float a = sin(uTime * aWalk.x * 4.6 + aWalk.y) * .55 * sign(aLimb) * min(aWalk.x, 1.4) * clamp((top - position.y) * 3., 0., 1.); float d = position.y - top; transformed.y = top + d * cos(a); transformed.z += d * sin(a); }",body:"if (vSkin > -.5) diffuseColor.rgb = mix(vec3(.045,.02,.012), vec3(.42,.24,.16), vSkin * vSkin);"}),c=this.crowd=new Bn(i,l,r);this.folk=[];for(let h=0;h<r;h++)o.set([.8+t()*.6,t()*6.3],h*2),a[h]=t(),c.setColorAt(h,zh.setHSL(t(),.25+t()*.45,.25+t()*.4)),this.folk.push({i:-99,j:0,s:t()*280,way:t()<.5?1:-1,pace:o[h*2]*1.35,lane:t()*2.4});i.setAttribute("aWalk",new Ki(o,2)),i.setAttribute("aSkin",new Ki(a,1)),c.castShadow=!0,c.frustumCulled=!1,this.scene.add(c)}walk(t,e){const n=Math.floor((e.x+Le)/ge),i=Math.floor((e.z+He)/fe);this.folk.forEach((r,o)=>{if((Math.abs(r.i-n)>2||Math.abs(r.j-i)>2)&&(r.i=n+Math.floor(Math.random()*5)-2,r.j=i+Math.floor(Math.random()*5)-2),r.i<0||r.j<0||r.i>=ke||r.j>=rn){this.crowd.setMatrixAt(o,Oh);return}const a=ge-gn-2.4-r.lane,l=fe-vn-2.4-r.lane,c=2*(a+l);r.s=(r.s+r.way*r.pace*t+c)%c;let h=r.s,u,f,d;h<a?(u=-a/2+h,f=-l/2,d=-Math.PI/2):(h-=a)<l?(u=a/2,f=-l/2+h,d=Math.PI):(h-=l)<a?(u=a/2-h,f=l/2,d=Math.PI/2):(h-=a,u=-a/2,f=l/2-h,d=0);const g=Os(r.i,r.j);this.crowd.setMatrixAt(o,Ih.compose(ti.set(g.x+u,Zi,g.z+f),Uh.setFromAxisAngle(Fh,d+(r.way<0?Math.PI:0)),Nh))}),this.crowd.instanceMatrix.needsUpdate=!0}}new A(0,1,0);const vx=new A,Ea=new A,xx=new A,_x=new je,yx=new Mn(0,0,0,"YXZ");class Mx{constructor(t,e){this.camera=t,this.world=e,this.offset=new A(.75,.85,5.4),this.lag=9,this.maxLag=1.3,this.baseFov=62,this.yaw=this.pitch=0,this.forward=new A(0,0,-1),this.lagged=new A,this.reset()}reset(){this.started=!1,this.pullBack=this.surge=this.shake=this.kick=this.bank=this.near=this.time=0,this.gearWas=0,this.reach=1,this.fov=this.baseFov,this.back=1}look(t,e){this.yaw=mr(this.yaw+t),this.pitch=ie(this.pitch-e,-80,80)}jolt(t){this.shake=Math.max(this.shake,t)}tick(t,e,n,i=1){this.time+=e;const r=this.camera,o=_x.setFromEuler(yx.set(this.pitch*oe,-this.yaw*oe,0));this.forward.set(0,0,-1).applyQuaternion(o),this.started||(this.lagged.copy(t),this.started=!0);const a=vx.copy(this.lagged).sub(t);a.addScaledVector(this.forward,-a.dot(this.forward)).multiplyScalar(Math.exp(-this.lag*e)).clampLength(0,this.maxLag),this.lagged.copy(t).add(a),n.gear>this.gearWas&&(this.kick=1),this.gearWas=n.gear,this.kick*=Math.exp(-2.4*e);const l=Kt(n.speed/75);this.pullBack=ue(this.pullBack,Math.min(1.5,n.speed*.014),pn(2.5,e)),this.surge=ue(this.surge,ie(n.acceleration*.012,-.5,1.2),pn(3,e)),this.near=ue(this.near,Kt(1-n.clearance/60)*l,pn(3,e)),this.back=ue(this.back,i,pn(3,e));const c=Ea.set(this.offset.x,this.offset.y,this.offset.z*this.back+this.pullBack+this.surge).applyQuaternion(o),h=xx.copy(this.lagged);h.y+=.75;let u=1;for(let v=2;v<=12;v++){const m=v/12;if(this.world.blocked(h.x+c.x*m,h.y+(c.y-.75)*m,h.z+c.z*m,.3)){u=Math.max(.2,(v-1.5)/12);break}}this.reach=ue(this.reach,u,pn(u<this.reach?22:3,e)),r.position.set(h.x+c.x*this.reach,h.y+(c.y-.75)*this.reach,h.z+c.z*this.reach),r.position.y=Math.max(r.position.y,this.world.groundHeight(r.position.x,r.position.z)+.35),this.shake*=Math.exp(-4.5*e);const f=.02*l*l*(.35+.65*this.near)*(1+.9*n.gear)+.03*this.kick,d=this.time;Ea.set(to(d*25)*this.shake*.5+to(d*31+40)*f,to(d*25+90)*this.shake*.5+to(d*37+7)*f,0),r.position.add(Ea.applyQuaternion(o)),this.bank=ue(this.bank,n.roll*.22,pn(3.2,e)),r.quaternion.setFromAxisAngle(this.forward,this.bank*oe).multiply(o),this.fov=ue(this.fov,this.baseFov+10*l+4*this.near+4*n.gear,pn(3,e));const g=this.fov+5*this.kick;Math.abs(r.fov-g)>.01&&(r.fov=g,r.updateProjectionMatrix()),r.updateMatrixWorld()}}const Sx={maxForward:42,boostMultiplier:2.6,acceleration:46,boostAcceleration:95,brakeDeceleration:75,maxReverse:16,reverseAcceleration:40,reverseDelay:.12,coastDrag:.9,coastFloor:7,maxLateral:20,lateralAcceleration:80,lateralDamping:4.5,speedAgility:1.1,maxAgility:2.2,counterThrust:1.8,turnRate:420,turnRateAtSpeed:230,turnResponse:14,maxLift:17,climbAngle:42,diveAngle:45,liftResponse:6,slopeResponse:6.5,levelResponse:5,pullOutResponse:4,flareRate:1.7,flareFloor:5,flareHeight:1.6,diveSurge:.4,diveAcceleration:34,surgeFade:.3,ceiling:1600,lowAltitude:60,highSpeedBonus:.5,ascentStart:350,ascentSpeedExponent:.4,cushionHeight:.6,cushionAcceleration:12,driftDelay:1.5,driftSpeed:.25,restitution:.2,safeImpact:45,impactDamage:.12,scrapeFriction:.8,maxHealth:100},bx=[{x:0,y:0,z:0,r:.75},{x:0,y:.1,z:.8,r:.45}],tf=()=>({throttle:0,brake:0,strafe:0,lift:0,turn:0,gear:0,aim:0}),wx=120;class Ex{constructor(t,e=Sx){this.terrain=t,this.settings=e,this.health=e.maxHealth,this.time=0,this.contact={nx:0,ny:1,nz:0,depth:0},this.placeAt(0,100,0,0)}placeAt(t,e,n,i=this.heading){this.x=t,this.y=e,this.z=n,this.heading=i,this.speed=this.velocityX=this.velocityY=0,this.verticalAcceleration=this.surge=this.yawRate=0,this.forwardAcceleration=0,this.idleTime=this.reverseHold=0,this.driftX=this.driftY=0,this.peakImpact=0,this.inContact=!1,this.controls=tf()}get speedScale(){const t=this.settings;return 1+t.highSpeedBonus*ni(t.lowAltitude,t.ascentStart,this.y)}get ascentScale(){const t=this.settings;return this.y<=t.ascentStart?1:Math.pow(this.y/t.ascentStart,t.ascentSpeedExponent)}get cruiseNow(){return this.settings.maxForward*this.speedScale*this.ascentScale}gearMultiplier(t){return t<=0?1:this.settings.boostMultiplier*(t>1?2:1)}get maxForwardNow(){return this.cruiseNow*this.gearMultiplier(this.controls.gear)*(1+this.settings.diveSurge*this.surge)}get speedRatio(){return Math.abs(this.speed)/this.cruiseNow}get agility(){return Math.min(this.speedRatio,this.settings.maxAgility)}get pace(){return Math.hypot(this.speed,this.velocityX,this.velocityY)}get motion(){return ni(6,30,Math.abs(this.speed))}get pathAngle(){return Math.atan2(this.velocityY,Math.max(Math.abs(this.speed),1))*Zu}get groundClearance(){return this.y-this.terrain.surfaceBelow(this.x,this.y,this.z)}get boosting(){return this.controls.gear>0&&this.controls.throttle>.05}velocity(t){const e=this.heading*oe,n=Math.sin(e),i=Math.cos(e);return t.set(this.velocityX*i+this.speed*n,this.velocityY,this.velocityX*n-this.speed*i)}setVelocity(t){const e=this.heading*oe,n=Math.sin(e),i=Math.cos(e);this.velocityX=t.x*i+t.z*n,this.speed=t.x*n-t.z*i,this.velocityY=t.y,this.verticalAcceleration=0}advance(t,e){if(t<=0)return;this.peakImpact=0,this.inContact=!1;const n=Math.max(1,Math.ceil(t*wx),Math.min(24,Math.ceil(this.pace*t/.7)));for(let i=0;i<n;i++)this.step(t/n,e)}step(t,e){const n=this.settings,i=this.speed;this.time+=t,this.controls=e;const r=e.throttle>.05||e.brake>.05||Math.abs(e.strafe)>.05||Math.abs(e.lift)>.05;this.idleTime=r?0:this.idleTime+t,this.updateForward(t,e);const o=ue(n.turnRate,n.turnRateAtSpeed,this.agility);this.yawRate+=(e.turn*o-this.yawRate)*(1-Math.exp(-n.turnResponse*t)),this.heading=mr(this.heading+this.yawRate*t);const a=Math.sqrt(this.speedScale)*this.ascentScale*(1+n.speedAgility*this.agility);this.velocityX=Tx(this.velocityX,e.strafe*n.maxLateral*a,e.strafe,n.lateralAcceleration*a,n.lateralDamping,n.counterThrust,t),this.updateVertical(t,e),this.cushion(t);const l=Kt((this.idleTime-n.driftDelay)/3)*n.driftSpeed,c=this.time;this.driftX=l*(.7*Math.sin(c*.31+1.3)+.3*Math.sin(c*.83)),this.driftY=l*.5*(.6*Math.sin(c*.47+.4)+.4*Math.sin(c*1.13+2));const h=this.heading*oe,u=Math.sin(h),f=Math.cos(h),d=this.velocityX+this.driftX;this.x+=(d*f+this.speed*u)*t,this.y+=(this.velocityY+this.driftY)*t,this.z+=(d*u-this.speed*f)*t,this.y>n.ceiling&&(this.y=n.ceiling,this.velocityY=Math.min(this.velocityY,0)),this.collide(t),this.forwardAcceleration=(this.speed-i)/t}coast(t,e){return(this.settings.coastDrag*Math.abs(t)+this.settings.coastFloor)*e}updateForward(t,e){const n=this.settings,i=this.maxForwardNow,r=this.ascentScale,o=Math.max(1,this.speedRatio);if(e.brake>.05){this.speed>0?(this.speed=Math.max(0,this.speed-n.brakeDeceleration*r*o*e.brake*t),this.reverseHold=0):(this.reverseHold+=t,(this.speed<0||this.reverseHold>=n.reverseDelay)&&(this.speed=rr(this.speed,-n.maxReverse*e.brake,n.reverseAcceleration*t)));return}if(this.reverseHold=0,e.throttle>.05){const a=e.throttle*i*Math.cos(e.aim*oe);this.speed<0?this.speed=Math.min(0,this.speed+n.brakeDeceleration*r*t):this.speed<a?this.speed=Math.min(a,this.speed+(e.gear>0?n.boostAcceleration*e.gear:n.acceleration)*r*t):this.speed=Math.max(a,this.speed-Math.max(this.coast(this.speed,t),n.acceleration*r*o*t));return}this.speed=rr(this.speed,0,this.coast(this.speed,t)),this.speed>i&&(this.speed=Math.max(i,this.speed-n.acceleration*r*o*t))}updateVertical(t,e){const n=this.settings,i=this.motion,r=Math.abs(e.lift)>.05,o=e.lift<0,a=!r&&e.throttle>.05&&e.brake<.05;let l=0;if(r){const m=Math.abs(this.speed)*Math.sin((o?n.diveAngle:n.climbAngle)*oe);l=e.lift*Math.max(n.maxLift*this.ascentScale,m*i)}else if(a){const m=14+12*e.gear;l=Math.sin(e.aim*oe)*Math.min(this.maxForwardNow*e.throttle,Math.hypot(this.speed,this.velocityY)+m)}l=Math.min(l,(n.ceiling-this.y)*2+4);let c=1/0;(l<0||this.velocityY<0)&&(c=this.flare(i),l=Math.max(l,-c));let h=r||a?ue(n.liftResponse,n.slopeResponse,i):ue(n.levelResponse,n.pullOutResponse,i);(this.velocityY<l&&l<0||this.velocityY<-c)&&(h=Math.max(h,16));const u=this.velocityY-l,f=this.verticalAcceleration,d=Math.exp(-h*t),g=f+h*u;this.velocityY=l+(u+g*t)*d,this.verticalAcceleration=(f-h*g*t)*d,l===0&&Math.abs(this.velocityY)<.02&&Math.abs(this.verticalAcceleration)<.1&&(this.velocityY=this.verticalAcceleration=0);const v=Math.abs(this.speed)<20||this.velocityY>-3?0:Kt(-this.velocityY/Math.abs(this.speed)*1.5);this.surge=rr(this.surge,v,t*(v>this.surge?.9:n.surgeFade)),v>0&&!a&&e.brake<.05&&this.speed<this.maxForwardNow&&(this.speed=Math.min(this.maxForwardNow,this.speed+n.diveAcceleration*v*this.ascentScale*t))}flare(t){const e=this.settings;let n=this.groundClearance;if(this.speed>30){const i=this.heading*oe,r=this.speed*.35,o=this.y-this.terrain.surfaceBelow(this.x+Math.sin(i)*r,this.y,this.z-Math.cos(i)*r);o>0&&(n=Math.min(n,o))}return ue(e.flareFloor,0,t)+Math.max(0,n-e.flareHeight)*e.flareRate}cushion(t){const e=this.settings,n=Math.max(0,this.groundClearance-1);n>=e.cushionHeight||this.controls.lift<-.05||(this.velocityY+=e.cushionAcceleration*(1-n/e.cushionHeight)*t)}collide(t){const e=this.settings,n=this.heading*oe,i=Math.sin(n),r=Math.cos(n),o=this.contact;for(let a=0;a<3;a++){let l=0,c=0,h=1,u=0;for(const x of bx){const T=this.x+x.x*r+x.z*i,b=this.y+x.y,R=this.z+x.x*i-x.z*r,L=this.terrain.groundHeight(T,R)+x.r-b;L>l&&(l=L,c=0,h=1,u=0),this.terrain.obstacle(T,b,R,x.r,o)&&o.depth>l&&(l=o.depth,c=o.nx,h=o.ny,u=o.nz)}if(l<=0)return;this.inContact=!0,this.x+=c*l,this.y+=h*l,this.z+=u*l;const f=c*r+u*i,d=c*i-u*r;let g=this.velocityX,v=this.velocityY,m=this.speed;const p=g*f+v*h+m*d;if(p<0){const x=(1+e.restitution)*p;g-=x*f,v-=x*h,m-=x*d,this.peakImpact=Math.max(this.peakImpact,-p),-p>e.safeImpact&&(this.health-=(-p-e.safeImpact)*e.impactDamage)}const S=g*f+v*h+m*d,_=Math.exp(-e.scrapeFriction*t);this.velocityX=S*f+(g-S*f)*_,this.velocityY=S*h+(v-S*h)*_,this.speed=S*d+(m-S*d)*_,this.verticalAcceleration=0}}}function Tx(s,t,e,n,i,r,o){return Math.abs(e)>.05?rr(s,t,n*(s*t<0?r:1)*o):s*Math.exp(-i*o)}const Ax=4.2,Rx=17,Cx=11,Px=24,Lx=.36,Bh=.55,Dx=[.95,1.55];class Ix{constructor(t){this.world=t,this.contact={nx:0,ny:1,nz:0,depth:0},this.place(0,0,0,0)}place(t,e,n,i){this.x=t,this.y=e,this.z=n,this.heading=i,this.vx=this.vy=this.vz=0,this.grounded=!0}get speed(){return Math.hypot(this.vx,this.vz)}step(t,e,n,i,r,o=null){if(t<=0)return;const a=i?Rx:Ax,l=(this.grounded?9:2.5)*a*t,c=e*a-this.vx,h=n*a-this.vz,u=Math.hypot(c,h),f=u<=l?1:l/u;this.vx+=c*f,this.vz+=h*f,r&&this.grounded&&(this.vy=Cx,this.grounded=!1),this.vy-=Px*t;const d=o??(e*e+n*n>.01?Math.atan2(e,-n)*Zu:this.heading);this.heading=mr(this.heading+rr(0,mr(d-this.heading),720*t));const g=this.grounded,v=ie(Math.ceil((this.speed+Math.abs(this.vy))*t/.2),1,16),m=t/v;this.grounded=!1;for(let p=0;p<v;p++){this.x+=this.vx*m,this.y+=this.vy*m,this.z+=this.vz*m;const S=this.contact;for(const x of Dx){if(!this.world.obstacle(this.x,this.y+x,this.z,Lx,S)||Math.abs(S.ny)>.7)continue;const T=Math.hypot(S.nx,S.nz)||1,b=S.nx/T,R=S.nz/T;this.x+=b*S.depth,this.z+=R*S.depth;const L=this.vx*b+this.vz*R;L<0&&(this.vx-=b*L,this.vz-=R*L)}const _=this.world.surfaceBelow(this.x,this.y+Bh,this.z);(this.y<=_||g&&this.vy<=0&&this.y-_<Bh)&&(this.y=_,this.vy<=0&&(this.vy=0,this.grounded=!0))}}}const Vt=(s,t,e)=>{const n=Kt(.5+.5*(t-s)/e);return t+(s-t)*n-e*n*(1-n)},an=(s,t,e)=>-Vt(-s,-t,e),nr=(s,t,e,n,i,r,o)=>Math.hypot(s-n,t-i,e-r)-o;function Ue(s,t,e,n,i,r,o,a,l){const c=(s-n)/o,h=(t-i)/a,u=(e-r)/l,f=Math.hypot(c,h,u),d=Math.hypot(c/o,h/a,u/l);return d<1e-9?-Math.min(o,a,l):f*(f-1)/d}function ve(s,t,e,n,i,r,o){const a=i[0]-n[0],l=i[1]-n[1],c=i[2]-n[2],h=s-n[0],u=t-n[1],f=e-n[2],d=Kt((h*a+u*l+f*c)/(a*a+l*l+c*c));return Math.hypot(h-a*d,u-l*d,f-c*d)-(r+(o-r)*d)}function wo(s,t,e,n,i,r,o,a,l,c){const h=Math.abs(s-n)-o+c,u=Math.abs(t-i)-a+c,f=Math.abs(e-r)-l+c;return Math.hypot(Math.max(h,0),Math.max(u,0),Math.max(f,0))+Math.min(Math.max(h,u,f),0)-c}function Ux(s,t,e,n){const i=Math.ceil((e[0]-t[0])/n)+1,r=Math.ceil((e[1]-t[1])/n)+1,o=Math.ceil((e[2]-t[2])/n)+1,a=new Float32Array(i*r*o).fill(1),l=(x,T,b)=>x+i*(T+r*b),c=6,h=c*n*.87*1.7+n*2;for(let x=0;x<o;x+=c)for(let T=0;T<r;T+=c)for(let b=0;b<i;b+=c){const R=s(t[0]+(b+c/2)*n,t[1]+(T+c/2)*n,t[2]+(x+c/2)*n),L=Math.abs(R)>h;for(let w=x;w<Math.min(x+c,o);w++)for(let y=T;y<Math.min(T+c,r);y++)for(let P=b;P<Math.min(b+c,i);P++)a[l(P,y,w)]=L?R:s(t[0]+P*n,t[1]+y*n,t[2]+w*n)}const u=new Int32Array(i*r*o).fill(-1),f=[],d=[],g=new Float32Array(8);for(let x=0;x<o-1;x++)for(let T=0;T<r-1;T++)for(let b=0;b<i-1;b++){let R=0;for(let U=0;U<8;U++)g[U]=a[l(b+(U&1),T+(U>>1&1),x+(U>>2))],g[U]<0&&(R|=1<<U);if(R===0||R===255)continue;let L=0,w=0,y=0,P=0;for(let U=0;U<8;U++)for(const z of[1,2,4]){if(U&z)continue;const B=U|z,q=g[U],V=g[B];if(q<0==V<0)continue;const Q=q/(q-V);L+=(U&1)+(z===1?Q:0),w+=(U>>1&1)+(z===2?Q:0),y+=(U>>2)+(z===4?Q:0),P++}u[l(b,T,x)]=f.length/3,f.push(t[0]+(b+L/P)*n,t[1]+(T+w/P)*n,t[2]+(x+y/P)*n)}const v=(x,T,b,R,L)=>{x<0||T<0||b<0||R<0||(L?d.push(x,b,T,x,R,b):d.push(x,T,b,x,b,R))};for(let x=1;x<o-1;x++)for(let T=1;T<r-1;T++)for(let b=1;b<i-1;b++){const R=a[l(b,T,x)]<0;R!==a[l(b+1,T,x)]<0&&v(u[l(b,T-1,x-1)],u[l(b,T,x-1)],u[l(b,T,x)],u[l(b,T-1,x)],!R),R!==a[l(b,T+1,x)]<0&&v(u[l(b-1,T,x-1)],u[l(b-1,T,x)],u[l(b,T,x)],u[l(b,T,x-1)],!R),R!==a[l(b,T,x+1)]<0&&v(u[l(b-1,T-1,x)],u[l(b,T-1,x)],u[l(b,T,x)],u[l(b-1,T,x)],!R)}const m=new Float32Array(f),p=new Float32Array(f.length),S=n*.6;for(let x=0;x<m.length;x+=3)for(let T=0;T<2;T++){const b=m[x],R=m[x+1],L=m[x+2];let w=s(b+S,R,L)-s(b-S,R,L),y=s(b,R+S,L)-s(b,R-S,L),P=s(b,R,L+S)-s(b,R,L-S);const U=Math.hypot(w,y,P)||1;if(w/=U,y/=U,P/=U,p[x]=w,p[x+1]=y,p[x+2]=P,T===0){const z=ie(s(b,R,L),-n*.5,n*.5);m[x]-=w*z,m[x+1]-=y*z,m[x+2]-=P*z}}const _=new xe;return _.setAttribute("position",new we(m,3)),_.setAttribute("normal",new we(p,3)),_.setIndex(d),_}const Nx=new _t(.1,.95,.85),Re=[Math.sin(.7),-Math.cos(.7),0],Rs=(s,t,e)=>[s[0]+t[0]*e,s[1]+t[1]*e,s[2]+t[2]*e],ii=[.178,1.425,-.005],xi=Rs(ii,Re,.285),is=Rs(xi,Re,.25),Fx=Rs(is,Re,.06),tc=[.092,.93,0],zs=[.105,.505,.008],vr=[.112,.095,-.018],Ox=[.128,.04,.12],Eo=[["hips",null,[0,.98,0],[0,.93,0],.13],["spine","hips",[0,1.08,0],[0,1.2,0],.11],["chest","spine",[0,1.24,0],[0,1.42,0],.13],["neck","chest",[0,1.48,-.01],[0,1.55,-.008],.05],["head","neck",[0,1.575,0],[0,1.75,0],.08],...[["L",1],["R",-1]].flatMap(([s,t])=>{const e=n=>[n[0]*t,n[1],n[2]];return[["upper"+s,"chest",e(ii),e(xi),.055],["fore"+s,"upper"+s,e(xi),e(is),.045],["fist"+s,"fore"+s,e(is),e(Fx),.04],["thigh"+s,"hips",e(tc),e(zs),.075],["shin"+s,"thigh"+s,e(zs),e(vr),.045],["foot"+s,"shin"+s,e(vr),e(Ox),.04]]})],Ta={arm:Re,thigh:kh(tc,zs),shin:kh(zs,vr)};function kh(s,t){const e=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],n=Math.hypot(...e);return e.map(i=>i/n)}function ef(s,t,e){let n=Ue(s,t,e,0,1.29,-.004,.158,.19,.104);return n=Vt(n,Ue(s,t,e,.068,1.345,.058,.078,.056,.046),.03),n=Vt(n,Ue(s,t,e,.105,1.29,-.035,.066,.14,.07),.04),n=Vt(n,Ue(s,t,e,0,1.1,0,.12,.17,.086),.06),n=Vt(n,ve(s,t,e,[0,1.475,-.018],[.15,1.44,-.012],.05,.048),.04),Vt(n,nr(s,t,e,.172,1.418,-.004,.064),.035)}function zx(s,t,e){const n=Math.abs(s);let i=ef(n,t,e);i=Vt(i,Ue(n,t,e,0,.965,-.004,.138,.1,.098),.05),i=Vt(i,Ue(n,t,e,.062,.925,-.055,.073,.08,.062),.03);let r=ve(n,t,e,tc,zs,.083,.054);return r=Vt(r,Ue(n,t,e,.105,.74,.028,.06,.17,.056),.03),r=Vt(r,ve(n,t,e,zs,vr,.052,.036),.03),r=Vt(r,Ue(n,t,e,.11,.365,-.03,.047,.115,.046),.03),r=Vt(r,Ue(n,t,e,.106,.515,.038,.034,.045,.026),.018),i=Vt(i,r,.028),e>0&&t>1&&t<1.26&&(i+=.0025*Math.exp(-(n*n)/9e-5)+.0018*Math.exp(-Math.pow(Math.sin((t-1.03)*45),2)*8)*Math.exp(-(n*n)/.004)),Vt(i,an(ve(n,t,e,[0,1.46,-.012],[0,1.545,-.008],.066,.06),t-1.532,.006),.012)}function Bx(s,t,e){let n=ef(s,t,e);return n=Vt(n,Ue(s,t,e,0,1.12,0,.145,.2,.108),.05),n}function kx(s,t,e){const n=Math.abs(s),i=Bx(n,t,e),r=t<1.055?.006:0,o=.003*Math.sin(t*62+n*30+Math.sin(e*40)*1.5)*Math.exp(-Math.pow((t-1.13)/.07,2));let a=Math.max(i-.026+r+o,-(i-.012));a=an(a,1-t,.008);const l=.036+.045*xr((t-1)/.44);e>-.03&&(a=an(a,Math.min(l-n,e+.03+.05),.008));const c=(n-ii[0])*Re[0]+(t-ii[1])*Re[1],h=.0035*Math.sin(c*110+e*35)*Math.exp(-Math.pow((c-.3)/.075,2))+.0025*Math.sin(c*90-e*50)*Math.exp(-Math.pow((c-.47)/.04,2));let u=ve(n,t,e,ii,xi,.069,.058);u=Vt(u,ve(n,t,e,xi,Rs(xi,Re,.2),.058,.05),.02)+h,u=Vt(u,ve(n,t,e,Rs(xi,Re,.205),Rs(xi,Re,.235),.041,.04),.006),a=Vt(a,u,.02);const f=(t-1.47)/.085,d=.079+.012*f;let g=Math.abs(Math.hypot(n,e+.012)-d)-.0095;return g=an(an(g,t-1.536+e*.12,.006),1.455-t,.006),g=an(g,Math.min(.05-n,e),.008),Vt(a,g,.014)}const xr=s=>Math.max(0,Math.min(1,s));function Hx(s,t,e){const i=Math.abs(s)-is[0],r=t-is[1],o=i*Re[0]+r*Re[1],a=-i*Re[1]+r*Re[0];let l=wo(o,a,e,.055,.002,0,.042,.02,.041,.016);for(let c=0;c<4;c++){const h=.031-c*.0207,u=c===1?.004:c===3?-.005:0;l=Vt(l,ve(o,a,e,[.092+u,.012,h],[.09+u,-.02,h],.0125,.0115),.005),l=Vt(l,ve(o,a,e,[.09+u,-.022,h],[.05,-.03,h],.0112,.01),.004)}return l=Vt(l,ve(o,a,e,[.02,-.004,.038],[.06,-.026,.044],.014,.0125),.008),l=Vt(l,ve(o,a,e,[.06,-.026,.044],[.078,-.04,.022],.0125,.011),.005),l=Vt(l,wo(o,a,e,.078,.021,0,.018,.006,.036,.004),.003),Vt(l,ve(o,a,e,[-.05,0,0],[.015,0,0],.031,.031),.012)}function Vx(s,t,e){const n=Math.abs(s);let i=an(ve(n,t,e,[.108,.36,-.012],vr,.064,.05),t-.335+e*.35,.008);i=Vt(i,ve(n,t,e,[.112,.07,-.035],[.114,.075,-.02],.05,.05),.02),i=Vt(i,ve(n,t,e,[.114,.07,0],[.13,.045,.125],.05,.043),.025);const r=n-.114-.1*Math.max(0,e);return i=Vt(i,wo(r,t,e,0,.018,.045,.05,.018,.133,.014),.004),i=Vt(i,wo(n,t,e,.108,.24,.045-(t-.24)*-.06,.026,.085,.012,.01),.006),an(i,-t,.004)}const Cs=[.0315,1.683,.0705],wl=.0135;function mi(s,t,e){const n=Math.abs(s);let i=Ue(n,t,e,0,1.705,-.01,.0755,.094,.095);i=Vt(i,Ue(n,t,e,0,1.64,.02,.06,.066,.068),.035),i=Vt(i,ve(n,t,e,[.054,1.628,0],[.02,1.588,.058],.014,.016),.03),i=Vt(i,nr(n,t,e,0,1.588,.068,.017),.022),i=Vt(i,nr(n,t,e,.045,1.657,.05,.02),.025),i=an(i,-Ue(n,t,e,.033,1.684,.099,.021,.013,.02),.014),i=Vt(i,ve(n,t,e,[.012,1.7,.08],[.05,1.705,.063],.0085,.007),.014),i=Vt(i,ve(n,t,e,[0,1.692,.082],[0,1.652,.1],.0068,.0108),.01),i=Vt(i,Ue(n,t,e,.0145,1.6475,.0915,.0095,.0085,.011),.007),i=an(i,-nr(n,t,e,.0085,1.6405,.098,.0042),.004);let r=nr(n,t,e,Cs[0],Cs[1],Cs[2],wl+.0018);r=an(r,-Ue(n,t-(n-.0315)*.12,e,.032,1.6825,.09,.0125,.0058,.02),.0015),i=Vt(i,r,.004),i=Vt(i,Ue(n,t,e,0,1.614,.072,.032,.02,.018),.012),i=Vt(i,ve(n,t,e,[.004,1.6215,.0885],[.0225,1.6155,.079],.0058,.0028),.004),i=Vt(i,ve(n,t,e,[0,1.6085,.0885],[.0195,1.6135,.0795],.0066,.003),.004),i=an(i,-ve(n,t,e,[0,1.6148,.0965],[.0245,1.6148,.083],.0017,.0014),.0025);const o=e+.012+(n-.075)*.7;let a=Ue(n,t,o,.0785,1.672,0,.0085,.029,.018);a=an(a,-Ue(n,t,o,.0865,1.674,.002,.006,.019,.0105),.004),i=Vt(i,a,.006);let l=ve(n,t,e,[0,1.47,-.014],[0,1.62,-.016],.053,.05);return l=Vt(l,ve(n,t,e,[.014,1.48,.032],[.052,1.62,-.02],.011,.012),.016),Vt(i,l,.018)}function Gx(s,t,e){const n=1.752+.012*xr((e-.04)/.04)+.01*xr((-e-.04)/.05),i=Ue(s,t,e,0,1.707,-.011,.0775,.098,.0965);return an(i-.0012*Math.sin(s*500)*Math.sin(e*500),n-t,.006)}function Wx(){const s=gr(12),t=[],e=new A,n=new A,i=new A,r=.002,o=[];for(let a=0;a<9;a++)for(let l=0;l<8;l++){const c=-.056+a*.0135+(s()-.5)*.008,h=-.082+l*.0205+(s()-.5)*.01,u=1-(c/.0755)**2-((h+.01)/.095)**2;u>.27&&o.push([c,1.705+.094*Math.sqrt(u),h])}for(const[a,l,c]of o){const h=xr((c+.01)/.07),u=xr((a+.01)/.05);let f=.092+.052*h+.02*s()-.022*u;c<-.045&&(f-=.02);const d=.0056+.0016*s(),g=13,v=f/g,m=[];e.set(a,l-.003,c),n.set(a*4-.25,1.5+.5*s(),c*3+.1).normalize();const p=new A(-.85+.6*h*s()+.25*h,0,-.3+1.5*h+(s()-.5)*.5).normalize();for(let y=0;y<=g;y++){m.push(e.clone());const P=y/g;n.addScaledVector(p,.4*(1-P)**2+.02),n.y-=.24+.62*P,n.x+=(s()-.5)*.16,n.z+=(s()-.5)*.16,n.normalize(),e.addScaledVector(n,v);const U=mi(e.x,e.y,e.z)-d-.002-.006*Math.sin(P*3.1)*s();U<0&&y>0&&(i.set(mi(e.x+r,e.y,e.z)-mi(e.x-r,e.y,e.z),mi(e.x,e.y+r,e.z)-mi(e.x,e.y-r,e.z),mi(e.x,e.y,e.z+r)-mi(e.x,e.y,e.z-r)).normalize(),e.addScaledVector(i,-U),n.addScaledVector(i,.25).normalize())}const S=new ql(m),_=34,x=8,T=new Do(S,_,1,x,!1),b=T.attributes.position,R=T.attributes.normal,L=new Float32Array(b.count),w=s()*6;for(let y=0;y<b.count;y++){const P=Math.floor(y/(x+1)),U=P/_,z=y%(x+1)/x*Math.PI*2;S.getPointAt(U,e);const B=d*(1-.3*U)*(1+.17*Math.sin(z+U*f*620+w)+.08*Math.sin(U*60+w))*(U>.93?Math.sqrt(Math.max(0,1-((U-.93)/.07)**2)):1);b.setXYZ(y,e.x+R.getX(y)*B,e.y+R.getY(y)*B,e.z+R.getZ(y)*B),L[y]=U*U}T.computeVertexNormals(),T.deleteAttribute("uv"),T.setAttribute("aSway",new we(L,1)),t.push(T)}return Gn(t)}const Xx={suit:["hips","spine","chest","neck","thighL","thighR","shinL","shinR","upperL","upperR"],jacket:["hips","spine","chest","upperL","upperR","foreL","foreR"],glove:["foreL","foreR","fistL","fistR"],boot:["shinL","shinR","footL","footR"],head:["chest","neck","head"],hair:["head"],locs:["head"]};function qx(s,t){const e=s.attributes.position,n=e.count,i=new Uint16Array(n*4),r=new Float32Array(n*4),o=Xx[t].map(l=>{const c=Eo.findIndex(h=>h[0]===l);return{i:c,b:Eo[c]}}),a=t==="glove"||t==="boot"?.012:.024;for(let l=0;l<n;l++){const c=e.getX(l),h=e.getY(l),u=e.getZ(l),f=[];for(const{i:v,b:m}of o){const p=m[0].endsWith("L")?1:m[0].endsWith("R")?-1:0;if(p&&c*p<-.012)continue;let S=ve(c,h,u,m[2],m[3],m[4],m[4]);t==="jacket"&&m[0].startsWith("upper")&&(S+=Math.max(0,.15-Math.abs(c))*1.2),t==="jacket"&&m[0]==="hips"&&(S+=.02),t==="head"&&m[0]==="head"&&(S-=Math.max(0,h-1.585)*1.5),t==="suit"&&m[0].startsWith("thigh")&&(S+=Math.max(0,h-.93)*1.2),f.push([v,S])}let d=1/0;for(const v of f)d=Math.min(d,v[1]);for(const v of f)v[1]=Math.exp(-(v[1]-d)/a);f.sort((v,m)=>m[1]-v[1]),f.length=Math.min(4,f.length);let g=0;for(const v of f)g+=v[1];f.forEach((v,m)=>{i[l*4+m]=v[0],r[l*4+m]=v[1]/g})}return s.setAttribute("skinIndex",new we(i,4)),s.setAttribute("skinWeight",new we(r,4)),s}const Yx="varying vec3 vRest; varying vec3 vRestN; uniform float uWind; uniform float uTime;",$x="vRest = position; vRestN = normal;",jx=`uniform sampler2D uLetters; varying vec3 vRest; varying vec3 vRestN; uniform float uPower; uniform vec3 uGlow;
float band(float x, float w, float aa){ return 1. - smoothstep(w, w + aa, abs(x)); }`;function Kx(){const s=document.createElement("canvas");s.width=s.height=1024;const t=s.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.globalCompositeOperation="lighter";const e=[[215,400],[440,400],[440,478],[404,478],[512,770],[620,478],[584,478],[584,400],[809,400],[809,478],[748,478],[578,930],[446,930],[276,478],[215,478]];for(const[i,r]of[["#f00",46],["#0f0",0]])t.fillStyle=t.strokeStyle=i,t.lineWidth=r,t.beginPath(),e.forEach(([o,a],l)=>l?t.lineTo(o,a):t.moveTo(o,a)),t.closePath(),t.fill(),r&&t.stroke(),t.font="900 176px Rockwell, 'Rockwell Extra Bold', 'Roboto Slab', Georgia, serif",t.lineWidth=r*.62,[..."VARSITY"].forEach((o,a)=>{const l=(a-3)*.2;t.save(),t.translate(512+Math.sin(l)*740,965-Math.cos(l)*740),t.rotate(l),t.fillText(o,0,0),r&&t.strokeText(o,0,0),t.restore()});const n=new Hl(s);return n.anisotropy=8,n}function Zx(s){s.uLetters={value:Kx()};const t=(e,n,i="")=>yi(new yl(e),{vertexHead:Yx,vertex:$x+i,head:jx,body:n,uniforms:s});return{skin:t({color:4992544,roughness:.52,sheen:.35,sheenRoughness:.5,sheenColor:new _t(8014388),specularIntensity:.55},`
      vec3 p = vRest; float ax = abs(p.x);
      float lips = smoothstep(.0105, .006, length(vec2(max(ax - .013, 0.), (p.y - 1.6145) * 1.0))) * step(.076, p.z);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.21, .072, .06), lips * .75); roughnessFactor = mix(roughnessFactor, .38, lips);
      float bx = ax - .031, by = p.y - (1.7065 + bx * .12 - bx * bx * 9.);
      float brow = smoothstep(.0042, .0022, abs(by) + max(bx, 0.) * .06) * smoothstep(.0225, .018, abs(bx)) * step(.03, p.z);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .008, .007), brow * .95);
      // The fade: hair shaved closer towards the ears and neck.
      float line = 1.752 - smoothstep(.052, .066, ax) * (.05 + .035 * smoothstep(.045, .03, p.z)) - smoothstep(-.02, -.07, p.z) * .085;
      float fade = smoothstep(line - .004, line + .045, p.y) * smoothstep(.0665, .0655, p.z * step(ax, .06) + .0);
      fade = max(fade, smoothstep(line, line + .04, p.y) * smoothstep(.05, .06, ax) * step(p.z, .052));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.014, .011, .010), clamp(fade, 0., 1.) * .93); roughnessFactor = mix(roughnessFactor, .85, clamp(fade, 0., 1.));
      diffuseColor.rgb *= .94 + .1 * noise2(p.xy * 60.) ;`),hair:t({color:854537,roughness:.78,sheen:.4,sheenColor:new _t(3811874)},""),locs:yi(new yl({color:1182729,roughness:.72,sheen:.5,sheenColor:new _t(4862502)}),{uniforms:s,vertexHead:"attribute float aSway; uniform float uWind; uniform float uTime; varying float vTip;",vertex:"vTip = aSway; transformed += aSway * vec3(sin(uTime * 2.1 + position.z * 60.) * .0025 + uWind * .007 * sin(uTime * 23. + position.x * 90.), uWind * (.022 + .008 * sin(uTime * 27. + position.z * 80.)), uWind * .006 * sin(uTime * 19. + position.x * 70.));",head:"varying float vTip;",body:"diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.030, .017, .010), vTip * .7);"}),suit:t({color:1382431,roughness:.58,metalness:.05,clearcoat:.15,clearcoatRoughness:.6},`
      vec3 p = vRest; float ax = abs(p.x);
      float weave = noise2(vec2(atan(p.x, p.z) * 90., p.y * 420.)); diffuseColor.rgb *= .85 + .3 * weave;
      // Panels at the flanks and thighs, seams between, two lit lines.
      float panel = smoothstep(.0, .004, ax - (.118 + .03 * sin(p.y * 9.)));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.045, .05, .062), panel * .9);
      float seam = band(ax - (.118 + .03 * sin(p.y * 9.)), .0011, .0012);
      diffuseColor.rgb *= 1. - .7 * seam;
      float v = band(p.y - 1.30 - ax * .75, .0022, .0014) * step(ax, .1) * step(.04, p.z);
      float knee = band(p.y - .60 + (ax - .105) * .8, .002, .0014) * step(.02, p.z);
      float lit = max(v, knee);
      diffuseColor.rgb = mix(diffuseColor.rgb, uGlow * .5, lit); totalEmissiveRadiance += uGlow * lit * (.7 + 2.2 * uPower);
      float belt = band(p.y - .985, .016, .001); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.05, .036, .022), belt); roughnessFactor = mix(roughnessFactor, .4, belt);
      float buckle = belt * step(ax, .024) * step(0., p.z); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .43, .16), buckle); metalnessFactor = mix(metalnessFactor, .9, buckle);`),jacket:t({color:13198858,roughness:.5,clearcoat:.25,clearcoatRoughness:.45,side:on},`
      vec3 p = vRest; float ax = abs(p.x);
      float t = (ax - ${ii[0]}) * ${Re[0].toFixed(4)} + (p.y - ${ii[1]}) * ${Re[1].toFixed(4)};
      float across = -(ax - ${ii[0]}) * ${Re[1].toFixed(4)} + (p.y - ${ii[1]}) * ${Re[0].toFixed(4)};
      float sleeve = smoothstep(.0, .003, ax - .168 - .10 * max(0., p.y - 1.40) + .16 * max(0., 1.36 - p.y) * step(.12, ax));
      sleeve *= smoothstep(-.088, -.085, across);
      float seam = step(-.088, across) * band(ax - .168 - .10 * max(0., p.y - 1.40) + .16 * max(0., 1.36 - p.y), .0012, .0012) * step(.12, ax);
      float grain = noise2(p.xy * 520. + p.z * 300.), nap = noise2(p.xy * 1500. + p.z * 900.);
      vec3 wool = diffuseColor.rgb * (.80 + .22 * grain + .2 * nap), cream = vec3(.80, .72, .57), ink = vec3(.024, .026, .034);
      // Wool body, leather sleeves.
      vec3 hide = cream * (.86 + .16 * fbm2(vec2(t * 60., across * 60. + p.z * 45.)));
      vec3 c = mix(wool, hide, sleeve); roughnessFactor = mix(.95, .36, sleeve);
      c *= 1. - .65 * seam;
      // Striped knit at hem, cuffs and collar.
      float hem = (1. - smoothstep(1.052, 1.055, p.y)) * (1. - sleeve), cuff = step(.475, t) * sleeve, neck = step(p.z > .0 ? 1.44 : 1.484, p.y) * (1. - smoothstep(.0985, .0995, length(vec2(ax, p.z + .012))));
      float ribs = hem * (.5 + .5 * sin(atan(p.x, p.z) * 150.)) + cuff * (.5 + .5 * sin(atan(across, p.z) * 46.)) + neck * (.5 + .5 * sin(atan(p.x, p.z + .012) * 90.));
      float knit = max(max(hem, cuff), neck);
      float stripe = max(hem * max(band(p.y - 1.037, .0045, .001), band(p.y - 1.018, .0045, .001)), cuff * max(band(t - .488, .0038, .001), band(t - .503, .0038, .001)));
      stripe = max(stripe, neck * max(band(p.y - 1.522 + p.z * .12, .0035, .001), band(p.y - 1.506 + p.z * .12, .0035, .001)));
      c = mix(c, mix(ink, cream, stripe) * (.55 + .55 * ribs), knit); roughnessFactor = mix(roughnessFactor, .95, knit);
      float body = (1. - sleeve) * (1. - knit);
      // Snaps down one edge, cream welts on the pockets.
      float edge = .036 + .045 * clamp((p.y - 1.) / .44, 0., 1.), front = step(.03, p.z);
      c *= 1. - .5 * band(ax - edge - .021, .0009, .0009) * front * body;
      float snap = 1. - smoothstep(.0052, .0060, length(vec2(p.x - edge - .011, mod(p.y - 1.085, .062) - .031))); snap *= front * step(1.085, p.y) * step(p.y, 1.457) * step(0., p.x);
      c = mix(c, vec3(.72, .66, .52), snap); metalnessFactor = mix(metalnessFactor, .85, snap); roughnessFactor = mix(roughnessFactor, .3, snap);
      vec2 w = vec2(ax - .112, p.y - 1.135); w = mat2(.88, .47, -.47, .88) * w; float welt = step(abs(w.x), .0062) * step(abs(w.y), .037) * front * body; c = mix(c, cream * (.8 + .2 * grain), welt); c *= 1. - .6 * band(abs(w.x) - .0066, .0008, .0008) * step(abs(w.y), .038) * front * body;
      // VARSITY and the big V across his back; a V on his chest.
      vec2 back = vec2(-p.x, p.y - 1.262) / .232 + .5, chest = vec2(p.x - .1215, p.y - 1.338) / .084 + vec2(.5, .35);
      vec2 l = vec2(0.);
      if (p.z < -.02 && all(lessThan(abs(back - .5), vec2(.5)))) l = texture2D(uLetters, back).rg;
      if (p.z > .02 && p.x > 0. && chest.y < .622 && chest.x < .82 && all(lessThan(abs(chest - .5), vec2(.5)))) l = texture2D(uLetters, chest).rg;
      l = smoothstep(.35, .65, l) * body; float pile = .72 + .5 * noise2(p.xy * 700.);
      c = mix(c, ink * 1.4, l.r); c = mix(c, cream * pile, l.g); roughnessFactor = mix(roughnessFactor, 1., l.r);
      totalEmissiveRadiance += uGlow * l.g * max(uPower - .15, 0.) * .55;
      if (!gl_FrontFacing) c = vec3(.16, .06, .012);
      diffuseColor.rgb = c;`,`
      float hemW = smoothstep(1.2, 1.0, position.y) * step(abs(position.x), .19);
      transformed += normal * hemW * uWind * (.012 + .010 * sin(uTime * 31. + position.x * 40.) + .006 * sin(uTime * 47. + position.z * 60.));`),glove:t({color:1513759,roughness:.5,metalness:.1},`
      vec3 p = vRest; float ax = abs(p.x); vec2 w = vec2(ax - ${is[0].toFixed(4)}, p.y - ${is[1].toFixed(4)});
      float hot = max(uPower - .1, 0.); float a = dot(w, vec2(${Re[0].toFixed(4)}, ${Re[1].toFixed(4)})), n = dot(w, vec2(${(-Re[1]).toFixed(4)}, ${Re[0].toFixed(4)}));
      float plate = step(.0225, n) * step(.058, a) * step(a, .098);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .43, .16), plate); metalnessFactor = mix(metalnessFactor, .9, plate); roughnessFactor = mix(roughnessFactor, .3, plate);
      float line = band(a - .034, .0028, .001); float veins = smoothstep(.62, .7, noise2(vec2(a, p.z) * 90.)) * step(.02, a);
      totalEmissiveRadiance += uGlow * (line * (.6 + 2.5 * hot) + (veins * 1.8 + .22) * hot * step(.0, a));`),boot:t({color:1645345,roughness:.46,metalness:.05},`
      vec3 p = vRest; float ax = abs(p.x);
      float sole = 1. - smoothstep(.030, .032, p.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .64, .5), sole); roughnessFactor = mix(roughnessFactor, .8, sole);
      float plate = step(.048, p.z) * step(.13, p.y) * step(p.y, .33) * step(abs(ax - .108), .0275); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.70, .30, .03), plate);
      float cuff = band(p.y + p.z * .35 - .318, .009, .001); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.70, .30, .03), cuff);
      float line = band(p.y - .043, .0022, .001); totalEmissiveRadiance += uGlow * line * (.5 + 1.6 * uPower);`)}}function Jx(){const s={uPower:{value:0},uGlow:{value:Nx.clone()},uWind:{value:0},uTime:{value:0}},t=Zx(s),e=new Be,n={},i=[];for(const[l,c,h]of Eo){const u=new Pu;u.name=l,n[l]=u,i.push(u);const f=c?Eo.find(d=>d[0]===c)[2]:[0,0,0];u.position.set(h[0]-f[0],h[1]-f[1],h[2]-f[2]),(c?n[c]:e).add(u)}e.updateMatrixWorld(!0);const r=new Bl(i),o=[["head",mi,[-.1,1.475,-.12],[.1,1.81,.125],.0027,t.skin],["hair",Gx,[-.1,1.735,-.12],[.1,1.82,.105],.0028,t.hair],["locs",null,null,null,0,t.locs],["suit",zx,[-.26,.2,-.15],[.26,1.56,.15],.0075,t.suit],["jacket",kx,[-.6,.98,-.16],[.6,1.58,.16],.0062,t.jacket],["glove",Hx,[.44,.86,-.07],[.64,1.1,.08],.0032,t.glove],["boot",Vx,[.03,-.01,-.11],[.2,.36,.2],.0042,t.boot]];for(const[l,c,h,u,f,d]of o){const g=l==="glove"||l==="boot",v=c?Ux(c,h,u,f):Wx();for(const m of g?[v,Qx(v)]:[v]){const p=new gd(qx(m,l),d);p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,e.add(p),p.bind(r,new Gt)}}const a=yi(new yl({color:15854564,roughness:.18,clearcoat:1}),{vertexHead:"varying vec3 vEye;",vertex:"vEye = position;",head:"varying vec3 vEye; uniform float uPower; uniform vec3 uGlow;",uniforms:s,body:`float r = length(vEye.xy) / ${wl}; float hot = max(uPower - .4, 0.) * 1.6; float iris = 1. - smoothstep(.47, .52, r); float pupil = 1. - smoothstep(.19, .23, r);
      if (vEye.z < 0.) { iris = 0.; pupil = 0.; }
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.10, .045, .02), vec3(.02, .01, .006), smoothstep(.36, .5, r)), iris);
      totalEmissiveRadiance += uGlow * iris * hot * 1.4; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.004), pupil);`});for(const l of[1,-1]){const c=new Yt(new _n(wl,24,18),a);c.position.set(Cs[0]*l,Cs[1]-1.575,Cs[2]),n.head.add(c)}return{root:e,bones:n,uniforms:s}}function Qx(s){const t=s.clone(),e=t.attributes.position,n=t.attributes.normal,i=t.index.array;for(let r=0;r<e.count;r++)e.setX(r,-e.getX(r)),n.setX(r,-n.getX(r));for(let r=0;r<i.length;r+=3)[i[r],i[r+1]]=[i[r+1],i[r]];return t}const On={idle:{uR:[.2,-1,.02],fR:[.06,-1,.3],uL:[.2,-1,.02],fL:[.06,-1,.3],tR:[.1,-1,.04],sR:[.02,-1,-.03],tL:[.1,-1,-.02],sL:[.03,-1,-.06]},hover:{uR:[.6,-.85,-.12],fR:[.35,-.85,.45],uL:[.6,-.85,-.12],fL:[.35,-.85,.45],tR:[.1,-1,.5],sR:[0,-.75,-.65],tL:[.1,-1,.04],sL:[.03,-1,-.22]},cruise:{uR:[.36,-1,-.1],fR:[.12,-1,0],uL:[.36,-1,-.1],fL:[.12,-1,0],tR:[.05,-1,0],sR:[0,-1,-.06],tL:[.05,-1,.05],sL:[0,-1,-.2]},boost:{uR:[.12,1,.38],fR:[-.05,1,.12],uL:[.3,-1,-.1],fL:[.1,-1,.02],tR:[.04,-1,0],sR:[0,-1,-.04],tL:[.04,-1,.12],sL:[0,-1,-.35]},sonic:{uR:[.1,1,.34],fR:[-.1,1,.08],uL:[.1,1,.34],fL:[-.1,1,.08],tR:[.02,-1,0],sR:[0,-1,-.03],tL:[.02,-1,0],sL:[0,-1,-.03]},brake:{uR:[.9,-.25,.35],fR:[.5,.3,.8],uL:[.9,-.25,.35],fL:[.5,.3,.8],tR:[.2,-.8,.6],sR:[.05,-.9,.1],tL:[.2,-.9,.35],sL:[.05,-1,0]},jump:{uR:[.7,-.6,-.2],fR:[.5,-.5,.5],uL:[.7,-.6,-.2],fL:[.5,-.5,.5],tR:[.12,-.8,.6],sR:[0,-.9,-.4],tL:[.12,-1,.1],sL:[0,-.9,-.4]},carry:{uR:[.42,1,.12],fR:[-.05,1,.05],uL:[.42,1,.12],fL:[-.05,1,.05]},slam:{uR:[.15,-.9,.6],fR:[-.1,-1,.25],uL:[.9,.5,-.3],fL:[.5,.9,-.2],tR:[.15,-.5,.9],sR:[0,-1,-.35],tL:[.15,-1,-.2],sL:[.05,-.6,-.8]},crouch:{uR:[.12,-1,.35],fR:[-.05,-1,.2],uL:[.8,-.1,-.55],fL:[.6,.1,-.8],tR:[.25,-.12,1],sR:[.05,-1,-.12],tL:[.2,-1,.1],sL:[.05,-.12,-1]}},El=["uR","fR","uL","fL","tR","sR","tL","sL"],Hh={u:"upper",f:"fore",t:"thigh",s:"shin"},go={};for(const s of El){const t=s[1]==="L"?1:-1,e=s[0]==="t"?Ta.thigh:s[0]==="s"?Ta.shin:Ta.arm;go[s]=new A(e[0]*t,e[1],e[2]).normalize()}const ki=new A,t_=new A,no=new je,Vh=new je,e_=new je,io=new Mn,Aa=new A(1,0,0),Gh=new A(0,1,0),Wh=new A(0,0,1);class n_{constructor(){const{root:t,bones:e,uniforms:n}=Jx();this.object=new Be,this.turn=new Be,this.turn.rotation.y=Math.PI,this.root=t,t.position.y=-.98,this.object.add(this.turn),this.turn.add(t),this.bones=e,this.uniforms=n,this.now=Object.fromEntries(El.map(i=>[i,go[i].clone()])),this.lean=this.roll=this.drop=this.chestYaw=this.chestPitch=this.headPitch=this.headYaw=this.power=this.stride=this.time=0,this.punch=null,this.aimHold={L:0,R:0},this.aimPoint=new A}swing(t,e=0){this.punch={side:t,kind:e,t:0}}aimWith(t,e){this.aimHold[t]=Math.max(this.aimHold[t],e)}fist(t,e){return this.bones["fist"+t].localToWorld(e.set(t==="L"?.045:-.045,-.055,0))}update(t,e,n){this.time+=t;const i=this.time,r=b=>pn(b,t),o={},a=(b,R)=>{for(const L in b){const w=o[L]??[0,0,0],y=b[L];o[L]=[0,1,2].map(P=>w[P]+(y[P]-w[P])*R)}};let l=0,c=0,h=0,u=0,f=0,d=0,g=9,v=0;if(e.mode==="air"){const b=ni(7,34,e.speed);a(On.hover,1),a(On.cruise,b),e.gear>0&&a(e.gear>1?On.sonic:On.boost,b),e.braking&&a(On.brake,ni(4,16,e.speed));const R=Math.sin(i*1.7)*.06*(1-b);o.uR[2]+=R,o.uL[2]-=R,o.tL[2]+=R;const L=Math.sin(i*13)*.035*b;o.sR[2]+=L,o.sL[2]-=L,l=e.braking?-16*ni(4,20,e.speed):b*(80-e.pathAngle)+(1-b)*ie(e.speed*.7,0,14),e.reverse&&(l=-9),c=ie(-e.strafe*1.3-e.yawRate*.16*b,-58,58),d=-ie(l*.92,-20,78)*b,v=.75}else if(e.mode==="slam")a(On.slam,1),l=24,g=16,v=.6;else if(e.mode==="crouch")a(On.crouch,1),h=-.43,u=34,l=8,d=-14,g=22,v=0;else if(!e.grounded)a(On.jump,1),u=8,v=.45;else{a(On.idle,1);const b=ni(5,13,e.speed),R=Kt(e.speed/2.5),L=Math.sin(i*1.8);if(o.uR[0]+=L*.012,o.uL[0]+=L*.012,u=L*.6,R>.01){this.stride+=t*ue(5.2+e.speed*.9,8.5+e.speed*.5,b);for(const[w,y]of[["R",0],["L",Math.PI]]){const P=this.stride+y,U=Math.sin(P),z=U*ue(.42,.98,b)+.12*b,B=ue(.12,.35,b)+Math.max(0,Math.cos(P))*ue(.65,1.65,b),q=-U*ue(.35,.95,b),V=ue(.35,1.65,b);a({["t"+w]:[.07,-Math.cos(z),Math.sin(z)],["s"+w]:[.02,-Math.cos(z-B),Math.sin(z-B)],["u"+w]:[.2,-Math.cos(q),Math.sin(q)],["f"+w]:[-.05*b,-Math.cos(q+V),Math.sin(q+V)]},R)}h=(Math.abs(Math.cos(this.stride))*.06-.045)*ue(.5,1,b)*R,f=Math.sin(this.stride)*7*R,l=b*13,g=26,d=-b*8}}e.carrying&&(a(On.carry,1),u*=.3),e.mode==="air"&&e.speed<25&&(u-=e.look*.15);const m=(b,R)=>{R.copy(this.aimPoint).sub(n).normalize().applyQuaternion(no.copy(this.object.quaternion).invert()),R.set(-R.x,R.y,-R.z);const L=b==="L"?1:-1;return[R.x*L+.04,R.y,R.z]};let p=0,S=null;for(const b of["L","R"]){if(this.aimHold[b]-=t,this.aimHold[b]<=0||e.carrying)continue;const R=m(b,ki);o["u"+b]=R,o["f"+b]=R,p=1,S=(S??"")+b}if(this.punch){const b=this.punch,R=m(b.side,ki);b.t+=t;const L=b.side==="L"?1:-1,w=ni(.03,.11,b.t)*(1-ni(.2,.36,b.t)),y=[.5,-.5,-.7],P=b.kind===2?[R[0],R[1]+.7,R[2]]:R;o["u"+b.side]=y.map((U,z)=>U+(P[z]-U)*w),o["f"+b.side]=[.1,-.1,1].map((U,z)=>U+(P[z]-U)*w),f+=-L*(w*44-14),g=34,p=Math.max(p,.8),b.t>.36&&(this.punch=null)}for(const b of El){const R=o[b],L=b[1]==="L"?1:-1;ki.set(R[0]*L,R[1],R[2]).normalize(),ki.dot(this.now[b])<-.8&&(ki.z+=.8);const w=b[0]==="u"||b[0]==="f";this.now[b].lerp(ki,r(w&&S?.includes(b[1])?30:g)).normalize()}this.lean=ue(this.lean,l,r(e.mode==="air"?5.5:12)),this.roll=ue(this.roll,c,r(4.5)),this.drop=ue(this.drop,h,r(g)),this.chestYaw=ue(this.chestYaw,f,r(g)),this.chestPitch=ue(this.chestPitch,u,r(10)),this.headPitch=ue(this.headPitch,d,r(8)),this.power=ue(this.power,Math.max(p,e.power??0,e.mode==="air"?.12+.22*e.gear:.05),r(p?18:3));const _=e.mode==="air"?Math.sin(i*1.9)*.05*(1-ni(4,20,e.speed)):0;this.object.position.copy(n),this.object.position.y+=_,this.object.quaternion.setFromAxisAngle(Gh,-e.heading*oe).multiply(no.setFromAxisAngle(Aa,-this.lean*oe)).multiply(Vh.setFromAxisAngle(Wh,this.roll*oe)),e.mode==="air"&&this.lean>30&&this.object.quaternion.setFromAxisAngle(Gh,-e.heading*oe).multiply(Vh.setFromAxisAngle(Wh,this.roll*oe)).multiply(no.setFromAxisAngle(Aa,-this.lean*oe)),this.root.position.y=-.98+this.drop;const x=this.bones;x.spine.quaternion.setFromEuler(io.set(this.chestPitch*.5*oe,this.chestYaw*.4*oe,0)),x.chest.quaternion.setFromEuler(io.set(this.chestPitch*.5*oe,this.chestYaw*.6*oe,0)),x.neck.quaternion.setFromEuler(io.set(this.headPitch*.4*oe,-this.chestYaw*.4*oe,0)),x.head.quaternion.setFromEuler(io.set(this.headPitch*.6*oe,-this.chestYaw*.5*oe,0));const T=e_.copy(x.spine.quaternion).multiply(x.chest.quaternion).invert().clone();for(const b of["L","R"])this.point("u"+b,"f"+b,b,this.punch||S?.includes(b)||e.carrying?T:null),this.point("t"+b,"s"+b,b,null),x["foot"+b].quaternion.setFromAxisAngle(Aa,v);this.uniforms.uPower.value=this.power,this.uniforms.uTime.value=i,this.uniforms.uWind.value=Kt(e.speed/60),this.object.updateMatrixWorld(!0)}point(t,e,n,i){const r=ki.copy(this.now[t]),o=t_.copy(this.now[e]);i&&(r.applyQuaternion(i),o.applyQuaternion(i));const a=this.bones[Hh[t[0]]+n].quaternion.setFromUnitVectors(go[t],r);o.applyQuaternion(no.copy(a).invert()),this.bones[Hh[e[0]]+n].quaternion.setFromUnitVectors(go[e],o)}}const Se=new _t(.12,1,.86),ec=new _t(1,.16,.06),wi=new _t(1,.45,.12),Ra=new _t(.16,.15,.15),i_=new _t(.55,.5,.44),Wi=new _t(1,1,1),Xh=new Gt,qh=new je,ze=new A,fn=new A,Yh=new A,Tl=new A(0,0,1),$h=new Gt().makeScale(0,0,0),Pe=s=>(Math.random()-.5)*2*s;class jh{constructor(t,e,n){this.n=e,this.next=0,this.p=Array.from({length:e},()=>({life:0}));const i=this.g=new xe;this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e);for(const[o,a,l]of[["position",this.pos,3],["aColor",this.col,4],["aSize",this.size,1]])i.setAttribute(o,new we(a,l).setUsage(xo));this.material=new De({transparent:!0,depthWrite:!1,blending:n?Ji:ji,uniforms:{uScale:{value:800}},vertexShader:"attribute vec4 aColor; attribute float aSize; varying vec4 vC; varying float vS; uniform float uScale; void main(){ vC = aColor; vS = aSize; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = aColor.a <= 0. ? 0. : min(900., aSize * uScale / max(.4, -p.z)); }",fragmentShader:n?"varying vec4 vC; void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = pow(max(0., 1. - r), 2.2); gl_FragColor = vec4(vC.rgb * (1. + 2.5 * a), a * vC.a); }":`${Uo} varying vec4 vC; varying float vS; void main(){ vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; float a = smoothstep(1., .15, r + .55 * fbm2(q * 5. + vC.rg * 40. + floor(vS * 3.))); gl_FragColor = vec4(vC.rgb * (.75 + .5 * (.5 - q.y)), a * vC.a); }`});const r=new Ed(i,this.material);r.frustumCulled=!1,r.renderOrder=n?6:5,t.add(r)}add(t,e,n,i,r,o={}){const a=this.p[this.next=(this.next+1)%this.n];a.x=t.x,a.y=t.y,a.z=t.z,a.vx=e.x,a.vy=e.y,a.vz=e.z,a.r=n.r,a.g=n.g,a.b=n.b,a.size=i,a.life=a.all=r,a.grow=o.grow??0,a.drag=o.drag??1,a.fall=o.fall??0,a.alpha=o.alpha??1}update(t){for(let e=0;e<this.n;e++){const n=this.p[e];if(n.life<=0){this.col[e*4+3]=0;continue}n.life-=t;const i=Math.exp(-n.drag*t);n.vx*=i,n.vy=n.vy*i-n.fall*t,n.vz*=i,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.fall>0&&n.y<.1&&(n.y=.1,n.vy*=-.3),n.size+=n.grow*t;const r=Kt(n.life/n.all);this.pos.set([n.x,n.y,n.z],e*3),this.col.set([n.r,n.g,n.b,n.alpha*r*Math.min(1,(1-r)*12+.3)],e*4),this.size[e]=n.size}for(const e in this.g.attributes)this.g.attributes[e].needsUpdate=!0}}class Ca{constructor(t,e){this.material=new De({transparent:!0,depthWrite:!1,side:on,blending:Ji,uniforms:{uT:{value:0},uC:{value:e},uA:{value:1},uL:{value:1},uW:{value:e===ec?.25:1.8}},vertexShader:"varying vec2 vU; varying vec3 vN; varying vec3 vE; varying vec3 vA; void main(){ vA = normalize((modelViewMatrix * vec4(0., 0., 1., 0.)).xyz); vU = uv; vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vE = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`${Uo} varying vec2 vU; varying vec3 vN; varying vec3 vE; varying vec3 vA; uniform float uT, uA, uL, uW; uniform vec3 uC; void main(){ vec3 e = normalize(vE - vA * dot(vE, vA)); float f = abs(dot(normalize(vN), e)); float n = noise2(vec2(vU.x * 12., vU.y * uL * .35 - uT * 40.)); float core = pow(f, 5.); float a = pow(f, 1.6) * (.35 + .65 * n); gl_FragColor = vec4(uC * a * 1.6 + vec3(1.) * core * uW, (a + core) * uA); }`}),this.mesh=new Yt(new qe(1,1,1,20,1,!0).rotateX(Math.PI/2).translate(0,0,.5),this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=7,t.add(this.mesh)}show(t,e,n,i,r){const o=ze.copy(e).sub(t).length();if(this.mesh.visible=i>.01&&o>.01,!this.mesh.visible)return;this.mesh.position.copy(t),this.mesh.quaternion.setFromUnitVectors(Tl,ze.divideScalar(o)),this.mesh.scale.set(n,n,o);const a=this.material.uniforms;a.uT.value=r,a.uA.value=i,a.uL.value=o}hide(){this.mesh.visible=!1}}class Kh{constructor(t,e=46){this.n=e,this.pts=[];const n=this.g=new xe,i=[];n.setAttribute("position",new we(new Float32Array(e*6),3).setUsage(xo)),n.setAttribute("aA",new we(new Float32Array(e*2),1).setUsage(xo));for(let r=0;r<e-1;r++)i.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);n.setIndex(i),this.mesh=new Yt(n,new De({transparent:!0,depthWrite:!1,side:on,blending:Ji,vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(mix(vec3(.05,.75,.68), vec3(.7,1.,.97), vA * vA), vA * .4); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,t.add(this.mesh)}update(t,e,n,i){this.pts.unshift({x:t.x,y:t.y,z:t.z,a:n}),this.pts.length>this.n&&this.pts.pop();const r=this.g.attributes.position,o=this.g.attributes.aA;let a=0;for(let l=0;l<this.n;l++){const c=this.pts[Math.min(l,this.pts.length-1)],h=this.pts[Math.min(l+1,this.pts.length-1)],u=1-l/(this.n-1);ze.set(c.x-h.x,c.y-h.y,c.z-h.z),fn.set(e.x-c.x,e.y-c.y,e.z-c.z).cross(ze),fn.lengthSq()<1e-8&&fn.set(0,1,0),fn.normalize().multiplyScalar(i*(.3+.7*u)),r.setXYZ(l*2,c.x+fn.x,c.y+fn.y,c.z+fn.z),r.setXYZ(l*2+1,c.x-fn.x,c.y-fn.y,c.z-fn.z);const f=c.a*u*u*Kt((Math.hypot(e.x-c.x,e.y-c.y,e.z-c.z)-2.5)/5)*Kt(l/3);o.setX(l*2,f),o.setX(l*2+1,f),a=Math.max(a,f)}this.mesh.visible=a>.01,r.needsUpdate=o.needsUpdate=!0}}class s_{constructor(t,e,n){this.scene=t,this.camera=e,this.world=n,this.time=0,this.glow=new jh(t,2200,!0),this.smoke=new jh(t,900,!1),this.beams={hero:new Ca(t,Se),hero2:new Ca(t,Se),boss:new Ca(t,ec)},this.trails=[new Kh(t),new Kh(t)],this.lights=Array.from({length:3},()=>{const h=new lp(16777215,0,60,1.8);return t.add(h),{l:h,t:0,all:1,power:0}});const i=()=>new De({transparent:!0,depthWrite:!1,side:on,blending:Ji,uniforms:{uA:{value:1},uC:{value:new _t}},vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 vP; uniform float uA; uniform vec3 uC; void main(){ float r = length(vP); float a = smoothstep(.55, .97, r) * smoothstep(1., .985, r); gl_FragColor = vec4(uC * 1.1, a * uA * .6); }"});this.rings=Array.from({length:14},()=>{const h=new Yt(new Vl(1,64),i());return h.visible=!1,h.renderOrder=6,t.add(h),{m:h,t:1,all:1,size:1}}),this.boltMesh={};for(const[h,u]of[["hero",new _t(.55,3.2,2.9)],["foe",new _t(4,.7,.3)]]){const f=new Bn(new Po(1,4,4,10).rotateX(Math.PI/2),new Ai({color:u,toneMapped:!0}),90);f.frustumCulled=!1,f.count=0,t.add(f),this.boltMesh[h]=f}this.bits=Array.from({length:220},()=>({life:0,p:new A,v:new A,q:new je,w:new A,s:1})),this.nextBit=0,this.bitMesh=new Bn(new Lo(.5,0),new Ae({roughness:.9}),this.bits.length),this.bitMesh.castShadow=!0,this.bitMesh.frustumCulled=!1;for(let h=0;h<this.bits.length;h++)this.bitMesh.setMatrixAt(h,$h),this.bitMesh.setColorAt(h,Ra);t.add(this.bitMesh);const r=document.createElement("canvas");r.width=r.height=256;const o=r.getContext("2d"),a=o.createRadialGradient(128,128,5,128,128,126);a.addColorStop(0,"rgba(8,8,9,.85)"),a.addColorStop(.35,"rgba(14,14,15,.6)"),a.addColorStop(1,"rgba(20,20,20,0)"),o.fillStyle=a,o.fillRect(0,0,256,256),o.strokeStyle="rgba(5,5,6,.9)";for(let h=0;h<17;h++){let u=h/17*6.283+Math.random()*.3,f=8;o.beginPath(),o.moveTo(128+Math.cos(u)*f,128+Math.sin(u)*f);const d=60+Math.random()*62;for(;f<d;)f+=9,u+=(Math.random()-.5)*.3,o.lineWidth=3.5*(1-f/130)+.5,o.lineTo(128+Math.cos(u)*f,128+Math.sin(u)*f);o.stroke()}const l=new Hl(r);this.craters=Array.from({length:12},()=>{const h=new Yt(new es(1,1).rotateX(-Math.PI/2),new Ai({map:l,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return h.visible=!1,h.renderOrder=1,t.add(h),{m:h,t:0}}),this.nextCrater=0,this.lineN=70,this.linePts=Array.from({length:this.lineN},()=>new A(1e6,0,0));const c=new xe;c.setAttribute("position",new we(new Float32Array(this.lineN*6),3).setUsage(xo)),this.lines=new bd(c,new Du({color:16777215,transparent:!0,opacity:0,depthWrite:!1})),this.lines.frustumCulled=!1,t.add(this.lines)}flash(t,e,n,i=.25){let r=this.lights[0];for(const o of this.lights)o.t<r.t&&(r=o);r.l.position.copy(t),r.l.color.copy(e),r.power=n*.14,r.t=r.all=i}ring(t,e,n,i,r=.5,o=1){let a=this.rings[0];for(const l of this.rings)l.t/l.all>a.t/a.all&&(a=l);a.t=0,a.all=r,a.size=i,a.alpha=o,a.m.position.copy(t),a.m.quaternion.setFromUnitVectors(Tl,ze.copy(e).normalize()),a.m.material.uniforms.uC.value.copy(n),a.m.visible=!0}sparks(t,e,n,i,r=.35,o=.5){for(let a=0;a<n;a++)this.glow.add(t,ze.set(Pe(1),Pe(1),Pe(1)).normalize().multiplyScalar(i*(.3+Math.random())),e,r*(.5+Math.random()),o*(.5+Math.random()),{drag:2.5,fall:7})}dust(t,e,n,i=2.5){for(let r=0;r<e;r++){const o=Math.random()*6.283,a=n*(.5+Math.random());this.smoke.add(fn.copy(t).add(ze.set(Math.cos(o),.15,Math.sin(o))),ze.set(Math.cos(o)*a,1+Math.random()*3,Math.sin(o)*a),i_,i*(.6+Math.random()),1+Math.random()*1.2,{grow:3,drag:2.6,alpha:.5})}}rubble(t,e,n,i=Ra,r=.4){for(let o=0;o<e;o++){const a=this.nextBit=(this.nextBit+1)%this.bits.length,l=this.bits[a];l.life=5+Math.random()*3,l.p.copy(t).add(ze.set(Pe(.5),Pe(.5),Pe(.5))),l.v.set(Pe(1),Math.random()*1.1+.1,Pe(1)).multiplyScalar(n*(.4+Math.random())),l.w.set(Pe(9),Pe(9),Pe(9)),l.s=r*(.4+Math.random()*1.2),this.bitMesh.setColorAt(a,i)}this.bitMesh.instanceColor.needsUpdate=!0}crater(t,e){const n=this.craters[this.nextCrater=(this.nextCrater+1)%12];n.t=14,n.m.visible=!0,n.m.position.set(t.x,t.y+.03,t.z),n.m.rotation.y=Math.random()*6,n.m.scale.setScalar(e)}explode(t,e=1,n=wi){for(let i=0;i<26;i++)this.glow.add(t,ze.set(Pe(1),Pe(1)+.25,Pe(1)).multiplyScalar(11*e),n,(1.8+Math.random()*2.6)*e,.3+Math.random()*.45,{drag:3.5,grow:4*e});for(let i=0;i<14;i++)this.smoke.add(t,ze.set(Pe(1),Pe(.6)+.8,Pe(1)).multiplyScalar(6*e),Ra,(2+Math.random()*2)*e,1.4+Math.random()*1.6,{drag:1.8,grow:3*e,alpha:.75});this.sparks(t,n,Math.round(22*e),26*e,.4),this.glow.add(t,ze.set(0,0,0),Wi,9*e,.13),this.flash(t,n,900*e*e,.35),this.ring(t,fn.copy(this.camera.position).sub(t),n,9*e,.4,.6)}bolts(t,e){const n=this.boltMesh[t];n.count=Math.min(90,e.length);for(let i=0;i<n.count;i++){const r=e[i];n.setMatrixAt(i,Xh.compose(r.p,qh.setFromUnitVectors(Tl,ze.copy(r.v).normalize()),Yh.setScalar(r.size)))}n.instanceMatrix.needsUpdate=!0}update(t,e){this.time+=t,this.glow.update(t),this.smoke.update(t);const n=innerHeight*this.pixelRatio/(2*Math.tan(this.camera.fov*Math.PI/360));this.glow.material.uniforms.uScale.value=this.smoke.material.uniforms.uScale.value=n;for(const a of this.lights)a.t=Math.max(0,a.t-t),a.l.intensity=a.power*(a.t/a.all)**2;for(const a of this.rings){if(!a.m.visible)continue;a.t+=t;const l=a.t/a.all;if(l>=1){a.m.visible=!1;continue}a.m.scale.setScalar(a.size*(1-(1-l)**3)),a.m.material.uniforms.uA.value=(1-l)*a.alpha}for(const a of this.craters)a.m.visible&&(a.t-=t,a.m.material.opacity=Kt(a.t/4),a.t<=0&&(a.m.visible=!1));this.bits.forEach((a,l)=>{if(a.life<=0)return;if(a.life-=t,a.life<=0){this.bitMesh.setMatrixAt(l,$h);return}a.v.y-=22*t,a.p.addScaledVector(a.v,t);const c=this.world.surfaceBelow(a.p.x,a.p.y+.6,a.p.z)+a.s*.3;a.p.y<c&&(a.p.y=c,a.v.y*=-.35,a.v.x*=.6,a.v.z*=.6,a.w.multiplyScalar(.5));const h=a.w.length();h>.01&&a.q.premultiply(qh.setFromAxisAngle(ze.copy(a.w).divideScalar(h),h*t)),this.bitMesh.setMatrixAt(l,Xh.compose(a.p,a.q,Yh.setScalar(a.s*Math.min(1,a.life))))}),this.bitMesh.instanceMatrix.needsUpdate=!0;const i=e.velocity,r=i.length(),o=Kt((r-55)/130);if(this.lines.material.opacity=o*.34,this.lines.visible=o>.01,this.lines.visible){const a=this.lines.geometry.attributes.position,l=fn.copy(i).divideScalar(r);this.linePts.forEach((c,h)=>{((c.x-e.position.x)*l.x+(c.y-e.position.y)*l.y+(c.z-e.position.z)*l.z<-12||c.distanceToSquared(e.position)>9e3)&&(ze.set(Pe(1),Pe(1),Pe(1)),ze.addScaledVector(l,-ze.dot(l)).normalize().multiplyScalar(4+Math.random()*14),c.copy(e.position).add(ze).addScaledVector(l,10+Math.random()*60));const f=r*.016;a.setXYZ(h*2,c.x,c.y,c.z),a.setXYZ(h*2+1,c.x-l.x*f,c.y-l.y*f,c.z-l.z*f)}),a.needsUpdate=!0}}}const Te=new A,me=new A,sn=new A,r_=new A(0,1,0),o_=new Ae({vertexColors:!0,roughness:.48,metalness:.6}),nc=new Ai({color:new _t(5,.7,.25)}),a_=new Ai({color:new _t(6,1.9,.4)}),si=(s,t)=>(s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv"),We(s,t)),ne=(s,t,e,n=0,i=0,r=0,o=5982784)=>si(new Ye(s,t,e).translate(n,i,r),o),or=(s,t,e,n=0,i=0,r=0,o=5982784,a=12)=>si(new qe(s,t,e,a).translate(n,i,r),o),Mi=9060126,Xe=3816512,_i=9208946,In=1842464,Si=(s,t=o_)=>{const e=new Yt(s.length>1?Gn(s):s[0],t);return e.castShadow=e.receiveShadow=!0,e},l_={darter:[si(new jl(.8,0).scale(1,.62,1.5),Mi),si(new ns(1.25,.12,6,20).rotateX(Math.PI/2),Xe),ne(2.5,.08,.3,0,0,.1,Xe),ne(.1,.9,.9,0,.5,.8,_i),ne(.18,.18,1.1,-.75,-.25,-.6,In),ne(.18,.18,1.1,.75,-.25,-.6,In)]};class ic{constructor(t,e){this.w=t,this.position=e.clone(),this.velocity=new A,this.object=new Be,this.yaw=0,this.time=Math.random()*10,this.stun=0,this.hurtT=0,this.dead=!1,this.balls=[]}get centre(){return this.balls[0].p}hurt(t,e,n=0,i=null){this.dead||(this.hp-=t,this.hurtT=.12,e&&n&&this.push(e,n),this.hp<=0&&this.die(i))}push(t,e){this.velocity.addScaledVector(t,e/this.mass),this.stun=Math.max(this.stun,e/this.mass>8?.7:.1)}die(){this.dead=!0,this.w.killed(this)}face(t,e,n){let r=Math.atan2(-(t.x-this.position.x),-(t.z-this.position.z))-this.yaw;return r=Math.atan2(Math.sin(r),Math.cos(r)),this.yaw+=ie(r,-e*n,e*n),Math.abs(r)}}class c_ extends ic{constructor(t,e){super(t,e),this.kind="darter",this.name="DARTER",this.hp=this.max=26,this.mass=1,this.points=100,this.balls=[{p:this.position,r:1.5}],this.object.add(Si(l_.darter));const n=new Yt(new _n(.26,12,10),nc);n.position.set(0,.1,-1.05),this.object.add(n),this.phase=Math.random()*6.28,this.shot=1.5+Math.random()*2.5,this.r=16+Math.random()*16,this.spin=new A,this.way=Math.random()<.5?1:-1}update(t){this.time+=t;const e=this.w.hero,n=this.position;if(this.stun>0){if(this.stun-=t,this.object.rotateX(t*11),this.object.rotateZ(t*8),this.velocity.multiplyScalar(Math.exp(-.9*t)),this.velocity.length()>24&&this.w.plan.blocked(n.x,n.y,n.z,1)){this.w.fx.dust(n,8,5),this.hurt(60);return}}else{const r=e.position.distanceTo(n)<210&&!e.down,o=r?e.position:this.home,a=this.phase+this.time*.55*this.way;Te.set(o.x+Math.cos(a)*this.r,Math.max(6,o.y+5+Math.sin(this.time*.8+this.phase)*6),o.z+Math.sin(a)*this.r).sub(n);const l=Te.length();Te.multiplyScalar(Math.min(l*1.4,26)/(l||1)),r&&Te.addScaledVector(e.velocity,.35),this.velocity.lerp(Te,pn(2.2,t)),this.face(e.position,5,t),this.object.quaternion.setFromEuler(new Mn(ie(-this.velocity.y*.02,-.4,.4),this.yaw,Math.sin(this.time*2)*.15)),this.shot-=t,r&&this.shot<0&&(this.shot=2+Math.random()*2,me.copy(e.position).addScaledVector(e.velocity,ie(l/75,0,.6)*.6).sub(n),me.length()<120&&this.w.foeShot(n,me.normalize(),72,5))}n.addScaledVector(this.velocity,t);const i=this.w.contact;this.w.plan.obstacle(n.x,n.y,n.z,1.6,i)&&(n.x+=i.nx*i.depth,n.y+=i.ny*i.depth,n.z+=i.nz*i.depth,this.velocity.addScaledVector(Te.set(i.nx,i.ny,i.nz),6)),n.y=Math.max(n.y,1.5),this.object.position.copy(n)}}class h_ extends ic{constructor(t,e){super(t,e),this.kind="brute",this.name="BRUTE",this.hp=this.max=150,this.mass=3.2,this.points=300,this.balls=[{p:new A,r:1.7},{p:new A,r:1.1}],this.body=new Be,this.object.add(this.body),this.body.add(Si([ne(2.7,1.7,1.7,0,3.3,0,Mi),ne(2,.9,1.4,0,2.2,0,Xe),ne(1,.7,.9,0,4.3,-.35,_i),or(.22,.28,1.3,.7,4.5,.7,In),or(.22,.28,1,-.7,4.4,.7,In),ne(2.9,.3,1.9,0,4.05,0,Xe),ne(1.4,.8,.2,0,3.3,-.9,In)]));const n=new Yt(new Ye(.75,.16,.1),nc);n.position.set(0,4.35,-.82),this.body.add(n),this.arms=[1,-1].map(i=>{const r=new Be;return r.position.set(i*1.75,3.7,0),r.add(Si([si(new _n(.62,10,8),Xe),ne(.55,1.5,.6,0,-.9,0,Mi),ne(.75,1.3,.8,0,-2,-.1,_i),ne(1,.8,1,0,-2.8,-.15,Xe)])),this.body.add(r),r}),this.legs=[1,-1].map(i=>{const r=new Be;return r.position.set(i*.7,2,0),r.add(Si([ne(.6,1.4,.7,0,-.7,0,Xe),ne(.95,.6,1.4,0,-1.7,-.15,Mi)])),this.object.add(r),r}),this.act=2+Math.random()*2,this.swing=0,this.step=0}update(t){this.time+=t;const e=this.w.hero,n=this.position,i=Math.hypot(e.position.x-n.x,e.position.z-n.z),r=n.y>.3;let o=0;if(this.stun>0)this.stun-=t,r||this.velocity.multiplyScalar(Math.exp(-3*t));else if(!r){const f=i<150&&!e.down,d=f?e.position:this.home;if(this.face(d,1.8,t),o=(f?i:Math.hypot(d.x-n.x,d.z-n.z))>4.5?1:0,Te.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).multiplyScalar(5.5*o),this.velocity.x+=(Te.x-this.velocity.x)*pn(4,t),this.velocity.z+=(Te.z-this.velocity.z)*pn(4,t),this.act-=t,this.act<0&&f){if(i<7&&Math.abs(e.position.y-2.5)<4)this.swing=.7,this.act=1.6,this.pending=.32;else if(i>12&&i<110){this.swing=.7,this.act=3+Math.random()*1.5,Te.copy(n),Te.y+=5;const v=ie(e.position.distanceTo(Te)/42,.4,2.4);me.copy(e.position).addScaledVector(e.velocity,v*.5).sub(Te).divideScalar(v),me.y+=.5*18*v,this.w.lob(Te,me)}}}this.pending>0&&(this.pending-=t)<=0&&e.position.distanceTo(this.balls[0].p)<7&&(Te.copy(e.position).sub(n).setY(1.5).normalize(),this.w.hurtHero(12,Te,24),this.w.fx.dust(n,8,6)),this.velocity.y-=24*t;const a=this.velocity.length();n.addScaledVector(this.velocity,t);const l=this.w.contact;if(this.w.plan.obstacle(n.x,n.y+2.8,n.z,1.7,l)){n.x+=l.nx*l.depth,n.z+=l.nz*l.depth,l.ny>.5&&(n.y+=l.depth);const f=this.velocity.x*l.nx+this.velocity.z*l.nz;if(f<0&&(this.velocity.x-=l.nx*f*1.3,this.velocity.z-=l.nz*f*1.3),-f>14&&(this.w.fx.rubble(this.balls[0].p,10,9),this.w.fx.dust(this.balls[0].p,10,6),this.w.sound.punch(.6),this.hurt(-f*2),this.dead))return}const c=this.w.plan.surfaceBelow(n.x,n.y+1,n.z);if(n.y<=c){if(n.y=c,this.velocity.y<-12&&(this.w.fx.dust(n,12,7),this.w.fx.crater(n,7),a>26&&this.hurt(a),this.dead))return;this.velocity.y=0}this.step+=t*o*6,this.swing=Math.max(0,this.swing-t);const h=Math.sin(this.step)*.55*o,u=Math.sin(Kt(1-this.swing/.7)*Math.PI)*(this.swing>0?1:0);this.legs[0].rotation.x=h,this.legs[1].rotation.x=-h,this.arms[0].rotation.x=-h*.7+u*2.4,this.arms[1].rotation.x=h*.7+u*2.4,this.body.position.y=Math.abs(Math.sin(this.step))*.14*o,this.object.position.copy(n),this.object.rotation.set(this.stun>0&&r?this.time*6:0,this.yaw,0),this.balls[0].p.set(n.x,n.y+3,n.z),this.balls[1].p.set(n.x,n.y+1.3,n.z)}}class u_ extends ic{constructor(t,e){super(t,e),this.kind="colossus",this.name="THE COLOSSUS",this.hp=this.max=5200,this.mass=1e6,this.points=3e3,this.boss=!0,this.balls=[{p:new A,r:3.6,weak:2.2},...[7,7,5,5,5,4].map(r=>({p:new A,r}))];const n=this.trunk=new Be;n.position.y=17,this.object.add(n),n.add(Si([ne(14,9,8,0,11,0,Mi),ne(10,6,7,0,4,0,Xe),ne(8,3,6,0,0,0,_i),ne(16,2,9,0,15.8,0,Xe),or(1,1.4,8,4.5,18,3,In),or(1,1.4,6,-4.5,17,3,In),ne(3,5,1,5,11,-4.2,_i),ne(3,5,1,-5,11,-4.2,_i),si(new ns(3.6,.9,10,24).translate(0,11,-4.2),In),ne(1,14,1,6.5,8,4,Xe),ne(1,14,1,-6.5,8,4,Xe)])),this.heart=new Yt(new _n(2.7,24,16),a_),this.heart.position.set(0,11,-3.6),n.add(this.heart),this.head=new Be,this.head.position.set(0,18.6,-1),this.head.add(Si([ne(5,4,5,0,1,0,_i),ne(5.6,1,5.6,0,3,0,Mi),ne(3,1.4,1,0,-1,-2.4,In),or(.2,.3,5,2,5,1,Xe)]));const i=new Yt(new Ye(3.6,.7,.3),nc);i.position.set(0,1.3,-2.6),this.head.add(i),n.add(this.head),this.arms=[1,-1].map(r=>{const o=new Be;return o.position.set(r*9.6,14,0),o.add(Si([si(new _n(3.1,14,10),Xe),ne(3.4,9,3.8,0,-5,0,Mi),si(new _n(2,12,8).translate(0,-10,0),In),ne(4.4,9,5,0,-14.5,-.8,_i),ne(5.4,4,6,0,-20,-1,Xe)])),n.add(o),o}),this.legs=[1,-1].map(r=>{const o=new Be;return o.position.set(r*3.8,17,0),o.add(Si([ne(3.6,9,4.2,0,-4,0,Xe),si(new _n(2.2,12,8).translate(0,-8.5,0),In),ne(4.4,7,5,0,-12,0,Mi),ne(5.8,2.4,9,0,-15.8,-1.2,Xe)])),this.object.add(o),o}),this.step=0,this.act=4,this.slam=0,this.ray=0,this.rayAt=new A,this.brood=8,this.lastFoot=0}push(){}update(t){this.time+=t;const e=this.w.hero,n=this.position,i=this.w.fx,r=Te.copy(e.position).sub(n),o=Math.hypot(r.x,r.z);this.face(e.position,.5,t);const a=this.slam>0||this.ray>0,l=!a&&Math.abs(r.z)>26?1:0;n.z+=Math.sign(r.z)*5*l*t,n.z=ie(n.z,this.home.z-420,this.home.z+420),this.step+=t*l*1.7;const c=Math.sin(this.step);if(l&&Math.sign(c)!==this.lastFoot&&(this.lastFoot=Math.sign(c),this.w.sound.boom(.5*Kt(1-o/260)),this.w.jolt(.35*Kt(1-o/120)),i.dust(me.set(n.x+this.lastFoot*4,.3,n.z),10,9,4)),this.act-=t,this.act<0&&!a&&!e.down&&(o<36&&e.position.y<26?(this.slam=1.6,this.act=4):o<260&&(this.ray=3.4,this.act=5.5,this.rayAt.copy(e.position))),this.brood-=t,this.brood<0&&this.w.foes.length<7){this.brood=13;for(const f of[-1,1])this.w.spawn("darter",me.set(n.x+f*6,36,n.z+4)).velocity.set(f*14,12,0)}let h=0;if(this.slam>0){const f=this.slam;this.slam-=t,h=this.slam>.55?Kt((1.6-this.slam)/.7)*2.7:2.7*this.slam/.55+.3,f>.4&&this.slam<=.4&&(me.set(n.x-Math.sin(this.yaw)*14,.2,n.z-Math.cos(this.yaw)*14),i.ring(me,r_,wi,46,.9),i.dust(me,40,26,6),i.rubble(me,30,17),i.crater(me,22),this.w.sound.boom(1.2),this.w.jolt(1),e.position.y<9&&e.position.distanceTo(me)<44&&(sn.copy(e.position).sub(me).setY(6).normalize(),this.w.hurtHero(22,sn,46)))}if(this.head.getWorldPosition(sn),sn.y+=1.3,this.ray>0){this.ray-=t;const f=this.ray<2.3;this.rayAt.lerp(e.position,pn(f?1.9:5,t)),me.copy(this.rayAt).sub(sn).normalize(),sn.addScaledVector(me,3);const d=this.w.plan.raycast(sn.x,sn.y,sn.z,me.x,me.y,me.z,320),g=this.w.scratch.copy(sn).addScaledVector(me,d);if(i.beams.boss.show(sn,g,f?.6+.1*Math.sin(this.time*50):.07,f?.55:.5,this.time),f){Math.random()<.6&&i.sparks(g,wi,2,12,.6),d<319&&Math.random()<.1&&i.explode(g,.5);const v=ie(Te.copy(e.position).sub(sn).dot(me),0,d);Te.copy(sn).addScaledVector(me,v).distanceTo(e.position)<2&&this.w.hurtHero(26*t,null,0,!0)}this.ray<=0&&i.beams.boss.hide()}this.legs[0].rotation.x=c*.36*l,this.legs[1].rotation.x=-c*.36*l,this.arms[0].rotation.x=-c*.25*l+h,this.arms[1].rotation.x=c*.25*l+h,this.trunk.rotation.z=c*.025*l,this.trunk.rotation.x=-h*.08,this.heart.scale.setScalar(1+.07*Math.sin(this.time*6)),Math.random()<.25&&(this.trunk.localToWorld(me.set(4.5,22,3)),i.smoke.add(me,sn.set(1,5,0),new _t(.12,.11,.11),4,3,{grow:3,alpha:.5,drag:.3})),this.object.position.copy(n),this.object.rotation.y=this.yaw,this.object.updateMatrixWorld(!0);const u=this.balls;this.heart.getWorldPosition(u[0].p),this.trunk.localToWorld(u[1].p.set(3,11,1.5)),this.trunk.localToWorld(u[2].p.set(-3,11,1.5)),this.trunk.localToWorld(u[3].p.set(0,3,0)),this.legs[0].localToWorld(u[4].p.set(0,-11,0)),this.legs[1].localToWorld(u[5].p.set(0,-11,0)),this.head.localToWorld(u[6].p.set(0,1,0))}}function Al(s,t,e,n,i=0){let r=null;for(const o of s)if(!o.dead)for(const a of o.balls){Te.copy(a.p).sub(t);const l=Te.dot(e),c=a.r+i;if(l<-c||l>n+c)continue;const h=Te.lengthSq()-l*l;if(h>c*c)continue;const u=Math.max(0,l-Math.sqrt(c*c-h));u<=n&&(!r||u<r.t)&&(r={foe:o,t:u,weak:a.weak??1})}return r}const pe=new A,zn=new A,pi=new A,Js=new A(0,1,0),Qs=.98,Zh=185;class f_{constructor(t){this.g=t,this.body=new n_,t.scene.add(this.body.object),this.body.object.traverse(e=>{e.material&&(e.material.envMap=t.scene.environment,e.material.envMapIntensity=1.5)}),this.air=new Ex(t.plan),this.legs=new Ix(t.plan),this.position=new A,this.velocity=new A,this.aim=new A,this.aimDir=new A(0,0,-1),this.energy=100,this.hp=100,this.sinceHurt=9,this.down=0,this.mode="air",this.carry=null,this.target=null,this.boostFor=0,this.gear=0,this.supersonic=!1,this.shotT=0,this.side="R",this.combo=0,this.comboT=0,this.punchT=0,this.pending=null,this.crouchT=0,this.beamOn=0,this.riseHeld=0,this.fallFor=0}place(t,e,n,i){this.mode="air",this.air.placeAt(t,e,n,i),this.position.set(t,e,n),this.velocity.set(0,0,0)}get heading(){return this.mode==="ground"||this.mode==="crouch"?this.legs.heading:this.air.heading}toAir(t){this.mode="air";const e=this.legs.heading;this.air.placeAt(this.position.x,this.position.y+.15,this.position.z,e),this.air.setVelocity(pe.set(this.legs.vx,t,this.legs.vz))}toGround(t=0){const e=this.g.plan.surfaceBelow(this.position.x,this.position.y,this.position.z);this.legs.place(this.position.x,e,this.position.z,this.air.heading),this.legs.vx=this.velocity.x*.6,this.legs.vz=this.velocity.z*.6,this.position.y=e+Qs,this.mode="ground",t&&(this.mode="crouch",this.crouchT=t,this.legs.vx=this.legs.vz=0)}findAim(){const t=this.g.camera,e=t.position,n=this.aimDir.set(0,0,-1).applyQuaternion(t.quaternion),i=e.distanceTo(this.position)+.5,r=pe.copy(e).addScaledVector(n,i),o=this.g.plan.raycast(r.x,r.y,r.z,n.x,n.y,n.z,600),a=Al(this.g.foes,r,n,o);let l=a?a.t:o;if(this.aim.copy(r).addScaledVector(n,l),this.target=a?.foe??null,this.assist=null,a)this.assist=a.foe;else{let c=Math.cos(5.5*oe);for(const h of this.g.foes){if(h.dead)continue;const u=pi.copy(h.centre).sub(e),f=u.length();if(f>260)continue;const d=u.dot(n)/f;d>c&&(c=d,this.assist=h)}this.target=this.assist}}lead(t,e,n){const i=this.assist;if(!i)return n.copy(this.aim).sub(t).normalize();const r=i.centre.distanceTo(t)/e;return n.copy(i.centre).addScaledVector(i.velocity,r).sub(t).normalize()}update(t,e){const n=this.g,i=n.fx;if(this.sinceHurt+=t,this.sinceHurt>5&&!this.down&&(this.hp=Math.min(100,this.hp+7*t)),this.down>0)return this.fallen(t);this.findAim();const r=n.chase,o=e.right-e.left,a=e.ahead-e.back,l=this.mode==="air",c=e.boost&&e.ahead>.05&&l;this.boostFor=c?this.boostFor+t:0;const h=c?this.boostFor>1.3?2:1:0;if(h>this.gear&&(this.velocity.lengthSq()>1&&i.ring(this.position,this.velocity,Se,h>1?9:4,.45,.8),n.sound.whoosh()),this.gear=h,this.mode==="air"){const u=this.air,f=tf();f.throttle=Kt(e.ahead),f.brake=Kt(e.back),f.strafe=ie(o,-1,1),f.lift=ie(e.up-e.down,-1,1),f.gear=h,f.aim=f.throttle>.05?r.pitch:0,f.turn=ie(mr(r.yaw-u.heading)/14,-1,1),this.carry?.mass>2&&(f.throttle*=.8),u.health=1e3,u.advance(t,f),this.position.set(u.x,u.y,u.z),u.velocity(this.velocity);const d=this.velocity.length();u.peakImpact>16&&(n.jolt(Kt(u.peakImpact/60)),n.sound.punch(Kt(u.peakImpact/50)),i.dust(this.position,8,6),u.peakImpact>45&&(i.rubble(this.position,16,12),n.hurtHero(Math.min(18,(u.peakImpact-45)*.16))));const g=d>Zh;if(g&&!this.supersonic){i.ring(this.position,this.velocity,Wi,26,.8,.9),i.ring(this.position,this.velocity,Se,14,.5,1);for(let p=0;p<26;p++){const S=p/26*6.283;pe.set(Math.cos(S),Math.sin(S),0).applyQuaternion(n.camera.quaternion).multiplyScalar(16),i.smoke.add(this.position,pe,Wi,2.5,.6,{grow:9,drag:2,alpha:.4})}n.sound.sonic(),n.jolt(.5)}if(this.supersonic=d>Zh*.85&&(g||this.supersonic),d>60){for(const p of n.foes)if(!p.dead&&!(p.rammed>n.time)){for(const S of p.balls)if(S.p.distanceTo(this.position)<S.r+1.3){p.rammed=n.time+.6;const _=pe.copy(this.velocity).normalize().clone();i.explode(this.position,.6,Se),n.sound.punch(1),n.hitstop(.06),n.jolt(.5),p.hurt(45+d*.35,_,40,S.p);break}}}const v=u.groundClearance;!(!n.plan.onLand(u.x,u.z)&&u.y<3)&&v<1.35&&d<14&&(f.lift<-.05||f.throttle<.05&&f.lift<.05&&v<1.12)&&this.toGround(),e.slam&&v>5&&(this.mode="slam",this.slamFrom=u.y,this.slamT=0,n.sound.whoosh())}else if(this.mode==="slam"){this.slamT+=t;const u=this.slamT<.22?6:-Math.min(150,40+(this.slamT-.22)*260),f=this.position.y;this.velocity.set(0,u,0),pe.copy(this.aimDir).setY(0).normalize(),u<0&&this.velocity.addScaledVector(pe,16);const d=Math.ceil(Math.abs(u)*t/.8)||1;for(let g=0;g<d;g++){this.position.addScaledVector(this.velocity,t/d);const v=n.contact;n.plan.obstacle(this.position.x,this.position.y,this.position.z,.5,v)&&Math.abs(v.ny)<.7&&(this.position.x+=v.nx*v.depth,this.position.z+=v.nz*v.depth);const m=n.plan.surfaceBelow(this.position.x,Math.max(f,this.position.y+.5),this.position.z);if(u<0&&this.position.y-m<Qs){this.position.y=m+Qs,this.land(Kt((this.slamFrom-this.position.y)/90));break}}this.mode==="slam"&&i.glow.add(this.position,pe.set(0,0,0),Se,1.3,.16,{alpha:.5})}else{const u=this.legs,f=r.yaw*oe;this.mode==="crouch"&&(this.crouchT-=t,(this.crouchT<=0||this.crouchT<.3&&(a||o||e.up))&&(this.mode="ground"));const d=this.mode==="crouch"||this.punchT>.18;let g=Math.sin(f)*a+Math.cos(f)*o,v=-Math.cos(f)*a+Math.sin(f)*o;const m=Math.hypot(g,v);m>1&&(g/=m,v/=m),d&&(g=v=0);const p=this.body.aimHold.L>0||this.body.aimHold.R>0||this.punchT>0||this.beamOn>0?r.yaw:null,S=u.grounded;u.step(t,g,v,e.boost,e.upPressed&&!d,p),this.position.set(u.x,u.y+Qs,u.z),this.velocity.set(u.vx,u.vy,u.vz),S&&!u.grounded&&u.vy>5&&(n.sound.whoosh(),u.speed>12&&i.dust(pe.copy(this.position).setY(u.y),5,3,1.4)),this.fallFor=u.grounded?0:this.fallFor+t,this.riseHeld=e.up&&!u.grounded?this.riseHeld+t:0,!u.grounded&&(e.upPressed&&this.fallFor>.05||this.riseHeld>.28)?(this.toAir(Math.max(u.vy,13)),i.ring(pe.copy(this.position).setY(this.position.y-.9),Js,Se,5,.5,.9),i.dust(pe,10,6,1.6),n.sound.whoosh()):!u.grounded&&this.fallFor>1.6?this.toAir(u.vy*.6):!n.plan.onLand(u.x,u.z)&&u.y<1&&this.toAir(9),e.slam&&!u.grounded&&(this.mode="slam",this.slamFrom=this.position.y,this.slamT=0,this.air.heading=u.heading)}this.fists(t,e),this.powers(t,e),this.lift(t,e),this.draw(t,e)}land(t){const e=this.g,n=e.fx,i=10+16*t;this.air.heading=e.chase.yaw,this.toGround(.75);const r=pe.copy(this.position);r.y-=Qs-.05;const o=r.clone();n.ring(o,Js,Se,i*1.25,.7),n.ring(o,Js,Wi,i*.7,.4,.35),n.crater(o,5+9*t),n.dust(o,26,10+10*t,3),n.rubble(o,18+16*t,9+9*t),n.flash(this.position,Se,700,.4),e.sound.boom(.6+.5*t),e.jolt(.6+.4*t),e.hitstop(.07),e.shock(o,i,45+75*t)}fists(t,e){const n=this.g;if(this.punchT=Math.max(0,this.punchT-t),this.comboT-=t,this.comboT<0&&(this.combo=0),e.punch&&this.punchT<=.06&&!this.carry&&this.mode!=="slam"&&this.mode!=="crouch"){this.side=this.side==="R"?"L":"R",this.combo=this.combo%3+1,this.comboT=.9,this.punchT=.34,this.pending=.1,this.body.swing(this.side,this.combo===3?2:0),n.sound.whoosh();const i=this.reachFor(17);if(i){zn.copy(i.centre).sub(this.position);const r=zn.length()-i.balls[0].r-1.1;if(zn.normalize(),r>0){const o=zn.multiplyScalar(Math.min(r/.12,90));this.mode==="air"?this.air.setVelocity(o):i.centre.y-this.position.y>2.5||r>5?(this.toAir(0),this.air.setVelocity(o)):(this.legs.vx=o.x,this.legs.vz=o.z)}}}if(this.pending!==null&&(this.pending-=t)<=0){this.pending=null;const i=this.combo===3,r=this.reachFor(5.5),o=pe.copy(this.aimDir).clone(),a=this.body.fist(this.side,new A);if(r)o.copy(r.centre).sub(this.position).normalize(),i?o.y+=.55:o.y+=.12,o.normalize(),this.mode==="air"&&this.air.setVelocity(pi.copy(r.velocity).multiplyScalar(.5)),n.fx.sparks(a,Se,16,18),n.fx.ring(a,o,i?Wi:Se,i?8:3.5,.35),n.fx.flash(a,Se,240,.15),n.sound.punch(i?1.2:.8),n.hitstop(i?.11:.05),n.jolt(i?.55:.25),r.hurt(i?62:30,o,i?95:26,a),this.energy=Math.min(100,this.energy+6);else{const l=n.traffic.nearest(pi.copy(this.position).addScaledVector(o,1.6),1.5);if(l){const c=n.addProp(n.traffic.take(l));c.v.copy(o).setY(Math.max(o.y,.25)).normalize().multiplyScalar((i?46:27)/Math.sqrt(c.mass)),c.w.set(Math.random()*6-3,Math.random()*4-2,Math.random()*6-3),c.thrown=!0,n.fx.sparks(a,Wi,14,12),n.sound.punch(1.1),n.jolt(.35),n.hitstop(.05)}}}}reachFor(t){let e=null,n=t;for(const i of this.g.foes)if(!i.dead)for(const r of i.balls){pi.copy(r.p).sub(this.position);const o=pi.length(),a=o-r.r;a<n&&(a<2.5||pi.dot(this.aimDir)/o>.55)&&(n=a,e=i)}return e}powers(t,e){const n=this.g,i=n.fx;this.shotT-=t;const r=this.carry||this.mode==="slam"||this.mode==="crouch";this.body.aimPoint.copy(this.assist&&!e.beam?this.assist.centre:this.aim);const o=e.beam&&!r&&this.energy>(this.beamOn>0?0:12);if(o||(this.energy=Math.min(100,this.energy+(this.shotT<-.5?24:9)*t)),o){this.beamOn=Math.min(1,this.beamOn+t*5),this.energy-=30*t,this.body.aimWith("L",.12),this.body.aimWith("R",.12);const a=this.body.fist("R",new A),l=this.body.fist("L",new A),c=pe.copy(a).add(l).multiplyScalar(.5).clone(),h=zn.copy(this.aim).sub(c).normalize().clone(),u=n.plan.raycast(c.x,c.y,c.z,h.x,h.y,h.z,400),f=Al(n.foes,c,h,u,.4),d=f?f.t:u,g=pi.copy(c).addScaledVector(h,d).clone(),v=(.2+.05*Math.sin(n.time*60))*this.beamOn;i.beams.hero.show(a,g,v,this.beamOn,n.time),i.beams.hero2.show(l,g,v,this.beamOn,n.time+3),n.jolt(.09),f&&(f.foe.hurt(95*f.weak*t,h,f.foe.mass<5?30*t:0,g),n.mark(f.weak>1)),d<399&&(i.sparks(g,Se,2,14,.5),i.glow.add(g,pe.set(0,0,0),Se,3+Math.random()*2,.12),!f&&Math.random()<.2&&i.smoke.add(g,pe.set(0,2,0),Wi,1,.8,{grow:3,alpha:.3}),n.burn(g,95*t)),this.energy<=0&&(this.energy=0,this.beamOn=0)}else this.beamOn=Math.max(0,this.beamOn-t*8),this.beamOn<=0&&(i.beams.hero.hide(),i.beams.hero2.hide());if(e.blast&&!r&&!o&&this.shotT<=0&&this.energy>=3){this.shotT=.13,this.energy-=3,this.side=this.side==="R"?"L":"R";const a=this.side;this.body.aimWith(a,.38);const l=this.body.fist(a,new A);zn.copy(this.body.aimPoint).sub(this.position).normalize(),l.lerp(pi.copy(this.position).addScaledVector(zn,.95).add(pe.set(a==="R"?.25:-.25,.4,0).applyAxisAngle(Js,-this.heading*oe)),.7);const c=this.lead(l,260,new A).multiplyScalar(260);n.bolts.push({p:l,v:c,life:1.8,size:.13,dmg:13}),i.flash(l,Se,90,.1),i.glow.add(l,pe.copy(this.velocity),Se,1.5,.1,{drag:0}),n.sound.blast()}}lift(t,e){const n=this.g,i=this.carry;if(i&&i.gone){this.carry=null;return}if(i){const r=i.kind==="bomb"?2.25:.72;pe.set(0,1,0).applyQuaternion(this.body.object.quaternion),pe.y<.35&&pe.set(0,1,0).lerp(pe,.3).normalize(),i.mesh.position.lerp(zn.copy(this.position).addScaledVector(pe,r),pn(28,t)),i.mesh.rotation.set(0,-this.heading*oe+Math.PI/2,0),i.len<3&&(i.mesh.rotation.y+=Math.PI/2),i.v.copy(this.velocity),(e.blastPressed||e.grab)&&(this.carry=null,i.held=!1,e.blastPressed&&(this.lead(i.mesh.position,75,zn),i.v.copy(this.velocity).multiplyScalar(.6).addScaledVector(zn,75/Math.pow(i.mass,.25)),this.assist||(i.v.y+=4),i.w.set(Math.random()*5-2.5,Math.random()*3-1.5,Math.random()*5-2.5),i.thrown=!0,this.body.swing("R",0),n.sound.punch(.7),n.jolt(.2),i.onThrow?.()))}else if(e.grab&&this.mode!=="slam"){let r=null,o=6.5;for(const a of n.props){const l=a.mesh.position.distanceTo(this.position)-a.len*.35;l<o&&!a.gone&&(o=l,r=a)}if(!r){const a=n.traffic.nearest(this.position,5);a&&(r=n.addProp(n.traffic.take(a)))}r&&(this.carry=r,r.held=!0,r.thrown=!1,n.sound.hit({noise:.3,from:700,to:90,tone:.3,f0:90,f1:60,t:.3}),n.fx.dust(pe.copy(r.mesh.position).setY(Math.max(.1,r.mesh.position.y-.5)),8,4,1.5),r.onLift?.())}}canLift(){return this.carry||this.mode==="slam"?!1:this.g.props.some(t=>t.mesh.position.distanceTo(this.position)-t.len*.35<6.5)||!!this.g.traffic.nearest(this.position,5)}knockout(){this.down=3,this.g.sound.chime(!1),this.carry&&(this.carry.held=!1,this.carry=null),this.mode!=="air"&&this.toAir(6),this.g.fx.beams.hero.hide(),this.g.fx.beams.hero2.hide(),this.beamOn=0}fallen(t){this.down-=t;const e=this.position,n=this.g.plan.surfaceBelow(e.x,e.y,e.z)+.3;this.velocity.x*=Math.exp(-t),this.velocity.z*=Math.exp(-t),this.velocity.y-=18*t,e.addScaledVector(this.velocity,t),e.y<n&&(e.y=n,this.velocity.set(0,0,0)),this.body.update(t,{mode:"slam",heading:this.air.heading,speed:0,pathAngle:0,strafe:0,yawRate:0,gear:0,look:0},e),this.down<=0&&(this.down=0,this.hp=100,this.energy=100,this.sinceHurt=0,this.place(e.x,Math.max(n+30,40),e.z,this.air.heading),this.g.fx.ring(this.position,Js,Se,12,.8),this.g.sound.chime())}draw(t,e){const n=this.air,i=this.mode==="air",r=this.velocity.length(),o=this.legs;this.body.update(t,{mode:this.mode==="crouch"?"crouch":this.mode==="slam"?"slam":i?"air":"ground",heading:this.heading,speed:i?n.speed<0?0:Math.hypot(n.speed,n.velocityY*(e.ahead>0?1:.3)):o.speed,reverse:n.speed<-2,pathAngle:i?n.pathAngle:0,strafe:i?n.velocityX:0,yawRate:i?n.yawRate:0,gear:this.gear,braking:i&&e.back>0,carrying:!!this.carry,grounded:o.grounded,look:this.g.chase.pitch,power:this.beamOn},this.position);const a=i?Kt((r-45)/70):this.mode==="slam"?1:0;["L","R"].forEach((l,c)=>this.g.fx.trails[c].update(this.body.fist(l,pe),this.g.camera.position,a,.05+.045*this.gear))}}class d_{constructor(){this.on=!0}start(){if(this.c){this.c.resume();return}const t=this.c=new AudioContext,e=this.out=t.createGain(),n=t.createDynamicsCompressor();e.gain.value=.55,e.connect(n).connect(t.destination),this.last=n;const i=this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate),r=i.getChannelData(0);for(let u=0;u<r.length;u++)r[u]=Math.random()*2-1;const o=(u,f,d)=>{const g=t.createBufferSource();g.buffer=i,g.loop=!0;const v=t.createBiquadFilter();v.type=u,v.frequency.value=f,v.Q.value=d;const m=t.createGain();return m.gain.value=0,g.connect(v).connect(m).connect(e),g.start(),{b:v,g:m}};this.wind=o("bandpass",400,.6),this.rumble=o("lowpass",90,.4),this.city=o("lowpass",320,.2);const a=t.createOscillator(),l=t.createOscillator(),c=t.createGain(),h=t.createBiquadFilter();a.type="sawtooth",a.frequency.value=110,l.type="sawtooth",l.frequency.value=166,h.type="lowpass",h.frequency.value=900,c.gain.value=0,a.connect(h),l.connect(h),h.connect(c).connect(e),a.start(),l.start(),this.hum=c}tap(){return this.ear||(this.ear=this.c.createMediaStreamDestination(),this.last.connect(this.ear)),this.ear.stream}toggle(){return this.on=!this.on,this.c&&this.out.gain.setTargetAtTime(this.on?.55:0,this.c.currentTime,.05),this.on}air(t,e,n,i){if(!this.c)return;const r=this.c.currentTime,o=Kt(t/220),a=(l,c)=>l.setTargetAtTime(c,r,.12);a(this.wind.g.gain,.55*Math.pow(o,.8)),a(this.wind.b.frequency,260+1500*o),a(this.rumble.g.gain,e*.45*o),a(this.city.g.gain,.05*Kt(1-n/160)),a(this.hum.gain,i?.16:0)}hit({noise:t=0,from:e=1e3,to:n=100,tone:i=0,f0:r=200,f1:o=50,t:a=.3,type:l="sine"},c=1){if(!this.c||!this.on||c<.02)return;const h=this.c,u=h.currentTime;if(t){const f=h.createBufferSource();f.buffer=this.noise;const d=h.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(e,u),d.frequency.exponentialRampToValueAtTime(n,u+a);const g=h.createGain();g.gain.setValueAtTime(t*c,u),g.gain.exponentialRampToValueAtTime(.001,u+a),f.connect(d).connect(g).connect(this.out),f.start(u,Math.random()),f.stop(u+a)}if(i){const f=h.createOscillator();f.type=l,f.frequency.setValueAtTime(r,u),f.frequency.exponentialRampToValueAtTime(o,u+a);const d=h.createGain();d.gain.setValueAtTime(i*c,u),d.gain.exponentialRampToValueAtTime(.001,u+a),f.connect(d).connect(this.out),f.start(u),f.stop(u+a)}}blast(){this.hit({noise:.25,from:5e3,to:500,tone:.28,f0:900+Math.random()*120,f1:130,t:.2,type:"sawtooth"})}foe(t){this.hit({tone:.2,f0:420,f1:90,t:.22,type:"square"},t)}punch(t=1){this.hit({noise:.8,from:2200,to:90,tone:.9,f0:150,f1:38,t:.24},t)}whoosh(){this.hit({noise:.22,from:900,to:200,t:.18})}boom(t=1){this.hit({noise:1,from:1600,to:40,tone:.8,f0:90,f1:26,t:1.1},t)}sonic(){this.hit({noise:1,from:900,to:40,tone:1,f0:70,f1:22,t:1.6})}chime(t=!0){[0,1,2].forEach(e=>setTimeout(()=>this.hit({tone:.16,f0:(t?[392,523,784]:[392,330,262])[e],f1:(t?[392,523,784]:[392,330,262])[e]*.99,t:.4,type:"triangle"}),e*95))}}const so=new A,Jh=["Foundry Row","Lantern Market","Harmattan Heights","Coral Street","Old Ferry Cross","Brass Quarter","Kingfisher Avenue","Palm Exchange","Signal Hill","Tannery Lane"];class p_{constructor(t){this.g=t,this.n=0,this.wait=7,this.now=null}spot(){const t=this.g,e=t.hero.position;for(let i=0;i<40;i++){const r=2+Math.floor(Math.random()*(ke-3)),o=2+Math.floor(Math.random()*(rn-3)),a=new A(Ri(r),0,Ci(o)),l=a.distanceTo(e);if(l>260&&l<750&&!t.plan.isPark(r,o))return a}const n=t.plan.crossing(0,0);return new A(n.x,0,n.z)}next(t){const e=this.g,n=this.spot(),i=Jh[Math.floor(Math.random()*Jh.length)];this.n++;const r=Math.floor((this.n-1)/4);t??=["darters","brutes","bomb","colossus"][(this.n-1)%4];const o=this.now={kind:t,at:n,foes:[],level:r},a=(l,c,h,u)=>{const f=e.spawn(l,so.set(n.x+c,h,n.z+u));f.home=new A(n.x,l==="darter"?26:0,n.z),o.foes.push(f)};if(t==="darters"){o.title="Darter swarm",o.text=`Rustborn Darters over ${i}. Shoot them down.`;for(let l=0;l<5+r*2;l++)a("darter",Math.random()*40-20,22+Math.random()*20,Math.random()*40-20)}if(t==="brutes"){o.title="Brutes in the street",o.text=`Brutes are tearing up ${i}. Punch them, or throw a car at them.`;for(let l=0;l<3+r;l++)a("brute",0,14+l*7,l*13-13);for(let l=0;l<1+r;l++)a("darter",l*6,28,0)}if(t==="bomb"){o.title="Live reactor",o.text=`A Rustborn reactor is about to blow at ${i}. Lift it with E, fly above 350 m or out to sea, and throw it.`,o.left=95,o.bomb=this.bomb(n);for(let l=0;l<2+r;l++)a("darter",l*8-8,22,6)}t==="colossus"&&(o.title="The Colossus",o.text="It walks. Its furnace heart takes double damage. Stay clear of its eye.",a("colossus",0,0,0),o.foes[0].home.copy(n)),e.hud.say(o.title,o.text),e.sound.chime(!1)}bomb(t){const e=new Be,n=new Yt(new qe(1.1,1.1,2.4,20),new Ae({color:3816512,roughness:.4,metalness:.7})),i=new Yt(new _n(1.25,24,16),new Ai({color:new _t(5,1.6,.3)}));for(const o of[1.15,-1.15]){const a=new Yt(new ns(1.15,.16,8,24).rotateX(Math.PI/2),n.material);a.position.y=o,e.add(a)}n.castShadow=!0,e.add(n,i),i.scale.y=.8,e.position.set(t.x,1.4,t.z),this.g.scene.add(e);const r=this.g.addProp({mesh:e,kind:"bomb",len:2.4,mass:1});return r.keep=!0,r.half=1.2,r.core=i,r}done(t,e){const n=this.g;n.score+=t,n.hud.say("City safe",`${e} +${t}`,!0),n.sound.chime(),this.now=null,this.wait=9}fail(t){this.g.hud.say("Too late",t),this.g.sound.chime(!1),this.now=null,this.wait=8}update(t){const e=this.g,n=this.now;if(!n){(this.wait-=t)<=0&&this.next();return}const i=n.foes.filter(r=>!r.dead).length;if(n.kind==="bomb"){const r=n.bomb,o=r.mesh.position;n.left-=t,r.core.material.color.setRGB(5,1.6,.3).multiplyScalar(.6+.6*Math.abs(Math.sin(n.left*(n.left<20?9:3))));const a=o.y>330||!e.plan.onLand(o.x,o.z),l=c=>{e.remove(r),e.fx.explode(o,c,wi),e.fx.explode(o,c*.7,Se),e.fx.ring(o,so.set(0,1,0),wi,90,1.4),e.sound.sonic(),e.jolt(1)};if(r.thrown&&a){if(n.fuse=(n.fuse??1.3)-t,n.fuse<=0)return l(5),e.hero.position.distanceTo(o)<22&&e.hurtHero(30,so.copy(e.hero.position).sub(o).normalize(),40),this.done(900+Math.round(n.left)*10,"Reactor gone, nobody hurt.")}else if(n.left<=0){const c=e.hero.position.distanceTo(o)<45;return l(5),e.shock(o,40,150),c&&e.hurtHero(70,so.copy(e.hero.position).sub(o).normalize(),60),this.fail("The reactor went off.")}n.goal=o,n.status=r.held?a?"Throw it! Left mouse":`Get above 350 m or out to sea: ${Math.ceil(n.left)} s`:`Lift the reactor: ${Math.ceil(n.left)} s`;return}if(!i)return this.done({darters:500,brutes:800,colossus:4e3}[n.kind]*(1+n.level*.5),{darters:"The sky is clear.",brutes:"The street is quiet.",colossus:"The Colossus is scrap."}[n.kind]);n.goal=n.foes.find(r=>!r.dead).centre,n.status=n.kind==="colossus"?"Break its heart":`${i} left`}}const Ze=s=>document.getElementById(s),ro=new A;class m_{constructor(t){this.g=t,this.tags=new Map,this.sayT=0,this.markT=0,this.map=Ze("map").getContext("2d"),this.land=this.drawLand(),this.last={}}set(t,e){this.last[t]!==e&&(this.last[t]=e,Ze(t).textContent=e)}say(t,e,n){Ze("say-title").textContent=t,Ze("say-text").textContent=e,Ze("say").className=n?"on good":"on",this.sayT=6.5}mark(t){this.markT=.12,Ze("reticle").classList.toggle("weak",!!t)}hurt(t){const e=Ze("hurt");e.style.opacity=Math.min(.9,.25+t/25),clearTimeout(this.ht),this.ht=setTimeout(()=>e.style.opacity=0,90)}drawLand(){const t=document.createElement("canvas"),e=this.k=.25;t.width=(Le+Qe)*2*e,t.height=(He+Qe)*2*e;const n=t.getContext("2d");n.fillStyle="#27343a",n.fillRect(0,0,t.width,t.height);const i=this.g.plan;for(let r=0;r<rn;r++)for(let o=0;o<ke;o++){const a=Os(o,r);n.fillStyle=i.isPark(o,r)?"#3f6a3c":"#46565c",n.fillRect((a.x+Le+Qe-(ge-gn)/2)*e,(a.z+He+Qe-(fe-vn)/2)*e,(ge-gn)*e,(fe-vn)*e)}for(const r of i.buildings)r.y1>90&&(n.fillStyle=r.y1>200?"#a9bcc0":"#74868b",n.fillRect((r.x-r.w/2+Le+Qe)*e,(r.z-r.d/2+He+Qe)*e,r.w*e,r.d*e));return t}tag(t,e,n,i,r){let o=this.tags.get(t);if(!o){const v=document.createElement("div");v.innerHTML="<i></i><b></b><s><u></u></s>",Ze("tags").append(v),o={e:v,i:v.children[0],b:v.children[1],s:v.children[2]},this.tags.set(t,o)}o.seen=!0;const a=this.g.camera,l=ro.copy(e).project(a),c=innerWidth,h=innerHeight;let u=ro.z>1,f=l.x,d=l.y;u&&(f=-f,d=-Math.abs(d)-.3);const g=u||Math.abs(f)>.94||Math.abs(d)>.88;if(g){const v=Math.max(Math.abs(f)/.94,Math.abs(d)/.86,.001);f/=v,d/=v}if(g&&i==="foe"){o.e.style.display="none";return}o.e.style.display="",o.e.className=i+(g?" off":""),o.e.style.transform=`translate(${(f*.5+.5)*c}px,${(-d*.5+.5)*h}px)`,o.text!==n&&(o.text=n,o.b.textContent=n),o.s.style.display=r===void 0?"none":"",r!==void 0&&(o.s.firstChild.style.width=`${r*100}%`)}update(t){const e=this.g,n=e.hero,i=n.air;Ze("hp").style.transform=`scaleX(${ie(n.hp/100,0,1)})`,Ze("en").style.transform=`scaleX(${n.energy/100})`,Ze("hpbar").classList.toggle("low",n.hp<30),this.set("speed",String(Math.round(n.velocity.length()*3.6))),this.set("height",String(Math.max(0,Math.round(n.position.y-1)))),this.set("score",e.score.toLocaleString("en")),this.set("gear",n.supersonic?"SUPERSONIC":n.gear>0?"BOOST":""),this.set("fps",e.showFps?`${Math.round(e.fps)} fps`:""),this.sayT-=t,this.sayT<0&&(Ze("say").className=""),this.markT-=t;const r=Ze("reticle");r.classList.toggle("hit",this.markT>0),r.classList.toggle("lock",!!n.target);const o=e.missions.now;if(this.set("task",o?o.title:"Patrol"),this.set("status",o?o.status??"":"All quiet. Enjoy the sky."),o?.goal){const c=o.goal.distanceTo(n.position);(c>60||o.kind==="bomb")&&this.tag("goal",ro.copy(o.goal).setY(o.goal.y+4).clone(),c>1e3?`${(c/1e3).toFixed(1)} km`:`${Math.round(c)} m`,"goal")}for(const c of e.foes)c.centre.distanceTo(n.position)<220&&!c.boss&&this.tag(c,ro.copy(c.centre).setY(c.centre.y+c.balls[0].r+.8).clone(),"","foe"+(c===n.target?" on":""),c.hp/c.max);const a=e.foes.find(c=>c.boss);Ze("boss").className=a?"on":"",a&&(Ze("bossbar").style.transform=`scaleX(${ie(a.hp/a.max,0,1)})`);for(const[c,h]of this.tags)h.seen||(h.e.remove(),this.tags.delete(c)),h.seen=!1;this.liftT=(this.liftT??0)-t,this.liftT<0&&(this.liftT=.15,this.can=n.canLift());const l=n.carry?"Left mouse throw   E put down":this.can?"E lift":n.mode==="air"&&i.groundClearance<6&&n.velocity.length()<12&&e.plan.onLand(i.x,i.z)?"C land":n.mode==="ground"&&n.legs.grounded&&e.time<40?"Space jump, hold to fly":"";this.set("hint",l),this.drawMap(o)}drawMap(t){const e=this.map,n=190,i=.62,r=this.g,o=r.hero.position,a=r.chase.yaw*oe;e.save(),e.clearRect(0,0,n,n),e.beginPath(),e.arc(n/2,n/2,n/2-1,0,7),e.clip(),e.fillStyle="#123038",e.fillRect(0,0,n,n),e.translate(n/2,n/2),e.rotate(-a),e.scale(i/this.k*this.k,i/this.k*this.k);const l=.28/this.k;e.scale(1/i,1/i),e.scale(l,l),e.drawImage(this.land,-(o.x+Le+Qe)*this.k,-(o.z+He+Qe)*this.k);const c=(h,u,f)=>{let d=(h.x-o.x)*this.k,g=(h.z-o.z)*this.k;const v=Math.hypot(d,g),m=(n/2-9)/l;v>m&&(d*=m/v,g*=m/v),e.fillStyle=u,e.beginPath(),e.arc(d,g,f/l,0,7),e.fill()};for(const h of r.foes)c(h.position,"#ff5a36",h.boss?7:3.2);t?.goal&&c(t.goal,"#ffb84d",5),e.restore(),e.fillStyle="#35e6cf",e.beginPath(),e.moveTo(n/2,n/2-8),e.lineTo(n/2+5.5,n/2+6),e.lineTo(n/2,n/2+3),e.lineTo(n/2-5.5,n/2+6),e.fill()}}const Hi=new A,Pa=new A,g_=new je,v_={darter:c_,brute:h_,colossus:u_};class x_{constructor(t){this.renderer=t,this.scene=new Cu,this.camera=new mn(62,innerWidth/innerHeight,.15,14e3),this.plan=new ox,this.sky=new px(this.scene,t),this.city=new fx(this.scene,this.plan),this.traffic=new gx(this.scene),this.fx=new s_(this.scene,this.camera,this.plan),this.sound=new d_,this.chase=new Mx(this.camera,this.plan),this.foes=[],this.props=[],this.bolts=[],this.foeBolts=[],this.contact={nx:0,ny:1,nz:0,depth:0},this.scratch=new A,this.time=0,this.stop=0,this.score=0,this.fps=60,this.hero=new f_(this),this.hero.place(Ri(10),62,Ci(16),0),this.chase.yaw=0,this.chase.pitch=-6,this.missions=new p_(this),this.hud=new m_(this);const e=new An(4,4,{type:Wn,samples:4});this.composer=new ex(t,e),this.composer.addPass(new nx(this.scene,this.camera)),this.bloom=new Fs(new st(256,256),.42,.55,1),this.composer.addPass(this.bloom),this.composer.addPass(new sx),this.quality=Math.min(devicePixelRatio,1.5),this.slow=0,this.resize()}resize(){const t=innerWidth,e=innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.quality),this.renderer.setSize(t,e),this.composer.setPixelRatio(this.quality),this.composer.setSize(t,e),this.fx.pixelRatio=this.quality}jolt(t){this.chase.jolt(t)}hitstop(t){this.stop=Math.max(this.stop,t)}mark(t){this.hud.mark(t)}spawn(t,e){const n=new v_[t](this,e);return n.home=e.clone(),this.foes.push(n),this.scene.add(n.object),n}killed(t){this.score+=t.points;const e=t.centre.clone();this.scene.remove(t.object),this.fx.rubble(e,t.boss?90:14,t.boss?26:12,new _t(.35,.16,.08),t.boss?1.8:.5),this.hero.energy=Math.min(100,this.hero.energy+12),t.boss?(this.fx.beams.boss.hide(),t.balls.forEach((n,i)=>setTimeout(()=>{this.fx.explode(n.p,3.2),this.sound.boom(1),this.jolt(.8)},i*170)),this.hitstop(.25)):(this.fx.explode(e,t.kind==="brute"?1.7:1.1),this.sound.boom(Kt(1.1-e.distanceTo(this.hero.position)/260)),this.jolt(.3*Kt(1-e.distanceTo(this.hero.position)/60)))}foeShot(t,e,n,i){this.foeBolts.push({p:t.clone().addScaledVector(e,1.6),v:e.clone().multiplyScalar(n),life:3,size:.17,dmg:i}),this.sound.foe(Kt(1-t.distanceTo(this.hero.position)/130))}lob(t,e){const n=new Yt(this.rock??=new Lo(.95,0),this.rockMat??=new Ae({color:7169886,roughness:.95}));n.castShadow=!0,n.position.copy(t),this.scene.add(n);const i=this.addProp({mesh:n,kind:"rock",len:1.6,mass:.6});i.v.copy(e),i.w.set(4,2,3),i.foe=!0,i.fall=18,i.thrown=!0}hurtHero(t,e,n=0,i=!1){const r=this.hero;r.down||this.time<1||(r.hp-=t,r.sinceHurt=0,(!i||Math.random()<.2)&&this.hud.hurt(t),i||(this.jolt(Kt(t/25)),this.sound.punch(.5)),e&&n&&(r.mode!=="air"&&r.toAir(0),r.air.setVelocity(Hi.copy(r.velocity).multiplyScalar(.3).addScaledVector(e,n))),r.hp<=0&&(r.hp=0,r.knockout()))}addProp({mesh:t,kind:e,len:n,mass:i}){const r={mesh:t,kind:e,len:n,mass:i,half:e==="bus"?1.5:e==="van"?1.1:.75,v:new A,w:new A,life:26,fall:22};return this.props.push(r),r}remove(t){t.gone=!0,this.scene.remove(t.mesh),this.props=this.props.filter(e=>e!==t)}wreck(t){const e=t.mesh.position.clone();this.remove(t);const n=t.kind==="rock"?.4:t.kind==="bus"?2:1.3;t.kind==="rock"?(this.fx.rubble(e,12,8,new _t(.4,.38,.34)),this.fx.dust(e,10,5)):(this.fx.explode(e,n),this.fx.rubble(e,18,13,new _t(.2,.2,.22)),this.sound.boom(Kt(1.1-e.distanceTo(this.hero.position)/220)),this.jolt(.5*Kt(1-e.distanceTo(this.hero.position)/50)))}updateProps(t){for(const e of[...this.props]){if(e.held||e.gone)continue;const n=e.mesh.position;if(e.life-=t,e.life<0&&!e.keep){this.remove(e);continue}if(e.rest)continue;e.v.y-=e.fall*t;const i=e.v.length(),r=Math.max(1,Math.ceil(i*t/1)),o=e.half+.25;for(let a=0;a<r&&!e.gone;a++){if(n.addScaledVector(e.v,t/r),e.foe){if(n.distanceTo(this.hero.position)<1.9&&!this.hero.down){this.hurtHero(12,Hi.copy(e.v).normalize(),18),this.wreck(e);break}}else if(i>10)for(const g of this.foes){if(g.dead)continue;const v=g.balls.find(m=>m.p.distanceTo(n)<m.r+e.len*.4);if(v){const m=Hi.copy(e.v).normalize().clone();this.mark(v.weak),this.hitstop(.07),g.hurt((70+i*1.1)*Math.sqrt(e.mass)*(g.boss?1.6:1),m,90*e.mass),e.keep?e.v.multiplyScalar(-.3):(this.wreck(e),this.shock(n,9,40,!1));break}}if(e.gone)break;const l=this.contact,c=this.plan.groundHeight(n.x,n.z);let h=0,u=0,f=0,d=0;if(n.y-o<c&&(u=1,d=c+o-n.y),this.plan.obstacle(n.x,n.y,n.z,o,l)&&l.depth>d&&(h=l.nx,u=l.ny,f=l.nz,d=l.depth),d>0){n.x+=h*d,n.y+=u*d,n.z+=f*d;const g=e.v.x*h+e.v.y*u+e.v.z*f;if(g<0){if(-g>26&&!e.keep){this.shock(n,8,40,!1),this.wreck(e);break}if(e.foe){this.wreck(e);break}e.v.x-=h*g*1.3,e.v.y-=u*g*1.3,e.v.z-=f*g*1.3,e.v.multiplyScalar(.82),e.w.multiplyScalar(.6),-g>5&&(this.fx.sparks(n,wi,8,9),this.sound.punch(.5*Kt(1-n.distanceTo(this.hero.position)/120))),u>.7&&e.v.length()<2.2&&(e.rest=!0,e.v.set(0,0,0),n.y+=e.kind==="bomb"?.15:-o+.02,e.mesh.rotation.set(0,e.mesh.rotation.y,0))}}}if(!e.gone&&!e.rest){const a=e.w.length();a>.01&&e.mesh.quaternion.premultiply(g_.setFromAxisAngle(Hi.copy(e.w).divideScalar(a),a*t))}}}shock(t,e,n,i=!0){for(const r of[...this.foes]){if(r.dead)continue;const o=r.balls.find(l=>l.p.distanceTo(t)-l.r<e);if(!o)continue;const a=1-.6*Kt((o.p.distanceTo(t)-o.r)/e);r.hurt(n*a,Hi.copy(o.p).sub(t).setY(0).normalize().setY(.8).normalize().clone(),70*a)}if(i)for(let r=0;r<6;r++){const o=this.traffic.nearest(t,e*.8);if(!o)break;const a=this.addProp(this.traffic.take(o)),l=Hi.copy(a.mesh.position).sub(t),c=l.length()||1;a.mesh.position.y+=.8,a.v.copy(l).divideScalar(c).multiplyScalar(13*(1.3-c/e)).setY(9+7*(1-c/e)).divideScalar(Math.sqrt(a.mass)),a.w.set(Math.random()*5-2.5,Math.random()*3-1.5,Math.random()*5-2.5)}}burn(t,e){for(const n of this.props)if(!n.held&&!n.keep&&n.mesh.position.distanceTo(t)<n.len*.6){n.heat=(n.heat??0)+e,n.heat>45&&(this.shock(n.mesh.position.clone(),9,60,!1),this.wreck(n));break}}updateBolts(t){const e=(n,i)=>n.filter(r=>{const o=r.v.length(),a=o*t,l=Hi.copy(r.v).divideScalar(o).clone();r.life-=t;const c=this.plan.raycast(r.p.x,r.p.y,r.p.z,l.x,l.y,l.z,a);if(i){const h=Al(this.foes,r.p,l,c,.35);if(h){const u=r.p.clone().addScaledVector(l,h.t);return this.fx.sparks(u,Se,9,13),this.fx.ring(u,l,Se,2.2,.22),this.mark(h.weak>1),h.foe.hurt(r.dmg*h.weak,l,7,u),!1}}else if(!this.hero.down){const h=ie(Pa.copy(this.hero.position).sub(r.p).dot(l),0,a);if(Pa.copy(r.p).addScaledVector(l,h).distanceTo(this.hero.position)<1.05)return this.fx.sparks(this.hero.position,ec,10,9),this.hurtHero(r.dmg),!1}if(c<a-1e-4){const h=r.p.clone().addScaledVector(l,c-.1);return this.fx.sparks(h,i?Se:wi,7,8),this.fx.glow.add(h,Pa.set(0,0,0),i?Se:wi,2.4,.14),i&&(this.fx.flash(h,Se,60,.1),this.burn(h,r.dmg)),!1}return r.p.addScaledVector(r.v,t),r.life>0});this.bolts=e(this.bolts,!0),this.foeBolts=e(this.foeBolts,!1),this.fx.bolts("hero",this.bolts),this.fx.bolts("foe",this.foeBolts)}step(t,e){let n=t;this.stop>0&&(this.stop-=t,n=t*.08),this.time+=n,this.chase.look(e.lookX,e.lookY),this.hero.update(n,e);for(const i of[...this.foes])i.dead||i.update(n);this.foes=this.foes.filter(i=>!i.dead),this.updateProps(n),this.updateBolts(n),this.missions.update(n),this.around(n,t),e.mute&&this.hud.say(this.sound.toggle()?"Sound on":"Sound off",""),e.fps&&(this.showFps=!this.showFps),this.hud.update(t),this.sound.air(this.hero.velocity.length(),this.hero.gear,this.hero.position.y,this.hero.beamOn>0)}around(t,e){const n=this.hero,i=n.air,r=n.mode==="air",o=this.foes.some(a=>a.boss&&a.position.distanceTo(n.position)<130);this.chase.tick(n.position,e,{speed:n.velocity.length(),acceleration:r?i.forwardAcceleration:0,gear:n.gear,roll:n.body.roll,clearance:r?i.groundClearance:60},n.carry?n.carry.len>8?2.3:1.55:o?1.35:1),this.city.update(t),this.traffic.update(t,n.position,n.position),this.sky.follow(n.position,t),this.fx.update(t,n)}idle(t){this.time+=t;const e=this.hero,n=this.time*.11+2.7;e.air.advance(t,{throttle:0,brake:0,strafe:0,lift:0,turn:0,gear:0,aim:0}),e.position.set(e.air.x,e.air.y,e.air.z),e.draw(t,{ahead:0,back:0}),this.city.update(t),this.traffic.update(t,e.position,e.position),this.sky.follow(e.position,t),this.fx.update(t,e),this.camera.position.set(e.position.x+Math.sin(n)*3.6,e.position.y+.1+.35*Math.sin(n*.7),e.position.z-Math.cos(n)*3.6),this.camera.lookAt(e.position.x+Math.cos(n)*.75,e.position.y+.28,e.position.z+Math.sin(n)*.75),this.camera.updateMatrixWorld()}render(t){this.composer.render(t),this.fps=ue(this.fps,1/Math.max(t,.001),.05),this.slow=t>.024&&t<.2?this.slow+t:Math.max(0,this.slow-t),this.slow>2.5&&this.quality>.7&&(this.quality=Math.max(.7,this.quality-.2),this.slow=0,this.resize())}}class __{constructor(t){this.keys=new Set,this.fresh=new Set,this.dx=this.dy=0,this.mouse=[!1,!1,!1],this.pad=[],this.sensitivity=.11,this.locked=!1,addEventListener("keydown",e=>{(e.code==="Tab"||e.code==="Space"||e.code.startsWith("Arrow")||e.code==="F1")&&e.preventDefault(),e.repeat||(this.keys.add(e.code),this.fresh.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>this.clear()),addEventListener("mousemove",e=>{this.locked&&(this.dx+=e.movementX,this.dy+=e.movementY)}),addEventListener("mousedown",e=>{this.locked&&(this.mouse[e.button]=!0,this.fresh.add("M"+e.button))}),addEventListener("mouseup",e=>this.mouse[e.button]=!1),addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked||this.clear(),this.onLock?.(this.locked)})}clear(){this.keys.clear(),this.fresh.clear(),this.mouse=[!1,!1,!1],this.dx=this.dy=0}read(t){const e=(...c)=>c.some(h=>this.keys.has(h))?1:0,n=c=>this.fresh.has(c),i=[...navigator.getGamepads?.()??[]].find(Boolean),r=i?i.buttons.map(c=>c.value):[],o=i?i.axes.map(c=>Math.abs(c)<.14?0:c):[0,0,0,0],a=c=>r[c]>.5&&!(this.pad[c]>.5),l={ahead:Math.max(e("KeyW","ArrowUp"),-o[1],0),back:Math.max(e("KeyS","ArrowDown"),o[1],0),left:Math.max(e("KeyA","ArrowLeft"),-o[0],0),right:Math.max(e("KeyD","ArrowRight"),o[0],0),up:Math.max(e("Space"),r[0]??0),down:Math.max(e("KeyC"),r[1]??0),boost:e("ShiftLeft","ShiftRight")||r[4]>.5||r[10]>.5,upPressed:n("Space")||a(0),slam:n("KeyQ")||a(5),punch:n("KeyF")||a(2),grab:n("KeyE")||a(3),blast:this.mouse[0]||r[7]>.3,blastPressed:n("M0")||a(7),beam:this.mouse[2]||r[6]>.3,mute:n("KeyM"),fps:n("KeyP"),record:n("KeyR"),help:n("KeyH")||n("F1"),start:a(9)||a(0),lookX:this.dx*this.sensitivity+o[2]*Math.abs(o[2])*190*t,lookY:this.dy*this.sensitivity+o[3]*Math.abs(o[3])*130*t};return this.pad=r,this.dx=this.dy=0,this.fresh.clear(),l}}const y_="modulepreload",M_=function(s,t){return new URL(s,t).href},Qh={},S_=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=c(e.map(h=>{if(h=M_(h,n),h in Qh)return;Qh[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let g=o.length-1;g>=0;g--){const v=o[g];if(v.href===h&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":y_,u||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),u)return new Promise((g,v)=>{d.addEventListener("load",g),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},oo=1920,ao=1080,b_=300,w_=["video/mp4;codecs=avc1.64002A,mp4a.40.2","video/mp4;codecs=avc1.4D402A,mp4a.40.2","video/mp4","video/webm;codecs=vp8,opus","video/webm"];class E_{constructor(t,e,n){this.source=t,this.sound=e,this.changed=n,this.state="off",this.seconds=0,this.canvas=document.createElement("canvas"),this.canvas.width=oo,this.canvas.height=ao,this.pen=this.canvas.getContext("2d",{alpha:!1})}get on(){return this.state==="on"}start(){if(this.state==="off")try{const t=w_.find(r=>window.MediaRecorder?.isTypeSupported(r));if(!t)throw new Error("this browser cannot record video");this.sound.start(),this.stream=this.canvas.captureStream(60),this.sound.tap().getAudioTracks().forEach(r=>this.stream.addTrack(r));const n=[],i=this.media=new MediaRecorder(this.stream,{mimeType:t,videoBitsPerSecond:16e6,audioBitsPerSecond:192e3});i.ondataavailable=r=>{r.data.size&&n.push(r.data)},i.onerror=r=>{this.error=r.error},i.onstop=()=>this.save(new Blob(n,{type:t})),this.seconds=0,this.error=null,this.state="on",this.frame(0),i.start(1e3),this.changed("on")}catch(t){this.state="off",this.changed("failed",t.message)}}frame(t){if(!this.on||this.media?.state==="paused")return;const e=this.source,n=Math.max(oo/e.width,ao/e.height),i=oo/n,r=ao/n;this.pen.drawImage(e,(e.width-i)/2,(e.height-r)/2,i,r,0,0,oo,ao),this.seconds+=t,this.seconds>b_&&this.stop()}pause(){this.on&&this.media.state==="recording"&&this.media.pause()}resume(){this.on&&this.media.state==="paused"&&this.media.resume()}stop(){this.on&&(this.state="saving",this.changed("saving"),this.media.stop())}async save(t){try{if(!t.size)throw this.error??new Error("nothing was recorded");const e=await T_(t),n=`ultramero-${new Date().toLocaleString("sv").replace(/[: ]/g,"-")}.mp4`,i=document.createElement("a");i.href=URL.createObjectURL(e),i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4),this.last=e,this.state="off",this.changed("saved",n)}catch(e){console.error(e),this.state="off",this.changed("failed",e.message)}this.stream.getVideoTracks().forEach(e=>e.stop())}}async function T_(s){const{Input:t,Output:e,Conversion:n,BlobSource:i,BufferTarget:r,Mp4OutputFormat:o,ALL_FORMATS:a}=await S_(async()=>{const{Input:h,Output:u,Conversion:f,BlobSource:d,BufferTarget:g,Mp4OutputFormat:v,ALL_FORMATS:m}=await import("./src-D7t5y3gS.js");return{Input:h,Output:u,Conversion:f,BlobSource:d,BufferTarget:g,Mp4OutputFormat:v,ALL_FORMATS:m}},[],import.meta.url),l=new e({format:new o({fastStart:"in-memory"}),target:new r}),c=await n.init({input:new t({source:new i(s),formats:a}),output:l,video:{codec:"avc"},audio:{codec:"aac"}});if(!c.isValid)throw new Error("this browser cannot write MP4; try Chrome or Edge");return await c.execute(),new Blob([l.target.buffer],{type:"video/mp4"})}const Ei=s=>document.getElementById(s),Xn=new jv({antialias:!1,powerPreference:"high-performance"});Xn.toneMapping=Cl;Xn.toneMappingExposure=.92;Xn.shadowMap.enabled=!0;Xn.shadowMap.type=nu;document.body.prepend(Xn.domElement);const sc=new __(Xn.domElement);let En,xn,To="title",tu=0;const _r=s=>{To=s,document.body.dataset.state=s,s==="play"?xn?.resume():xn?.pause()},A_=(s,t)=>{document.body.dataset.clip=s,Ei("record").textContent={on:"Stop and save clip",saving:"Saving clip"}[s]??"Record a clip",Ei("record").disabled=s==="saving",Ei("clip-note").textContent={saved:`Saved to your downloads: ${t}`,failed:`The clip was not saved: ${t}`}[s]??"",s==="saved"&&En.hud.say("Clip saved",t,!0),s==="failed"&&En.hud.say("Clip not saved",t)},Ao=()=>{En.sound.start(),_r("play");try{Xn.domElement.requestPointerLock()?.catch?.(()=>{})}catch{}};sc.onLock=s=>{!s&&To==="play"&&_r("pause"),s&&_r("play")};Ei("play").onclick=Ei("resume").onclick=Ao;addEventListener("resize",()=>En?.resize());Ei("record").onclick=()=>{xn.on?xn.stop():(Ao(),xn.start())};function R_(s){const t=Math.min(.05,Math.max(.001,(s-tu)/1e3));tu=s;const e=sc.read(t);if(To==="title"?(En.idle(t),e.start&&Ao()):To==="play"?(En.step(t,e),e.record&&(xn.on?xn.stop():xn.start()),e.help&&document.exitPointerLock()):e.start&&Ao(),En.render(t),xn.frame(t),xn.on){const n=Math.floor(xn.seconds);Ei("rec").textContent=`REC ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`}}requestAnimationFrame(()=>setTimeout(()=>{try{En=new x_(Xn)}catch(s){throw Ei("load").textContent="This browser could not start the game: "+s.message,s}xn=new E_(Xn.domElement,En.sound,A_),window.game=En,window.clip=xn,window.gameInput=sc,_r("title"),location.hash.includes("test")?window.manual={step:(s,t={},e=1/60)=>{const n={ahead:0,back:0,left:0,right:0,up:0,down:0,lookX:0,lookY:0};for(let i=0;i<s;i++)En.step(e,{...n,...t})},show:_r,render:()=>En.render(1/60)}:Xn.setAnimationLoop(R_)},30));
